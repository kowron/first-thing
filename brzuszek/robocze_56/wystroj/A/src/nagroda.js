/* ---------- nagroda „Przerobione → Umiem”: zza paska przycisków wschodzi słońce, wyrasta łodyga, a narząd działu składa się na niej arkusz po arkuszu ----------
   NAGO: dział → [okaz, x, y, skala, obrót, łodyga [okaz, x, y, skala, obrót, odbicie]]; (x, y) kotwicy względem środka górnej krawędzi paska */
var NAGT=2520,NAGO={ustna:['zeby',0,12,.62,0],przewod:['zoladek',-6,-38,.52,0,['lodyga',0,14,.34,-6]],watroba:['watroba',2,-74,.56,-3,['lodyga',4,14,.42,-2]],otrzewna:['otrzewna',-70,-172,.5,0],'naczynia-pok':['jelito-cienkie',4,-216,.56,0,['lodyga',4,14,.5,2]],
  nerka:['nerka',-20,14,.66,0],meskie:['wisnie',-66,-176,.66,0,['galaz',70,12,.92,0]],zenskie:['jajnik-jajowod',-112,-104,.64,-6,['lodyga',-104,14,.5,-3]],miednica:['otrzewna',-70,-172,.5,0]};
/* okaz podzielony na k kolejnych warstw: każda to osobny obrazek, żeby mogła wpaść na swoje miejsce */
function zWarstwy(n,s,k){var o=ZI[n],L=o.l,v=o.v,w=v[2]/4*s,h=v[3]/4*s,out=[],N=L.length,i;k=Math.min(k,N);
  for(i=0;i<k;i++){var a=Math.round(i*N/k),b=Math.round((i+1)*N/k),q={v:v,a:o.a,h:i?'':o.h,l:L.slice(a,b)};out.push('<svg class="zi" viewBox="'+v.join(' ')+'" width="'+zR(w)+'" height="'+zR(h)+'">'+zInner(q,v[2]/w,2)+'</svg>')}
  return {w:w,h:h,ax:(o.a[0]-v[0])/4*s,ay:(o.a[1]-v[1])/4*s,s:out}}
function nagroda(q){var bar=$('.bzact');if(!bar)return false;$$('.ngr').forEach(function(x){x.remove()});
  var ph=getComputedStyle(bar).position==='fixed',r=(ph?$('.bzn',bar):bar).getBoundingClientRect(),C=NAGO[q.cat]||(bzSysOf(q)==='mp'?NAGO.nerka:NAGO.przewod),Z=zWarstwy(C[0],C[3],7),e=document.createElement('div'),h='',i,
    kl=['var(--w2)','var(--w3)','var(--w5)','var(--w4)'];
  function okaz(c,cls){var o=ZI[c[0]],s=c[3],w=o.v[2]/4*s,H=o.v[3]/4*s,ax=(o.a[0]-o.v[0])/4*s,ay=(o.a[1]-o.v[1])/4*s;return '<div class="'+cls+'" style="left:'+zR(c[1]-ax)+'px;top:'+zR(c[2]-ay)+'px;width:'+zR(w)+'px;height:'+zR(H)+'px;transform-origin:'+zR(ax)+'px '+zR(ay)+'px;--r:'+(c[4]||0)+'deg">'+zSvg(c[0],w,2)+'</div>'}
  h+=okaz(['slonce',0,-128,1.18],'sn');
  for(i=0;i<16;i++){var a=(i+.5)/16*Math.PI*1.24-Math.PI*1.12,d=132+(i*47%46);h+='<i style="--x:'+zR(Math.cos(a)*d)+'px;--y:'+zR(Math.sin(a)*d)+'px;--o:'+(i%2?-1:1)*(120+i*29)+'deg;--z:'+(9+i*5%8)+'px;background:'+kl[i%4]+'"></i>'}
  if(C[5])h+=okaz(C[5],'ld');
  h+='<div class="nr" style="left:'+zR(C[1]-Z.ax)+'px;top:'+zR(C[2]-Z.ay)+'px;width:'+zR(Z.w)+'px;height:'+zR(Z.h)+'px;transform-origin:'+zR(Z.ax)+'px '+zR(Z.ay)+'px;--r:'+(C[4]||0)+'deg">'
    +Z.s.map(function(x,j){var t=j*2.4+.6;return '<div class="wr" style="--n:'+j+';--x:'+zR(Math.cos(t)*64)+'px;--y:'+zR(-46-26*Math.abs(Math.sin(t)))+'px;--o:'+(j%2?-1:1)*(13+j*2)+'deg">'+x+'</div>'}).join('')+'</div>';
  h+=okaz([bzSysOf(q)==='mp'?'stokrotka':'kwiatek',86,-52,bzSysOf(q)==='mp'?.8:.92,12],'kw')+okaz([bzSysOf(q)==='mp'?'stokrotka':'kwiatek',-94,-30,bzSysOf(q)==='mp'?.56:.64,-14],'kw k2');
  e.className='ngr'+(RM?' rm':'');e.setAttribute('aria-hidden','true');e.style.left=zR(Math.max(6,Math.min(document.documentElement.clientWidth-306,r.left+r.width/2-150)))+'px';e.style.top=zR(r.top-340+(ph?22:0))+'px';
  e.innerHTML='<div class="ko">'+h+'</div>';document.body.appendChild(e);
  /* nie przeszkadza: dotknięcie czegokolwiek innego od razu ją chowa */
  function off(){document.removeEventListener('click',off,true);e.classList.add('out');setTimeout(function(){e.remove()},220)}
  setTimeout(function(){document.addEventListener('click',off,true)},60);setTimeout(function(){document.removeEventListener('click',off,true);e.remove()},2700);return true}
