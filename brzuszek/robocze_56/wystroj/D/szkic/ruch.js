// klatki wejścia i przewijania
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();for(const [k,z] of [['tel',[390,844,1,true]],['kom',[1280,860,1,false]]]){const ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3]}),p=await ctx.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{localStorage.setItem('naczyniarum:lang','la');localStorage.setItem('brzuszek:lang','la')});
for(const h of ['bazum-pok','bazum-mp']){await p.goto('file://'+path.resolve(__dirname,'../site/index.html')+'#lacina');await p.waitForTimeout(500);
await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(60);let i=0;for(const t of [140,480,640,860]){await p.evaluate(t=>{document.getAnimations().forEach(a=>{const e=a.effect&&a.effect.target;if(e&&e.closest&&e.closest('.wyc')&&a.animationName==='ww-in'){a.pause();a.currentTime=t}})},t);await p.screenshot({path:'r/'+k+'_'+h+'_e'+(i++)+'.png'})}
await p.evaluate(()=>document.getAnimations().forEach(a=>{if(a.animationName==='ww-in')a.finish()}));for(const y of [90,200]){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(250);await p.screenshot({path:'r/'+k+'_'+h+'_s'+y+'.png'})}}
await ctx.close()}await b.close()})();
