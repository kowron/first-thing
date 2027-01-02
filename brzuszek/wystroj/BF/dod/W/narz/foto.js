// zrzuty części W: WER=W node dod/W/narz/foto.js KAT "hash[@scroll|@full],…" "tel,kom" [postęp: 0..1 | dzial:<cat> | caly:<sys> | all] [lang la|en] [ord k|f] [css do wstrzyknięcia]
const chromium=require('playwright')[process.env.WK?'webkit':'chromium'];const path=require('path');const fs=require('fs');
const SITE=path.resolve(__dirname,'../../../out/'+(process.env.WER||'W')+'/site/index.html');
const html=fs.readFileSync(SITE,'utf8');
function wyjmij(z){let i=html.indexOf(z);i=html.indexOf('{',i);let d=0,q=false,j=i;for(;j<html.length;j++){const c=html[j];if(q){if(c==='\\')j++;else if(c==='"')q=false}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'){d--;if(!d)break}}return JSON.parse(html.slice(i,j+1).replace(/<\\\//g,'</'))}
const SZ={tel:[390,844,2,true],telS:[390,800,2,true],w320:[320,640,2,true],w430:[430,932,2,true],tab:[820,1180,1.5,true],lap:[1180,820,1.25,false],kom:[1280,860,1.25,false],w1440:[1440,900,1,false],tel1:[390,844,1,true],kom1:[1280,860,1,false],ram:[390,800,2,true]};
(async()=>{const [out,hs,sz,pp,lang,ord,css]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const v=String(pp||'0');
 const N=wyjmij('NTD={"ch"'),B=wyjmij('BZD={'),nd={},u={},p={},C={};B.cats.forEach(c=>C[c.id]=c);
 const f0=parseFloat(v)||0;N.ch.forEach((c,i)=>{const f=[1,.55,.3,.1,.8][i%5]*(f0>0?1:0);c.secs.forEach((s,k)=>{if(k<f*c.secs.length)nd[c.id+'/'+s.id]={in:1,t:1}})});
 const T0=Date.now()-864e5*3;
 B.q.forEach((q,i)=>{const r=(i*7919%97)/97;if(v==='all'){u[q.id]=T0;return}if(v.startsWith('caly:')){if(C[q.cat].sys===v.slice(5))u[q.id]=T0;else if(r<.3)u[q.id]=T0;return}if(v.startsWith('dzial:')){if(v.slice(6).split('+').includes(q.cat)){u[q.id]=T0;return}if(r<.35)u[q.id]=T0;else if(r<.47)p[q.id]=T0;return}if(r<f0)u[q.id]=T0;else if(r<f0+.12&&f0>0)p[q.id]=T0});
 const eng=process.env.WK?null:chromium;const b=await chromium.launch();let bl=0;
 for(const k of sz.split(',')){const z=SZ[k],ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3],reducedMotion:process.env.RM?'reduce':'no-preference'}),pg=await ctx.newPage();
  pg.on('pageerror',e=>{bl++;console.log(k,'BŁĄD',e.message)});pg.on('console',m=>{if(m.type()==='error'){bl++;console.log(k,'konsola',m.text().slice(0,200))}});
  await pg.addInitScript(([nd,u,p,lang,ord])=>{if(sessionStorage.getItem('x'))return;sessionStorage.setItem('x',1);['naczyniarum','brzuszek'].forEach(x=>{localStorage.setItem(x+':lang',lang||'la');localStorage.setItem(x+':note:v1',JSON.stringify({v:1,d:nd}));localStorage.setItem(x+':bazum:v1',JSON.stringify({u,p,last:null,ls:{},sys:null,ord:ord||'k'}));localStorage.removeItem(x+':note:last')})},[nd,u,p,lang||'la',ord||'k']);
  await pg.goto('file://'+SITE+'#lacina');if(css)await pg.addStyleTag({content:css});if(process.env.KL)await pg.evaluate(k=>document.body.classList.add(...k.split(' ')),process.env.KL);await pg.waitForTimeout(300);
  for(const h0 of hs.split(',')){const [h,at]=h0.split('@');await pg.evaluate(()=>{['naczyniarum','brzuszek'].forEach(x=>localStorage.removeItem(x+':note:last'))});await pg.evaluate(()=>{location.hash='lacina'});await pg.waitForTimeout(120);await pg.evaluate(h=>{location.hash=h},h);await pg.waitForTimeout(1500);
   if(at&&at!=='full'){if(/^[0-9]/.test(at))await pg.evaluate(y=>window.scrollTo(0,y),+at);else await pg.evaluate(s=>{const e=document.querySelector(s);if(e)window.scrollTo(0,e.getBoundingClientRect().top+scrollY-150)},at);await pg.waitForTimeout(500)}
   const ov=await pg.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(ov>0){bl++;console.log(k,h,'W BOK',ov)}
   await pg.screenshot({path:path.join(out,k+'_'+h0.replace(/[\/@#:.\[\]="*>() ]/g,'-')+'.png'),fullPage:at==='full'})}
  await ctx.close()}
 await b.close();if(bl)console.log('uwag:',bl)})();
