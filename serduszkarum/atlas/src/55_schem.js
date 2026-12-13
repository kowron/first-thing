/* ---------- schemat rozgałęzień („mini schemacik”): mała karta z ryciną-schematem w stylu rycin notatki (pień gruby, gałęzie cieńsze,
   małe podpisy, przerywane poziome linie orientacyjne z podpisem, zespolenia jako cienkie łuki). Zawsze pokazuje „gdzie jestem”:
   – z wyborem: wybrane naczynie (ognisko) z drogą do serca (oś; długie łańcuchy zwinięte: serce … dziadek → rodzic → ognisko),
     rodzeństwo jako krótkie odejścia w kolejności z danych, własne gałęzie / dopływy jeden poziom w głąb (z licznikiem głębszych);
   – bez wyboru: ognisko wyliczane z kamery po jej zatrzymaniu (długość na ekranie × kaliber × ranga, tablica w widoku), z histerezą.
   Układ liczony deterministycznie (wiersze: oś, odejścia, linie orientacyjne), SVG składane raz na zmianę ogniska – nic w klatkach.
   Dwustronne powiązanie: najechanie podświetla naczynie na rycinie, stuknięcie wybiera i dolatuje; strzałki chodzą po drzewie. ---------- */
var SX={el:null,body:null,svg:null,open:null,hist:[],auto:null,autoS:0,F:null,key:'',exp:{},T:0,lay:null,cur:null,ms:0,dev:'',maxH:300,W:0,stT:0,n:0,hov:null};
var SXKEY='naczyniarum:mapa-tetnic:schem';
var SXC=null,SXW={};
function sxTw(font,s){var k=font+'|'+s;if(SXW[k]==null){if(!SXC){var c=document.createElement('canvas');c.width=c.height=1;SXC=c.getContext('2d')}SXC.font=font;SXW[k]=SXC.measureText(s).width}return SXW[k]}
/* klasa urządzenia: telefon / tablet / komputer (pamięć zwinięcia osobno dla każdej) */
function sxDev(){return wide()?'desktop':(window.innerWidth>=600?'tablet':'phone')}
/* wymiary pisma zależnie od urządzenia (nigdy mniej niż 10 px na telefonie i 11 px na komputerze) */
function sxSz(dev){return dev==='phone'?{fs:12,fss:10.5,fsc:10.5,fsf:13,fsb:10,lh:1.24,row:22,ind:14,x0:11}:{fs:12.5,fss:11,fsc:11,fsf:13.5,fsb:11,lh:1.24,row:21,ind:15,x0:11}}
function sxFont(w,sz,it){return (it?'italic ':'')+w+' '+sz+'px '+FAM}
function lmkFor(v,at){for(var i=0;i<LMK.length;i++){var e=LMK[i];if(e.v===v&&e.at===at)return e}return null}
/* podział podpisu na wiersze (słowa; zbyt długie słowo – po łączniku, w ostateczności po znakach) */
var SXWR={};function sxWrap(s,font,w,maxL){var key=font+'|'+Math.round(w*4)+'|'+(maxL||0)+'|'+s;if(SXWR[key])return SXWR[key];return SXWR[key]=sxWrap0(s,font,w,maxL)}
function sxWrap0(s,font,w,maxL){var words=s.split(' '),L=[],cur='';
  function fit(t){return sxTw(font,t)<=w}
  for(var i=0;i<words.length;i++){var wd=words[i],t=cur?cur+' '+wd:wd;if(fit(t)){cur=t;continue}
    if(cur){L.push(cur);cur=''}
    while(!fit(wd)){var cut=-1,j;for(j=wd.length-1;j>0;j--){if(wd.charAt(j-1)==='-'&&fit(wd.slice(0,j))){cut=j;break}}
      if(cut<0){for(j=wd.length-1;j>0;j--)if(fit(wd.slice(0,j)+'-')){cut=j;break}if(cut<0)cut=1;L.push(wd.slice(0,cut)+'-');wd=wd.slice(cut);continue}
      L.push(wd.slice(0,cut));wd=wd.slice(cut)}
    cur=wd}
  if(cur)L.push(cur);if(maxL&&L.length>maxL){var keep=L.slice(0,maxL);keep[maxL-1]=L.slice(maxL-1).join(' ');return keep}return L}
function sxName(n){return n.n}
function sxHidden(n){return !!(ST.quiz&&n.art&&!QR[n.id]&&n.id!==ST.sel)}
function sxKids(n){return n._sxk||(n._sxk=kids(n))}
function sxCont(P,Q){var k=sxKids(P);return Q.u==='dalej'&&k[k.length-1]===Q}

/* ---------- model + układ: ognisko F, szerokość W, granice L (ile przodków, rodzeństwa, gałęzi), rozwinięcia ex ---------- */
function sxBuild(F,W,dev,L,ex){var t0=performance.now(),Z=sxSz(dev),VZ=F.sys==='v',OZ=F.sys==='o',rows=[],lm=[];
  var spine=pathOf(F).filter(function(q){return !q.g}),heart=spine[0]&&spine[0].typ==='serce'?spine[0]:null;
  var anc=spine.slice(heart?1:0,-1);if(F===heart)anc=[];
  /* zwinięcie długiej drogi: serce … (N) … ostatnie L.anc przodków */
  var hid=[];if(!ex.anc&&anc.length>L.anc){hid=anc.slice(0,anc.length-L.anc);anc=anc.slice(anc.length-L.anc)}
  function row(o){o.i=rows.length;rows.push(o);return o}
  var x=function(d){return Z.x0+d*Z.ind};
  function straight0(P,Q){return sxCont(P,Q)}
  /* serce */
  var hr=null,prev=null;
  if(heart){hr=row({t:'heart',n:heart,d:0,par:null,con:'none'});prev=hr}
  if(F===heart){hr.t='focus';hr.heart=1}
  if(hid.length){var er=row({t:'ell',d:(prev?prev.d:0),par:prev,con:prev?'straight':'none',nh:hid.length,hid:hid});prev=er}
  var chain=anc.concat(F===heart?[]:[F]),Prow=null;
  for(var ci=0;ci<chain.length;ci++){var S=chain[ci],realP=S.rp||S.p,isF=S===F,pr=prev,pn=pr&&pr.n;
    /* linia orientacyjna na styku z poprzednim naczyniem osi */
    if(pn&&pr.t!=='ell'){var e=lmkFor(S.id,'prox');if(!e){var e2=lmkFor(pn.id,'dist');if(e2){var ks=sxKids(pn),bi=ks.indexOf(BY[e2.before]),si=ks.indexOf(S);if(bi>=0&&si>=bi)e=e2}}if(e)lm.push(row({t:'lmk',e:e,d:0,x1:straight0(pn,S)?0:x(pr.d)+7}))}
    /* odejścia starszych przodków (główne pnie przed drogą) – tylko przy przodku, który nie jest rodzicem ogniska */
    var straight=pr?(pr.t==='ell'?!!(S.rp&&sxCont(S.rp,S)):pn?sxCont(pn,S):false):false;
    var d=pr?(straight?pr.d:pr.d+1):0;
    var r=row({t:isF?'focus':'anc',n:S,d:d,par:pr,con:pr?(straight?'straight':'elbow'):'none'});
    if(isF)break;
    var nx=chain[ci+1],ks2=sxKids(S),pi=ks2.indexOf(nx);
    if(nx===F){Prow=r;var before=ks2.slice(0,pi),after=ks2.slice(pi+1);r.sibA=after;
      var nb=ex.sib?before.length:Math.min(before.length,L.sib),na=ex.sib?after.length:Math.min(after.length,L.sib);
      var hb=before.length-nb;if(hb>0)row({t:'more',k:'sib',d:d+1,par:r,con:'stub',nh:hb,ids:before.slice(0,hb).map(function(q){return q.id})});
      before.slice(hb).forEach(function(c){row({t:'sib',n:c,d:d+1,par:r,con:'stub'})});
      r.na=na}
    else if(L.maj){var maj=ks2.slice(0,Math.max(0,pi)).filter(function(c){return c.w>=1}).slice(-L.maj);maj.forEach(function(c){row({t:'maj',n:c,d:d+1,par:r,con:'stub'})})}
    prev=r}
  var fr=rows.filter(function(q){return q.t==='focus'})[0];
  /* gałęzie / dopływy ogniska: strona, kolejność i długość z ryciny (sxSides); obie strony pnia, odejścia nieparzyste „do przodu” */
  var GS=sxSides(F),K0=GS.list,nk0=ex.kids?K0.length:Math.min(K0.length,K0.length>L.kids?L.kids-1:L.kids),eD=lmkFor(F.id,'dist'),shownK=[];
  /* nadmiar: chowane najpierw drobne odejścia (bez dalszych gałęzi, ranga 0, nie końcowe) – pień, przedłużenie i podział zostają */
  var hidK=[];if(nk0<K0.length){var pr0=K0.map(function(it,i){var c=it.c;return [(it.side==='C'||it.at>=.95?100:0)+(c.w||0)*10+Math.min(5,sxKids(c).length)+(it.side==='B'||it.side==='M'?1:0),i]});
    pr0.sort(function(a,b){return a[0]-b[0]||b[1]-a[1]});var drop={};pr0.slice(0,K0.length-nk0).forEach(function(z){drop[z[1]]=1});hidK=K0.filter(function(it,i){return drop[i]});K0=K0.filter(function(it,i){return !drop[i]})}
  var K=K0.concat(hidK),nk=K0.length;
  var bP=-1;if(eD){var ba=null;K.forEach(function(it){if(it.c.id===eD.before)ba=it.at});if(ba!=null)for(var q0=0;q0<K0.length;q0++)if(K0[q0].at>=ba-.02){bP=q0;break}if(bP<0&&ba!=null)bP=K0.length}
  fr.hasK=K.length>0;fr.two=GS.two;fr.GS=GS;
  var hd={L:GS.hdr.L,R:GS.hdr.R};if((!GS.mid||GS.best!=='body')&&!GS.limb){hd={L:'',R:''};['L','R'].forEach(function(S){var gs={},n=0;K0.forEach(function(it){if(it.side!==S&&!(it.side==='B'&&it.ls===S)&&!(S==='R'&&it.side==='M'))return;n++;gs[it.c.p&&it.c.p.g?it.c.p.n:'']=1});var k=Object.keys(gs);if(n&&k.length===1&&k[0])hd[S]=k[0]})}
  if(GS.two&&nk&&(hd.L||hd.R))row({t:'hdr',hL:hd.L,hR:hd.R,par:null,d:fr.d+1});fr.hd=hd;
  var lft=function(z){return z.side==='L'},rgt=function(z){return z.side==='R'||z.side==='M'};
  function subs(r,it){var gk=sxKids(it.c);if(L.sub&&GS.two&&(it.side==='L'||it.side==='R'||it.side==='B')&&gk.length>=1&&gk.length<=2&&gk.every(function(g){return !sxKids(g).length})){r.subs=1;gk.forEach(function(g){row({t:'sub',n:g,d:fr.d+2,par:r,con:'sub',side:it.ls||it.side})})}}
  function kr(it,share){shownK.push(it.c.id);return row({t:'kid',n:it.c,d:fr.d+1,par:fr,con:'stub',side:it.side,at:it.at,lenL:it.lenL,lenR:it.lenR,mirror:it.mirror,ls:it.ls,share:share})}
  for(var k=0;k<nk;k++){var it=K[k];
    if(bP>=0&&k===bP){lm.push(row({t:'lmk',e:eD,d:0,x1:-1}));bP=-2}
    /* para po przeciwnych stronach na tej samej wysokości – jeden wiersz (gałęzie drugiego rzędu pod nim) */
    var nx=k+1<nk&&k+1!==bP?K[k+1]:null,pair=nx&&(lft(it)&&rgt(nx)||rgt(it)&&lft(nx))&&Math.abs(it.at-nx.at)<.06;
    var r1=kr(it,null);if(pair){var r2=kr(nx,r1);r1.paired=1;k++;subs(r1,it);subs(r2,nx)}else subs(r1,it)}
  if(nk<K.length){if(bP>=nk){lm.push(row({t:'lmk',e:eD,d:0,x1:-1}));bP=-2}row({t:'more',k:'kids',d:fr.d+1,par:fr,con:'stub',side:'R',nh:K.length-nk,ids:K.slice(nk).map(function(q){return q.c.id})})}
  /* zespolenia ogniska: łuk do partnera, gdy jest na schemacie; inaczej krótkie odejście z nazwą partnera */
  var zs=(F.zesp||[]).map(function(id){return BY[id]}).filter(Boolean);(F.c||[]).forEach(function(c){if(c.typ==='kolo')zs.push(c)});
  var arcs=[];zs.forEach(function(z){var at=null;for(var i=0;i<rows.length;i++)if(rows[i].n===z&&rows[i].t!=='grp'){at=rows[i];break}
    if(at&&z.typ!=='kolo')arcs.push([fr,at]);else row({t:'zesp',n:z,d:fr.d+1,par:fr,con:'dash',side:'R'})});
  /* rodzeństwo po ognisku (pień rodzica biegnie dalej obok poddrzewa ogniska) */
  if(Prow&&Prow.sibA){var aft=Prow.sibA,na2=Prow.na;aft.slice(0,na2).forEach(function(c){row({t:'sib',n:c,d:Prow.d+1,par:Prow,con:'stub'})});
    if(na2<aft.length)row({t:'more',k:'sib',d:Prow.d+1,par:Prow,con:'stub',nh:aft.length-na2,ids:aft.slice(na2).map(function(q){return q.id})})}
  /* ---- pomiar i położenie wierszy ---- */
  var dmax=0;rows.forEach(function(q){if(q.d>dmax)dmax=q.d;q.cx=x(q.d)});var gut=arcs.length?14:0,y=6,lhm=Z.fs*Z.lh,tb=[];
  /* pień ogniska: przy odejściach na obie strony – pośrodku karty; lewa kolumna zaczyna się za pniem rodzica, jeśli ten biegnie dalej */
  var sibAfter=!!(Prow&&Prow.sibA&&Prow.sibA.length),lim0=sibAfter?x(Prow.d)+9:4,xc=x(fr.d);
  /* szerokość lewej kolumny: najdłuższy jednowierszowy podpis po lewej (najwyżej 44% miejsca), reszta dla prawej */
  if(fr.two){var lw=0,lmax=0,av=W-gut-lim0;rows.forEach(function(q){if(q.par!==fr||!q.n)return;var ls=q.side==='L'||q.side==='B'&&q.ls==='L';var sL=q.lenL?clamp(9+7.5*Math.log2(1+q.lenL/18),12,30):17;if(q.side==='L'||q.side==='B')lmax=Math.max(lmax,sL);
      if(ls){var cnt0=sxKids(q.n).length,fnt=sxFont(550,Z.fs,false),nm=sxHidden(q.n)?'?':q.n.n,full=sxTw(fnt,nm),wd=Math.max.apply(null,nm.split(/[ ]|(?<=-)/).map(function(w){return sxTw(fnt,w)}));lw=Math.max(lw,Math.min(full,Math.max(wd,av*.3))+(cnt0?sxTw(sxFont(700,Z.fsb,false),String(cnt0))+13:0))}});
    rows.forEach(function(q){if(q.t==='sub'&&(q.side==='L'))lw=Math.max(lw,Math.min(sxTw(sxFont(500,Z.fss,false),q.n.n),av*.3)+16)});
    if(fr.hd&&fr.hd.L)lw=Math.max(lw,sxTw(sxFont(550,Z.fss,true),fr.hd.L)-lmax+4);
    var rmax=0;rows.forEach(function(q){if(q.par===fr&&(q.side==='R'||q.side==='B'))rmax=Math.max(rmax,q.lenR?clamp(9+7.5*Math.log2(1+q.lenR/18),12,30):17)});
    xc=Math.round(lim0+Math.min(Math.max(lw,8),av*.44)+lmax+8);
    /* prawa kolumna nie węższa niż ~38% miejsca */xc=Math.min(xc,Math.round(W-gut-4-rmax-6-av*.38));xc=Math.max(xc,x(fr.d),lim0+lmax+40)}
  fr.cx=xc;
  rows.forEach(function(q){if(q.par===fr&&q.t!=='sub')q.cx=xc});
  function sl(len){return len?clamp(9+7.5*Math.log2(1+len/18),12,30):17}
  rows.forEach(function(q){var n=q.n,font,fs,txt,it=false,maxW,xT;
    if(q.t==='hdr'){fs=Z.fss;font=sxFont(550,fs,true);q.font=font;q.fs=fs;var lh0=fs*Z.lh;q.top=y;q.h=lh0+4;q.anchor=y+q.h/2;q.lh=lh0;q.hw=[q.hL?sxTw(font,q.hL):0,q.hR?sxTw(font,q.hR):0];q.hx=[xc-12,xc+12];y+=q.h;return}
    if(q.t==='lmk'){if(q.x1===-1)q.x1=fr.two?lim0:x(fr.d)-3;fs=Z.fsc;font=sxFont(500,fs,true);var xl=Math.max(x(Math.min(dmax,fr.d+1)),q.i>fr.i?xc:0)+10,mw=Math.max(80,W-4-xl-gut);q.lines=sxWrap(q.e.cap,font,mw,3);q.font=font;q.fs=fs;
      var lh=fs*Z.lh;q.top=y;q.h=5+q.lines.length*lh+3;q.ly=y+2.5;q.anchor=q.ly;q.lw=q.lines.map(function(s){return sxTw(font,s)});q.tx=W-4-gut;q.lh=lh;y+=q.h;return}
    if(q.t==='heart'||q.t==='anc'||q.t==='focus'){fs=q.t==='focus'?Z.fsf:Z.fs;font=sxFont(q.t==='focus'?700:(q.t==='heart'?600:600),fs,false);xT=q.t==='heart'||q.heart?x(q.d)+11:x(q.d)+8}
    else if(q.t==='grp'){fs=Z.fss;font=sxFont(500,fs,true);xT=x(q.d)+2}
    else if(q.t==='more'){fs=Z.fss;font=sxFont(650,fs,false);xT=x(q.d)+10}
    else if(q.t==='ell'){fs=Z.fss;font=sxFont(600,fs,false);xT=x(q.d)+8}
    else if(q.t==='zesp'){fs=Z.fss;font=sxFont(550,fs,true);xT=x(q.d)+10}
    else{fs=q.t==='kid'?Z.fs:Z.fss;font=sxFont(q.t==='kid'?(n.u==='dalej'?650:550):500,fs,false);xT=x(q.d)+10}
    if(q.t==='focus'){xT=q.cx+(q.heart?11:8);if(!fr.hasK&&q.con!=='none')xT=q.cx+10}
    /* strona odejścia (gałęzie ogniska): położenie podpisu */
    var side=q.side,al='start',xr=0,lim=W-4-gut;q.sl=0;
    if(q.par===fr&&side){var slL=sl(q.lenL),slR=sl(q.lenR);q.slL=slL;q.slR=slR;
      if(side==='R')xT=xc+slR+6;else if(side==='L'){al='end';xr=xc-slL-6}else if(side==='B'){if(q.ls==='L'){al='end';xr=xc-slL-6}else xT=xc+slR+6}
      else if(side==='M')xT=xc+21;else if(side==='C')xT=xc+10;else xT=xc+14}
    if(q.t==='sub'){var P0=q.par,xe=P0.side==='L'||P0.ls==='L'?xc-P0.slL:xc+P0.slR;q.xe=xe;if(side==='L'){al='end';xr=xe-12}else xT=xe+12}
    /* układ oddechowy (OZ): drzewo części, nie naczyń */
    txt=q.t==='more'?('+'+q.nh+' '+(q.k==='sib'?(VZ?plN(q.nh,'inny dopływ','inne dopływy','innych dopływów'):OZ?plN(q.nh,'inna część','inne części','innych części'):plN(q.nh,'inna gałąź','inne gałęzie','innych gałęzi')):(VZ?plN(q.nh,'dopływ','dopływy','dopływów'):OZ?plN(q.nh,'część','części','części'):plN(q.nh,'gałąź','gałęzie','gałęzi'))))
      :q.t==='ell'?('⋯ '+q.nh+' '+(OZ?plN(q.nh,'struktura','struktury','struktur'):plN(q.nh,'naczynie','naczynia','naczyń')))
      :q.t==='zesp'?((n.typ==='kolo'?'':'zespolenie: ')+sxName(n)):sxName(n);
    q.hide=n&&q.t!=='grp'&&q.t!=='zesp'&&sxHidden(n);if(q.hide)txt='?';
    var cnt=(q.t==='kid'||q.t==='sib'||q.t==='maj')&&n?sxKids(n).length:0;q.cnt=cnt;
    var bw=cnt?sxTw(sxFont(700,Z.fsb,false),String(cnt))+9:0;
    q.al=al;
    if(al==='end'){xr-=bw?bw+4:0;maxW=xr-lim0;q.lines=q.hide?['?']:sxWrap(txt,font,Math.max(12,maxW),7);q.tx=xr}
    else{maxW=W-4-xT-gut-(bw?bw+5:0);q.lines=q.hide?['?']:sxWrap(txt,font,Math.max(12,maxW),7);q.tx=xT}
    q.font=font;q.fs=fs;
    var lh=fs*Z.lh,rh=Math.max(q.par===fr&&fr.two||q.t==='sub'?Z.row-4:Z.row,lh+(q.t==='sub'?3:5)),y0=q.share?q.share.top:y;q.top=y0;q.anchor=q.share?q.share.anchor:y0+rh/2;q.h=(q.anchor-y0)+rh/2+(q.lines.length-1)*lh;q.lh=lh;q.lw=q.lines.map(function(s){return sxTw(font,s)});
    if(bw){var ll=q.lw[q.lw.length-1];q.bx=al==='end'?xr+4:q.tx+ll+5;q.bw=bw;q.by=q.anchor+(q.lines.length-1)*lh;q.bh=Math.min(Z.fsb*.69,lh/2-.3)}
    if(q.share)y=Math.max(y,q.top+q.h);else y+=q.h});
  var H=Math.ceil(y+6);
  /* pnie: od wiersza do ostatniego dołączonego wiersza */
  rows.forEach(function(q){q.end=null});rows.forEach(function(q){var p=q.par;if(!p||q.t==='sub')return;var yy=q.con==='straight'?(Math.abs(p.cx-q.cx)>1?q.anchor-11:q.anchor):q.side==='C'||q.side==='M'?q.anchor:q.anchor-4;if(p.end==null||yy>p.end)p.end=yy});
  /* pola tekstu (do testów: bez nakładania, bez wychodzenia poza kartę) */
  rows.forEach(function(q){if(q.t==='hdr'){if(q.hL)tb.push({r:q.i,b:[q.hx[0]-q.hw[0],q.top+2,q.hx[0],q.top+2+q.lh]});if(q.hR)tb.push({r:q.i,b:[q.hx[1],q.top+2,q.hx[1]+q.hw[1],q.top+2+q.lh]});return}
    if(!q.lines)return;var lh=q.lh;
    if(q.t==='lmk'){q.lines.forEach(function(s,i){var yb=q.ly+4+i*lh;tb.push({r:q.i,b:[q.tx-q.lw[i],yb,q.tx,yb+lh]})});return}
    if(q.al==='end'){q.lines.forEach(function(s,i){var c=q.anchor+i*lh;tb.push({r:q.i,b:[q.tx-q.lw[i],c-lh/2,q.tx,c+lh/2]})})}
    else q.lines.forEach(function(s,i){var c=q.anchor+i*lh;tb.push({r:q.i,b:[q.tx,c-lh/2,q.tx+q.lw[i],c+lh/2]})});
    if(q.bw)tb.push({r:q.i,b:[q.bx,q.by-q.bh,q.bx+q.bw,q.by+q.bh],badge:1})});
  return {rows:rows,arcs:arcs,W:W,H:H,Z:Z,VZ:VZ,F:F,dev:dev,tb:tb,gut:gut,shownK:shownK,lm:lm,ms:performance.now()-t0,x:x,dmax:dmax,xc:xc,GS:GS}}
/* dopasowanie do wysokości: kolejne ograniczenia, aż się zmieści (rozwinięcia użytkownika mają pierwszeństwo – wtedy przewijanie) */
function sxLayout(F,W,dev,maxH,ex){ex=ex||{};var steps=[{anc:4,maj:3,sib:3,kids:40,sub:1},{anc:4,maj:0,sib:3,kids:40,sub:1},{anc:3,maj:0,sib:2,kids:40,sub:1},{anc:2,maj:0,sib:1,kids:40,sub:1},{anc:2,maj:0,sib:0,kids:40,sub:1},{anc:1,maj:0,sib:0,kids:40,sub:1},{anc:1,maj:0,sib:0,kids:40},{anc:1,maj:0,sib:0,kids:14},{anc:1,maj:0,sib:0,kids:10},{anc:1,maj:0,sib:0,kids:8},{anc:1,maj:0,sib:0,kids:7},{anc:1,maj:0,sib:0,kids:6},{anc:1,maj:0,sib:0,kids:5}],t0=performance.now(),Lo=null;
  steps=steps.concat([{anc:1,maj:0,sib:0,kids:4},{anc:1,maj:0,sib:0,kids:3}]);
  /* najmniejszy krok, przy którym się mieści: wysokość maleje z kolejnymi krokami – wyszukiwanie połówkowe (zwykle 1–4 układy) */
  var i=0;Lo=sxBuild(F,W,dev,steps[0],ex);if(Lo.H>maxH){var lo=1,hi=steps.length-1,bestL=null,bi=hi;while(lo<=hi){var m=(lo+hi)>>1,Lm=sxBuild(F,W,dev,steps[m],ex);if(Lm.H<=maxH){bestL=Lm;bi=m;hi=m-1}else lo=m+1}
    if(bestL){Lo=bestL;i=bi}else{Lo=sxBuild(F,W,dev,steps[steps.length-1],ex);i=steps.length-1}}
  Lo.ms=performance.now()-t0;Lo.step=i;return Lo}

/* ---------- rysunek SVG ---------- */
function sxEsc(s){return esc(String(s))}
function sxSvg(Lo){var Z=Lo.Z,rows=Lo.rows,x=Lo.x,W=Lo.W,H=Lo.H,VZ=Lo.VZ,o=[],r=4.5,top=[];Lo.fr0=rows.filter(function(q){return q.t==='focus'})[0];
  function wv(n,t){var w=n?(n.w||0):0;if(t==='heart')return 5.4;if(t==='focus')return w>=2?5.4:w===1?4.4:3.4;if(t==='anc')return w>=2?5:w===1?3.8:2.8;if(t==='kid'||t==='maj')return w>=2?3.4:w===1?2.8:2;if(t==='sib')return 1.8;if(t==='sub')return 1.7;return 1.4}
  function cls(n){return n&&(n.sys==='v'||n.sys==='o')?n.sys:'a'}
  /* linie orientacyjne (pod wszystkim) */
  rows.forEach(function(q){if(q.t!=='lmk')return;o.push('<path class="lm" d="M'+(q.x1?q.x1:2)+' '+q.ly.toFixed(1)+'H'+(W-2)+'"/>');
    q.lines.forEach(function(s,i){o.push('<text class="lc" x="'+q.tx.toFixed(1)+'" y="'+(q.ly+4+i*q.lh+q.fs*.98).toFixed(1)+'" text-anchor="end" font-size="'+q.fs+'">'+sxEsc(s)+'</text>')})});
  /* pnie i odejścia */
  var halo=[],ln=[];
  rows.forEach(function(q){var n=q.n,p=q.par,sys=cls(n||(p&&p.n)||Lo.F),wq=wv(n,q.t);
    if(q.t==='heart'||(q.t==='focus'&&q.heart)){var cx=q.cx,cy=q.anchor;ln.push('<path class="s '+sys+' hf" d="M'+cx+' '+(cy+5)+'c-5.5-3.6-7.5-6.2-7.5-8.6a3.75 3.75 0 0 1 7.5-0.6a3.75 3.75 0 0 1 7.5 0.6c0 2.4-2 5-7.5 8.6z"/>')}
    /* odejścia ogniska na obie strony pnia (strona z ryciny) */
    if(p&&p===Lo.fr0&&q.side&&q.t!=='sub'){sxSide(q,p.cx,ln,VZ,sys,wq,r);return}
    if(q.t==='sub'){var xe=q.xe,P0=q.par,dir=xe<P0.cx?-1:1,y1=q.anchor,y0=P0.anchor;ln.push('<path class="s '+sys+'" d="M'+xe+' '+y0+'V'+(y1-3)+'Q'+xe+' '+y1+' '+(xe+dir*3)+' '+y1+'H'+(xe+dir*7)+'" stroke-width="'+wq+'"/>');ln.push(sxTip(xe+dir*7,y1,VZ,sys,1.4,dir));return}
    if(p){var px=p.cx,y=q.anchor,cx2=q.cx,wp=wv(p.n,p.t);
      if(q.con==='elbow'){var path='M'+px+' '+(y-r)+'Q'+px+' '+y+' '+(px+r)+' '+y+'H'+(cx2-r)+'Q'+cx2+' '+y+' '+cx2+' '+(y+r);
        if(q.t==='focus'&&!q.hasK)path='M'+px+' '+(y-r)+'Q'+px+' '+y+' '+(px+r)+' '+y+'H'+(cx2+4);
        if(q.t==='focus')halo.push('<path class="halo" d="'+path+'" stroke-width="'+(wq+5)+'"/>');
        ln.push('<path class="s '+sys+(q.t==='focus'?' f':'')+(q.t==='ell'?' dot':'')+'" d="'+path+'" stroke-width="'+(q.t==='ell'?1.6:wq)+'"/>');
        if(q.t==='focus'&&!q.hasK)ln.push(sxTip(cx2+4,y,VZ,sys,wq))}
      else if(q.con==='straight'&&Math.abs(px-cx2)>1){var jy=y-r-2,pj='M'+px+' '+(jy-r)+'Q'+px+' '+jy+' '+(px+r)+' '+jy+'H'+(cx2-r)+'Q'+cx2+' '+jy+' '+cx2+' '+(jy+r)+'V'+(y+r);
        if(q.t==='focus')halo.push('<path class="halo" d="'+pj+'" stroke-width="'+(wq+5)+'"/>');ln.push('<path class="s '+sys+(q.t==='focus'?' f':'')+'" d="'+pj+'" stroke-width="'+wq+'"/>')}
      else if(q.con==='straight'){ln.push('<path class="tk" d="M'+(cx2-5)+' '+y+'H'+(cx2+5)+'"/>')}
      else if(q.con==='stub'||q.con==='dash'){var x1=cx2+3,d='M'+px+' '+(y-r)+'Q'+px+' '+y+' '+(px+r)+' '+y+'H'+x1;
        if(q.t==='focus')halo.push('<path class="halo" d="'+d+'" stroke-width="'+(wq+5)+'"/>');
        ln.push('<path class="s '+sys+(q.t==='sib'||q.t==='more'?' lt':'')+(q.con==='dash'||q.t==='more'?' dash':'')+(q.t==='focus'?' f':'')+'" d="'+d+'" stroke-width="'+(q.t==='more'?1.4:wq)+'"/>');
        if(q.t!=='more'&&q.t!=='zesp')ln.push(sxTip(x1,y,VZ,sys,q.t==='focus'?wq:Math.max(1.6,wq)))}}
    /* pień w dół do ostatniego dołączonego wiersza */
    if(q.end!=null&&q.t!=='lmk'){var tx=q.cx,y0=q.con==='elbow'?q.anchor+r:q.anchor+(q.t==='heart'||q.heart?5:0),y1=q.end;
      if(y1>y0+.5){if(q.t==='focus')halo.push('<path class="halo" d="M'+tx+' '+y0+'V'+y1+'" stroke-width="'+(wq+5)+'"/>');
        ln.push('<path class="s '+sys+(q.t==='focus'?' f':'')+(q.t==='ell'?' dot':'')+'" d="M'+tx+' '+y0+'V'+y1.toFixed(1)+'" stroke-width="'+(q.t==='ell'?1.6:wq)+'"/>');
        /* kierunek przepływu na osi (tętnice od serca, żyły do serca) – na dłuższych odcinkach osi */
        if((q.t==='heart'||q.t==='anc'||q.t==='ell')&&y1-y0>30){var ny=null;rows.forEach(function(c){if(c.par===q&&(c.t==='anc'||c.t==='focus'||c.t==='ell'))ny=c.anchor});
          if(ny&&ny-y0>30){var my=(y0+(ny-(rows[0]&&0)))/2;my=y0+(ny-y0)*.5;ln.push(sxChev(tx,my,VZ?-1:1,sys,wq))}}}}});
  o.push(halo.join(''));o.push(ln.join(''));
  /* zespolenia: cienkie łuki w prawym marginesie */
  Lo.arcs.forEach(function(a){var ya=a[0].anchor,yb=a[1].anchor,xg=W-7;o.push('<path class="zs '+cls(Lo.F)+'" d="M'+(xg-5)+' '+ya+'C'+(xg+3)+' '+ya+' '+(xg+3)+' '+yb+' '+(xg-5)+' '+yb+'"/><circle class="zd '+cls(Lo.F)+'" cx="'+(xg-5)+'" cy="'+ya+'" r="1.8"/><circle class="zd '+cls(Lo.F)+'" cx="'+(xg-5)+'" cy="'+yb+'" r="1.8"/>')});
  /* wiersze: pole stuknięcia, podpis, licznik */
  rows.forEach(function(q){if(q.t!=='hdr')return;if(q.hL)o.push('<text class="lc hd" x="'+q.hx[0]+'" y="'+(q.top+2+q.lh*.5+q.fs*.36).toFixed(1)+'" text-anchor="end" font-size="'+q.fs+'">'+sxEsc(q.hL)+'</text>');if(q.hR)o.push('<text class="lc hd" x="'+q.hx[1]+'" y="'+(q.top+2+q.lh*.5+q.fs*.36).toFixed(1)+'" font-size="'+q.fs+'">'+sxEsc(q.hR)+'</text>')});
  rows.forEach(function(q){if(q.t==='lmk'||q.t==='hdr')return;var n=q.n,act0=q.t==='grp'?'':q.t==='more'?'more':q.t==='ell'?'anc':q.t==='heart'||q.heart?'heart':n?(q.hide?'rev':'go'):'';
    var c='r '+q.t+' '+cls(n)+(q.hide?' qh':'');
    o.push('<g class="'+c+'"'+(act0?' data-a="'+act0+'" data-i="'+q.i+'"':'')+(n?' data-id="'+sxEsc(n.id)+'"':'')+'>');
    /* pole stuknięcia: cały wiersz; w wierszu z parą po obu stronach pnia – tylko połowa po stronie odejścia */
    var hx0=0,hx1=W;if(q.share||q.paired){var xcn=Lo.fr0.cx;if(q.side==='L'||q.side==='B'&&q.ls==='L')hx1=xcn;else hx0=xcn}
    if(act0)o.push('<rect class="h" x="'+hx0.toFixed(1)+'" y="'+q.top.toFixed(1)+'" width="'+(hx1-hx0).toFixed(1)+'" height="'+q.h.toFixed(1)+'" rx="6"/>');
    if(q.t==='focus'){var wmax=Math.max.apply(null,q.lw);o.push('<rect class="fb" x="'+(q.tx-4).toFixed(1)+'" y="'+(q.anchor-q.lh/2-1.5).toFixed(1)+'" width="'+(wmax+8).toFixed(1)+'" height="'+(q.lines.length*q.lh+3).toFixed(1)+'" rx="6"/>')}
    if(q.hide){o.push('<rect class="qb" x="'+(q.al==='end'?q.tx-16:q.tx-2)+'" y="'+(q.anchor-8.5)+'" width="18" height="17" rx="8.5"/>')}
    o.push('<text class="t" x="'+q.tx.toFixed(1)+'"'+(q.al==='end'?' text-anchor="end"':'')+' font-size="'+q.fs+'"'+(q.font.indexOf('italic')===0?' font-style="italic"':'')+' font-weight="'+q.font.split(' ')[q.font.indexOf('italic')===0?1:0]+'">');
    q.lines.forEach(function(s,i){o.push('<tspan x="'+(q.hide?(q.al==='end'?q.tx-4:q.tx+5):q.tx).toFixed(1)+'" y="'+(q.anchor+i*q.lh+q.fs*.36).toFixed(1)+'">'+sxEsc(s)+'</tspan>')});o.push('</text>');
    if(q.bw)o.push('<rect class="bd" x="'+q.bx.toFixed(1)+'" y="'+(q.by-q.bh).toFixed(1)+'" width="'+q.bw.toFixed(1)+'" height="'+(q.bh*2).toFixed(1)+'" rx="'+q.bh.toFixed(1)+'"/><text class="bt" x="'+(q.bx+q.bw/2).toFixed(1)+'" y="'+(q.by+Z.fsb*.36).toFixed(1)+'" font-size="'+Z.fsb+'" text-anchor="middle">'+q.cnt+'</text>');
    o.push('</g>')});
  return '<svg class="mt-sxs" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" role="presentation">'+o.join('')+'</svg>'}
/* grot na końcu odejścia: tętnica – na zewnątrz (od serca); żyła – strzałka na odejściu ku pniowi (do serca) */
function sxTip(x,y,VZ,sys,w,dir){var a=Math.max(3.2,w*.9+1.6),k=dir||1;if(VZ)return '<path class="tp '+sys+'" d="M'+(x-k*a*2.1)+' '+y+'l'+(k*a*1.25)+' '+(-a*.85)+'v'+(a*1.7)+'z"/>';return '<path class="tp '+sys+'" d="M'+(x+k*a*1.3)+' '+y+'l'+(-k*a*1.3)+' '+(-a*.8)+'v'+(a*1.6)+'z"/>'}
/* grot w dół (koniec pnia / przedłużenie): tętnica – w dół (od serca), żyła – w górę (do serca) */
function sxTipV(x,y,VZ,sys,w){var a=Math.max(3.2,w*.8+1.6);if(VZ)return '<path class="tp '+sys+'" d="M'+x+' '+(y-a*1.3)+'l'+(-a*.85)+' '+(a*1.3)+'h'+(a*1.7)+'z"/>';return '<path class="tp '+sys+'" d="M'+x+' '+(y+a*1.3)+'l'+(-a*.85)+' '+(-a*1.3)+'h'+(a*1.7)+'z"/>'}
/* odejście ogniska po stronie: L/R – kreska z łagodnym łukiem i grotem; B – na obie strony (odbicie lustrzane jaśniejsze, gdy na rycinie
   narysowano tylko jedną stronę); M – nieparzyste ku przodowi: kółko na pniu (naczynie biegnie ku patrzącemu) i przerywany odnośnik;
   C – przedłużenie: pień biegnie dalej, grot na końcu */
function sxSide(q,xc,ln,VZ,sys,w,r){var y=q.anchor,lt=q.t==='more'||q.t==='zesp';
  function arm(dir,len,light){var e=xc+dir*len,d='M'+xc+' '+(y-r)+'Q'+xc+' '+y+' '+(xc+dir*r)+' '+y+'H'+e;ln.push('<path class="s '+sys+(light||lt?' lt':'')+(q.t==='more'||q.t==='zesp'?' dash':'')+'" d="'+d+'" stroke-width="'+(q.t==='more'?1.4:w)+'"/>');if(!lt)ln.push(sxTip(e,y,VZ,sys,Math.max(1.6,w),dir))}
  if(q.side==='L')arm(-1,q.slL);else if(q.side==='R')arm(1,q.slR);
  else if(q.side==='B'){arm(-1,q.slL,q.mirror&&q.ls!=='L');arm(1,q.slR,q.mirror&&q.ls==='L')}
  else if(q.side==='M'){ln.push('<path class="s '+sys+' dash" d="M'+(xc+5)+' '+y+'H'+(xc+17)+'" stroke-width="1.3"/><circle class="fr '+sys+'" cx="'+xc+'" cy="'+y+'" r="'+Math.max(3.6,w*.9)+'"/><circle class="fd '+sys+'" cx="'+xc+'" cy="'+y+'" r="1.3"/>')}
  else if(q.side==='C'){ln.push('<path class="tk" d="M'+(xc-5)+' '+y+'H'+(xc+5)+'"/>');ln.push(sxTipV(xc,y+7,VZ,sys,w))}}
function sxChev(x,y,dir,sys,w){var a=Math.max(3,w*.8);return '<path class="cv" d="M'+(x-a)+' '+(y-dir*a*.55)+'L'+x+' '+(y+dir*a*.55)+'L'+(x+a)+' '+(y-dir*a*.55)+'"/>'}

/* ---------- ognisko: wybór albo kamera ---------- */
function sxRootFor(sys){if(sys==='v'&&ROOTZ)return ROOTZ;return BY['luk-aorty']||ROOT}
function sxFocus(){var n=ST.sel&&BY[ST.sel];if(n)return n;if(SX.auto&&BY[SX.auto])return BY[SX.auto];return sxRootFor(ST.sys==='v'?'v':'a')}
/* ocena widoku: długość na ekranie × √(1+kaliber px) × ranga; tablica zajmująca widok – jej naczynie kluczowe; widok całości – przegląd */
function sxScore(){var s=V.safe,k=V.k,kz=kzOf(V.z),wr=[(s[0]-V.tx)/k,(s[1]-V.ty)/k,(s[2]-V.tx)/k,(s[3]-V.ty)/k],va=(wr[2]-wr[0])*(wr[3]-wr[1]),S={},best=null;
  /* tablica w widoku */
  FRL.forEach(function(f){if(!f.plate||!f.key||!BY[f.key])return;var kn=BY[f.key];while(kn&&!kn.art)kn=kn.p;if(!kn)return;var b=f.bb,ix=Math.max(0,Math.min(b[2],wr[2])-Math.max(b[0],wr[0])),iy=Math.max(0,Math.min(b[3],wr[3])-Math.max(b[1],wr[1])),ia=ix*iy,pa=(b[2]-b[0])*(b[3]-b[1]);
    if(ia/va>.33&&ia/pa>.55&&act(kn)){var sc=ia/va;if(!best||sc>best.s)best={s:sc,id:kn.id,plate:f.id}}});
  if(best)return {id:best.id,why:'plate '+best.plate,S:null};
  /* przegląd całości */
  var B=FR.body.bb,bx=Math.max(0,Math.min(B[2],wr[2])-Math.max(B[0],wr[0])),by=Math.max(0,Math.min(B[3],wr[3])-Math.max(B[1],wr[1]));
  if(bx*by>.72*(B[2]-B[0])*(B[3]-B[1]))return {id:sxRootFor(ST.sys==='v'?'v':'a').id,why:'overview',S:null};
  var cx=(wr[0]+wr[2])/2,cy=(wr[1]+wr[3])/2,hd=Math.hypot(wr[2]-wr[0],wr[3]-wr[1])/2;
  /* okolica widoku: ramka okolicy (MTL.R) najbliższa środkowi widoku; naczynia tej okolicy (pole r danych) liczą się mocniej */
  var vr=null,vd=1e18;D.regiony.forEach(function(g){var q=MTL.R[g.id];if(!q)return;var d=Math.hypot((q[0]+q[2])/2-cx,(q[1]+q[3])/2-cy)/Math.sqrt(Math.max(1,(q[2]-q[0])*(q[3]-q[1])));if(d<vd){vd=d;vr=g.id}});
  INS.forEach(function(I){var n=I.n;if(!act(n)||!shown(n,kz)||I.ci>=chainM(I.head,kz))return;var T=I.head.T,bb=T.bb;if(!bbHit(bb,wr))return;
    var st=T.st,i0=Math.max(0,Math.floor(I.s0/st)),i1=Math.min(T.n-1,Math.ceil(I.s1/st)),step=Math.max(1,Math.round(5/k/st)),len=0,rr=0,cnt=0;
    for(var i=i0;i<=i1;i+=step){var X=T.X[i],Y=T.Y[i];if(X>=wr[0]&&X<=wr[2]&&Y>=wr[1]&&Y<=wr[3]){var dc=Math.hypot(X-cx,Y-cy)/hd;len+=step*st*k*(1.3-.85*Math.min(1,dc));rr+=T.R[i]*k;cnt++}}
    if(!len)return;var rpx=rr/cnt,sc=len*Math.sqrt(1+rpx)*(1+.6*(n.w||0))*(I.f.plate?1.15:1)*(n.r===vr?1.8:1);S[n.id]=(S[n.id]||0)+sc});
  var win=null;for(var id in S)if(!win||S[id]>S[win])win=id;return {id:win,why:'score',S:S,vr:vr}}
function sxAutoNow(){if(!V.open||ST.sel)return;var r=sxScore(),c=SX.auto;if(!r.id)return;
  /* histereza: bieżące ognisko zostaje, póki ma ≥ 70% oceny zwycięzcy (i jest widoczne) */
  if(c&&r.S&&r.S[c]&&r.S[r.id]&&r.S[c]>=.7*r.S[r.id]&&BY[c]&&act(BY[c]))r.id=c;
  SX.why=r.why+(r.vr?' '+r.vr:'');if(r.id!==SX.auto){SX.auto=r.id;SX.n++;sxRender()}}
/* wywoływane z klatki, gdy kamera stanęła */
function sxSettle(){clearTimeout(SX.stT);if(!SX.el||ST.sel)return;SX.stT=setTimeout(function(){if(camMoving()||GES)return;sxAutoNow()},120)}

/* ---------- karta: DOM, położenie, stan ---------- */
var SXI={tree:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3v18"/><path d="M7 8q0 3 3 3h4"/><path d="M7 15q0 3 3 3h7"/><circle cx="16.5" cy="11" r="1.6" fill="currentColor"/></svg>',
  back:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  chev:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>'};
function sxInit(){if(SX.el)return;var e=document.createElement('section');e.className='mt-sch';e.setAttribute('aria-label','Schemat rozgałęzień');
  e.innerHTML='<div class="mt-sxh"><button class="mt-sxt" data-sx="tog" aria-expanded="true" aria-label="Schemat rozgałęzień – zwiń lub rozwiń">'+SXI.tree+'<span class="mt-sxn">Schemat</span><span class="mt-sxf"></span></button>'
    +'<button class="mt-sxb" data-sx="back" aria-label="Wróć do poprzedniego naczynia" disabled>'+SXI.back+'</button><button class="mt-sxc" data-sx="tog" aria-label="Zwiń schemat">'+SXI.chev+'</button></div>'
    +'<div class="mt-sxw"><div class="mt-sxbd" tabindex="0" role="tree" aria-label="Schemat: droga od serca i rozgałęzienia. Strzałki: w górę – naczynie nadrzędne, w dół – pierwsza gałąź, w lewo i w prawo – sąsiednie gałęzie, Enter – pokaż na rycinie."></div></div>';
  SX.el=e;SX.body=$('.mt-sxbd',e);stage.appendChild(e);
  e.addEventListener('click',sxClick);e.addEventListener('pointerover',sxOver);e.addEventListener('pointerout',sxOut);SX.body.addEventListener('keydown',sxKey);
  /* kółko i gesty w obrębie karty nie przesuwają ryciny; poza kartą nic nie jest blokowane */
  e.addEventListener('wheel',function(ev){ev.stopPropagation()},{passive:true})}
function sxLoad(){try{return JSON.parse(localStorage.getItem(SXKEY)||'{}')||{}}catch(_){return {}}}
function sxIsOpen(){var d=sxDev();if(SX.open&&SX.open[d]!=null)return !!SX.open[d];return d!=='phone'}
function sxSetOpen(on){var d=sxDev();SX.open=SX.open||{};SX.open[d]=on?1:0;try{var s=sxLoad();s[d]=on?1:0;localStorage.setItem(SXKEY,JSON.stringify(s))}catch(_){}sxPlace();sxRender(true);layoutPan()}
/* położenie: komputer – na górze prawej kolumny (opis pod nim), tablet – prawy górny róg pod paskiem, telefon – pigułka pod paskiem,
   rozwinięta karta między paskiem a arkuszem */
function sxPlace(){if(!SX.el||!root)return;var dev=sxDev(),on=sxIsOpen(),e=SX.el,sr=stage.getBoundingClientRect(),tb=$('.mt-tools',root).getBoundingClientRect();
  SX.dev=dev;e.classList.toggle('closed',!on);e.setAttribute('data-dev',dev);root.classList.toggle('mt-sxo',on);root.classList.toggle('mt-sxd',dev==='desktop');
  $$('[data-sx=tog]',e).forEach(function(b){b.setAttribute('aria-expanded',on?'true':'false')});
  var top=dev==='desktop'?12:Math.round(tb.bottom-sr.top+8),H=sr.height,maxH;
  if(dev==='desktop')maxH=Math.round(Math.min(window.innerHeight*.4,H-220));
  else{var bot=H-12;if(pan&&!pan.hidden){var pr=pan.getBoundingClientRect();bot=Math.min(bot,pr.top-sr.top-10)}var zb=V.sysb&&V.sysb.firstChild?V.sysb.getBoundingClientRect():null;if(zb&&zb.height)bot=Math.min(bot,zb.top-sr.top-8);
    maxH=Math.round(Math.max(110,Math.min(H*(dev==='phone'?.42:.4),bot-top-44-(dev==='phone'?150:0))))}
  e.style.top=top+'px';SX.maxH=maxH;SX.body.style.maxHeight=maxH+'px'}
/* szerokość treści karty */
function sxWidth(){var dev=sxDev();if(dev==='desktop')return 344;if(dev==='tablet')return 282;return Math.round(Math.min(V.W-20,380)-20)}
function sxRender(force){if(!SX.el||!V.open)return;var F=sxFocus(),dev=sxDev(),on=sxIsOpen(),W=sxWidth(),qk=ST.quiz?Object.keys(QR).length+':'+ST.sel:'',
    key=[F.id,dev,W,SX.maxH,ST.quiz,qk,JSON.stringify(SX.exp[F.id]||{}),on?1:0].join('|');
  var fe=$('.mt-sxf',SX.el);fe.textContent=sxHidden(F)?'?':F.n;fe.className='mt-sxf '+(F.sys==='v'||F.sys==='o'?F.sys:'a');
  $('[data-sx=back]',SX.el).disabled=!SX.hist.length;SX.el.classList.toggle('v',F.sys==='v');SX.el.classList.toggle('o',F.sys==='o');
  if(SX.F&&SX.F!==F&&!SX.goBack){/* historia ogniska (do „wróć”) */if(SX.hist[SX.hist.length-1]!==SX.F.id)SX.hist.push(SX.F.id);if(SX.hist.length>30)SX.hist.shift();$('[data-sx=back]',SX.el).disabled=false}
  SX.goBack=0;var chg=SX.F!==F;SX.F=F;
  if(!on){SX.key='';sxSh((SX.el.offsetHeight+10)+'px');return}
  if(key===SX.key&&!force)return;SX.key=key;
  var rt0=performance.now(),Lo=sxLayout(F,W,dev,SX.maxH,SX.exp[F.id]||{});SX.lay=Lo;SX.ms=Lo.ms;SX.W=W;
  var rt1=performance.now(),html=sxSvg(Lo),old=SX.body.querySelector('svg.mt-sxs:not(.out)');
  var tmp=document.createElement('div');tmp.innerHTML=html;var nsv=tmp.firstChild;
  if(old&&chg&&!RM){old.classList.add('out');nsv.classList.add('in');setTimeout(function(){if(old.parentNode)old.remove()},190)}else if(old)old.remove();
  SX.body.appendChild(nsv);SX.body.style.height=Math.min(Lo.H,SX.maxH)+'px';
  if(chg)SX.body.scrollTop=0;SX.cur=null;sxHoverSync();SX.rt=[+(rt1-rt0).toFixed(1),+(performance.now()-rt1).toFixed(1)];
  sxSh(($('.mt-sxh',SX.el).offsetHeight+Math.min(Lo.H,SX.maxH)+18)+'px');
  if(sxDev()==='desktop'&&pan&&!pan.hidden){/* opis pod schematem */}
  clearTimeout(SX.uT);SX.uT=setTimeout(function(){uiRects()},220)}

/* wysokość karty dla opisu pod nią (komputer): zmienna CSS ustawiana na samym panelu i tylko przy zmianie – zmiana zmiennej
   na korzeniu przeliczała style wszystkich kafli ryciny */
function sxSh(v){if(!pan||SX.shv===v)return;SX.shv=v;pan.style.setProperty('--mt-sh',v)}
/* ---------- zdarzenia karty ---------- */
function sxRow(t){var g=t&&t.closest&&t.closest('g.r[data-i]');if(!g||!SX.lay)return null;return {g:g,q:SX.lay.rows[+g.getAttribute('data-i')]}}
function sxClick(ev){var b=ev.target.closest('[data-sx]');if(b){var a=b.getAttribute('data-sx');
    if(a==='tog'){sxSetOpen(!sxIsOpen());return}
    if(a==='back'){sxBack();return}return}
  var R=sxRow(ev.target);if(!R)return;sxAct(R.q)}
function sxAct(q){var a=q.t==='more'?'more':q.t==='ell'?'anc':(q.t==='heart'||q.heart)?'heart':q.hide?'rev':q.n?'go':'';var F=SX.F;
  if(a==='more'||a==='anc'){var ex=SX.exp[F.id]=SX.exp[F.id]||{};ex[a==='anc'?'anc':q.k]=1;sxRender(true);return}
  if(a==='rev'){QR[q.n.id]=1;save();req();sxRender(true);return}
  if(a==='heart'){if(ST.sel)select(null);SX.auto=null;regFly('all');return}
  if(a==='go'){var n=q.n;if(n.typ==='kolo'){pick(n.id);return}if(n.g)return;select(n.id,'fly')}}
function sxBack(){var id=SX.hist.pop();while(id&&SX.F&&id===SX.F.id)id=SX.hist.pop();if(!id){$('[data-sx=back]',SX.el).disabled=true;return}SX.goBack=1;var n=BY[id];
  if(n&&n.art)select(id,'fly');else{select(null);SX.auto=id;sxRender()}}
function sxOver(ev){if(ev.pointerType&&ev.pointerType!=='mouse')return;var R=sxRow(ev.target),n=R&&R.q.n&&(R.q.n.art||R.q.n.ox)&&!R.q.hide?R.q.n:null;if(n===SX.hov)return;SX.hov=n;HOV=n&&act(n)?n:null;hvDraw();sxHoverSync()}
function sxOut(ev){if(ev.pointerType&&ev.pointerType!=='mouse')return;if(ev.relatedTarget&&SX.el.contains(ev.relatedTarget))return;if(SX.hov){SX.hov=null;HOV=null;hvDraw();sxHoverSync()}}
/* podświetlenie wiersza naczynia wskazanego na rycinie (i odwrotnie) */
function sxHoverSync(){if(!SX.body)return;var id=HOV?HOV.id:null;$$('g.r.hv',SX.body).forEach(function(g){if(g.getAttribute('data-id')!==id)g.classList.remove('hv')});
  if(id)$$('svg.mt-sxs:not(.out) g.r[data-id="'+id+'"]',SX.body).forEach(function(g){g.classList.add('hv')})}
/* klawiatura: strzałki chodzą po drzewie (w górę – nadrzędne, w dół – pierwsza gałąź, w lewo/prawo – rodzeństwo), Enter – lot, Backspace – wróć */
function sxKey(e){var F=SX.F;if(!F)return;var k=e.key,n=null;
  if(k==='ArrowUp'){var p=F.rp;while(p&&!p.art)p=null;n=p}
  else if(k==='ArrowDown'){n=sxKids(F).filter(function(c){return c.art})[0]||null}
  else if(k==='ArrowLeft'||k==='ArrowRight'){var P=F.rp;if(P){var ks=sxKids(P).filter(function(c){return c.art}),i=ks.indexOf(F);n=ks[i+(k==='ArrowLeft'?-1:1)]||null}}
  else if(k==='Enter'){if(F.art)select(F.id,'fly');e.preventDefault();return}
  else if(k==='Backspace'){sxBack();e.preventDefault();return}
  else return;
  e.preventDefault();e.stopPropagation();if(n&&IBY[n.id])select(n.id,'fly')}
/* rozgrzanie pamięci (strony odejść, pomiary i łamanie podpisów przy bieżącej szerokości karty) w wolnych chwilach (po ~40 naczyń, nie w trakcie gestu ani ruchu kamery) */
function sxWarm(){var i=0,L=VES;(function step(){if(!V.open)return;if(GES||camMoving()){setTimeout(step,300);return}var t0=performance.now();
  while(i<L.length&&performance.now()-t0<6){var n=L[i];if(IBY[n.id]){sxSides(n);if(SX.el&&sxIsOpen())sxLayout(n,sxWidth(),sxDev(),SX.maxH,{})}i++}if(i<L.length)setTimeout(step,60)})()}
function sxOpenApp(){sxInit();setTimeout(sxWarm,1500);var s=sxLoad();SX.open={};['phone','tablet','desktop'].forEach(function(d){if(s[d]!=null)SX.open[d]=s[d]});SX.hist=[];SX.F=null;SX.key='';SXW={};SXWR={};sxPlace();sxRender(true);
  if(!ST.sel)setTimeout(sxAutoNow,60)}

/* ---------- strona odejścia z geometrii ryciny ----------
   Dla każdego wystąpienia dziecka J dołączonego do wystąpienia rodzica P (ta sama ramka): kierunek początkowy dziecka d (od punktu
   odejścia ~25% długości, najwyżej 14 jedn. ramki) i styczna rodzica t w punkcie odejścia (w stronę od serca: kierunek rysowania).
   Schemat rysuje pień rodzica pionowo w dół (t → w dół), więc strona = znak iloczynu wektorowego: t×d < 0 → prawa strona schematu,
   > 0 → lewa; |sin| małe (dziecko biegnie wzdłuż pnia) → odejście „do przodu / w linii środkowej”. Położenie wzdłuż rodzica
   (s odejścia / długość) daje kolejność czaszkowo-ogonową. Długość narysowanego dziecka – podpowiedź długości odejścia. */
function sxGeo(c){var L=IBY[c.id];if(!L)return null;var out=[];
  L.forEach(function(J){var P=J.par;if(!P)return;var g={f:J.f.id,plate:!!J.f.plate,cont:!!J.isC};
    var PT=P.head.T,ps=P.s0+(P.s1-P.s0)*clamp(J.isC?1:(J.t||0),0,1),pi=Math.min(PT.n-1,Math.max(0,Math.round(ps/PT.st)));
    g.at=(ps-P.s0)/Math.max(1e-6,P.s1-P.s0);g.pos=ps;var tx=PT.TX[pi],ty=PT.TY[pi];
    if(!J.isC){var T=J.head.T,len=J.s1-J.s0,s=Math.min(len*.25,14*J.f.s),i=Math.min(T.n-1,Math.max(1,Math.round(s/T.st))),dx=T.X[i]-T.X[0],dy=T.Y[i]-T.Y[0],dl=Math.hypot(dx,dy)||1;dx/=dl;dy/=dl;
      g.cr=tx*dy-ty*dx;g.dot=tx*dx+ty*dy;g.len=len/J.f.s;g.dx=dx;g.dy=dy;g.x0=(T.X[0]-J.f.x)/J.f.s}
    g.tx=tx;g.ty=ty;out.push(g)});return out}
/* strona, kolejność i długość odejść ogniska F (z pamięcią podręczną – geometria ryciny jest stała):
   – ramka: ta, w której narysowano najwięcej odejść F (zwykle ciało; dla szczegółów – tablica);
   – pień pionowy (|t_y| ≥ |t_x|): strona = strona obrazu (d_x > 0 → prawa strona schematu = lewa pacjenta), bo pień idący na rycinie w górę
     (np. ż. główna górna) i rysowany w schemacie w dół nie może zamieniać stron; pień poziomy: strona względem kierunku pnia (t×d);
   – |sin| < 0,3: odejście wzdłuż pnia – na końcu pnia „przedłużenie” (C), wcześniej „do przodu” (M);
   – narysowane po obu stronach (dwa wystąpienia przy tym samym wystąpieniu F po przeciwnych stronach) → B; pień z takimi parami to
     pień pośrodkowy: tam odejście z grupy „…nieparzyste” → M (do przodu), a odejście bez „prawa/lewa” w nazwie narysowane tylko po jednej
     stronie → B z jaśniejszym odbiciem lustrzanym (tętnice parzyste rysowane po jednej stronie ciała);
   – kolejność: położenie odejścia wzdłuż pnia (czaszkowo-ogonowo / od serca), przy równych – kolejność danych; przedłużenia na końcu. */
var SXS={};
function sxSides(F){if(SXS[F.id])return SXS[F.id];var K=sxKids(F),G=K.map(function(c){return sxGeo(c)||[]}),fc={},best=null,hm=IBY[F.id]&&IBY[F.id][0]?IBY[F.id][0].f.id:null;
  G.forEach(function(g){var seen={};g.forEach(function(e){if(!seen[e.f]){seen[e.f]=1;fc[e.f]=(fc[e.f]||0)+1}})});
  for(var f in fc)if(best==null||fc[f]>fc[best]||fc[f]===fc[best]&&f===hm)best=f;
  var list=K.map(function(c,i){var g=G[i].filter(function(e){return e.f===best});if(!g.length)g=G[i];
    var it={c:c,i:i,at:K.length>1?i/(K.length-1):.5,side:'R',lenL:0,lenR:0,mirror:false,ls:null,nL:0,nR:0,geo:!!g.length};
    if(!g.length)return it;var at=1,ax=0,cont=false;
    g.forEach(function(e){if(e.cont){cont=true;return}at=Math.min(at,e.at);var vert=Math.abs(e.ty)>=Math.abs(e.tx),sn=Math.sqrt(1-Math.min(1,e.dot*e.dot));
      if(Math.abs(e.cr)<.3&&e.dot>0){ax++;it.len0=Math.max(it.len0||0,e.len);var sg=vert?e.dx:-e.cr;if(it.sg==null||Math.abs(sg)>Math.abs(it.sg))it.sg=sg;it.len0=Math.max(it.len0||0,e.len);return}var sd=vert?(e.dx>0?'R':'L'):(e.cr<0?'R':'L');if(sd==='L'){it.nL++;it.lenL=Math.max(it.lenL,e.len)}else{it.nR++;it.lenR=Math.max(it.lenR,e.len)}});
    if(cont){it.side='C';it.at=1.01;return it}
    it.at=at;if(!it.nL&&!it.nR){it.side=at>=.95?'C':'M';if(it.side==='C')it.at=1.005;return it}
    it.side=it.nL&&it.nR?'B':it.nL?'L':'R';if(it.side==='B')it.ls=it.lenL>it.lenR*1.15?'L':'R';return it});
  /* kończyna (pień w ramce ciała po prawej stronie obrazu = lewa kończyna): odejście narysowane wzdłuż pnia, z „przyśrodkow…”/„boczn…”
     w nazwie – strona z nazwy (przyśrodkowo = ku linii środkowej = lewa strona schematu) */
  var limb=best==='body'&&G.some(function(g){return g.some(function(e){return e.f==='body'&&e.x0>40})});
  if(limb)list.forEach(function(it){if(it.side!=='M')return;if(/przyśrodkow/.test(it.c.n)){it.side='L';it.lenL=it.len0||20}else if(/boczn/.test(it.c.n)){it.side='R';it.lenR=it.len0||20}});
  /* podział końcowy na dwie (lub więcej) gałęzie biegnące prawie wzdłuż pnia – widełki: strony wg znaku odchylenia */
  var term=list.filter(function(it){return it.side==='C'&&it.sg!=null}),contN=list.filter(function(it){return it.side==='C'&&it.sg==null}).length;
  if(term.length===1&&contN){var t1=term[0];t1.side=t1.sg<0?'L':'R';t1.at=1;if(t1.side==='L')t1.lenL=t1.len0;else t1.lenR=t1.len0}
  else if(term.length>=2){term.sort(function(a,b){return a.sg-b.sg});term.forEach(function(it,j){it.side=j<term.length/2?'L':'R';it.at=1;if(it.side==='L')it.lenL=it.len0;else it.lenR=it.len0})}
  var two=list.some(function(it){return it.side==='B'&&it.nL&&it.nR});
  if(two)list.forEach(function(it){var c=it.c,g=c.p&&c.p.g?c.p:null,named=/\b(prawa|lewa|prawe|lewe|prawy|lewy)\b/.test(c.n);
    if(g&&/nieparzyst/.test(g.n)){it.side=it.at>=.95?'C':'M';return}
    if((it.side==='L'||it.side==='R')&&!named){it.mirror=true;it.ls=it.side;if(it.side==='L')it.lenR=it.lenL;else it.lenL=it.lenR;it.side='B'}});
  /* układ dwustronny (pień pośrodku), gdy cokolwiek odchodzi w lewo; same odejścia w prawo – pień przy lewym brzegu */
  if(!two)two=list.some(function(it){return it.side==='L'||it.side==='B'});
  list.sort(function(a,b){return a.at-b.at||a.i-b.i});
  /* nagłówki kolumn: pień pośrodkowy na ciele – strony pacjenta; inaczej – grupa danych wspólna dla całej kolumny */
  var hdr={L:'',R:''},pv=list.some(function(it){return it.side==='B'&&it.nL&&it.nR});
  if(pv&&best==='body'){hdr.L='strona prawa';hdr.R='strona lewa'}
  else if(limb&&best==='body'){hdr.L='przyśrodkowo';hdr.R='bocznie';hdr.lim=1}
  else ['L','R'].forEach(function(S){var gs={},n=0;list.forEach(function(it){if(it.side!==S&&!(it.side==='B'&&it.ls===S))return;n++;var g=it.c.p&&it.c.p.g?it.c.p.n:'';gs[g]=1});var k=Object.keys(gs);if(n&&k.length===1&&k[0])hdr[S]=k[0]});
  var R0={list:list,two:two,mid:pv,best:best,hdr:hdr,limb:limb};SXS[F.id]=R0;return R0}
