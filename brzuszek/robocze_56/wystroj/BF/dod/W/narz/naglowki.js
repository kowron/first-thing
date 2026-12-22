// nagłówki działów na liście, jeden pod drugim: WER=W node dod/W/narz/naglowki.js KAT "320,390,820,1280" [postęp]
const chromium=require('playwright')[process.env.WK?'webkit':'chromium'];const path=require('path');const fs=require('fs');
const SITE=path.resolve(__dirname,'../../../out/'+(process.env.WER||'W')+'/site/index.html');
(async()=>{const [out,sz]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();
 for(const w of sz.split(',').map(Number)){const ctx=await b.newContext({viewport:{width:w,height:900},deviceScaleFactor:w<700?2:1,isMobile:w<900,hasTouch:w<900,reducedMotion:'reduce'}),pg=await ctx.newPage();pg.on('pageerror',e=>console.log('BŁĄD',e.message));
  await pg.addInitScript(()=>{['naczyniarum','brzuszek'].forEach(x=>localStorage.setItem(x+':lang','la'))});await pg.goto('file://'+SITE+'#bazum-pok');await pg.waitForTimeout(500);
  await pg.evaluate(()=>{const u={},p={};BZ_=0},0).catch(()=>{});
  for(const s of ['pok','mp']){await pg.evaluate(s=>{location.hash='bazum-'+s},s);await pg.waitForTimeout(500);const n=await pg.$$eval('.lsec',x=>x.length);
   for(let i=0;i<n;i++){const r=await pg.evaluate(i=>{const e=document.querySelectorAll('.lsec')[i];scrollTo(0,e.getBoundingClientRect().top+scrollY-200);const r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width}},i);await pg.waitForTimeout(60);await pg.screenshot({path:path.join(out,w+'_'+s+i+'.png'),clip:{x:Math.max(0,r.x-16),y:r.y-24,width:Math.min(w,r.w+32),height:150}})}}
  await ctx.close()}await b.close()})();
