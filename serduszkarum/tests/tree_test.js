const { chromium } = require('playwright'); const path=require('path');
const NODES=[
['Mięśnie krtani',''],
['Mięśnie zewnętrzne','poruszają całą krtań'],
['mięśnie nadgnykowe','unoszą krtań ku górze i do przodu'],
['mięśnie podgnykowe','obniżają krtań'],
['zwieracz dolny gardła','przesuwa krtań nieznacznie ku tyłowi'],
['Mięśnie właściwe (wewnętrzne)','ustawiają chrząstki względem siebie'],
['Wytwarzanie głosu','kształtują szparę głośni i napinają wargi głosowe'],
['Rozwieracz szpary głośni',''],
['m. pierścienno-nalewkowy tylny (m. cricoarytenoideus posterior)','jedyny; poszerza szparę głośni przy wdechu'],
['Zwieracze szpary głośni',''],
['m. pierścienno-nalewkowy boczny (m. cricoarytenoideus lateralis)','zwiera część międzybłoniastą (szept)'],
['m. tarczowo-nalewkowy (m. thyroarytenoideus)',''],
['część zewnętrzna','z m. nalewkowym zamyka całą szparę (fonacja)'],
['część wewnętrzna = m. głosowy (m. vocalis)','wpukla więzadło głosowe do wewnątrz'],
['m. kieszonki krtaniowej','przytłumia dźwięki'],
['m. nalewkowy (m. arytenoideus)','zwiera część międzychrząstkową'],
['poprzeczny (m. arytenoideus transversus)','jedyny nieparzysty mięsień krtani'],
['skośny (m. arytenoideus obliquus)',''],
['Mięśnie napinające wargi głosowe',''],
['m. pierścienno-tarczowy (m. cricothyroideus)','wydłuża wargi głosowe, napina je biernie'],
['m. głosowy','napina więzadło głosowe czynnie'],
['Ochrona drogi powietrza','mięśnie wejścia do krtani (mięśnie nagłośni)'],
['m. tarczowo-nagłośniowy (m. thyroepiglotticus)',''],
['m. nalewkowo-nagłośniowy (m. aryepiglotticus)','oba przechylają nagłośnię ku tyłowi i do dołu, zwierają wejście do krtani']];
const N=(s)=>s.replace(/\s+/g,' ').trim();
(async () => { const b = await chromium.launch(); const url='file://' + path.resolve(__dirname,'../site_test/index.html');
 for (const w of [320,360,390,768,1040,1280]) { const p = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor:1 }); const errs=[];
  p.on('pageerror',e=>errs.push(String(e))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto(url + '#bazum/miesnie-krtani'); await p.waitForTimeout(500);
  await p.evaluate(() => { const x = document.querySelector('#langbox [data-v=la]'); if (x) x.click(); }); await p.waitForTimeout(250);
  const r = await p.evaluate((NODES)=>{const N=(s)=>s.replace(/\s+/g,' ').trim();
    const tn=[...document.querySelectorAll('.bzt .tn')];
    const got=tn.map(t=>[N(t.querySelector('.tnn').textContent), t.querySelector('.tnc')?N(t.querySelector('.tnc').textContent.replace(/^ – /,'')):'']);
    const bad=NODES.filter((n,i)=>!got[i]||got[i][0]!==n[0]||got[i][1]!==n[1]).map(n=>n[0]);
    // min font size of text within the tree
    let minF=99; document.querySelectorAll('.bztr *').forEach(e=>{if([...e.childNodes].some(c=>c.nodeType===3&&c.textContent.trim())){const f=parseFloat(getComputedStyle(e).fontSize);if(f<minF)minF=f}});
    // clipped / overflowing boxes
    const tr=document.querySelector('.bzt').getBoundingClientRect();
    const out=tn.filter(t=>{const r=t.getBoundingClientRect();return r.left<tr.left-1||r.right>tr.right+1||t.scrollWidth>t.clientWidth+1}).length;
    // overlaps between boxes
    let ov=0;const R=tn.map(t=>t.getBoundingClientRect());for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i],c=R[j];if(a.left<c.right-1&&c.left<a.right-1&&a.top<c.bottom-1&&c.top<a.bottom-1)ov++}
    const minW=Math.min(...R.map(r=>r.width));
    const chip=document.querySelector('.bztr h3').textContent;
    return {nodes:tn.length,bad,sw:document.documentElement.scrollWidth,iw:innerWidth,minF,out,ov,minW:Math.round(minW),chip,la:document.querySelectorAll('.bztr i.la').length};
  },NODES);
  console.log(w, JSON.stringify(r), 'errors', errs.length, errs.slice(0,3));
  if (w===320||w===390||w===1280) { await p.evaluate(()=>{document.querySelectorAll('*').forEach(e=>{const s=getComputedStyle(e).position;if(s==='fixed'||s==='sticky')e.style.visibility='hidden'})}); const el=await p.$('.bztr'); await el.screenshot({path: path.resolve(__dirname,'tree_'+w+'.png')}); }
  await p.close(); }
 await b.close(); })();
