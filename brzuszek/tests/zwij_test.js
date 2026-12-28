// Notatki: zwijanie podrozdziałów „powtórzone” i plakietka „w bazie”: node tests/zwij_test.js [KATALOG_STRONY] [tab-poziomo,tab-pionowo,telefon,komputer]
const {chromium} = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const site = path.resolve(process.argv[2] || 'site'), co = (process.argv[3] || 'tab-poziomo,tab-pionowo,telefon,komputer').split(',');
let zle = 0; const ok = (c, m) => { console.log((c ? '  ok  ' : '  ZLE ') + m); if (!c) zle++; };
const TYP = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml'};
const serwer = () => new Promise(r => { const s = http.createServer((q, o) => { const u = decodeURIComponent(q.url.split(/[?#]/)[0]);
  fs.readFile(path.join(site, u), (e, d) => { if (e) { o.statusCode = 404; return o.end(); } o.setHeader('content-type', TYP[path.extname(u)] || 'application/octet-stream'); o.end(d); }); }).listen(0, () => r(s)); });
// język wybrany; konto na niby: __snap(dane) = zmiana, która przyszła z innego urządzenia
const START = () => { try { localStorage.setItem('naczyniarum:lang', 'la'); } catch (e) {}
  const doc = p => ({set: () => Promise.resolve(), onSnapshot: f => { if (/\/naczyniarum$/.test(p)) window.__snap = n => f({exists: true, metadata: {}, data: () => ({json: JSON.stringify({k: {}, d: {}, n})})}); return () => {}; }});
  window.claude = {use: n => Promise.resolve(n === 'db' ? {doc, collection: c => ({doc: d => doc(c + '/' + d)})} : {id: () => 'u1'})}; };
const NTK = 'naczyniarum:note:v1', ROZ = 'jama-ustna';

async function test(b, adres, n, W, H) {
  const dot = n !== 'komputer', c = await b.newContext(dot ? {viewport: {width: W, height: H}, hasTouch: true, isMobile: true, deviceScaleFactor: 2} : {viewport: {width: W, height: H}}); await c.addInitScript(START);
  let p = await c.newPage(); const er = [], sluch = q => q.on('pageerror', e => er.push(e.message)); sluch(p);
  const cz = ms => p.waitForTimeout(ms), wejdz = async h => { await p.goto('about:blank'); await p.goto(adres + h); await p.waitForSelector('.nts, .ntchl', {timeout: 20000}); await cz(700); };
  const ID = i => p.evaluate(i => document.querySelectorAll('.nts')[i].id.slice(3), i);
  const st = id => p.evaluate(id => { const s = document.getElementById('nt-' + id), h = s.querySelector('h2'), k = s.querySelector('.ntsb'), z = s.querySelector('.nts-z'), r = h.getBoundingClientRect(), nx = s.nextElementSibling, w = document.elementFromPoint(r.left + 20, r.top + 14);
    return {top: r.top, zw: k.getBoundingClientRect().height < 1, exp: z && z.getAttribute('aria-expanded'), on: s.querySelector('.ntck input').checked, cel: z ? r.height + 18 : 0, nast: nx.getBoundingClientRect().top - r.bottom, gora: !!w && s.contains(w)}; }, id);
  const doGory = (id, y) => p.evaluate(([id, y]) => window.scrollTo({top: document.querySelector('#nt-' + id + ' h2').getBoundingClientRect().top + scrollY - y, behavior: 'instant'}), [id, y]);
  const stuk = async sel => { const r = await p.evaluate(s => { const e = document.querySelector(s).getBoundingClientRect(); return [e.left + Math.min(e.width / 2, 30), e.top + Math.min(e.height / 2, 14)]; }, sel); if (dot) await p.touchscreen.tap(...r); else await p.mouse.click(...r); await cz(80); };
  const znak = id => stuk('#nt-' + id + ' .ntck'), tyt = id => stuk('#nt-' + id + ' .nts-t'), toast = () => p.evaluate(() => (document.querySelector('.ntkr-okno') || document.querySelector('.toast') || {}).textContent || '');
  const zapis = () => p.evaluate(k => JSON.parse(localStorage.getItem(k) || '{"d":{}}').d, NTK);

  // oznaczenie → zwinięcie, tytuł stoi
  await wejdz('#notatki/' + ROZ); const A = await ID(1), B = await ID(2), C = await ID(3), ile = await p.$$eval('.nts', L => L.length), OST = await ID(ile - 1);
  await doGory(A, 220); await cz(500); let a = await st(A); ok(!a.zw && a.exp === null, 'bez oznaczenia: rozwinięty, tytuł nie jest przyciskiem');
  await p.evaluate(id => { document.querySelector('#nt-' + id + ' .ntb li[data-an]').setAttribute('data-ten', '1'); }, A);
  await znak(A); let z = await st(A); ok(z.zw && z.on && z.exp === 'false', 'oznaczenie zwija'); ok(Math.abs(z.top - a.top) < 1, 'tytuł stoi (' + a.top.toFixed(1) + ' → ' + z.top.toFixed(1) + ')');
  ok(z.nast < 130, 'pod spodem od razu następny podrozdział (' + Math.round(z.nast) + ' px)'); ok(z.cel >= 44, 'cel dotykowy tytułu ' + Math.round(z.cel) + ' px');
  ok(/zwinięte.*Stuknij tytuł/.test(await toast()), 'za pierwszym razem podpowiedź'); await cz(700); ok(Math.abs((await st(A)).top - a.top) < 1, 'po chwili dalej stoi');
  const d1 = await zapis(); ok(d1[ROZ + '/' + A] && d1[ROZ + '/' + A].in === 1 && Object.keys(d1).every(k => k.indexOf(ROZ + '/' + A) === 0 && Object.keys(d1[k]).join() === 'in,t'), 'zapis postępu w starym kształcie');
  await cz(5600); ok(!(await toast()), 'podpowiedź znika sama');
  // rozwinięcie i zwinięcie tytułem; treść to te same elementy (nic się nie buduje od nowa)
  await tyt(A); z = await st(A); ok(!z.zw && z.exp === 'true' && Math.abs(z.top - a.top) < 1, 'stuknięcie w tytuł rozwija, tytuł stoi'); ok(await p.evaluate(() => !!document.querySelector('[data-ten]')), 'treść nie jest budowana od nowa');
  await tyt(A); z = await st(A); ok(z.zw && Math.abs(z.top - a.top) < 1, 'ponowne stuknięcie zwija');
  await doGory(B, 220); await cz(200); await znak(B); ok(/^Oznaczono/.test(await toast()), 'podpowiedź nie wraca'); await tyt(B); ok(!(await st(B)).zw, 'drugi podrozdział rozwinięty ręcznie');
  // rozwinięty ręcznie zostaje rozwinięty do końca wizyty
  await p.evaluate(() => { location.hash = '#bazum'; }); await cz(400); await p.evaluate(r => { location.hash = '#notatki/' + r; }, ROZ); await cz(800); ok(!(await st(B)).zw && (await st(A)).zw, 'po przejściu do innej zakładki: ręcznie rozwinięty dalej rozwinięty, reszta zwinięta');
  // koniec strony: pod zwiniętym brakuje treści, a tytuł i tak stoi
  await doGory(OST, 160); await cz(400); a = await st(OST); await znak(OST); await cz(500); z = await st(OST); ok(z.zw && Math.abs(z.top - a.top) < 1, 'ostatni podrozdział: tytuł stoi (' + a.top.toFixed(1) + ' → ' + z.top.toFixed(1) + ')');
  await p.evaluate(() => scrollTo(0, 0)); await cz(300); ok(await p.evaluate(() => document.body.style.minHeight === ''), 'zapasowe miejsce na dole znika po przewinięciu');
  // odświeżenie: stoję na zwiniętym → zostaje zwinięty; czytałem rozwinięty → wraca rozwinięty, reszta zwinięta
  await doGory(A, 60); await cz(900); const h1 = await p.evaluate(() => location.hash); await p.reload(); await cz(1300); ok(h1.endsWith('/' + A) && (await st(A)).zw && (await st(B)).zw && (await st(OST)).zw, 'po odświeżeniu wszystkie powtórzone zwinięte');
  ok(!(await toast()), 'po odświeżeniu bez podpowiedzi'); await doGory(A, 160); await tyt(A); await doGory(A, 60); await cz(900); await p.reload(); await cz(1300); ok(!(await st(A)).zw && (await st(B)).zw, 'powrót do czytanego miejsca: rozwinięty tylko ten, który był czytany');
  // cofnięcie
  await doGory(B, 220); await cz(300); a = await st(B); await znak(B); z = await st(B); ok(!z.zw && !z.on && z.exp === null && Math.abs(z.top - a.top) < 1, 'cofnięcie rozwija, tytuł stoi'); await p.reload(); await cz(1200); ok(!(await st(B)).zw, 'po odświeżeniu dalej rozwinięty'); await doGory(B, 220); await cz(200); await znak(B);
  // wejścia do środka
  await wejdz('#notatki/' + ROZ); ok((await st(B)).zw, 'nowe wejście na stronę: zwinięty'); if (await p.evaluate(() => getComputedStyle(document.querySelector('.ntt-tg')).pointerEvents !== 'none')) { await p.evaluate(() => scrollTo(0, document.querySelector('.ntt-tg').getBoundingClientRect().top + scrollY - 200)); await cz(200); await stuk('.ntt-tg'); }
  await stuk('.ntt-list button[data-v="' + B + '"]'); await cz(1700); z = await st(B); ok(!z.zw && z.gora && z.top > 0 && z.top < 260, 'spis treści: rozwija i pokazuje (tytuł na ' + Math.round(z.top) + ' px)');
  await wejdz('#notatki/' + ROZ + '/' + OST); z = await st(OST); ok(!z.zw && z.gora && (await st(A)).zw, 'odnośnik #notatki/…/…: rozwija cel, reszta zwinięta'); await p.evaluate(() => { location.hash = '#bazum'; }); await cz(300); await p.evaluate(h => { location.hash = h; }, '#notatki/' + ROZ + '/' + A); await cz(1200); z = await st(A); ok(!z.zw && z.gora, 'odnośnik w trakcie wizyty: rozwija');
  // szukanie w przeglądarce (Chrome: zdarzenie beforematch, potem sama odsłania)
  await wejdz('#notatki/' + ROZ); ok(await p.evaluate(id => document.querySelector('#nt-' + id + ' .ntsb').getAttribute('hidden') === 'until-found' && 'onbeforematch' in document.body, B), 'zwinięta treść jest dostępna dla szukania na stronie');
  await p.evaluate(id => { const e = document.querySelector('#nt-' + id + ' .ntsb'); e.dispatchEvent(new Event('beforematch', {bubbles: true})); e.removeAttribute('hidden'); }, B); z = await st(B); ok(!z.zw && z.exp === 'true', 'znalezienie słowa rozwija podrozdział'); await doGory(B, 220); await cz(200); await tyt(B); ok((await st(B)).zw, 'i da się go znów zwinąć');
  // dopisek w podrozdziale zwijanym i rozwijanym; otwarty edytor zapisuje się przy zwinięciu
  const LI = '#nt-' + C + ' .ntb li[data-an]'; await p.evaluate(s => document.querySelector(s).scrollIntoView({block: 'center'}), LI); await cz(400);
  if (dot) await stuk(LI); else { await p.hover(LI); await cz(150); } await p.evaluate(() => document.querySelector('.anp').click()); await cz(300);
  await p.evaluate(() => { const t = document.querySelector('.ann.ed textarea'); t.focus(); t.value = 'mój dopisek'; t.dispatchEvent(new Event('input', {bubbles: true})); });
  await doGory(C, 220); await cz(200); await p.evaluate(id => document.querySelector('#nt-' + id + ' .ntck input').click(), C); await cz(200); ok((await st(C)).zw && await p.evaluate(() => !document.querySelector('.ann.ed')), 'zwinięcie z otwartym dopiskiem'); await tyt(C); const dop = () => p.evaluate(s => { const e = document.querySelector(s + ' .ann:not(.ed) .an-t'); return e && e.getBoundingClientRect().height > 5 && e.textContent; }, LI);
  ok(await dop() === 'mój dopisek', 'dopisek zapisany i widoczny po rozwinięciu'); await wejdz('#notatki/' + ROZ); await doGory(C, 220); await cz(200); await tyt(C); ok(await dop() === 'mój dopisek', 'dopisek jest też po nowym wejściu');
  // rycina w podrozdziale zwiniętym i rozwiniętym
  await doGory(A, 220); await cz(200); if ((await st(A)).zw) await tyt(A); await p.waitForSelector('#nt-' + A + ' .ntfig-b>svg'); await p.evaluate(id => document.querySelector('#nt-' + id + ' .ntfig').scrollIntoView({block: 'center'}), A); await cz(300); const yr = await p.evaluate(() => scrollY);
  await p.evaluate(id => document.querySelector('#nt-' + id + ' .ntfig-b').click(), A); await cz(400); ok(await p.evaluate(() => !!document.querySelector('.fzv')) === !dot, dot ? 'dotyk: rycina się nie otwiera, zostaje w tekście' : 'rycina się otwiera'); await p.keyboard.press('Escape'); await cz(500); ok(await p.evaluate(() => !document.querySelector('.fzv')) && !(await st(A)).zw && Math.abs(await p.evaluate(() => scrollY) - yr) < 1, 'po zamknięciu to samo miejsce');
  // plakietka „w bazie”
  const plak = id => p.evaluate(id => { const e = document.querySelector('#nt-' + id + ' h2 .ntkr'), r = e && e.getBoundingClientRect(); return e && {t: e.textContent, k: getComputedStyle(e).color, h: r.height + 18, wid: document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === e}; }, id);
  const KB = await p.evaluate(() => { const s = [...document.querySelectorAll('.nts')].find(x => x.querySelector('h2 .ntkr')); return s && s.id.slice(3); }); await doGory(KB, 220); await cz(200); if (!(await st(KB)).on) await znak(KB); if ((await st(KB)).zw) await tyt(KB);
  let k = await plak(KB); ok(k && /^\d+× w bazie$/.test(k.t) && k.wid && k.h >= 44, 'plakietka przy rozwiniętym: „' + (k && k.t) + '”, cel ' + (k && Math.round(k.h)) + ' px'); ok(k && k.k === 'rgb(196, 42, 108)', 'napis w fiolecie dawnej kropki'); await tyt(KB); k = await plak(KB); ok((await st(KB)).zw && k.wid, 'plakietka przy zwiniętym');
  await stuk('#nt-' + KB + ' h2 .ntkr'); ok(/^Było w bazie: .{4}/.test(await toast()) && (await st(KB)).zw, 'stuknięcie: „' + (await toast()).slice(0, 60) + '”, podrozdział się nie rozwija'); ok(!/\b(19|20)\d\d\b/.test(await toast()), 'bez lat');
  ok(await p.evaluate(() => [...document.querySelectorAll('.nts')].every(s => { const a = s.querySelector('h2 .ntkr'), q = document.querySelector('.ntt-list button[data-v="' + s.id.slice(3) + '"] .ntkr-s'); return a ? q && q.textContent === a.textContent : !q; })), 'spis podrozdziałów ma te same plakietki'); await p.evaluate(() => { location.hash = '#notatki'; }); await cz(500); ok(await p.evaluate(() => document.querySelectorAll('.ntchr .ntkr-s').length > 50 && document.documentElement.scrollWidth <= innerWidth), 'plakietki także w spisie rozdziałów');
  // oznaczenie z innego urządzenia: czytany podrozdział się nie zwija i nie ucieka, inne się zwijają
  const c2 = await b.newContext({viewport: {width: W, height: H}, hasTouch: dot, isMobile: dot}); await c2.addInitScript(START); p = await c2.newPage(); sluch(p); await wejdz('#notatki/' + ROZ); await cz(500); ok(!(await toast()), 'nowy student: bez podpowiedzi');
  await p.evaluate(id => { const s = document.getElementById('nt-' + id); window.scrollTo(0, s.getBoundingClientRect().top + scrollY + 300); }, C); await cz(500); a = await st(C); await p.evaluate(([r, L]) => { const n = {}; L.forEach(x => { n[r + '/' + x] = {in: 1, t: Date.now()}; }); window.__snap(n); }, [ROZ, [A, B, C]]); await cz(300);
  z = await st(C); ok((await st(A)).zw && (await st(B)).zw && z.on && !z.zw && Math.abs(z.top - a.top) < 1, 'oznaczenia z innego urządzenia: czytany podrozdział stoi rozwinięty (' + a.top.toFixed(1) + ' → ' + z.top.toFixed(1) + ')'); await cz(1200); ok(/zwinięte/.test(await toast()), 'podpowiedź dla tych, którzy mają już oznaczone');
  ok(!er.length, 'bez błędów JS ' + er.slice(0, 2)); await c2.close(); await c.close(); }

(async () => { const s = await serwer(), adres = 'http://127.0.0.1:' + s.address().port + '/index.html', b = await chromium.launch();
  for (const [n, W, H] of [['tab-poziomo', 1280, 800], ['tab-pionowo', 800, 1280], ['telefon', 390, 844], ['komputer', 1280, 900]]) if (co.includes(n)) { console.log('== ' + n + ' ' + W + '×' + H); await test(b, adres, n, W, H); }
  await b.close(); s.close(); console.log(zle ? 'NIEZALICZONE: ' + zle : 'WSZYSTKO OK'); process.exit(zle ? 1 : 0); })();
