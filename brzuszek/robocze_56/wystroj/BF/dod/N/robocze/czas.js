// czas przejścia na spis i do rozdziału przy spowolnionym procesorze: WER=N node czas.js [mnożnik] [hash,hash]
const {chromium}=require('playwright');const path=require('path');const BF=path.resolve(__dirname,'../../..');
(async()=>{const SITE=BF+'/out/'+(process.env.WER||'N')+'/site/index.html',X=+process.argv[2]||4,H=(process.argv[3]||'notatki,notatki/zoladek,notatki,notatki/trzustka,notatki').split(',');
 const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}),pg=await ctx.newPage(),c=await ctx.newCDPSession(pg);
 await pg.addInitScript(()=>{['naczyniarum','brzuszek'].forEach(x=>{localStorage.setItem(x+':lang','la')});window.__lt=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>window.__lt.push([Math.round(e.startTime),Math.round(e.duration)]))).observe({type:'longtask',buffered:true})});
 await c.send('Emulation.setCPUThrottlingRate',{rate:X});
 await pg.goto('file://'+SITE+'#lacina');await pg.waitForTimeout(2500);
 for(const h of H){const r=await pg.evaluate(async h=>{window.__lt=[];localStorage.removeItem('naczyniarum:note:last');const t0=performance.now();location.hash=h;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));await new Promise(r=>setTimeout(r,0));const t1=performance.now();await new Promise(r=>setTimeout(r,1800));return {ms:Math.round(t1-t0),lt:window.__lt.map(x=>[Math.round(x[0]-t0),x[1]]),n:document.querySelectorAll('.wym path').length,kb:Math.round([...document.querySelectorAll('.mi')].reduce((a,x)=>a+x.innerHTML.length,0)/1024)}},h);console.log(h,JSON.stringify(r))}
 await b.close()})();
