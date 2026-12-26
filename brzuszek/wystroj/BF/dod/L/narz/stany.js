// pojedyncze stany sesji: node stany.js KATALOG ROZMIAR "prawo,lewo,ostatnia,przedostatnia,dobrze,zle,dzial,przepisz,szufl" [świat] [la|en]
const L=require('./lib');(async()=>{const [out,sz,co,world,lang]=process.argv.slice(2);L.fs.mkdirSync(out,{recursive:true});const b=await L.chromium.launch(),W=world||'ustna';
 const ST="startSession(null,false,true);$$('.intro').forEach(function(x){x.remove()});",IDZ=n=>"for(var i=0;i<"+n+";i++){T.flipped=true;resolve(i%4!==2);T.flipped=false}nextCard(true);";
 for(const c of co.split(',')){const mode={dobrze:'wpisz',zle:'wpisz',abcdok:'naucz',abcdzle:'naucz',przepisz:'naucz'}[c]||'fiszki';
  const p=await L.open(b,sz,{world:W,lang:lang||'la',v:c==='dzial'?0:.35,ui:{mode,dir:'pl',order:'book',retype:c==='przepisz'},w0:700});const E=k=>p.evaluate(k=>{__e(k)},k);
  if(c==='prawo'||c==='lewo'){await E(ST+IDZ(5)+'flip()');await p.waitForTimeout(700);const d=c==='prawo'?1:-1;await p.evaluate(d=>__e("var s=$('#stage'),r=s.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+200;function ev(t,x){s.dispatchEvent(new PointerEvent(t,{clientX:x,clientY:y,pointerId:1,bubbles:true}))}ev('pointerdown',x);ev('pointermove',x+"+(d*30)+");ev('pointermove',x+"+(d*96)+")"),d)}
  if(c==='ostatnia')await E(ST+"T.q=T.q.slice(0,1);T.rTotal=25;T.rDone=24;T.chunks[0].slice(1).forEach(function(i){T.done[i.key]=1});cardView();sesBar()");
  if(c==='przedostatnia')await E(ST+"T.q=T.q.slice(0,2);T.rTotal=25;T.rDone=23;cardView();sesBar()");
  if(c==='dobrze')await E(ST+"$('#tin').value=targetOf(T.q[0]);check();clearTimeout(T.auto)");
  if(c==='zle')await E(ST+"$('#tin').value='tunica muscosa';T.q[0].it.pl;check()");
  if(c==='abcdok')await E(ST+"mcPick(T.q[0].mc.ok);clearTimeout(T.auto)");if(c==='abcdzle')await E(ST+"mcPick((T.q[0].mc.ok+1)%4)");
  if(c==='dzial'){await E(ST+"U.sel[U.kind]=[curKind().sections[0].id];var s=T.q[0].it.secs[0];s.items.forEach(function(i){S.k[i.key]={s:'k',t:1}});delete S.k[T.q[0].it.key];flip();resolve(true);nextCard()");await p.waitForTimeout(400)}
  if(c==='szufl')await E("kindItems(curKind()).slice(0,9).forEach(function(i){zSet(i.key,true)});startSession(zKeys().map(function(k){return ITEM[k]}),true,true);$$('.intro').forEach(function(x){x.remove()})");
  await p.waitForTimeout(900);await p.evaluate(()=>document.querySelectorAll('.fx').forEach(x=>x.remove()));await p.screenshot({path:L.path.join(out,sz+'_'+c+(lang==='en'?'_en':'')+'.png')});await p._ctx.close()}
 await b.close()})().catch(e=>{console.log('BŁĄD',e.message);process.exit(1)});
