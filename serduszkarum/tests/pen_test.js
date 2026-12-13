const {chromium}=require('playwright');
async function setup(b,pen){const c=await b.newContext({viewport:{width:820,height:1180},deviceScaleFactor:2,hasTouch:true,isMobile:true});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.goto('file://'+process.cwd()+'/site/index.html#notatki/oddechowy');await p.waitForTimeout(600);
 await p.evaluate((pen)=>{localStorage.clear();if(pen)localStorage.setItem('naczyniarum:pen','1');localStorage.setItem('naczyniarum:lang','la')},pen);await p.reload();await p.waitForTimeout(700);
 await p.evaluate(()=>{const l=document.querySelector('#langbox [data-v=la]');if(l)l.click()});await p.waitForTimeout(200);
 const k=await p.evaluate(()=>{const l=[...document.querySelectorAll('.ntb li[data-an]')].find(x=>x.textContent.startsWith('Chrząstka boczna – 3 brzegi'));l.scrollIntoView({block:'start'});window.scrollBy(0,-200);return l.getAttribute('data-an')});
 await p.waitForTimeout(200);await p.evaluate(k=>{const li=document.querySelector('li[data-an="'+k+'"]');li.click()},k);await p.waitForTimeout(200);
 await p.evaluate(()=>document.querySelector('.anp.on').click());await p.waitForTimeout(400);
 const cv=await p.evaluate(()=>{const r=document.querySelector('.ann.ed canvas').getBoundingClientRect();return [r.left,r.top,r.width,r.height]});
 return {c,p,k,cv,errs,cdp:await c.newCDPSession(p)}}
const strokes=(p,k)=>p.evaluate(k=>{const e=JSON.parse(localStorage.getItem('naczyniarum:ann:v1')||'{}')[k];return e?e.s.length:0},k);
(async()=>{const b=await chromium.launch();
 // A: urządzenie z rysikiem – rysik pisze (zdarzenia pióra), strona stoi
 let S=await setup(b,true);let y0=await S.p.evaluate(()=>scrollY);
 await S.cdp.send('Input.dispatchMouseEvent',{type:'mousePressed',x:S.cv[0]+30,y:S.cv[1]+40,button:'left',clickCount:1,pointerType:'pen',force:.5});
 for(let i=0;i<20;i++)await S.cdp.send('Input.dispatchMouseEvent',{type:'mouseMoved',x:S.cv[0]+30+i*4,y:S.cv[1]+40+i*3,button:'left',buttons:1,pointerType:'pen',force:.5});
 await S.cdp.send('Input.dispatchMouseEvent',{type:'mouseReleased',x:S.cv[0]+110,y:S.cv[1]+100,button:'left',clickCount:1,pointerType:'pen'});await S.p.waitForTimeout(300);
 const nA=await strokes(S.p,S.k),y1=await S.p.evaluate(()=>scrollY);
 // kształt: punkty zapisane = punkty narysowane (bez upraszczania)
 const pts=await S.p.evaluate(k=>{const e=JSON.parse(localStorage.getItem('naczyniarum:ann:v1'))[k];return e.s[0].split('|')[1].split(',').length/2},S.k);
 console.log('A rysik: kresek',nA,'punktów w kresce',pts,'(ruchów 20) | przewinięcie',y1-y0);
 // palec na kartce przy znanym rysiku: nie rysuje, przewija
 const T=(type,x,y)=>S.cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:7}]});
 let x=S.cv[0]+200,y=S.cv[1]+100;await T('touchStart',x,y);for(let i=0;i<12;i++){y-=12;await T('touchMove',x,y);await S.p.waitForTimeout(16)}await T('touchEnd');await S.p.waitForTimeout(500);
 const nA2=await strokes(S.p,S.k),y2=await S.p.evaluate(()=>scrollY);
 console.log('A palec przy rysiku: kresek',nA2,'(było',nA+') | przewinięcie',y2-y1,nA2===nA&&y2!==y1?'OK':'SPRAWDŹ');
 console.log('A błędy',S.errs);await S.c.close();
 // B: bez rysika – palec pisze, strona stoi
 S=await setup(b,false);y0=await S.p.evaluate(()=>scrollY);
 const T2=(type,x,y)=>S.cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:3}]});
 x=S.cv[0]+40;y=S.cv[1]+40;await T2('touchStart',x,y);for(let i=0;i<14;i++){x+=5;y+=6;await T2('touchMove',x,y);await S.p.waitForTimeout(16)}await T2('touchEnd');await S.p.waitForTimeout(400);
 const nB=await strokes(S.p,S.k),yB=await S.p.evaluate(()=>scrollY);
 console.log('B palec bez rysika: kresek',nB,'| przewinięcie',yB-y0,nB===1&&yB===y0?'OK':'SPRAWDŹ');
 console.log('B błędy',S.errs);await b.close()})();
