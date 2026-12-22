/* ---------- strona główna Łaciny ---------- */
/* stany nazw zebrane w m płatków: najpierw opanowane, potem do powtórki, na końcu nowe */
function lSt(it,m){var c=counts(it),a=[];'kmn'.split('').forEach(function(x){for(var i=0;i<c[x];i++)a.push(x)});return lPlatki(a,m)}
/* kafelek świata: gwiozda z narządem przypięta w rogu, płatki nacinają się razem z postępem świata */
function lKaf(k){var on=k.id===U.kind,l=KM(k).l,I=kindItems(k),ca=I.length&&counts(I).k===I.length;return lGw({st:I.length?lSt(I,22):['n'],k:lMot(k.id),t:l,c:on||ca?5:4,n:on?3:4,cls:'l-kaf'})}
/* dział: 0% – narząd na nienaciętej gwieździe, po drodze procent, 100% – wszystkie płatki nacięte i limonkowa tarcza */
function lRing(s,u){var c=counts(u),p=c.k/u.length,ca=p>=1;return '<span class="ring l-rg" aria-hidden="true">'+lGw({st:lSt(u,20),k:p===0||ca?lMot(s.id):'',c:ca?5:p===0?4:6,sh:2.2,r:92})+(p>0&&!ca?'<span>'+Math.round(p*100)+'%</span>':'')+'</span>'}
/* „brzuszek”: gwiozda, a w jej tarczy koronkowa fala, która podnosi się z postępem */
var LFAL=(function(){function f(y,h){var d='M-1500 '+y,i;for(i=0;i<20;i++)d+='q75 '+(-h)+' 150 0';return d+'V2100H-1500z'}var o='',i;for(i=0;i<20;i++)o+='O'+(-1425+i*150)+' 62 17';return {a:f(0,120),b:f(-30,130),o:o}})();
function lTarcza(id,p){var y=p>0?Math.round(812-1660*Math.min(1,p)-(p>=1?90:0)):980;
  return '<clipPath id="g'+id+'"><circle r="830"/></clipPath><g clip-path="url(#g'+id+')"><circle class="t0" r="830"/><g class="fg" id="'+id+'" data-off="'+y+'"><path class="f2" d="'+LFAL.b+'"/><g class="f1"><path class="fs" d="'+LFAL.a+'" transform="translate(0 -16)"/><path d="'+LFAL.a+WY.exp(LFAL.o)+'"/></g></g></g><circle class="t1" r="830"/>'}
bigRing=function(id,p,label){var t=document.body.getAttribute('data-t')||'m',res=id==='rr',st=res?lWynik():id==='hr'?lSwiat(curKind(),48):null,h='',L={t:t,sh:1.5,lite:1},i;WY.need(t);
  if(!st)for(st=[],i=0;i<24;i++)st.push(i<Math.round(p*24)?'k':'n');
  var D=lPl(st,108,null,null,res);
  if(res)D.a.forEach(function(q,j){h+='<g class="l-pt" style="--i:'+j+'">'+WY.layer(q[0]==='k'?2:q[0]==='m'?'g':4,q[1],L,1)+(q[2]?'<path class="l-cia" d="'+q[2]+'"/>':'')+'</g>'});
  else{if(D.n)h+=WY.layer(4,D.n,L,1);if(D.m)h+=WY.layer('g',D.m,L,1);if(D.k)h+=WY.layer(2,D.k,L,1)}
  h+=WY.layer(6,D.d,L,0);
  return '<div class="bigring l-br pal-'+t+(res?' l-wy':'')+'"><svg class="wym" viewBox="-1180 -1180 2360 2360" aria-hidden="true">'+h+lTarcza(id,p)+'</svg><div class="ctr"><b><span data-count="'+Math.round(p*100)+'">0</span><small>%</small></b><span>'+label+'</span></div></div>'};
/* wynik zestawu: płatek = nazwa; zielony nacięty – dobrze za pierwszym razem, bursztynowy z linią cięcia – trzeba go jeszcze dociąć */
function lWynik(){if(!T)return null;if(T.learn)return lPlatki(T.L.keys.map(function(){return 'k'}),48);
  var m={},a=[],n=0;(T.missed||[]).forEach(function(i){m[i.key]=1});T.chunks.forEach(function(c){n+=c.length});
  T.chunks.forEach(function(c){var s=c.map(function(i){return m[i.key]?'m':'k'});if(n>48)s.sort();a=a.concat(s)});
  var o=lPlatki(a,48);if(T.missed.length&&o.length&&o.indexOf('m')<0)o[o.length-1]='m';return o.length?o:null}
/* szufladka: malowany front; gdy coś w niej leży, wystają fiszki */
zCard=(function(o){return function(){var n=zKeys().length;WY.need('z');return o().replace('<span class="zic"></span>',function(){return '<span class="zic l-sz pal-z">'+WY.svg(n?'l_szuf1':'l_szuf0',{t:'z',sh:1.5,pad:20})+'</span>'})}})(zCard);

/* ---------- plansza między zestawami: gwiozda zestawu wschodzi od dołu, u góry koronka ---------- */
interlude=(function(o){return function(a,b,c){o(a,b,c);var e=$$('.intro').pop(),s=e&&$('div',e);if(!s)return;e.classList.add('l-in');var k=T&&(T.q&&T.q[0]||T.pend&&T.pend[0]&&T.pend[0].c),z;if(!T||!T.q||!k)return;
  try{z=lZest()}catch(_){return}
  s.style.animation='none';var H=innerHeight,y=s.getBoundingClientRect().bottom+18;s.style.animation='';var R=Math.min(innerWidth*.40,190,(H-y)*.62);if(R<64)return;
  var g=lPl(z.st,100,z.i>=0?z.i:0,82),h='';'nmkc'.split('').forEach(function(x){if(g[x])h+='<path class="'+x+'" d="'+g[x]+'"/>'});
  s.insertAdjacentHTML('beforebegin','<span class="l-wsch" aria-hidden="true" style="--r:'+R.toFixed(0)+'px"><svg class="l-tyl" viewBox="-1060 -1060 2120 2120">'+h+'<path class="d" d="'+g.d+'"/></svg><svg class="l-wo pal-'+(document.body.getAttribute('data-t')||'m')+'" viewBox="-800 -800 1600 1600">'+lNarz(lMot(lSek(k.it)),72,{t:document.body.getAttribute('data-t')||'m',sh:1.3})+'</svg></span>')}})(interlude);

/* cały dział opanowany: gwiozda ze wszystkimi płatkami naciętymi i narządem działu */
celebrate=(function(o){return function(sec){o(sec);setTimeout(function(){if(view!=='ses'&&view!=='res')return;$$('.l-swi').forEach(function(x){x.remove()});var e=document.createElement('div'),st=[],i;for(i=0;i<24;i++)st.push('k');e.className='l-swi';e.innerHTML=lGw({st:st,k:lMot(sec.id),c:5});i=$('.toast');if(i)e.style.bottom=Math.round(innerHeight-i.getBoundingClientRect().top-10)+'px';document.body.appendChild(e);setTimeout(function(){e.remove()},2250)},350)}})(celebrate);

/* nagłówek listy nazw: gwiozda świata z jego narządem */
(function(){var L=[{k:'sun',R:120,x:0,y:0,d:.05},{k:'',x:0,y:0,s:1,a:.7,T:12}],C={top:-126,bot:127,l:126,r:130,ax:'r',ay:'t',min:.27,pr:10,L:L};
  WY.S['sw-lista']={t:C,k:{L:L,top:-126,bot:127,l:126,r:150,ax:'r',ay:'t',pr:24,min:.66}};
  wyScene=(function(o){return function(){if(view!=='list')return o();var k=curKind(),m=lMot(k.id),b=WY.P[m].b,s=98/Math.hypot((b[2]-b[0])/20,(b[3]-b[1])/20);L[1].k=m;L[1].s=s;L[1].x=-(b[0]+b[2])/20*s;L[1].y=-(b[1]+b[3])/20*s;return 'sw-lista'}})(wyScene);
  wyProg=(function(o){return function(sn){if(sn!=='sw-lista')return o(sn);var st=lSwiat(curKind(),36);return {sun:{n:st.length,st:st},fill:0}}})(wyProg)})();
