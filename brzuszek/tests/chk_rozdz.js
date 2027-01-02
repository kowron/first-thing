const {chromium}=require('playwright');
const site=process.argv[2];const ids=process.argv[3].split(',');
(async()=>{const b=await chromium.launch();let bad=0;
for(const [w,h] of [[320,700],[390,844],[1280,900]]){
  const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:w<1000,isMobile:w<1000});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+site+'/index.html');await p.waitForTimeout(400);
  const lb=await p.$('#langbox [data-v=la]'); if(lb&&await lb.isVisible()){await lb.click();await p.waitForTimeout(200);}
  for(const id of ids){await p.evaluate(i=>{location.hash='#notatki/'+i},id);await p.waitForTimeout(700);
    const r=await p.evaluate(()=>{const de=document.documentElement;const secs=document.querySelectorAll('.nts').length;const h1=(document.querySelector('.ntbk h1, .nth h1, h1')||{}).textContent||'';
      const wide=[...document.querySelectorAll('.nts *')].filter(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth+1&&!e.closest('.ntt,.tw,[class*=scroll],table,figure,svg')}).slice(0,3).map(e=>e.tagName+'.'+e.className);
      return {sw:de.scrollWidth,cw:de.clientWidth,secs,h1:h1.trim().slice(0,50),wide,txt:document.querySelector('.ntbk')?document.querySelector('.ntbk').innerText.length:0}});
    const ok=r.sw<=r.cw&&r.secs>0&&!r.wide.length;if(!ok)bad++;
    console.log((ok?'ok ':'ZLE')+' '+w+' '+id+' '+JSON.stringify(r))}
  if(errs.length){bad++;console.log('błędy JS',w,errs.slice(0,3))}
  await ctx.close()}
console.log(bad?'NIEZALICZONE '+bad:'WSZYSTKO OK');await b.close()})();
