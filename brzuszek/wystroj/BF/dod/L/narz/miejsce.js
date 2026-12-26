const L=require('./lib');(async()=>{const b=await L.chromium.launch();
 for(const lang of ['la','en'])for(const s of (process.argv[2]||'w320,tel,w430,tab,kom,w1440').split(','))for(const w of ['ustna','przewod','gruczoly','moczowy','plciowy','preparaty']){const p=await L.open(b,s,{world:w,lang,w0:350});
  const r=await p.evaluate(()=>{const l=document.querySelector('.lead'),tb=document.querySelector('.tabs').getBoundingClientRect(),R=(e)=>{const g=document.createRange();g.selectNodeContents(e);const q=[...g.getClientRects()].filter(x=>x.width>1);return [Math.max(...q.map(x=>x.right)),Math.min(...q.map(x=>x.top)),Math.max(...q.map(x=>x.bottom)),q.length].map(Math.round).join('/')};const lr=l.getBoundingClientRect();
   return 'pasek↓'+Math.round(tb.bottom)+' lead↓'+Math.round(lr.bottom)+' ey '+R(l.querySelector('.eyebrow'))+' h1 '+R(l.querySelector('h1').firstChild)+' em '+R(l.querySelector('em'))+' p '+R(l.querySelector('p'))});
  console.log(lang,s,w,r);await p._ctx.close()}
 await b.close()})();
