// node art_shot.js PLIK.html OUT.png [skala]  – arkusz pięciu ilustracji w dużym powiększeniu
const {chromium}=require('playwright');const path=require('path');
(async()=>{const [f,out,sc]=process.argv.slice(2);const b=await chromium.launch();
const p=await (await b.newContext({viewport:{width:1440,height:900},deviceScaleFactor:+(sc||3)})).newPage();
await p.goto('file://'+path.resolve(f));await p.waitForTimeout(1500);
const ids=['konczyny','tulow','czaszka','serce','brzuszek'];
for(const id of ids){const el=await p.$('.card[data-id='+id+']');const bb=await el.boundingBox();await p.screenshot({path:out.replace('.png','_'+id+'.png'),clip:{x:bb.x,y:bb.y-20,width:bb.width,height:bb.width*1.2+10}})}
await b.close()})();
