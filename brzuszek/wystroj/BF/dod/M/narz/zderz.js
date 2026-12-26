// czy rysunek nagłówka wchodzi pod tekst: wszystkie rozdziały, światy i co 3. pytanie; node zderz.js KOPIA_DO_PROB "390,1280" la|en
const {chromium}=require('playwright');const [ ,,pr,sz,lg]=process.argv;
(async()=>{const b=await chromium.launch();let n=0,zle=0;
for(const w of sz.split(',').map(Number)){const p=await b.newPage({viewport:{width:w,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>{zle++;console.log(w,e.message)});p.on('console',m=>{if(m.type()==='error'){zle++;console.log(w,m.text())}});
 await p.addInitScript(l=>['naczyniarum','brzuszek'].forEach(x=>localStorage.setItem(x+':lang',l)),lg||'la');
 await p.goto('file://'+pr+'#bazum');await p.waitForTimeout(900);
 const H=await p.evaluate(()=>['bazum','bazum-mp','notatki'].concat(__e('NTD.ch.map(function(c){return "notatki/"+c.id})'),__e('BZD.q.filter(function(q,i){return i%3===0}).map(function(q){return "bazum/"+q.id})'),['ustna','przewod','gruczoly','moczowy','plciowy','preparaty']));
 for(const h of H){const s=!/^(baz|not)/.test(h);if(s)await p.evaluate(h=>{if(__e('view')!=='home'){location.hash='lacina'}},h);else await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(60);
  if(s){await p.evaluate(h=>__e('U.kind="'+h+'";home()'),h);await p.waitForTimeout(60)}
  const r=await p.evaluate(()=>__e('WYL?[WYL.sn,!!WYL.mut,WY.clash(WYL.C.L,WYL,wyInk(WYB.parentNode).map(function(q){return [q[0]-1,q[1]-1,q[2]+1,q[3]+1]}))]:["brak"]'));n++;if(r[0]==='brak'||r[2]&&!r[1]){zle++;console.log(w,h,JSON.stringify(r))}
  const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0){zle++;console.log(w,h,'w bok',o)}}
 await p.close()}
await b.close();console.log('sprawdzonych',n,'źle',zle)})();
