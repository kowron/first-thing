const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), D = '/tmp/claude-0/s/560123589124/scratchpad/nerw/', [plik, kat, s] = [process.argv[2], process.argv[3], +process.argv[4] || 1.5];
  for (const [n, w, h, d] of [['poziom', 1280, 800, 1], ['pion', 800, 1280, 1], ['telefon', 390, 844, 1], ['komputer', 1440, 900, 0]]) {
    const k = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: s, hasTouch: !!d, isMobile: !!d }), p = await k.newPage(); await p.goto('file://' + plik); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
    await p.screenshot({ path: `${kat}/wzornik-${n}.png` });
    await p.screenshot({ path: `${kat}/wzornik-${n}-caly.png`, fullPage: true });
    console.log(n, await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth, document.documentElement.scrollHeight])); await k.close(); }
  await b.close(); })();
