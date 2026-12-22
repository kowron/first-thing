/* ---------- TEATRZYK: papier, nożyczki i światło ----------
   Każda wycinanka to kilka kartek ułożonych jedna na drugiej. Kartka = kształt (z punktów) + kolor + wysokość nad tym, co pod spodem.
   Silnik wycina ją na płótnie: faktura papieru, jaśniejsza krawędź cięcia od strony światła, miękki cień rzucany na niższe kartki.
   Płótna są potem zwykłymi, nieruchomymi obrazkami – ruch to już tylko transform/opacity. Światło pada zawsze z lewej góry. */
var TE=(function(){
  var PI=Math.PI,abs=Math.abs,sin=Math.sin,cos=Math.cos,min=Math.min,max=Math.max,sqrt=Math.sqrt;
  var DPR=min(3,max(1,window.devicePixelRatio||1));
  function rng(s){var a=s>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  /* --- kolory --- */
  function hex(h){h=h.replace('#','');if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
  function rgb(c,a){return a==null?'rgb('+c.map(Math.round).join(',')+')':'rgba('+c.map(Math.round).join(',')+','+a+')'}
  function mix(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
  function lum(c){return (c[0]*.299+c[1]*.587+c[2]*.114)/255}
  /* --- kształty: punkty -> gładka krzywa (Catmull–Rom z poprawką na nierówne odstępy); [x,y,1] = ostry róg --- */
  var REC={on:0};function f1(n){return Math.round(n*10)/10}
  function Sh(){this.p=new Path2D();this.b=[1e9,1e9,-1e9,-1e9]}
  Sh.prototype.x=function(x,y,r){var b=this.b;r=r||0;if(x-r<b[0])b[0]=x-r;if(y-r<b[1])b[1]=y-r;if(x+r>b[2])b[2]=x+r;if(y+r>b[3])b[3]=y+r;return this};
  Sh.prototype.add=function(s){this.p.addPath(s.p);this.zl=1;this.x(s.b[0],s.b[1]).x(s.b[2],s.b[3]);return this};
  function tang(P,i,n,cl){var p=P[i],a=cl?P[(i+n-1)%n]:P[max(0,i-1)],b=cl?P[(i+1)%n]:P[min(n-1,i+1)],d1=Math.hypot(p[0]-a[0],p[1]-a[1])||1e-6,d2=Math.hypot(b[0]-p[0],b[1]-p[1])||1e-6;
    if(!cl&&i===0)return [(b[0]-p[0])/d2,(b[1]-p[1])/d2];if(!cl&&i===n-1)return [(p[0]-a[0])/d1,(p[1]-a[1])/d1];
    return [((p[0]-a[0])/d1*d2+(b[0]-p[0])/d2*d1)/(d1+d2),((p[1]-a[1])/d1*d2+(b[1]-p[1])/d2*d1)/(d1+d2)]}
  function trace(sh,P,cl,cont){var n=P.length,i,T=[],p=sh.p,ar=0;if(cl){for(i=0;i<n;i++){var A=P[i],B=P[(i+1)%n];ar+=A[0]*B[1]-B[0]*A[1]}if(ar<0)P=P.slice().reverse()}for(i=0;i<n;i++){T.push(P[i][2]?null:tang(P,i,n,cl));sh.x(P[i][0],P[i][1])}
    if(cont)p.lineTo(P[0][0],P[0][1]);else p.moveTo(P[0][0],P[0][1]);if(REC.on)sh.d='M'+f1(P[0][0])+' '+f1(P[0][1]);
    for(i=0;i<(cl?n:n-1);i++){var a=P[i],b=P[(i+1)%n],d=Math.hypot(b[0]-a[0],b[1]-a[1])/3,u=[(b[0]-a[0])/3,(b[1]-a[1])/3],t1=T[i],t2=T[(i+1)%n];
      var c1=a[0]+(t1?t1[0]*d:u[0]),c2=a[1]+(t1?t1[1]*d:u[1]),c3=b[0]-(t2?t2[0]*d:u[0]),c4=b[1]-(t2?t2[1]*d:u[1]);sh.x(c1,c2).x(c3,c4);p.bezierCurveTo(c1,c2,c3,c4,b[0],b[1]);if(REC.on)sh.d+='C'+[c1,c2,c3,c4,b[0],b[1]].map(f1).join(' ')}
    if(cl){p.closePath();if(REC.on)sh.d+='Z'}return sh}
  function pts(a){if(typeof a[0]!=='number')return a;var o=[],i;for(i=0;i+1<a.length;i+=2)o.push([a[i],a[i+1]]);return o}
  /* zamknięty kształt z punktów */
  function sp(a){return trace(new Sh(),pts(a),true)}
  /* próbkowanie krzywej: [x,y,nx,ny,t] co równy krok długości */
  function smp(a,n,cl){var P=pts(a),m=P.length,T=[],i,j,D=[],L=0,px,py;for(i=0;i<m;i++)T.push(P[i][2]?null:tang(P,i,m,cl));
    for(i=0;i<(cl?m:m-1);i++){var A=P[i],B=P[(i+1)%m],d=Math.hypot(B[0]-A[0],B[1]-A[1])/3,t1=T[i]||[(B[0]-A[0])/3/d,(B[1]-A[1])/3/d],t2=T[(i+1)%m]||[(B[0]-A[0])/3/d,(B[1]-A[1])/3/d];
      for(j=0;j<=24;j++){if(i&&!j)continue;var t=j/24,q=1-t,x=q*q*q*A[0]+3*q*q*t*(A[0]+t1[0]*d)+3*q*t*t*(B[0]-t2[0]*d)+t*t*t*B[0],y=q*q*q*A[1]+3*q*q*t*(A[1]+t1[1]*d)+3*q*t*t*(B[1]-t2[1]*d)+t*t*t*B[1];
        if(D.length)L+=Math.hypot(x-px,y-py);D.push([x,y,L]);px=x;py=y}}
    var o=[],k=0;for(i=0;i<=n;i++){var s=L*i/n;while(k<D.length-2&&D[k+1][2]<s)k++;var u=D[k],v=D[k+1],f=(s-u[2])/((v[2]-u[2])||1);o.push([u[0]+(v[0]-u[0])*f,u[1]+(v[1]-u[1])*f])}
    for(i=0;i<=n;i++){var a1=o[max(0,i-1)],b1=o[min(n,i+1)];if(cl&&(i===0||i===n)){a1=o[n-1];b1=o[1]}var dx=b1[0]-a1[0],dy=b1[1]-a1[1],l=Math.hypot(dx,dy)||1;o[i]=[o[i][0],o[i][1],-dy/l,dx/l,i/n]}
    o.L=L;return o}
  /* rurka o zmiennej grubości: w = liczba albo funkcja(t) (pełna grubość); końce zaokrąglone (cap: 0 = ścięte, 1 = oba, 2 = tylko początek, 3 = tylko koniec) */
  function tube(a,w,cap,n){var S=smp(a,n||44),W=typeof w==='function'?w:function(){return w},L=[],R=[],i,q,h,m=S.length-1,j;cap=cap==null?1:cap;
    for(i=0;i<=m;i++){q=S[i];h=W(q[4])/2;L.push([q[0]+q[2]*h,q[1]+q[3]*h]);R.push([q[0]-q[2]*h,q[1]-q[3]*h])}
    function arc(q,h,s){var o=[],a0=Math.atan2(q[3]*s,q[2]*s);for(j=1;j<6;j++)o.push([q[0]+cos(a0-PI*j/6)*h,q[1]+sin(a0-PI*j/6)*h]);return o}
    var e=(cap===1||cap===3)?arc(S[m],W(1)/2,1):[],b=(cap===1||cap===2)?arc(S[0],W(0)/2,-1):[];
    if(!e.length){L[m][2]=1;R[m][2]=1}if(!b.length){L[0][2]=1;R[0][2]=1}
    return trace(new Sh(),L.concat(e,R.reverse(),b),true)}
  /* nacięcie nożyczkami: soczewka wzdłuż krzywej, w = największa szerokość, k = położenie najszerszego miejsca */
  function cut(a,w,k){k=k||.5;return tube(a,function(t){var u=t<k?t/k*.5:.5+(t-k)/(1-k)*.5;return max(.15,w*Math.pow(sin(PI*u),.72))},0,16)}
  function ell(x,y,rx,ry,r){var s=new Sh();s.p.ellipse(x,y,rx,ry==null?rx:ry,(r||0)*PI/180,0,2*PI);s.p.closePath();return s.x(x,y,max(rx,ry||rx))}
  function all(){var s=new Sh(),i,j,a;for(i=0;i<arguments.length;i++){a=arguments[i];if(a instanceof Array)for(j=0;j<a.length;j++)s.add(a[j]);else if(a)s.add(a)}return s}
  /* krzywa pośrednia między dwiema (u: 0 = pierwsza, 1 = druga), fala = [amplituda, liczba fal, faza] */
  function mid(A,B,u,t0,t1,wv){var n=22,a=smp(A,80),b=smp(B,80),o=[],i;for(i=0;i<=n;i++){var t=(t0||0)+((t1==null?1:t1)-(t0||0))*i/n,k=min(80,t*80),k0=Math.floor(k),f=k-k0,k1=min(80,k0+1),
      ax=a[k0][0]+(a[k1][0]-a[k0][0])*f,ay=a[k0][1]+(a[k1][1]-a[k0][1])*f,bx=b[k0][0]+(b[k1][0]-b[k0][0])*f,by=b[k0][1]+(b[k1][1]-b[k0][1])*f,g=wv?wv[0]*sin(PI*i/n)*sin(2*PI*wv[1]*i/n+(wv[2]||0)):0,dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy)||1;
      o.push([ax+dx*u+dx/l*g,ay+dy*u+dy/l*g])}return o}
  /* ta sama krzywa odsunięta w bok o d (liczba albo funkcja t) */
  function off(A,d,n){var D=typeof d==='function'?d:function(){return d};return smp(A,n||30).map(function(q){var e=D(q[4]);return [q[0]+q[2]*e,q[1]+q[3]*e]})}

  /* ten sam obrys zmniejszony ku punktowi (cx,cy), przesunięty i lekko „drżący” – kolejna warstwica */
  function zw(P,s,cx,cy,dx,dy,wb,sd){P=pts(P);var R=rng(sd||3),n=P.length,f1=R()*6,f2=R()*6;return P.map(function(q,i){var w=wb?1+wb*(sin(i/n*2*PI*2+f1)*.6+sin(i/n*2*PI*3+f2)*.4):1;return [cx+(q[0]-cx)*s*w+(dx||0),cy+(q[1]-cy)*s*w+(dy||0),q[2]]})}
  /* zrazikowy brzeg: obrys pofalowany nierównymi garbkami o wysokości ok. a, n garbków */
  function lob(P,n,a,sd){var N=n*8,S=smp(P,N,true),R=rng(sd||8),K=[],C=[0],i,ar=0,u=0;for(i=0;i<N;i++)ar+=S[i][0]*S[i+1][1]-S[i+1][0]*S[i][1];ar=ar>0?1:-1;
    for(i=0;i<n;i++){K.push(.6+R()*.8);u+=.6+R()*.8;C.push(u)}for(i=0;i<=n;i++)C[i]*=N/u;S.pop();u=0;
    return S.map(function(q,i){while(i>C[u+1])u++;var v=(i-C[u])/(C[u+1]-C[u]),e=(Math.pow(abs(sin(PI*v)),.6)-.6)*a*K[u]*ar;return [q[0]-q[2]*e,q[1]-q[3]*e]})}
  /* odległość od (cx,cy) do obrysu w kierunku a (radiany) */
  function ray(P,cx,cy,a){var S=P.sm||(P.sm=smp(P,160,true)),best=0,i,ca=cos(a),sa=sin(a);for(i=0;i<160;i++){var p=S[i],q=S[i+1],x1=p[0]-cx,y1=p[1]-cy,x2=q[0]-cx,y2=q[1]-cy,c1=x1*sa-y1*ca,c2=x2*sa-y2*ca;if(c1*c2<=0&&c1!==c2){var t=c1/(c1-c2),d=(x1+(x2-x1)*t)*ca+(y1+(y2-y1)*t)*sa;if(d>best)best=d}}return best}

  /* --- faktura papieru: wytłoczony szum oświetlony z lewej góry + włókna; kafelek w pikselach urządzenia --- */
  var TX={};
  function texture(k){var key=Math.round(k*4)/4;if(TX[key])return TX[key];var N=Math.round(180*key/2)*2,c=document.createElement('canvas');c.width=c.height=N;var x=c.getContext('2d'),R=rng(77),H=new Float32Array(N*N),i,j,o,im=x.createImageData(N,N),D=im.data;
    function layer(cell,amp){var g=max(2,Math.round(N/cell)),V=new Float32Array(g*g),a,b;for(a=0;a<g*g;a++)V[a]=R()-.5;
      for(j=0;j<N;j++){var fy=j/N*g,y0=fy|0,v=fy-y0,y1=(y0+1)%g;v=v*v*(3-2*v);for(i=0;i<N;i++){var fx=i/N*g,x0=fx|0,u=fx-x0,x1=(x0+1)%g;u=u*u*(3-2*u);
        a=V[y0*g+x0]*(1-u)+V[y0*g+x1]*u;b=V[y1*g+x0]*(1-u)+V[y1*g+x1]*u;H[j*N+i]+=amp*(a*(1-v)+b*v)}}}
    layer(.9*key,.62);layer(1.9*key,.72);layer(5*key,.7);layer(23*key,2.2);
    for(j=0;j<N;j++)for(i=0;i<N;i++){var h=H[j*N+i],e=(H[j*N+(i+1)%N]-h)+(H[((j+1)%N)*N+i]-h)*1.25;o=(j*N+i)*4;e=max(-1,min(1,e*.95));D[o]=D[o+1]=D[o+2]=e<0?255:0;D[o+3]=abs(e)*(e<0?40:46)}
    x.putImageData(im,0,0);x.lineCap='round';for(i=0;i<30;i++){var X=R()*N,Y=R()*N,a=R()*6.3,l=(5+R()*13)*key;x.beginPath();x.strokeStyle=R()<.55?'rgba(255,255,255,'+(.03+R()*.06)+')':'rgba(0,0,0,'+(.02+R()*.03)+')';x.lineWidth=(.35+R()*.4)*key;x.moveTo(X,Y);x.quadraticCurveTo(X+cos(a)*l*.5+(R()-.5)*l*.5,Y+sin(a)*l*.5+(R()-.5)*l*.5,X+cos(a)*l,Y+sin(a)*l);x.stroke()}
    return TX[key]=c}

  /* --- płótna pomocnicze (jedno wspólne na obrazek) --- */
  function cv(w,h){var c=document.createElement('canvas');c.width=max(1,Math.ceil(w));c.height=max(1,Math.ceil(h));return c}
  /* płótna robocze w kilku rozmiarach: przeglądarka przy każdym przerysowaniu kopiuje całe płótno, więc mała kartka ma mieć małe */
  var S1,S2,S3,X1,X2,X3,SK={},SL=[],SB=[48,96,160,256,384,560,800,1100,1500,2100,3000,4200];
  function kub(n){for(var i=0;i<SB.length;i++)if(n<=SB[i])return SB[i];return n}
  /* zwalniane jest zawsze to najdawniej używane (właśnie używane płótno nie może zniknąć w trakcie rysowania kartki) */
  function scr(t,w,h){var a=kub(w),b=kub(h),k=t+a+'x'+b,q=SK[k],i;if(q){i=SL.indexOf(k);if(i<SL.length-1){SL.splice(i,1);SL.push(k)}return q}var c=cv(a,b);q=SK[k]={c:c,x:c.getContext('2d')};SL.push(k);if(SL.length>30){var o=SL.shift();SK[o].c.width=SK[o].c.height=1;delete SK[o]}return q}
  function scratch(w,h){var q=scr('a',w+2,h+2);S1=q.c;X1=q.x}
  function scratch2(w,h){var q=scr('b',w+2,h+2);S2=q.c;X2=q.x}
  function scratch3(w,h){var q=scr('c',w+2,h+2);S3=q.c;X3=q.x}
  /* rozmyta sylwetka obrazka src (w×h) w kolorze col, wrysowana na y w skali z: zmniejszenie i powiększenie zamiast shadowBlur (w Safari kilka razy szybciej).
     bl – promień jak w shadowBlur (px obrazka), (dx,dy) – położenie na y w jego pikselach, pd – zapas wokół */
  function rozmyj(src,w,h,bl,col,y,dx,dy,z){var f=max(1,min(18,bl*.40)),m=2,pw=Math.ceil(w/f)+m*2,ph=Math.ceil(h/f)+m*2,q=scr('d',pw+2,ph+2),c=q.x;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,pw+2,ph+2);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
    if(f>2.4){c.globalAlpha=.25;[[-.42,-.42],[.42,-.42],[-.42,.42],[.42,.42]].forEach(function(o){c.globalCompositeOperation='lighter';c.drawImage(src,0,0,w,h,m+o[0],m+o[1],w/f,h/f)});c.globalAlpha=1}else c.drawImage(src,0,0,w,h,m,m,w/f,h/f);
    c.globalCompositeOperation='source-in';c.fillStyle=col;c.fillRect(0,0,pw+2,ph+2);c.globalCompositeOperation='source-over';y.drawImage(q.c,0,0,pw,ph,dx-m*f*z,dy-m*f*z,pw*f*z,ph*f*z)}

  /* Kartka robocza: k = pikseli na jednostkę, (ox,oy) = przesunięcie w jednostkach, w×h w pikselach */
  function Sheet(w,h,k,ox,oy,pal,seed){this.c=cv(w,h);this.x=this.c.getContext('2d');this.w=this.c.width;this.h=this.c.height;this.k=k;this.ox=ox;this.oy=oy;this.pal=pal;this.px=pal.px||DPR;this.r=rng(seed||5);this.tex=texture(this.px);this.m=[1,0,0,1,0,0];this.clp=[];this.od=0;this.dl=0;this.stop=0}
  Sheet.prototype={
    /* kolor: '1'…'6' = w1…w5 i krem, '7' = pas, '8' = papier strony, [r,g,b] wprost, 'a>b:t' = mieszanka */
    col:function(c){if(typeof c!=='string')return c;var m=/^(.+)>(.+):([\d.]+)$/.exec(c);if(m)return mix(this.col(m[1]),this.col(m[2]),+m[3]);return this.pal[c]||hex(c)},
    /* wklejenie grupy w innym miejscu i skali: g.at(x,y,s,obrót,fn) */
    at:function(x,y,s,r,f,fx){var o=this.m,a=(r||0)*PI/180,c=cos(a)*s,d=sin(a)*s,q=fx?-1:1,n=[c*q,d*q,-d,c,x,y];this.m=[o[0]*n[0]+o[2]*n[1],o[1]*n[0]+o[3]*n[1],o[0]*n[2]+o[2]*n[3],o[1]*n[2]+o[3]*n[3],o[0]*x+o[2]*y+o[4],o[1]*x+o[3]*y+o[5]];var hk=this.hk||1;this.hk=hk*Math.pow(s,.6);f(this);this.hk=hk;this.m=o;return this},
    M:function(x){var k=this.k,m=this.m;x.setTransform(m[0]*k,m[1]*k,m[2]*k,m[3]*k,(m[4]+this.ox)*k,(m[5]+this.oy)*k)},
    box:function(b,pad){var k=this.k,m=this.m,X=[],Y=[],i,j;for(i=0;i<4;i+=2)for(j=1;j<4;j+=2){X.push((m[0]*b[i]+m[2]*b[j]+m[4]+this.ox)*k);Y.push((m[1]*b[i]+m[3]*b[j]+m[5]+this.oy)*k)}
      var x0=max(0,Math.floor(min.apply(0,X)-pad)),y0=max(0,Math.floor(min.apply(0,Y)-pad)),x1=min(this.w,Math.ceil(max.apply(0,X)+pad)),y1=min(this.h,Math.ceil(max.apply(0,Y)+pad));return [x0,y0,x1-x0,y1-y0]},
    /* k(kształt, kolor, {h: wysokość 0–12, hole: kształt|[…] wycięte, inset: o ile zwęzić, dx,dy: przesunięcie, tone: siła cieniowania, fold: x załamania, tex, rim, a: przezroczystość, clip: kształt, g:[kolor2,x0,y0,x1,y1]}) */
    k_:1,
    p:function(sh,color,o){o=o||{};var nr=this.nr=(this.nr||0)+1,on=this.only;if(on&&(nr<on[0]||nr>=on[1]))return this;if(nr<this.od)return this;if(this.dl){if(this.stop||nr>this.od&&nr>1&&performance.now()>this.dl){this.stop=this.stop||nr;return this}}if(this.pln)this.x=this.pln[nr<this.ciecia[0]?0:nr<this.ciecia[1]?1:2];var C=this.col(color),px=this.px,k=this.k,sc=sqrt(abs(this.m[0]*this.m[3]-this.m[1]*this.m[2])),H=(o.h==null?3:o.h)*px*(this.hk||1),B=this.box(sh.b,3*px+(o.pad||0)),w=B[2],h=B[3],i,ho,g;if(w<1||h<1)return this;
      scratch(w,h);var x=X1,T=this,L=lum(C);
      x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,w+2,h+2);
      function M(){T.M(x);var t=x.getTransform();x.setTransform(t.a,t.b,t.c,t.d,t.e-B[0]+(o.dx||0)*k*sc,t.f-B[1]+(o.dy||0)*k*sc)}
      M();x.fillStyle=rgb(C);x.fill(sh.p,o.rule||'nonzero');
      if(o.inset){x.globalCompositeOperation='destination-out';x.lineWidth=o.inset*2;x.lineJoin='round';x.stroke(sh.p)}
      ho=o.hole?(o.hole instanceof Array?o.hole:[o.hole]):[];if(ho.length){x.globalCompositeOperation='destination-out';for(i=0;i<ho.length;i++)if(ho[i])x.fill(ho[i].p)}
      if(o.clip){x.globalCompositeOperation='destination-in';x.fill(o.clip.p)}
      x.globalCompositeOperation='source-atop';
      if(o.g){g=x.createLinearGradient(o.g[1],o.g[2],o.g[3],o.g[4]);g.addColorStop(0,rgb(this.col(o.g[0]),1));g.addColorStop(1,rgb(this.col(o.g[0]),0));x.fillStyle=g;x.fillRect(sh.b[0]-99,sh.b[1]-99,sh.b[2]-sh.b[0]+198,sh.b[3]-sh.b[1]+198)}
      if(o.fold!=null){var fw=o.fw||70;g=x.createLinearGradient(o.fold-fw,0,o.fold,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,'+(.17)+')');x.fillStyle=g;x.fillRect(o.fold-fw,sh.b[1]-9,fw,sh.b[3]-sh.b[1]+18);
        g=x.createLinearGradient(o.fold,0,o.fold+fw,0);g.addColorStop(0,rgb(this.pal.sd,.24));g.addColorStop(1,rgb(this.pal.sd,.03));x.fillStyle=g;x.fillRect(o.fold,sh.b[1]-9,fw*4,sh.b[3]-sh.b[1]+18)}
      if(o.pen)o.pen(x,this);
      return this.fin(B,w,h,L,H,o,this.box(sh.b,0),sh,M,k*sc,ho)},
    /* wykończenie kartki leżącej w S1: światło, faktura, krawędzie cięcia, cienie; B = ramka na płótnie, b = ramka kształtu */
    fin:function(B,w,h,L,H,o,b,sh,M,u,ho){var x=X1,px=this.px,T=this,g,i,lq=this.lq;x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';
      var tn=o.tone==null?1:o.tone,bx=b[0]-B[0],by=b[1]-B[1];
      if(tn&&!(lq&&b[2]*b[3]<900)){g=x.createLinearGradient(bx,by,bx+b[2]*.55,by+b[3]);g.addColorStop(0,'rgba(255,255,255,'+(.13*tn*(L<.35?.75:1))+')');g.addColorStop(.42,'rgba(255,255,255,0)');g.addColorStop(.55,rgb(this.pal.sd,0));g.addColorStop(1,rgb(this.pal.sd,.17*tn));x.fillStyle=g;x.fillRect(0,0,w,h)}
      if(o.tex!==0&&!(lq&&b[2]*b[3]<2500)){x.globalAlpha=o.tex||(L>.8?.62:L<.3?.8:.85);x.fillStyle=this.pat||(this.pat=x.createPattern(this.tex,'repeat'));var tx=this.r()*200|0,ty=this.r()*200|0;x.translate(-tx,-ty);x.fillRect(tx,ty,w,h);x.setTransform(1,0,0,1,0,0);x.globalAlpha=1}
      /* krawędź cięcia: od światła jasny rdzeń kartonu, z drugiej strony cień własny */
      if(o.rim!==0){var y,rw=max(.55,(o.rw||.8))*px*(lq?.72:1);function rim(dx,dy,cc,al){scratch2(w,h);y=X2;y.setTransform(1,0,0,1,0,0);y.save();y.beginPath();y.rect(0,0,w,h);y.clip();y.clearRect(0,0,w,h);y.drawImage(S1,0,0,w,h,0,0,w,h);y.globalCompositeOperation='destination-out';y.drawImage(S1,0,0,w,h,dx,dy,w,h);y.globalCompositeOperation='source-in';y.fillStyle=cc;y.fillRect(0,0,w,h);y.restore();x.globalAlpha=al;x.drawImage(S2,0,0,w,h,0,0,w,h);x.globalAlpha=1}
        function obr(dx,dy,cc,al){M();var t=x.getTransform(),j;x.setTransform(t.a,t.b,t.c,t.d,t.e+dx,t.f+dy);x.strokeStyle=cc;x.globalAlpha=al;x.lineJoin='round';x.lineWidth=rw*1.15/u+(o.inset||0)*2;x.stroke(sh.p);x.lineWidth=rw*1.15/u;for(j=0;j<ho.length;j++)if(ho[j])x.stroke(ho[j].p);if(o.clip)x.stroke(o.clip.p);x.globalAlpha=1;x.setTransform(1,0,0,1,0,0)}
        var ob=sh&&!(sh.zl&&(H>0||o.scal)),kr=ob?obr:rim,m=ob?.5:1,dk=(o.rim||1)*(L<.3?.5:.3),lt=(o.rim||1)*(L<.3?.34:L>.8?.95:.62);if(!lq)kr(-rw*.7*m,-rw*.95*m,rgb(this.pal.sd),dk);kr(rw*.75*m,rw*m,'#fff',lt)}
      x.globalCompositeOperation='source-over';
      var c=this.x;c.setTransform(1,0,0,1,0,0);c.globalAlpha=o.a==null?1:o.a;
      var cl=this.clp,mm=this.m;if(cl.length){c.save();for(i=0;i<cl.length;i++){this.m=cl[i][1];this.M(c);c.clip(cl[i][0].p)}this.m=mm;c.setTransform(1,0,0,1,0,0)}
      /* cień: miękki + kontaktowy, liczone razem na płótnie o połowę mniejszym (rozmycie kosztuje czwartą część) */
      if(H>0&&o.sh!==0){var q=o.sh||1,z=.5,pd=Math.ceil(H*2.3+3*px),sw=Math.ceil((w+2*pd)*z),sh_=Math.ceil((h+2*pd)*z);scratch3(sw,sh_);
        var y3=X3;y3.clearRect(0,0,sw+2,sh_+2);var cs=function(bl,ox,oy,al){rozmyj(S1,w,h,bl,rgb(T.pal.sd,al),y3,(pd+ox)*z,(pd+oy)*z,z)};
        if(lq)cs(H*1.5,H*.5,H*.95,.4*q);else if(H<2.2*px)cs(H*1.2+.8*px,H*.4+.1*px,H*.8+.3*px,.46*q);else{cs(H*1.75,H*.58,H*1.15,.32*q);cs(H*.42+.7*px,H*.14+.15*px,H*.3+.35*px,.42*q)}
        c.drawImage(S3,0,0,sw,sh_,B[0]-pd,B[1]-pd,sw/z,sh_/z)}
      c.drawImage(S1,0,0,w,h,B[0],B[1],w,h);
      if(cl.length)c.restore();c.globalAlpha=1;return this},
    /* kartka z sylwetki obrazka src (płótno) poszerzonej o r px – podkład pod wycinankę; extra(x) może coś dorysować do maski */
    halo:function(src,dx,dy,r,color,o,extra){o=o||{};var w=this.w,h=this.h,C=this.col(color),i,k,a;scratch(w,h);var x=X1;x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,w+2,h+2);r*=this.k;dx*=this.k;dy*=this.k;
      for(k=r;k>0;k-=max(2,r*.4))for(i=0;i<28;i++){a=i/28*2*PI;x.drawImage(src,dx+cos(a)*k,dy+sin(a)*k)}x.drawImage(src,dx,dy);if(extra)extra(x,this.k);
      x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.fillStyle=rgb(C);x.fillRect(0,0,w,h);return this.fin([0,0,w,h],w,h,lum(C),(o.h==null?5:o.h)*this.px,o,[0,0,w,h])},
    /* wszystko, co narysuje fn, tylko wewnątrz kształtu */
    in_:function(sh,f){var o=this.clp;this.clp=o.concat([[sh,this.m]]);f(this);this.clp=o;return this},
    /* rama okna: cień, który arkusz z otworem rzuca do środka, i jasna krawędź cięcia na jego brzegu */
    frame:function(ho,H,al){var px=this.px,w=this.w,h=this.h,c=this.x,T=this;scratch(w,h);H*=px;var x=X1;x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,w+2,h+2);x.fillStyle=rgb(this.col('7'));x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-out';this.M(x);x.fill(ho.p);x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';
      c.setTransform(1,0,0,1,0,0);function sd(bl,ox,oy,a){c.shadowColor=rgb(T.pal.sd,a*(al||1));c.shadowBlur=bl;c.shadowOffsetX=ox;c.shadowOffsetY=oy;c.drawImage(S1,0,0,w,h,0,0,w,h)}
      sd(H*2.4,H*.8,H*1.5,.42);sd(H*.8,H*.3,H*.55,.34);sd(1.6*px,.3*px,.6*px,.36);c.shadowColor='transparent';c.shadowBlur=c.shadowOffsetX=c.shadowOffsetY=0;c.globalCompositeOperation='destination-out';c.drawImage(S1,0,0,w,h,0,0,w,h);c.globalCompositeOperation='source-over';
      scratch2(w,h);var y=X2,rw=1*px;[[-rw*.8,-rw,rgb(T.pal.sd),.34],[rw*.9,rw*1.2,'#fff',.95]].forEach(function(r){y.setTransform(1,0,0,1,0,0);y.save();y.beginPath();y.rect(0,0,w,h);y.clip();y.clearRect(0,0,w,h);y.drawImage(S1,0,0,w,h,0,0,w,h);y.globalCompositeOperation='destination-out';y.drawImage(S1,0,0,w,h,r[0],r[1],w,h);y.globalCompositeOperation='source-in';y.fillStyle=r[2];y.fillRect(0,0,w,h);y.restore();c.globalAlpha=r[3];c.drawImage(S2,2*px,2*px,w-4*px,h-4*px,2*px,2*px,w-4*px,h-4*px);c.globalAlpha=1});return this},
    /* seria tych samych kartek: coraz mniejszych, jedna na drugiej (relief warstwicowy) */
    st:function(sh,L){for(var i=0;i<L.length;i++){var q=L[i],o=q[2]||{},n={},a;for(a in o)n[a]=o[a];n.inset=q[0];this.p(sh,q[1],n)}return this}
  };
  return {PI:PI,rng:rng,hex:hex,rgb:rgb,mix:mix,lum:lum,Sh:Sh,sp:sp,smp:smp,tube:tube,cut:cut,ell:ell,all:all,mid:mid,off:off,trace:trace,pts:pts,REC:REC,zw:zw,ray:ray,lob:lob,cv:cv,rozmyj:rozmyj,Sheet:Sheet,texture:texture,DPR:DPR};
})();
