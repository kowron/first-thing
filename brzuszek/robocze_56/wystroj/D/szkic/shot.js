// node shot.js plik.html wyjscie.png szer wys [skala]
const {chromium}=require('playwright');const path=require('path');
(async()=>{const [f,out,w,h,s]=process.argv.slice(2);const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:+w,height:+h},deviceScaleFactor:+(s||1)})).newPage();
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CON',m.text())});
await p.goto('file://'+path.resolve(f));await p.waitForTimeout(250);await p.screenshot({path:out});await b.close()})();
