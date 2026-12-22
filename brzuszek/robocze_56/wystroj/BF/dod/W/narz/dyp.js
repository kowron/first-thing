// dyplom: WER=W node dod/W/narz/dyp.js KAT "tel,w320,tab,kom1" "pok,mp" [ms]
const chromium=require('playwright')[process.env.WK?'webkit':'chromium'];const path=require('path');const fs=require('fs');
const SITE=path.resolve(__dirname,'../../../out/'+(process.env.WER||'W')+'/site/index.html');const html=fs.readFileSync(SITE,'utf8');
function wyjmij(z){let i=html.indexOf(z);i=html.indexOf('{',i);let d=0,q=false,j=i;for(;j<html.length;j++){const c=html[j];if(q){if(c==='\\')j++;else if(c==='"')q=false}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'){d--;if(!d)break}}return JSON.parse(html.slice(i,j+1).replace(/<\\\//g,'</'))}
const SZ={tel:[390,844,2,true],telS:[390,664,1,true],bok:[844,390,1.5,true],w320:[320,568,2,true],w430:[430,932,1,true],tab:[820,1180,1,true],tabp:[1180,820,1,true],kom:[1280,860,1.25,false],kom1:[1280,860,1,false],w1440:[1440,900,1,false]};
(async()=>{const [out,sz,sy,ms]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const B=wyjmij('BZD={'),u={};const T0=Date.now()-864e5;B.q.forEach(q=>{u[q.id]=T0});
 const b=await chromium.launch();
 for(const k of sz.split(','))for(const s of sy.split(',')){const z=SZ[k],ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3],reducedMotion:process.env.RM?'reduce':'no-preference'}),pg=await ctx.newPage();
  pg.on('pageerror',e=>console.log(k,'BŁĄD',e.message));pg.on('console',m=>{if(m.type()==='error')console.log(k,'konsola',m.text().slice(0,200))});
  await pg.addInitScript(([u])=>{['naczyniarum','brzuszek'].forEach(x=>{localStorage.setItem(x+':lang','la');localStorage.setItem(x+':bazum:v1',JSON.stringify({u,p:{},last:null,ls:{},sys:null,ord:'k'}))})},[u]);
  await pg.goto('file://'+SITE+'#bazum-'+s);await pg.waitForTimeout(900);await pg.click('[data-w="dyp"]');await pg.waitForTimeout(+(ms||2200));await pg.screenshot({path:path.join(out,k+'_'+s+'.png')});
  if(process.env.TEST){await pg.keyboard.press('Escape');await pg.waitForTimeout(400);console.log(k,s,'zamknięty:',await pg.evaluate(()=>!document.querySelector('.w-dyp')&&!document.getElementById('app').inert))}
  await ctx.close()}
 await b.close()})();
