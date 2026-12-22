// node render.js WEJŚCIE.(svg|html) WYJŚCIE.png [szer] [wys] [skala] [tło] [silnik]
// szybki podgląd pojedynczego rysunku
const pw=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const [f,out,w,h,s,bg,eng]=process.argv.slice(2);
const b=await pw[eng||'chromium'].launch();
const p=await (await b.newContext({viewport:{width:+(w||320),height:+(h||360)},deviceScaleFactor:+(s||3)})).newPage();
p.on('pageerror',e=>console.log('BŁĄD',e.message));p.on('console',m=>{if(m.type()==='error')console.log('konsola:',m.text())});
if(f.endsWith('.html'))await p.goto('file://'+path.resolve(f));
else await p.setContent('<style>html,body{margin:0;background:'+(bg||'#fff')+'}svg{display:block;width:100vw;height:100vh}</style>'+fs.readFileSync(f,'utf8'));
await p.waitForTimeout(250);await p.screenshot({path:out});await b.close()})();
