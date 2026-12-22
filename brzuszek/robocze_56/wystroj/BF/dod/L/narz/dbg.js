// node dbg.js ROZMIAR "kod w zasięgu strony" ["kod przygotowania"] – wypisuje wynik
const L=require('./lib');(async()=>{const [sz,kod,przyg,world,lang]=process.argv.slice(2);const b=await L.chromium.launch();
 const p=await L.open(b,sz,{world:world||'ustna',lang:lang||'la',v:+(process.env.V||.35),ui:{mode:process.env.MODE||'fiszki',dir:process.env.DIR||'pl',order:'book'},w0:700});
 if(przyg){await p.evaluate(k=>{__e(k)},przyg);await p.waitForTimeout(+(process.env.CZAS||900))}
 console.log(JSON.stringify(await p.evaluate(k=>__e(k),kod),null,1));await b.close()})().catch(e=>{console.log('BŁĄD',e.message);process.exit(1)});
