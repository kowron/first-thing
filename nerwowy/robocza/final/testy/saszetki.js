// w ilu wierszach stoi nazwa saszetki i świata; tablet poziomo, pionowo, telefon
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), plik = process.argv[2];
  for (const [n, w, h] of [['poziom', 1280, 800], ['pion', 800, 1280], ['1024', 1024, 768], ['telefon', 390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto('file://' + plik); await p.evaluate(() => document.fonts.ready); await p.click('#z-lacina'); await p.waitForTimeout(300);
    const ile = {}, dlugie = []; let sw = {};
    for (let c = 0; c < 3; c++) { await p.locator('#p-lacina .czesci button').nth(c).click(); await p.waitForTimeout(120);
      const m = await p.locator('.lac-swiaty button').count();
      for (let i = 0; i < m; i++) { await p.locator('.lac-swiaty button').nth(i).click(); await p.waitForTimeout(40);
        const r = await p.evaluate(() => { const l = e => { const r = document.createRange(); r.selectNodeContents(e); return new Set([...r.getClientRects()].filter(q => q.width > 1).map(q => Math.round(q.bottom / 6))).size; };
          const wys = e => Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight));
          return { s: [...document.querySelectorAll('.lac-saszetka .n')].map(e => [wys(e), e.textContent]), t: document.querySelector('.lac-swiat h2') && [wys(document.querySelector('.lac-swiat h2')), document.querySelector('.lac-swiat h2').textContent] }; });
        for (const [k, t] of r.s) { ile[k] = (ile[k] || 0) + 1; if (k > 2) dlugie.push(k + ': ' + t); } if (r.t) sw[r.t[0]] = (sw[r.t[0]] || 0) + 1; } }
    console.log(n, 'saszetki wg liczby wierszy', ile, 'tytuły światów', sw, dlugie.slice(0, 8)); await p.close(); }
  await b.close(); })();
