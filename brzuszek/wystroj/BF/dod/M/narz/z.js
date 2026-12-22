// zrzuty: node z.js KATALOG_W_OUT WYJ "tel,kom" "widok,widok[@scroll|@selektor|@tyl]"   (ROB = katalog na kopię do prób)
// UK=1: zamiast zrzutów zapis położenia każdego wiersza tekstu i przycisku (uklad.json); RM=1 ograniczony ruch; LG=en
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [ ,,WER,OUT,sz,vs]=process.argv;process.env.WER=WER;
const BF=path.resolve(__dirname,'../../..'),site=BF+'/out/'+WER+'/site/',rob=(process.env.ROB||'/tmp/claude-0/s/560123589124/scratchpad/m_robocze')+'/proba_'+WER+'/',pr=rob+'index.html',z='function softRefresh(){';
fs.mkdirSync(rob,{recursive:true});if(!fs.existsSync(rob+'ryciny'))fs.symlinkSync(site+'ryciny',rob+'ryciny');if(!fs.existsSync(rob+'fonts.css'))fs.symlinkSync(site+'fonts.css',rob+'fonts.css');
const h=fs.readFileSync(site+'index.html','utf8');fs.writeFileSync(pr,h.replace(z,()=>'window.__e=function(s){return eval(s)};'+z));
const L=require('../../L/narz/lib.js');
function wyj(k){let i=h.indexOf(k);i=h.indexOf('{',i);let d=0,q=false,j=i;for(;j<h.length;j++){const c=h[j];if(q){if(c==='\\')j++;else if(c==='"')q=false}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'){d--;if(!d)break}}return JSON.parse(h.slice(i,j+1).replace(/<\\\//g,'</'))}
const SZ={w320:[320,640,2,true],tel:[390,844,2,true],tab:[820,1180,1,true],kom:[1280,860,+(process.env.DPR||1),false]};
const N=wyj('NTD={"ch"'),B=wyj('BZD={'),nd={},u={},p={},T0=Date.now()-3*864e5;
N.ch.forEach((c,i)=>{const f=[1,.55,.3,.1,.8][i%5];c.secs.forEach((s,k)=>{if(k<f*c.secs.length)nd[c.id+'/'+s.id]={in:1,t:1}})});
B.q.forEach((q,i)=>{const r=(i*7919%97)/97;if(r<.4)u[q.id]=T0;else if(r<.52)p[q.id]=T0});
const LS={};for(const x of ['naczyniarum','brzuszek']){LS[x+':lang']=process.env.LG||'la';LS[x+':note:v1']=JSON.stringify({v:1,d:nd});LS[x+':bazum:v1']=JSON.stringify({u,p,last:null,ls:{},sys:null,ord:'k'});LS[x+':v2']=JSON.stringify({v:2,k:L.postep(.35),d:{},r:0,z:{},x:{t:0,ses:null,learn:{}}})}
const W=['ustna','przewod','gruczoly','moczowy','plciowy','preparaty'];let zle=0;
const czysc=()=>document.querySelectorAll('.toast,.fx').forEach(x=>x.remove());
(async()=>{const b=await chromium.launch(),UK={};fs.mkdirSync(OUT,{recursive:true});
for(const k of sz.split(','))for(const v of vs.split(',')){
  const q=SZ[k],c=await b.newContext({viewport:{width:q[0],height:q[1]},deviceScaleFactor:q[2],isMobile:q[3],hasTouch:q[3],reducedMotion:process.env.RM?'reduce':'no-preference'}),pg=await c.newPage();
  pg.on('pageerror',e=>{zle++;console.log(k,v,'BŁĄD',e.message)});pg.on('console',m=>{if(m.type()==='error'){zle++;console.log(k,v,'konsola',m.text().slice(0,200))}});
  const [n,at]=v.split('@'),ses=/^(f|w|in)-/.test(n),sw=W.includes(n)?n:ses?n.split('-')[1]:null,nr=+(n.split('-')[2]||0),S=Object.assign({},LS);
  const D=ses&&L.DS().find(w=>w.id===sw).sections[nr].id;
  for(const x of ['naczyniarum','brzuszek'])S[x+':ui']=JSON.stringify(Object.assign({kind:sw||'ustna'},ses?{mode:'fiszki',dir:'pl',order:'book',sel:{[sw]:[D]}}:{}));
  await pg.addInitScript(s=>{if(sessionStorage.getItem('x'))return;sessionStorage.setItem('x','1');for(const k in s)localStorage.setItem(k,s[k])},S);
  await pg.goto('file://'+pr+'#'+(sw?'lacina':n));await pg.waitForTimeout(400);await pg.evaluate(()=>document.fonts.ready);
  if(ses){await pg.evaluate(()=>__e('startSession(null,false,true)'));
   if(n[0]!=='i'){await pg.evaluate(()=>document.querySelectorAll('.intro').forEach(x=>x.remove()));
    if(n[0]==='f'){await pg.evaluate(()=>__e('for(var i=0;i<5;i++){T.flipped=true;resolve(i%4!==2);T.flipped=false}nextCard(true)'));await pg.waitForTimeout(600);if(at==='tyl')await pg.evaluate(()=>__e('flip()'))}
    else await pg.evaluate(()=>__e("var i=0;while(T.q.length&&view==='ses'&&i<400){T.flipped=true;T.answered=null;var ph=T.phase;resolve(ph==='rep'||i%4!==1);i++;if(!T.q.length){nextCard();$$('.intro').forEach(function(x){x.remove()});if(view==='res')break}}"))}}
  await pg.waitForTimeout(ses?(n[0]==='i'?900:n[0]==='w'?2500:1300):1500);
  if(at&&at!=='tyl'){if(/^\d/.test(at))await pg.evaluate(y=>scrollTo(0,y),+at);else await pg.evaluate(s=>{const e=document.querySelector(s);if(e)scrollTo(0,e.getBoundingClientRect().top+scrollY-(innerWidth<700?260:300));else console.error('nie ma '+s)},at.replace(/~/g,' '));await pg.waitForTimeout(700)}
  const ov=await pg.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(ov>0){zle++;console.log(k,v,'W BOK',ov)}
  await pg.evaluate(czysc);
  if(process.env.UK)UK[k+' '+v]=await pg.evaluate(()=>{const w=document.createTreeWalker(document.body,4),r=document.createRange(),o=[];let t;while(t=w.nextNode()){if(!/\S/.test(t.nodeValue)||t.parentNode.closest('script,style,svg'))continue;r.selectNodeContents(t);for(const b of r.getClientRects())if(b.width)o.push([t.nodeValue.trim().slice(0,30),Math.round(b.left),Math.round(b.top+scrollY),Math.round(b.width),Math.round(b.height),getComputedStyle(t.parentNode).color])}
    document.querySelectorAll('button,a').forEach(e=>{const b=e.getBoundingClientRect();if(b.width)o.push(['#'+e.className,Math.round(b.left),Math.round(b.top+scrollY),Math.round(b.width),Math.round(b.height)])});return o});
  else await pg.screenshot({path:OUT+'/'+k+'_'+v.replace(/[^\w-]+/g,'-')+'.png'});
  await c.close()}
if(process.env.UK)fs.writeFileSync(OUT+'/uklad_'+WER+'.json',JSON.stringify(UK));await b.close();console.log('uwag:',zle)})().catch(e=>{console.log(e);process.exit(1)});
