// node prep_test.js <index.html> – Łacina: tryb „Na preparatach (źródło: bajers)” – kafelki, działy, sesja, angielski
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const file = 'file://' + path.resolve(process.argv[2]); const b = await chromium.launch(); let bad = 0;
  const ok = (c, m) => { if (!c) { bad++; console.log('  !!', m) } else console.log('  ok', m) };
  for (const [w, h] of [[390, 844], [320, 700], [1280, 900]]) {
    console.log('== ' + w);
    const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.goto(file + '#lacina'); await p.waitForTimeout(500);
    await p.evaluate(() => { const x = document.querySelector('#langbox [data-v=la]'); if (x) x.click(); }); await p.waitForTimeout(250);
    let r = await p.evaluate(() => ({ tiles: [...document.querySelectorAll('.tiles .tile')].map(t => t.querySelector('b').textContent), n: (document.querySelector('.tiles') || {}).dataset && document.querySelector('.tiles').dataset.n,
      over: document.documentElement.scrollWidth > innerWidth + 1, rects: [...document.querySelectorAll('.tiles .tile')].map(t => { const q = t.getBoundingClientRect(); return [Math.round(q.left), Math.round(q.top), Math.round(q.width)] }) }));
    ok(r.tiles.length === 5 && r.tiles[4] === 'Na preparatach (źródło: bajers)', 'kafelki: ' + r.tiles.join(' | '));
    ok(!r.over, 'bez poziomego przewijania; kafelki ' + JSON.stringify(r.rects));
    await p.evaluate(() => document.querySelector('.tile[data-v="preparaty"]').click()); await p.waitForTimeout(400);
    r = await p.evaluate(() => ({ h1: document.querySelector('.lead h1').textContent, lead: document.querySelector('.lead p').textContent.slice(0, 160), eb: document.querySelector('.lead .eyebrow').textContent,
      secs: [...document.querySelectorAll('.secs .sec')].map(s => s.textContent.replace(/\s+/g, ' ').trim().slice(0, 70)), dots: document.querySelectorAll('.matrix i').length, over: document.documentElement.scrollWidth > innerWidth + 1 }));
    ok(r.secs.length === 11 && r.dots > 150, 'działy ' + r.secs.length + ', kropek ' + r.dots + ' | ' + r.h1 + ' | ' + r.eb);
    console.log('     ' + r.lead); console.log('     ' + r.secs.slice(0, 3).join(' || '));
    ok(!r.over, 'bez poziomego przewijania (tryb)');
    if (w === 390) await p.screenshot({ path: path.resolve(__dirname, 'prep_home.png') });
    await p.evaluate(() => document.querySelector('[data-act=all]').click()); await p.waitForTimeout(200);
    await p.evaluate(() => { const x = document.querySelector('[data-act=start]'); if (x) x.click(); }); await p.waitForTimeout(500);
    r = await p.evaluate(() => ({ view: document.body.className, card: (document.querySelector('.fc, .card.q, .qcard, .ses') || document.querySelector('main') || {}).textContent }));
    ok(/./.test(r.card || ''), 'sesja ruszyła: ' + (r.card || '').replace(/\s+/g, ' ').slice(0, 90));
    if (w === 390) await p.screenshot({ path: path.resolve(__dirname, 'prep_ses.png') });
    ok(!errs.length, 'błędy JS: ' + errs.join(' | '));
  }
  // angielski
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto(file + '#lacina'); await p.waitForTimeout(500);
  await p.evaluate(() => { const x = document.querySelector('#langbox [data-v=en]') || document.querySelector('#langbox [data-v=fipat]') || [...document.querySelectorAll('#langbox button')].pop(); if (x) x.click(); }); await p.waitForTimeout(300);
  await p.evaluate(() => { const t = document.querySelector('.tile[data-v="preparaty"]'); if (t) t.click(); }); await p.waitForTimeout(300);
  const r = await p.evaluate(() => ({ h1: (document.querySelector('.lead h1') || {}).textContent, secs: document.querySelectorAll('.secs .sec').length, tiles: document.querySelectorAll('.tiles .tile').length }));
  ok(r.tiles === 5 && r.secs === 11, 'angielski: ' + JSON.stringify(r)); ok(!errs.length, 'błędy JS (ang.): ' + errs.join(' | '));
  await b.close(); console.log(bad ? 'NIEZALICZONE: ' + bad : 'OK');
})();
