// te same kliknięcia, klawisze i przeciągnięcia na bazie i nowej stronie -> ten sam zapis (localStorage); zero błędów w konsoli
const L=require('./lib');const SRC=[['baza',L.path.join(__dirname,'../proby/baza_site/index.html')],['nowa',L.path.join(L.BF,'out',process.env.WER||'L','site/index.html')]];
(async()=>{const b=await L.chromium.launch();const W=[];
 for(const lang of (process.argv[2]||'la,en').split(','))for(const rm of (process.argv[3]||'0,1').split(',').map(Number)){const R=[];
 for(const [n,s] of SRC){const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:rm?'reduce':'no-preference'}),p=await ctx.newPage(),E=[];p.setDefaultTimeout(6000);
  p.on('pageerror',e=>E.push('BŁĄD '+e.message));p.on('console',m=>{if(m.type()==='error')E.push('konsola '+m.text().slice(0,160))});
  await p.addInitScript(l=>{let q=7;Math.random=()=>{q=(q*16807)%2147483647;return q/2147483647};['naczyniarum','brzuszek'].forEach(x=>localStorage.setItem(x+':lang',l))},lang);
  await p.goto('file://'+s+'#lacina');await p.waitForTimeout(700);
  // świat, działy, start
  try{  await p.tap('.tile[data-v="przewod"]');await p.waitForTimeout(350);await p.tap('.sec:nth-of-type(2)');await p.waitForTimeout(150);
  await p.tap('.dock .btn.pri');await p.waitForTimeout(1750);
  const box=await p.locator('#stage').boundingBox();const cx=box.x+box.width/2,cy=box.y+box.height/2;
  for(let i=0;i<34;i++){ if(await p.locator('.intro').count())await p.waitForTimeout(1700);if(!await p.locator('#flip').count())break;
   if(i%3===0)await p.tap('#flip');else if(i%3===1)await p.tap('#grade .btn.pri');else await p.keyboard.press(' ');
   await p.waitForTimeout(rm?60:520);const ok=i%4!==2;
   if(i%5===4){await p.mouse.move(cx,cy);await p.mouse.down();await p.mouse.move(cx+(ok?70:-70),cy+3,{steps:4});await p.mouse.move(cx+(ok?150:-150),cy+4,{steps:3});await p.mouse.up()}
   else if(i%5===3)await p.keyboard.press(ok?'ArrowRight':'ArrowLeft');else await p.tap('#grade .btn.'+(ok?'yes':'no'));
   await p.waitForTimeout(420)}
  await p.waitForTimeout(400);var sred=await p.evaluate(()=>JSON.stringify(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)])));
  // przerwanie i powrót, wpisywanie, ABCD
  await p.tap('.sbar .x');await p.waitForTimeout(500);await p.tap('[data-act="opt"][data-v="wpisz"]');await p.waitForTimeout(150);await p.tap('.dock .btn.pri');await p.waitForTimeout(1750);
  await p.fill('#tin','zzz');await p.tap('.dock .btn.pri');await p.waitForTimeout(350);await p.tap('#trow .btn');await p.waitForTimeout(350);await p.tap('[data-act="hint"]');await p.waitForTimeout(100);await p.tap('[data-act="dk"]');await p.waitForTimeout(250);await p.tap('#trow .btn');await p.waitForTimeout(350);
  await p.tap('.sbar .x');await p.waitForTimeout(400);await p.tap('[data-act="opt"][data-v="naucz"]');await p.waitForTimeout(150);await p.tap('.dock .btn.pri');await p.waitForTimeout(1750);
  for(let i=0;i<7;i++){if(!await p.locator('#mc').count())break;await p.tap('#mc .mco:nth-child('+(1+i%4)+')');await p.waitForTimeout(150);if(await p.locator('#mrow [data-act="next"]').count())await p.tap('#mrow [data-act="next"]');await p.waitForTimeout(rm?200:950)}
  }catch(e){console.log(lang,rm,n,'STOP',e.message.split('\n')[0],'| .intro:',await p.locator('.intro').count());await p.screenshot({path:L.path.join(__dirname,'../proby/stop_'+n+'.png')})}
  const kon=await p.evaluate(()=>JSON.stringify(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)])));const wid=await p.evaluate(()=>document.querySelector('#app h1,#app .q')&&document.querySelector('#app h1,#app .q').textContent);
  R.push({n,sred,kon,wid,E});await ctx.close()}
 const cz=s=>s.replace(/"t":\d+/g,'"t":0').replace(/"(ts|start)":\d+/g,'"$1":0').replace(/\\"t\\":\d+/g,'').replace(/\\"(ts|start)\\":\d+/g,'');
 console.log(lang,rm?'bez ruchu':'z ruchem','| po fiszkach:',cz(R[0].sred)===cz(R[1].sred)?'zapis identyczny':'RÓŻNY','| na końcu:',cz(R[0].kon)===cz(R[1].kon)?'zapis identyczny':'RÓŻNY','| ekran:',R[0].wid,'/',R[1].wid,'| znaków zapisu',R[1].kon.length,'| błędy:',R[1].E.length?R[1].E.slice(0,3).join(' ; '):'brak');
 if(cz(R[0].kon)!==cz(R[1].kon)){const a=cz(R[0].kon),c=cz(R[1].kon);let i=0;while(a[i]===c[i])i++;console.log('   ',a.slice(Math.max(0,i-80),i+120));console.log('   ',c.slice(Math.max(0,i-80),i+120))}}
 await b.close()})().catch(e=>{console.log('BŁĄD',e.message);process.exit(1)});
