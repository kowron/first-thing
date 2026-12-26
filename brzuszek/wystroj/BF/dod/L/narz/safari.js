// WebKit (Safari): C/pw/wk.sh narz/safari.js KATALOG – dom, przód, tył, klatki otwierania, wynik, plansza
const {webkit}=require('playwright');const L={path:require('path'),fs:require('fs')};const BF=L.path.resolve(__dirname,'../../..');
const lib=require('./lib');const out=process.argv[2];L.fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await webkit.launch();
 async function str(world,mode,kod,cz,name,sz,full){const z=sz||[390,844,2,true];const c=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3]}),p=await c.newPage();p.on('console',m=>{if(m.type()==='error')console.log(name,'konsola',m.text().slice(0,200))});p.on('pageerror',e=>console.log(name,'BŁĄD',e.message));
  await p.addInitScript(([S,U])=>{['naczyniarum','brzuszek'].forEach(q=>{localStorage.setItem(q+':lang','la');localStorage.setItem(q+':v2',JSON.stringify(S));localStorage.setItem(q+':ui',JSON.stringify(U))})},[{v:2,k:lib.postep(.4),d:{},r:0,z:{},x:{t:0,ses:null,learn:{}}},{kind:world,order:'book',mode}]);
  await p.goto('file://'+lib.strona()+'#lacina');await p.waitForTimeout(1600);
  if(kod){await p.evaluate(k=>{__e(k)},kod);await p.waitForTimeout(cz)}
  await p.screenshot({path:L.path.join(out,name+'.png'),fullPage:!!full});console.log(name,'ok, w bok:',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));await c.close()}
 const S="startSession(null,false,true);$$('.intro').forEach(function(x){x.remove()});for(var i=0;i<6;i++){T.flipped=true;resolve(i%4!==2);T.flipped=false}nextCard(true);";
 await str('ustna','fiszki','',0,'dom',null,true);
 await str('ustna','fiszki',S,900,'przod');
 await str('ustna','fiszki',S+'flip()',1300,'tyl');
 await str('ustna','fiszki',S+"setTimeout(function(){flip();setTimeout(function(){document.getAnimations().forEach(function(a){a.pause();a.currentTime=270})},30)},500)",1400,'ruch');
 await str('moczowy','fiszki',"startSession(null,false,true)",850,'plansza');
 await str('plciowy','fiszki',"startSession(null,false,true);$$('.intro').forEach(function(x){x.remove()});var i=0;while(T.q.length&&view==='ses'&&i<200){T.flipped=true;resolve(T.phase==='rep'||i%4!==1);i++;if(!T.q.length){nextCard();$$('.intro').forEach(function(x){x.remove()})}}",2600,'wynik');
 await str('przewod','wpisz',"startSession(null,false,true);$$('.intro').forEach(function(x){x.remove()})",900,'wpisz');
 await b.close()})().catch(e=>{console.log('BŁĄD',e.message.slice(0,1200));process.exit(1)});
