
/* ---------- świat: tablice (ramki), naczynia (wystąpienia), narządy; poziom szczegółów; widoczność; trafienia ----------
   MTL.F: ramki {x,y,s,w,h,...} – współrzędne lokalne (mm rysunku) -> świat: x+s*lx, y+s*ly. Ramka 'body' to postać.
   MTL.V[id]: [ramka, początek, punkty, r0, r1, opcje] lub lista takich (kopie: druga strona ciała, powtórzenia).
     początek: null – swobodny; t (0..1) – na pniu rodzica w tej ramce; 't@k' – na k-tym wystąpieniu rodzica; 'c' – przedłużenie rodzica.
   MTL.O: narządy i kości [ramka, rodzaj, punkty (zamknięty kontur), opcje] lub rury narządów ['T:rodzaj', punkty, r0, r1]. */
var FR={},FRL=[],INS=[],IBY={},ORG=[],ITEMS=[],WB=[0,0,1,1];
function F2W(f,x,y){return [f.x+f.s*x,f.y+f.s*y]}
function ptsW(f,P){var o=new Array(P.length);for(var i=0;i<P.length;i+=2){o[i]=f.x+f.s*P[i];o[i+1]=f.y+f.s*P[i+1]}return o}
function seg2poly(T,s0,s1,cap0,cap1){ /* fragment rury między długościami s0..s1 jako wielokąt (ciało wycinka) */
  var n=T.n,st=T.st,i0=clamp(Math.floor(s0/st),0,n-1),i1=clamp(Math.ceil(s1/st),0,n-1),o=[],i;
  for(i=i0;i<=i1;i++)o.push(T.X[i]-T.TY[i]*T.R[i],T.Y[i]+T.TX[i]*T.R[i]);
  if(cap1){var c=T.cap(n-1,1);for(i=0;i<c.length;i++)o.push(c[i])}
  for(i=i1;i>=i0;i--)o.push(T.X[i]+T.TY[i]*T.R[i],T.Y[i]-T.TX[i]*T.R[i]);
  if(cap0){var c0=T.cap(0,-1);for(i=0;i<c0.length;i++)o.push(c0[i])}
  return o}
function polyPath(o){var P=new Path2D();P.moveTo(o[0],o[1]);for(var k=2;k<o.length;k+=2)P.lineTo(o[k],o[k+1]);P.closePath();return P}

function buildWorld(){
  var k,f;
  for(k in MTL.F){f=MTL.F[k];f.id=k;f.x=f.x||0;f.y=f.y||0;f.s=f.s||1;FR[k]=f;FRL.push(f);if(f.w){var x0=f.x0||0,y0=f.y0||0;f.bb=[f.x+x0*f.s,f.y+y0*f.s,f.x+(x0+f.w)*f.s,f.y+(y0+f.h)*f.s]}}
  /* kółka odsyłające do tablic: [ramka,x,y,r] lub [x,y,r] (ramka ciała) */
  FRL.forEach(function(f){var q=f.ring;if(!q)return;var g=typeof q[0]==='string'?FR[q[0]]:FR.body,a=typeof q[0]==='string'?q.slice(1):q,c=F2W(g,a[0],a[1]);f.rw=[c[0],c[1],a[2]*g.s];f.rg=g});
  /* naczynia w kolejności drzewa (rodzic przed dzieckiem) */
  ALL.forEach(function(n){var sp=MTL.V[n.id];if(!sp||!n.art)return;if(typeof sp[0]==='string')sp=[sp];var seenF={};
    sp.forEach(function(a,ix){var f=FR[a[0]];if(!f)throw new Error('mapa: brak ramki '+a[0]+' dla '+n.id);
      /* podpis: wystąpienie główne, pierwsze wystąpienie w każdej tablicy albo jawne lab */
      var o=a[5]||{},first=!seenF[f.id];seenF[f.id]=1;var inst={n:n,f:f,ix:ix,og:a[1],cl:ptsW(f,a[2]),r0:a[3]*f.s,r1:a[4]*f.s,o:o,kids:[],cont:null,par:null,z:o.z||0,lab:!o.nolab&&(!ix||!!o.lab||(f.plate&&first))};
      (IBY[n.id]=IBY[n.id]||[]).push(inst);INS.push(inst)})});
  /* rodzice, łańcuchy przedłużeń */
  INS.forEach(function(I){var o=I.og;if(o==null)return;var p=I.n.rp,pi=0,s=String(o),m=s.match(/@(\d+)$/);if(m){pi=+m[1];s=s.replace(/@\d+$/,'')}
    var cand=(IBY[p&&p.id]||[]).filter(function(q){return q.f===I.f});if(!cand.length)throw new Error('mapa: rodzic '+(p&&p.id)+' nie ma wystąpienia w ramce '+I.f.id+' ('+I.n.id+')');
    var P=cand[Math.min(pi,cand.length-1)];I.par=P;
    if(s==='c'){if(P.cont)throw new Error('mapa: dwa przedłużenia '+P.n.id);P.cont=I;I.isC=1}else{I.t=+s;P.kids.push(I)}});
  /* geometria: głowy łańcuchów i pojedyncze rury; wystąpienia w kolejności drzewa */
  INS.forEach(function(I){if(I.isC)return;var ch=[I];while(ch[ch.length-1].cont)ch.push(ch[ch.length-1].cont);I.chain=ch;
    ch.forEach(function(q,j){q.head=I;q.ci=j})});
  INS.forEach(function(I){if(I.head!==I)return;
    var ch=I.chain,start=null,fs=0;
    if(I.par&&!I.isC){var T=I.par.head.T,s=I.par.s0+(I.par.s1-I.par.s0)*clamp(I.t,0,1),i=Math.min(T.n-1,Math.round(s/T.st));start=[T.X[i],T.Y[i]];fs=T.R[i]}
    var pts=start?start.slice():[],bnd=[],rr=[];
    ch.forEach(function(q){for(var j=0;j<q.cl.length;j++)pts.push(q.cl[j]);bnd.push(pts.length/2-1);rr.push([q.r0,q.r1])});
    var rm=Math.max(.25,Math.min(I.r0,ch[ch.length-1].r1)),st=clamp(rm*.3,.3,1.8),c=resample(cr(pts,false,st*.8),st,false),n=c.length>>1;
    /* długości łuku w miejscach styku członów łańcucha */
    var S=[0],j,acc=0;for(j=1;j<n;j++){acc+=Math.hypot(c[2*j]-c[2*j-2],c[2*j+1]-c[2*j-1]);S.push(acc)}
    var sb=[0],cur=0;for(j=0;j<bnd.length;j++){var bx=pts[2*bnd[j]],by=pts[2*bnd[j]+1],best=1e18,bi=cur;
      for(var q=cur;q<n;q++){var d=(c[2*q]-bx)*(c[2*q]-bx)+(c[2*q+1]-by)*(c[2*q+1]-by);if(d<best){best=d;bi=q}else if(d>best*4&&best<st*st*4)break}
      cur=bi;sb.push(S[bi])}
    sb[sb.length-1]=S[n-1];
    ch.forEach(function(q,j){q.s0=sb[j];q.s1=sb[j+1]});
    I.cpts=c;I.S=S;I.fs=fs;I.rr=rr;I.sb=sb;I.T=mkTube(I,ch.length)});
  /* narządy */
  (MTL.O||[]).forEach(function(a,ix){var f=FR[a[0]],kind=a[1],it;
    if(kind.charAt(0)==='T'){var o=a[5]||{},cl=ptsW(f,a[2]);it={org:1,f:f,kind:kind.slice(2),o:o,z:o.z!=null?o.z:-5,T:new Tube(cl,a[3]*f.s,a[4]*f.s,{e0:o.e0||'round',e1:o.e1||'round',b0:o.b0,b1:o.b1}),tube:1,ix:ix}}
    else{var o2=a[3]||{},pg=resample(cr(ptsW(f,a[2]),true,1.2*f.s),Math.max(.6,(o2.st||1.4)*f.s),true),sty=OST[kind]||OST.organ;
      var oo={};for(var q in sty)oo[q]=sty[q];for(q in o2)oo[q]=o2[q];if(oo.D)oo.D*=f.s;else oo.D=Math.max(6,Math.sqrt(Math.abs(area(pg)))*.33);
      if(oo.grooves)oo.grooves=oo.grooves.map(function(G){return [ptsW(f,G[0]),G[1]*f.s,G[2]*f.s]});
      if(oo.amp0==null)oo.amp0=oo.D*.5;
      it={org:1,f:f,kind:kind,o:oo,z:oo.z!=null?oo.z:-5,B:new Blob(pg,oo),ix:ix}}
    it.bb=(it.T||it.B).bb;it.sys=a.sys||'a';ORG.push(it)});
  /* kolejność malowania: ramka, z, głębokość (dzieci pod rodzicami); żyły o pół stopnia z pod tętnicami (żyła z:k leży pod tętnicą z:k,
     nad tętnicą z:k-1 – jawne z w opcjach żyły przesuwa ją ponad tętnice) */
  INS.forEach(function(I){if(I.head===I)ITEMS.push(I)});ORG.forEach(function(o){ITEMS.push(o)});
  ITEMS.forEach(function(it,i){it.ord=i;it.zz=it.org?it.z:(it.z||0)-(it.n.sys==='v'?.5:0)-it.n.dep*.001});xh('items',ITEMS);
  ITEMS.sort(function(a,b){return (a.f.ord||0)-(b.f.ord||0)||a.zz-b.zz||a.ord-b.ord});ITEMS.forEach(function(it,i){it.pi=i});
  /* poziom szczegółów: od jakiego przybliżenia naczynie się pokazuje */
  VES.forEach(function(n){var L=IBY[n.id];if(!L)return;var I=L[0],rw=(I.r0+I.r1)/2,k0=I.o.k!=null?I.o.k:n.w>=2?0:n.w===1?Math.min(.3,1.1/rw):clamp(1.15/rw,.12,9);
    if(I.f.kv)k0=Math.min(k0,I.f.kv*(I.o.kf||1));var p=n.rp;if(p&&p.kin!=null)k0=Math.max(k0,p.kin*(I.f!==(IBY[p.id]||[{}])[0].f?0:1));n.kin=k0});
  /* granice świata */
  var b=[1e9,1e9,-1e9,-1e9];function grow(q){b[0]=Math.min(b[0],q[0]);b[1]=Math.min(b[1],q[1]);b[2]=Math.max(b[2],q[2]);b[3]=Math.max(b[3],q[3])}
  ITEMS.forEach(function(it){grow(it.head?it.T.bb:it.bb)});FRL.forEach(function(f){if(f.bb)grow(f.bb)});WB=b;
  FRL.forEach(function(f){if(!f.bb){var q=[1e9,1e9,-1e9,-1e9];ITEMS.forEach(function(it){if(it.f!==f)return;var c=it.head?it.T.bb:it.bb;q[0]=Math.min(q[0],c[0]);q[1]=Math.min(q[1],c[1]);q[2]=Math.max(q[2],c[2]);q[3]=Math.max(q[3],c[3])});f.bb=q}})}
function area(pg){var a=0,n=pg.length>>1;for(var k=0;k<n;k++){var j=(k+1)%n;a+=pg[2*k]*pg[2*j+1]-pg[2*j]*pg[2*k+1]}return a/2}
/* rura łańcucha z m pierwszymi członami (gdy dalsze ukryte) */
/* pogrubienie cienkich naczyń przy małym przybliżeniu (stała grubość na ekranie, jak u rytownika) */
var INF=2.0;function rInf(r,kz){var e=kz?INF/kz:0;return Math.sqrt(r*r+e*e)}
function infKey(kz){return kz&&kz<3?Math.round(Math.log(kz)/Math.LN2*2):99}
/* geometria zależna od poziomu (rury z pogrubieniem I.TT, ciała i obrysy wystąpień I.BP) z pieczątką ostatniego użycia (u = numer klatki
   pracy CG); gdy wpisów jest dużo, nieużywane od ~60 klatek pracy są usuwane (geoSweep, koniec klatki) – sterta JS nie rośnie z każdym
   odwiedzonym poziomem i zmianą widoczności. Rura bazowa (I.T: pełny łańcuch bez pogrubienia, siatka trafień) nie jest usuwana. */
var CG=0,GEON=0,GEOMAX=1500,GEOLIM=1500;
function geoSweep(){if(GEON<=GEOLIM)return;var lim=CG-60,n=0;INS.forEach(function(I){var k,e;
    if(I.TT)for(k in I.TT){e=I.TT[k];if(e===I.T)continue;if(!(e.u>=lim))delete I.TT[k];else n++}
    if(I.BP)for(k in I.BP){e=I.BP[k];if(!(e.u>=lim))delete I.BP[k];else n++}});GEON=n;GEOLIM=Math.max(GEOMAX,n+600)}
function mkTube(I,m,kz){var ik=infKey(kz),key='m'+m+'|'+ik;I.TT=I.TT||{};var T0=I.TT[key];if(T0){T0.u=CG;return T0}var e=ik===99?0:INF/Math.pow(2,ik/2);
  var ch=I.chain,last=ch[m-1],n=I.S.length,send=I.sb[m],c=I.cpts,j,st=clamp(Math.max(.25,Math.min(I.r0,last.r1))*.3,.3,1.8);
  var cut=[];for(j=0;j<n;j++){if(I.S[j]>send+1e-6)break;cut.push(c[2*j],c[2*j+1])}
  var sb=I.sb,rr=I.rr,lo=last.o;
  var T=new Tube(cut,I.r0,last.r1,{raw:1,st:st,fl:I.par&&!I.isC?(I.o.fl||1.35):0,fs:I.fs,e0:I.o.e0||(I.par?'open':'round'),e1:(m<ch.length?'open':(lo.e||'round')),b0:I.o.b0,b1:lo.b1,
    rf:function(f){var s=f*send,j=0;while(j<m-1&&s>sb[j+1])j++;var a=sb[j],b=sb[j+1],t=b>a?(s-a)/(b-a):0,r=rr[j][0]+(rr[j][1]-rr[j][0])*clamp(t,0,1);return e?Math.sqrt(r*r+e*e):r}});
  T.u=CG;I.TT[key]=T;GEON++;return T}

/* ---------- stan widoczności ---------- */
var ST={x:{},mode:'auto',sel:null,lab:'n',quiz:0,sys:'a'},VER=1,VC={},SELSET={};
/* tryb układów: 'a' tętnice (żyły wyciszone), 'v' żyły (tętnice wyciszone), 'all' oba; wyciszony układ to blady cień: bez podpisów i trafień */
function act(n){return ST.sys==='all'||sysOf(n)===ST.sys}
/* wynik: litery wyciszonych układów sklejone w napis ('v', 'a', 'vo'…) albo null – test: mu.indexOf(sys)>=0 */
function muted(){var s=RSYS||ST.sys;if(s==='all')return null;var m='';for(var i=0;i<SYSL.length;i++)if(SYSL[i]!==s)m+=SYSL[i];return m||null}
function bump(){VER++;VC={};V.relab=1;if(typeof HL==='object')HL.dirty=1}
/* zmiana stanu (np. wyboru), która zwykle nie zmienia, co jest narysowane: kafle przemalowane tylko, gdy zmieni się zbiór widocznych
   naczyń na którymś z używanych poziomów (inaczej wybór nie przemalowuje całej ryciny) */
function visChange(fn){var kz=usedKz();
  function sig(){var o='';kz.forEach(function(k){for(var i=0;i<VES.length;i++)o+=shown(VES[i],k)?1:0});return o}
  var a=sig();fn();VC={};if(sig()!==a)bump();else{V.relab=1;HL.dirty=1}}
function selSet(){SELSET={};var n=ST.sel&&BY[ST.sel];if(!n)return;pathOf(n).forEach(function(q){SELSET[q.id]=1});kids(n).forEach(function(c){SELSET[c.id]=2})}
function shown(n,kz){var C=VC[kz]||(VC[kz]={});if(C[n.id]!=null)return C[n.id];var r=shown0(n,kz);C[n.id]=r;return r}
function shown0(n,kz){if(!n.art)return true;if(!IBY[n.id])return false;var p=n.rp;if(p&&p.art&&!shown(p,kz))return false;
  if(ST.mode==='all'||SELSET[n.id])return true;
  if(p&&ST.x[p.id]===1)return true;if(p&&ST.x[p.id]===0)return false;
  if(ST.mode==='trunks')return n.w>=1||!p||!p.art;
  return kz>=n.kin}
/* ile członów łańcucha widać */
function chainM(I,kz){var m=0;while(m<I.chain.length&&shown(I.chain[m].n,kz))m++;return m}

/* ---------- trafienia: siatka odcinków osi ---------- */
var HG=null,HC=48;
function buildHit(){HG={};INS.forEach(function(I){var T=I.head.T0||I.head.T,st=T.st,i0=Math.floor(I.s0/st),i1=Math.min(T.n-1,Math.ceil(I.s1/st)),step=Math.max(1,Math.round(3/st));
  /* początek gałęzi schowany w pniu rodzica nie przechwytuje stuknięć */
  if(I.head===I&&I.par&&!I.isC&&I.fs)i0=Math.max(i0,Math.ceil(I.fs*.95/st));
  for(var i=i0;i<i1;i+=step){var j=Math.min(i1,i+step),x0=T.X[i],y0=T.Y[i],x1=T.X[j],y1=T.Y[j],r=Math.max(T.R[i],T.R[j]);
    var a=Math.floor((Math.min(x0,x1)-r)/HC),b=Math.floor((Math.max(x0,x1)+r)/HC),c=Math.floor((Math.min(y0,y1)-r)/HC),d=Math.floor((Math.max(y0,y1)+r)/HC);
    for(var gx=a;gx<=b;gx++)for(var gy=c;gy<=d;gy++){var key=gx+','+gy;(HG[key]||(HG[key]=[])).push([I,x0,y0,x1,y1,r,i])}}})}
/* najbliższe widoczne naczynie w promieniu tol (px ekranu) od punktu świata; mniejsze naczynia wygrywają przy remisie */
function hitAt(wx,wy,k,kz,tol){if(!HG)buildHit();var R=tol/k,best=null,bd=1e9,seen={};
  var a=Math.floor((wx-R)/HC),b=Math.floor((wx+R)/HC),c=Math.floor((wy-R)/HC),d=Math.floor((wy+R)/HC);
  for(var gx=a;gx<=b;gx++)for(var gy=c;gy<=d;gy++){var L=HG[gx+','+gy];if(!L)continue;
    for(var q=0;q<L.length;q++){var e=L[q],I=e[0];if(!act(I.n)||!shown(I.n,kz))continue;if(I.head.chain&&I.ci>=chainM(I.head,kz))continue;
      var dx=e[3]-e[1],dy=e[4]-e[2],l2=dx*dx+dy*dy,t=l2?clamp(((wx-e[1])*dx+(wy-e[2])*dy)/l2,0,1):0,px=e[1]+dx*t-wx,py=e[2]+dy*t-wy,
        dist=Math.sqrt(px*px+py*py)-Math.max(e[5],.5/k),sc=Math.max(0,dist)*k+(dist<0?-Math.min(8,4/(e[5]*k+.5)):0)+(e[5]*k)*.04;
      if(dist*k<tol&&sc<bd){bd=sc;best=I}}}
  return best}
/* punkt na osi wystąpienia: f – ułamek jego własnego odcinka */
function instAt(I,f){var T=I.head.T,s=I.s0+(I.s1-I.s0)*clamp(f,0,1),i=Math.min(T.n-1,Math.max(0,Math.round(s/T.st)));return {x:T.X[i],y:T.Y[i],tx:T.TX[i],ty:T.TY[i],r:T.R[i],i:i}}
function instBody(I,kz){var H=I.head,m=chainM(H,kz),key='b'+m+'|'+infKey(kz);I.BP=I.BP||{};var E=I.BP[key];if(E){E.u=CG;return E}var T=mkTube(H,Math.max(1,m),kz),last=I.ci===m-1;
  var pg=seg2poly(T,I.s0,Math.min(I.s1,T.len),!H.par&&I.ci===0&&T.e0!=='open',last&&T.e1!=='open');I.BP[key]={pg:pg,P:polyPath(pg),bb:bbOf(pg,1),u:CG};GEON++;return I.BP[key]}
