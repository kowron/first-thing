// Test pióra w dopiskach: rysik (CDP pointerType pen), palec, dwa palce, dłoń przy piszącym rysiku.
const {chromium}=require('playwright');
const site=process.argv[2];const W=+(process.argv[3]||820),Hh=+(process.argv[4]||1180);
let fails=0;const ok=(c,m)=>{console.log((c?'  ok  ':'  ZLE ')+m);if(!c)fails++};
async function setup(b,pen){
  const ctx=await b.newContext({viewport:{width:W,height:Hh},hasTouch:true,isMobile:true});
  if(pen)await ctx.addInitScript(()=>{try{localStorage.setItem('naczyniarum:pen','1')}catch(e){}});
  await ctx.addInitScript(()=>{window.__log=[];const L=(t)=>window.__log.push(t);
    ['pointerdown','pointerup','pointercancel','click'].forEach(t=>document.addEventListener(t,e=>L(t+':'+(e.pointerType||'-')+':'+e.pointerId+':'+(e.target.tagName)+'.'+String(e.target.className&&e.target.className.baseVal===undefined?e.target.className:'').slice(0,24)+':'+Math.round(window.scrollY)),true));
    window.addEventListener('hashchange',()=>L('hash:'+location.hash+':'+Math.round(window.scrollY)));});
  const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
  await p.goto('file://'+site+'/index.html');await p.waitForTimeout(400);
  const lb=await p.$('#langbox [data-v=la]'); if(lb&&await lb.isVisible()){await lb.click();await p.waitForTimeout(200);}
  await p.evaluate(()=>{location.hash='#notatki/watroba'});await p.waitForTimeout(900);
  // punkt w połowie strony
  await p.evaluate(()=>{const L=[...document.querySelectorAll('.nts .ntb li[data-an]')];const li=L[Math.min(6,L.length-1)];li.id='T_LI';li.scrollIntoView({block:'start'});window.scrollBy(0,-150)});
  await p.waitForTimeout(400);
  const bb=await (await p.$('#T_LI')).boundingBox();
  await p.touchscreen.tap(bb.x+Math.min(60,bb.width/2),bb.y+8);await p.waitForTimeout(300);
  await p.click('.anp.on');await p.waitForTimeout(500);
  if(!await p.$('.ann.ed'))throw new Error('brak edytora');
  const cur=await p.evaluate(()=>document.querySelector('.ann.ed').classList.contains('m-pen'));
  if(!cur){await p.click('.ann.ed [data-m=pen]');await p.waitForTimeout(200)}
  p.cdp=await ctx.newCDPSession(p);p.ctx=ctx;return p}
const box=p=>p.evaluate(()=>{const c=document.querySelector('.ann.ed canvas').getBoundingClientRect(),d=document.querySelector('.ann.ed .an-pad').getBoundingClientRect();return {x:c.left,y:c.top,w:c.width,h:c.height,pw:d.width}});
const ink=p=>p.evaluate(()=>{const c=document.querySelector('.ann.ed canvas'),x=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<x.length;i+=4)if(x[i]>0)n++;return n});
const sy=p=>p.evaluate(()=>window.scrollY);
async function view(p){await p.evaluate(()=>{const c=document.querySelector('.ann.ed canvas');window.scrollBy(0,c.getBoundingClientRect().top-260)});await p.waitForTimeout(300)}
async function penStroke(p,pts,release=true){const c=p.cdp;
  await c.send('Input.dispatchMouseEvent',{type:'mousePressed',x:pts[0][0],y:pts[0][1],button:'left',buttons:1,clickCount:1,pointerType:'pen',force:.5});
  for(const q of pts.slice(1)){await c.send('Input.dispatchMouseEvent',{type:'mouseMoved',x:q[0],y:q[1],button:'left',buttons:1,pointerType:'pen',force:.5})}
  if(release){const q=pts[pts.length-1];await c.send('Input.dispatchMouseEvent',{type:'mouseReleased',x:q[0],y:q[1],button:'left',buttons:0,clickCount:1,pointerType:'pen'})}}
async function touchDrag(p,fingers,steps=12,dy=-220){const c=p.cdp;
  const tp=k=>fingers.map((f,i)=>({x:f[0],y:f[1]+dy*k/steps,id:i+1}));
  await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:fingers[0][0],y:fingers[0][1],id:1}]});
  if(fingers.length>1)await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:tp(0)});
  for(let k=1;k<=steps;k++){await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:tp(k)});await p.waitForTimeout(16)}
  await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}
const strokes=p=>p.evaluate(()=>{const A=JSON.parse(localStorage.getItem('naczyniarum:ann:v1')||'{}');let n=0;for(const k in A)if(A[k].s)n+=A[k].s.length;return n});

(async()=>{const b=await chromium.launch();
console.log('== '+W+'x'+Hh+' – urządzenie z rysikiem');
let p=await setup(b,true);let r=await box(p);
ok(Math.abs(r.w-r.pw)<1.5,'pole pisania = cała ramka ('+Math.round(r.w)+' / '+Math.round(r.pw)+' px)');
ok(await p.evaluate(()=>getComputedStyle(document.querySelector('.ann.ed canvas')).touchAction)==='none','touch-action: none');
let y0=await sy(p);
// pionowa kreska rysikiem (najczęstsza przyczyna przewijania) + pozioma przy prawej krawędzi (dawny martwy pas)
await penStroke(p,Array.from({length:14},(_,i)=>[r.x+40,r.y+20+i*7]));
await penStroke(p,Array.from({length:14},(_,i)=>[r.x+r.w-140+i*9,r.y+60+(i%3)]));
await p.waitForTimeout(600);
ok(await sy(p)===y0,'rysik nie przesuwa strony (scrollY '+y0+' → '+await sy(p)+')');
ok(await ink(p)>200,'na polu widać tusz ('+await ink(p)+' px)');
ok(await strokes(p)===2,'zapisane 2 kreski ('+await strokes(p)+')');
// palec po polu przewija stronę (skrypt), nie rysuje
r=await box(p);y0=await sy(p);await p.waitForTimeout(800);
await touchDrag(p,[[r.x+r.w/2,r.y+r.h-10]],12,-200);await p.waitForTimeout(2200);
const y1=await sy(p);ok(y1>y0+120,'palec po polu przewija stronę ('+y0+' → '+y1+')');
ok(await strokes(p)===2,'palec nie dorysował kreski ('+await strokes(p)+')');
// dłoń poza polem, gdy rysik jest na polu: strona stoi
await view(p);r=await box(p);y0=await sy(p);
await penStroke(p,[[r.x+60,r.y+30],[r.x+70,r.y+34],[r.x+80,r.y+38]],false);
const outY=Math.min(Hh-40,r.y+r.h+160);
await touchDrag(p,[[W/2,outY]],10,-160);await p.waitForTimeout(300);
ok(await sy(p)===y0,'dłoń poza polem nie przewija przy piszącym rysiku ('+y0+' → '+await sy(p)+')');
await p.cdp.send('Input.dispatchMouseEvent',{type:'mouseReleased',x:r.x+80,y:r.y+38,button:'left',buttons:0,clickCount:1,pointerType:'pen'});
await p.waitForTimeout(1200);
// po chwili palec poza polem znowu przewija normalnie
y0=await sy(p);await touchDrag(p,[[W/2,Math.min(Hh-60,outY)]],10,-200);await p.waitForTimeout(700);
ok(await sy(p)!==y0,'po pisaniu palec poza polem znów przewija ('+y0+' → '+await sy(p)+')');
if(!await p.$('.ann.ed'))console.log((await p.evaluate(()=>window.__log)).slice(-30).join('\n'));
// kreska na dole pola powiększa pole
await view(p);r=await box(p);const h0=r.h;await penStroke(p,Array.from({length:10},(_,i)=>[r.x+100+i*8,r.y+r.h-12]));await p.waitForTimeout(300);
r=await box(p);ok(r.h>h0,'pisanie przy dolnej krawędzi dokłada miejsca ('+Math.round(h0)+' → '+Math.round(r.h)+')');
// Gotowe → podgląd SVG
await p.click('.ann.ed [data-a=done]');await p.waitForTimeout(300);
ok(await p.evaluate(()=>!!document.querySelector('#T_LI .ann svg.an-s path')),'po „Gotowe” dopisek widać jako rysunek');
ok(p.errs.length===0,'brak błędów JS '+JSON.stringify(p.errs));
await p.ctx.close();

console.log('== '+W+'x'+Hh+' – bez rysika (palec)');
p=await setup(b,false);r=await box(p);y0=await sy(p);
await touchDrag(p,[[r.x+50,r.y+r.h-20]],10,-60);await p.waitForTimeout(600);
ok(await strokes(p)===1&&await sy(p)===y0,'jeden palec pisze i nie przewija (kreski '+await strokes(p)+', scroll '+y0+'→'+await sy(p)+')');
r=await box(p);y0=await sy(p);
await touchDrag(p,[[r.x+60,r.y+r.h-10],[r.x+160,r.y+r.h-10]],12,-200);await p.waitForTimeout(900);
ok(await sy(p)>y0+100,'dwa palce przewijają ('+y0+' → '+await sy(p)+')');
ok(await strokes(p)===1,'dwa palce nie zostawiają kreski ('+await strokes(p)+')');
ok(await p.evaluate(()=>document.querySelector('.ann.ed .an-hint').textContent.length>5),'podpowiedź pod polem');
ok(p.errs.length===0,'brak błędów JS '+JSON.stringify(p.errs));
await p.ctx.close();
console.log(fails?('NIEZALICZONE: '+fails):'WSZYSTKO OK');await b.close();})();
