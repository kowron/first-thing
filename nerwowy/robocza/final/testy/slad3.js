// przeliczenia stylów i układu po odsłonięciu karty, jedno po drugim
const { chromium } = require('playwright'); const f = process.argv[2];
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, hasTouch: true }); const p = await c.newPage();
  await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(700); await p.click('#z-wymienianka'); await p.waitForTimeout(300); await p.click('[data-v="deck:z-glowa"]'); await p.waitForTimeout(900);
  await b.startTracing(p, { categories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'blink', 'blink_style', 'disabled-by-default-blink.debug'] }); await p.evaluate(() => document.querySelector('[data-wym=pokaz]').click()); await p.waitForTimeout(900); const t = JSON.parse((await b.stopTracing()).toString()).traceEvents;
  const t0 = Math.min(...t.filter(e => e.name === 'UpdateLayoutTree').map(e => e.ts));
  for (const e of t.filter(e => ['UpdateLayoutTree', 'Layout', 'Paint'].includes(e.name) && e.ph === 'X' && (e.tdur ?? e.dur) > 700).sort((a, b) => a.ts - b.ts)) console.log(((e.ts - t0)/1000).toFixed(1).padStart(8), e.name.padEnd(17), ((e.tdur ?? e.dur)/1000).toFixed(1).padStart(6), 'ms', JSON.stringify(e.args.elementCount ?? e.args.beginData ?? '').slice(0, 160));
  console.log('razem UpdateLayoutTree', t.filter(e => e.name === 'UpdateLayoutTree').length);
  await b.close(); })();
