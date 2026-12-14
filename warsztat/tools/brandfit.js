// node tools/brandfit.js <html> — header brand: container width vs natural subtitle width at many viewport widths
const { chromium } = require('playwright'); const path = require('path');
(async () => { const html = process.argv[2]; const b = await chromium.launch();
  for (const w of [320, 340, 360, 375, 384, 390, 393, 400, 402, 412, 414, 430, 480, 560, 600, 700, 768, 820, 860, 861, 900, 960, 1000, 1040, 1100, 1200, 1280, 1440, 1920]) {
    const c = await b.newContext({ viewport: { width: w, height: 700 }, hasTouch: w < 700, isMobile: w < 700 }); const p = await c.newPage();
    await p.addInitScript(() => { try { localStorage.setItem('naczyniarum:lang', 'la'); } catch (e) {} });
    await p.goto('file://' + path.resolve(html)); await p.waitForTimeout(700);
    const r = await p.evaluate(() => { const bw = document.querySelector('.brand .bw'), s = bw.querySelector('small'), n = bw.querySelector('b'), cs = getComputedStyle(s); const rg = document.createRange(); rg.selectNodeContents(s); const nat = cs.display === 'none' ? 0 : rg.getBoundingClientRect().width; const rn = document.createRange(); rn.selectNodeContents(n);
      const tabs = document.querySelector('.tabs').getBoundingClientRect(), br = document.querySelector('.brand').getBoundingClientRect(), lsw = document.querySelector('.lsw').getBoundingClientRect();
      return { bw: +bw.getBoundingClientRect().width.toFixed(1), sub: cs.display === 'none' ? 'hidden' : cs.fontSize + ' nat ' + nat.toFixed(1) + (nat > bw.getBoundingClientRect().width + .3 ? ' CUT' : ' ok'), name: rn.getBoundingClientRect().width.toFixed(1) + (rn.getBoundingClientRect().width > bw.getBoundingClientRect().width + .3 ? ' NAMECUT' : ''), brandR: Math.round(br.right), tabsL: Math.round(tabs.left), tabsR: Math.round(tabs.right), lswL: Math.round(lsw.left), doc: document.documentElement.scrollWidth }; });
    console.log(String(w).padStart(5), JSON.stringify(r)); await c.close(); }
  await b.close(); })();
