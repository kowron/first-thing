// WebKit: klatki otwierania skrzydeł na telefonie i komputerze
const {webkit}=require('playwright');const path=require('path');const lib=require('./lib');const out=process.argv[2];
(async()=>{const b=await webkit.launch();
 for(const [n,z] of [['t',[390,844,2,true]],['k',[1280,860,1,false]]])for(const ms of [120,260,360]){const c=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3]}),p=await c.newPage();p.on('pageerror',e=>console.log(n,'BŁĄD',e.message));
  await p.addInitScript(()=>{const o=window.setTimeout;window.setTimeout=function(f,t){return t===460?0:o.apply(window,arguments)};['naczyniarum','brzuszek'].forEach(q=>{localStorage.setItem(q+':lang','la');localStorage.setItem(q+':ui',JSON.stringify({kind:'przewod',order:'book',mode:'fiszki'}))})});
  await p.goto('file://'+lib.strona()+'#lacina');await p.waitForTimeout(1200);await p.evaluate(()=>{__e("startSession(null,false,true);$$('.intro').forEach(function(x){x.remove()})")});await p.waitForTimeout(700);
  await p.evaluate(t=>{__e('flip()');document.getAnimations().forEach(a=>{a.pause();a.currentTime=t})},ms);await p.waitForTimeout(150);await p.screenshot({path:path.join(out,n+ms+'.png')});await c.close()}
 await b.close()})().catch(e=>{console.log('BŁĄD',e.message.slice(0,900));process.exit(1)});
