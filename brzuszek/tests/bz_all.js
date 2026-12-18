// node work/bz_all.js [SITE_DIR] – otwiera każde pytanie Wiaderka przy 320, 390 i 1280 px: błędy JS, przewijanie w bok, puste odpowiedzi
const {chromium} = require('playwright');
(async () => {
  const site = process.argv[2] || 'site';
  const b = await chromium.launch(); let bad = 0;
  for (const [w, h] of [[320, 700], [390, 844], [1280, 900]]) {
    const p = await b.newPage({viewport: {width: w, height: h}});
    const er = []; p.on('pageerror', e => er.push(e.message)); p.on('console', m => { if (m.type() === 'error') er.push(m.text()); });
    await p.goto('file://' + process.cwd() + '/' + site + '/index.html'); await p.waitForTimeout(500);
    const lb = await p.$('#langbox [data-v=la]'); if (lb && await lb.isVisible()) { await lb.click(); await p.waitForTimeout(300); }
    let ids = [], over = [], empty = [], counts = {};
    for (const sys of ['pok', 'mp']) {
      await p.evaluate(h => { location.hash = h; }, '#bazum-' + sys); await p.waitForTimeout(500);
      const l = await p.$$eval('[data-act="bzq"]', x => x.map(e => e.getAttribute('data-v')));
      counts[sys] = l.length; ids = ids.concat(l);
      if (await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) > 0) over.push('lista ' + sys);
    }
    for (const id of ids) {
      await p.evaluate(h => { location.hash = h; }, '#bazum/' + id); await p.waitForTimeout(90);
      const r = await p.evaluate(() => ({o: document.documentElement.scrollWidth - innerWidth, n: document.querySelectorAll('#app li').length, t: (document.querySelector('#app h1') || {}).textContent || ''}));
      if (r.o > 0) over.push(id + ':' + r.o); if (r.n < 2 || !r.t) empty.push(id);
    }
    console.log(w + 'px: pytań', JSON.stringify(counts), '| przewijanie w bok:', over.length, over.slice(0, 6), '| puste:', empty.length, empty.slice(0, 6), '| błędy JS:', er.length, er.slice(0, 2));
    bad += over.length + empty.length + er.length; await p.close();
  }
  console.log(bad ? 'FAIL' : 'OK'); await b.close();
})();
