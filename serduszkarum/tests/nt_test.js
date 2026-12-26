const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});const p=await c.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 // stary stan: zaznaczony cały podrozdział „Krtań – położenie i szkielet”
 await p.goto('file://'+process.cwd()+'/site/index.html#bazum');await p.waitForTimeout(300);
 const sid=await p.evaluate(()=>{return null});
 await p.evaluate(()=>{localStorage.setItem('naczyniarum:lang','la');});
 await p.goto('file://'+process.cwd()+'/site/index.html#notatki/oddechowy');await p.waitForTimeout(700);
 const secs=await p.$$eval('.nts',x=>x.map(e=>e.id+':'+e.querySelector('h2').textContent.slice(0,40)));
 const szk=secs.find(x=>x.includes('Krtań – położenie i szkielet')).split(':')[0].slice(3);
 const sec0=secs[0].split(':')[0].slice(3);
 await p.evaluate(([a])=>{const d=JSON.parse(localStorage.getItem('naczyniarum:note:v1')||'{"v":1,"d":{}}');d.d['oddechowy/'+a]={in:1,t:Date.now()-1000};localStorage.setItem('naczyniarum:note:v1',JSON.stringify(d))},[sec0]);
 await p.reload();await p.waitForTimeout(700);
 const st0=await p.evaluate(a=>{const e=document.getElementById('nt-'+a);return {done:e.classList.contains('done'),h:Math.round(e.getBoundingClientRect().height),toc:document.querySelector('#nttn').textContent}},sec0);
 console.log('migracja – stary zaznaczony podrozdział zwinięty:',JSON.stringify(st0));
 // część: Chrząstka pierścieniowata
 const u=await p.evaluate(a=>{const e=document.getElementById('nt-'+a);return [...e.querySelectorAll('.ntu')].map(x=>x.id+'|'+x.querySelector('.ntu-t').textContent)},szk);
 console.log('części w „szkielet”:',u.join(' ; '));
 const uid=u.find(x=>x.includes('pierścieniowata')).split('|')[0];
 const h1=await p.evaluate(id=>Math.round(document.getElementById(id).getBoundingClientRect().height),uid);
 await p.evaluate(id=>{document.getElementById(id).scrollIntoView({block:'center'})},uid);await p.waitForTimeout(200);
 const y1=await p.evaluate(id=>Math.round(document.getElementById(id).getBoundingClientRect().top),uid);
 await p.evaluate(id=>document.querySelector('#'+id+' .ntck input').click(),uid);await p.waitForTimeout(400);
 const r1=await p.evaluate(([id,a])=>{const e=document.getElementById(id);return {on:e.classList.contains('on'),h:Math.round(e.getBoundingClientRect().height),top:Math.round(e.getBoundingClientRect().top),pct:document.getElementById('nt-'+a).querySelector('.ntpp')?.textContent,toc:document.querySelector('#nttn').textContent,store:Object.keys(JSON.parse(localStorage.getItem('naczyniarum:note:v1')).d).filter(k=>k.includes('pierscieniowata'))}},[uid,szk]);
 console.log('część: wysokość',h1,'→',r1.h,'| top',y1,'→',r1.top,'|',JSON.stringify(r1));
 await p.screenshot({path:'work_odd_note/nt1.png'});
 await p.evaluate(id=>document.querySelector('#'+id+' .ntpk').click(),uid);await p.waitForTimeout(200);
 const pk=await p.evaluate(id=>Math.round(document.getElementById(id).getBoundingClientRect().height),uid);
 console.log('pokaż → wysokość',pk);
 await p.evaluate(id=>document.querySelector('#'+id+' .ntpk').click(),uid);await p.waitForTimeout(200);
 // cały podrozdział
 await p.evaluate(a=>document.getElementById('ntc-'+a).click(),szk);await p.waitForTimeout(400);
 const r2=await p.evaluate(a=>{const e=document.getElementById('nt-'+a);return {done:e.classList.contains('done'),h:Math.round(e.getBoundingClientRect().height),units:[...e.querySelectorAll('.ntu')].map(x=>x.classList.contains('on')?1:0).join(''),toc:document.querySelector('#nttn').textContent}},szk);
 console.log('cały podrozdział:',JSON.stringify(r2));
 // odznacz jedną część w zaznaczonym podrozdziale → podrozdział nie jest już cały
 await p.evaluate(a=>document.querySelector('#nt-'+a+' .ntpk').click(),szk);await p.waitForTimeout(200);
 await p.evaluate(id=>document.querySelector('#'+id+' .ntck input').click(),uid);await p.waitForTimeout(400);
 const r3=await p.evaluate(a=>{const e=document.getElementById('nt-'+a);return {done:e.classList.contains('done'),units:[...e.querySelectorAll('.ntu')].map(x=>x.classList.contains('on')?1:0).join(''),pct:e.querySelector('.ntpp')?.textContent,tocItem:document.querySelector('.ntt-list button[data-v="'+a+'"]').className}},szk);
 console.log('po odznaczeniu jednej części:',JSON.stringify(r3));
 await p.reload();await p.waitForTimeout(700);
 const r4=await p.evaluate(a=>{const e=document.getElementById('nt-'+a);return {units:[...e.querySelectorAll('.ntu')].map(x=>x.classList.contains('on')?1:0).join(''),toc:document.querySelector('#nttn').textContent}},szk);
 console.log('po przeładowaniu:',JSON.stringify(r4));
 await p.evaluate(()=>document.querySelector('[data-act=nthome]').click());await p.waitForTimeout(500);
 console.log('lista rozdziałów:',await p.$$eval('.ntchs .bzr .pp',x=>x.map(e=>e.textContent).join(' | ')));
 console.log('errors',errs);await b.close()})();
