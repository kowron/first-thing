// strona główna Łaciny w całości: node dom.js KATALOG "tel,kom" "ustna,moczowy" [postęp] [la|en] [szuflada: ile nazw]
const L=require('./lib');(async()=>{const [out,sz,ws,v,lang,z]=process.argv.slice(2);L.fs.mkdirSync(out,{recursive:true});const b=await L.chromium.launch();
 for(const s of sz.split(','))for(const w of ws.split(',')){const Z={};let n=+(z||0);if(n)for(const W of L.DS())for(const S of W.sections)for(const it of S.items){if(n>0&&(it.pl.length%3===0)){Z[it.k||it.pl+'|'+it.la]={in:1,t:1};n--}}
  const d=new Date(),D={};for(let i=0;i<3;i++){const q=new Date(d-864e5*i);D[q.getFullYear()+'-'+('0'+(q.getMonth()+1)).slice(-2)+'-'+('0'+q.getDate()).slice(-2)]=34-i*7}
  const p=await L.open(b,s,{world:w,v:+(v||0),lang:lang||'la',z:Z,d:+v?D:{},w0:2300,rm:!!process.env.RM});
  await p.addStyleTag({content:process.env.BEZDOKU?'.dock{display:none!important}':''});
  const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(ov>0)console.log(s,w,'W BOK',ov);
  await p.screenshot({path:L.path.join(out,s+'_'+w+(lang==='en'?'_en':'')+(process.env.SUF||'')+'.png'),fullPage:true});await p._ctx.close()}
 await b.close()})().catch(e=>{console.log('BŁĄD',e.message);process.exit(1)});
