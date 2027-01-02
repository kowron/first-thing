// co jest malowane w czasie przewijania i ile jest warstw
const { chromium } = require('playwright'); const f = process.argv[2];
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, hasTouch: true }); const p = await c.newPage();
  const cdp = await c.newCDPSession(p); await cdp.send('LayerTree.enable'); let warstwy = []; cdp.on('LayerTree.layerTreeDidChange', e => { if (e.layers) warstwy = e.layers; });
  await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(700);
  const przew = () => p.evaluate(() => new Promise(r => { let i = 0; (function k() { scrollBy(0, 22); if (++i < 120) requestAnimationFrame(k); else r(); })(); }));
  await przew(); await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300);
  await b.startTracing(p, { categories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'disabled-by-default-devtools.timeline.invalidationTracking'] }); await przew(); const t = JSON.parse((await b.stopTracing()).toString()).traceEvents;
  const s = {}; for (const e of t) if (e.name === 'Paint' && e.ph === 'X') { const d = e.args.data || {}, k = (d.nodeName || '?').slice(0, 90); s[k] = s[k] || [0, 0]; s[k][0]++; s[k][1] += e.dur/1000; }
  console.log('Paint:', Object.entries(s).sort((a, b) => b[1][1] - a[1][1]).slice(0, 8).map(([k, v]) => `${k} ×${v[0]} ${v[1].toFixed(1)} ms`).join('\n  '));
  const pr = {}; for (const e of t) if (/InvalidationTracking|ScheduleStyle/.test(e.name)) { const d = e.args.data || {}, k = `${e.name} ${d.nodeName || ''} ${d.reason || ''}`.slice(0, 120); pr[k] = (pr[k] || 0) + 1; } console.log(Object.entries(pr).sort((a, b) => b[1] - a[1]).slice(0, 8));
  console.log('warstw:', warstwy.length, warstwy.map(l => `${Math.round(l.width)}x${Math.round(l.height)}${l.drawsContent ? '' : '-'}`).join(' '));
  await b.close(); })();
