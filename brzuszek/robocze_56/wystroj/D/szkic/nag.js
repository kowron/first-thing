// klatki nagrody: node nag.js KAT tel|kom pytanie t1,t2,…
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const [out,k,id,ts]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const z={tel:[390,844,2,true],kom:[1280,860,1,false]}[k];
const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3]}),p=await ctx.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(id=>{['naczyniarum','brzuszek'].forEach(x=>{localStorage.setItem(x+':lang','la');if(!localStorage.getItem('nagrodaTest')){localStorage.setItem(x+':bazum:v1',JSON.stringify({u:{},p:{[id]:1},last:null,ls:{},sys:null,ord:'k'}))}});localStorage.setItem('nagrodaTest','1')},id);
await p.goto('file://'+path.resolve(__dirname,'../site/index.html')+'#bazum/'+id);await p.waitForTimeout(1300);if(k==='tel'){await p.evaluate(()=>window.scrollTo(0,560));await p.waitForTimeout(400)}
await p.screenshot({path:path.join(out,k+'_n0.png')});
await p.evaluate(()=>{document.querySelector('[data-act=bzu]').click();document.getAnimations().forEach(a=>{const e=a.effect&&a.effect.target;if(e&&e.closest&&e.closest('.nag'))a.pause()})});
let i=1;for(const t of ts.split(',')){await p.evaluate(t=>{document.getAnimations().forEach(a=>{const e=a.effect&&a.effect.target;if(e&&e.closest&&e.closest('.nag'))a.currentTime=t})},+t);await p.screenshot({path:path.join(out,k+'_n'+(i++)+'.png')})}
await b.close()})();
