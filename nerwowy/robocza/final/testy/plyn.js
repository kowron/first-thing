// Płynność: node plyn.js nazwa=plik nazwa2=plik2 [powtórzeń]
// a) przewijanie listy pytań (Baza), b) przewijanie saszetek nie ma sensu (krótkie), więc: odsłonięcie karty w Wymieniance i odwrócenie fiszki w Łacinie
const { chromium } = require('playwright');
const pary = process.argv.slice(2).filter(x => x.includes('=')).map(x => x.split('=')); const ile = +(process.argv.slice(2).find(x => /^\d+$/.test(x)) || 3);
const med = a => { a = [...a].sort((x, y) => x - y); return a[a.length >> 1]; };
const klatki = `(n, co) => new Promise(r => { const d = []; let l = performance.now(), i = 0; (function k() { const t = performance.now(); d.push(t - l); l = t; if (co) scrollBy(0, co); if (++i < n) requestAnimationFrame(k); else { d.shift(); const s = [...d].sort((a, b) => a - b); r({ sr: d.reduce((a, b) => a + b) / d.length, med: s[s.length >> 1], p95: s[Math.floor(s.length * .95)], max: s[s.length - 1] }); } })(); })`;
(async () => {
  const b = await chromium.launch(); const W = {};
  const dodaj = (n, co, x) => { ((W[n] ??= {})[co] ??= []).push(x); };
  for (let i = 0; i < ile; i++) for (const [n, f] of (i % 2 ? [...pary].reverse() : pary)) {
    for (const [w, h, roz] of [[1280, 800, 'poziom'], [800, 1280, 'pion']]) {
      const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: true }); const p = await c.newPage();
      await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(700);
      await p.evaluate(`(${klatki})(20, 22)`); await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(200);
      dodaj(n, 'lista ' + roz, await p.evaluate(`(${klatki})(120, 22)`));
      if (roz === 'poziom') {
        await p.evaluate(() => scrollTo(0, 0)); await p.click('#z-wymienianka'); await p.waitForTimeout(300); await p.click('[data-v="deck:z-glowa"]'); await p.waitForTimeout(700);
        const kk = p.evaluate(`(${klatki})(45, 0)`); await p.evaluate(() => document.querySelector('[data-wym=pokaz]').click()); dodaj(n, 'odsłonięcie karty', await kk);
        await p.waitForTimeout(500); const k2 = p.evaluate(`(${klatki})(30, 0)`); await p.evaluate(() => document.querySelector('[data-wym=ocena][data-v="1"]').click()); dodaj(n, 'następna karta', await k2);
        await p.evaluate(() => document.querySelector('[data-wym=wyjdz]').click()); await p.waitForTimeout(400);
        await p.click('#z-lacina'); await p.waitForTimeout(400); await p.evaluate(() => document.querySelector('.lac-start').click()); await p.waitForTimeout(2300);
        const k3 = p.evaluate(`(${klatki})(30, 0)`); await p.evaluate(() => document.querySelector('.lac-karta').click()); dodaj(n, 'odwrócenie fiszki', await k3);
        await p.waitForTimeout(500); const k4 = p.evaluate(`(${klatki})(30, 0)`); await p.evaluate(() => document.querySelector('[data-lac=ocen][data-v="1"]').click()); dodaj(n, 'ocena fiszki', await k4);
      }
      await c.close();
    }
  }
  const co = Object.keys(Object.values(W)[0]);
  console.log('ms na klatkę (mediana powtórzeń): średnia / mediana / p95');
  for (const k of co) console.log(k.padEnd(20), Object.keys(W).map(n => `${n}: ${['sr', 'med', 'p95'].map(m => med(W[n][k].map(x => x[m])).toFixed(1)).join(' / ')}`).join('   |   '));
  await b.close();
})();
