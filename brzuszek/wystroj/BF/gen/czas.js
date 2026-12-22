const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();for(const [n,dir] of [['przed','../../baza/site'],['B','../site']]){const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true}),p=await ctx.newPage();
await p.addInitScript(()=>{localStorage.setItem('naczyniarum:lang','la');localStorage.setItem('brzuszek:lang','la')});
await p.goto('file://'+path.resolve(__dirname,dir)+'/index.html#lacina');await p.waitForTimeout(900);const c=await ctx.newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
const R={};for(const h of ['bazum-pok','bazum-mp','notatki','notatki/nerka','notatki/zoladek','bazum/oslonki-nerki']){R[h]=await p.evaluate(async h=>{const L=[];const o=new PerformanceObserver(l=>l.getEntries().forEach(e=>L.push(Math.round(e.duration))));o.observe({entryTypes:['longtask']});location.hash=h;await new Promise(r=>setTimeout(r,1800));
  let k=0,t0=performance.now(),worst=0,last=t0;await new Promise(r=>{function f(t){k++;worst=Math.max(worst,t-last);last=t;if(t-t0<1000)requestAnimationFrame(f);else r()}requestAnimationFrame(f)});o.disconnect();return 'długie '+L.slice(0,4).join('/')+' ms, klatek/s '+k+', najgorsza '+Math.round(worst)+' ms'},h)}
console.log(n,JSON.stringify(R,null,1));await ctx.close()}await b.close()})();
