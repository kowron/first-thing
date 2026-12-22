// klatki przejścia: WER=W node dod/W/narz/ruch.js KAT "tel1" "hash początkowy" "js kliknięcia" "0,80,160,300,600"
const chromium=require('playwright')[process.env.WK?'webkit':'chromium'];const path=require('path');const fs=require('fs');
const SITE=path.resolve(__dirname,'../../../out/'+(process.env.WER||'W')+'/site/index.html');
const SZ={tel1:[390,844,1,true],kom1:[1280,860,1,false],tab:[820,1180,1,true]};
(async()=>{const [out,k,h,js,cz]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const b=await chromium.launch(),z=SZ[k],ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3]}),pg=await ctx.newPage();
 pg.on('pageerror',e=>console.log('BŁĄD',e.message));pg.on('console',m=>{if(m.type()==='error')console.log('konsola',m.text().slice(0,200))});
 await pg.addInitScript(()=>{['naczyniarum','brzuszek'].forEach(x=>localStorage.setItem(x+':lang','la'))});
 await pg.goto('file://'+SITE+'#'+h);await pg.waitForTimeout(1800);
 await pg.evaluate(j=>{const $=(s,r)=>(r||document).querySelector(s);eval(j);return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},js);
 for(const t of cz.split(',')){await pg.evaluate(t=>{document.getAnimations().forEach(a=>{const n=a.animationName||'';if(/sway|lfsway/.test(n))return;a.pause();a.currentTime=+t})},t);await pg.waitForTimeout(50);await pg.screenshot({path:path.join(out,k+'_'+t+'.png')})}
 await b.close()})();
