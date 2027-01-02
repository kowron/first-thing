// szybkie zrzuty do oceny: node gen/foto.js KATALOG "hash1,hash2" "tel,kom" [postęp 0..1] [arkusz.png]
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const html=fs.readFileSync(path.resolve(__dirname,'../out/'+(process.env.WER||'B')+'/site/index.html'),'utf8');
function wyjmij(z){let i=html.indexOf(z);i=html.indexOf('{',i);let d=0,q=false,j=i;for(;j<html.length;j++){const c=html[j];if(q){if(c==='\\')j++;else if(c==='"')q=false}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'){d--;if(!d)break}}return JSON.parse(html.slice(i,j+1).replace(/<\\\//g,'</'))}
(async()=>{const [out,hs,sz,pp]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const v=+pp||0;
 const SZ={tel:[390,844,2,true],w320:[320,640,2,true],w430:[430,932,2,true],tab:[820,1180,1.5,true],lap:[1180,820,1.25,false],kom:[1280,860,1.25,false],w1440:[1440,900,1,false]};
 const N=wyjmij('NTD={"ch"'),B=wyjmij('BZD={'),nd={},u={},p={};
 N.ch.forEach((c,i)=>{const f=[1,.55,.3,.1,.8][i%5]*(v>0?1:0);c.secs.forEach((s,k)=>{if(k<f*c.secs.length)nd[c.id+'/'+s.id]={in:1,t:1}})});
 B.q.forEach((q,i)=>{const r=(i*7919%97)/97;if(r<v)u[q.id]=1;else if(r<v+.12&&v>0)p[q.id]=1});
 const b=await chromium.launch();
 for(const k of sz.split(',')){const z=SZ[k],ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3]}),pg=await ctx.newPage();
  pg.on('pageerror',e=>console.log(k,'BŁĄD',e.message));pg.on('console',m=>{if(m.type()==='error')console.log(k,'konsola',m.text().slice(0,200))});
  await pg.addInitScript(([nd,u,p])=>{['naczyniarum','brzuszek'].forEach(x=>{localStorage.setItem(x+':lang','la');localStorage.setItem(x+':note:v1',JSON.stringify({v:1,d:nd}));localStorage.setItem(x+':bazum:v1',JSON.stringify({u,p,last:null,ls:{},sys:null,ord:'k'}));localStorage.removeItem(x+':note:last')})},[nd,u,p]);
  await pg.goto('file://'+path.resolve(__dirname,'../out/'+(process.env.WER||'B')+'/site/index.html')+'#lacina');await pg.waitForTimeout(300);
  for(const h of hs.split(',')){await pg.evaluate(()=>{['naczyniarum','brzuszek'].forEach(x=>localStorage.removeItem(x+':note:last'))});await pg.evaluate(h=>{location.hash=h},h);await pg.waitForTimeout(1500);
   await pg.screenshot({path:path.join(out,k+'_'+h.replace(/\//g,'-')+'.png')})}
  await ctx.close()}
 await b.close()})();
