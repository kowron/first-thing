#!/usr/bin/env node
// Każdy rozdział na tablecie i telefonie: czytelnik przelatuje rozdział w dół i w górę, a potem staje przy każdej rycinie.
//   node rozdzialy.mjs KATALOG_WYDANIA [zrzuty] [rozdział …]      EKRAN=tablet|telefon – tylko jeden; LIMIT=240 – sekundy na rozdział
// Sprawdza: konsolę i zapytania na zewnątrz, tabele (niepuste, mieszczą się albo przewijają we własnym polu), stronę w bok, surowe znaki formatu („>”, „**”, „~~”, „@…”),
// odnośniki do podrozdziałów, których nie ma, ryciny rysowane także w nocy, i to, że każda rycina, którą widać na ekranie, jest narysowana (w planszy 3D liczą się punkty obrazu), a po przejściu rozdziału nic nie wisi w stanie wczytywania. Kod wyjścia 1, gdy coś jest źle.
import fs from 'fs'; import http from 'http'; import path from 'path'; import { createRequire } from 'module';
const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright'), D = path.resolve(process.argv[2]), ZRZ = process.argv[3], wyb = process.argv.slice(4), LIMIT = (+process.env.LIMIT || 240) * 1000, NA_RYCINE = 30000; if (ZRZ) fs.mkdirSync(ZRZ, { recursive: true });
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => fs.readFile(path.join(D, decodeURIComponent(q.url.split('?')[0])), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': TYP[path.extname(q.url.split('?')[0])] || 'application/octet-stream' }); r.end(b); })).listen(0), B = 'http://localhost:' + srv.address().port + '/';
const EKR = { tablet: [1280, 800], telefon: [360, 780] }; let zleRazem = 0;

/** w przeglądarce: stan rycin, które widać; pusta lista = wszystkie narysowane */
const niegotowe = () => {
  const S = NERWOWY_RYCINY.Scena, zle = [], duze = e => { const b = e.getBoundingClientRect(); return b.width > 40 && b.height > 30; };
  for (const pole of document.querySelectorAll('#p-notatki .nt-pole')) {
    const b = pole.getBoundingClientRect(), id = pole.closest('.nt-kot')?.dataset.r || NotatkiDzialu.stan().widac, widac = Math.min(b.bottom, innerHeight) - Math.max(b.top, 0); if (!b.width || widac < b.height * .6) continue;
    if (pole.querySelector('.nt-odbitka canvas')) continue; if (pole.matches('.zmienia') || pole.querySelector('.nt-czeka')) { zle.push(id + ': wczytuje się'); continue; }
    if (pole.querySelector('.nt-nie-ma')) continue; const ob = [...pole.querySelectorAll('.nt-obraz :is(svg, img), .nt-sch svg')].filter(duze); if (ob.some(e => e.localName !== 'img' || e.naturalWidth) && ob.some(e => e.localName === 'img' || e.querySelectorAll('path, circle, rect, line, text, image, ellipse, polygon').length > 3)) continue;
    const c = pole.querySelector('.nt-scena canvas'); if (!c || !S.A || S.A.plotno !== c) { zle.push(id + ': pusta'); continue; }
    S.A.rysuj(); const k = document.createElement('canvas'); k.width = 48; k.height = 36; const g = k.getContext('2d'); g.drawImage(c, 0, 0, 48, 36); const d = g.getImageData(0, 0, 48, 36).data, barwy = new Set(); for (let i = 0; i < d.length; i += 4) barwy.add((d[i] >> 4) + '.' + (d[i + 1] >> 4) + '.' + (d[i + 2] >> 4) + '.' + (d[i + 3] >> 6)); if (barwy.size < 12) zle.push(id + ': plansza bez obrazu (' + barwy.size + ' barw)');
  } return zle;
};
/** w przeglądarce: tekst i tabele rozdziału */
const tresc = () => {
  const T = document.querySelector('.nt-tekst'), surowe = [], W = document.createTreeWalker(T, 4); while (W.nextNode()) { const n = W.currentNode; if (/[<>]|\*\*|~~|(^|\s)@\p{L}|\{#/u.test(n.data) && !n.parentElement.closest('svg, script, style')) surowe.push(n.data.trim().slice(0, 50)); }
  const tab = [...T.querySelectorAll('.nt-tab')], zleT = tab.filter(t => { const q = t.querySelector('.nt-tabp table'), p = t.querySelector('.nt-tabp'); return !q || q.tBodies[0].rows.length < 1 || q.offsetHeight < 30 || ![...q.tBodies[0].rows].every(r => r.textContent.trim()) || t.getBoundingClientRect().right > innerWidth + 1 || (q.offsetWidth > p.clientWidth + 1 && !/auto|scroll/.test(getComputedStyle(p).overflowX)); }).map(t => (t.querySelector('.nt-tabt') || t).textContent.slice(0, 50));
  const tu = document.querySelector('.nt-rozdz.tu > button').dataset.rozdz, odn = [...T.querySelectorAll('[data-do]')], donikad = odn.filter(a => { const [r, s] = a.dataset.do.split('#'), R = NOTATKI_SPIS.r.find(x => x.id === (r || tu)); return !R || (s && !R.sek.some(x => x.id === s)); }).map(a => a.dataset.do);
  return { odn: odn.length, donikad, sek: T.querySelectorAll('.nt-sek').length, tab: tab.length, zleT, surowe, bok: document.documentElement.scrollWidth - innerWidth, probna: !!document.querySelector('.nt-proba') };
};

for (const [n, [w, h]] of Object.entries(EKR)) {
  if (process.env.EKRAN && process.env.EKRAN !== n) continue; const br = await chromium.launch(), c = await br.newContext({ viewport: { width: w, height: h }, hasTouch: true }); let p, bl, zew;
  const otworz = async () => { p = await c.newPage(); bl = []; zew = []; p.on('pageerror', e => bl.push(e.message)); p.on('console', m => /error|warning/.test(m.type()) && !/GPU stall|GL Driver/.test(m.text()) && bl.push(m.text())); p.on('request', r => { if (!r.url().startsWith(B) && !/^(data|blob):/.test(r.url())) zew.push(r.url()); }); p.on('requestfailed', r => bl.push('nieudane: ' + r.url())); p.on('response', r => r.status() >= 400 && bl.push(r.status() + ': ' + r.url())); await p.goto(B + 'index.html'); await p.evaluate(() => document.fonts.ready); await p.locator('#z-notatki').tap(); await p.waitForSelector('.nt-sek'); };
  await otworz(); const spis = await p.evaluate(() => NOTATKI_SPIS.r.map(r => r.id)), lista = await p.evaluate(() => document.querySelectorAll('.nt-lista .nt-rozdz > button').length); console.log(`\n— ${n} ${w}×${h}: rozdziałów ${spis.length}, na liście ${lista}`); if (lista !== spis.length) { zleRazem++; console.log('ŹLE  lista tematów niepełna'); }
  const R = { tab: 0, ryc: 0, zasl: 0, zle: 0 };
  for (const id of spis) {
    if (wyb.length && !wyb.includes(id)) continue; const Z = [], t0 = Date.now(); let q = null, ryc = 0, zasl = 0, noca = 0;
    const praca = (async () => {
      await p.evaluate(id => NotatkiDzialu.otworz(id), id); await p.waitForTimeout(400); q = await p.evaluate(tresc);
      if (!q.sek) Z.push('brak tekstu'); if (q.zleT.length) Z.push('tabele: ' + q.zleT.join(' | ')); if (q.surowe.length) Z.push('surowe znaki: ' + q.surowe.slice(0, 5).join(' | ')); if (q.donikad.length) Z.push('odnośniki donikąd: ' + q.donikad.join(' ')); if (q.bok > 0) Z.push(`strona szersza o ${q.bok} px`); if (q.probna && id[0] !== '_') Z.push('treść próbna');
      // przelot w dół i w górę z krótkimi postojami: plansze zaczynają się wczytywać i są porzucane w połowie
      const H = await p.evaluate(() => document.documentElement.scrollHeight), skok = h * .9, ile = Math.ceil(H / skok); for (let i = 0; i < 2 * ile; i++) { await p.evaluate(y => scrollTo(0, y), (i < ile ? i : 2 * ile - i) * skok); await p.waitForTimeout(i % 5 ? 20 : 240); }
      const czekaj = async () => { const t = Date.now(); let z; do { await p.waitForTimeout(120); z = await p.evaluate(niegotowe); } while (z.length && Date.now() - t < NA_RYCINE); Z.push(...z); return !z.length; };
      if (n === 'telefon') {
        const K = await p.evaluate(() => [...document.querySelectorAll('.nt-kot:not([data-znow])')].map(k => k.dataset.r));
        for (const k of K) { await p.evaluate(k => document.querySelector(`.nt-kot[data-r="${k}"]:not([data-znow])`).scrollIntoView({ block: 'center' }), k); await p.waitForTimeout(260); if (await czekaj()) ryc++; if (await p.evaluate(k => !!document.querySelector(`.nt-kot[data-r="${k}"] .nt-nie-ma`), k)) zasl++; }
      } else {
        const kol = await p.evaluate(() => { for (;;) { const b = document.querySelector('.nt-lewa [data-ryc="-1"]'); if (b.disabled) break; b.click(); } return NotatkiDzialu.stan().kol; });
        for (let i = 0; i < kol.length; i++) { await p.waitForTimeout(160); if (await czekaj()) ryc++; if (await p.evaluate(() => !!document.querySelector('.nt-lewa .nt-nie-ma'))) zasl++; const s = await p.evaluate(() => NotatkiDzialu.stan().widac); if (s !== kol[i]) Z.push(`w panelu ${s} zamiast ${kol[i]}`); if (i < kol.length - 1) await p.evaluate(() => document.querySelector('.nt-lewa [data-ryc="1"]').click()); }
      }
      // ryciny rysowane jeszcze raz w nocy; te w barwach Brzuszka (--fig-) mają mieć jasną kartkę także wtedy
      const rys = await p.evaluate(() => { const R = NOTATKI_R[document.querySelector('.nt-rozdz.tu > button').dataset.rozdz].ryc; return NotatkiDzialu.stan().kol.filter(k => R[k].r === 'obraz' && !R[k].brak); });
      if (rys.length) {
        await p.evaluate(() => document.querySelector('#p-notatki [data-nt=noc]').click());
        for (const k of rys) {
          if (n === 'telefon') await p.evaluate(k => document.querySelector(`.nt-kot[data-r="${k}"]:not([data-znow])`).scrollIntoView({ block: 'center' }), k); else await p.evaluate(k => { for (;;) { const s = NotatkiDzialu.stan(), d = s.kol.indexOf(k) - s.kol.indexOf(s.widac); if (!d) break; document.querySelector(`.nt-lewa [data-ryc="${Math.sign(d)}"]`).click(); } }, k);
          await p.waitForTimeout(260); if (await czekaj()) noca++; const zla = await p.evaluate(k => { const s = document.querySelector(`.nt-kot[data-r="${k}"] .nt-obraz svg, .nt-lewa .nt-obraz svg`); if (!s || !s.outerHTML.includes('--fig-')) return ''; const c = getComputedStyle(s), b = c.backgroundColor.match(/[\d.]+/g).map(Number), t = c.color.match(/[\d.]+/g).map(Number); return (b[3] ?? 1) > .9 && b[0] + b[1] + b[2] > 600 && t[0] + t[1] + t[2] < 250 ? '' : 'w nocy bez jasnej kartki: ' + k; }, k); if (zla) Z.push(zla); if (ZRZ) await p.screenshot({ path: `${ZRZ}/${n}-noc-${k}.png` });
        } await p.evaluate(() => document.querySelector('#p-notatki [data-nt=noc]').click());
      }
      if (ryc < await p.evaluate(() => NotatkiDzialu.stan().kol.length)) Z.push('nie wszystkie ryciny'); if (!await p.waitForFunction(() => !document.querySelector('#p-notatki .zmienia, #p-notatki .nt-czeka'), null, { timeout: 15000 }).then(() => 1, () => 0)) Z.push('w stanie wczytywania zostało: ' + await p.evaluate(() => document.querySelectorAll('#p-notatki .zmienia, #p-notatki .nt-czeka').length)); if (ZRZ) await p.screenshot({ path: `${ZRZ}/${n}-${id}.png` });
    })();
    let zegar; const wCzas = await Promise.race([praca.then(() => true, e => { Z.push('próba przerwana: ' + e.message.split('\n')[0]); return true; }), new Promise(r => { zegar = setTimeout(r, LIMIT, false); })]); clearTimeout(zegar); if (!wCzas) Z.push(`ponad ${LIMIT / 1000} s`);
    if (bl.length) Z.push('konsola: ' + [...new Set(bl)].slice(0, 4).join(' | ')); if (zew.length) Z.push('na zewnątrz: ' + [...new Set(zew)].slice(0, 4).join(' ')); bl.length = zew.length = 0;
    console.log(`${Z.length ? 'ŹLE ' : 'ok  '} ${id}: tabel ${q ? q.tab : '?'}, odnośników ${q ? q.odn : '?'}, rycin ${ryc}${zasl ? ` (w tym ${zasl} jeszcze nienarysowanych)` : ''}${noca ? `, w nocy ${noca}` : ''}, ${Math.round((Date.now() - t0) / 1000)} s${Z.map(z => '\n       ' + z).join('')}`); R.tab += q ? q.tab : 0; R.ryc += ryc; R.zasl += zasl; if (Z.length) R.zle++;
    if (!wCzas) { await p.close(); await praca.catch(() => 0); await otworz(); }
  }
  console.log(`razem: tabel ${R.tab}, rycin ${R.ryc} (w tym ${R.zasl} nienarysowanych), rozdziałów źle ${R.zle}`); zleRazem += R.zle; await br.close();
}
srv.close(); console.log(zleRazem ? `\nŹLE: ${zleRazem}` : '\nwszystko dobrze'); process.exit(zleRazem ? 1 : 0);
