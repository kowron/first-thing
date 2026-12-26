// wygląd wydruku: WER=NLW node dod/W/narz/druk.js KAT "hash,hash" – obok siebie: obecna strona (baza) i nowa
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const D={baza:path.resolve(__dirname,'../proby/baza_site/index.html'),nowa:path.resolve(__dirname,'../../../out/'+(process.env.WER||'W')+'/site/index.html')};
(async()=>{const [out,hs]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();
 for(const n in D){const ctx=await b.newContext({viewport:{width:760,height:1050}}),p=await ctx.newPage();await p.addInitScript(()=>{['naczyniarum','brzuszek'].forEach(x=>localStorage.setItem(x+':lang','la'))});await p.goto('file://'+D[n]+'#lacina');await p.waitForTimeout(500);
  for(const h of hs.split(',')){await p.emulateMedia({media:'screen'});await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(1300);await p.emulateMedia({media:'print'});await p.waitForTimeout(300);await p.screenshot({path:path.join(out,n+'_'+h.replace(/\//g,'-')+'.png')})}
  await ctx.close()}
 await b.close()})();
