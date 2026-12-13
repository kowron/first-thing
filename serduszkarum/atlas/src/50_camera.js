
/* ---------- kamera: przesuwanie z bezwładnością (prędkość z ostatnich ~80 ms, tarcie jak w iOS), gumka na brzegach (sprężyna krytycznie
   tłumiona, ciągła prędkość), szczypanie zakotwiczone pod palcami z przesuwaniem i pędem, dwuklik / dwuklik z przeciąganiem (zoom jednym
   palcem), stuknięcie dwoma palcami (oddal), długie przytrzymanie, kółko przy kursorze, przeloty (van Wijk) przerywane dotykiem ---------- */
var CAM={fl:null,wz:null,ph:null,last:0},PTR={},NP=0,GES=null,LASTTAP=null,GS=null;
var SLOP_T=9,SLOP_M=3,DEC=.9975,DECZ=.994,SPW=.0135,VMAX=6,TAPMS=350,LPMS=480,DTMS=300,DTR=34;
function kLim(){var s=V.safe,fw=Math.max(40,s[2]-s[0])/(WB[2]-WB[0]),fh=Math.max(40,s[3]-s[1])/(WB[3]-WB[1]);return [Math.min(fw,fh)*.85,10]}
function fitK(b,pad){var s=V.safe,w=Math.max(40,s[2]-s[0]-2*pad),h=Math.max(40,s[3]-s[1]-2*pad);return Math.min(w/Math.max(1,b[2]-b[0]),h/Math.max(1,b[3]-b[1]))}
function camFor(b,pad,kmax){var s=V.safe,k=Math.min(fitK(b,pad==null?16:pad),kmax||6),cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;return {k:k,tx:(s[0]+s[2])/2-cx*k,ty:(s[1]+s[3])/2-cy*k}}
/* granice: środek bezpiecznego obszaru nie może wyjść poza świat */
function bounds(k){var s=V.safe,cx=(s[0]+s[2])/2,cy=(s[1]+s[3])/2,m=40,wx0=WB[0]-m,wx1=WB[2]+m,wy0=WB[1]-m,wy1=WB[3]+m,minTx,maxTx,minTy,maxTy,ww=(wx1-wx0)*k,wh=(wy1-wy0)*k,sw=s[2]-s[0],sh=s[3]-s[1];
  if(ww<=sw){minTx=maxTx=cx-(wx0+wx1)/2*k}else{minTx=s[2]-wx1*k;maxTx=s[0]-wx0*k}
  if(wh<=sh){minTy=maxTy=cy-(wy0+wy1)/2*k}else{minTy=s[3]-wy1*k;maxTy=s[1]-wy0*k}
  return [minTx,maxTx,minTy,maxTy]}
/* gumka jak w iOS: x' = (1 - 1/(x·0,55/d + 1))·d */
function rubber(v,a,b,d){if(v<a)return a-(1-1/((a-v)*.55/d+1))*d;if(v>b)return b+(1-1/((v-b)*.55/d+1))*d;return v}
function softK(k){var L=kLim();if(k<L[0])return L[0]*Math.pow(k/L[0],.35);if(k>L[1])return L[1]*Math.pow(k/L[1],.35);return k}
function zoomAt(sx,sy,f,soft){var L=kLim(),k=V.k*f;if(soft)k=softK(k);else k=clamp(k,L[0],L[1]);var w=s2w(sx,sy);V.k=k;V.tx=sx-w[0]*k;V.ty=sy-w[1]*k}
function sCenter(){var s=V.safe;return [(s[0]+s[2])/2,(s[1]+s[3])/2]}
/* fizyka po puszczeniu: pęd (tarcie DEC/ms), na brzegu sprężyna krytycznie tłumiona (ta sama prędkość – bez załamania ruchu), pęd zoomu */
function startPhys(vx,vy,vk,ax,ay){var c=sCenter();CAM.ph={vx:vx||0,vy:vy||0,vk:vk||0,ax:ax==null?c[0]:ax,ay:ay==null?c[1]:ay};CAM.last=performance.now();V.moving=1;req()}
function settle(ax,ay){startPhys(0,0,0,ax,ay)}
function physStep(dt){var P=CAM.ph,L=kLim(),lo=Math.log(L[0]),hi=Math.log(L[1]),w=SPW,h,n=Math.max(1,Math.ceil(dt/8)),hh=dt/n,i,done=true;
  for(i=0;i<n;i++){h=hh;
    /* zoom */
    var lk=Math.log(V.k),tg=lk<lo-1e-6?lo:lk>hi+1e-6?hi:null;
    if(P.vk||tg!=null){if(tg!=null){var wz=w*1.2;P.vk+=(-wz*wz*(lk-tg)-2*wz*P.vk)*h}else P.vk*=Math.pow(DECZ,h);var nl=lk+P.vk*h;
      if(tg==null&&(nl<lo||nl>hi)&&Math.abs(P.vk)<4e-4)nl=clamp(nl,lo,hi);zoomAt(P.ax,P.ay,Math.exp(nl)/V.k,true);
      if(Math.abs(P.vk)<1.5e-5&&(tg==null||Math.abs(nl-tg)<2e-4)){if(tg!=null)zoomAt(P.ax,P.ay,Math.exp(tg)/V.k,true);P.vk=0}else done=false}
    /* przesuwanie: osobno x i y */
    var b=bounds(V.k);
    var ax=axis(V.tx,P.vx,b[0],b[1],h,w),ay=axis(V.ty,P.vy,b[2],b[3],h,w);V.tx=ax[0];P.vx=ax[1];V.ty=ay[0];P.vy=ay[1];if(!ax[2]||!ay[2])done=false}
  if(done){CAM.ph=null;V.moving=0}return true}
function axis(x,v,a,b,h,w){var tg=x<a?a:x>b?b:null;
  if(tg!=null){v+=(-w*w*(x-tg)-2*w*v)*h;x+=v*h;if(Math.abs(x-tg)<.25&&Math.abs(v)<.01)return [tg,0,true];return [x,v,false]}
  v*=Math.pow(DEC,h);x+=v*h;if(Math.abs(v)<.008)return [x,0,true];return [x,v,false]}
/* przelot: gładkie oddalenie-przybliżenie (van Wijk i Nuij); big – daleki (podpisy i podświetlenie na chwilę gasną);
   dst – kafle celu, malowane przyrostowo w czasie lotu, żeby po dolocie nie było rozmycia */
function flyTo(c,dur,cb){if(!c||!(c.k>0)||!isFinite(c.k)||!isFinite(c.tx)||!isFinite(c.ty))return;CAM.ph=null;CAM.wz=null;var s=V.safe,sc=sCenter(),w0=s2w(sc[0],sc[1]),w1=[(sc[0]-c.tx)/c.k,(sc[1]-c.ty)/c.k],
    W0=(s[2]-s[0])/V.k,W1=(s[2]-s[0])/c.k,u1=Math.hypot(w1[0]-w0[0],w1[1]-w0[1]),rho=1.35;
  if(RM){V.k=c.k;V.tx=c.tx;V.ty=c.ty;CAM.fl=null;if(cb)cb();req();return}
  var Sx,fn;
  if(u1<1e-6||Math.abs(Math.log(W1/W0))>1e-6&&u1/Math.max(W0,W1)<.02){Sx=Math.abs(Math.log(W1/W0))/rho;fn=function(s){var w=W0*Math.exp(rho*s*(W1>W0?1:-1));var t=Sx?s/Sx:1;return [w0[0]+(w1[0]-w0[0])*t,w0[1]+(w1[1]-w0[1])*t,w]}}
  else{var b0=(W1*W1-W0*W0+rho*rho*rho*rho*u1*u1)/(2*W0*rho*rho*u1),b1=(W1*W1-W0*W0-rho*rho*rho*rho*u1*u1)/(2*W1*rho*rho*u1),
      r0=Math.log(Math.sqrt(b0*b0+1)-b0),r1=Math.log(Math.sqrt(b1*b1+1)-b1);Sx=(r1-r0)/rho;
    fn=function(s){var u=W0/(rho*rho)*Math.cosh(r0)*Math.tanh(rho*s+r0)-W0/(rho*rho)*Math.sinh(r0),w=W0*Math.cosh(r0)/Math.cosh(rho*s+r0),t=u/u1;return [w0[0]+(w1[0]-w0[0])*t,w0[1]+(w1[1]-w0[1])*t,w]}}
  if(!isFinite(Sx)||Sx<=0){V.k=c.k;V.tx=c.tx;V.ty=c.ty;if(cb)cb();req();return}
  var T=dur||clamp(Sx*520,320,1400),big=Math.abs(Math.log(c.k/V.k))>Math.log(2.6)||u1/Math.min(W0,W1)>1.6,dz=clamp(lvOf(c.k),-8,8);
  CAM.fl={t0:performance.now(),T:T,fn:fn,S:Sx,end:c,cb:cb,sc:sc,W:(s[2]-s[0]),big:big,dst:{z:dz,r:viewRect(dz,0,c)}};V.moving=1;req()}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function camStep(now){var busy=false,dt=clamp(now-(CAM.last||now),0,48);CAM.last=now;
  if(CAM.fl){var F=CAM.fl,t=clamp((now-F.t0)/F.T,0,1),p=F.fn(ease(t)*F.S),k=F.W/p[2];V.k=k;V.tx=F.sc[0]-p[0]*k;V.ty=F.sc[1]-p[1]*k;
    if(t>=1){V.k=F.end.k;V.tx=F.end.tx;V.ty=F.end.ty;CAM.fl=null;V.moving=0;if(F.cb)F.cb();
      /* obszar ryciny zmienił się w czasie lotu (arkusz, schemat) – wybrane naczynie dosunięte po dolocie */
      if(V.kvPend){V.kvPend=0;setTimeout(function(){if(ST.sel&&!CAM.fl&&!GES)keepVisible(BY[ST.sel])},0)}}busy=true}
  else if(CAM.wz){var W=CAM.wz,a=1-Math.exp(-dt/55),lk=Math.log(V.k),lt=Math.log(W.k),nk=Math.exp(lk+(lt-lk)*a);zoomAt(W.x,W.y,nk/V.k,false);
    if(Math.abs(lt-Math.log(V.k))<.002){zoomAt(W.x,W.y,W.k/V.k,false);CAM.wz=null;V.moving=0;settle(W.x,W.y)}busy=true}
  else if(CAM.ph){physStep(dt);busy=true}
  if(busy)V.dirty=1;return busy}
function stopCam(){CAM.fl=null;CAM.ph=null;CAM.wz=null}
function camSpeed(){var P=CAM.ph;return CAM.fl?9:P?Math.hypot(P.vx,P.vy)+Math.abs(P.vk)*300:0}

/* ---------- wskaźniki na scenie ---------- */
/* położenie sceny odczytywane przy pierwszym dotknięciu – układ strony nad mapą może się przesunąć po otwarciu (czcionki, pasek) */
function syncOff(){var r=V.in.getBoundingClientRect();V.ox=r.left;V.oy=r.top;V.oT=performance.now()}
function evT(e){var t=e.timeStamp;return t&&t<1e11?t:performance.now()}
/* prędkość: regresja liniowa z próbek z ostatnich 80 ms; palec zatrzymany > 60 ms przed puszczeniem – bez rzutu */
function velOf(S,now,j){if(S.length<2)return 0;var L=S[S.length-1];if(now-L[0]>60)return 0;
  /* próbki z tej samej chwili (dwa palce w jednej klatce) – zostaje ostatnia */
  var U=[];S.forEach(function(s){if(U.length&&U[U.length-1][0]===s[0])U[U.length-1]=s;else U.push(s)});
  var A=U.filter(function(s){return s[0]>=L[0]-80});if(A.length<2){if(U.length<2||L[0]-U[U.length-2][0]>200)return 0;A=U.slice(-2)}
  var n=A.length,tm=0,xm=0,st=0,sx=0,i;for(i=0;i<n;i++){tm+=A[i][0];xm+=A[i][j]}tm/=n;xm/=n;for(i=0;i<n;i++){var d=A[i][0]-tm;st+=d*d;sx+=d*(A[i][j]-xm)}return st>1e-6?sx/st:0}
function pushS(S,s){S.push(s);while(S.length>4&&s[0]-S[0][0]>240)S.shift()}
function ptsOf(){var ids=Object.keys(PTR).slice(0,2);return ids.map(function(i){return PTR[i]})}
function panStart(p,t,go){GES={m:'pan',id:p.id,x0:p.x,y0:p.y,tx0:V.tx,ty0:V.ty,go:go?1:0,off:[0,0],S:[[t,p.x,p.y]],t0:t,typ:p.typ}}
function pinchStart(t){var q=ptsOf(),a=q[0],b=q[1],cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;GES={m:'pinch',d0:Math.hypot(a.x-b.x,a.y-b.y)||1,k0:V.k,w:s2w(cx,cy),c:[cx,cy],t0:t,moved:0,S:[[t,Math.log(V.k),cx,cy]],two:t}}
function ptrsReset(){PTR={};NP=0;GES=null;clearTimeout(V.lpT);if(V.in)V.in.classList.remove('drag')}
function ptrDown(e){if(e.button>0)return;if(e.isPrimary&&NP>0){ptrsReset();settle()}var el=V.in,t=evT(e);if(!NP)syncOff();try{el.setPointerCapture(e.pointerId)}catch(_){}
  var x=e.clientX-V.ox,y=e.clientY-V.oy,typ=e.pointerType||'mouse',caught=camSpeed()>.08;
  PTR[e.pointerId]={id:e.pointerId,x:x,y:y,t:t,typ:typ};NP=Object.keys(PTR).length;stopCam();V.moving=0;clearTimeout(V.lpT);
  if(NP===1){var lt=LASTTAP;
    if(lt&&t-lt.t<DTMS&&Math.hypot(x-lt.x,y-lt.y)<(typ==='mouse'?8:DTR)){clearTimeout(lt.h);lt.dbl=1;LASTTAP=null;if(lt.chg&&typ!=='mouse')select(lt.prev,'silent');GES={m:'dtap',x0:x,y0:y,k0:V.k,w:s2w(x,y),t0:t,typ:typ,id:e.pointerId}}
    else{panStart(PTR[e.pointerId],t,false);GES.caught=caught;
      /* długie przytrzymanie (dotyk): pokaż naczynie pod palcem */
      if(typ!=='mouse'&&!caught)V.lpT=setTimeout(function(){if(GES&&GES.m==='pan'&&!GES.go&&NP===1){var I=hitUnder(x,y,typ);if(I){GES.lp=1;try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}select(I.n.id,'tap')}}},LPMS)}}
  else if(NP===2){var wasDt=GES&&(GES.m==='dtap'||GES.m==='dz');pinchStart(t);if(wasDt)GES.two=0}
  el.classList.add('drag');hoverOff();req()}
function ptrMove(e){if(!NP&&!(performance.now()-V.oT<400))syncOff();var x=e.clientX-V.ox,y=e.clientY-V.oy;var P=PTR[e.pointerId];if(!P){hoverAt(x,y,e.pointerType);return}
  var t=evT(e);P.x=x;P.y=y;P.t=t;if(!GES)return;
  if(GES.m==='pan'&&GES.id===P.id){var dx=x-GES.x0,dy=y-GES.y0,dl=Math.hypot(dx,dy),slop=P.typ==='mouse'?SLOP_M:SLOP_T;
    if(!GES.go){if(dl<slop||GES.lp){pushS(GES.S,[t,x,y]);return}
      /* koniec strefy martwej bez skoku: mapa rusza od miejsca, w którym była; przesunięcie o strefę wygasa na kolejnych ~25 px */
      GES.go=1;clearTimeout(V.lpT);GES.off=[dx/dl*slop,dy/dl*slop];GES.lx=x;GES.ly=y}
    var md=Math.hypot(x-(GES.lx||x),y-(GES.ly||y)),ol=Math.hypot(GES.off[0],GES.off[1]);GES.lx=x;GES.ly=y;
    if(ol>0){var f=Math.max(0,ol-md*.4)/ol;GES.off[0]*=f;GES.off[1]*=f}
    var b=bounds(V.k);V.tx=rubber(GES.tx0+dx-GES.off[0],b[0],b[1],V.W*.5);V.ty=rubber(GES.ty0+dy-GES.off[1],b[2],b[3],V.H*.5);
    pushS(GES.S,[t,x,y]);req()}
  else if(GES.m==='pinch'&&NP>=2){var q=ptsOf(),a=q[0],c=q[1];if(P!==a&&P!==c)return;var d=Math.hypot(a.x-c.x,a.y-c.y)||1,cx=(a.x+c.x)/2,cy=(a.y+c.y)/2;
    var k=softK(GES.k0*d/GES.d0);if(Math.abs(d-GES.d0)>10||Math.hypot(cx-GES.c[0],cy-GES.c[1])>10)GES.moved=1;GES.c=[cx,cy];
    V.k=k;V.tx=cx-GES.w[0]*k;V.ty=cy-GES.w[1]*k;pushS(GES.S,[t,Math.log(k),cx,cy]);req()}
  else if((GES.m==='dtap'||GES.m==='dz')&&GES.id===P.id){var dy2=y-GES.y0;if(GES.m==='dtap'&&Math.abs(dy2)<(P.typ==='mouse'?SLOP_M:SLOP_T))return;GES.m='dz';
    /* zoom jednym palcem: w dół – przybliż, w górę – oddal; punkt drugiego stuknięcia stoi */
    var k2=softK(GES.k0*Math.exp(dy2*.0085));V.k=k2;V.tx=GES.x0-GES.w[0]*k2;V.ty=GES.y0-GES.w[1]*k2;req()}}
function ptrUp(e,cancel){var P=PTR[e.pointerId];if(!P)return;
  /* ostatnie położenie z samego puszczenia (ruch scalony z puszczeniem nie przepada – liczy się do prędkości) */
  if(!cancel&&isFinite(e.clientX)&&(Math.abs(e.clientX-V.ox-P.x)>.01||Math.abs(e.clientY-V.oy-P.y)>.01))try{ptrMove(e)}catch(_){}delete PTR[e.pointerId];NP=Object.keys(PTR).length;var t=evT(e);clearTimeout(V.lpT);
  var G=GES;
  if(G&&G.m==='pinch'){
    if(NP===1){/* zostaje jeden palec: przesuwanie od jego bieżącego miejsca (bez skoku); pęd szczypania pamiętany na wypadek zdjęcia drugiego palca zaraz potem */
      var rest=ptsOf()[0],pz={vk:velOf(G.S,t,1),vx:velOf(G.S,t,2),vy:velOf(G.S,t,3),c:G.c,t:t,moved:G.moved,two:G.two};panStart(rest,t,true);GES.pz=pz;GES.caught=true}
    else if(NP===0)endPinch(G,t,cancel);
    req();return}
  if(NP>0){req();return}
  V.in.classList.remove('drag');
  if(!G){V.moving=0;req();return}
  GES=null;
  if(cancel){settle();req();return}
  if(G.m==='dtap'){if(t-G.t0<DTMS+150)zoomBy(2,G.x0,G.y0);else settle();req();return}
  if(G.m==='dz'){settle(G.x0,G.y0);req();return}
  if(G.m==='pan'){
    if(G.pz&&t-G.pz.t<140&&Math.hypot(P.x-G.x0,P.y-G.y0)<SLOP_T){endPinch(G.pz,t,false,true);req();return}
    if(!G.go){if(!G.lp&&!G.caught&&t-G.t0<TAPMS&&!(G.pz)){var x=P.x,y=P.y,lt={x:x,y:y,t:t};LASTTAP=lt;lt.h=setTimeout(function(){if(LASTTAP===lt)LASTTAP=null},DTMS+20);lt.prev=ST.sel;V.tapT=P.typ;try{tapAt(x,y,P.typ)}finally{V.tapT=null}lt.chg=ST.sel!==lt.prev}
      settle();req();return}
    var vx=velOf(G.S,t,1),vy=velOf(G.S,t,2),sp=Math.hypot(vx,vy);if(sp>VMAX){vx*=VMAX/sp;vy*=VMAX/sp}
    if(sp<.05){vx=0;vy=0}startPhys(vx,vy,0);req()}}
/* koniec szczypania: stuknięcie dwoma palcami – oddal; inaczej pęd zoomu i przesunięcia środka, potem granice */
function endPinch(G,t,cancel,pz){V.in.classList.remove('drag');GES=null;var c=G.c||sCenter();
  if(!cancel&&!G.moved&&G.two&&t-G.two<300){zoomBy(1/2,c[0],c[1]);return}
  if(cancel){settle(c[0],c[1]);return}
  var vk=pz?G.vk:velOf(G.S,t,1),vx=pz?G.vx:velOf(G.S,t,2),vy=pz?G.vy:velOf(G.S,t,3);if(Math.abs(vk)<3e-4)vk=0;vk=clamp(vk,-.006,.006);
  var sp=Math.hypot(vx,vy);if(sp>VMAX){vx*=VMAX/sp;vy*=VMAX/sp}if(sp<.08){vx=0;vy=0}
  startPhys(vx,vy,vk,c[0],c[1])}
function hitUnder(x,y,typ){var w=s2w(x,y);return hitAt(w[0],w[1],V.k,kzOf(V.z),typ==='mouse'?9:17)}
function zoomBy(f,x,y){var L=kLim(),c0=sCenter();if(x==null){x=c0[0];y=c0[1]}var k=clamp(V.k*f,L[0],L[1]),w=s2w(x,y);
  var c={k:k,tx:x-w[0]*k,ty:y-w[1]*k},b=bounds(k);c.tx=clamp(c.tx,b[0],b[1]);c.ty=clamp(c.ty,b[2],b[3]);flyTo(c,300)}
function onWheel(e){e.preventDefault();if(!(performance.now()-V.oT<400))syncOff();var x=e.clientX-V.ox,y=e.clientY-V.oy,dy=e.deltaY,dx=e.deltaX;if(e.deltaMode===1){dy*=16;dx*=16}else if(e.deltaMode===2){dy*=V.H;dx*=V.H}
  CAM.fl=null;CAM.ph=null;
  if(!e.ctrlKey&&Math.abs(dx)>Math.abs(dy)*1.2&&Math.abs(dx)>1){var b=bounds(V.k);V.tx=clamp(V.tx-dx,b[0],b[1]);V.ty=clamp(V.ty-dy,b[2],b[3]);req();return}
  var f=Math.exp(-dy*(e.ctrlKey?.0105:.0019)),L=kLim(),base=CAM.wz?CAM.wz.k:V.k,k=clamp(base*f,L[0],L[1]);
  if(e.ctrlKey){CAM.wz=null;zoomAt(x,y,k/V.k,false);clearTimeout(V.wsT);V.moving=1;V.wsT=setTimeout(function(){V.moving=0;settle(x,y)},120);req();return}
  CAM.wz={k:k,x:x,y:y};V.moving=1;req()}
/* Safari na Macu: szczypanie gładzikiem przychodzi jako gesturestart/change (bez ctrl+kółko); na iPhonie/iPadzie te zdarzenia tylko
   blokujemy (powiększanie strony), bo szczypanie obsługują zdarzenia wskaźnika */
function gStart(e){e.preventDefault();if(NP||!V.open)return;syncOff();GS={k0:V.k,x:(e.clientX||0)-V.ox,y:(e.clientY||0)-V.oy};stopCam();V.moving=1}
function gChange(e){e.preventDefault();if(!GS||NP)return;zoomAt(GS.x,GS.y,softK(GS.k0*e.scale)/V.k,true);req()}
function gEnd(e){e.preventDefault();if(!GS)return;var g=GS;GS=null;V.moving=0;settle(g.x,g.y)}
