// płynność przy spowolnionym procesorze: node plyn.js [krotność=4] – baza i nowa strona: czas narysowania karty, odwrócenia i strony głównej, zgubione klatki
const L=require('./lib');const x=+(process.argv[2]||4);const Z='function softRefresh(){';
const SRC=[['baza',L.path.join(__dirname,'../proby/baza_site/index.html')],['nowa',L.path.join(L.BF,'out',process.env.WER||'L','site/index.html')]];
(async()=>{const b=await L.chromium.launch();for(const [n,s] of SRC){const o=L.path.join(L.path.dirname(s),'_l_plyn.html');L.fs.writeFileSync(o,L.fs.readFileSync(s,'utf8').replace(Z,()=>'window.__e=function(s){return eval(s)};'+Z));
 const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true}),p=await ctx.newPage();p.on('pageerror',e=>console.log(n,'BŁĄD',e.message));
 await p.addInitScript(([S,U])=>{['naczyniarum','brzuszek'].forEach(q=>{localStorage.setItem(q+':lang','la');localStorage.setItem(q+':v2',JSON.stringify(S));localStorage.setItem(q+':ui',JSON.stringify(U))})},[{v:2,k:L.postep(.35),d:{},r:0,z:{},x:{t:0,ses:null,learn:{}}},{kind:'ustna',order:'book'}]);
 await p.goto('file://'+o+'#lacina');await p.waitForTimeout(1500);const c=await ctx.newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:x});
 const r=await p.evaluate(async()=>{const cz=ms=>new Promise(r=>setTimeout(r,ms)),R={};const med=a=>a.sort((p,q)=>p-q)[Math.floor(a.length/2)];
  function klatki(ms){return new Promise(r=>{const t0=performance.now();let l=t0,A=[];(function f(){const t=performance.now();A.push(t-l);l=t;if(t-t0<ms)requestAnimationFrame(f);else r({n:A.length,max:Math.round(Math.max(...A.slice(1))),zle:A.slice(1).filter(v=>v>26).length})})()})}
  let D=[];for(let i=0;i<5;i++){const t=performance.now();__e('home(false,true)');document.body.offsetHeight;D.push(performance.now()-t);await cz(120)}R['strona główna ms']=Math.round(med(D));
  __e("startSession(null,false,true);$$('.intro').forEach(function(x){x.remove()})");await cz(900);
  let K=[],F=[],kf=[],kn=[];for(let i=0;i<8;i++){let t=performance.now();const q=klatki(520);__e('flip()');document.body.offsetHeight;F.push(performance.now()-t);kf.push(await q);await cz(80);t=performance.now();const w=klatki(700);__e('T.answered=null;grade(true)');kn.push(await w);await cz(150)}
  for(let i=0;i<8;i++){const t=performance.now();__e('T.flipped=false;cardView()');document.body.offsetHeight;K.push(performance.now()-t);await cz(60)}
  R['karta ms']=Math.round(med(K));R['odwrócenie ms']=Math.round(med(F));R['klatki odwrócenia (520 ms)']=kf.map(k=>k.n+'/'+k.max).join(' ');R['klatki przejścia (700 ms)']=kn.map(k=>k.n+'/'+k.max).join(' ');return R});
 console.log(n);for(const k in r)console.log('   ',k,':',r[k]);await ctx.close()}await b.close()})().catch(e=>{console.log('BŁĄD',e.message);process.exit(1)});
