// płynność przy 4x spowolnieniu: node dod/W/narz/czas.js "baza,B,W"  – czas skryptu i układu przy zmianie widoku, klatki w spoczynku i przy przewijaniu
const {chromium}=require('playwright');const path=require('path');
const K=n=>n==='baza'?path.resolve(__dirname,'../proby/baza_site/index.html'):path.resolve(__dirname,'../../../out/'+n+'/site/index.html');
(async()=>{const b=await chromium.launch();for(const n of process.argv[2].split(',')){const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true}),p=await ctx.newPage();
await p.addInitScript(()=>{localStorage.setItem('naczyniarum:lang','la');localStorage.setItem('brzuszek:lang','la')});
await p.goto('file://'+K(n)+'#lacina');await p.waitForTimeout(900);const c=await ctx.newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
for(const h of ['bazum-pok','bazum/oslonki-nerki','bazum/ruchomosc-nerki','bazum-mp','bazum/miesnie-jezyka']){const r=await p.evaluate(async h=>{const L=[];const o=new PerformanceObserver(l=>l.getEntries().forEach(e=>L.push(Math.round(e.duration))));o.observe({entryTypes:['longtask']});const t0=performance.now();location.hash=h;await new Promise(r=>addEventListener('hashchange',r,{once:true}));await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));const t1=performance.now();await new Promise(r=>setTimeout(r,1700));
  async function kl(ms,fn){let k=0,w=0,s=performance.now(),l=s;await new Promise(r=>{function f(t){k++;w=Math.max(w,t-l);l=t;if(fn)fn(t-s);if(t-s<ms)requestAnimationFrame(f);else r()}requestAnimationFrame(f)});return Math.round(k/ms*1000)+' kl/s (najg. '+Math.round(w)+' ms)'}
  const a=await kl(1000),z=await kl(1200,t=>scrollTo(0,t*1.6));o.disconnect();return Math.round(t1-t0)+' ms do obrazu | długie zadania '+L.slice(0,4).join('/')+' | spoczynek '+a+' | przewijanie '+z},h);console.log(n.padEnd(5),h.padEnd(24),r)}
await ctx.close()}await b.close()})();
