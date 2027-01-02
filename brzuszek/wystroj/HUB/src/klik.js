// node klik.js '{"w":390,"h":844,"s":2,"dark":false,"eng":"chromium","id":"komin","t":[600,1400,2400],"crop":300}' OUT_PREFIX – prawdziwe kliknięcie po przewinięciu i klatki w czasie
const pw=require('playwright');const path=require('path');
(async()=>{const [a,out]=process.argv.slice(2);const o=JSON.parse(a);const b=await pw[o.eng||'chromium'].launch();const m=o.w<1100;
const p=await (await b.newContext({viewport:{width:o.w,height:o.h},deviceScaleFactor:o.s||1,isMobile:m,hasTouch:m,colorScheme:o.dark?'dark':'light'})).newPage();p.on('pageerror',e=>console.log('BŁĄD',e.message));
await p.goto('file://'+path.resolve('../index.html'));await p.waitForTimeout(3400);const el=p.locator('#'+o.id);await el.scrollIntoViewIfNeeded();if(o.dol)await p.evaluate(()=>scrollTo(0,1e6));await p.waitForTimeout(500);
const r=await el.boundingBox();for(let i=0;i<(o.razy||1);i++){if(m)await p.touchscreen.tap(r.x+r.width/2,r.y+r.height*(o.fy||.5));else await p.mouse.click(r.x+r.width/2,r.y+r.height*(o.fy||.5))}
const c=o.crop||320,X=Math.max(0,Math.min(o.w-c,r.x+r.width/2-c/2)),Y=Math.max(0,Math.min(o.h-c,r.y+r.height/2-c*.6));let t0=0;
for(const t of o.t){await p.waitForTimeout(t-t0);t0=t;await p.screenshot({path:out+'_'+t+'.png',clip:{x:X,y:Y,width:Math.min(c,o.w),height:Math.min(c,o.h)}})}
console.log(o.id,JSON.stringify(r),await p.evaluate(()=>[document.querySelectorAll('.puf').length,document.querySelectorAll('.poza').length]));await b.close()})();
