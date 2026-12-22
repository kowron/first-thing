// profil CPU przejścia: node dod/W/narz/profil.js W "bazum-pok"
const {chromium}=require('playwright');const path=require('path');
(async()=>{const [n,h]=process.argv.slice(2);const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true}),p=await ctx.newPage();
await p.addInitScript(()=>{localStorage.setItem('naczyniarum:lang','la');localStorage.setItem('brzuszek:lang','la')});await p.goto('file://'+path.resolve(__dirname,'../../../out/'+n+'/site/index.html')+'#lacina');await p.waitForTimeout(900);
const c=await ctx.newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:4});await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{interval:200});await c.send('Profiler.start');
await p.evaluate(async h=>{location.hash=h;await new Promise(r=>setTimeout(r,500))},h);const {profile:P}=await c.send('Profiler.stop');const S={},T={};const N={};P.nodes.forEach(x=>N[x.id]=x);const par={};P.nodes.forEach(x=>(x.children||[]).forEach(y=>par[y]=x.id));
const dt=P.timeDeltas;P.samples.forEach((s,i)=>{const d=dt[i]/1000,x=N[s];S[x.callFrame.functionName||'(anon)']=(S[x.callFrame.functionName||'(anon)']||0)+d;const seen={};let q=s;while(q){const f=N[q].callFrame.functionName||'(anon)';if(!seen[f]){seen[f]=1;T[f]=(T[f]||0)+d}q=par[q]}});
const top=(o,k)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,k).map(x=>x[0]+' '+x[1].toFixed(0)).join(', ');console.log('własny:',top(S,16));console.log('łącznie:',top(T,30));await b.close()})();
