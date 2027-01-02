// node szuf_test.js <index.html> – Łacina: pierwsza pomyłka = szufladka; dobra odpowiedź za 1. razem w sesji szufladki = wychodzi
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const file = 'file://' + path.resolve(process.argv[2]); const b = await chromium.launch(); let bad = 0;
  const ok = (c, m) => { if (!c) { bad++; console.log('  !!', m) } else console.log('  ok', m) };
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto(file + '#lacina'); await p.waitForTimeout(500);
  await p.evaluate(() => { const x = document.querySelector('#langbox [data-v=la]'); if (x) x.click(); }); await p.waitForTimeout(250);
  const zt = await p.evaluate(() => document.querySelector('.zempty') && document.querySelector('.zempty').textContent);
  ok(/za pierwszym razem/.test(zt || ''), 'opis szufladki: ' + (zt || '').slice(0, 90));
  await p.evaluate(() => document.querySelector('.tile[data-v="preparaty"]').click()); await p.waitForTimeout(300);
  await p.evaluate(() => { document.querySelector('[data-act=none]').click(); const s = document.querySelector('.sec[data-v="prep-pluca"]'); s.click(); }); await p.waitForTimeout(200);
  await p.evaluate(() => { const m = document.querySelector('[data-act=opt][data-k=mode][data-v=fiszki]'); if (m) m.click(); }); await p.waitForTimeout(150);
  await p.evaluate(() => document.querySelector('[data-act=start]').click()); await p.waitForTimeout(500);
  const z = () => p.evaluate(() => { const s = JSON.parse(localStorage.getItem('naczyniarum:v2') || '{}'); return Object.keys(s.z || {}).filter(k => s.z[k].in) });
  // 1. karta: „jeszcze nie” (pierwsza pomyłka), 2. karta: „umiem”
  const card = () => p.evaluate(() => (document.querySelector('.card .q, .fc .q, #stage') || document.body).textContent.replace(/\s+/g, ' ').slice(0, 80));
  console.log('   karta 1:', await card());
  await p.keyboard.press('Space'); await p.waitForTimeout(250); await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(500);
  let zz = await z(); ok(zz.length === 1, 'po 1. pomyłce w szufladce: ' + JSON.stringify(zz));
  await p.keyboard.press('Space'); await p.waitForTimeout(250); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(500);
  zz = await z(); ok(zz.length === 1, 'dobra odpowiedź nie dokłada: ' + JSON.stringify(zz));
  ok(!errs.length, 'błędy JS: ' + errs.join(' | '));
  await b.close(); console.log(bad ? 'NIEZALICZONE: ' + bad : 'OK');
})();
