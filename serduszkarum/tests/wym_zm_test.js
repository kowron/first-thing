// Wymienianka: pozycje zmienne w osobnej, mniejszej grupie pod stałymi; liczby „9 + 3 zmienne”; stary zapis. Uruchomienie: node tests/wym_zm_test.js site/index.html [zrzut.png]
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const file='file://'+path.resolve(process.argv[2]||'site/index.html'),KEY='naczyniarum:wym:v1';
const WYM=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/wym.json'),'utf8')),K=WYM.secs.flatMap(s=>s.decks.flatMap(d=>d.cards));
(async()=>{const b=await chromium.launch();let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log((v?'ok   ':'ŹLE  ')+n+(v||x===undefined?'':' '+JSON.stringify(x)))};
 for(const [w,lang] of [[390,'la'],[320,'la'],[1280,'la'],[390,'en']]){
  const c=await b.newContext({viewport:{width:w,height:844},deviceScaleFactor:2,reducedMotion:'reduce'}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(String(e)));
  await p.goto(file);
  // zapis sprzed zmiany: karta umiana, karta w „Nie umiem” i przerwana sesja
  await p.evaluate(([k,l])=>{localStorage.setItem('naczyniarum:lang',l);localStorage.setItem('cialko:lang',l);localStorage.setItem(k,JSON.stringify({v:1,s:{'z-vcs':'k','z-ji':'m'},z:{'z-ji':5},ses:{label:'X',scope:'all',q:['z-brc','s-lp'],fails:{},att:{},done:1,total:3,first:1,toZ:[],outZ:[],miss:[],drawer:0,rep:0,open:0},rand:0,bz:0}))},[KEY,lang]);
  await p.goto(file+'?1#wym');await p.waitForTimeout(400);
  const T=w+' '+lang+': ';
  const s0=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),KEY);ok(T+'stary zapis zachowany',s0.s['z-vcs']==='k'&&s0.z['z-ji']===5&&s0.ses.q.length===2,s0);
  const lista=await p.evaluate(()=>document.querySelector('.wcl[data-v="card:z-brc"]').textContent),z=K.find(x=>x.id==='z-brc'),nz=z.items.filter(i=>i[3]).length;
  ok(T+'liczba na liście kart',lista.includes('('+(z.items.length-nz)+' + '+nz+' zmienne)'),lista);
  // sesja ze wszystkimi kartami (na innych szerokościach: z kartami, które mają zmienne)
  const kk=w===390?K:K.filter(x=>x.items.some(i=>i[3]));let zle=[];
  await p.evaluate(([k,q])=>{const o=JSON.parse(localStorage.getItem(k));o.ses.q=q;o.ses.total=q.length;o.ses.done=0;localStorage.setItem(k,JSON.stringify(o))},[KEY,kk.map(x=>x.id)]);
  await p.goto(file+'?2#wym');await p.waitForTimeout(300);await p.evaluate(()=>document.querySelector('[data-act="wresume"]').click());await p.waitForTimeout(200);
  for(const k of kk){
   const przed=await p.evaluate(()=>!!document.querySelector('.wl,.wzm'));
   await p.evaluate(()=>document.querySelector('[data-act="wshow"]').click());
   const r=await p.evaluate(()=>{const q=document.querySelector('.wq'),A=[...q.querySelectorAll(':scope>.wl>li')],g=q.querySelector('.wzm'),Z=g?[...g.querySelectorAll('li')]:[],f=(e,s,ps)=>e&&(!s||e.querySelector(s))?parseFloat(getComputedStyle(s?e.querySelector(s):e,ps).fontSize):0,
     bx=e=>parseFloat(getComputedStyle(e,':before').width);
     return {a:A.map(e=>e.querySelector('b').textContent),z:Z.map(e=>e.querySelector('b').textContent),uw:Z.every(e=>e.querySelector('small')),n:q.querySelector('.wn').textContent,
      nizej:!g||g.getBoundingClientRect().top>=A[A.length-1].getBoundingClientRect().bottom,fA:f(A[0],'b'),fZ:Z.map(e=>f(e,'b')),fm:Z.length?Math.min(...Z.flatMap(e=>[f(e,'b'),f(e,'small')||99,f(e,'i')||99])):99,kA:bx(A[0]),kZ:Z.map(bx),szer:document.documentElement.scrollWidth<=innerWidth}});
   const st=k.items.filter(i=>!i[3]).map(i=>i[0]),zm=k.items.filter(i=>i[3]).map(i=>i[0]);
   if(przed||JSON.stringify(r.a)!==JSON.stringify(st)||JSON.stringify(r.z)!==JSON.stringify(zm)||!r.uw||!r.nizej||!r.szer||r.fm<12||r.fZ.some(x=>x>r.fA-2)||r.kZ.some(x=>x>r.kA-6)||!r.n.startsWith(String(st.length))||(zm.length>0)!==/\+ \d+ zmienn/.test(r.n))zle.push([k.id,r]);
   if(process.argv[3]&&w===390&&lang==='la'&&k.id==='z-brc'){const st=await p.addStyleTag({content:'.sbar,.dock,.top{visibility:hidden!important}'});await p.locator('.wq').screenshot({path:process.argv[3]});await st.evaluate(e=>e.remove())}
   await p.evaluate(()=>document.querySelector('[data-act="wgrade"][data-v="1"]').click());
  }
  ok(T+'grupa zmiennych pod stałymi, mniejsza, z uwagami; liczby',!zle.length,zle.slice(0,2));
  ok(T+'ocena „Wszystko” zapisana jak dotąd',await p.evaluate(([k,q])=>{const o=JSON.parse(localStorage.getItem(k));return q.every(i=>o.s[i]==='k')},[KEY,kk.map(x=>x.id)]));
  ok(T+'bez błędów strony',!err.length,err);await c.close()}
 await b.close();console.log(bad?'NIE PRZESZŁO: '+bad:'wszystko przeszło');process.exit(bad?1:0)})();
