// Zrzuty widoków: node widoki.js plik.html katalog [filtr] [skala]
// filtr: fragmenty nazw po przecinku, np. "baza,wym-karta" albo "poziom"
const { chromium } = require('playwright'); const fs = require('fs');
const [, , plik, kat, filtr = '', skala] = process.argv; fs.mkdirSync(kat, { recursive: true });
const siewLac = () => {
  const S = { v: 1, k: {}, d: {}, z: {}, ses: null, learn: {}, u: {} }; let r = 7; const los = () => (r = (r * 16807) % 2147483647) / 2147483647;
  NERWOWY_LACINA.worlds.forEach((w, wi) => w.sections.forEach((s, si) => { const p = wi === 0 ? [1, .55, .2, 0, 0, 0][si] : wi === 1 ? [.8, .1][si] || 0 : wi === 2 ? 1 : 0;
    s.items.forEach(i => { const k = i.pl + '|' + i.la + (i.ctx ? '|' + i.ctx.la : ''); if (los() < p || p === 1) S.k[k] = 'k'; else if (p && los() < .35) { S.k[k] = 'm'; S.z[k] = 1; } }); }));
  const d = new Date(); for (let i = 0; i < 4; i++) { S.d[`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`] = 30 + i; d.setDate(d.getDate() - 1); }
  localStorage.setItem('nerwowy-lacina', JSON.stringify(S));
};
const siewBaza = () => { localStorage.setItem('nerwowy-umiem', '["08-1","08-4","08-5","08-6","08-7","08-9"]'); localStorage.setItem('nerwowy-powtorz', '["08-2","08-8"]'); };
const siewWym = () => localStorage.setItem('nerwowy-wym', JSON.stringify({ v: 1, s: { 's-pp': 'k', 'z-ji': 'm', 't-twarz': 'k', 't-luk': 'k', 'o-krt': 'k' }, z: { 't-kolo': 1 }, ses: null, rand: 0, bz: 0, cz: 0 }));
const kl = (p, s) => p.evaluate(s => { const e = [...document.querySelectorAll(s)].find(x => x.offsetParent !== null || x.getClientRects().length); if (!e) throw new Error('nie ma ' + s); e.click(); }, s);
const cz = (p, ms = 600) => p.waitForTimeout(ms);
const wiem = p => p.evaluate(() => { const q = document.querySelector('.lac-okno .lac-q'); const t = q.childNodes[0].textContent.replace(/\u00a0/g, ' '); for (const w of NERWOWY_LACINA.worlds) for (const s of w.sections) for (const i of s.items) if (i.pl === t || i.la === t) return i.la; });
const V = {
  'baza-lista': { r: 'pzTK', f: async p => {} },
  'baza-umiem': { r: 'pzT', s: [siewBaza], f: async p => {} },
  'baza-nizej': { r: 'pzT', s: [siewBaza], f: async p => { await p.evaluate(() => scrollTo(0, 1500)); } },
  'baza-dol': { r: 'pzT', f: async p => { await p.evaluate(() => scrollTo(0, 99999)); } },
  'baza-pytanie': { r: 'pzTK', s: [siewBaza], f: async p => { await kl(p, '.lista [data-pytanie="08-3"]'); } },
  'baza-pytanie2': { r: 'pzT', f: async p => { await kl(p, '[data-czesc="1"]'); await cz(p, 200); await kl(p, '.lista [data-pytanie="09-14"]'); } },
  'baza-pytanie3': { r: 'pz', f: async p => { await kl(p, '[data-czesc="2"]'); await cz(p, 200); await kl(p, '.lista [data-pytanie="10-1"]'); } },
  'baza-brak': { r: 'pzT', f: async p => { await p.fill('.szukaj input', 'kolano'); } },
  'baza-szukaj': { r: 'pz', f: async p => { await p.fill('.szukaj input', 'komor'); } },
  'baza-komplet': { r: 'pzT', s: [() => localStorage.setItem('nerwowy-umiem', JSON.stringify(NERWOWY[0].pytania.map(p => p.id)))], f: async p => {} },
  'baza-zmysly': { r: 'pz', f: async p => { await kl(p, '[data-czesc="2"]'); } },
  'baza-obwodowy': { r: 'pz', f: async p => { await kl(p, '[data-czesc="1"]'); } },
  'wym-talie': { r: 'pzTK', s: [siewWym], f: async p => { await kl(p, '#z-wymienianka'); } },
  'wym-talie-dol': { r: 'pz', s: [siewWym], f: async p => { await kl(p, '#z-wymienianka'); await cz(p, 200); await p.evaluate(() => scrollTo(0, 99999)); } },
  'wym-karta': { r: 'pzTK', s: [siewWym], f: async p => { await kl(p, '#z-wymienianka'); await cz(p, 200); await kl(p, '[data-v="deck:z-glowa"]'); } },
  'wym-odslonieta': { r: 'pzTK', s: [siewWym], f: async p => { await kl(p, '#z-wymienianka'); await cz(p, 200); await kl(p, '[data-v="deck:z-glowa"]'); await cz(p); await kl(p, '[data-wym=pokaz]'); } },
  'wym-12': { r: 'pz', s: [siewWym], f: async p => { await kl(p, '#z-wymienianka'); await cz(p, 200); await kl(p, '[data-v="card:z-zat"], .wym-talie section:nth-child(2) .wym-wiersz:nth-child(2) button'); await cz(p); await kl(p, '[data-wym=pokaz]'); } },
  'wym-malo': { r: 'pzT', s: [siewWym], f: async p => { await kl(p, '#z-wymienianka'); await cz(p, 200); await kl(p, '[data-v="card:s-ztr"]'); } },
  'wym-malo-odslonieta': { r: 'pzT', s: [siewWym], f: async p => { await kl(p, '#z-wymienianka'); await cz(p, 200); await kl(p, '[data-v="card:s-ztr"]'); await cz(p); await kl(p, '[data-wym=pokaz]'); } },
  'wym-przeglad': { r: 'pzT', s: [siewWym], f: async p => { await kl(p, '#z-wymienianka'); await cz(p, 200); await kl(p, '[data-wym=plan]'); await cz(p, 200); await kl(p, '.wym-kratka[data-v="z-ji"]'); } },
  'wym-wynik': { r: 'pzT', s: [siewWym], f: async p => { await kl(p, '#z-wymienianka'); await cz(p, 200); await kl(p, '[data-v="deck:s-jamy"]'); await cz(p); await kl(p, '[data-wym=pokaz]'); await cz(p); await kl(p, '[data-wym=ocena][data-v="1"]'); await cz(p, 1400); } },
  'lac-wybor': { r: 'pzTK', s: [siewLac], f: async p => { await kl(p, '#z-lacina'); } },
  'lac-wybor-czaszkowe': { r: 'pzT', s: [siewLac], f: async p => { await kl(p, '#z-lacina'); await cz(p, 200); await kl(p, '#p-lacina [data-lac=czesc][data-v=obwodowy]'); await cz(p, 200); await kl(p, '[data-lac=swiat][data-v=czaszkowe]'); } },
  'lac-fiszka': { r: 'pzTK', s: [siewLac], f: async p => { await kl(p, '#z-lacina'); await cz(p, 200); await kl(p, '.lac-start'); await cz(p, 2200); for (const v of [1, 1, 1, 0, 1, 1, 1, 1, 1]) { await kl(p, '.lac-dol .przejdz'); await cz(p, 420); await kl(p, `[data-lac=ocen][data-v="${v}"]`); await cz(p, 480); } } },
  'lac-fiszka-odwrocona': { r: 'pzT', s: [siewLac], f: async p => { await kl(p, '#z-lacina'); await cz(p, 200); await kl(p, '.lac-start'); await cz(p, 2200); await kl(p, '.lac-dol .przejdz'); } },
  'lac-wpisywanie': { r: 'pzT', s: [siewLac], f: async p => { await kl(p, '#z-lacina'); await cz(p, 200); await p.evaluate(() => document.querySelector('.lac-belka [data-v=wpisz], .lac-ustaw [data-v=wpisz]')?.click()); if (!(await p.$('.lac-belka [data-v=wpisz]'))) { await kl(p, '[data-lac=ustawienia]'); await kl(p, '.lac-ustaw [data-v=wpisz]'); } await kl(p, '.lac-start'); await cz(p, 2200); await p.fill('#lac-in', await wiem(p)); await p.press('#lac-in', 'Enter'); } },
  'lac-abcd': { r: 'pzT', s: [siewLac], f: async p => { await kl(p, '#z-lacina'); await cz(p, 200); await p.evaluate(() => document.querySelector('.lac-belka [data-v=naucz]')?.click()); await kl(p, '.lac-start'); await cz(p, 2200); } },
  'lac-wynik': { r: 'pzT', s: [siewLac], f: async p => { await kl(p, '#z-lacina'); await cz(p, 200); await p.evaluate(() => { const w = NERWOWY_LACINA.worlds[0].sections[1], S = JSON.parse(localStorage['nerwowy-lacina']); w.items.forEach((i, n) => { const k = i.pl + '|' + i.la + (i.ctx ? '|' + i.ctx.la : ''); if (n > 2) S.k[k] = 'k'; else delete S.k[k]; }); S.u = { pomin: true }; localStorage['nerwowy-lacina'] = JSON.stringify(S); }); await p.reload(); await kl(p, '#z-lacina'); await cz(p, 300); await kl(p, '.lac-start'); await cz(p, 2200); for (let i = 0; i < 3; i++) { await kl(p, '.lac-dol .przejdz'); await cz(p, 420); await kl(p, '[data-lac=ocen][data-v="1"]'); await cz(p, 700); } await cz(p, 2600); } },
  'lac-szufladka': { r: 'pz', s: [siewLac], f: async p => { await kl(p, '#z-lacina'); await cz(p, 200); await kl(p, '[data-lac=szufladka]'); } },
  'lac-lista': { r: 'pz', s: [siewLac], f: async p => { await kl(p, '#z-lacina'); await cz(p, 200); await kl(p, '[data-lac=lista]'); } },
  'puste-atlas': { r: 'pzTK', f: async p => { await kl(p, '#z-atlas'); } },
  'puste-notatki': { r: 'pzT', f: async p => { await kl(p, '#z-notatki'); } },
};
const R = { p: ['poziom', 1280, 800, 2, 1], z: ['pion', 800, 1280, 2, 1], T: ['telefon', 390, 844, 3, 1], K: ['komputer', 1440, 900, 2, 0] };
(async () => {
  const b = await chromium.launch(); const ff = filtr.split(',').filter(Boolean);
  for (const [n, v] of Object.entries(V)) for (const l of v.r) {
    const [rn, w, h, s, t] = R[l], nazwa = `${n}-${rn}`; if (ff.length && !ff.some(x => nazwa.startsWith(x) || rn === x)) continue;
    const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: +skala || s, hasTouch: !!t, isMobile: !!t }); const p = await c.newPage();
    p.on('pageerror', e => console.log(nazwa, 'BŁĄD', e.message.slice(0, 200))); p.on('console', m => m.type() === 'error' && console.log(nazwa, 'KONSOLA', m.text().slice(0, 200)));
    try {
      await p.goto('file://' + plik); if (v.s) { for (const s of v.s) await p.evaluate(s); await p.reload(); }
      await p.evaluate(() => document.fonts.ready); await cz(p, 350); await v.f(p); await p.evaluate(() => document.activeElement && document.activeElement.id !== 'lac-in' && document.activeElement.blur()); await cz(p, 1100);
      await p.screenshot({ path: `${kat}/${nazwa}.png` });
      const szer = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (szer > 0) console.log(nazwa, 'SZERSZA o', szer);
    } catch (e) { console.log(nazwa, 'NIEUDANE', e.message.slice(0, 160)); }
    await c.close();
  }
  await b.close();
})();
