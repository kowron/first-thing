const { chromium } = require('playwright'); const [, , f, kat] = process.argv;
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2.5, hasTouch: true, isMobile: true }); const p = await c.newPage();
  await p.goto('file://' + f); await p.evaluate(() => { localStorage.setItem('nerwowy-umiem', '["08-1","08-4","08-5","08-6","08-7","08-9"]'); localStorage.setItem('nerwowy-powtorz', '["08-2","08-8"]'); }); await p.reload(); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(600);
  const z = (n, x, y, w, h) => p.screenshot({ path: `${kat}/z-${n}.png`, clip: { x, y, width: w, height: h } });
  await z('naglowek', 20, 180, 620, 180); await z('pasek', 660, 200, 600, 180); await z('miod', 30, 330, 560, 400); await z('prawa', 900, 330, 360, 400);
  await p.click('#z-lacina'); await p.waitForTimeout(600); await z('lac', 380, 330, 560, 420); await p.click('#z-wymienianka'); await p.waitForTimeout(600); await z('wym', 30, 330, 560, 440);
  await b.close(); })();
