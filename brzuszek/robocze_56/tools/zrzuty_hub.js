// node tools/zrzuty_hub.js PLIK_index.html KATALOG_WYJŚCIA – strona wstępna Ciałka na telefonie, tablecie i komputerze (cała strona + pierwszy ekran)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const [f,out]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();const errs=[];
await Promise.all([['mini',320,640,2,true],['tel',390,844,2,true],['tab',820,1180,1,true],['kom',1440,900,1,false],['wide',1920,1080,1,false]].map(async([k,w,h,d,m])=>{const p=await (await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:d,isMobile:m,hasTouch:m})).newPage();p.on('pageerror',e=>errs.push(k+': '+e.message));
 await p.goto('file://'+path.resolve(f));await p.waitForTimeout(2200);await p.screenshot({path:path.join(out,k+'_ekran.png')});await p.screenshot({path:path.join(out,k+'_cala.png'),fullPage:true});
 const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(ov>0)errs.push(k+': przewijanie w bok '+ov);await p.close()}));
console.log('błędy:',errs.length,errs.slice(0,5));await b.close()})();
