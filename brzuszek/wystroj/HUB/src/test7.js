// test: prawdziwy dotyk/klik w każdą z siedmiu rzeczy, licznik, karty, powrót, język – na serwerze http
const pw=require('playwright');const url=process.argv[2]||'http://127.0.0.1:8791/index.html';
(async()=>{for(const [eng,w,h,d] of (process.argv[3]==='webkit'?[['webkit',390,844,'dark'],['webkit',820,1180,'light'],['webkit',1180,820,'dark']]:[['chromium',390,844,'light'],['chromium',320,568,'light'],['chromium',1440,900,'light'],['chromium',1920,1080,'dark']])){
 const b=await pw[eng].launch();const m=w<1300&&h>w||w===1180;const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:m,hasTouch:m,colorScheme:d});const p=await c.newPage();const E=[];
 p.on('pageerror',e=>E.push('BŁĄD '+e.message));p.on('console',x=>{if(x.type()==='error')E.push('konsola: '+x.text().slice(0,120))});
 await p.goto(url);await p.waitForTimeout(1200);const wyn=[];
 for(const id of ['lampki','ksiezyc','komin','koled','sanki','okisc','gwiazda']){const el=p.locator('#'+id);await el.scrollIntoViewIfNeeded();await p.waitForTimeout(150);const r=await el.boundingBox();
  // co naprawdę leży pod palcem w środku elementu
  const pod=await p.evaluate(([x,y,id])=>{const e=document.elementFromPoint(x,y);return e&&(e.id||e.closest('[id]')?.id||e.className)},[r.x+r.width/2,Math.min(h-3,r.y+r.height/2),id]);
  if(m)await p.touchscreen.tap(r.x+r.width/2,Math.min(h-3,r.y+r.height/2));else await p.mouse.click(r.x+r.width/2,Math.min(h-3,r.y+r.height/2));await p.waitForTimeout(260);
  const ok=await p.evaluate(id=>(localStorage.getItem('cialko:niespodzianki')||'').includes(id),id);wyn.push(id+(ok?' ok':' NIE('+pod+')')+' '+Math.round(r.width)+'x'+Math.round(r.height))}
 const at=await p.evaluate(()=>!document.getElementById('atlas').hidden);await p.keyboard.press('Escape');await p.waitForTimeout(100);const at2=await p.evaluate(()=>document.getElementById('atlas').hidden);
 const lt=await p.evaluate(()=>[document.getElementById('szukajT').textContent,document.querySelectorAll('#szukaj .jest').length]);
 // karty i powrót
 const k=[];for(const id of ['konczyny','tulow','czaszka','serce','brzuszek']){await p.evaluate(()=>scrollTo(0,0));const a=p.locator('.card[data-id='+id+']');await a.scrollIntoViewIfNeeded();if(m)await a.tap();else await a.click();await p.waitForTimeout(700);
  const s=await p.evaluate(()=>[location.hash,document.title,getComputedStyle(document.getElementById('hub')).display,document.documentElement.classList.contains('mx-still'),(()=>{try{return document.getElementById('fr').contentDocument.title.slice(0,24)}catch(e){return 'x'}})()]);
  if(m)await p.locator('#back').tap();else await p.locator('#back').click();await p.waitForTimeout(250);const z=await p.evaluate(()=>[getComputedStyle(document.getElementById('hub')).display,document.documentElement.classList.contains('mx-still'),document.title]);k.push(s[0]+'|'+s[1]+'|'+s[2]+'|'+s[3]+'|'+s[4]+' -> '+z.join('|'))}
 // język
 await p.evaluate(()=>scrollTo(0,0));if(m)await p.locator('[data-lang=en]').tap();else await p.locator('[data-lang=en]').click();const la=await p.evaluate(()=>[localStorage.getItem('cialko:lang'),document.querySelector('[data-lang=en]').getAttribute('aria-pressed')]);
 const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
 console.log('##',eng,w+'x'+h,d,'\n  ',wyn.join(' · '),'\n   atlas',at,at2,JSON.stringify(lt),'język',la.join(),'przewijanie w bok',ov,'błędy',E.length,E.slice(0,4));if(w===390&&eng==='chromium')console.log('   '+k.join('\n   '));else console.log('   karty:',k.filter(x=>/none\|true.*-> flex\|false\|Ciałko/.test(x)).length+'/5');
 await b.close()}})();
