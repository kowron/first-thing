const { chromium } = require('playwright');
const URL = 'file:///tmp/claude-0/s/560123589124/scratchpad/nerw/strona_final/index.html';
const O = '/tmp/claude-0/s/560123589124/scratchpad/nerw/strona_final_rob/testy/o/';
// zasiew: trochę postępu, żeby było co oglądać
const siew = () => {
  const S = { v: 1, k: {}, d: {}, z: {}, ses: null, learn: {}, u: {} }; let r = 7; const los = () => (r = (r * 16807) % 2147483647) / 2147483647;
  NERWOWY_LACINA.worlds.forEach((w, wi) => w.sections.forEach((s, si) => { const p = wi === 0 ? [1, .55, .2, 0, 0, 0][si] : wi === 1 ? [.8, .1][si] || 0 : wi === 2 ? 1 : 0;
    s.items.forEach(i => { const k = i.pl + '|' + i.la + (i.ctx ? '|' + i.ctx.la : ''); if (los() < p || p === 1) S.k[k] = 'k'; else if (p && los() < .35) { S.k[k] = 'm'; S.z[k] = 1; } }); }));
  const d = new Date(); for (let i = 0; i < 4; i++) { S.d[`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`] = 30 + i; d.setDate(d.getDate() - 1); }
  localStorage.setItem('nerwowy-lacina', JSON.stringify(S));
};
module.exports = { chromium, URL, O, siew };
if (require.main === module) (async () => {
  const b = await chromium.launch();
  for (const [n, w, h, t] of [['tp', 1280, 800, 1], ['tv', 800, 1280, 1], ['tel', 390, 844, 1], ['kom', 1440, 900, 0]]) {
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: !!t, isMobile: !!t }); const p = await c.newPage();
    p.on('pageerror', e => console.log(n, 'BŁĄD', e.message)); p.on('console', m => m.type() === 'error' && console.log(n, m.text()));
    await p.goto(URL); await p.evaluate(siew); await p.reload(); await p.click('#z-lacina'); await p.waitForTimeout(600);
    await p.screenshot({ path: O + n + '-1.png' });
    await p.evaluate(() => document.querySelectorAll('[data-lac=swiat]')[4].click()); await p.waitForTimeout(900);
    await p.screenshot({ path: O + n + '-2.png' });
    console.log(n, 'szerokość', await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]));
    await c.close();
  }
  await b.close();
})();
