// Stały test znaczników „N× w bazie”: stuka w KAŻDY znacznik we wszystkich rozdziałach i sprawdza, że okienko
// z pytaniami jest w widocznym miejscu, tuż przy znaczniku, ma właściwe pytania (wg data/baza_kropki.json
// i data/bazum_src.md) i nie znika samo.  Użycie:  node tools/test_znaczniki.js [katalog zbudowanej strony]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SITE = path.resolve(process.argv[2] || path.join(ROOT, 'site'));
const KR = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/baza_kropki.json'), 'utf8')).k;
const Q = {};
fs.readFileSync(path.join(ROOT, 'data/bazum_src.md'), 'utf8').split(/^=== /m).slice(1).forEach(b => {
  const t = b.match(/^t: (.*)$/m), n = b.match(/W bazie: (\d+)/);
  if (t && n) Q[b.split('\n')[0].trim()] = [t[1].trim(), +n[1]];
});
// nagłówek ## pokazuje pytania swoje i swoich podrozdziałów
const chce = k => {
  const ids = [...new Set(Object.keys(KR).filter(x => x === k || (k.split('/').length === 2 && x.startsWith(k + '/'))).flatMap(x => KR[x]))];
  return ids.map(i => Q[i][0] + (ids.length > 1 ? ' (' + Q[i][1] + '×)' : '')).sort();
};
const WSZYSTKIE = new Set(Object.keys(KR).flatMap(k => [k, k.split('/').slice(0, 2).join('/')]));
let zle = 0;
const blad = m => { zle++; if (zle <= 30) console.log('  ŹLE ' + m); };

async function przebieg(b, nazwa, w, h, czym, opcje = {}) {
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true });
  const p = await c.newPage(), bledy = [], trafione = new Set();
  p.on('pageerror', e => bledy.push(e.message));
  const cdp = await c.newCDPSession(p);
  const url = 'file://' + SITE + '/index.html';
  await p.goto(url); await p.waitForTimeout(300);
  const lb = await p.$('#langbox [data-v=la]'); if (lb && await lb.isVisible()) await lb.click();
  const rozdzialy = [...new Set(Object.keys(KR).map(k => k.split("/")[0]))];
  let ile = 0;
  for (const ch of rozdzialy) {
    await p.evaluate(h => { location.hash = h; }, '#notatki/' + ch);
    await p.waitForSelector('section.nts'); await p.waitForTimeout(350);
    if (opcje.zwiniete) {   // wszystko oznaczone jako powtórzone: podrozdziały zwinięte, tytuł sam jest przyciskiem
      await p.evaluate(() => document.querySelectorAll('section.nts h2 .ntck input').forEach(i => { if (!i.checked) i.click(); }));
      await p.waitForTimeout(500);
    }
    const ileTu = await p.evaluate(() => document.querySelectorAll('section.nts .ntkr').length);
    for (let i = 0; i < ileTu; i++) {
      // znacznik raz u góry, raz pośrodku, raz przy dolnej krawędzi ekranu; stukamy dopiero, gdy stoi w miejscu
      // (po przewinięciu dorysowują się ryciny i strona jeszcze przez chwilę się przesuwa)
      const stoi = await p.evaluate(async ([i, gdzie]) => {
        const e = document.querySelectorAll('section.nts .ntkr')[i];
        if (!e.getClientRects().length) return false;
        const y = [150, innerHeight / 2, innerHeight - 50][gdzie], czekaj = () => new Promise(f => setTimeout(f, 60));
        for (let n = 0, spokoj = 0, byl = null; n < 40 && spokoj < 2; n++) {
          scrollTo({ top: scrollY + e.getBoundingClientRect().top - y, behavior: 'instant' });   // przy końcu strony bliżej się nie da
          await czekaj();
          const t = e.getBoundingClientRect().top;
          spokoj = byl !== null && Math.abs(t - byl) < 1 ? spokoj + 1 : 0; byl = t;
        }
        return true;
      }, [i, i % 3]);
      if (!stoi) continue;
      const m = await p.evaluate(i => {
        const e = document.querySelectorAll('section.nts .ntkr')[i];
        const r = e.getBoundingClientRect(), u = e.closest('[id^="nu-"]'), s = e.closest('section.nts').id.slice(3);
        const jed = e.closest('h3') && u ? u.id.slice(('nu-' + s + '-').length) : '';
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, sec: s, jed };
      }, i);
      const k = ch + '/' + m.sec + (m.jed ? '/' + m.jed : '');
      if (czym === 'rysik') {
        for (const type of ['mousePressed', 'mouseReleased'])
          await cdp.send('Input.dispatchMouseEvent', { type, x: m.x, y: m.y, button: 'left', clickCount: 1, pointerType: 'pen' });
      } else await p.touchscreen.tap(m.x, m.y);
      await p.waitForTimeout(40);
      const o = await p.evaluate(i => {
        const t = document.querySelector('.ntkr-okno'); if (!t) return null;
        const r = t.getBoundingClientRect(), e = document.querySelectorAll('section.nts .ntkr')[i].getBoundingClientRect();
        const na = (x, y) => t.contains(document.elementFromPoint(x, y));
        return {
          caly: r.left >= 0 && r.top >= 0 && r.right <= innerWidth + .5 && r.bottom <= innerHeight + .5,
          wierzch: na(r.left + 8, r.top + 8) && na(r.right - 8, r.bottom - 8) && na(r.left + r.width / 2, r.top + r.height / 2),
          odstep: Math.max(r.top - e.bottom, e.top - r.bottom),
          pytania: [...t.querySelectorAll('span:not(.s)')].map(s => s.textContent).sort()
        };
      }, i);
      ile++; trafione.add(k);
      const gdzie = nazwa + ' ' + k;
      if (!o) { blad(gdzie + ': brak okienka'); continue; }
      if (!o.caly) blad(gdzie + ': okienko wystaje poza ekran');
      if (!o.wierzch) blad(gdzie + ': coś zasłania okienko');
      if (o.odstep < 0 || o.odstep > 12) blad(gdzie + ': okienko daleko od znacznika albo na nim (' + Math.round(o.odstep) + ' px)');
      if (JSON.stringify(o.pytania) !== JSON.stringify(chce(k))) blad(gdzie + ': inne pytania: ' + o.pytania.join(' | '));
    }
  }
  const brak = [...WSZYSTKIE].filter(k => !trafione.has(k) && (!opcje.zwiniete || k.split('/').length === 2));
  if (brak.length) blad(nazwa + ': nie stuknięto ' + brak.length + ' miejsc, np. ' + brak.slice(0, 3).join(', '));
  if (bledy.length) blad(nazwa + ': błędy JS ' + bledy.slice(0, 2).join(' | '));
  console.log(nazwa + ' ' + w + '×' + h + ': ' + ile + ' stuknięć, ' + trafione.size + ' miejsc');
  await c.close();
}

// Powiększenie dwoma palcami: okienko ma być w widocznym wycinku ekranu i nie znikać samo.
async function powiekszenie(b, w, h) {
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true }), p = await c.newPage();
  await p.goto('file://' + SITE + '/index.html'); await p.waitForTimeout(300);
  const lb = await p.$('#langbox [data-v=la]'); if (lb && await lb.isVisible()) await lb.click();
  await p.evaluate(() => { location.hash = '#notatki/przelyk'; }); await p.waitForSelector('section.nts'); await p.waitForTimeout(500);
  const cdp = await c.newCDPSession(p);
  for (const skala of [1.5, 2.5]) {
    await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: skala }); await p.waitForTimeout(200);
    const m = await p.$('#nt-swiatlo-i-zwezenia h2 .ntkr');
    await m.evaluate(e => e.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' })); await p.waitForTimeout(250);
    await m.evaluate(e => e.click()); await p.waitForTimeout(3000);
    const ok = await p.evaluate(() => {
      const t = document.querySelector('.ntkr-okno'), v = visualViewport; if (!t) return false;
      const r = t.getBoundingClientRect();
      return r.left >= v.offsetLeft - 1 && r.top >= v.offsetTop - 1 && r.right <= v.offsetLeft + v.width + 1 && r.bottom <= v.offsetTop + v.height + 1;
    });
    if (!ok) blad('powiększenie ' + skala + ' ' + w + '×' + h + ': okienka nie widać po 3 s');
  }
  // stuknięcie obok zamyka; etykieta w spisie rozdziału też otwiera pytania
  await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 });
  await p.evaluate(() => document.querySelector('.nts-t').click());
  if (await p.$('.ntkr-okno')) blad('stuknięcie obok nie zamyka okienka');
  const spis = await p.evaluate(() => {
    const s = document.querySelector('.nttoc .ntkr-s'); if (!s) return 'brak etykiety';
    const h = location.hash; s.click(); return document.querySelector('.ntkr-okno') && location.hash === h ? '' : 'nie pokazuje pytań';
  });
  if (spis) blad('spis rozdziału ' + w + '×' + h + ': ' + spis);
  console.log('powiększenie i spis ' + w + '×' + h + ': sprawdzone');
  await c.close();
}

(async () => {
  const b = await chromium.launch();
  await przebieg(b, 'tablet poziomo, palec', 1280, 800, 'palec');
  await przebieg(b, 'tablet poziomo, rysik', 1280, 800, 'rysik');
  await przebieg(b, 'tablet pionowo, palec', 800, 1280, 'palec');
  await przebieg(b, 'telefon, palec', 390, 844, 'palec');
  await przebieg(b, 'tablet, zwinięte', 1280, 800, 'palec', { zwiniete: true });
  for (const [w, h] of [[1280, 800], [800, 1280], [390, 844]]) await powiekszenie(b, w, h);
  await b.close();
  console.log(zle ? 'NIEZALICZONE: ' + zle : 'WSZYSTKO OK');
  process.exit(zle ? 1 : 0);
})();
