// moment nagrody klatka po klatce: WER=W node dod/W/narz/nag.js KAT pytanie stan(zwykly|dzial|wiaderko) "tel,kom" "600,1200,1800"  [CIEMNO nic]
const chromium=require('playwright')[process.env.WK?'webkit':'chromium'];const path=require('path');const fs=require('fs');
const SITE=path.resolve(__dirname,'../../../out/'+(process.env.WER||'W')+'/site/index.html');const html=fs.readFileSync(SITE,'utf8');
function wyjmij(z){let i=html.indexOf(z);i=html.indexOf('{',i);let d=0,q=false,j=i;for(;j<html.length;j++){const c=html[j];if(q){if(c==='\\')j++;else if(c==='"')q=false}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'){d--;if(!d)break}}return JSON.parse(html.slice(i,j+1).replace(/<\\\//g,'</'))}
const SZ={tel:[390,844,2,true],telS:[390,800,1,true],tel1:[390,844,1,true],w320:[320,568,2,true],tab:[820,1180,1,true],kom:[1280,860,1.25,false],kom1:[1280,860,1,false]};
(async()=>{const [out,id,stan,sz,czasy]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const B=wyjmij('BZD={'),u={},p={},C={};B.cats.forEach(c=>C[c.id]=c);const Q=B.q.find(q=>q.id===id);const T0=Date.now()-864e5*3;
 B.q.forEach((q,i)=>{const r=(i*7919%97)/97;if(q.id===id){p[id]=T0;return}if(stan==='wiaderko'&&C[q.cat].sys===C[Q.cat].sys)u[q.id]=T0;else if(stan==='dzial'&&q.cat===Q.cat)u[q.id]=T0;else if(r<.4)u[q.id]=T0;else if(r<.5)p[q.id]=T0});
 const b=await chromium.launch();
 for(const k of sz.split(',')){const z=SZ[k],ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3],reducedMotion:process.env.RM?'reduce':'no-preference'}),pg=await ctx.newPage();
  pg.on('pageerror',e=>console.log(k,'BŁĄD',e.message));pg.on('console',m=>{if(m.type()==='error')console.log(k,'konsola',m.text().slice(0,200))});
  await pg.addInitScript(([u,p])=>{if(sessionStorage.getItem('x'))return;sessionStorage.setItem('x',1);['naczyniarum','brzuszek'].forEach(x=>{localStorage.setItem(x+':lang','la');localStorage.setItem(x+':bazum:v1',JSON.stringify({u,p,last:null,ls:{},sys:null,ord:'k'}))})},[u,p]);
  await pg.goto('file://'+SITE+'#bazum/'+id);await pg.waitForTimeout(1500);if(process.env.Y)await pg.evaluate(y=>scrollTo(0,y),+process.env.Y);
  /* czas animacji zatrzymywany i przewijany, żeby klatki były dokładne */
  await pg.click('.bzact .bzu');await pg.waitForTimeout(30);
  for(const t of czasy.split(',')){await pg.evaluate(t=>{document.getAnimations({subtree:true}).forEach(a=>{const e=a.effect&&a.effect.target;if(e&&e.closest&&e.closest('.nag,.toast,.w-dyp')){a.pause();a.currentTime=+t}})},t);await pg.waitForTimeout(60);await pg.screenshot({path:path.join(out,k+'_'+stan+'_'+t+'.png')})}
  await ctx.close()}
 await b.close()})();
