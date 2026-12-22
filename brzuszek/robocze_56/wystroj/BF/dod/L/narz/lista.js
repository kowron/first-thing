// lista nazw: node lista.js KATALOG "tel,kom" "ustna,plciowy" [postęp] [la|en]
const L=require('./lib');(async()=>{const [out,sz,ws,v,lang]=process.argv.slice(2);L.fs.mkdirSync(out,{recursive:true});const b=await L.chromium.launch();
 for(const s of sz.split(','))for(const w of ws.split(',')){const p=await L.open(b,s,{world:w,v:+(v||0),lang:lang||'la',w0:600});await p.evaluate(()=>__e('listView()'));await p.waitForTimeout(1500);
  const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(ov>0)console.log(s,w,'W BOK',ov);
  await p.screenshot({path:L.path.join(out,s+'_lista_'+w+(lang==='en'?'_en':'')+'.png')});await p._ctx.close()}
 await b.close()})().catch(e=>{console.log('BŁĄD',e.message);process.exit(1)});
