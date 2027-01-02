// ile pytań łamie się na 4 lub więcej wierszy: node wiersze.js plik.html [plik2.html]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const plik of process.argv.slice(2)) for (const w of [360, 390, 412]) {
    const s = await b.newPage({ viewport: { width: w, height: 844 }, deviceScaleFactor: 2 });
    await s.goto('file://' + plik); await s.evaluate(() => document.fonts.ready);
    let lacznie = 0, szer = 0;
    for (let i = 0; i < 3; i++) {
      await s.locator('#czesci button, .czesci button').nth(i).click(); await s.waitForTimeout(80);
      const r = await s.evaluate(() => { let n = 0, w = 0; for (const e of document.querySelectorAll('.pytanie .otworz > span')) { const r = document.createRange(); r.selectNodeContents(e); const g = new Set([...r.getClientRects()].filter(q => q.width > 1).map(q => Math.round(q.top/8))); const h = e.getBoundingClientRect().height, l = parseFloat(getComputedStyle(e).lineHeight); w = e.clientWidth; if (Math.round(h/l) >= 4) n++; } return { n, w }; });
      lacznie += r.n; szer = r.w;
    }
    console.log(plik.split('/').slice(-3).join('/'), w, 'px: ≥4 wiersze:', lacznie, 'szerokość tekstu', szer); await s.close();
  }
  await b.close();
})();
