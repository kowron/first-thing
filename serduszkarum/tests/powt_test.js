// node powt_test.js <index.html> – Bazum: nowe -> do powtórzenia -> (kolejne otwarcie) -> umiem; cofanie; lista, licznik, sekcja, powrót
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const file = 'file://' + path.resolve(process.argv[2]);
  const b = await chromium.launch();
  let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('  !!', m); } else console.log('  ok', m); };
  for (const [w, h] of [[390, 844], [1280, 900]]) {
    console.log('== szerokość', w);
    const ctx = await b.newContext({ viewport: { width: w, height: h } });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.goto(file + '#bazum-odd'); await p.waitForTimeout(500);
    await p.evaluate(() => { const x = document.querySelector('#langbox [data-v=la]'); if (x) x.click(); }); await p.waitForTimeout(200);
    const id = 'gronko';
    const st = () => p.evaluate(() => { const bt = document.querySelector('.bzu'); const s = JSON.parse(localStorage.getItem('naczyniarum:bazum:v1') || '{}');
      return { btn: bt && bt.textContent.trim(), cls: bt && bt.className, pressed: bt && bt.getAttribute('aria-pressed'), u: Object.keys(s.u || {}), p: Object.keys(s.p || {}), toast: (document.querySelector('.toast') || {}).textContent }; });
    const click = async () => { await p.evaluate(() => document.querySelector('.bzu').click()); await p.waitForTimeout(150); };
    await p.evaluate(v => location.hash = '#bazum/' + v, id); await p.waitForTimeout(300);
    let s = await st(); ok(s.btn === 'Przerobione' && !s.u.length && !s.p.length, 'nowe: ' + s.btn);
    await click(); s = await st(); ok(s.btn === 'Do powtórzenia' && s.p.includes(id) && !s.u.includes(id) && s.pressed === 'true', 'po 1. razie: ' + s.btn + ' | ' + s.toast);
    await click(); s = await st(); ok(s.btn === 'Przerobione' && !s.p.includes(id), 'cofnięcie w tym samym otwarciu: ' + s.btn + ' | ' + s.toast);
    await click(); s = await st(); ok(s.btn === 'Do powtórzenia', 'znów 1. raz');
    // na liście: sekcja „Do powtórzenia”, kropka, licznik
    await p.evaluate(() => document.querySelector('[data-act=bzhome]').click()); await p.waitForTimeout(400);
    let L = await p.evaluate(v => ({ rep: [...document.querySelectorAll('.bzrep .bzr, .bzr.rep')].map(x => x.getAttribute('data-v')), hasRep: !!document.querySelector('.bzrep'), dots: document.querySelectorAll('.bzr[data-v="' + v + '"] .d.m').length,
      bar: (document.querySelector('.bzp') || {}).textContent, head: [...document.querySelectorAll('.lsec h3 small .m')].map(x => x.textContent),
      overflow: document.documentElement.scrollWidth > innerWidth + 1, y: (() => { const r = document.querySelector('.bzr:not(.rep)[data-v="' + v + '"]'); return r && Math.round(r.getBoundingClientRect().top); })() }), id);
    ok(L.rep.length === 0 && !L.hasRep, 'brak osobnej grupy: ' + JSON.stringify(L.rep));
    ok(L.dots === 1, 'znaczek do powtórzenia przy pytaniu w kategorii: ' + L.dots);
    ok(/Do powtórzenia 1/.test(L.bar), 'pasek: ' + L.bar);
    ok(L.head.length === 1, 'nagłówek kategorii: ' + L.head.join(','));
    ok(!L.overflow, 'bez poziomego przewijania');
    // drugie otwarcie (z sekcji Do powtórzenia) -> „Powtórzone – umiem” -> umiem
    await p.evaluate(v => document.querySelector('.bzr[data-v="' + v + '"]').click(), id); await p.waitForTimeout(400);
    s = await st(); ok(s.btn === 'Powtórzone – umiem' && /two/.test(s.cls), 'kolejne otwarcie: ' + s.btn);
    await click(); s = await st(); ok(s.btn === 'Umiem' && s.u.includes(id) && !s.p.includes(id), 'po 2. razie: ' + s.btn + ' | ' + s.toast);
    await p.evaluate(() => document.querySelector('[data-act=bzhome]').click()); await p.waitForTimeout(400);
    L = await p.evaluate(v => ({ rep: document.querySelectorAll('.bzrep').length, kn: document.querySelectorAll('.bzr.kn[data-v="' + v + '"] .d.k').length, bar: document.querySelector('.bzp').textContent }), id);
    ok(L.rep === 0 && L.kn === 1 && /Umiem 1 z/.test(L.bar), 'lista po umiem: ' + JSON.stringify(L));
    // umiem -> klik -> wraca do nauki
    await p.evaluate(v => location.hash = '#bazum/' + v, id); await p.waitForTimeout(300);
    await click(); s = await st(); ok(s.btn === 'Przerobione' && !s.u.length && !s.p.length, 'umiem -> wraca do nauki: ' + s.toast);
    // stary zapis (tylko u) dalej działa jako „umiem”
    await p.evaluate(() => localStorage.setItem('naczyniarum:bazum:v1', JSON.stringify({ u: { zrazik: 1 }, last: 'zrazik', ls: {}, sys: 'odd' })));
    await p.reload(); await p.waitForTimeout(500);
    await p.evaluate(() => { location.hash = '#bazum/zrazik' }); await p.waitForTimeout(300);
    s = await st(); ok(s.btn === 'Umiem', 'stary zapis bez „p”: ' + s.btn);
    // pierwsze oznaczenie, wyjście do innej zakładki i powrót = kolejne otwarcie
    await p.evaluate(() => { location.hash = '#bazum/gronko' }); await p.waitForTimeout(300); await click();
    await p.evaluate(() => { location.hash = '#lacina' }); await p.waitForTimeout(300);
    await p.evaluate(() => { location.hash = '#bazum/gronko' }); await p.waitForTimeout(300);
    s = await st(); ok(s.btn === 'Powtórzone – umiem', 'po wyjściu z Bazum: ' + s.btn);
    if (w === 390) await p.screenshot({ path: path.resolve(__dirname, 'powt_q.png') });
    await p.evaluate(() => document.querySelector('[data-act=bzhome]').click()); await p.waitForTimeout(400);
    await p.evaluate(() => { const s = document.querySelector('.bzr .d.m'); if (s) window.scrollTo(0, s.getBoundingClientRect().top + scrollY - 160); }); await p.waitForTimeout(200);
    if (w === 390) await p.screenshot({ path: path.resolve(__dirname, 'powt_list.png') });
    ok(!errs.length, 'błędy JS: ' + errs.join(' | '));
    await ctx.close();
  }
  await b.close();
  console.log(bad ? 'NIEZALICZONE: ' + bad : 'OK');
})();
