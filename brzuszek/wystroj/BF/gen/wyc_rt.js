/* ---------- WYCINANKI: rysowanie naklejanek z danych (WYD2: {id:{b:[ramka],L:[[kolor, ścieżka, prawa połowa do odbicia, znacznik], …], use}}) ---------- */
var WY=(function(){
  var P={},UID=0;
  /* odbicie ścieżki względem osi złożenia (x → −x); w ścieżkach są tylko: M (bezwzględne), O cx cy r (kółko), c l h v (względne), z */
  function mir(d){return d.replace(/([MOclhv])([^MOclhvz]*)/g,function(_,c,a){if(c==='v')return c+a;var n=a.match(/-?\d+/g),s='',i,v;for(i=0;i<n.length;i++){v=+n[i];if(c==='h'||(c==='O'?!i:i%2===0))v=-v;s+=(i&&v>=0?' ':'')+v}return c+s})}
  function exp(d){return d.replace(/O(-?\d+) ?(-?\d+) (\d+)/g,function(_,x,y,r){return 'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0-'+2*r+' 0z'})}
  function full(p){return p.L.map(function(l){return l.d||(l.d=exp(l[1]+(l[2]?l[2]+mir(l[2]):'')))})}
  /* jedna warstwa papieru: cień, jaśniejsza krawędź, papier (gradient z zagięciem na osi) */
  function layer(c,d,o,first,mk){var t=o.t||'m',sh=o.sh==null?1:o.sh;
    return '<g class="y y'+c+(mk?' m-'+mk:'')+'">'+(o.flat?'':'<path class="ys" d="'+d+'" transform="translate(0 '+Math.round((first?20:13)*sh)+')"/><path class="ye" d="'+d+'" transform="translate(0 '+(-6*sh)+')"/>')
      +'<path class="yp" d="'+d+'" style="fill:url(#yg-'+t+c+(o.half?(o.half>0?'r':'l'):'')+')"/></g>'}
  function inner(p,o){var D=full(p),h='',n=0;p.L.forEach(function(l,i){if(o.only&&!o.only(l,i))return;h+=layer(o.rc&&o.rc[l[0]]||l[0],D[i],o,!n++,l[3])});return h}
  function vb(p,m){var b=p.b;return [b[0]-m,b[1]-m,b[2]-b[0]+2*m,b[3]-b[1]+2*m]}
  function svg(p,o){o=o||{};if(typeof p==='string')p=P[p];if(!p)return '';var v=vb(p,o.pad==null?30:o.pad);
    return '<svg class="wy'+(o.cls?' '+o.cls:'')+'" viewBox="'+v.join(' ')+'" aria-hidden="true"'+(o.style?' style="'+o.style+'"':'')+(o.w?' width="'+o.w+'" height="'+(o.w*v[3]/v[2]).toFixed(1)+'"':'')+'>'+inner(p,o)+'</svg>'}
  function f(n){return Math.round(n*10)}
  /* ścieżka w układzie biegunowym: Q = [[u,v],…] (u – promień, v – w bok), pierwsza para = M, dalej trójki do C; obrót o a */
  function pol(Q,a){var c=Math.cos(a),s=Math.sin(a),d='',i;for(i=0;i<Q.length;i++){var x=Q[i][0]*c-Q[i][1]*s,y=Q[i][0]*s+Q[i][1]*c;d+=(i===0?'M':(i%3===1?'C':' '))+f(x)+' '+f(y)}return d+'z'}
  function petal(r1,r2,w,b){var L=r2-r1,h=w/2;b=b==null?h*.55:b;return [[r1,-b],[r1+L*.42,-h*1.12],[r2-h*.12,-h*1.02],[r2,0],[r2-h*.12,h*1.02],[r1+L*.42,h*1.12],[r1,b]]}
  function dropP(r1,r2,w){var L=r2-r1,h=w/2;return [[r1,0],[r1+L*.46,-h*.62],[r2-h*.1,-h*1.34],[r2,0],[r2-h*.1,h*1.34],[r1+L*.46,h*.62],[r1,0]]}
  function ringO(n,r,q,a0){var d='',i,a;for(i=0;i<n;i++){a=a0+i*2*Math.PI/n;d+='O'+f(r*Math.cos(a))+' '+f(r*Math.sin(a))+' '+f(q)}return d}
  /* GWIOZDA postępu: każdy płatek = jedno pytanie / podrozdział; st = tablica stanów 'k' umiem, 'm' do powtórki, 'n' nowe */
  function sun(o){var n=o.n,R=o.R||150,t=o.t||'m',st=o.st||[],r1=R*(o.r1||.80),w=Math.min(2*Math.PI*R*.93/n,R*.42),K='',KH='',KD='',M='',MH='',N='',i,a,A0=-Math.PI/2+Math.PI/n,oo={t:t,sh:o.sh};
    for(i=0;i<n;i++){a=A0+i*2*Math.PI/n;var s=st[i]||'n',lift=s==='k'?R*.035:0,p=pol(petal(r1,R+lift,w*.96),a);
      if(s==='k'){K+=p;KH+=pol(dropP(r1+(R-r1)*.30,R-(R-r1)*.10,w*.36),a)}else if(s==='m'){M+=p;MH+=pol(dropP(r1+(R-r1)*.42,R-(R-r1)*.16,w*.26),a)}else N+=p}
    var disc='O0 0 '+f(R*.885),hol=ringO(n,R*.76,Math.max(.9,Math.min(w*.13,R*.022)),A0+Math.PI/n);
    var dk=o.dark?'':'';
    var h=(N?layer(5,exp(N),oo,1,'sn'):'')+(M?layer('g',exp(M+MH),oo,1,'sm'):'')+(K?layer(2,exp(K+KH),oo,1,'sk'):'')+layer(5,exp(disc+hol),oo,0,'sd');
    if(o.core){var q=o.core;h+=layer(2,exp('O0 0 '+f(R*.60)+ringO(q,R*.535,R*.022,-Math.PI/2)),oo,0)+layer(4,exp('O0 0 '+f(R*.46)),oo,0);var V='',S='',vn=q/2;for(i=0;i<vn;i++){a=-Math.PI/2+i*2*Math.PI/vn;V+=pol(petal(R*.42,R*.17,R*.42*2*Math.PI/vn*.5,R*.42*2*Math.PI/vn*.30),a);S+=pol(dropP(R*.40,R*.235,R*.030),a)}h+=layer(1,exp('O0 0 '+f(R*.40)),oo,0)+layer(5,exp(V+S),oo,0)+(o.done?layer(6,exp('O0 0 '+f(R*.115)),oo,0):'')}
    return h}
  function sunSvg(o){var m=o.R*1.05+3;return '<svg class="wy'+(o.cls?' '+o.cls:'')+'" viewBox="'+[-f(m),-f(m),2*f(m),2*f(m)].join(' ')+'" aria-hidden="true"'+(o.w?' width="'+o.w+'" height="'+o.w+'"':'')+'>'+sun(o)+'</svg>'}
  /* SCENA: L = [{k:id albo 'sun', x,y (punkt zaczepienia w polu), s skala, r obrót, m −1 = odbicie, a wychył, T okres, rc przemalowanie, px,py punkt zaczepienia w wycinance}] */
  function scene(S,o){var k=o.k,h='',n=S.L.length;S.L.forEach(function(q,i){if(q.wide&&!o.wide||q.tall&&o.wide)return;var isS=q.k==='sun',p=isS?null:P[q.k];if(!isS&&!p)return;
      var s=(q.s||1),v=isS?(function(m){return [-f(m),-f(m),2*f(m),2*f(m)]})(q.R*1.05+4):vb(p,30),X=(q.x-S.b[0])*k,Y=(q.y-S.b[1])*k,u=s*k/10,L=X+v[0]*u,T=Y+v[1]*u,mm=q.m===-1;
      if(mm)L=X-(v[0]+v[2])*u;
      var opt={t:o.t,rc:q.rc,sh:Math.min(1.5,.62/(s*Math.sqrt(k)+.12)),half:q.h},body=isS?sun({n:o.sun?o.sun.n:24,st:o.sun?o.sun.st:null,R:q.R,t:o.t,sh:opt.sh*1.2,core:q.core?28:0,done:o.sun&&o.sun.done}):inner(p,opt);
      var px=(q.px||0)*10,py=(q.py||0)*10,ox=mm?(v[0]+v[2]+px*-1*-1-px*0-0):0;
      ox=mm?((v[0]+v[2])-px)/v[2]*100:(px-v[0])/v[2]*100;var oy=(py-v[1])/v[3]*100;
      h+='<svg class="wyq'+(isS?' q-sun':'')+(q.c?' '+q.c:'')+'" viewBox="'+v.join(' ')+'" aria-hidden="true" style="left:'+L.toFixed(1)+'px;top:'+T.toFixed(1)+'px;width:'+(v[2]*u).toFixed(1)+'px;height:'+(v[3]*u).toFixed(1)+'px;transform-origin:'+ox.toFixed(2)+'% '+oy.toFixed(2)+'%;--r:'+(q.r||0)+'deg;--a:'+(q.a||0)+'deg;--t:'+(q.T||10)+'s;--i:'+i+';--d:'+(q.d==null?((i+1)/n).toFixed(2):q.d)+'">'+(mm?'<g transform="translate('+(2*v[0]+v[2])+' 0) scale(-1 1)">'+body+'</g>':body)+'</svg>'});return h}
  /* wspólne gradienty: papier złożony na pół – tuż przy zagięciu lewa strona łapie światło, prawa wpada w cień */
  function defs(PALS){var h='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>';
    PALS.forEach(function(t){[1,2,3,4,5,6,7,'g'].forEach(function(c){var v='var(--p'+c+')',id='yg-'+t+c;
      h+='<g class="pal-'+t+'"><linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="-900" y1="0" x2="900" y2="0">'
       +'<stop offset="0" style="stop-color:'+v+'"/><stop offset=".40" style="stop-color:'+v+'"/><stop offset=".496" style="stop-color:color-mix(in srgb,'+v+' 90%,#fff)"/><stop offset=".5" style="stop-color:color-mix(in srgb,'+v+' 82%,#000)"/><stop offset=".512" style="stop-color:color-mix(in srgb,'+v+' 90%,#000)"/><stop offset=".62" style="stop-color:color-mix(in srgb,'+v+' 95%,#000)"/><stop offset="1" style="stop-color:color-mix(in srgb,'+v+' 95%,#000)"/></linearGradient>'
       +'<linearGradient id="'+id+'l"><stop offset="0" style="stop-color:'+v+'"/></linearGradient><linearGradient id="'+id+'r"><stop offset="0" style="stop-color:color-mix(in srgb,'+v+' 94%,#000)"/></linearGradient></g>'})});
    return h+'</defs></svg>'}
  return {P:P,svg:svg,inner:inner,layer:layer,defs:defs,mir:mir,sun:sun,sunSvg:sunSvg,scene:scene};
})();
