// node analog_test.js <index.html> – pytania analogiczne w Bazum: lista, plakietka, otwarcie pytania, brak błędów JS
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const file = 'file://' + path.resolve(process.argv[2]);
  const browser = await chromium.launch();
  let bad = 0;
  for (const [w, h] of [[390, 800], [1280, 900]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    const errs = [];
    page.on('pageerror', e => errs.push(String(e)));
    for (const sys of ['odd', 'krw']) {
      await page.goto(file + '#bazum-' + sys);
      await page.waitForTimeout(500);
      await page.evaluate(() => { const b = document.querySelector('#langbox [data-v=la]'); if (b) b.click(); });
      await page.waitForTimeout(250);
      const r = await page.evaluate(() => {
        const secs = [...document.querySelectorAll('.lsec[id]')];
        const last = secs[secs.length - 1];
        const lead = document.querySelector('.lead.bzl p');
        return {
          lead: lead ? lead.textContent.trim().slice(0, 130) : null,
          cats: secs.map(s => s.id.slice(4) + ':' + s.querySelectorAll('.bzr').length),
          lastId: last && last.id, anx: !!(last && last.querySelector('.anx')),
          badges: last ? last.querySelectorAll('.fq.fa').length : 0,
          badgesElsewhere: document.querySelectorAll('.lsec:not(:last-of-type) .fq.fa').length,
          rows: document.querySelectorAll('.bzr').length,
          overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
          firstAn: last && last.querySelector('.bzr') ? last.querySelector('.bzr').getAttribute('data-v') : null,
        };
      });
      console.log(w, sys, JSON.stringify(r));
      if (!/^bzc-analog-/.test(r.lastId || '') || !r.anx || !r.badges || r.badgesElsewhere || r.overflow) { bad++; console.log('  !! lista'); }
      // otwórz wszystkie pytania analogiczne po kolei
      const ids = await page.evaluate(() => [...document.querySelectorAll('.lsec:last-of-type .bzr')].map(b => b.getAttribute('data-v')));
      for (const id of ids) {
        await page.evaluate(v => document.querySelector('.bzr[data-v="' + v + '"]').click(), id);
        await page.waitForTimeout(120);
        const q = await page.evaluate(() => ({
          h1: (document.querySelector('.lead.bzh h1') || {}).textContent, grp: (document.querySelector('.bzm') || {}).textContent,
          li: document.querySelectorAll('.bzs li, .bza li').length || document.querySelectorAll('main li').length,
          rd: !!document.querySelector('.rd'), overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
        }));
        if (!q.h1 || !q.li || !q.rd || q.overflow || !/analogiczne/i.test(q.grp || '')) { bad++; console.log('  !! pytanie', id, JSON.stringify(q)); }
        await page.evaluate(() => document.querySelector('[data-act=bzhome]').click());
        await page.waitForTimeout(120);
      }
      console.log('   otwarto', ids.length, 'pytań analogicznych');
    }
    if (errs.length) { bad++; console.log('BŁĘDY JS', errs.slice(0, 3)); }
    await page.screenshot({ path: path.resolve(__dirname, 'analog_' + w + '.png') });
    await page.close();
  }
  await browser.close();
  console.log(bad ? 'NIEZALICZONE: ' + bad : 'OK');
})();
