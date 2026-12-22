// same gwiozdy z nagłówków pytań na jednym arkuszu: WER=W node dod/W/narz/gwiozdy.js WYJ.png "id,id,…" [postęp]
const chromium=require('playwright')[process.env.WK?'webkit':'chromium'];const path=require('path');const fs=require('fs');
const SITE=path.resolve(__dirname,'../../../out/'+(process.env.WER||'W')+'/site/index.html');
(async()=>{const [out,ids,pp]=process.argv.slice(2);const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:820,height:1180},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'reduce'}),pg=await ctx.newPage();
 pg.on('pageerror',e=>console.log('BŁĄD',e.message));
 await pg.addInitScript(()=>{['naczyniarum','brzuszek'].forEach(x=>localStorage.setItem(x+':lang','la'))});
 await pg.goto('file://'+SITE+'#bazum-pok');await pg.waitForTimeout(500);const T=[];
 for(const id of ids.split(',')){await pg.evaluate(i=>{location.hash='bazum/'+i},id);await pg.waitForTimeout(260);
  const r=await pg.evaluate(()=>{const s=document.querySelector('.wyc .w-sun');if(!s)return null;const r=s.getBoundingClientRect();return {x:r.left,y:r.top,width:r.width,height:r.height,c:document.querySelector('.wyc').className}});
  if(!r){console.log(id,'brak gwiozdy');continue}const f=out.replace('.png','_'+id+'.png');await pg.screenshot({path:f,clip:{x:Math.max(0,r.x-4),y:Math.max(0,r.y-4),width:r.width+8,height:r.height+30}});T.push([id,f,r.c])}
 await b.close();fs.writeFileSync(out.replace('.png','.json'),JSON.stringify(T))})();
