const { chromium } = require('playwright'); const [, , f, kat] = process.argv;
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.5, hasTouch: true }); const p = await c.newPage();
  await p.goto('file://' + f); await p.evaluate(() => localStorage.setItem('nerwowy-umiem', '["08-1","08-4"]')); await p.reload(); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  // zatrzymane klatki: animacje ustawione na konkretną chwilę
  for (const t of [220, 420, 600]) { await p.evaluate(() => { document.querySelector('[data-umiem="08-2"]').click(); }); await p.evaluate(t => { for (const a of document.getAnimations()) { a.pause(); a.currentTime = t; } }, t); await p.waitForTimeout(60);
    await p.screenshot({ path: `${kat}/r-${t}.png`, clip: { x: 20, y: 0, width: 1240, height: 500 } }); await p.evaluate(() => { for (const a of document.getAnimations()) a.finish(); document.querySelector('[data-umiem="08-2"]').click(); }); await p.waitForTimeout(900); }
  await b.close(); })();
