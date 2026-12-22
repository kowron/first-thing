// mediana czasu otwarcia widoków przy 4x spowolnieniu: node dod/W/narz/czas2.js "baza,B,W" [powtórzeń]
const {chromium}=require('playwright');const path=require('path');
const K=n=>n==='baza'?path.resolve(__dirname,'../proby/baza_site/index.html'):path.resolve(__dirname,'../../../out/'+n+'/site/index.html');
(async()=>{const b=await chromium.launch(),R={},N=+(process.argv[3]||5),V=['bazum-pok','bazum/oslonki-nerki','bazum/ruchomosc-nerki','bazum-mp','bazum/unaczynienie-zoladka'];
for(let i=0;i<N;i++)for(const n of process.argv[2].split(',')){const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true}),p=await ctx.newPage();
await p.addInitScript(()=>{localStorage.setItem('naczyniarum:lang','la');localStorage.setItem('brzuszek:lang','la')});await p.goto('file://'+K(n)+'#lacina');await p.waitForTimeout(700);const c=await ctx.newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
for(const h of V){const t=await p.evaluate(async h=>{const t0=performance.now();location.hash=h;await new Promise(r=>addEventListener('hashchange',r,{once:true}));await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));const t=performance.now()-t0;await new Promise(r=>setTimeout(r,900));return t},h);((R[n]=R[n]||{})[h]=R[n][h]||[]).push(t)}await ctx.close()}
for(const n in R)console.log(n.padEnd(5),V.map(h=>h+' '+Math.round(R[n][h].sort((a,b)=>a-b)[N>>1])).join('  '));await b.close()})();
