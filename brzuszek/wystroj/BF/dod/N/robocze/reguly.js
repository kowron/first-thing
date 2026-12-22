// które reguły (także :before/:after) trafiają w element: WER=NLW node reguly.js hash selektor
const chromium=require('playwright').chromium;const path=require('path');const BF=path.resolve(__dirname,'../../..');
(async()=>{const [h,sel]=process.argv.slice(2);const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}});
 await p.addInitScript(()=>['naczyniarum','brzuszek'].forEach(x=>localStorage.setItem(x+':lang','la')));await p.goto('file://'+BF+'/out/'+(process.env.WER||'N')+'/site/index.html#'+h);await p.waitForTimeout(1200);
 const R=await p.evaluate(sel=>{const e=document.querySelector(sel),o=[];const w=(L,m)=>{for(const r of L){if(r.cssRules&&!r.selectorText){w(r.cssRules,(r.conditionText||'')+' ');continue}if(!r.selectorText)continue;
   for(const s of r.selectorText.split(/,(?![^(]*\))/)){const ps=/::?(before|after)/.exec(s),t=s.replace(/::?(before|after)/,'').trim();try{if(ps&&e.matches(t||'*'))o.push(m+s.trim()+' { '+r.style.cssText.slice(0,150)+' }')}catch(_){}}}};
  for(const s of document.styleSheets){try{w(s.cssRules,'')}catch(_){}}return {cls:e.outerHTML.slice(0,90),o}},sel);console.log(R.cls);R.o.forEach(x=>console.log(' ',x));await b.close()})();
