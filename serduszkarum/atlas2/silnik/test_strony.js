const {serwer,stop}=require('./serwer.js'),{chromium}=require('playwright');(async()=>{const port=await serwer(),b=await chromium.launch(),p=await b.newPage({viewport:{width:1440,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()==='error'&&er.push('k:'+m.text()));
await p.addInitScript(()=>{localStorage.setItem('naczyniarum:lang','la');localStorage.setItem('naczyniarum:mapa-tetnic:v2',JSON.stringify({x:{},mode:'auto',lab:'n',sel:'t-ramienna',quiz:0,qr:{},sys:'v',cam:[100,200,2]}))});
const P='/tmp/claude-0/s/560123589124/scratchpad/atlas56/podglad/';
await p.goto(`http://localhost:${port}/proba_site/index.html#notatki/naczynia`);await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>[...document.querySelectorAll('.ntatl')].map(e=>e.dataset.atlas).join(' ')));console.log(await p.evaluate(()=>[...document.querySelectorAll('.nts h2')].filter(h=>/ętnic/.test(h.textContent)&&!h.closest('.nts').querySelector('.nts-m .ntatl')).map(h=>h.textContent).join(' | ')));
const k=await p.$('.ntapp');if(k){await k.scrollIntoViewIfNeeded();await p.waitForTimeout(600);await k.screenshot({path:P+'k_karta.png'})}
const s=await p.$('.ntatl');await s.scrollIntoViewIfNeeded();await (await p.$('.nts:has(.ntatl)')).screenshot({path:P+'k_nota.png'}).catch(e=>console.log(e.message));
await p.click('.ntatl[data-atlas="t-pachowa"]');await p.waitForTimeout(900);const st=()=>p.evaluate(()=>{const s=__mapaTetnic.state();return JSON.stringify({t:s.t,sel:s.sel,open:s.open,stary:!!document.querySelector('.mt'),nowy:!!document.querySelector('.a2'),hist:history.length})});console.log('z notatki',await st());
await p.click('.a2-wroc');await p.waitForTimeout(500);console.log('po Wróć',await st(),await p.evaluate(()=>location.hash));
await p.click('#t-atlas');await p.waitForTimeout(900);console.log('z zakładki',await st());
await p.click('.a2-ukl [data-u=v]');await p.waitForTimeout(1500);console.log('żyły',await st(),await p.evaluate(()=>__mapaTetnic.stary.state().sys));await p.screenshot({path:P+'k_stary.png'});
await p.click('.mt [data-mt=sys][data-v=a]');await p.waitForTimeout(1200);console.log('tętnice',await st());
await p.goBack();await p.waitForTimeout(500);console.log('wstecz',await st(),await p.evaluate(()=>location.hash+' '+document.documentElement.className));
await p.click('#t-atlas');await p.waitForTimeout(700);await p.click('.a2-ukl [data-u=o]');await p.waitForTimeout(1500);console.log('oddechowy',await st(),await p.evaluate(()=>__mapaTetnic.stary.state().sys));await p.click('.mt [data-mt=close]');await p.waitForTimeout(500);await p.click('#t-atlas');await p.waitForTimeout(1200);console.log('znów (pamięta oddechowy)',await st(),await p.evaluate(()=>__mapaTetnic.stary.state().sys));
console.log('błędy',er);await b.close();stop()})().catch(e=>{console.error(e);process.exit(1)});
