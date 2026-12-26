// dowolny scenariusz: WER=W node dod/W/narz/klik.js WYJ_KAT rozmiary "nazwa|hash|js do wykonania|ms czekania" …   (js: funkcje $,$$ dostępne; LANG='' = okno wyboru języka)
const chromium=require('playwright')[process.env.WK?'webkit':'chromium'];const path=require('path');const fs=require('fs');
const SITE=process.env.PLIK||path.resolve(__dirname,'../../../out/'+(process.env.WER||'W')+'/site/index.html');
const SZ={tel:[390,844,2,true],telS:[390,800,1,true],tel1:[390,844,1,true],w320:[320,568,2,true],w430:[430,932,1.5,true],tab:[820,1180,1,true],lap:[1180,820,1,false],kom:[1280,860,1.25,false],kom1:[1280,860,1,false],w1440:[1440,900,1,false]};
(async()=>{const [out,sz,...sc]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();
 for(const k of sz.split(',')){const z=SZ[k];for(const s of sc){const [n,h,js,ms]=s.split('|');const ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3],reducedMotion:process.env.RM?'reduce':'no-preference'}),pg=await ctx.newPage();
  pg.on('pageerror',e=>console.log(k,n,'BŁĄD',e.message));pg.on('console',m=>{if(m.type()==='error')console.log(k,n,'konsola',m.text().slice(0,200))});
  await pg.addInitScript(l=>{if(sessionStorage.getItem('x'))return;sessionStorage.setItem('x',1);if(l)['naczyniarum','brzuszek'].forEach(x=>localStorage.setItem(x+':lang',l))},process.env.LANG0===undefined?'la':process.env.LANG0);
  await pg.goto('file://'+SITE+(h?'#'+h:''));await pg.waitForTimeout(900);if(js)await pg.evaluate(j=>{const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];return eval(j)},js);await pg.waitForTimeout(+(ms||600));
  await pg.screenshot({path:path.join(out,k+'_'+n+'.png')});await ctx.close()}}
 await b.close()})();
