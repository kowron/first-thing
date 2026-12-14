// node tools/fitreport.js <html> [widths] [langs] — which poster fit (art scale k, text shift d, tone-on-tone fallback) each page chose, and how long planning took
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const html = process.argv[2]; const widths = (process.argv[3] || '320,360,375,390,412,430,600,768,1024,1280,1440,1920').split(',').map(Number); const langs = (process.argv[4] || 'la,en').split(',');
  // test-only copy with a debug hook (the app keeps its variables private)
  const fs = require('fs'); let src = fs.readFileSync(html, 'utf8'); if (!src.includes('wyPlan.n=0;')) throw new Error('hook point missing');
  src = src.replace('wyPlan.n=0;', 'wyPlan.n=0;window.__wy={plan:function(a,b,c,d){wyPlan.n++;return wyPlan(a,b,c,d)},get F(){return WYF},get B(){return WYB}};'); if (!src.includes('if(on(P,x,y))return true;')) throw new Error('hit hook point missing');
  src = src.replace('if(on(P,x,y))return true;', "if(on(P,x,y)){if(window.__wyh)window.__wyh.push(P.el.getAttribute('class').replace('wyp ','')+'@k'+k+'d'+d+' ink['+ink[n].map(Math.round).join(',')+']');return true}");
  const tmp = html.replace(/\.html$/, '.fit.html'); fs.writeFileSync(tmp, src);
  const b = await chromium.launch(); const rows = {};
  for (const w of widths) { const mobile = w < 700; const ctx = await b.newContext({ viewport: { width: w, height: 900 }, hasTouch: mobile, isMobile: mobile });
    for (const lang of langs) { const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.addInitScript(l => { try { localStorage.setItem('naczyniarum:lang', l); } catch (e) {} }, lang); if (process.argv[5] === 'why') await p.addInitScript(() => { window.__why = 1; });
      await p.goto('file://' + path.resolve(tmp)); await p.waitForTimeout(500);
      const read = () => p.evaluate(() => { const f = window.__wy.F, WYB = window.__wy.B, lead = document.querySelector('.lead'); if (!lead || !WYB) return 'no-poster'; if (!lead.classList.contains('pst')) return 'compact';
        window.__wyh = []; const t0 = performance.now(); const again = window.__wy.plan(lead, WYB.firstChild, f, document.documentElement.clientWidth < 700); const ms = performance.now() - t0; const why = window.__wyh.filter(x => /@k1d0 /.test(x)).map(x => x.replace('@k1d0', '')).join(' ; '); window.__wyh = null;
        if (window.__why) return why || 'ok';
        return (f.cmp ? 'TONE' : (f.k === 1 && !f.d ? 'ok' : 'k' + f.k + ' d' + f.d)) + (again && (again.k !== f.k || again.d !== f.d || again.cmp !== f.cmp) ? ' UNSTABLE->' + JSON.stringify(again) : '') + ' ' + ms.toFixed(0) + 'ms'; });
      const click = async s => { const e = await p.$(s); if (!e || !(await e.isVisible())) return false; await e.evaluate(x => x.click()); await p.waitForTimeout(1100); return true; };
      const out = [];
      if (await click('#t-notatki')) out.push(['notes', await read()]);
      for (const id of ['#t-bazum', '#t-bazum-pok', '#t-bazum-mp']) if (await click(id)) out.push([id.slice(3), await read()]);
      if (await click('#t-wym')) out.push(['wym', await read()]);
      if (await click('#t-lacina')) { const nt = await p.$$eval('.tiles .tile', x => x.length); for (let i = 1; i <= Math.max(1, nt); i++) { if (nt) { await p.$eval('.tiles .tile:nth-child(' + i + ')', x => x.click()); await p.waitForTimeout(1100); } out.push(['L' + i, await read()]); } }
      for (const [n, v] of out) { (rows[lang + ' ' + n] = rows[lang + ' ' + n] || {})[w] = v; }
      if (errs.length) console.log('ERRORS', w, lang, errs.join(' | ')); await p.close(); }
    await ctx.close(); }
  if (process.argv[5] === 'why') { for (const k of Object.keys(rows)) for (const w of widths) console.log(k.padEnd(12), String(w).padEnd(5), rows[k][w] || '-'); }
  else { console.log('scene'.padEnd(16) + widths.map(w => String(w).padEnd(16)).join(''));
  for (const k of Object.keys(rows)) console.log(k.padEnd(16) + widths.map(w => String(rows[k][w] || '-').padEnd(16)).join('')); }
  await b.close();
})();
