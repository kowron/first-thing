// klatki przejścia do następnej karty: node nast.js KATALOG ROZMIAR
const L=require('./lib');(async()=>{const [out,sz]=process.argv.slice(2);L.fs.mkdirSync(out,{recursive:true});const b=await L.chromium.launch();
 const p=await L.open(b,sz||'tel',{world:'przewod',v:.35,ui:{mode:'fiszki',dir:'pl',order:'book'},w0:700});
 await p.evaluate(()=>{const o=window.setTimeout;window._nast=null;window.setTimeout=function(f,t){if(t===300){window._nast=f;return 0}return o.apply(window,arguments)};__e("startSession(null,false,true);$$('.intro').forEach(function(x){x.remove()});for(var i=0;i<4;i++){T.flipped=true;resolve(i%4!==2);T.flipped=false}nextCard(true)")});
 await p.waitForTimeout(700);await p.evaluate(()=>__e('flip()'));await p.waitForTimeout(900);
 const st=async(t,n)=>{await p.evaluate(t=>{document.getAnimations().forEach(a=>{a.pause();a.currentTime=t})},t);await p.waitForTimeout(80);await p.screenshot({path:L.path.join(out,'n'+n+'.png')})};
 await p.evaluate(()=>{__e('grade(true)');document.querySelector('#mover').offsetWidth});await st(90,1);await st(190,2);await st(290,3);
 await p.evaluate(()=>window._nast());await st(20,4);await st(120,5);await st(320,6);await b.close()})().catch(e=>{console.log('BŁĄD',e.message);process.exit(1)});
