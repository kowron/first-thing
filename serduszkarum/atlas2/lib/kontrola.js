// node kontrola.js <tablica> – napisy w prawdziwej przeglądarce: PC 1100×900 i telefon 390×780 (cała tablica), oraz trafialność naczyń. Wynik: JSON [['B'|'U', tekst]]
const {serwer,stop}=require('./podglad.js'),{chromium}=require('playwright');(async()=>{const t=process.argv[2],w=[],port=await serwer(),b=await chromium.launch();
for(const [n,W,H,min] of [['PC',1100,900,.7],['telefon',390,780,.25]]){const p=await b.newPage({viewport:{width:W,height:H}});p.on('pageerror',e=>w.push(['B',n+': błąd strony '+e.message]));
 await p.goto(`http://localhost:${port}/silnik/proba.html?t=${t}`);await p.waitForFunction(()=>window.at&&at.gotowe);await p.evaluate(()=>at.gotowe);await p.waitForTimeout(400);
 const r=await p.evaluate(()=>{const T=at.tablica,k=at._t.kamera(),q=at._t.napisy();const w=q.filter(a=>a.id).map(a=>a.id+'@'+Math.round(a.x)),z=[];
  for(let i=0;i<q.length;i++)for(let j=0;j<i;j++){const a=q[i],c=q[j];if(a.x<c.x+c.w-1&&a.x+a.w>c.x+1&&a.y<c.y+c.h-1&&a.y+a.h>c.y+1)z.push(a.t+' × '+c.t)}
  const el=[...document.querySelectorAll('.at2-n.nn')],p1=T.podp.map((d,i)=>({n:el[i].textContent,p:d.p||1,w:el[i].classList.contains('w')})).filter(a=>a.p===1);
  const ids=[...new Set(T.nacz.filter(c=>!c.t&&!c.bl&&(c.p||1)<3).map(c=>c.id))],zle=[];at._t.ustaw(2.2,500,T.h/2);const K=at._t.kamera();
  for(const id of ids){let ok=false;for(const c of T.nacz.filter(c=>c.id===id&&!c.bl)){for(let i=0;i<c.os.length&&!ok;i+=2)ok=at._t.traf(c.os[i]*K.k+K.x,c.os[i+1]*K.k+K.y,12)===id;if(ok)break}if(!ok)zle.push(id)}
  for(const c of [...(T.obsz||[]),...(T.lin||[]),...(T.pkt||[])])if((c.p||1)<3&&!zle.includes(c.id)&&!at._t.stosMa(c.id))zle.push(c.id);
  return{z,p1,zle,k:k.k}});
 for(const x of r.z)w.push(['B',`${n}: napisy nachodzą: ${x}`]);const uk=r.p1.filter(a=>!a.w);if(r.p1.length&&(r.p1.length-uk.length)/r.p1.length<min)w.push(['B',`${n}: widać tylko ${r.p1.length-uk.length} z ${r.p1.length} podpisów p=1 (przesuń je w wolne pola)`]);
 if(n==='PC')for(const a of uk)w.push(['U',`PC: nie zmieścił się podpis p=1: ${a.n}`]);if(n==='PC')for(const id of r.zle)w.push(['B','nie da się trafić palcem: '+id]);await p.close()}
await b.close();stop();console.log(JSON.stringify(w))})().catch(e=>{console.error(e.message);process.exit(1)});
