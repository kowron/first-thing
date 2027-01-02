const {chromium}=require('/opt/node22/lib/node_modules/playwright');const U='file:///tmp/claude-0/s/560123589124/scratchpad/nerw/strona_final/';
let zle=0;const ok=(n,w,x)=>{if(!w)zle++;console.log((w?'ok  ':'ŹLE ')+n+(x!==undefined?'  '+JSON.stringify(x):''))};
(async()=>{const b=await chromium.launch();
for(const plik of ['index.html','wzornik.html'])for(const [w,h] of [[360,740],[390,844],[430,932],[699,900],[700,1000],[768,1024],[800,1280],[834,1194],[999,700],[1000,700],[1024,768],[1180,820],[1280,800],[1440,900],[1920,1080],[844,390]]){
 const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true});const p=await c.newPage();const bl=[];p.on('pageerror',e=>bl.push(e.message));p.on('console',m=>m.type()==='error'&&bl.push(m.text()));p.on('request',r=>{if(!/^(data|file):/.test(r.url()))bl.push(r.url())});
 await p.goto(U+plik);await p.evaluate(()=>document.fonts.ready);
 const spr=()=>p.evaluate(()=>{const wid=e=>e.getClientRects().length;
  return {szer:document.documentElement.scrollWidth-innerWidth,male:[...new Set([...document.querySelectorAll('button,a,.szukaj')].filter(e=>wid(e)&&(e.getBoundingClientRect().height<43.5||e.getBoundingClientRect().width<43.5)).map(e=>e.className+'#'+e.id+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)))].slice(0,4),
  wyst:[...document.querySelectorAll('.pasek *,.zakladki *,.pytanie *,.karta *,.znaki *')].filter(e=>{const r=e.getBoundingClientRect();return wid(e)&&!e.closest('svg,.tabela')&&r.width&&(r.right>innerWidth-4||r.left<4)}).map(e=>e.className||e.tagName).slice(0,3),
  ucz:[...document.querySelectorAll('.pasek button,.znaki button,.postep p,.miodek p')].filter(e=>wid(e)&&e.scrollWidth>e.clientWidth+1).map(e=>e.className||e.textContent).slice(0,3)}});
 let r=await spr(),x='';
 if(plik==='index.html'){const g=await p.evaluate(()=>{const q=document.querySelector('#w-lista .pasek').getBoundingClientRect();return [Math.round(q.top),Math.round(q.height),getComputedStyle(document.documentElement).getPropertyValue('--pod-paskiem')]});
  await p.locator('[data-pytanie="08-14"]').tap();await p.waitForTimeout(450);const r2=await spr();const n=await p.evaluate(()=>{const a=document.querySelector('.kroki').getBoundingClientRect(),z=document.querySelector('.znaki').getBoundingClientRect(),w=document.querySelector('.wroc').getBoundingClientRect();return {nak:!(a.right<=z.left||a.bottom<=z.top)||w.right>a.left,y:Math.round(document.querySelector('.karta').getBoundingClientRect().top)}});
  x=JSON.stringify(g)+' otw '+JSON.stringify(n);ok(`${plik} ${w}x${h} otwarte`,r2.szer<=0&&!r2.male.length&&!r2.wyst.length&&!r2.ucz.length&&!n.nak,[r2,n])}
 ok(`${plik} ${w}x${h}`,r.szer<=0&&!r.male.length&&!r.wyst.length&&!r.ucz.length&&!bl.length,[r,x,bl]);await c.close()}
// działanie
const c=await b.newContext({viewport:{width:1280,height:800},hasTouch:true});const p=await c.newPage();p.on('pageerror',e=>ok('błąd '+e.message,false));await p.goto(U+'index.html');const f=s=>p.evaluate(s);const t=s=>p.locator(s).first().tap();
ok('liczby pytań',true,await f(()=>[...document.querySelectorAll('.czesci button')].map(x=>x.textContent)));
await t('[data-umiem="08-2"]');ok('umiem z listy',await f(()=>localStorage.getItem('nerwowy-umiem')==='["08-2"]'));
await f(()=>scrollTo(0,1500));await p.waitForTimeout(100);const y=await f(()=>scrollY);
await t('[data-pytanie="08-20"]');await p.waitForTimeout(450);ok('otwarcie',await f(()=>location.hash==='#pytanie-08-20'&&document.querySelector('.bez-odpowiedzi p').textContent==='Odpowiedź jeszcze nie jest napisana.'),await f(()=>document.querySelector('.ktore').textContent));
ok('spis pokazuje bieżące',await f(()=>{const a=document.querySelector('.spis [aria-current]').getBoundingClientRect();return a.top>90&&a.bottom<780}));
await t('[data-znak=powtorka]');ok('do powtórki',await f(()=>localStorage.getItem('nerwowy-powtorz')==='["08-20"]'));
await t('.wroc');await p.waitForTimeout(500);ok('powrót w to samo miejsce',Math.abs(await f(()=>scrollY)-y)<2,[y,await f(()=>scrollY)]);ok('wiersz ma pół koralika',await f(()=>document.querySelector('[data-umiem="08-20"]').closest('.pytanie').dataset.stan==='powtorka'),await f(()=>document.querySelector('.postep p').innerText));
await t('[data-pytanie="08-20"]');await t('[data-krok="1"]');await t('[data-krok="1"]');ok('następne ×2',await f(()=>location.hash==='#pytanie-08-22'));await t('[data-znak=umiem]');
await p.goBack();await p.waitForTimeout(400);ok('systemowe wstecz zamyka',await f(()=>!document.querySelector('#w-lista').hidden&&location.hash===''));ok('widać wiersz 08-22',await f(()=>{const r=document.querySelector('[data-umiem="08-22"]').getBoundingClientRect();return r.top>90&&r.bottom<800}));
await p.goForward();await p.waitForTimeout(300);ok('dalej otwiera znowu',await f(()=>!document.querySelector('#w-pytanie').hidden));
await p.reload();await p.waitForTimeout(300);ok('odświeżenie zostaje na pytaniu',await f(()=>document.querySelector('.tytul h2').textContent),await f(()=>document.querySelector('.tytul h2').textContent));
await t('#z-atlas');ok('atlas pusty',await f(()=>!document.querySelector('#p-pusto').hidden&&document.querySelector('#p-pusto p').textContent));await t('[data-zakladka]');await t('#z-baza');await p.waitForTimeout(400);ok('Baza drugi raz = lista',await f(()=>!document.querySelector('#w-lista').hidden));
await p.fill('.szukaj input','RDZENIOWY');ok('szukanie bez ogonków',true,await f(()=>[...document.querySelectorAll('.otworz')].map(x=>x.innerText)));await t('.otworz');await p.waitForTimeout(300);ok('kroki po trafieniach',true,await f(()=>document.querySelector('.ktore').textContent));await t('.wroc');await p.waitForTimeout(300);ok('szukanie zostaje',await f(()=>document.querySelector('.szukaj input').value==='RDZENIOWY'));
await p.fill('.szukaj input','spojowka');await t('.przejdz');ok('przejście do innej części',await f(()=>document.querySelectorAll('.pytanie').length===1));await p.fill('.szukaj input','zzz');await t('[data-wyczysc]');ok('czyszczenie',await f(()=>document.querySelectorAll('.pytanie').length===49));
await p.goto(U+'index.html');await p.waitForTimeout(200);ok('pamięta część i ostatnie pytanie',await f(()=>document.querySelector('[data-czesc="2"]').getAttribute('aria-pressed')==='true'));
await f(()=>{localStorage.setItem('nerwowy-umiem',JSON.stringify(NERWOWY.flatMap(c=>c.pytania.map(p=>p.id))))});await p.goto(U+'index.html?x');ok('cała baza',true,await f(()=>document.querySelector('.komplet')&&document.querySelector('.komplet').innerText));
ok('bez lat',!/2\d\/2\d|20[12]\d/.test(await f(()=>document.body.innerText+JSON.stringify(window.NERWOWY))));
await b.close();console.log('źle:',zle)})()
