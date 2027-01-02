const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + process.cwd() + '/site/index.html'); await p.waitForTimeout(800);
  const tabs = await p.$$eval('.tabs button', bs => bs.map(x => x.id + ':' + x.textContent.trim()));
  console.log('tabs', tabs.join(' | '));
  const html = await p.content();
  for (const t of ['obniżacz przegrody nosowej', 'm. obniżacz przegrody', 'sięga częściowo aż do chrząstki skrzydłowej większej', 'Trójkąt osierdziowy', 'okrężna, zamknięta warstwa', 'Przestrzeń włóknista żebrowo-przeponowa'])
    console.log(JSON.stringify(t), html.split(t).length - 1);
  // open notes tab and respiratory chapter
  const nt = await p.$('#t-notatki, [data-v="notatki"]'); if (nt) { await p.evaluate(()=>document.querySelector('#t-notatki').click()); await p.waitForTimeout(500); }
  const ch = await p.$$eval('[data-act]', els => els.filter(e => /oddech/i.test(e.textContent)).slice(0, 5).map(e => e.dataset.act + '/' + (e.dataset.v || '') + ':' + e.textContent.trim().slice(0, 40)));
  console.log('oddech buttons', ch.join(' || '));
  await p.screenshot({ path: 'work_odd_note/smoke1.png' });
  await p.evaluate(()=>document.querySelector('#t-atlas').click()); await p.waitForTimeout(2500);
  await p.screenshot({ path: 'work_odd_note/smoke2.png' });
  console.log('errors', errs.length, errs.slice(0, 5));
  await b.close();
})();
