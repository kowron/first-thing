// Ile pracy ma przeglądarka: suma czasu [ms] zdarzeń z devtools.timeline w czasie przewijania listy i odsłonięcia karty
const { chromium } = require('playwright');
const pary = process.argv.slice(2).filter(x => x.includes('=')).map(x => x.split('=')); const ile = +(process.argv.slice(2).find(x => /^\d+$/.test(x)) || 3);
const med = a => { a = [...a].sort((x, y) => x - y); return a[a.length >> 1]; };
(async () => {
  const W = {};
  for (let i = 0; i < ile; i++) for (const [n, f] of (i % 2 ? [...pary].reverse() : pary)) {
    const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, hasTouch: true }); const p = await c.newPage();
    await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(700);
    const mierz = async (co, dz) => { await b.startTracing(p, { categories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'cc', 'viz'] }); await dz(); const t = JSON.parse((await b.stopTracing()).toString()).traceEvents; const s = {};
      for (const e of t) if (e.ph === 'X' && ['Layout', 'UpdateLayoutTree', 'PrePaint', 'Paint', 'Layerize', 'Commit', 'RasterTask', 'ImageDecodeTask', 'FunctionCall', 'Decode Image', 'Draw Image', 'DirectRenderer::DrawFrame', 'SoftwareRenderer::SwapBuffers'].includes(e.name)) s[e.name] = (s[e.name] || 0) + (e.tdur ?? e.dur)/1000;
      for (const [k, v] of Object.entries(s)) (((W[co] ??= {})[k] ??= {})[n] ??= []).push(v); };
    const przew = () => p.evaluate(() => new Promise(r => { let i = 0; (function k() { scrollBy(0, 22); if (++i < 120) requestAnimationFrame(k); else r(); })(); }));
    await przew(); await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300); await mierz('lista', przew);
    await p.evaluate(() => scrollTo(0, 0)); await p.click('#z-wymienianka'); await p.waitForTimeout(300); await p.click('[data-v="deck:z-glowa"]'); await p.waitForTimeout(700);
    await mierz('odsłonięcie', async () => { await p.evaluate(() => document.querySelector('[data-wym=pokaz]').click()); await p.waitForTimeout(900); });
    await b.close();
  }
  for (const [co, o] of Object.entries(W)) { console.log('== ' + co); for (const [k, v] of Object.entries(o)) console.log('  ' + k.padEnd(28), Object.entries(v).map(([n, a]) => `${n}: ${med(a).toFixed(1)}`).join('   ')); }
})();
