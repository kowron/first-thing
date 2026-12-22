// klatki nagrody: node gen/nag.js KAT tel|kom idPytania t1,t2,…  (animacje zatrzymane w podanych chwilach)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const [out,k,id,ts,frac]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const z={tel:[390,844,2,true],kom:[1280,860,1.25,false]}[k];
const html=fs.readFileSync(path.resolve(__dirname,'../site/index.html'),'utf8');let i=html.indexOf('BZD={');i=html.indexOf('{',i);let d=0,q=false,j=i;for(;j<html.length;j++){const c=html[j];if(q){if(c==='\\')j++;else if(c==='"')q=false}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'){d--;if(!d)break}}
const B=JSON.parse(html.slice(i,j+1).replace(/<\\\//g,'</')),u={},p0={};B.q.forEach((x,i)=>{const r=(i*7919%97)/97;if(r<+(frac||.4))u[x.id]=1;else if(r<+(frac||.4)+.14)p0[x.id]=1});delete u[id];p0[id]=1;
const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3]}),p=await ctx.newPage();p.on('pageerror',e=>console.log('BŁĄD',e.message));p.on('console',m=>{if(m.type()==='error')console.log('konsola',m.text().slice(0,200))});
await p.addInitScript(([u,p0])=>{if(!sessionStorage.getItem('x')){sessionStorage.setItem('x','1');['naczyniarum','brzuszek'].forEach(x=>{localStorage.setItem(x+':lang','la');localStorage.setItem(x+':bazum:v1',JSON.stringify({u,p:p0,last:null,ls:{},sys:null,ord:'k'}))})}},[u,p0]);
await p.goto('file://'+path.resolve(__dirname,'../site/index.html')+'#bazum/'+id);await p.waitForTimeout(1300);if(k==='tel'){await p.evaluate(()=>window.scrollTo(0,560));await p.waitForTimeout(400)}
await p.evaluate(()=>{document.querySelector('[data-act=bzu]').click();document.getAnimations().forEach(a=>{const e=a.effect&&a.effect.target;if(e&&e.closest&&e.closest('.nag'))a.pause()})});
let n=0;for(const t of ts.split(',')){await p.evaluate(t=>{document.getAnimations().forEach(a=>{const e=a.effect&&a.effect.target;if(e&&e.closest&&e.closest('.nag'))a.currentTime=t})},+t);await p.waitForTimeout(40);await p.screenshot({path:path.join(out,k+'_'+id+'_'+(n++)+'.png')})}
await b.close()})();
