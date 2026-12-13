
/* ---------- kolory (ze zmiennych strony; mieszane w JS, bo canvas nie zna color-mix) ---------- */
var C={},PROBE=null;
function rgb(css,el){if(!PROBE){PROBE=document.createElement('i');PROBE.style.display='none'}(el||document.body).appendChild(PROBE);PROBE.style.color='';PROBE.style.color=css;
  var s=getComputedStyle(PROBE).color,m;PROBE.remove();
  if((m=s.match(/rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/)))return [+m[1],+m[2],+m[3]];
  if((m=s.match(/color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/)))return [m[1]*255,m[2]*255,m[3]*255];return [128,128,128]}
function mixc(a,b,t){return [a[0]*t+b[0]*(1-t),a[1]*t+b[1]*(1-t),a[2]*t+b[2]*(1-t)]}
function cs(c,al){return al==null?'rgb('+Math.round(c[0])+','+Math.round(c[1])+','+Math.round(c[2])+')':'rgba('+Math.round(c[0])+','+Math.round(c[1])+','+Math.round(c[2])+','+al+')'}
/* tylko jasna kolorystyka (strona nie ma trybu ciemnego); żyły: atrament niebiesko-fioletowy (--mt-ven, --mt-ven-deep) do różowych tętnic */
function colors(el){var g=function(v,d){var s=getComputedStyle(el).getPropertyValue(v).trim();return rgb(s||d,el)};
  var paper=g('--paper','#f4efe5'),surf=g('--surface','#fffcf6'),tis=g('--tis','#b5443a'),deep=g('--tis-deep','#8e2f26'),
    ink=g('--ink','#2a2420'),ink3=g('--ink3','#766a5f'),eng=mixc(deep,[42,36,32],.46),ven=g('--mt-ven','#5b5fa8'),vdeep=g('--mt-ven-deep','#363a7c');
  C={paper:paper,surf:surf,tis:tis,deep:deep,ink:ink,eng:eng,ven:ven,vdeep:vdeep,
    ART:mixc(tis,surf,.30),ART2:mixc(tis,surf,.46),MUS:mixc(tis,surf,.11),MUS2:mixc(tis,surf,.19),
    VZ:mixc(ven,surf,.30),VZ2:mixc(ven,surf,.46),
    VEN:mixc(ink3,surf,.15),VEN2:mixc(ink3,surf,.34),URE:mixc([232,214,178],surf,.2),FAT:mixc([217,164,65],surf,.22),BONE:mixc([214,196,160],surf,.30),
    SKIN:mixc([226,204,176],paper,.30),LIV:mixc(mixc(tis,[120,60,40],.55),surf,.24),SPL:mixc(mixc(tis,[110,60,90],.5),surf,.24),
    GUT:mixc(mixc(tis,[230,200,170],.25),surf,.2),BRN:mixc([222,196,182],surf,.5),LUNG:mixc(tis,surf,.06),HOLE:mixc([150,128,100],surf,.42),PLATE:mixc(surf,paper,.7)};
  C.s={};for(var k in C)if(C[k]&&C[k].length===3)C.s[k]=cs(C[k]);
  /* palety układów: wypełnienie rury, przekrój, atrament; cień (wyciszony układ): wypełnienie o włos od papieru i bardzo jasny obrys */
  function pal(base,dp,f1,f2){return {fill:cs(f1),fill2:cs(f2),ink:cs(dp),cut:cs(mixc(dp,f1,.55)),base:base,deep:dp,
    gf:cs(mixc(base,mixc(surf,paper,.5),.07)),gl:cs(dp,.2)}}
  C.pa={a:pal(tis,deep,C.ART,C.ART2),v:pal(ven,vdeep,C.VZ,C.VZ2)};xh('colors',el,g,pal)}
function PAL(n){return C.pa[n&&C.pa[n.sys]?n.sys:'a']}

/* style narządów (fill: klucz koloru; hatch: warstwy kreskowania – sp w jedn. gfx2, ampK: wygięcie jako ułamek głębokości kopuły) */
var OST={
  skin:{fill:'SKIN',a:1,base:-.08,gain:.8,ao:.55,hatch:[{ang:-38,sp:3.2,ampK:.0,lo:.44,lo2:.38,wmax:.6,op:.3}],sw:[.35,.75],cop:.55,sh:0,gl:.35},
  bone:{fill:'BONE',a:.8,base:.0,gain:1.1,ao:.3,kh:.9,hatch:[{ang:-32,sp:2.6,ampK:.35,lo:.2,lo2:.14,wmax:1.0,op:.72}],sw:[.45,1.05],cop:.9,sh:0,gl:.5},
  boneb:{fill:'BONE',a:1,base:.02,gain:1.1,ao:.3,hatch:[{ang:-32,sp:2.73,ampK:.4,lo:.28,lo2:.22,wmax:1.2,op:.8}],sw:[.55,1.2],sh:.5},
  organ:{fill:'MUS',base:.05,gain:1.15,ao:.25,hatch:[{ang:-36,sp:2.54,ampK:.5,lo:.25,lo2:.19,wmax:1.4,op:.88},{ang:24,sp:3.22,ampK:.5,lo:.58,wmax:.9,only:.58,op:.6}],sw:[.6,1.45],sh:1},
  heart:{fill:'MUS2',base:.06,gain:1.2,ao:.25,hatch:[{ang:-40,sp:2.48,ampK:.55,lo:.24,lo2:.18,wmax:1.45,op:.9},{ang:20,sp:3.1,ampK:.55,lo:.6,wmax:.9,only:.6,op:.6}],sw:[.65,1.5],sh:1},
  kidney:{fill:'MUS2',base:.04,gain:1.2,ao:.22,hatch:[{ang:-30,sp:2.42,ampK:.55,lo:.24,lo2:.18,wmax:1.5,op:.9},{ang:35,sp:3.1,ampK:.5,lo:.6,wmax:.9,only:.6,op:.6}],sw:[.65,1.55],sh:1},
  liver:{fill:'LIV',base:.03,gain:1.1,ao:.25,hatch:[{ang:-30,sp:2.6,ampK:.45,lo:.27,lo2:.2,wmax:1.35,op:.85}],sw:[.6,1.4],sh:1},
  spleen:{fill:'SPL',base:.05,gain:1.15,ao:.25,hatch:[{ang:-34,sp:2.48,ampK:.5,lo:.26,lo2:.2,wmax:1.4,op:.88}],sw:[.6,1.45],sh:1},
  gut:{fill:'GUT',base:.02,gain:1.1,ao:.3,hatch:[{ang:-36,sp:2.67,ampK:.5,lo:.3,lo2:.23,wmax:1.25,op:.8}],sw:[.55,1.3],sh:1},
  fat:{fill:'FAT',base:.0,gain:1.0,ao:.25,hatch:[{ang:-30,sp:2.73,ampK:.4,lo:.32,lo2:.25,wmax:1.1,op:.7}],sw:[.5,1.15],sh:.6},
  muscle:{fill:'MUS',base:.03,gain:1.1,ao:.2,hatch:[{ang:-60,sp:2.36,ampK:.25,lo:.3,lo2:.22,wmax:1.2,op:.75}],sw:[.5,1.2],sh:.6},
  brain:{fill:'BRN',base:.0,gain:1.05,ao:.3,hatch:[{ang:-34,sp:2.75,ampK:.4,lo:.32,lo2:.25,wmax:1.15,op:.78}],sw:[.55,1.2],sh:.4,gl:.6},
  lung:{fill:'LUNG',ph:1,a:.9,base:0,gain:.8,ao:.3,hatch:[{ang:-40,sp:3.35,ampK:.2,lo:.5,lo2:.44,wmax:.7,op:.35}],sw:[.4,.8],sh:0},
  hole:{fill:'HOLE',inv:1,base:.22,gain:1.1,ao:0,hatch:[{ang:-32,sp:2.11,ampK:0,lo:.3,wmax:1.0,op:.78}],sw:[.5,1.0],sh:0},
  ph:{fill:null,ph:1,a:.55,base:0,gain:.8,ao:.3,hatch:[],sw:[.4,.8],sh:0}};
var VST={ven:{fill:'VEN',ink:'eng',w:[.5,1.1],P:{base:.08,gain:1.05,lo:.3,wmax:1.0},op:.75},ure:{fill:'URE',ink:'eng',w:[.5,1.1],P:{base:.08,gain:1.05,lo:.3,wmax:1.0},op:.75},
  gut:{fill:'GUT',ink:'eng',w:[.55,1.3],P:{base:.06,gain:1.1,lo:.28,wmax:1.2},op:.8},fat:{fill:'FAT',ink:'eng',w:[.5,1.1],P:{base:.06,gain:1.0,lo:.3,wmax:1.0},op:.7},
  bone:{fill:'BONE',ink:'eng',w:[.5,1.05],P:{base:.04,gain:1.0,lo:.3,wmax:1.0},op:.6,a:.8},nerve:{fill:'FAT',ink:'eng',w:[.4,.9],P:{base:.1,gain:1,lo:.34,wmax:.8},op:.6},
  mus:{fill:'MUS',ink:'eng',w:[.5,1.2],P:{base:.05,gain:1.1,lo:.28,wmax:1.2},op:.75}};

/* ---------- rysowanie jednego elementu w kaflu (ctx w jednostkach świata; kk = px na jednostkę) ---------- */
/* wzór cienia: osobny dla każdej gęstości rastra (okna, podkład, podgląd w karcie) – kilka wpisów */
var SHPC={};
function shadowPat(ctx,kk,dpr){var key=C.s.eng+'|'+dpr.toFixed(3),P=SHPC[key];if(!P){var c=document.createElement('canvas'),s=Math.max(2,Math.round(4*dpr));c.width=c.height=s;var x=c.getContext('2d');
    x.strokeStyle=C.s.eng;x.globalAlpha=.55;x.lineWidth=.75*dpr;x.beginPath();for(var i=-s;i<=2*s;i+=s){x.moveTo(i,s);x.lineTo(i+s,0)}x.stroke();
    P=SHPC[key]={p:ctx.createPattern(c,'repeat'),s:s}}
  var q=4/(P.s*kk);if(P.p.setTransform)P.p.setTransform(new DOMMatrix([q,0,0,q,0,0]));return P.p}
function tubeClass(rpx){return rpx>=8?{sp:clamp(1.6+.06*rpx,2.2,3.0),P:{base:.08,gain:1.2,lo:.2,wmax:1.45},w:[1.0,2.1],lg:rpx>=11}:
  rpx>=4?{sp:2.1,P:{base:.12,gain:1.15,lo:.23,wmax:1.2},w:[.9,1.8]}:
  rpx>=2.2?{sp:2.0,P:{base:.15,gain:1.1,lo:.27,wmax:.95},w:[.8,1.5]}:{sp:0,w:[.7,1.2]}}
function drawShadow(ctx,P,dx,dy,kk,dpr,al){ctx.save();ctx.translate(dx,dy);ctx.globalAlpha*=al;ctx.fillStyle=shadowPat(ctx,kk,dpr);ctx.fill(P);ctx.restore()}
function drawTubeItem(ctx,I,kk,dpr,clip){var m=chainM(I,kk);if(!m)return;var T=mkTube(I,m,kk),o=I.o,rpx=T.rmax*kk,cl=tubeClass(T.rm*kk),K=PAL(I.n),ink=K.ink;
  if(o.back){ctx.save();ctx.globalAlpha*=.5;ctx.fillStyle=K.fill;ctx.fill(T.body);ctx.restore();ctx.save();ctx.setLineDash([3/kk,2.2/kk]);ctx.lineWidth=.85/kk;ctx.strokeStyle=ink;ctx.globalAlpha*=.8;ctx.stroke(T.body);ctx.restore();return}
  if(T.rm*kk<.95){ /* bardzo cienkie: kreska */
    var P=new Path2D();P.moveTo(T.X[0],T.Y[0]);for(var i=1;i<T.n;i++)P.lineTo(T.X[i],T.Y[i]);
    ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=ink;ctx.lineWidth=Math.max(1.25,T.rm*kk*2+.5)/kk;ctx.stroke(P);
    ctx.strokeStyle=K.fill;ctx.lineWidth=Math.max(.3,T.rm*kk*2-.9)/kk;if(T.rm*kk>.6)ctx.stroke(P);ctx.restore();return}
  if(rpx>=2&&!o.nosh){var d=(T.rm*.55+1.2/kk*2)*(o.sh!=null?o.sh:1);drawShadow(ctx,T.body,SHD[0]*d,SHD[1]*d,kk,dpr,.9)}
  ctx.fillStyle=K.fill;ctx.fill(T.body);
  if(cl.sp){var R=new Runs(),cc=[clip[0]-T.rmax,clip[1]-T.rmax,clip[2]+T.rmax,clip[3]+T.rmax];T.rings(R,cl.sp*ES/kk,2.1*ES/kk,cc,cl.P);if(cl.lg)T.longs(R,cc,cl.P);
    ctx.save();ctx.clip(T.body);strokeRuns(ctx,R,ink,1,kk);ctx.restore()}
  else{var s=T.streak();ctx.save();ctx.clip(T.body);ctx.globalAlpha*=.42;ctx.fillStyle=ink;ctx.fill(s.sh);ctx.restore()}
  strokeRuns(ctx,T.contour(cl.w[0],cl.w[1]),ink,1,kk);
  if(T.e1==='cut')drawCut(ctx,T,kk,cl,K);
  /* styki z gałęziami: kontur pnia przerwany tam, gdzie wychodzi gałąź */
  I.chain.forEach(function(M,j){if(j>=m)return;M.kids.forEach(function(K){if(K.o.back||!shown(K.n,kk))return;var KT=mkTube(K,Math.max(1,chainM(K,kk)),kk);if(KT.rm*kk<.95)return;
    var p=instAt(M,K.t),rad=p.r+KT.R[Math.min(KT.n-1,Math.round((p.r+KT.R[0]*1.6)/KT.st))]*1.8+2/kk;if(!bbHit([p.x-rad,p.y-rad,p.x+rad,p.y+rad],clip))return;
    var kc=tubeClass(KT.rm*kk);
    ctx.save();var Q=new Path2D();Q.arc(p.x,p.y,rad,0,7);ctx.clip(Q);ctx.clip(KT.body);ctx.strokeStyle=K.fill;ctx.lineWidth=(cl.w[1]*EW+1.6)/kk;ctx.stroke(T.body);ctx.restore();
    ctx.save();var Z=new Path2D();Z.arc(p.x,p.y,rad,0,7);ctx.clip(Z);var O=new Path2D();O.rect(clip[0]-50,clip[1]-50,clip[2]-clip[0]+100,clip[3]-clip[1]+100);O.addPath(T.body);ctx.clip(O,'evenodd');
    strokeRuns(ctx,KT.contour(kc.w[0],kc.w[1]),ink,1,kk);ctx.restore()})})}
function drawCut(ctx,T,kk,cl,K){var i=T.n-1,x=T.X[i],y=T.Y[i],tx=T.TX[i],ty=T.TY[i],r=T.R[i],b=T.bend(i);if(b>=0)return;var q=Math.abs(b),a=Math.atan2(ty,tx);
  ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();ctx.ellipse(0,0,r*q,r,0,0,7);ctx.fillStyle=K.fill2;ctx.fill();ctx.lineWidth=cl.w[0]*EW/kk;ctx.strokeStyle=K.ink;ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,0,r*q*.66,r*.74,0,0,7);ctx.fillStyle=K.cut;ctx.fill();ctx.lineWidth=.7*EW/kk;ctx.stroke();ctx.restore()}
function drawOrgan(ctx,it,kk,dpr,clip,seed){var o=it.o,a0=ctx.globalAlpha;ctx.globalAlpha=a0*(o.a!=null?o.a:1);
  if(it.tube){var st=VST[it.kind]||VST.ven,T=it.T,cl=tubeClass(T.rm*kk);ctx.fillStyle=C.s[st.fill];if(o.a!=null)ctx.globalAlpha=a0*o.a;
    if(st.a)ctx.globalAlpha*=st.a;if(T.rm*kk>=2&&o.sh!==0){var d=T.rm*.5+2/kk;drawShadow(ctx,T.body,SHD[0]*d,SHD[1]*d,kk,dpr,.7)}ctx.fill(T.body);
    if(T.rm*kk>=2.2){var R=new Runs();T.rings(R,(cl.sp||3.4)*ES/kk,2.1*ES/kk,[clip[0]-T.rmax,clip[1]-T.rmax,clip[2]+T.rmax,clip[3]+T.rmax],st.P);ctx.save();ctx.clip(T.body);strokeRuns(ctx,R,C.s.eng,st.op,kk);ctx.restore()}
    strokeRuns(ctx,T.contour(st.w[0],st.w[1]),C.s.eng,.95,kk);ctx.globalAlpha=a0;return}
  var B=it.B;
  if(o.sh&&!o.ph){var d2=(o.D*.12+2/kk)*o.sh;drawShadow(ctx,B.body,SHD[0]*d2,SHD[1]*d2,kk,dpr,.8)}
  if(o.fill){ctx.fillStyle=C.s[o.fill]||o.fill;ctx.fill(B.body)}
  if(o.hatch&&o.hatch.length&&(!o.kh||kk>=o.kh)){var cc=[clip[0],clip[1],clip[2],clip[3]];ctx.save();ctx.clip(B.body);
    o.hatch.forEach(function(H,j){var R=new Runs(),H2={};for(var q in H)H2[q]=H[q];H2.amp=(H.ampK!=null?H.ampK:.45)*o.D*(H.ampS||1);B.hatchInto(R,H2,kk,cc,seed*7+j);strokeRuns(ctx,R,C.s.eng,H.op||1,kk)});ctx.restore()}
  if(o.grooves&&o.gl&&kk*o.D>5){ctx.save();ctx.clip(B.body);ctx.strokeStyle=C.s.eng;ctx.globalAlpha*=o.gl;ctx.lineCap='round';ctx.lineWidth=.8*EW/kk;
    (it.GP||(it.GP=o.grooves.map(function(G){var p=cr(G[0],false,.6),P=new Path2D();P.moveTo(p[0],p[1]);for(var i=2;i<p.length;i+=2)P.lineTo(p[i],p[i+1]);return P}))).forEach(function(P){ctx.stroke(P)});ctx.restore()}
  if(o.ph){ctx.save();ctx.setLineDash([1.2/kk,2.6/kk]);ctx.lineWidth=.9/kk;ctx.strokeStyle=C.s.eng;ctx.globalAlpha*=.7;ctx.stroke(B.body);ctx.restore()}
  else strokeRuns(ctx,B.contour(o.sw[0],o.sw[1]),C.s.eng,o.cop||.95,kk);
  ctx.globalAlpha=a0}
function drawGhosts(ctx,kk,clip){var mu=muted();INS.forEach(function(I){var g=I.o.gh;if(!g||mu&&mu.indexOf(I.n.sys)>=0||!shown(I.n,kk))return;var K=PAL(I.n);var H=I.head;if(I.ci>=chainM(H,kk))return;var T=H.T,
    s0=I.s0+(I.s1-I.s0)*g[0],s1=I.s0+(I.s1-I.s0)*g[1],pg=seg2poly(T,s0,s1,false,false),bb=bbOf(pg,2);if(!bbHit(bb,clip))return;
    var n=pg.length>>2,L=new Path2D(),Rr=new Path2D(),i;L.moveTo(pg[0],pg[1]);for(i=1;i<n;i++)L.lineTo(pg[2*i],pg[2*i+1]);Rr.moveTo(pg[2*n],pg[2*n+1]);for(i=n+1;i<2*n;i++)Rr.lineTo(pg[2*i],pg[2*i+1]);
    ctx.save();if(I.f.plate){var b=I.f.bb,g=5/kk;ctx.beginPath();ctx.rect(b[0]+g,b[1]+g,b[2]-b[0]-2*g,b[3]-b[1]-2*g);ctx.clip()}ctx.globalAlpha*=.34;ctx.fillStyle=K.fill;ctx.fill(polyPath(pg));ctx.globalAlpha=1;ctx.setLineDash([3.2/kk,2.4/kk]);ctx.lineWidth=.95/kk;ctx.strokeStyle=K.ink;ctx.globalAlpha=.85;ctx.stroke(L);ctx.stroke(Rr);ctx.restore()})}
function drawPlate(ctx,f,kk){var b=f.bb;ctx.save();ctx.fillStyle=C.s.PLATE;ctx.shadowColor='rgba(60,40,30,.10)';ctx.shadowBlur=18*kk;ctx.shadowOffsetY=4*kk;
  ctx.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);ctx.restore();ctx.save();ctx.strokeStyle=C.s.eng;ctx.globalAlpha=.55;ctx.lineWidth=1.3/kk;ctx.strokeRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);
  var g=5/kk;ctx.lineWidth=.6/kk;ctx.strokeRect(b[0]+g,b[1]+g,b[2]-b[0]-2*g,b[3]-b[1]-2*g);ctx.restore()}
function drawRings(ctx,kk,clip){FRL.forEach(function(f){if(!f.rw||xh('ring',f)===false)return;var c=f.rw,r=f.rw[2];if(!bbHit([c[0]-r-4,c[1]-r-4,c[0]+r+4,c[1]+r+4],clip)&&!bbHit(f.bb,clip)&&!f.lead)return;
  ctx.save();ctx.strokeStyle=C.s.eng;ctx.globalAlpha=.62;ctx.lineWidth=1.1/kk;ctx.beginPath();ctx.arc(c[0],c[1],r,0,7);ctx.stroke();
  ctx.globalAlpha=.4;ctx.lineWidth=.5/kk;ctx.beginPath();ctx.arc(c[0],c[1],r+3.2/kk,0,7);ctx.stroke();
  /* odnośnik od pierścienia do tablicy */
  var b=f.bb,tx=clamp(c[0],b[0],b[2]),ty=clamp(c[1],b[1],b[3]);if(f.lead){tx=f.lead[0];ty=f.lead[1]}var dx=tx-c[0],dy=ty-c[1],L=Math.hypot(dx,dy);
  if(L>r*1.3&&(f.lead||(L<320&&!(f.rg&&f.rg.plate)))){ctx.globalAlpha=.42;ctx.setLineDash([4/kk,3/kk]);ctx.lineWidth=.75/kk;ctx.beginPath();ctx.moveTo(c[0]+dx/L*(r+3.2/kk),c[1]+dy/L*(r+3.2/kk));ctx.lineTo(tx,ty);ctx.stroke()}
  ctx.restore()})}

/* ---------- kafle ---------- */
var TS=256,NT=0,TMAX=72,DPR=1;
function lvOf(k){return Math.round(2*Math.log(k)/Math.LN2)}
function kzOf(z){return Math.pow(2,z/2)}
/* elementy ryciny w kolejności malowania. Wyciszony układ (cień) malowany w swoim miejscu kolejności (z, narządy), ale nigdy nad
   naczyniem układu czynnego: cień, który dotyka wcześniejszego naczynia czynnego, malowany jest tuż przed pierwszym takim naczyniem
   (plan stały – ten sam w każdym kaflu i przy każdym przybliżeniu). tz: podgląd w karcie (bez przycinania do tablic i bez kmax) */
var GPLAN={},GPB=null;
/* plan liczony przyrostowo (dl – termin w ms; 0 = do końca): w wolnej chwili po otwarciu mapy dla trybów jeszcze nieoglądanych (gpIdle),
   żeby pierwsze przełączenie trybu nie było długim zadaniem; potrzebny od razu – dokończany synchronicznie */
function gpStep(mu,dl){var B=GPB&&GPB.mu===mu?GPB:(GPB={mu:mu,i:0,G:{},plan:{}}),GC=16,G=B.G,plan=B.plan,M=2*INF/.35+1;
  function samp(it,f){if(it.samp)return it.samp(f);var T=it.T,st=T.st,step=Math.max(1,Math.round(2/st));for(var q=0;q<T.n;q+=step)f(T.X[q],T.Y[q],T.R[q]);f(T.X[T.n-1],T.Y[T.n-1],T.R[T.n-1])}
  for(;B.i<ITEMS.length;B.i++){if(dl&&!(B.i&7)&&performance.now()>dl)return false;var i=B.i,it=ITEMS[i];if(it.org)continue;
    if(mu.indexOf(it.n.sys)<0){samp(it,function(x,y,r){var k=Math.floor(x/GC)+','+Math.floor(y/GC);(G[k]||(G[k]=[])).push([i,x,y,r])});continue}
    var pos=i;samp(it,function(x,y,r){var R=r*1.15+M+30,a=Math.floor((x-R)/GC),b=Math.floor((x+R)/GC),c=Math.floor((y-R)/GC),d=Math.floor((y+R)/GC);
      for(var gx=a;gx<=b;gx++)for(var gy=c;gy<=d;gy++){var L=G[gx+','+gy];if(!L)continue;for(var q=0;q<L.length;q++){var e=L[q];if(e[0]>=pos)continue;
        var dd=Math.hypot(e[1]-x,e[2]-y);if(dd<(e[3]+r)*1.15+M)pos=e[0]}}});
    (plan[pos]||(plan[pos]=[])).push(it)}
  GPLAN[mu]=plan;GPB=null;return true}
function ghostPlan(mu){if(!GPLAN[mu])gpStep(mu,0);return GPLAN[mu]}
/* wolna chwila: plany cieni obu trybów z wyciszeniem i indeksy komórek (40_view.js: cellItems) – true, gdy jeszcze coś zostało */
function gpIdle(dl){if(!V.open)return false;var M=SYSL.length>1?SYSL.map(function(s){return SYSL.filter(function(q){return q!==s}).join('')}):[];M.push(null);
  for(var j=0;j<M.length;j++){var mu=M[j];
    if(mu&&!GPLAN[mu]){gpStep(mu,dl);return true}if(!CIX[mu||'-']){cixBuild(mu,mu?GPLAN[mu]:null);return true}}return false}
function paintItems(ctx,kz,dpr,clip,tz){var mu=muted(),GP=mu?ghostPlan(mu):null;for(var i=0;i<ITEMS.length;i++)paintItem(ctx,i,kz,dpr,clip,tz,mu,GP)}
function paintItem(ctx,i,kz,dpr,clip,tz,mu,GP){var it=ITEMS[i],bb=it.head?it.T.bb:it.bb,sp=tz?0:Math.max(30/kz,0);
  if(GP&&GP[i])ghosts(ctx,GP[i],kz,clip,tz);
  if(!bbHit(tz?bb:[bb[0]-2/kz,bb[1]-2/kz,bb[2]+sp,bb[3]+sp],clip))return;
  if(it.org){if(it.o.kmin&&kz<it.o.kmin)return;if(!tz&&it.o.kmax&&kz>it.o.kmax)return}
  else{if(mu&&mu.indexOf(it.n.sys)>=0)return;if(!shown(it.n,kz))return}
  var pf=!tz&&it.f.plate?it.f:null;if(pf)plateClip(ctx,pf,kz);
  if(it.draw)it.draw(ctx,kz,dpr,clip,tz);else if(it.org)drawOrgan(ctx,it,kz,dpr,clip,it.ix);else drawTubeItem(ctx,it,kz,dpr,clip);
  if(pf)ctx.restore()}
function plateClip(ctx,f,kz){var g=5/kz,b=f.bb;ctx.save();ctx.beginPath();ctx.rect(b[0]+g,b[1]+g,b[2]-b[0]-2*g,b[3]-b[1]-2*g);ctx.clip()}
function ghosts(ctx,L,kz,clip,tz){for(var i=0;i<L.length;i++){var it=L[i],bb=it.T?it.T.bb:it.bb;if(!bbHit([bb[0]-2/kz,bb[1]-2/kz,bb[2]+2/kz,bb[3]+2/kz],clip)||!shown(it.n,kz))continue;
  var pf=!tz&&it.f.plate?it.f:null;if(pf)plateClip(ctx,pf,kz);if(it.ghost)it.ghost(ctx,kz);else drawGhostTube(ctx,it,kz);if(pf)ctx.restore()}}
/* cień naczynia wyciszonego układu: bez cienia rzucanego, kreskowania i styków; jasny cienki obrys (bez krawędzi schowanych w pniu) */
function drawGhostTube(ctx,I,kk){var m=chainM(I,kk);if(!m)return;var T=mkTube(I,m,kk),K=PAL(I.n);ctx.save();
  if(T.rm*kk<.95){var P=new Path2D();P.moveTo(T.X[0],T.Y[0]);for(var i=1;i<T.n;i++)P.lineTo(T.X[i],T.Y[i]);ctx.lineCap='round';ctx.strokeStyle=K.gl;ctx.lineWidth=Math.max(.8,T.rm*kk*2)/kk;ctx.stroke(P)}
  else{var cl=tubeClass(T.rm*kk),R=T.contour(cl.w[0],cl.w[1]);ctx.fillStyle=K.gf;ctx.fill(T.body);ctx.strokeStyle=K.gl;ctx.lineWidth=.75/kk;for(var w in R.p)ctx.stroke(R.p[w])}
  ctx.restore()}
