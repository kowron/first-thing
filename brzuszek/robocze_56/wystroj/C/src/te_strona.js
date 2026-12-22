/* ---------- wystrój (tylko wygląd): plakat-teatrzyk w nagłówku, wycinanki narządów, światło postępu, kolor paska systemowego ---------- */
var WYB=null,WYSC=8,WYTL=0,WYR=0,WYST=null,WYCH=null,WYKEY='',WYMEM={},WYML=[],WYSEEN={},WYW=0,WYP={x:0,y:0,tx:0,ty:0,vx:0,vy:0,q:0,sy:-1,g:0};
var WYCALM=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches),WYFINE=!!(window.matchMedia&&window.matchMedia('(hover:hover) and (pointer:fine)').matches);
/* palety jak w arkuszu (:root i body[data-t]): w1…w5, pas, strona – płótna nie widzą zmiennych CSS w trakcie przejścia kolorów */
var WYPAL={m:'0f3d2b 17814f 5cc48a a9e2bd c8f26a d3eedb eff6e9',t:'0c3b1f 1b8f40 6cc66a b5e3a3 d6f36b d9efc4 eff6e9',k:'2a3b0b 5f8f12 a3c940 d3e88f eef76a e7f1bd eff6e9',p:'073a35 0d7a68 4fb8a0 a8dccd c8f26a cfeae1 eff6e9',s:'093543 0e7a93 59bdd0 b0e0e8 ffe066 cfebf1 eaf5f4',w:'3a1146 862d99 c86fd3 ecc0ee ff8fb8 f1dcf1 f8eef6'},WYPC={};
function tePal(t){t=WYPAL[t]?t:'m';if(WYPC[t])return WYPC[t];var a=WYPAL[t].split(' ').map(TE.hex),o={id:t};a.forEach(function(c,i){o[i<5?i+1:i+2]=c});o[6]=TE.hex('#fffdf3');o.sd=TE.mix(a[0],[0,0,0],.45);return WYPC[t]=o}
function wyT(){return document.body.getAttribute('data-t')||'m'}
/* motyw pytania: najpierw po słowach w tytule, potem po dziale */
var WYMOT=[[/ślin/,'slinianki'],[/uzębi|zęb|zębów/,'zeby'],[/języ(k|cz)(?!nik)/,'jezyk'],[/podniebien|gardziel|migdał|dno jamy|cieś(ń|ni) gard/,'podniebienie'],[/gardł|waldeyer|zwieracz(e|y) gardła/,'gardlo'],[/przełyk/,'przelyk'],[/przedsion(ek|ka) (jamy|pochwy)/,''],[/jam[ay] ustn|warg(i|a) ust|policz|szczelina pierwsza/,'jama-ustna'],
  [/żółc|pęcherzyk/,'drogi-zolciowe'],[/trzustk/,'trzustka'],[/zespole|tętnic|żył|unaczyn|pień trzewny|krążen|wrotn/,'naczynia'],[/sieć|sieci|otrzewn|krezk|zachyłk|jam[ay] otrzew/,'otrzewna'],[/wątrob/,'watroba'],[/żołąd/,'zoladek'],[/dwunast|jelit[oa] (cienk|czcz|kręt)|krętn/,'jelito-cienkie'],[/wyrost|okrężn|kątnic|jelit[oa] (grub|ślep)|odbyt|esic|odbytnic/,'jelito-grube'],[/warstw|przewod(u|zie|ów) pokarm/,'przewod-ogolnie'],
  [/moczow(ód|od)|pęcherz|cewk[ai] moczow|kielich|miedniczk/,'drogi-moczowe'],[/nerk|nefron|kłębusz/,'nerka'],[/prąci|krokow|stercz|moszn|opuszkow|wytrysk|ejakul|erekc|cewka moczowa męska/,'meskie-zewnetrzne'],[/jądr|najądr|nasien|plemni/,'narzady-meskie'],[/jajnik|jajow/,'jajnik-jajowod'],[/macic|pochw|szyjk/,'macica-pochwa'],[/srom|łechtaczk|przedsion(ek|ka) pochwy/,'srom'],[/miednic|krocz|dźwigacz|przepon/,'dno-miednicy']];
var WYKAT={ustna:'podniebienie',przewod:'zoladek',watroba:'watroba',otrzewna:'otrzewna','naczynia-pok':'naczynia',nerka:'nerka',meskie:'narzady-meskie',zenskie:'macica-pochwa',miednica:'dno-miednicy'};
function wyMotyw(q){if(!q)return 'zoladek';var t=String(q.t).toLowerCase(),i;if(q.cat==='naczynia-pok'&&/zespole|pień|tętnic|żył|krążen|unaczyn/.test(t))return 'naczynia';for(i=0;i<WYMOT.length;i++)if(WYMOT[i][1]&&WYMOT[i][0].test(t))return WYMOT[i][1];return WYKAT[q.cat]||'zoladek'}
/* co stoi w nagłówku: s = scena w oknie, o = pojedyncza wycinanka pop-up; p, m = część umiem / do powtórki (0–1) */
function wyScena(){var k,c,n,P;
  if(view==='notes'){if(!WYCH)return {o:'ksiega',k:'spis',p:wyNtAll()};c=NTC[WYCH];return {o:TE.O[WYCH]?WYCH:'zoladek',k:'rozdzial',p:c?ntPct(c)/100:0}}
  if(view==='bazum'){P=bzPool(BZS);n=P.length||1;if(BZV==='q'){var q=BZQ[BZ.last]||P[0];P=BZD.q.filter(function(x){return q&&x.cat===q.cat});n=P.length||1;return {o:wyMotyw(q),k:'pytanie',p:P.filter(function(x){return BZ.u[x.id]}).length/n,m:P.filter(function(x){return bzSt(x.id)==='m'}).length/n}}
    return {s:BZS==='mp'?'mp':'pok',p:P.filter(function(x){return BZ.u[x.id]}).length/n,m:P.filter(function(x){return bzSt(x.id)==='m'}).length/n}}
  k=curKind();if(k&&(view==='home'||view==='list')){var it=kindItems(k);c=counts(it);n=it.length||1;if(view==='list')return {o:WYLAC[k.id]||'zoladek',k:'pytanie',p:c.k/n,m:c.m/n};return {s:TE.SC[k.id]?k.id:'pok',p:c.k/n,m:c.m/n}}
  return {o:'zoladek',k:'pytanie',p:0}}
var WYLAC={ustna:'zeby',przewod:'zoladek',gruczoly:'watroba',moczowy:'nerka',plciowy:'macica-pochwa',preparaty:'preparaty'};
function wyNtAll(){var a=0,n=0;NTD.ch.forEach(function(c){n++;a+=ntPct(c)});return n?a/n/100:0}
/* prostokąty napisów w układzie strony (y od góry dokumentu); pigułki i przyciski w całości; trwające animacje wejścia są odliczane */
function wyInk(lead){var out=[],y0=window.scrollY,H=lead.getBoundingClientRect().bottom+y0,root=lead.closest('.head,.v')||lead,tw=document.createTreeWalker(root,4,null),rg=document.createRange(),t,i,q,seen=[],off=[];
  function ty(e){var s=0;while(e&&e!==root){var k=seen.indexOf(e);if(k<0){var m=/matrix\(([^)]+)\)/.exec(getComputedStyle(e).transform);seen.push(e);off.push(m?parseFloat(m[1].split(',')[5])||0:0);k=seen.length-1}s+=off[k];e=e.parentNode}return s}
  function add(r,d){if(r.width>1&&r.height>1&&r.top+y0-d<H-4)out.push([r.left,r.top+y0-d,r.right,r.bottom+y0-d])}
  while((t=tw.nextNode())){var pe=t.parentNode;if(!/\S/.test(t.nodeValue)||pe.closest('.wyc,.tiles,.bzsw,.seg,.goback,.te-mini'))continue;var d=ty(pe);rg.selectNodeContents(t);q=rg.getClientRects();for(i=0;i<q.length;i++)add(q[i],d)}
  $$('.bzsw,.seg,.goback',root).forEach(function(e){add(e.getBoundingClientRect(),ty(e))});return out}
function wyPill(vw){var s=parseFloat(getComputedStyle(document.documentElement).paddingTop)||0;return vw<1040?[59+s,107+s]:[10+s,58+s]}
/* scena w oknie wyciętym w pasie: okno samo omija tekst */
function wyPlakat(lead,sc,still){var b=WYB,vw=document.documentElement.clientWidth,H=lead.getBoundingClientRect().bottom+window.scrollY,ph=vw<700,I=wyInk(lead),pl=wyPill(vw),pm=(pl[0]+pl[1])/2,t=wyT(),P,o={ph:ph,vw:vw,H:H,y0:pl[1]},rx=0,g=ph?18:26;
  if(ph){P=TE.okno(I,vw*.2,pm,vw+16,H-46,{r:Math.min(54,vw*.135),gap:g,minw:Math.min(150,vw*.37)})}
  else{I.forEach(function(q){if(q[2]<vw*.72)rx=Math.max(rx,q[2])});var x0=Math.max(rx+30,vw*.46),x1=Math.min(vw-20,(vw+1164)/2+52);if(x1-x0>680)x0=x1-680;P=TE.brzuch(x0,pm,x1,Math.min(H-(vw<1040?40:46),pm+(x1-x0)*1.62))}
  var Y=P.map(function(q){return q[1]}),X=P.map(function(q){return q[0]});o.y1=Math.max.apply(0,Y);o.xl=Math.min.apply(0,X);o.x1=Math.min(vw,Math.max.apply(0,X));o.x0=o.xl;var yh=o.y1-(o.y1-o.y0)*.55;
  if(ph)I.forEach(function(q){if(q[3]>yh&&q[1]<o.y1+4)o.x0=Math.max(o.x0,q[2]+g)});
  var key=[sc.s,t,Math.round(vw),Math.round(H),P.map(function(q){return Math.round(q[0]/3)+Math.round(q[1]/3)}).join('.')].join('|');
  if(WYST&&WYKEY===key&&WYST.root.parentNode===b.lastChild){WYST.postep(sc.p,sc.m);return}
  wyOff();WYKEY=key;var S=WYMEM[key],box=b.lastChild;
  if(S){box.appendChild(S.root);S.root.classList.toggle('te-spi',false);WYST=S;S.postep(sc.p,sc.m,still)}
  else{S=new TE.Stage(box,vw,H,tePal(t),P);WYST=S;S.still=still||WYCALM;S.mx=WYP.x;S.my=WYP.y;TE.SC[sc.s](S,o);if(!S.still&&!WYSEEN[sc.s]){WYSEEN[sc.s]=1;S.klapka()}
    S.run(still,function(){S.still=1;S.postep(sc.p,sc.m,still)});WYMEM[key]=S;WYML.push(key);if(WYML.length>4){var old=WYML.shift();if(old!==key){WYMEM[old].wolne();delete WYMEM[old]}}}}
/* pop-up: narząd wstaje z kartki tam, gdzie jest najwięcej wolnego miejsca; nigdy na tekście */
function wyPop(lead,sc,still){var b=WYB,vw=document.documentElement.clientWidth,ph=vw<700,d=TE.O[sc.o]||TE.O.zoladek,a=d.w/d.h,H0=lead.getBoundingClientRect().bottom+window.scrollY,pl=wyPill(vw),I=wyInk(lead),y0=Math.min.apply(0,I.map(function(q){return q[1]})),t=wyT(),i,j,best=null,lt=lead.getBoundingClientRect().top+window.scrollY,
    mx=sc.k==='rozdzial'?(ph?178:250):sc.k==='spis'?(ph?172:320):(ph?132:218),D=ph&&sc.k==='rozdzial'?[0,16,32,48,60]:ph&&sc.k==='spis'?[0,20,40,56]:[0],N=22,M=TE.maska(TE.rys(sc.o,66,tePal(t),{lq:1,k:1,pad:0}),N),lx=Math.min.apply(0,I.map(function(q){return q[0]}));
  function hit(x,y,w,h,dd){var p=ph?9:16;for(i=0;i<I.length;i++){var q=I[i],mv=q[1]>=lt-6?dd:0,l=q[0]-p,r=q[2]+p,u=q[1]+mv-p*.7,v=q[3]+mv+p*.7;if(l>x+w||r<x||u>y+h||v<y)continue;var c0=Math.max(0,Math.floor((l-x)/w*N)),c1=Math.min(N-1,Math.floor((r-x)/w*N)),r0=Math.max(0,Math.floor((u-y)/h*N)),r1=Math.min(N-1,Math.floor((v-y)/h*N)),e,f;for(f=r0;f<=r1;f++)for(e=c0;e<=c1;e++)if(M[f*N+e])return true}return false}
  D.forEach(function(dd){var H=H0+dd,yb=H-(ph?22:26),yt=pl[1]+(ph?8:12),s;for(s=mx;s>54;s-=6){var w=a>1.25?s*Math.min(1.42,a*.9):s*a,h=w/a;if(h>yb-yt)continue;
      var XS=[[vw-(ph?12:Math.max(24,(vw-1240)/2+24))-w,0]];if(!ph&&lx>300)XS.push([Math.max(18,Math.min(lx-w-34,(lx-w)/2+Math.max(0,(vw-1180)/8))),14]);if(!ph&&vw<1040)XS.push([vw-w-40,2]);
      for(j=0;j<XS.length;j++)for(var yy=yb-h;yy>=yt;yy-=10){if(hit(XS[j][0],yy,w,h,dd))continue;var v=Math.sqrt(w*h)-dd*.5-(yb-h-yy)*.06+XS[j][1];if(!best||v>best.v)best={v:v,x:XS[j][0],y:yy,w:w,h:h,d:dd};break}}});
  if(!best){wyOff();WYKEY='';return}
  if(best.d)lead.style.paddingTop=(parseFloat(getComputedStyle(lead).paddingTop)+best.d)+'px';
  var key=['pop',sc.o,t,Math.round(best.w),Math.round(best.x),Math.round(best.y)].join('|');if(WYST&&WYKEY===key&&WYST.root.parentNode===b.lastChild){WYST.postep(sc.p,sc.m);return}
  wyOff();WYKEY=key;WYST=new TE.Pop(b.lastChild,best,sc.o,tePal(t),{still:still||WYCALM,cicho:sc.k==='pytanie'});WYST.postep(sc.p,sc.m)}
function wyOff(){if(WYST){if(!WYST.ready)WYST.dead=1;if(WYST.root.parentNode)WYST.root.parentNode.removeChild(WYST.root);if(WYST.dead){Object.keys(WYMEM).forEach(function(k){if(WYMEM[k]===WYST){delete WYMEM[k];WYML=WYML.filter(function(x){return x!==k})}})}WYST=null}}
function wyFit(still){var b=WYB;if(!b||!b.parentNode)return;var lead=b.parentNode,sc=wyScena(),r;lead.style.paddingTop='';lead.classList.toggle('te-okno',!!sc.s);
  r=lead.getBoundingClientRect();WYW=document.documentElement.clientWidth;b.style.left=(-r.left)+'px';b.style.width=WYW+'px';b.style.top=(-(r.top+window.scrollY))+'px';
  try{if(sc.s)wyPlakat(lead,sc,still);else wyPop(lead,sc,still)}catch(e){if(window.console)console.warn('wystrój:',e)}
  wyRampa(b,sc);WYP.sy=-1;wyDrift();WYSC=Math.max(8,lead.getBoundingClientRect().bottom+window.scrollY-74);wyOko()}
/* rampa: światełka w ząbkach falbanki – tyle zapalonych, ile już umiesz (limonka) i ile czeka na powtórkę (bursztyn) */
function wyRampa(b,sc){var f=b.querySelector('.wyr');if(!f)return;var w=parseFloat(getComputedStyle(b).getPropertyValue('--sc'))||28,n=Math.ceil(WYW/w),p=sc.p||0,m=sc.m||0,a=p>0?Math.max(1,Math.round(p*n)):0,c=m>0?Math.max(1,Math.round(m*n)):0;if(p>=.999)a=n;f.style.setProperty('--a',a);f.style.setProperty('--b',Math.min(n,a+c))}
/* gdy plakat zniknie z ekranu, wszystko w nim staje */
var WYIO=('IntersectionObserver' in window)?new IntersectionObserver(function(e){e.forEach(function(x){x.target.classList.toggle('te-spi',!x.isIntersecting)})}):null;
function wyOko(){if(WYIO&&WYB){WYIO.disconnect();WYIO.observe(WYB)}}
/* po doczytaniu krojów pisma wiersze mogą się ułożyć inaczej – przelicz (bez zmian = nic się nie rysuje) */
function wyCheck(){if(WYB&&WYB.parentNode)wyFit(true)}
function wyTiles(){var tl=$('.tiles',app);if(!tl)return;var sel=$('.tile[aria-pressed="true"]',tl);tl.scrollLeft=WYTL;
  if(sel&&tl.scrollWidth>tl.clientWidth+2){var a=tl.getBoundingClientRect(),c=sel.getBoundingClientRect();if(c.left<a.left+12)tl.scrollLeft+=c.left-a.left-18;else if(c.right>a.right-12)tl.scrollLeft+=c.right-a.right+18}
  WYTL=tl.scrollLeft;tl.addEventListener('scroll',function(){WYTL=tl.scrollLeft},{passive:true})}
/* głębia: przy przewijaniu dalsze plany zostają w tyle; za kursorem (albo przechyłem telefonu) idą sprężyście, papier ma ciężar */
function wyDrift(){if(WYCALM||!WYST)return;var y=Math.max(0,Math.min(window.scrollY||0,WYSC+160));if(y!==WYP.sy){WYP.sy=y;WYST.pose(WYP.x,WYP.y,y)}}
function wyPar(){WYP.q=0;if(WYCALM||!WYST)return;var k=.035,c=.80;WYP.vx=(WYP.vx+(WYP.tx-WYP.x)*k)*c;WYP.vy=(WYP.vy+(WYP.ty-WYP.y)*k)*c;WYP.x+=WYP.vx;WYP.y+=WYP.vy;WYST.pose(WYP.x,WYP.y,Math.max(0,WYP.sy));
  if(Math.abs(WYP.tx-WYP.x)+Math.abs(WYP.ty-WYP.y)+Math.abs(WYP.vx)+Math.abs(WYP.vy)>.08)WYP.q=requestAnimationFrame(wyPar)}
function wyKu(x,y){WYP.tx=x;WYP.ty=y;if(!WYP.q&&WYST&&(window.scrollY||0)<WYSC)WYP.q=requestAnimationFrame(wyPar)}
function wyScroll(){var y=window.scrollY||0,s=y>WYSC,o=y>6,H=document.documentElement;if(s!==wyScroll.s){wyScroll.s=s;H.classList.toggle('scrolled',s)}if(o!==wyScroll.o){wyScroll.o=o;H.classList.toggle('offtop',o)}wyDrift()}
function dress(still){var lead=$('.lead',app),t=wyT(),mt=document.querySelector('meta[name="theme-color"]'),A=tePal(t);WYB=null;WYSC=8;
  document.documentElement.classList.toggle('noband',!lead);
  if(mt)mt.setAttribute('content',TE.rgb(lead?A[7]:A[8]));
  if(lead){var full=!lead.previousElementSibling&&!lead.classList.contains('bzh')&&!lead.classList.contains('wres');
    lead.classList.add(full?'pst':'pst-c');
    var b=document.createElement('div');b.className='wyc';b.setAttribute('aria-hidden','true');b.innerHTML='<div class="wyt"></div><div class="wyr"><i></i><b></b></div><div class="wyb"></div>';lead.insertBefore(b,lead.firstChild);WYB=b;wyFit(still)}
  else wyOff();
  wyTiles();wyMini();wyScroll()}
/* miniatury: <span class="te-mini" data-o="narząd" data-p="0–100" data-t="paleta"> – rysowane dopiero, gdy podjeżdżają pod ekran */
var WYMO=null;
function wyMini(){if(WYMO)WYMO.disconnect();var L=$$('.te-mini:not(.ok)');if(!L.length)return;var Q=[],run=0;
  function step(){run=0;var t=performance.now();while(Q.length){var e=Q.shift();if(e.isConnected&&!e.classList.contains('ok')){e.classList.add('ok');try{TE.mini(e,e.getAttribute('data-o'),+e.getAttribute('data-p')||0,tePal(e.getAttribute('data-t')||wyT()),e.getAttribute('data-k'))}catch(x){}}if(performance.now()-t>7)break}if(Q.length&&!run)run=requestAnimationFrame(step)}
  if(!('IntersectionObserver' in window)){Q=L;step();return}
  WYMO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){WYMO.unobserve(e.target);Q.push(e.target)}});if(Q.length&&!run)run=requestAnimationFrame(step)},{rootMargin:'260px 0px'});L.forEach(function(e){WYMO.observe(e)})}
window.addEventListener('scroll',wyScroll,{passive:true});
if(WYFINE&&!WYCALM)window.addEventListener('pointermove',function(e){if(!WYST||e.pointerType==='touch')return;var H=document.documentElement;wyKu((e.clientX/H.clientWidth-.5)*34,(e.clientY/H.clientHeight-.5)*22)},{passive:true});
/* przechył telefonu: tam, gdzie przeglądarka daje go bez pytania (Android); na iPhonie prosimy dopiero, gdy ktoś sam stuknie w scenę */
if(!WYCALM&&!WYFINE&&'DeviceOrientationEvent' in window){(function(){var b0=null,g0=null,on=0;function h(e){if(e.beta==null||e.gamma==null)return;if(b0===null){b0=e.beta;g0=e.gamma}b0+=(e.beta-b0)*.02;g0+=(e.gamma-g0)*.02;wyKu(Math.max(-17,Math.min(17,(e.gamma-g0)*1.1)),Math.max(-11,Math.min(11,(e.beta-b0)*.7)))}
  function start(){if(on)return;on=1;window.addEventListener('deviceorientation',h,{passive:true})}
  if(typeof DeviceOrientationEvent.requestPermission!=='function')start();WYP.prosba=function(){if(on||WYP.pyt||typeof DeviceOrientationEvent.requestPermission!=='function')return;WYP.pyt=1;try{DeviceOrientationEvent.requestPermission().then(function(r){if(r==='granted')start()},function(){})}catch(e){}}})()}
window.addEventListener('resize',function(){clearTimeout(WYR);WYR=setTimeout(function(){if(document.documentElement.clientWidth!==WYW||!WYST)wyFit(true);wyScroll()},140)});
if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',function(){clearTimeout(wyCheck.t);wyCheck.t=setTimeout(wyCheck,60)});
