// wydruk rozdziału: WER=N node druk.js WYJ.pdf id
const chromium=require('playwright').chromium;const path=require('path');const BF=path.resolve(__dirname,'../../..'),SITE=BF+'/out/'+(process.env.WER||'N')+'/site/index.html';
(async()=>{const [out,id]=process.argv.slice(2);const b=await chromium.launch(),pg=await b.newPage({viewport:{width:1280,height:860}});pg.on('pageerror',e=>console.log('BŁĄD',e.message));
 await pg.addInitScript(()=>{['naczyniarum','brzuszek'].forEach(x=>localStorage.setItem(x+':lang','la'))});await pg.goto('file://'+SITE+'#notatki/'+id);await pg.waitForTimeout(1500);
 await pg.evaluate(async()=>{const H=document.documentElement.scrollHeight;for(let y=0;y<H;y+=900){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,20))}window.scrollTo(0,0)});await pg.waitForTimeout(400);
 await pg.pdf({path:out,format:'A4',preferCSSPageSize:true,printBackground:true});await b.close()})();
