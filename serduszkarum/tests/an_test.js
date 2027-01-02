const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
 // ---- telefon: palec
 const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});const p=await c.newPage();p.on('pageerror',e=>errs.push('tel: '+e));
 await p.goto('file://'+process.cwd()+'/site/index.html#notatki/oddechowy');await p.waitForTimeout(600);
 await p.evaluate(()=>{const l=document.querySelector('#langbox [data-v=la]');if(l)l.click()});await p.waitForTimeout(300);
 const li=await p.evaluate(()=>{const l=[...document.querySelectorAll('.ntb li[data-an]')].find(x=>x.textContent.startsWith('Chrząstka boczna – 3 brzegi'));l.scrollIntoView({block:'center'});const r=l.getBoundingClientRect();return {k:l.getAttribute('data-an'),x:r.left+r.width/2,y:r.top+12}});
 await p.waitForTimeout(300);await p.touchscreen.tap(li.x,li.y);await p.waitForTimeout(300);
 const plus=await p.evaluate(()=>{const b=document.querySelector('.anp.on');if(!b)return null;const r=b.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,w:r.width}});
 console.log('telefon – plusik po stuknięciu:',JSON.stringify(plus));
 await p.touchscreen.tap(plus.x,plus.y);await p.waitForTimeout(400);
 const ed=await p.evaluate(()=>{const e=document.querySelector('.ann.ed');if(!e)return null;const cv=e.querySelector('canvas').getBoundingClientRect();return {mode:e.className,cv:[cv.left,cv.top,cv.width,cv.height]}});
 console.log('edytor:',JSON.stringify(ed));
 // pismo palcem: kilka kresek (CDP touch)
 const cdp=await c.newCDPSession(p);const T=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});
 const [cx0,cy0]=[ed.cv[0]+20,ed.cv[1]+40];
 for(let s=0;s<4;s++){let x=cx0+s*45,y=cy0;await T('touchStart',x,y);for(let i=0;i<14;i++){x+=2.5;y=cy0+Math.sin(i/2)*12;await T('touchMove',x,y);await p.waitForTimeout(8)}await T('touchEnd')}
 await p.waitForTimeout(300);
 const st=await p.evaluate(k=>JSON.parse(localStorage.getItem('naczyniarum:ann:v1')||'{}')[k],li.k);
 console.log('zapis po pisaniu: kreski',st&&st.s.length,'rozmiar',JSON.stringify(st).length,'B');
 await p.screenshot({path:'work_odd_note/an1.png'});
 await p.evaluate(()=>[...document.querySelectorAll('.ann.ed button')].find(b=>b.getAttribute('data-a')==='done').click());await p.waitForTimeout(300);
 await p.reload();await p.waitForTimeout(800);
 const after=await p.evaluate(k=>{const l=document.querySelector('li[data-an="'+k+'"]');const a=l&&l.querySelector(':scope>.ann');return a?{paths:a.querySelectorAll('path').length,vb:a.querySelector('svg').getAttribute('viewBox')}:null},li.k);
 console.log('po przeładowaniu – dopisek pod punktem:',JSON.stringify(after));
 await p.evaluate(k=>document.querySelector('li[data-an="'+k+'"]').scrollIntoView({block:'center'}),li.k);await p.waitForTimeout(200);
 await p.screenshot({path:'work_odd_note/an2.png'});
 // ---- komputer: mysz + tekst
 const p2=await b.newPage({viewport:{width:1280,height:900}});p2.on('pageerror',e=>errs.push('pc: '+e));
 await p2.goto('file://'+process.cwd()+'/site/index.html#notatki/oddechowy');await p2.waitForTimeout(600);
 await p2.evaluate(()=>{const l=document.querySelector('#langbox [data-v=la]');if(l)l.click()});await p2.waitForTimeout(300);
 const l2=await p2.evaluate(()=>{const l=[...document.querySelectorAll('.ntb li[data-an]')].find(x=>x.textContent.startsWith('Odnoga boczna'));l.scrollIntoView({block:'center'});const r=l.getBoundingClientRect();return {k:l.getAttribute('data-an'),x:r.left+60,y:r.top+10}});
 await p2.waitForTimeout(200);await p2.mouse.move(l2.x,l2.y);await p2.waitForTimeout(250);
 const pl2=await p2.evaluate(()=>{const b=document.querySelector('.anp.on');if(!b)return null;const r=b.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}});
 console.log('komputer – plusik po najechaniu:',!!pl2);
 await p2.mouse.move(pl2.x,pl2.y);await p2.mouse.click(pl2.x,pl2.y);await p2.waitForTimeout(300);
 const mode2=await p2.evaluate(()=>document.querySelector('.ann.ed')?.className);
 await p2.keyboard.type('U dziecka odnoga boczna krótsza');await p2.waitForTimeout(700);
 await p2.keyboard.press('Escape');await p2.waitForTimeout(300);
 const t2=await p2.evaluate(k=>document.querySelector('li[data-an="'+k+'"] > .ann .an-t')?.textContent,l2.k);
 console.log('komputer – tryb',mode2,'| tekst pod punktem:',t2);
 await p2.evaluate(k=>document.querySelector('li[data-an="'+k+'"]').scrollIntoView({block:'center'}),l2.k);await p2.waitForTimeout(200);await p2.screenshot({path:'work_odd_note/an3.png'});
 // ---- rysik: pióro rysuje, dotyk dłonią nie
 await p.evaluate(k=>document.querySelector('li[data-an="'+k+'"] > .ann').click(),li.k);await p.waitForTimeout(300);
 const n0=await p.evaluate(k=>JSON.parse(localStorage.getItem('naczyniarum:ann:v1'))[k].s.length,li.k);
 await p.evaluate(()=>{const cv=document.querySelector('.ann.ed canvas'),r=cv.getBoundingClientRect();const ev=(t,x,y,pt,id)=>cv.dispatchEvent(new PointerEvent(t,{pointerId:id,pointerType:pt,clientX:r.left+x,clientY:r.top+y,pressure:.6,bubbles:true,isPrimary:true}));
   ev('pointerdown',30,80,'pen',5);for(let i=0;i<10;i++)ev('pointermove',30+i*4,80+i,'pen',5);ev('pointerup',70,90,'pen',5);
   ev('pointerdown',100,60,'touch',6);for(let i=0;i<10;i++)ev('pointermove',100+i*4,60,'touch',6);ev('pointerup',140,60,'touch',6)});
 await p.waitForTimeout(300);const n1=await p.evaluate(k=>JSON.parse(localStorage.getItem('naczyniarum:ann:v1'))[k].s.length,li.k);
 console.log('rysik: kresek przed',n0,'po (pióro + dłoń):',n1,n1===n0+1?'OK – dłoń nie rysuje':'ŹLE');
 console.log('errors',errs);await b.close()})();
