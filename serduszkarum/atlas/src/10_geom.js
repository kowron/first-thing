
/* ---------- geometria i sztych (przeniesione z work_design/gfx2.py: Tube = rura z kreskowaniem pierścieniowym, Blob = bryła
   z polem wysokości i kreskowaniem wygiętym po powierzchni; kreski grubieją w cieniu, w półtonie przechodzą w kropki) ---------- */
var LV=(function(){var a=[-.5,-.62,.6],l=Math.hypot(a[0],a[1],a[2]);return [a[0]/l,a[1]/l,a[2]/l]})();   /* kierunek do światła (lewa góra) */
var SHD=[.62,.78];                                                                                      /* cień rzucany: w prawo w dół */
var EW=1.32,ES=1.3;   /* px ekranu na jednostkę rysunku gfx2: grubość kresek / odstępy kreskowania */

/* Catmull-Rom (dośrodkowy) przez punkty kontrolne; P = [x0,y0,x1,y1,...] */
function cr(P,closed,step){var n=P.length>>1,o=[],segs=closed?n:n-1,i,j;if(n<2)return P.slice();
  function px(k){if(closed){k=(k%n+n)%n;return P[2*k]}if(k<0)return 2*P[0]-P[2];if(k>n-1)return 2*P[2*n-2]-P[2*n-4];return P[2*k]}
  function py(k){if(closed){k=(k%n+n)%n;return P[2*k+1]}if(k<0)return 2*P[1]-P[3];if(k>n-1)return 2*P[2*n-1]-P[2*n-3];return P[2*k+1]}
  for(i=0;i<segs;i++){var x0=px(i-1),y0=py(i-1),x1=px(i),y1=py(i),x2=px(i+1),y2=py(i+1),x3=px(i+2),y3=py(i+2);
    var d01=Math.sqrt(Math.hypot(x1-x0,y1-y0))||1e-3,d12=Math.sqrt(Math.hypot(x2-x1,y2-y1))||1e-3,d23=Math.sqrt(Math.hypot(x3-x2,y3-y2))||1e-3;
    var t0=0,t1=d01,t2=t1+d12,t3=t2+d23,L=Math.hypot(x2-x1,y2-y1),m=Math.max(2,Math.ceil(L/step));
    for(j=0;j<m;j++){var t=t1+(t2-t1)*j/m,
      a1x=((t1-t)*x0+(t-t0)*x1)/(t1-t0),a1y=((t1-t)*y0+(t-t0)*y1)/(t1-t0),
      a2x=((t2-t)*x1+(t-t1)*x2)/(t2-t1),a2y=((t2-t)*y1+(t-t1)*y2)/(t2-t1),
      a3x=((t3-t)*x2+(t-t2)*x3)/(t3-t2),a3y=((t3-t)*y2+(t-t2)*y3)/(t3-t2),
      b1x=((t2-t)*a1x+(t-t0)*a2x)/(t2-t0),b1y=((t2-t)*a1y+(t-t0)*a2y)/(t2-t0),
      b2x=((t3-t)*a2x+(t-t1)*a3x)/(t3-t1),b2y=((t3-t)*a2y+(t-t1)*a3y)/(t3-t1);
      o.push(((t2-t)*b1x+(t-t1)*b2x)/(t2-t1),((t2-t)*b1y+(t-t1)*b2y)/(t2-t1))}}
  if(!closed)o.push(P[2*n-2],P[2*n-1]);return o}
/* równe odstępy wzdłuż łamanej */
function resample(a,st,closed){var P=closed?a.concat([a[0],a[1]]):a,o=[P[0],P[1]],acc=0,i,n=P.length>>1;
  for(i=1;i<n;i++){var ax=P[2*i-2],ay=P[2*i-1],bx=P[2*i],by=P[2*i+1],L=Math.hypot(bx-ax,by-ay);if(L<1e-9)continue;var d=st-acc;
    while(d<=L){o.push(ax+(bx-ax)*d/L,ay+(by-ay)*d/L);d+=st}acc=(acc+L)%st}
  if(!closed){var lx=P[2*n-2],ly=P[2*n-1];if(Math.hypot(o[o.length-2]-lx,o[o.length-1]-ly)>st*.3)o.push(lx,ly)}
  else if(o.length>4&&Math.hypot(o[o.length-2]-o[0],o[o.length-1]-o[1])<st*.5){o.length-=2}
  return o}
function bbOf(a,pad){var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(var i=0;i<a.length;i+=2){var x=a[i],y=a[i+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}pad=pad||0;return [x0-pad,y0-pad,x1+pad,y1+pad]}
function bbHit(a,b){return a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1]}

/* kreski o klasach grubości (jak add_run w gfx2): przebieg dzielony na odcinki o stałej klasie; półton = kropki */
function wclass(dk,lo,wmin,wmax){if(dk<lo)return 0;var w=Math.round((wmin+(wmax-wmin)*Math.pow((dk-lo)/(1-lo),1.2))/.2)*.2;return w<.2?.2:Math.round(w*10)/10}
function Runs(){this.p={};this.d=null}
Runs.prototype.path=function(w){return this.p[w]||(this.p[w]=new Path2D())};
Runs.prototype.dots=function(){return this.d||(this.d=new Path2D())};
function RS(R,lo,lo2,wmin,wmax){this.R=R;this.lo=lo;this.lo2=lo2;this.wmin=wmin;this.wmax=wmax;this.cw=null;this.cp=null}
RS.prototype.pt=function(x,y,dk){var w=null;
  if(dk!=null){if(dk>=this.lo)w=wclass(dk,this.lo,this.wmin,this.wmax);else if(this.lo2!=null&&dk>=this.lo2)w=-1}
  if(w===null){this.cw=null;return}
  if(this.cw!==null&&w===this.cw){this.cp.lineTo(x,y);return}
  if(this.cw!==null)this.cp.lineTo(x,y);
  this.cp=w===-1?this.R.dots():this.R.path(w);this.cp.moveTo(x,y);this.cw=w};
RS.prototype.end=function(){this.cw=null};
/* rysowanie przebiegów: szerokości w jednostkach gfx2 -> px ekranu (EW) -> świat (dzielone przez skalę kafla) */
function strokeRuns(c,R,col,op,kk,wmul){if(!R)return;c.strokeStyle=col;c.globalAlpha*=1;var a0=c.globalAlpha;c.globalAlpha=a0*op;wmul=wmul||1;
  for(var w in R.p){c.lineWidth=Math.max(.42,w*EW*wmul)/kk;c.stroke(R.p[w])}
  if(R.d){c.lineWidth=.62*EW/kk;c.setLineDash([.001,3.1*ES/kk]);c.stroke(R.d);c.setLineDash([])}
  c.globalAlpha=a0}

/* ---------- rura (naczynie) ----------
   cl: punkty kontrolne (świat), r0/r1 promień na początku/końcu, o: {e0,e1: 'open'|'round'|'cut'|'taper', b0,b1: wygięcie pierścieni,
   fl: rozszerzenie u odejścia (np. 1.4), rf(f): własny profil promienia, sp: odstęp pierścieni (jedn. gfx2)} */
function Tube(cl,r0,r1,o){o=o||{};this.o=o;
  var rm=Math.max(.25,Math.min(r0,r1)),st=o.st||clamp(rm*.3,.3,1.8),c=o.raw?cl:resample(cr(cl,false,st*.8),st,false),n=c.length>>1;
  if(n<3){c=[cl[0],cl[1],(cl[0]+cl[cl.length-2])/2,(cl[1]+cl[cl.length-1])/2,cl[cl.length-2],cl[cl.length-1]];n=3}
  var X=new Float32Array(n),Y=new Float32Array(n),TX=new Float32Array(n),TY=new Float32Array(n),R=new Float32Array(n),S=new Float32Array(n),i;
  for(i=0;i<n;i++){X[i]=c[2*i];Y[i]=c[2*i+1];if(i)S[i]=S[i-1]+Math.hypot(X[i]-X[i-1],Y[i]-Y[i-1])}
  for(i=0;i<n;i++){var a=Math.max(0,i-2),b=Math.min(n-1,i+2),dx=X[b]-X[a],dy=Y[b]-Y[a],l=Math.hypot(dx,dy)||1;TX[i]=dx/l;TY[i]=dy/l}
  var len=S[n-1]||1e-3;this.len=len;
  var tl1=Math.min(len*.4,r1*7+2),tl0=Math.min(len*.4,r0*7+2);
  for(i=0;i<n;i++){var f=S[i]/len,r=o.rf?o.rf(f):r0+(r1-r0)*f;
    if(o.fl){var fs=o.fs||0,fw=Math.max(r0*2.2,1.2);if(S[i]<fs+fw){var q=S[i]<=fs?1:1-(S[i]-fs)/fw;r*=1+(o.fl-1)*q*q*(3-2*q)}}
    if(o.e1==='taper'){var q1=(len-S[i])/tl1;if(q1<1)r*=.28+.72*sstep(0,1,q1)}
    if(o.e0==='taper'){var q0=S[i]/tl0;if(q0<1)r*=.28+.72*sstep(0,1,q0)}
    R[i]=Math.max(.2,r)}
  this.X=X;this.Y=Y;this.TX=TX;this.TY=TY;this.R=R;this.S=S;this.n=n;this.st=st;
  var rs=0;for(i=0;i<n;i++)rs+=R[i];this.rm=rs/n;this.rmax=Math.max(R[0],R[n-1],this.rm);
  this.b0=o.b0!=null?o.b0:-.3;this.b1=o.b1!=null?o.b1:this.b0;
  this.e0=o.e0||'open';this.e1=o.e1||'round';if(this.e1==='taper')this.e1t=1;
  /* obrys */
  var pts=[],k;for(i=0;i<n;i++)pts.push(X[i]-TY[i]*R[i],Y[i]+TX[i]*R[i]);
  var cap1=this.cap(n-1,1),cap0=this.cap(0,-1);for(k=0;k<cap1.length;k++)pts.push(cap1[k]);
  for(i=n-1;i>=0;i--)pts.push(X[i]+TY[i]*R[i],Y[i]-TX[i]*R[i]);for(k=0;k<cap0.length;k++)pts.push(cap0[k]);
  this.pg=pts;var P=new Path2D();P.moveTo(pts[0],pts[1]);for(k=2;k<pts.length;k+=2)P.lineTo(pts[k],pts[k+1]);P.closePath();this.body=P;
  this.bb=bbOf(pts,1);this.nL=n;this.nC1=cap1.length>>1;
  this.cont=null}
Tube.prototype.bend=function(i){return this.b0+(this.b1-this.b0)*(this.S[i]/this.len)};
/* zakończenie: 'open' – bez (schowane pod pniem), 'round'/'taper' – półelipsa, 'cut' – przekrój (pełna elipsa ze światłem, gdy zwrócony do widza) */
Tube.prototype.cap=function(i,sg){var kind=sg>0?this.e1:this.e0,o=[],j;if(kind==='open')return o;
  var x=this.X[i],y=this.Y[i],tx=this.TX[i],ty=this.TY[i],nx=-ty,ny=tx,r=this.R[i],b=this.bend(i),q=.9;
  if(kind==='cut'){if(b*sg<0)q=Math.abs(b);else{ /* przekrój odwrócony: łuk pierścienia */
      for(j=1;j<14;j++){var u=sg>0?1-2*j/14:-1+2*j/14,z=Math.sqrt(Math.max(0,1-u*u));o.push(x+nx*r*u+tx*r*b*z,y+ny*r*u+ty*r*b*z)}return o}}
  for(j=1;j<14;j++){var a=Math.PI*j/14,ca=Math.cos(sg>0?a:Math.PI-a),sa=Math.sin(a);o.push(x+nx*r*ca+tx*sg*r*q*sa,y+ny*r*ca+ty*sg*r*q*sa)}
  return o};
/* kontur: grubszy tam, gdzie normalna zewnętrzna odwraca się od światła (w0..w1 w jedn. gfx2); klasy co .2 */
Tube.prototype.contour=function(w0,w1){var key=w0+','+w1;if(this.cont&&this.cont.key===key)return this.cont.R;
  var R=new Runs(),pg=this.pg,np=pg.length>>1,n=this.n,cur=null,cw=null,i;
  /* kolejność w pg: L (0..n-1), cap1, R (od końca), cap0; krawędzie przekroju 'open' bez konturu */
  var nC1=this.nC1,iR0=n+nC1,iR1=iR0+n-1;
  function edgeOK(i){ /* odcinek i -> i+1 */
    if(i===n-1&&this.e1==='open')return false;if(i===iR1&&this.e0==='open')return false;return true}
  var sgn=0;for(i=0;i<np;i++){var j=(i+1)%np;sgn+=pg[2*i]*pg[2*j+1]-pg[2*j]*pg[2*j]*0-pg[2*j]*pg[2*i+1]}var side=sgn>0?1:-1;
  for(i=0;i<np;i++){var j2=(i+1)%np;
    if(!edgeOK.call(this,i)||(j2===0&&this.e0==='open')){cur=null;cw=null;continue}
    var ax=pg[2*i],ay=pg[2*i+1],bx=pg[2*j2],by=pg[2*j2+1],dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy);if(L<1e-6)continue;
    var nx=dy/L*side,ny=-dx/L*side,kf=Math.max(0,-(nx*LV[0]+ny*LV[1])*1.25),w=Math.round((w0+(w1-w0)*Math.min(1,kf))/.2)*.2;w=Math.round(w*10)/10;
    if(cur!==null&&w===cw)cur.lineTo(bx,by);else{cur=R.path(w);cur.moveTo(ax,ay);cur.lineTo(bx,by);cw=w}}
  this.cont={key:key,R:R};return R};
/* ciemność na pierścieniu w pozycji u (-1..1), jak tube_dk w gfx2 (bez zasłaniania; cień rzucany rysowany osobno) */
function tubeDk(nx,ny,u,base,gain){var z=Math.sqrt(Math.max(0,1-u*u)),lam=nx*u*LV[0]+ny*u*LV[1]+z*LV[2];
  return clamp(base+gain*(LV[2]-lam)+.3*Math.max(0,Math.abs(u)-.8)/.2,0,1)}
/* kreskowanie pierścieniowe w prostokącie clip; spW = odstęp pierścieni (świat), dsW = krok próbkowania (świat) */
Tube.prototype.rings=function(R,spW,dsW,clip,P){var n=this.n,st=this.st,X=this.X,Y=this.Y,TX=this.TX,TY=this.TY,RR=this.R,len=this.len,
  base=P.base,gain=P.gain,lo=P.lo,wmax=P.wmax,rs=new RS(R,lo,lo-.07,.3,wmax),s;
  for(s=spW*.75;s<len-spW*.4;s+=spW){var i=Math.min(n-1,Math.round(s/st)),cx=X[i],cy=Y[i],r=RR[i];
    if(cx+r<clip[0]||cx-r>clip[2]||cy+r<clip[1]||cy-r>clip[3])continue;
    var tx=TX[i],ty=TY[i],nx=-ty,ny=tx,b=this.bend(i),k=Math.max(5,Math.ceil(r/dsW)),jj;
    for(jj=-k;jj<=k;jj++){var u=jj/k,z=Math.sqrt(Math.max(0,1-u*u));
      rs.pt(cx+nx*r*u*.985+tx*r*b*z,cy+ny*r*u*.985+ty*r*b*z,tubeDk(nx,ny,u,base,gain))}
    rs.end()}};
/* kreski podłużne po stronie cienia (duże naczynia) */
Tube.prototype.longs=function(R,clip,P){var n=this.n,X=this.X,Y=this.Y,TX=this.TX,TY=this.TY,RR=this.R,base=P.base,gain=P.gain,uu,i,step=Math.max(1,Math.round(1.6/this.st));
  [.58,.72,.84,.93].forEach(function(uu){var rs=new RS(R,.5,null,.3,1.0),last=0;
    for(i=0;i<n;i+=step){var tx=TX[i],ty=TY[i],nx=-ty,ny=tx,sg=(nx*LV[0]+ny*LV[1])<0?1:-1,u=uu*sg,z=Math.sqrt(1-u*u),r=RR[i],b=this.bend(i);
      if(last&&sg!==last)rs.end();last=sg;
      var x=X[i]+nx*r*u+tx*r*b*z,y=Y[i]+ny*r*u+ty*r*b*z;
      if(x<clip[0]||x>clip[2]||y<clip[1]||y>clip[3]){rs.end();continue}
      var dk=tubeDk(nx,ny,u*.97,base,gain);rs.pt(x,y,dk<.5?null:dk)}},this)};
/* lśnienie po stronie światła (rura w małej skali, bez kreskowania) i półcień po stronie cienia */
Tube.prototype.streak=function(){if(this._st)return this._st;var n=this.n,X=this.X,Y=this.Y,TX=this.TX,TY=this.TY,RR=this.R,P=new Path2D(),Q=new Path2D(),last=0,i,run=[];
  var sh=[];
  for(i=0;i<n;i++){var nx=-TY[i],ny=TX[i],d=nx*LV[0]+ny*LV[1],sg=d>0?1:-1,r=RR[i];
    if(Math.abs(d)<.08){last=0;continue}
    var x=X[i]+nx*r*.46*sg,y=Y[i]+ny*r*.46*sg;if(sg!==last){P.moveTo(x,y)}else P.lineTo(x,y);last=sg}
  /* półcień: pas od .2r do brzegu po stronie cienia */
  var A=[],B=[];last=0;
  function flush(){if(A.length>3){Q.moveTo(A[0],A[1]);for(var k=2;k<A.length;k+=2)Q.lineTo(A[k],A[k+1]);for(k=B.length-2;k>=0;k-=2)Q.lineTo(B[k],B[k+1]);Q.closePath()}A=[];B=[]}
  for(i=0;i<n;i++){var nx2=-TY[i],ny2=TX[i],d2=nx2*LV[0]+ny2*LV[1],s2=d2>0?-1:1,r2=RR[i];
    if(last&&s2!==last)flush();last=s2;
    A.push(X[i]+nx2*r2*.12*s2,Y[i]+ny2*r2*.12*s2);B.push(X[i]+nx2*r2*.99*s2,Y[i]+ny2*r2*.99*s2)}
  flush();this._st={hl:P,sh:Q};return this._st};
/* punkt i normalna na osi w ułamku długości f */
Tube.prototype.at=function(f){var s=clamp(f,0,1)*this.len,i=Math.min(this.n-1,Math.round(s/this.st));return {x:this.X[i],y:this.Y[i],tx:this.TX[i],ty:this.TY[i],r:this.R[i],i:i}};

/* ---------- bryła (narząd, kość) ----------
   pg: gęsty zamknięty wielokąt (świat); o: {D: głębokość kopuły (świat), base, gain, ao, aow, grooves: [[pts], głęb., sigma],
   hatch: [{ang, sp, amp, lo, lo2, wmin, wmax, only, op}] (sp w jedn. gfx2 na ekranie, amp w świecie), sw: [w0,w1]} */
function Blob(pg,o){this.pg=pg;this.o=o;this.bb=bbOf(pg,1);var P=new Path2D();P.moveTo(pg[0],pg[1]);for(var k=2;k<pg.length;k+=2)P.lineTo(pg[k],pg[k+1]);P.closePath();this.body=P;this.F=null;this.cont=null;
  var a=0,n=pg.length>>1;for(k=0;k<n;k++){var j=(k+1)%n;a+=pg[2*k]*pg[2*j+1]-pg[2*j]*pg[2*k+1]}this.side=a>0?1:-1}
Blob.prototype.field=function(){if(this.F)return this.F;var o=this.o,pg=this.pg,D=o.D,b=this.bb,g=clamp(D/9,.35,3.2),
  X0=b[0]-g,Y0=b[1]-g,nx=Math.ceil((b[2]-b[0])/g)+3,ny=Math.ceil((b[3]-b[1])/g)+3,N=nx*ny,m=new Uint8Array(N),d=new Float32Array(N),h=new Float32Array(N),i,j,k,n=pg.length>>1;
  /* wnętrze: wypełnianie wierszami (parzysto-nieparzyste) */
  var xs=[];for(i=0;i<ny;i++){var y=Y0+i*g;xs.length=0;
    for(k=0;k<n;k++){var k2=(k+1)%n,ya=pg[2*k+1],yb=pg[2*k2+1];if((ya>y)!==(yb>y)){xs.push(pg[2*k]+(pg[2*k2]-pg[2*k])*(y-ya)/(yb-ya))}}
    xs.sort(function(p,q){return p-q});for(k=0;k+1<xs.length;k+=2){var j0=Math.max(0,Math.ceil((xs[k]-X0)/g)),j1=Math.min(nx-1,Math.floor((xs[k+1]-X0)/g));for(j=j0;j<=j1;j++)m[i*nx+j]=1}}
  /* odległość od brzegu (do D) z kubełkami */
  var bp=resample(pg,Math.max(.3,g*.7),true),nb=bp.length>>1,BC=Math.max(D,g*2),bnx=Math.ceil((b[2]-b[0]+2*g)/BC)+2,bny=Math.ceil((b[3]-b[1]+2*g)/BC)+2,bk=new Array(bnx*bny);
  for(k=0;k<nb;k++){var bi=Math.floor((bp[2*k+1]-Y0)/BC),bj=Math.floor((bp[2*k]-X0)/BC);if(bi<0||bj<0||bi>=bny||bj>=bnx)continue;var key=bi*bnx+bj;(bk[key]||(bk[key]=[])).push(k)}
  for(i=0;i<ny;i++)for(j=0;j<nx;j++){var c=i*nx+j;if(!m[c])continue;var px=X0+j*g,py=Y0+i*g,ci=Math.floor((py-Y0)/BC),cj=Math.floor((px-X0)/BC),best=D*D,di,dj;
    for(di=-1;di<=1;di++)for(dj=-1;dj<=1;dj++){var L=bk[(ci+di)*bnx+cj+dj];if(!L||ci+di<0||cj+dj<0||ci+di>=bny||cj+dj>=bnx)continue;
      for(var q=0;q<L.length;q++){var e=L[q],ex=bp[2*e]-px,ey=bp[2*e+1]-py,dd=ex*ex+ey*ey;if(dd<best)best=dd}}
    var dist=Math.sqrt(best);d[c]=dist;var t=1-Math.min(dist,D)/D;h[c]=Math.sqrt(Math.max(0,1-t*t))*D}
  /* bruzdy */
  (o.grooves||[]).forEach(function(G){var gp=resample(cr(G[0],false,g),g*.8,false),dep=G[1],sig=G[2],R3=sig*2.6,gb=bbOf(gp,R3);
    var i0=Math.max(0,Math.floor((gb[1]-Y0)/g)),i1=Math.min(ny-1,Math.ceil((gb[3]-Y0)/g)),j0=Math.max(0,Math.floor((gb[0]-X0)/g)),j1=Math.min(nx-1,Math.ceil((gb[2]-X0)/g));
    for(var ii=i0;ii<=i1;ii++)for(var jj=j0;jj<=j1;jj++){var cc=ii*nx+jj;if(!m[cc])continue;var qx=X0+jj*g,qy=Y0+ii*g,bd=1e18;
      for(var e=0;e<gp.length;e+=2){var ex=gp[e]-qx,ey=gp[e+1]-qy,dd=ex*ex+ey*ey;if(dd<bd)bd=dd}
      if(bd<R3*R3)h[cc]=Math.max(0,h[cc]-dep*Math.exp(-bd/(sig*sig)))}});
  /* oświetlenie */
  var dark=new Float32Array(N),hn=new Float32Array(N),base=o.base!=null?o.base:.1,gain=o.gain!=null?o.gain:1.25,ao=o.ao!=null?o.ao:.25,aow=o.aow||D*.18;
  for(i=0;i<ny;i++)for(j=0;j<nx;j++){var c2=i*nx+j;if(!m[c2])continue;
    var hl=j>0?h[c2-1]:0,hr=j<nx-1?h[c2+1]:0,hu=i>0?h[c2-nx]:0,hd=i<ny-1?h[c2+nx]:0,hx=(hr-hl)/(2*g),hy=(hd-hu)/(2*g),nr=Math.sqrt(hx*hx+hy*hy+1),
      lam=((o.inv?hx:-hx)*LV[0]+(o.inv?hy:-hy)*LV[1]+LV[2])/nr,dk=base+gain*(LV[2]-lam)+ao*clamp(1-d[c2]/aow,0,1);
    if(o.extra)dk+=o.extra(X0+j*g,Y0+i*g);dark[c2]=clamp(dk,0,1);hn[c2]=h[c2]/D}
  this.F={X0:X0,Y0:Y0,g:g,nx:nx,ny:ny,m:m,hn:hn,dark:dark};return this.F};
Blob.prototype.look=function(x,y){var F=this.F,j=Math.round((x-F.X0)/F.g),i=Math.round((y-F.Y0)/F.g);if(i<0||j<0||i>=F.ny||j>=F.nx)return -1;var c=i*F.nx+j;return F.m[c]?c:-1};
/* wartość pola (hn lub dark) interpolowana dwuliniowo – gładkie kreski przy dużym przybliżeniu */
Blob.prototype.bil=function(A,x,y){var F=this.F,fx=(x-F.X0)/F.g,fy=(y-F.Y0)/F.g,j=Math.floor(fx),i=Math.floor(fy),u=fx-j,v=fy-i;
  if(i<0||j<0||i>=F.ny-1||j>=F.nx-1)return A[clamp(Math.round(fy),0,F.ny-1)*F.nx+clamp(Math.round(fx),0,F.nx-1)];
  var c=i*F.nx+j,a=A[c],b=A[c+1],d=A[c+F.nx],e=A[c+F.nx+1],m=F.m;
  if(!m[c]||!m[c+1]||!m[c+F.nx]||!m[c+F.nx+1]){var mx=Math.max(a,b,d,e);a=m[c]?a:mx;b=m[c+1]?b:mx;d=m[c+F.nx]?d:mx;e=m[c+F.nx+1]?e:mx}
  return (a*(1-u)+b*u)*(1-v)+(d*(1-u)+e*u)*v};
/* kreskowanie w prostokącie clip przy skali kafla kk (odstępy stałe na ekranie) */
Blob.prototype.hatchInto=function(R,H,kk,clip,seed){var F=this.field(),b=this.bb,a=H.ang*Math.PI/180,ux=Math.cos(a),uy=Math.sin(a),vx=-uy,vy=ux,
  cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2,amp=H.amp||0,Rr=Math.hypot(b[2]-b[0],b[3]-b[1])/2+Math.abs(amp)+2,spW=H.sp*ES/kk,dsW=2.3*ES/kk,jit=H.jit!=null?H.jit:.08,
  lo=H.lo!=null?H.lo:.24,lo2=H.lo2!=null?H.lo2:null,wmin=H.wmin!=null?H.wmin:.3,wmax=H.wmax!=null?H.wmax:1.7,only=H.only,j,
  ex0=clip[0]-Math.abs(amp),ey0=clip[1]-Math.abs(amp),ex1=clip[2]+Math.abs(amp),ey1=clip[3]+Math.abs(amp),nl=Math.ceil(2*Rr/spW)+1;
  for(j=0;j<nl;j++){var o=-Rr+(j+.5+(hash(j,seed)-.5)*2*jit)*spW,lx=cx+vx*o,ly=cy+vy*o,t0=-Rr,t1=Rr;
    /* przycięcie prostej do prostokąta (Liang-Barsky) */
    var p=[-ux,ux,-uy,uy],q=[lx-ex0,ex1-lx,ly-ey0,ey1-ly],ok=true;
    for(var e=0;e<4;e++){if(Math.abs(p[e])<1e-9){if(q[e]<0){ok=false;break}continue}var r=q[e]/p[e];if(p[e]<0){if(r>t0)t0=r}else{if(r<t1)t1=r}}
    if(!ok||t0>t1)continue;
    var m0=Math.ceil((t0+Rr)/dsW),m1=Math.floor((t1+Rr)/dsW),rs=new RS(R,lo,lo2,wmin,wmax);
    for(var mm=m0;mm<=m1;mm++){var t=-Rr+mm*dsW,qx=lx+ux*t,qy=ly+uy*t,c=this.look(qx,qy);
      if(c<0){rs.pt(0,0,null);continue}
      var hh=this.bil(F.hn,qx,qy),px=qx+vx*amp*hh,py=qy+vy*amp*hh,c2=this.look(px,py);
      if(c2<0){rs.pt(0,0,null);continue}
      var dk=this.bil(F.dark,px,py)+(H.add||0);if(only!=null&&dk<=only)dk=null;rs.pt(px,py,dk)}
    rs.end()}};
Blob.prototype.contour=function(w0,w1){var key=w0+','+w1;if(this.cont&&this.cont.key===key)return this.cont.R;
  var R=new Runs(),pg=this.pg,n=pg.length>>1,cur=null,cw=null,side=this.side,i;
  for(i=0;i<n;i++){var j=(i+1)%n,ax=pg[2*i],ay=pg[2*i+1],bx=pg[2*j],by=pg[2*j+1],dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy);if(L<1e-6)continue;
    var nx=dy/L*side,ny=-dx/L*side,kf=Math.max(0,-(nx*LV[0]+ny*LV[1])*1.25),w=Math.round((w0+(w1-w0)*Math.min(1,kf))/.2)*.2;w=Math.round(w*10)/10;
    if(cur!==null&&w===cw)cur.lineTo(bx,by);else{cur=R.path(w);cur.moveTo(ax,ay);cur.lineTo(bx,by);cw=w}}
  this.cont={key:key,R:R};return R};
