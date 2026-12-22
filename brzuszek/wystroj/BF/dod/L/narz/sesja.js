// zrzuty sesji: node sesja.js KATALOG "tel,kom" "przod,tyl,abcd,wpisz,wpiszzle,intro,wynik,runda" [świat] [la|en] [kierunek] [nr działu]
const L=require('./lib');
const f=async(p,s,n)=>p.screenshot({path:s+n+'.png'});
(async()=>{const [out,sz,co,world,lang,dir,sec]=process.argv.slice(2);L.fs.mkdirSync(out,{recursive:true});const b=await L.chromium.launch();const W=world||'ustna',LG=lang||'la';
 const DS=L.DS().find(w=>w.id===W),sid=DS.sections[+(sec||0)].id;
 for(const s of sz.split(','))for(const c of co.split(',')){
  const mode=c.startsWith('abcd')||c==='runda'?'naucz':c.startsWith('wpisz')?'wpisz':'fiszki';
  const p=await L.open(b,s,{world:W,lang:LG,v:+(process.env.V||.35),ui:{mode,dir:dir||'pl',order:'book',sel:{[W]:[sid]}},w0:700,rm:!!process.env.RM});
  const pre=L.path.join(out,s+'_');const suf=(LG==='en'?'_en':'')+(process.env.SUF||'');
  await p.evaluate(()=>__e('startSession(null,false,true)'));
  if(c==='intro'){await p.waitForTimeout(700);await f(p,pre,c+suf);await p._ctx.close();continue}
  await p.evaluate(()=>{document.querySelectorAll('.intro').forEach(x=>x.remove())});await p.waitForTimeout(700);
  const skip=+(process.env.SKIP||0);
  if(skip&&mode==='fiszki')await p.evaluate(n=>__e('for(var i=0;i<'+n+';i++){T.flipped=true;resolve(i%4!==2);T.flipped=false}nextCard(true)'),skip);
  if(c==='przod'){await p.waitForTimeout(600);await f(p,pre,c+suf)}
  if(c==='tyl'){await p.evaluate(()=>__e('flip()'));await p.waitForTimeout(1100);await f(p,pre,c+suf)}
  if(c.startsWith('ruch')){for(const [i,ms] of [[1,70],[2,150],[3,240],[4,340],[5,480]]){await p.evaluate(()=>__e('T.flipped=false;cardView()'));await p.waitForTimeout(500);await p.evaluate(t=>{__e('flip()');document.getAnimations().forEach(a=>{a.pause();a.currentTime=t})},ms);await p.waitForTimeout(60);await f(p,pre,'ruch'+i+suf)}}
  if(c==='abcd')await f(p,pre,c+suf);
  if(c==='wpisz')await f(p,pre,c+suf);
  if(c==='wpiszzle'){await p.fill('#tin','labia ors');await p.evaluate(()=>__e('check()'));await p.waitForTimeout(500);await f(p,pre,c+suf)}
  if(c==='wpiszok'){await p.evaluate(()=>__e("$('#tin').value=targetOf(T.q[0]);check();clearTimeout(T.auto)"));await p.waitForTimeout(900);await f(p,pre,c+suf)}
  if(c.startsWith('wynik')){const zl=+(c.slice(5)||4);await p.evaluate(z=>__e("var i=0;while(T.q.length&&view==='ses'&&i<400){T.flipped=true;T.answered=null;var ph=T.phase;resolve(ph==='rep'||i%"+z+"!==1);i++;if(!T.q.length){nextCard();$$('.intro').forEach(function(x){x.remove()});if(view==='res')break}}"),zl);await p.waitForTimeout(2600);await p.evaluate(()=>document.querySelectorAll('.toast,.fx').forEach(x=>x.remove()));await p.screenshot({path:pre+c+suf+'.png',fullPage:!!process.env.FULL})}
  if(c==='runda'){await p.evaluate(()=>__e('var i=0;while(T.q.length&&i<20){resolve(i!==2);i++}checkpointView()'));await p.waitForTimeout(900);await f(p,pre,c+suf)}
  const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(ov>0)console.log(s,c,'W BOK',ov);
  await p._ctx.close()}
 await b.close()})().catch(e=>{console.log('BŁĄD',e.message);process.exit(1)});
