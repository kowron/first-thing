// plakaty światów: node swiaty.js KATALOG "ustna,przewod" "tel,kom" [postęp] [la|en] [pełna=0]
const L=require('./lib');(async()=>{const [out,ws,sz,v,lang,full]=process.argv.slice(2);L.fs.mkdirSync(out,{recursive:true});const b=await L.chromium.launch();
 for(const s of sz.split(','))for(const w of ws.split(',')){const p=await L.open(b,s,{world:w,v:+v||0,lang:lang||'la',w0:1700});
  const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(ov>0)console.log(s,w,'W BOK',ov);
  await p.screenshot({path:L.path.join(out,s+'_'+w+(lang==='en'?'_en':'')+(+v?'_p':'')+'.png'),fullPage:full==='1'});await p._ctx.close()}
 await b.close()})();
