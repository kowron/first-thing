const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let bad=0;
for(const [w,h] of [[320,700],[390,844],[820,1180],[1280,900]]){
 const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.goto('file://'+process.cwd()+'/site/index.html');await p.waitForTimeout(500);
 const lb=await p.$('#langbox [data-v=la]'); if(lb&&await lb.isVisible()){await lb.click();await p.waitForTimeout(300);}
 const start=await p.evaluate(()=>document.querySelector('[role=tab][aria-selected=true]')?.textContent);
 for(const hs of ['#bazum','#lacina','#notatki','#notatki/zoladek']){
  await p.evaluate(h=>{location.hash=h},hs);await p.waitForTimeout(450);
  const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
  if(ov>0){bad++;console.log(w,hs,'OVERFLOW',ov)}
 }
 // odhacz jednostkę i podrozdział
 for(const i of [1,0]){await p.evaluate(i=>{const c=document.querySelectorAll('.ntck input')[i];if(c)c.click()},i);await p.waitForTimeout(300)}
 const done=await p.evaluate(()=>document.querySelectorAll('.nts.done,.ntu.on').length);
 console.log(w,'start tab:',start,'| ticked:',done,'| errors:',errs.length,errs.slice(0,2));bad+=errs.length;
 await p.close();}
console.log(bad?'FAIL':'OK');await b.close();})();
