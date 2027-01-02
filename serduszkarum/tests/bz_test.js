const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const out=[];
 for(const W of [390,320,820,1280]){
 const c=await b.newContext({viewport:{width:W,height:W>800?900:844},deviceScaleFactor:1,hasTouch:W<800,isMobile:W<800});const p=await c.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.goto('file://'+process.cwd()+'/site/index.html#bazum');await p.waitForTimeout(500);
 await p.evaluate(()=>{const l=document.querySelector('#langbox [data-v=la]');if(l)l.click()});await p.waitForTimeout(300);
 const tabs=await p.$$eval('.tabs [role=tab],.tabs #t-atlas',bs=>bs.filter(x=>x.offsetParent).map(x=>{const r=x.getBoundingClientRect();return x.id+':'+x.textContent.trim()+'@'+Math.round(r.left)+'-'+Math.round(r.right)+(x.getAttribute('aria-selected')==='true'?'*':'')}));
 const hdr=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,nav:(()=>{const n=document.querySelector('.tabs');return [n.clientWidth,n.scrollWidth]})()}));
 const rows1=await p.$$eval('.bzr',r=>r.length);const h1=await p.textContent('.bzl h1');
 // tryb oddechowy
 await p.evaluate(()=>{const b=document.querySelector('.bzsw [data-v=bazum-odd]');(b&&b.offsetParent?b:document.querySelector('#t-bazum-odd')).click()});await p.waitForTimeout(500);
 const rows2=await p.$$eval('.bzr',r=>r.length);const h2=await p.textContent('.bzl h1');const hs=await p.evaluate(()=>location.hash+' sel='+[...document.querySelectorAll('.tabs [aria-selected=true]')].map(x=>x.id).join(',')+' ind='+document.querySelector('.tabs .ind').style.width);
 // krwionośny: przewiń do 35. pytania, otwórz, przejdź dwa razy „następne”, wróć
 await p.evaluate(()=>{const b=document.querySelector('.bzsw [data-v=bazum-krw]');(b&&b.offsetParent?b:document.querySelector('#t-bazum-krw')).click()});await p.waitForTimeout(500);
 const tgt=await p.evaluate(()=>{const r=document.querySelectorAll('.bzr')[34];r.scrollIntoView({block:'center'});return r.getAttribute('data-v')});await p.waitForTimeout(300);
 const top0=await p.evaluate(v=>document.querySelector('.bzr[data-v="'+v+'"]').getBoundingClientRect().top,tgt);
 await p.evaluate(v=>document.querySelector('.bzr[data-v="'+v+'"]').click(),tgt);await p.waitForTimeout(500);
 const inQ=await p.evaluate(()=>location.hash);
 await p.evaluate(()=>document.querySelector('.goback').click());await p.waitForTimeout(600);
 const top1=await p.evaluate(v=>document.querySelector('.bzr[data-v="'+v+'"]').getBoundingClientRect().top,tgt);
 // następne ×2, potem wróć przyciskiem przeglądarki
 await p.evaluate(v=>document.querySelector('.bzr[data-v="'+v+'"]').click(),tgt);await p.waitForTimeout(400);
 for(let i=0;i<2;i++){await p.evaluate(()=>document.querySelector('.bzn [aria-label="Następne pytanie"]').click());await p.waitForTimeout(400)}
 const q3=await p.evaluate(()=>location.hash.split('/')[1]);
 await p.evaluate(()=>document.querySelector('.goback').click());await p.waitForTimeout(600);
 const top3=await p.evaluate(v=>{const r=document.querySelector('.bzr[data-v="'+v+'"]');return r?Math.round(r.getBoundingClientRect().top):null},q3);
 await p.evaluate(v=>document.querySelector('.bzr[data-v="'+v+'"]').click(),q3);await p.waitForTimeout(400);await p.goBack();await p.waitForTimeout(600);
 const top4=await p.evaluate(v=>{const r=document.querySelector('.bzr[data-v="'+v+'"]');return r?Math.round(r.getBoundingClientRect().top):null},q3);
 await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(200);await p.screenshot({path:'work_odd_note/bz_'+W+'.png'});
 out.push({W,tabs,hdr,rows1,h1,rows2,h2,hs,tgt,top0:Math.round(top0),inQ,top1:Math.round(top1),q3,top3,top4,vh:W>800?900:844,errs});
 await c.close()}
 out.forEach(o=>console.log(JSON.stringify(o)));await b.close()})();
