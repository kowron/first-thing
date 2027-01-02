/* ---------- fiszka: złożona kartka. Awers zamyka mała gwiozda zestawu (płatek = karta), po dotknięciu skrzydła otwierają się jak papier
   złożony na pół, a w środku leży ta sama gwiozda w dużej skali; bieżąca karta to płatek na godzinie dwunastej ---------- */
startRep=(function(o){return function(items){o(items);T.lz=T.q.map(function(c){return c.it.key})}})(startRep);
startChunk=(function(o){return function(i){o(i);T.lz=null}})(startChunk);
/* stany kart bieżącego zestawu, powtórki albo rundy */
function lZest(){var c=T.q&&T.q[0],A;
  if(T.learn){var r=T.L.cur;return r?{st:r.steps.map(function(s,i){var x=r.res[i];return x?(x.ok?'k':'m'):'n'}),i:r.res.length<r.steps.length?r.res.length:-1}:{st:['n'],i:-1}}
  if(!T.lz)T.lz=(T.phase==='rep'?T.q.map(function(x){return x.it}):T.chunks[T.ci]||[]).map(KK);A=T.lz;
  var i=c?A.indexOf(c.it.key):-1;return {st:A.map(function(k){return T.done[k]&&!lWro(k)?'k':T.fails[k]||T.att[k]?'m':'n'}),i:i}}
function lWro(k){return (T.pend||[]).some(function(x){return x.c.it.key===k})||T.q.some(function(x){return x.it.key===k&&!!T.fails[k]})&&!T.done[k]}
function lSek(it){return it.secs[0].id}
/* awers: blada leluja u dołu i pieczęć */
var LGIR='';
function lGir(){if(LGIR)return LGIR;var P=WY.P,h='';
  [['paproc',-61,.90,-16,2,'a'],['paproc',-30,.50,-12,-14,'a'],['lisc',-80,.66,-18,2,'b']].forEach(function(q){[1,-1].forEach(function(m){h+='<g class="l-b'+q[5]+'" transform="translate('+q[3]*10*m+' '+q[4]*10+') rotate('+q[1]*m+') scale('+q[2]+')">'+WY.inner(P[q[0]],{t:'m',flat:1})+'</g>'})});
  return LGIR='<svg class="l-gir" viewBox="-1850 -1300 3700 1500" aria-hidden="true">'+h+'</svg>'}
function lPrzod(c){var z=lZest();return '<span class="l-prz" aria-hidden="true">'+lGir()+lGw({st:z.st,i:z.i,k:lMot(lSek(c.it)),cls:'l-pie'})+'</span>'}
/* rewers: duża, cicha gwiozda ton w ton pod odpowiedzią */
var LBOK='';
function lBok(){if(!LBOK)[['paproc',60,.40],['lisc',89,.37],['paproc',118,.36]].forEach(function(q){[1,-1].forEach(function(m){var a=q[1]*m*Math.PI/180;
  LBOK+='<g class="l-'+q[0].charAt(0)+'" transform="translate('+Math.round(850*Math.sin(a))+' '+Math.round(-850*Math.cos(a))+') rotate('+q[1]*m+') scale('+q[2]+')">'+WY.inner(WY.P[q[0]],{t:'m',flat:1})+'</g>'})});return '<g class="l-bok">'+LBOK+'</g>'}
function lTyl(){var z=lZest(),D=lPl(z.st,100,z.i,83),h='';'nmkc'.split('').forEach(function(x){if(D[x])h+='<path class="'+x+'" d="'+D[x]+'"/>'});
  return '<svg class="l-tyl" viewBox="-1060 -1060 2120 2120" aria-hidden="true">'+lBok()+h+'<path class="d" d="'+D.d+'"/></svg>'}
/* wpisywanie i ABCD: ta sama gwiozda przypięta do koronki */
function lBro(c){var z=lZest();return lGw({st:z.st,i:z.i,k:lMot(lSek(c.it)),cls:'l-bro'})}
/* dopasowanie: pieczęć i leluja zajmują tylko wolne miejsce pod pytaniem, gwiozda na rewersie rośnie tak, żeby tekst mieścił się w tarczy */
function lFit(){var f=$('.face.front',app),b=$('.face.back',app);if(!f||!b)return;
  var S='.lbl,.ctx,.q,.own,.nst,.syn',H=f.clientHeight,W=f.clientWidth,s=$('.src',b),sh=s.offsetHeight,rg=document.createRange(),g=$('.l-tyl',b),k,hg=W>560?172:132;
  b.style.paddingBottom=f.style.paddingBottom=Math.max(58,sh+12)+'px'; /* pytanie i odpowiedź stoją w tym samym miejscu – wzrok nie skacze */
  function czesci(e){return $$(S,e).filter(function(x){return !x.closest('.q')||x.classList.contains('q')})}
  function dol(e){var m=0,t=1e9;czesci(e).forEach(function(x){m=Math.max(m,x.offsetTop+x.offsetHeight);t=Math.min(t,x.offsetTop)});return [t,m]}
  k=Math.min(1,(H-dol(f)[1]-50)/hg,(W-10)/346);f.style.setProperty('--lk',k<.42?0:k.toFixed(3));f.classList.toggle('l-malo',k<.6);
  /* promień tarczy: najdalszy róg któregokolwiek wiersza */
  var q=dol(b),cy=(q[0]+q[1])/2,r1=0;czesci(b).forEach(function(x){rg.selectNodeContents(x);var R=rg.getClientRects(),B=x.getBoundingClientRect(),i,y;
    for(i=0;i<R.length;i++){y=R[i].top-B.top+x.offsetTop-cy;r1=Math.max(r1,Math.hypot(R[i].width/2,Math.max(Math.abs(y),Math.abs(y+R[i].height))))}});
  var r=Math.max((r1+7)/.83,Math.min(cy-35,W*.62));
  g.style.cssText='width:'+(r*2.12).toFixed(1)+'px;height:'+(r*2.12).toFixed(1)+'px;left:'+(W/2-r*1.06).toFixed(1)+'px;top:'+(cy-r*1.06).toFixed(1)+'px'}
cardView=(function(o){return function(){o();lFit();lTalia()}})(cardView);
window.addEventListener('resize',function(){if(view==='ses')lFit()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(view==='ses')lFit()});
/* ile kartek leży pod spodem: talia topnieje pod koniec zestawu */
function lTalia(){var s=$('#stage');if(s)s.setAttribute('data-r',Math.min(2,T.rTotal-T.rDone-1))}
/* otwarcie: dwa skrzydła obracają się na zewnętrznych brzegach i znikają dokładnie wtedy, gdy ustawiają się do oka kantem */
flip=(function(o){return function(){if(!T||T.flipped)return;var F=$('#flip'),f=F&&$('.face.front',F);
  if(f&&!RM&&f.offsetWidth){var w=f.offsetWidth/2,p=1300,s=document.createElement('div');s.className='l-sk';s.setAttribute('aria-hidden','true');s.style.cssText='perspective:'+p+'px;--k:'+(90-Math.atan(w/p)*57.2958).toFixed(2)+'deg';
    ['l','r'].forEach(function(c){var i=document.createElement('i');i.className=c;i.appendChild(f.cloneNode(true));s.appendChild(i)});F.appendChild(s);setTimeout(function(){s.remove()},460)}
  o()}})(flip);
/* pasek nad kartą: rozwinięta gwiozda, jeden ząbek = jedna karta */
function lPasek(){var p=$('.prog'),z=lZest(),e;if(!p)return;e=$('.l-rz',p);if(!e){e=document.createElement('span');e.className='l-rz';e.setAttribute('aria-hidden','true');p.appendChild(e)}
  var g=Math.max(1,Math.round(15/z.st.length)),B=e._s||'',S=z.st.join(''),nw=B.length===S.length; /* ząbek, który właśnie zmienił stan, podskakuje */
  var h=z.st.map(function(s,i){return new Array(g+1).join('<i class="'+(i===z.i?'c ':'')+s+(nw&&s!=='n'&&B[i]!==s?' nw':'')+'"></i>')}).join('');if(e._s!==S||e._i!==z.i){e._s=S;e._i=z.i;e.innerHTML=h}}
sesBar=(function(o){return function(){o();lPasek()}})(sesBar);
/* „Naucz się”: po rundzie gwiozda siedmiu nazw przypięta do karty */
checkpointView=(function(o){return function(){o();var c=$('.chk');if(!c||!T||!T.learn||!T.L.cur)return;lPasek();c.insertAdjacentHTML('beforeend',lGw({st:lZest().st,cls:'l-chk',k:lMot((ITEM[T.L.cur.res[0].k]||{secs:[{id:''}]}).secs[0].id)}))}})(checkpointView);
