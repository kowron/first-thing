// dodatkowe zrzuty: spis z postępem, nagroda (klatki), wejście plakatu (klatki)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const out=path.resolve(__dirname,'../zrzuty'),html=fs.readFileSync(path.resolve(__dirname,'../site/index.html'),'utf8');
function ntd(){let i=html.indexOf('NTD={"ch"');i=html.indexOf('{',i);let d=0,q=false,j=i;for(;j<html.length;j++){const c=html[j];if(q){if(c==='\\')j++;else if(c==='"')q=false}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'){d--;if(!d)break}}return JSON.parse(html.slice(i,j+1).replace(/<\\\//g,'</'))}
const N=ntd(),d={};N.ch.slice(0,5).forEach((c,i)=>{const n=[1,.55,.3,0,.75][i]*c.secs.length;c.secs.forEach((s,k)=>{if(k<n)d[c.id+'/'+s.id]={in:1,t:Date.now()}})});
(async()=>{const b=await chromium.launch();for(const [k,z] of [['tel',[390,844,2,true]],['kom',[1280,860,1,false]]]){const ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3]}),p=await ctx.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
 await p.addInitScript(d=>{['naczyniarum','brzuszek'].forEach(x=>{localStorage.setItem(x+':lang','la');localStorage.setItem(x+':note:v1',JSON.stringify({v:1,d}))})},d);
 const u='file://'+path.resolve(__dirname,'../site/index.html');await p.goto(u+'#lacina');await p.waitForTimeout(500);await p.evaluate(()=>{location.hash='notatki'});await p.waitForTimeout(1500);await p.screenshot({path:out+'/'+k+'_22_spis-z-postepem.png'});
 // wejście plakatów
 for(const h of ['bazum-pok','bazum-mp']){await p.evaluate(()=>{location.hash='lacina'});await p.waitForTimeout(500);await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(50);let i=0;
  for(const t of [430,610,720,900]){await p.evaluate(t=>{document.getAnimations().forEach(a=>{const e=a.effect&&a.effect.target;if(!e||!e.closest)return;if(a.animationName==='ww-in'){a.pause();a.currentTime=t}else if(a.animationName==='rise')a.finish()})},t);await p.waitForTimeout(60);await p.screenshot({path:__dirname+'/f/'+k+'_'+h+'_'+(i++)+'.png'})}}
 await ctx.close()}await b.close()})();
