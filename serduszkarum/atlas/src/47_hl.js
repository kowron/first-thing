
/* ---------- podświetlenie wybranego naczynia: osobne płótno nad kaflami (.mt-hl, dwa bufory z przenikaniem 150 ms), rysowane
   przy zmianie wyboru i po zatrzymaniu kamery, w ruchu tylko przesuwane/skalowane przez kompozytor. Rycina w kaflach się nie zmienia:
   – pozostałe naczynia układu czynnego cofają się ku papierowi (zmywka: jednolita warstwa papieru o obniżonym nasyceniu tylko na
     ich obrysach – narządy zostają, jak są; kreskowanie prześwituje, barwa gaśnie),
   – droga krwi do/od serca: ciemniejszy kontur i cienka ciągła kreska osi, gałęzie/dopływy wyboru: lekki nalot barwy,
   – wybrane naczynie (wszystkie wystąpienia: ciało i tablice): własne kreskowanie z kafla + ostry ciemny kontur i ciepła poświata
     papieru wokół (szerokość w px ekranu, więc czytelne i na przeglądzie, i w zbliżeniu); pierścień tablicy z wyborem wyróżniony.
   Trzy warianty (ST.hl 1..3, hak __mapaTetnic.hl(n)); najechanie myszą – osobne płótno .mt-hv, łagodna wersja wariantu. ---------- */
var HL={dirty:1,cv:[],cur:0,cam:null,t:0,on:0,mx:0,my:0,hid:0},HV={c:null,n:null,cam:null};
/* warianty: w – zmywka (alfa), wc – barwa zmywki (papier→szarość), br – gałęzie, pa – droga, se – wybór */
var HLV=[
  {name:'Sztych: ostry kontur + ciepła poświata papieru',w:.56,wc:.10,br:{tint:.13,cw:.8,ca:.42},pa:{cw:1.05,ca:.6,ax:1.25,axa:.8},se:{glow:[[2.3,.42],[1.3,.8]],gw:[7,13],gc:'warm',cw:1.9,ink:.45}},
  {name:'Rytownik: podwójna linia, bez poświaty',w:.66,wc:.3,br:{tint:0,dash:[1.6,2.6],cw:1,ca:.75},pa:{cw:1.2,ca:.72,ax:1.1,axa:.75,axd:[5,3.5]},se:{casing:[7.6,4.4],cw:1.5,ink:.55}},
  {name:'Akwarela: barwny rozmyty nalot',w:.42,wc:.04,br:{tint:.2,cw:0,ca:0},pa:{cw:1.1,ca:.55,ax:0,axa:0,soft:[6,.16]},se:{glow:[[3.4,.2],[2.2,.3],[1.2,.5]],gw:[8,16],gc:'hue',cw:1.2,ink:.15}}];
function hlVar(){return HLV[(ST.hl||1)-1]||HLV[0]}
/* płótna podświetlenia: zwykłe płótna 2D z puli (40_view.js: gxNew/gxSize), przydzielane dopiero przy pierwszym wyborze naczynia;
   rozdzielczość najwyżej 1,5 px urządzenia na px (poświata i zmywka są miękkie; kontur nadal ostry), margines 8%; rozmiar CSS
   elementu = piksele płótna / devicePixelRatio (warstwa kompozytora nie większa niż samo płótno), reszta skali w transformacji */
function hlInit(){if(HL.cv.length)return;for(var i=0;i<2;i++){var c=gxNew('mt-hl','hl-'+i);c.style.opacity='0';V.lay.parentNode.insertBefore(c,V.ov);HL.cv.push(c)}}
function hlGeo(W,H,d){d=d||GX.sh;var mx=Math.round(Math.min(W*.08,120)),my=Math.round(Math.min(H*.08,120));return [d,mx,my,Math.round((W+2*mx)*d),Math.round((H+2*my)*d)]}
function hlPx(W,H,d){var g=hlGeo(W,H,d);return g[3]*g[4]}
function hlSize(){if(!HL.cv.length)return true;var g=hlGeo(V.W,V.H);HL.d=g[0];HL.mx=g[1];HL.my=g[2];HL.pw=g[3];HL.ph=g[4];hvSize();return HL.al?hlAlloc():true}
function hlAlloc(){var ok=true,ch=false;HL.cv.forEach(function(c){if(c._ok&&c.width===HL.pw&&c.height===HL.ph)return;ch=true;if(!gxSize(c,HL.pw,HL.ph))ok=false;
    c.style.width=(HL.pw/GX.dr)+'px';c.style.height=(HL.ph/GX.dr)+'px';c.style.left=-HL.mx+'px';c.style.top=-HL.my+'px';c.style.opacity='0';sty(c,'visibility','hidden')});
  if(ch){HL.dirty=1;HL.cam=null;HL.on=0}HL.al=ok?1:0;return ok}
function hlFree(){HL.cv.forEach(function(c){gxFree(c);c.style.opacity='0';sty(c,'visibility','hidden')});HL.hz=null;HL.al=0;HL.cam=null;HL.on=0;HL.dirty=1}
function hvSize(){if(!HV.c)return;if(gxSize(HV.c,V.W*GX.so,V.H*GX.so)){HV.c.style.width=V.W+'px';HV.c.style.height=V.H+'px'}}
/* obrys wystąpienia bez otwartych końców (styk z pniem rodzica / następnym członem łańcucha nie dostaje kreski w poprzek) */
function instOutline(I,kz){var H=I.head,m=chainM(H,kz),key='o'+m+'|'+infKey(kz);I.BP=I.BP||{};var E=I.BP[key];if(E){E.u=CG;return E}var T=mkTube(H,Math.max(1,m),kz),last=I.ci===m-1;
  var n=T.n,st=T.st,i0=clamp(Math.floor(I.s0/st),0,n-1),i1=clamp(Math.ceil(Math.min(I.s1,T.len)/st),0,n-1),c0=!H.par&&I.ci===0&&T.e0!=='open',c1=last&&T.e1!=='open',P=new Path2D(),i,A=new Path2D();
  P.moveTo(T.X[i0]-T.TY[i0]*T.R[i0],T.Y[i0]+T.TX[i0]*T.R[i0]);for(i=i0+1;i<=i1;i++)P.lineTo(T.X[i]-T.TY[i]*T.R[i],T.Y[i]+T.TX[i]*T.R[i]);
  if(c1){var cp=T.cap(n-1,1);for(i=0;i<cp.length;i+=2)P.lineTo(cp[i],cp[i+1]);P.lineTo(T.X[i1]+T.TY[i1]*T.R[i1],T.Y[i1]-T.TX[i1]*T.R[i1])}
  else P.moveTo(T.X[i1]+T.TY[i1]*T.R[i1],T.Y[i1]-T.TX[i1]*T.R[i1]);
  for(i=i1-1;i>=i0;i--)P.lineTo(T.X[i]+T.TY[i]*T.R[i],T.Y[i]-T.TX[i]*T.R[i]);
  if(c0){var cq=T.cap(0,-1);for(i=0;i<cq.length;i+=2)P.lineTo(cq[i],cq[i+1]);P.closePath()}
  /* oś */
  A.moveTo(T.X[i0],T.Y[i0]);for(i=i0+1;i<=i1;i++)A.lineTo(T.X[i],T.Y[i]);
  I.BP[key]={P:P,A:A,thin:T.rm*kz<.95,u:CG};GEON++;return I.BP[key]}
function plateRect(f,k){var g=5/k,b=f.bb;return [b[0]+g,b[1]+g,b[2]-b[0]-2*g,b[3]-b[1]-2*g]}
/* wystąpienia widoczne w prostokącie świata wr, pogrupowane wg ramki (tablice przycinane do wnętrza) */
function visInst(kz,wr,f){var G={};INS.forEach(function(I){if(!act(I.n)||!shown(I.n,kz)||I.ci>=chainM(I.head,kz))return;var b=I.head.T.bb;if(!bbHit(b,wr))return;if(f&&!f(I))return;
    var key=I.f.plate?I.f.id:'_';(G[key]||(G[key]={f:I.f.plate?I.f:null,L:[]})).L.push(I)});return G}
function eachGroup(c,G,k,fn){for(var q in G){var g=G[q];c.save();if(g.f){var r=plateRect(g.f,k);c.beginPath();c.rect(r[0],r[1],r[2],r[3]);c.clip()}fn(g.L);c.restore()}}
function inkOf(P,t){return cs(mixc(C.ink,P.deep,t))}
function glowCol(v,P,a){return v.se.gc==='hue'?cs(mixc(P.base,C.surf,.38),a):cs(mixc([255,249,232],C.surf,.7),a)}
/* zawartość warstwy wyboru dla kamery cam (k, tx, ty); zwraca, czy coś narysowano */
function hlDraw(dst,cam){var t0=performance.now(),drew=hlPaint(dst._x,cam),ms=performance.now()-t0;HL.cost=HL.cost?HL.cost*.6+ms*.4:ms;return drew}
function hlPaint(c,cam){var cv=c.canvas,mx=HL.mx,my=HL.my,k=cam.k,kz=kzOf(V.z),sel=ST.sel&&BY[ST.sel];
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);if(!sel)return false;if(!IBY[sel.id])return !!xh('hl',c,cam,sel);
  var v=hlVar(),P=PAL(sel),wr=[(-mx-cam.tx)/k,(-my-cam.ty)/k,(V.W+mx-cam.tx)/k,(V.H+my-cam.ty)/k];
  var d=HL.d;c.setTransform(d*k,0,0,d*k,d*(cam.tx+mx),d*(cam.ty+my));c.lineJoin='round';c.lineCap='round';
  /* 1. zmywka pozostałych naczyń: maska budowana w kolejności malowania ryciny (naczynie zmywane dodaje swój obrys, naczynie wyboru
     i narząd leżący wyżej go wycinają) – zmywka nie kładzie się na drogę krwi ani na narząd, który zasłania zmywane naczynie */
  washMask(c,cam,kz,wr,v);
  /* 2. gałęzie / dopływy wyboru: nalot barwy i delikatny kontur */
  var B=visInst(kz,wr,function(I){return SELSET[I.n.id]===2});
  eachGroup(c,B,k,function(L){L.forEach(function(I){var o=instOutline(I,kz),PB=PAL(I.n);
    if(v.br.tint){c.fillStyle=cs(PB.base,v.br.tint);c.fill(instBody(I,kz).P)}
    if(v.br.cw){c.strokeStyle=cs(PB.deep,v.br.ca);c.lineWidth=v.br.cw/k;if(v.br.dash)c.setLineDash(v.br.dash.map(function(d){return d/k}));c.stroke(o.thin?o.A:o.P);c.setLineDash([])}})});
  /* 3. droga krwi: ciemniejszy kontur + kreska osi (ciągła przez wszystkie odcinki) */
  var A=visInst(kz,wr,function(I){return SELSET[I.n.id]===1&&I.n!==sel});
  eachGroup(c,A,k,function(L){L.forEach(function(I){var o=instOutline(I,kz);
    if(v.pa.soft){c.strokeStyle=cs(mixc(P.base,C.surf,.5),v.pa.soft[1]);c.lineWidth=(v.pa.soft[0]+(o.thin?2:0))/k;c.stroke(o.thin?o.A:o.P);c.globalCompositeOperation='destination-out';c.fill(instBody(I,kz).P);c.globalCompositeOperation='source-over'}
    if(!o.thin){c.strokeStyle=inkOf(P,.35);c.globalAlpha=v.pa.ca;c.lineWidth=v.pa.cw/k;c.stroke(o.P);c.globalAlpha=1}
    if(v.pa.ax||o.thin){c.strokeStyle=cs(mixc(P.deep,P.base,.25),o.thin?.9:v.pa.axa);c.lineWidth=(o.thin?1.6:v.pa.ax)/k;if(v.pa.axd&&!o.thin)c.setLineDash(v.pa.axd.map(function(d){return d/k}));c.stroke(o.A);c.setLineDash([])}})});
  /* 4. wybrane naczynie: poświata / podwójna linia, wycięcie ciała (kreskowanie z kafla zostaje), ostry kontur */
  var S=visInst(kz,wr,function(I){return I.n===sel}),se=v.se;
  eachGroup(c,S,k,function(L){L.forEach(function(I){var o=instOutline(I,kz),bd=instBody(I,kz).P,path=o.thin?o.A:o.P,rpx=I.head.T.rm*k,thin=o.thin;
    if(se.glow){var gw=clamp(rpx*.45+se.gw[0],se.gw[0],se.gw[1]);se.glow.forEach(function(g){c.strokeStyle=glowCol(v,P,g[1]);c.lineWidth=(gw*g[0]+(thin?2:0))/k;c.stroke(path)})}
    if(se.casing){c.strokeStyle=inkOf(P,se.ink);c.lineWidth=se.casing[0]/k;c.stroke(path);c.strokeStyle=cs(mixc(C.surf,C.paper,.5));c.lineWidth=se.casing[1]/k;c.stroke(path)}
    c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.fill(bd);if(thin){c.lineWidth=Math.max(1.25,rpx*2+.5)/k;c.stroke(o.A)}c.globalCompositeOperation='source-over';
    if(thin){c.strokeStyle=inkOf(P,se.ink);c.lineWidth=Math.max(2,rpx*2+1.2)/k;c.stroke(o.A);c.strokeStyle=cs(P.base);c.lineWidth=Math.max(.8,rpx*2-.6)/k;c.stroke(o.A)}
    else{c.strokeStyle=inkOf(P,se.ink);c.lineWidth=se.cw/k;c.stroke(o.P)}})});
  /* 5. pierścień odsyłający do tablicy, w której jest wybór */
  FRL.forEach(function(f){if(!f.rw||!f.plate||!selInFrame(f))return;var q=f.rw,r=q[2];if(!bbHit([q[0]-r,q[1]-r,q[0]+r,q[1]+r],wr))return;
    c.strokeStyle=glowCol(HLV[0],P,.6);c.lineWidth=5/k;c.beginPath();c.arc(q[0],q[1],r,0,7);c.stroke();c.strokeStyle=cs(P.deep,.7);c.lineWidth=1.3/k;c.stroke()});
  return true}
function washMask(c,cam,kz,wr,v){var k=cam.k,seq=[],cv=c.canvas,i;
  INS.forEach(function(I){if(!act(I.n)||!shown(I.n,kz)||I.ci>=chainM(I.head,kz)||!bbHit(I.head.T.bb,wr))return;var b=instBody(I,kz).bb;if(!bbHit(b,wr))return;seq.push([I.head.pi,I,SELSET[I.n.id]?0:1,b])});
  var any=false;for(i=0;i<seq.length;i++)if(seq[i][2]){any=true;break}if(!any)return;
  ORG.forEach(function(o){if(!bbHit(o.bb,wr)||o.o.kmin&&kz<o.o.kmin||o.o.kmax&&kz>o.o.kmax||o.o.ph)return;seq.push([o.pi,o,2,o.bb])});
  seq.sort(function(a,b){return a[0]-b[0]});c.save();c.fillStyle=cs(mixc(mixc(C.paper,[198,192,184],1-v.wc),C.paper,.5));
  /* wycięcia tylko tam, gdzie wcześniej położono zmywkę (siatka 64 jedn. świata) – większość narządów leży pod naczyniami i nic nie wycina */
  var G={},GC=64;function gk(x,y){return Math.floor(x/GC)+','+Math.floor(y/GC)}
  function mark(b){for(var x=Math.floor(b[0]/GC);x<=Math.floor(b[2]/GC);x++)for(var y=Math.floor(b[1]/GC);y<=Math.floor(b[3]/GC);y++)G[x+','+y]=1}
  function hit(b){for(var x=Math.floor(b[0]/GC);x<=Math.floor(b[2]/GC);x++)for(var y=Math.floor(b[1]/GC);y<=Math.floor(b[3]/GC);y++)if(G[x+','+y])return true;return false}
  var mode='';for(i=0;i<seq.length;i++){var q=seq[i],w=q[2]===1;if(w)mark(q[3]);else if(!hit(q[3]))continue;var it=q[1],f=it.f,P=q[2]===2?(it.B?it.B.body:it.T.body):instBody(it,kz).P;
    var m=w?'source-over':'destination-out';if(m!==mode){c.globalCompositeOperation=m;mode=m}
    if(f.plate){c.save();var r=plateRect(f,k);c.beginPath();c.rect(r[0],r[1],r[2],r[3]);c.clip();c.fill(P);c.restore();mode=''}else c.fill(P)}
  /* krycie zmywki jednym przejściem (bez podwójnego krycia na skrzyżowaniach) */
  c.globalCompositeOperation='destination-in';c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(0,0,0,'+v.w+')';c.fillRect(0,0,cv.width,cv.height);c.restore()}
function selInFrame(f){var n=ST.sel&&BY[ST.sel];if(!n)return false;var L=IBY[n.id]||[];for(var i=0;i<L.length;i++)if(L[i].f===f)return true;return false}
function hlXf(c,cam){var s=V.k/cam.k,dx=HL.mx+V.tx-(HL.mx+cam.tx)*s,dy=HL.my+V.ty-(HL.my+cam.ty)*s;if(Math.abs(s-1)<1e-3){s=1;dx=Math.round(dx*DPR)/DPR;dy=Math.round(dy*DPR)/DPR}return 'translate3d('+dx.toFixed(2)+'px,'+dy.toFixed(2)+'px,0) scale('+(s*GX.dr/HL.d).toFixed(5)+')'}
/* w każdej klatce: zmiana treści – rysuj od razu i przenikaj; ruch – tylko transformacja; spoczynek po ruchu – przerysuj ostro */
/* płótno, które właśnie wygasło (przenikanie 150 ms), dostaje visibility:hidden – na ekranie składane jest tylko jedno płótno wyboru */
function hlHide(now){if(HL.hz&&now>=HL.hzT){if(HL.hz.style.opacity==='0')sty(HL.hz,'visibility','hidden');HL.hz=null}return !!HL.hz}
function hlShow(c,on){sty(c,'visibility',on?'visible':'hidden')}
/* later – podpisy przerysowane w tej klatce kosztownie: przerysowanie wyboru w następnej klatce (dwa długie zadania nie w jednej klatce) */
function hlFrame(now,mv,later){if(!HL.cv.length)return false;var on=!!(ST.sel&&BY[ST.sel]),cam={k:V.k,tx:V.tx,ty:V.ty},big=!!(CAM.fl&&CAM.fl.big),hz=hlHide(now);
  hvFrame(mv);
  if(!on&&!HL.on){HL.dirty=0;return hz}
  if(!HL.al){if(!on||HL.off)return false;if(!hlAlloc()){hlFree();if(GX.lad<GX.L.length-1)gxFail();else HL.off=1;return false}}
  if(big){if(!HL.hid){HL.hid=1;HL.cv.forEach(function(c){c.style.opacity='0';hlShow(c,0)});HL.hz=null}HL.dirty=HL.dirty||on;return false}
  var front=HL.cv[HL.cur],back=HL.cv[1-HL.cur];
  if((HL.dirty||HL.hid)&&later)return true;
  if(HL.dirty||HL.hid){var had=HL.on&&!HL.hid;HL.dirty=0;HL.hid=0;var drew=hlDraw(back,cam);HL.cam=cam;HL.t=now;
    back.style.transform=hlXf(back,cam);back.style.transition=RM?'none':'opacity .15s ease-out';front.style.transition=RM?'none':'opacity .15s ease-out';
    hlShow(back,drew);back.style.opacity=drew?'1':'0';front.style.opacity='0';HL.hz=front;HL.hzT=now+(RM?0:220);HL.cur=1-HL.cur;HL.on=drew?1:0;return true}
  if(!HL.cam)return false;
  var s=V.k/HL.cam.k,x0=V.tx-(HL.mx+HL.cam.tx)*s,y0=V.ty-(HL.my+HL.cam.ty)*s,cover=x0<=0&&y0<=0&&x0+s*(V.W+2*HL.mx)>=V.W&&y0+s*(V.H+2*HL.my)>=V.H;
  var same=Math.abs(s-1)<1e-4&&Math.abs(V.tx-HL.cam.tx)<.3&&Math.abs(V.ty-HL.cam.ty)<.3;
  if(same){front.style.transform=hlXf(front,HL.cam);return false}
  if(!mv&&Math.abs(s-1)<1e-3&&cover){front.style.transform=hlXf(front,HL.cam);return false}
  /* w ruchu przerysowanie tylko na urządzeniu, na którym trwa ono krótko (zmierzony koszt); inaczej dopiero po zatrzymaniu */
  if(!mv||((!cover||s<.72||s>1.38)&&now-HL.t>320&&(HL.cost||0)<8)){var drew2=hlDraw(back,cam);HL.cam=cam;HL.t=now;back.style.transition='none';front.style.transition='none';back.style.transform=hlXf(back,cam);
    hlShow(back,drew2);back.style.opacity=drew2?'1':'0';front.style.opacity='0';hlShow(front,0);HL.hz=null;HL.cur=1-HL.cur;return false}
  front.style.transform=hlXf(front,HL.cam);return false}
/* najechanie (mysz): łagodna wersja – cieńsza poświata i kontur, nazwa przy naczyniu, gdy brak jej podpisu */
/* płótno najechania tworzone przy pierwszym najechaniu myszą (od tej chwili liczone w budżecie); true – gotowe do rysowania.
   Rozszerzenia z własnym rysunkiem najechania (np. 70_odd.js) wołają hvEnsure() i rysują w HV.c._x */
function hvEnsure(){if(!HV.c){if(!HOV||!V.open||!GX.ok)return false;GX.mouse=1;HV.c=gxNew('mt-hv','hover');V.lay.parentNode.insertBefore(HV.c,V.ov);hvSize();gxBudget()}return !!HV.c._ok}
function hvDraw(){if(!hvEnsure())return;var c=HV.c._x,n=HOV;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,HV.c.width,HV.c.height);HV.n=n;HV.cam={k:V.k,tx:V.tx,ty:V.ty};
  if(!n||!act(n)||!IBY[n.id]||n.id===ST.sel){HV.c.style.opacity='0';return}var kz=kzOf(V.z),k=V.k,v=hlVar(),P=PAL(n),wr=[-V.tx/k,-V.ty/k,(V.W-V.tx)/k,(V.H-V.ty)/k],any=false;
  c.setTransform(DPR*k,0,0,DPR*k,DPR*V.tx,DPR*V.ty);c.lineJoin='round';c.lineCap='round';
  var G=visInst(kz,wr,function(I){return I.n===n});
  eachGroup(c,G,k,function(L){L.forEach(function(I){var o=instOutline(I,kz),path=o.thin?o.A:o.P;any=true;
    c.strokeStyle=glowCol(v,P,v.se.gc==='hue'?.3:.75);c.lineWidth=(o.thin?7:8)/k;c.stroke(path);
    c.globalCompositeOperation='destination-out';c.fill(instBody(I,kz).P);if(o.thin){c.lineWidth=Math.max(1.25,I.head.T.rm*k*2+.5)/k;c.stroke(o.A)}c.globalCompositeOperation='source-over';
    c.strokeStyle=inkOf(P,.4);c.globalAlpha=.9;c.lineWidth=(o.thin?1.1:1.4)/k;c.stroke(o.thin?o.A:o.P);c.globalAlpha=1})});
  if(any&&!LB[n.id]){var I=homeInst(n),p=instAt(I,I.o.la!=null?I.o.la:.5),q=w2s(p.x,p.y);if(q[0]>0&&q[0]<V.W&&q[1]>0&&q[1]<V.H){c.setTransform(DPR,0,0,DPR,0,0);
    c.font=labFont();c.textBaseline='middle';var x=q[0]+p.r*k+8,y=q[1];c.lineJoin='round';c.strokeStyle=cs(C.paper,.95);c.lineWidth=4;c.strokeText(n.n,x,y);c.fillStyle=P.ink;c.fillText(n.n,x,y)}}
  HV.c.style.opacity=any?'1':'0'}
function hvFrame(mv){if(!HV.c)return;if(mv){if(HV.c.style.opacity!=='0')HV.c.style.opacity='0';HV.moved=1;return}if(HV.moved){HV.moved=0;if(HOV)hvDraw()}}
function hlSet(n){n=+n;if(!(n>=1&&n<=HLV.length))return ST.hl||1;ST.hl=n;HL.dirty=1;if(HOV)hvDraw();if(typeof save==='function')save();req();return n}
