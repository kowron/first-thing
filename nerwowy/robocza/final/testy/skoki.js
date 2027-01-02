// czy przejście między zakładkami przesuwa pasek, przełącznik części, postęp i początek treści
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), plik = process.argv[2];
  for (const [n, w, h] of [['poziom', 1280, 800], ['pion', 800, 1280], ['telefon', 390, 844], ['komputer', 1440, 900], ['starszy', 1024, 768], ['mały', 360, 740]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto('file://' + plik); await p.evaluate(() => document.fonts.ready);
    const wyn = {};
    for (const z of ['baza', 'wymienianka', 'atlas', 'lacina', 'notatki']) {
      await p.click('#z-' + z); await p.waitForTimeout(450);
      wyn[z] = await p.evaluate(() => { const v = [...document.querySelectorAll('[role=tabpanel]')].find(e => !e.hidden), q = s => { const e = [...v.querySelectorAll(s)].find(e => e.offsetWidth); if (!e) return '–'; const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(x => Math.round(x*10)/10).join(' '); };
        return { pasek: q('.pasek'), czesci: q('.czesci'), b1: q('.czesci button:nth-of-type(1)'), b3: q('.czesci button:nth-of-type(3)'), postep: q('.postep'), tab: (r => r.y)(document.querySelector('[role=tablist]').getBoundingClientRect()), tafla: q('.tafla') }; });
    }
    console.log('== ' + n); for (const k of ['tab', 'pasek', 'czesci', 'b1', 'b3', 'postep', 'tafla']) console.log(k.padEnd(7), Object.entries(wyn).map(([z, o]) => z + ': ' + o[k]).join(' | '));
    await p.close(); }
  await b.close(); })();
