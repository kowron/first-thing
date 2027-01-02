const {chromium}=require('playwright');const P='file:///tmp/claude-0/s/560123589124/scratchpad/nerw/strona_final/index.html';
let zle=0;const t=(n,w)=>{if(!w)zle++;console.log(w?'ok  ':'ŹLE ',n)};
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1280,height:800},hasTouch:true});const p=await c.newPage();
p.on('pageerror',e=>t('błąd: '+e.message,false));p.on('console',m=>m.type()==='error'&&t('konsola: '+m.text(),false));
const wid=s=>p.locator(s+':visible').count().then(n=>n>0),zap=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('nerwowy-wym')||'{}')),w=ms=>p.waitForTimeout(ms),tap=async s=>{await p.locator(s+':visible').first().tap();await w(380)};
const po='[data-wym=pokaz]',T='[data-wym=ocena][data-v="1"]',N='[data-wym=ocena][data-v="0"]',tyt=()=>p.locator('#wym-tytul').textContent();
await p.goto(P);await tap('#z-wymienianka');t('Baza schowana',!(await wid('#p-baza'))&&await wid('.wym-lista'));
// sesja: część Ośrodkowy, 4 karty; pierwsza źle
await tap('[data-v="sec:osrodkowy"]');t('sesja chowa nagłówek',!(await wid('.naglowek')));t('adres sesji',p.url().endsWith('#wymienianka-sesja'));
t('nie da się ocenić przed odsłonięciem',!(await p.locator(T).count()));
const pierwsza=await tyt();await tap(po);await tap(N);t('po pomyłce: do powtórki',(await zap()).s['s-pp']==='m');
for(let i=0;i<3;i++){t('karta '+i+' inna niż pierwsza',(await tyt())!==pierwsza);await tap(po);await tap(T)}
t('pierwsza wróciła na koniec',(await tyt())===pierwsza&&await wid('.wym-wrocila'));
// przeładowanie w środku sesji
await p.reload();await w(500);t('po przeładowaniu ta sama karta',(await tyt())===pierwsza&&await wid('.wym-ses')&&!(await wid('.naglowek')));
await tap(po);await tap(N);let s=await zap();t('druga pomyłka → Nie umiem',!!s.z['s-pp']&&s.ses===null);t('po wyniku nie ma sesji',(await zap()).ses===null);t('wynik widać',await wid('.wym-bilans-sesji'));
t('nagroda za Głowa i szyja',(await p.locator('.wym-nagroda').textContent()).replace(/\u00a0/g,' ').includes('Głowa i szyja (Ośrodkowy): umiesz wszystko'));console.log('    ',(await p.locator('.wym-wynik').innerText()).replace(/\s+/g,' '));
await p.goBack();await w(400);t('systemowe wstecz: lista',await wid('.wym-lista')&&await wid('.naglowek'));t('kreska pod Wymienianką',await p.evaluate(()=>{const k=document.querySelector('.kreska').getBoundingClientRect(),z=document.querySelector('#z-wymienianka').getBoundingClientRect();return Math.abs(k.left+k.width/2-z.left-z.width/2)<3&&k.width>50}));
// Nie umiem: dobrze od razu → wychodzi
await tap('[data-v="Z"]');await tap(po);await tap(T);s=await zap();t('wyszła z Nie umiem',!s.z['s-pp']&&s.s['s-pp']==='k');
await tap('[data-wym=wyjdz]');t('przycisk Wróć do talii',await wid('.wym-lista'));t('komora pełna',await p.locator('.wym-talia .wym-komplet').count()>0);
// odsłanianie pojedyncze
await tap('.czesci [data-v="1"]');await tap('[data-v="card:t-luk"]');for(const i of [1,0])await tap(`.wym-szybka[data-v="${i}"]`);t('dwie odsłonięte, oceny jeszcze nie ma',await p.locator('.wym-odkryta').count()===2&&!(await p.locator(T).count()));
await tap('.wym-szybka[data-v="2"]');t('po ostatniej można ocenić',await wid(T));
await tap('[data-wym=wyjdz]');t('jedna karta nie zostawia przerwanej sesji',(await zap()).ses===null&&!(await wid('[data-wym=wroc]')));
// klawiatura
await tap('[data-v="deck:t-glowa"]');await p.keyboard.press('Space');await w(400);t('spacja pokazuje listę',await wid(T));await p.keyboard.press('ArrowRight');await w(400);t('→ ocenia',(await zap()).s['t-twarz']==='k');
await p.keyboard.press('Escape');await w(400);t('Esc wychodzi',await wid('.wym-lista'));t('można wrócić',await wid('[data-wym=wroc]'));await tap('[data-v="card:t-luk"]');await tap('[data-wym=wyjdz]');t('podgląd jednej karty nie kasuje przerwanej',(await zap()).ses.label==='Głowa i szyja');await tap('[data-wym=wroc]');t('wrócona sesja: druga karta',(await tyt()).startsWith('Koło'));await p.goBack();await w(400);
// przegląd
await tap('[data-wym=plan]');t('przegląd',await p.locator('.wym-kratka').count()===10);await tap('.wym-kratka[data-v="o-tnos"]');t('opis kratki',(await p.locator('.wym-wskazana').innerText()).includes('Jama nosowa'));
await tap('.wym-wskazana .przejdz');t('karta z przeglądu',await wid('.wym-karta'));await tap('[data-wym=wyjdz]');t('wraca do przeglądu',await wid('.wym-plan'));await p.goBack();await w(300);t('wstecz do talii',await wid('.wym-lista'));
await tap('[data-wym=plan]');await tap('.wym-plan [data-wym=bz]');t('tylko z bazy',await p.locator('.wym-kratka').count()===8);await tap('.wym-plan [data-wym=bz]');await tap('#z-wymienianka');t('druga stukniecie w zakładkę zamyka przegląd',await wid('.wym-lista'));
// Baza nietknięta: otwarte pytanie, przejście do Wymienianki i powrót
await tap('#z-baza');t('Baza wraca',await wid('#p-baza .lista')&&!(await wid('#p-wymienianka')));await tap('#p-baza [data-pytanie]');t('pytanie otwarte',await wid('#w-pytanie'));
await p.evaluate(()=>scrollTo(0,0));await tap('#z-wymienianka');await tap('[data-v="all"]');await p.goBack();await w(400);t('wstecz z sesji zostaje w Wymieniance',await wid('.wym-lista')&&!(await wid('#p-baza')));
await tap('#z-baza');t('pytanie dalej otwarte',await wid('#w-pytanie'));await p.evaluate(()=>scrollTo(0,0));await tap('#w-pytanie .wroc');t('lista Bazy',await wid('#w-lista'));
await tap('#z-atlas');t('Atlas pusty',await wid('#p-pusto')&&!(await wid('#p-wymienianka'))&&!(await wid('#p-baza')));
// zerowanie
await tap('#z-wymienianka');await tap('[data-wym=zeruj]');t('pierwsze stuknięcie nie kasuje',Object.keys((await zap()).s).length>0);await tap('[data-wym=zeruj]');t('drugie kasuje',Object.keys((await zap()).s).length===0);
t('klucz Bazy nietknięty',await p.evaluate(()=>localStorage.getItem('nerwowy-umiem'))===null);
// obrót w trakcie sesji
await w(400);await tap('[data-v="all"]');await p.setViewportSize({width:800,height:1280});await w(300);await tap('[data-wym=wyjdz]');t('po obrocie kreska dobra',await p.evaluate(()=>{const k=document.querySelector('.kreska').getBoundingClientRect(),z=document.querySelector('#z-wymienianka').getBoundingClientRect();return Math.abs(k.left+k.width/2-z.left-z.width/2)<3}));
t('część zapamiętana',(await zap()).cz===1);await tap('.czesci [data-v="0"]');
// cele dotykowe i szerokość
for(const [sz,wy] of [[1280,800],[800,1280],[390,844],[844,390],[360,640],[1024,690]]){await p.setViewportSize({width:sz,height:wy});
 for(const [n,otw] of [['lista',null],['plan','[data-wym=plan]'],['karta','[data-v="deck:z-glowa"]']]){if(otw)await tap(otw);if(n==='karta')await tap(po);
  const r=await p.evaluate(()=>{const m=[...document.querySelectorAll('#p-wymienianka button')].filter(e=>e.offsetWidth&&!e.disabled).map(e=>[e.className||e.dataset.wym,e.offsetWidth,e.offsetHeight]).filter(x=>x[1]<44||x[2]<44);return {m,s:document.documentElement.scrollWidth-innerWidth}});
  t(`${sz}×${wy} ${n}: cele ≥44, bez przewijania w bok`+(r.m.length||r.s>0?' '+JSON.stringify(r):''),!r.m.length&&r.s<=0);if(otw)await tap('[data-wym=wyjdz]')}}
console.log(zle?`NIEUDANE: ${zle}`:'WSZYSTKO OK');await b.close()})();
