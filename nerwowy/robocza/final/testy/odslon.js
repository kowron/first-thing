// czy po odsłonięciu listy przód karty stoi w miejscu; czy cała lista mieści się na ekranie
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), plik = process.argv[2];
  for (const [n, w, h] of [['poziom', 1280, 800], ['pion', 800, 1280], ['1024', 1024, 768], ['komputer', 1440, 900]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto('file://' + plik); await p.evaluate(() => document.fonts.ready);
    const karty = await p.evaluate(() => NERWOWY_WYM.secs.flatMap(s => s.decks.flatMap(d => d.cards.map(k => k.id))));
    for (const id of karty) {
      await p.evaluate(id => { localStorage.setItem('nerwowy-wym', JSON.stringify({ v: 1, s: {}, z: {}, ses: { ids: [id], q: [id], done: 0, total: 1, fails: {}, att: {}, miss: [], first: 0, label: 'x', key: 'card:' + id }, rand: 0, bz: 0, cz: 0 })); }, id);
      await p.goto('file://' + plik + '?' + Math.random()); await p.click('#z-wymienianka'); await p.waitForTimeout(120);
      await p.evaluate(id => { const s = NERWOWY_WYM.secs.findIndex(s => s.decks.some(d => d.cards.some(k => k.id === id))); document.querySelectorAll('#p-wymienianka .czesci button')[s].click(); }, id); await p.waitForTimeout(80);
      if (!await p.$(`[data-v="card:${id}"]`)) { console.log(n, id, 'brak wiersza'); continue; }
      await p.evaluate(id => document.querySelector(`[data-v="card:${id}"]`).click(), id); await p.waitForTimeout(500);
      const m = () => p.evaluate(() => { const t = s => { const e = document.querySelector(s); return e ? Math.round(e.getBoundingClientRect().top) : null; }; return { h2: t('#wym-tytul'), ile: t('.wym-ilosc'), dok: t('.wym-dok'), tyl: t('.wym-tyl'), kon: Math.round(document.querySelector('.wym-tyl').getBoundingClientRect().bottom), kl: document.querySelector('.wym-karta').className.replace('wym-karta', '').trim(), med: document.querySelector('.wym-medal .zd').offsetWidth, h: innerHeight }; });
      const a = await m(); await p.evaluate(() => document.querySelector('[data-wym=pokaz]').click()); await p.waitForTimeout(150); const z = await m();
      const r = ['h2', 'ile', 'dok', 'tyl'].map(k => z[k] - a[k]); console.log(n, id.padEnd(8), 'skok h2/ile/dok/tył', r.join(' '), r.some(x => x) ? '  <<<' : '', '| medalion', a.med, z.med, '|', z.kl, '| dół listy', z.kon, 'z', z.h);
    } await p.close(); }
  await b.close(); })();
