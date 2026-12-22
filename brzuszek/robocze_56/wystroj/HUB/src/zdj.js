// node zdj.js '{"w":390,"h":844,"s":2,"dark":false,"full":true,"clip":[x,y,w,h],"wait":3600,"eng":"chromium","js":"kod","rm":false,"url":"plik"}' OUT.png  [kolejne pary…]
const pw=require('playwright');const path=require('path');
(async()=>{const a=process.argv.slice(2);const br={};
for(let i=0;i<a.length;i+=2){const o=JSON.parse(a[i]),out=a[i+1];const e=o.eng||'chromium';br[e]=br[e]||await pw[e].launch();
 const m=o.w<1100;const c=await br[e].newContext({viewport:{width:o.w,height:o.h||900},deviceScaleFactor:o.s||1,isMobile:m&&e!=='firefox',hasTouch:m,colorScheme:o.dark?'dark':'light',reducedMotion:o.rm?'reduce':'no-preference'});
 const p=await c.newPage();p.on('pageerror',x=>console.log(out,'BŁĄD',x.message));p.on('console',x=>{if(x.type()==='error'&&!/Failed to load resource/.test(x.text()))console.log(out,'konsola:',x.text())});
 await p.goto(o.url||('file://'+path.resolve('../index.html')));await p.waitForTimeout(o.wait||3600);
 if(o.js){await p.evaluate(o.js);await p.waitForTimeout(o.po||700)}
 if(o.bottom){await p.evaluate(()=>scrollTo(0,1e6));await p.waitForTimeout(500)}
 const op={path:out};if(o.full)op.fullPage=true;if(o.clip)op.clip={x:o.clip[0],y:o.clip[1],width:o.clip[2],height:o.clip[3]};if(o.clip)op.fullPage=true;
 await p.screenshot(op);const ov=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,document.documentElement.scrollHeight]);if(ov[0]>0)console.log(out,'PRZEWIJANIE W BOK',ov[0]);if(o.info)console.log(out,'wys',ov[1]);await c.close()}
for(const k in br)await br[k].close()})();
