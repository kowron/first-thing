/* ---------- WYCINANKA LUDOWA: narządy jako leluje z naklejanego papieru ----------
   WY.P – motywy {id:{b:[ramka],L:[[kolor 1–7, ścieżka, prawa połowa do odbicia na osi złożenia, znacznik],…]}}; 1–5 = barwy świata, 6 = biały papier, 7 = najciemniejszy, g = bursztyn;
          zapis ścieżek: M bezwzględne, c l h v względne, O x y r = kółko; liczby w 1/10 jednostki. Generator i źródła motywów: wystroj/B/gen.
   WY.S – kompozycje: L = warstwy od spodu {k: motyw, x,y: gdzie leży punkt zaczepienia px,py motywu, s: skala, r: obrót, m:-1 odbicie, a: wychył, T: okres, rc: przemalowanie, d: głębia}
   GWIOZDA (k:'sun') = postęp: jeden płatek to jedno pytanie albo podrozdział; opanowany jest ciemny i nacięty, „do powtórki” bursztynowy, nowy – gładki. */
var WY=(function(){
  var P=/*@@WYDANE@@*/{},S={};
  function f(n){return Math.round(n*10)}
  function mir(d){return d.replace(/([MOclhv])([^MOclhvz]*)/g,function(_,c,a){if(c==='v')return c+a;var n=a.match(/-?\d+/g),s='',i,v;for(i=0;i<n.length;i++){v=+n[i];if(c==='h'||(c==='O'?!i:i%2===0))v=-v;s+=(i&&v>=0?' ':'')+v}return c+s})}
  function exp(d){return d.replace(/O(-?\d+) ?(-?\d+) (\d+)/g,function(_,x,y,r){return 'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0-'+2*r+' 0z'})}
  function full(p){return p.D||(p.D=p.L.map(function(l){return exp(l[1]+(l[2]?l[2]+mir(l[2]):''))}))}
  /* jedna warstwa papieru: cień, jaśniejsza krawędź cięcia, papier (gradient z zagięciem na osi złożenia) */
  function layer(c,d,o,first,mk){var sh=o.sh==null?1:o.sh;
    return '<g class="y y'+c+(mk?' m-'+mk:'')+'">'+(o.flat?'':'<path class="ys" d="'+d+'" transform="translate(0 '+Math.round((first?20:13)*sh)+')"/>'+(o.lite?'':'<path class="ye" d="'+d+'" transform="translate(0 '+(-6*sh).toFixed(1)+')"/>'))
      +'<path class="yp" d="'+d+'" style="fill:url(#yg-'+(o.t||'m')+c+(o.half?(o.half>0?'r':'l'):'')+')"/></g>'}
  function inner(p,o){var D=full(p),h='',n=0;p.L.forEach(function(l,i){if(o.skip&&o.skip.indexOf(i)>=0)return;h+=layer(o.rc&&o.rc[l[0]]||l[0],D[i],o,!n++,l[3])});return h}
  function vb(p,m){var b=p.b;return [b[0]-m,b[1]-m,b[2]-b[0]+2*m,b[3]-b[1]+2*m]}
  /* płatki i krople w układzie biegunowym: Q=[[promień, w bok],…] – pierwsza para = M, dalej trójki do C */
  function pol(Q,a){var c=Math.cos(a),s=Math.sin(a),d='',i;for(i=0;i<Q.length;i++){var x=Q[i][0]*c-Q[i][1]*s,y=Q[i][0]*s+Q[i][1]*c;d+=(i===0?'M':(i%3===1?'C':' '))+f(x)+' '+f(y)}return d+'z'}
  function petal(r1,r2,w,b){var L=r2-r1,h=w/2;b=b==null?h*.55:b;return [[r1,-b],[r1+L*.42,-h*1.12],[r2-h*.12,-h*1.02],[r2,0],[r2-h*.12,h*1.02],[r1+L*.42,h*1.12],[r1,b]]}
  function dropP(r1,r2,w){var L=r2-r1,h=w/2;return [[r1,0],[r1+L*.46,-h*.62],[r2-h*.1,-h*1.34],[r2,0],[r2-h*.1,h*1.34],[r1+L*.46,h*.62],[r1,0]]}
  function ringO(n,r,q,a0){var d='',i,a;for(i=0;i<n;i++){a=a0+i*2*Math.PI/n;d+='O'+f(r*Math.cos(a))+' '+f(r*Math.sin(a))+' '+f(q)}return d}
  function sun(o){var g=o.n&&o.n<20?Math.max(2,Math.round(27/o.n)):1,n=(o.n||24)*g,R=o.R||150,st=o.st||[],r1=R*(o.r1||.80),w=Math.min(2*Math.PI*R*.93/n,R*.42),K='',KH='',M='',MH='',N='',i,a,A0=-Math.PI/2+Math.PI/n,c=o.c||5,oo={t:o.t,sh:o.sh,lite:o.lite};
    for(i=0;i<n;i++){a=A0+i*2*Math.PI/n;var s=st[Math.floor(i/g)]||'n',p=pol(petal(r1,R+(s==='k'?R*.035:0),w*.96),a);
      if(s==='k'){K+=p;KH+=pol(dropP(r1+(R-r1)*.30,R-(R-r1)*.10,w*.36),a)}else if(s==='m'){M+=p;MH+=pol(dropP(r1+(R-r1)*.42,R-(R-r1)*.16,w*.26),a)}else N+=p}
    var ed='O0 0 '+f(R*.885)+ringO(n,R*.80,Math.max(.9,Math.min(w*.13,R*.020)),A0+Math.PI/n);
    return (N?layer(c,exp(N),oo,1,'sn'):'')+(M?layer('g',exp(M+MH),oo,1,'sm'):'')+(K?layer(2,exp(K+KH),oo,1,'sk'):'')+layer(c,exp(ed),oo,0,'sd')}
  /* zawartość wiaderka: jasny papier z falbanką, widoczny przez wycięcia; poziom v = część opanowanych pytań */
  function fill(v){var y=131-Math.max(0,Math.min(1,v))*80,d='M-592 '+f(y),i;for(i=0;i<16;i++)d+='q37 '+(i%2?26:-26)+' 74 0';d+='V1330H-592z';
    return '<path class="yp" d="M-690 500H690L600 1330H-600z" style="fill:var(--p4)"/>'+(v>0?'<path class="yp yf" d="'+d+'" style="fill:var(--p5)"/>':'')}
  function box(q){if(q.k==='sun'){var m=q.R*10.5+40;return [-m,-m,2*m,2*m]}if(q.k==='fill')return [-720,470,1440,880];return vb(P[q.k],30)}
  /* kolejność rozkładania: wiaderko albo książka, liście, potem narządy od dołu do góry (ms) */
  var J={sun:40,wiadro:0,wiadro_t:0,fill:0,ksiazka:0,paproc:150,lisc:210,grube:330,petle:400,zoladek:490,watroba:570,przelyk_d:640,nerka_l:340,macica:440,pisanka_j:600,zolc:300,nerka:260};
  /* rysuje kompozycję: k = px na jednostkę, x0,y0 = gdzie na ekranie wypada punkt (0,0) */
  function scene(L,o){var k=o.k,h='',n=L.length;
    L.forEach(function(q,i){var S_=q.k==='sun',v=box(q),s=q.s||1,u=s*k/10,mm=q.m===-1,px=(q.px||0)*10,py=(q.py||0)*10,
        X=o.x0+q.x*k,Y=o.y0+q.y*k,Lf=mm?X-(v[0]+v[2]-px)*u:X+(v[0]-px)*u,T=Y+(v[1]-py)*u,ox=(mm?(v[0]+v[2]-px):(px-v[0]))/v[2]*100,oy=(py-v[1])/v[3]*100,
        opt={t:o.t,rc:q.rc,sh:Math.min(1.5,.62/(s*Math.sqrt(k)+.12)),half:q.h,skip:q.skip,lite:o.lite},
        body=S_?sun({n:o.sun?o.sun.n:24,st:o.sun&&o.sun.st,R:q.R,t:o.t,sh:opt.sh*1.2}):q.k==='fill'?fill(o.fill||0):inner(P[q.k],opt);
      h+='<svg class="wyq w-'+q.k+(q.c?' '+q.c:'')+'" viewBox="'+v.map(Math.round).join(' ')+'" aria-hidden="true" style="left:'+Lf.toFixed(1)+'px;top:'+T.toFixed(1)+'px;width:'+(v[2]*u).toFixed(1)+'px;height:'+(v[3]*u).toFixed(1)+'px;transform-origin:'+ox.toFixed(2)+'% '+oy.toFixed(2)+'%;--r:'+(q.r||0)+'deg;--a:'+(q.a||0)+'deg;--t:'+(q.T||10)+'s;--i:'+i+';--j:'+(J[q.k]||0)+'ms;--d:'+(q.d==null?.5:q.d)+'">'
        +(mm?'<g transform="translate('+(2*v[0]+v[2])+' 0) scale(-1 1)">'+body+'</g>':body)+'</svg>'});
    return h}
  /* czy któryś kształt (w całym zakresie kołysania) wchodzi na prostokąt tekstu; R = [[x0,y0,x1,y1],…] */
  var cx=null;
  function clash(L,o,R){var D=Math.PI/180,k=o.k;cx=cx||document.createElement('canvas').getContext('2d');
    return L.some(function(q){if(q.free)return false;var p=P[q.k],S_=q.k==='sun',s=(q.s||1)*k/10,px=(q.px||0)*10,py=(q.py||0)*10,X=o.x0+q.x*k,Y=o.y0+q.y*k;if(!p&&!S_)return false;
      if(p&&!p.O&&window.Path2D)p.O=new Path2D(full(p)[0]);var b=S_?null:p.b,far=S_?q.R*k*1.05:Math.max(Math.hypot(b[0]-px,b[1]-py),Math.hypot(b[2]-px,b[1]-py),Math.hypot(b[0]-px,b[3]-py),Math.hypot(b[2]-px,b[3]-py))*s,
        A=q.a?[q.r||0,(q.r||0)+q.a,(q.r||0)-q.a]:[q.r||0];
      return R.some(function(r){if(r[2]<X-far||r[0]>X+far||r[3]<Y-far||r[1]>Y+far)return false;
        var nx=Math.max(1,Math.ceil((r[2]-r[0])/6)),ny=Math.max(1,Math.ceil((r[3]-r[1])/6)),i,j,g,x,y,dx,dy,c,sn,lx,ly;
        for(i=0;i<=nx;i++)for(j=0;j<=ny;j++){x=r[0]+(r[2]-r[0])*i/nx-X;y=r[1]+(r[3]-r[1])*j/ny-Y;if(S_){if(x*x+y*y<far*far)return true;continue}
          for(g=0;g<A.length;g++){c=Math.cos(A[g]*D);sn=Math.sin(A[g]*D);dx=x*c+y*sn;dy=y*c-x*sn;lx=(q.m===-1?-dx:dx)/s+px;ly=dy/s+py;if(lx<b[0]||lx>b[2]||ly<b[1]||ly>b[3])continue;if(p.O&&cx.isPointInPath(p.O,lx,ly))return true}}
        return false})})}
  /* pojedyncza wycinanka jako <svg> (miniatury, nagroda) */
  function svg(id,o){var p=P[id],v=o.v||vb(p,o.pad==null?30:o.pad);return '<svg'+(o.cls?' class="'+o.cls+'"':'')+' viewBox="'+v.join(' ')+'" aria-hidden="true"'+(o.st?' style="'+o.st+'"':'')+'>'+inner(p,o)+'</svg>'}
  function sunSvg(o){var m=o.R*1.05+3;return '<svg'+(o.cls?' class="'+o.cls+'"':'')+' viewBox="'+[-f(m),-f(m),2*f(m),2*f(m)].join(' ')+'" aria-hidden="true">'+sun(o)+'</svg>'}
  /* wspólne gradienty: papier złożony na pół – przy zagięciu lewa strona łapie światło, prawa wpada w cień (dokładane, gdy paleta pierwszy raz potrzebna) */
  function need(t){if(!document.getElementById('wydefs-'+t))document.body.insertAdjacentHTML('afterbegin',defs([t]))}
  function defs(PALS){var h='<svg id="wydefs-'+PALS[0]+'" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>';
    PALS.forEach(function(t){[1,2,3,4,5,6,7,'g'].forEach(function(c){var v='var(--p'+c+')',id='yg-'+t+c,m=function(p,q){return 'color-mix(in srgb,'+v+' '+p+'%,'+q+')'};
      h+='<g class="pal-'+t+'"><linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="-900" y1="0" x2="900" y2="0">'
       +'<stop offset="0" style="stop-color:'+v+'"/><stop offset=".40" style="stop-color:'+v+'"/><stop offset=".496" style="stop-color:'+m(90,'#fff')+'"/><stop offset=".5" style="stop-color:'+m(82,'#000')+'"/><stop offset=".512" style="stop-color:'+m(90,'#000')+'"/><stop offset=".62" style="stop-color:'+m(95,'#000')+'"/><stop offset="1" style="stop-color:'+m(95,'#000')+'"/></linearGradient>'
       +'<linearGradient id="'+id+'l"><stop offset="0" style="stop-color:'+v+'"/></linearGradient><linearGradient id="'+id+'r"><stop offset="0" style="stop-color:'+m(94,'#000')+'"/></linearGradient></g>'})});
    return h+'</defs></svg>'}
  return {P:P,S:S,svg:svg,inner:inner,layer:layer,exp:exp,pol:pol,petal:petal,dropP:dropP,defs:defs,need:need,sun:sun,sunSvg:sunSvg,scene:scene,clash:clash,box:box};
})();
