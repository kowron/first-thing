// te same dotknięcia na dwóch złożeniach → ten sam zapis w pamięci przeglądarki; node klik.js KOPIA1 KOPIA2 KATALOG_NA_ZRZUTY
const {chromium}=require('playwright');const [ ,,A,B,O]=process.argv;
(async()=>{const b=await chromium.launch(),W=[];for(const pr of [A,B]){let zle=0;const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),p=await c.newPage(),t=pr===B?'po':'przed';
 p.on('pageerror',e=>{zle++;console.log(t,e.message)});p.on('console',m=>{if(m.type()==='error'){zle++;console.log(t,m.text())}});
 await p.addInitScript(()=>['naczyniarum','brzuszek'].forEach(x=>{if(!localStorage.getItem(x+':lang')){localStorage.setItem(x+':lang','la');localStorage.setItem(x+':bazum:v1',JSON.stringify({u:{},p:{dwunastnica:1e12},last:null,ls:{},sys:null,ord:'k'}))}}));
 await p.goto('file://'+pr+'#notatki/zeby');await p.waitForTimeout(900);
 // notatki: zaznacz wszystkie podrozdziały (ostatni daje nagrodę)
 const n=await p.evaluate(()=>{const L=[...document.querySelectorAll('.nts input[type=checkbox],.nts [data-act="ntck"],.nts .ntck')];const S=new Set();let k=0;for(const e of L){const s=e.closest('.nts');if(S.has(s))continue;S.add(s);e.click();k++}return k});
 await p.waitForTimeout(1300);await p.screenshot({path:O+'/'+t+'_nagroda.png'});await p.waitForTimeout(2000);
 // pytanie: dwa razy przycisk główny
 await p.evaluate(()=>{location.hash='bazum/dwunastnica'});await p.waitForTimeout(800);
 await p.locator('.bzu').first().click({timeout:5000});await p.waitForTimeout(1500);await p.screenshot({path:O+'/'+t+'_umiem.png'});await p.waitForTimeout(1800);await p.evaluate(()=>{location.hash='bazum/trzustka'});await p.waitForTimeout(700);await p.locator('.bzu').first().click({timeout:5000});await p.waitForTimeout(900);
 // łacina: fiszka przód → tył → umiem / jeszcze nie; ANG
 await p.evaluate(()=>{location.hash='lacina'});await p.waitForTimeout(500);await p.evaluate(()=>{__e('U.kind="przewod";U.order="book";U.mode="fiszki";home()')});await p.waitForTimeout(300);
 await p.evaluate(()=>__e('startSession(null,false,true)'));await p.waitForTimeout(2000);
 for(let i=0;i<6;i++){await p.evaluate(()=>__e('flip()'));await p.waitForTimeout(550);await p.evaluate(i=>__e('resolve('+(i%3!==1)+')'),i);await p.waitForTimeout(650)}
 await p.screenshot({path:O+'/'+t+'_sesja.png'});
 const s=await p.evaluate(()=>{const o={};for(const k in localStorage)if(localStorage.hasOwnProperty(k))o[k]=localStorage[k].replace(/\d{12,13}/g,'T').replace(/"(t|e|c|ts)":-?\d+/g,'"$1":0');return JSON.stringify(Object.entries(o).sort())});W.push(s);console.log(t,'zaznaczono',n,'błędy',zle,'zapis',s.length);await c.close()}
 console.log('zapis taki sam:',W[0]===W[1]);if(W[0]!==W[1]){let i=0;while(W[0][i]===W[1][i])i++;console.log(W[0].slice(i-80,i+80));console.log(W[1].slice(i-80,i+80))}await b.close()})();
