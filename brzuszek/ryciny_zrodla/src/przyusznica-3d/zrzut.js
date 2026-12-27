// Zrzuty gotowej ryciny (obraz + podpisy jako tekst) w czcionce strony:
//   node src/zrzut.js <plik z fontami fonts.css> [katalog wyjściowy]
// przyusznica-3d.png (1500 px) i przyusznica-3d_tel.png (350 px ×2, z marginesem ramki jak na stronie). Sprawdza też napisy poza ramką i nachodzące na siebie.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const K=path.resolve(__dirname,'..'),FONTY=path.resolve(process.argv[2]),WY=path.resolve(process.argv[3]||K);
const svg=fs.readFileSync(path.join(K,'przyusznica-3d.svg'),'utf8');
const strona=(w,pad)=>`<!doctype html><meta charset=utf8><link rel=stylesheet href="file://${FONTY}"><style>body{margin:0;background:#fdfbf2;--fig-bg:#fdfbf2;--fig-hi:#f4d35e}.b{width:${w}px;background:#fdfbf2;padding:${pad}px;box-sizing:border-box;color:#1b2520;font-weight:500;font-family:'Bricolage Var',sans-serif;font-stretch:90%;font-optical-sizing:auto}.b>svg{display:block;width:100%;height:auto;font-family:inherit;text-rendering:geometricPrecision}</style><div class=b>${svg}</div>`;
(async()=>{const b=await chromium.launch();
for(const [n,w,dsf,pad] of [['przyusznica-3d',500,3,8],['przyusznica-3d_tel',350,2,8]]){
  const t=path.join(K,'robocze','_'+n+'.html');fs.writeFileSync(t,strona(w,pad));const p=await b.newPage({viewport:{width:w,height:900},deviceScaleFactor:dsf});await p.goto('file://'+t);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
  if(n.endsWith('_tel')){const r=await p.evaluate(()=>{const s=document.querySelector('.b>svg').getBoundingClientRect(),L=[];document.querySelectorAll('.b text').forEach((t,i)=>{const sp=[...t.querySelectorAll('tspan')];(sp.length?sp:[t]).forEach(e=>{const q=e.getBoundingClientRect();L.push({i,t:e.textContent,x0:q.left,x1:q.right,y0:q.top,y1:q.bottom,f:parseFloat(getComputedStyle(e).fontSize)*s.width/380})})});
      const o=[];L.forEach((a,i)=>{if(a.x0<s.left||a.x1>s.right||a.y0<s.top||a.y1>s.bottom)o.push('POZA RAMKĄ: '+a.t);L.slice(i+1).forEach(c=>{if(a.i!==c.i&&Math.min(a.x1,c.x1)-Math.max(a.x0,c.x0)>1.5&&Math.min(a.y1,c.y1)-Math.max(a.y0,c.y0)>4)o.push('NACHODZĄ: '+a.t+' | '+c.t)})});return {o,f:Math.min(...L.map(a=>a.f)).toFixed(1),h:s.height}});console.log(r.o.join('\n')||'napisy bez kolizji','| najmniejsze pismo na telefonie',r.f,'px | wysokość',Math.round(r.h),'px')}
  await (await p.$('.b')).screenshot({path:path.join(WY,n+'.png')});await p.close();fs.unlinkSync(t)}
await b.close()})();
