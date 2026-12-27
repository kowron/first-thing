// Powiększanie rycin w Notatkach: node tests/ryc_test.js [KATALOG_STRONY] [tab-poziomo,tab-pionowo,telefon,komputer,ramka]
// Dotyk (jeden i dwa palce) idzie przez CDP, jak z prawdziwego ekranu. „ramka” = dział w ramce z innego adresu (tak działa Ciałko), z powiększoną całą stroną.
const {chromium} = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const site = path.resolve(process.argv[2] || 'site'), co = (process.argv[3] || 'tab-poziomo,tab-pionowo,telefon,komputer,ramka').split(',');
let zle = 0; const ok = (c, m) => { console.log((c ? '  ok  ' : '  ZLE ') + m); if (!c) zle++; };
const TYP = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml'};
const serwer = f => new Promise(r => { const s = http.createServer((q, o) => { const u = decodeURIComponent(q.url.split(/[?#]/)[0]), t = f && f(u); if (t) { o.setHeader('content-type', 'text/html'); return o.end(t); }
  fs.readFile(path.join(site, u), (e, d) => { if (e) { o.statusCode = 404; return o.end(); } o.setHeader('content-type', TYP[path.extname(u)] || 'application/octet-stream'); o.end(d); }); }).listen(0, () => r(s)); });
const JEZ = () => { try { for (const k of ['cialko:lang', 'naczyniarum:lang', 'brzuszek:lang']) localStorage.setItem(k, 'la'); } catch (e) {} };

async function otworzRozdz(p, f, ch, fig) { // f = strona albo ramka z działem
  await f.evaluate(h => { location.hash = h; }, '#notatki/' + ch); await f.waitForSelector('#nf-' + fig + ' .ntfig-b>svg', {timeout: 30000});
  await f.evaluate(q => document.getElementById('nf-' + q).scrollIntoView({block: 'center'}), fig); await p.waitForTimeout(700); }
const stan = f => f.evaluate(() => { const o = document.querySelector('.fzv'), r = o && o.querySelector('svg').getBoundingClientRect(), x = o && o.querySelector('.fzv-x').getBoundingClientRect(), p = o && o.querySelector('.fzv-p');
  return {open: !!o, y: scrollY, hash: location.hash, st: JSON.stringify(history.state), r: r && {x: r.x, y: r.y, w: r.width, h: r.height}, x: x && {x: x.x, y: x.y, w: x.width, h: x.height}, gora: !!x && document.elementFromPoint(x.x + x.width / 2, x.y + x.height / 2) === o.querySelector('.fzv-x'), baza: p && p.style.width}; });
// czeka, aż rycina przestanie się ruszać (na obciążonym komputerze klatki przychodzą z opóźnieniem), i oddaje stan
const spokoj = async f => { let a = '', n = 0, s; for (let i = 0; i < 80 && n < 4; i++) { await new Promise(r => setTimeout(r, 70)); s = await stan(f); const b = JSON.stringify(s.r) + Math.round(s.y); n = b === a ? n + 1 : 0; a = b; } return s; };
const palce = cdp => async (typ, L) => cdp.send('Input.dispatchTouchEvent', {type: typ, touchPoints: L.map((q, i) => ({x: q[0], y: q[1], id: i + 1}))});
const czekaj = async (f, w, ms = 1500) => { const t = Date.now(); while (Date.now() - t < ms) { if ((await stan(f)).open === w) return true; await new Promise(r => setTimeout(r, 40)); } return false; };

async function dotyk(b, adres, W, H) {
  const c = await b.newContext({viewport: {width: W, height: H}, hasTouch: true, isMobile: true, deviceScaleFactor: 2}); await c.addInitScript(JEZ);
  const p = await c.newPage(), er = []; p.on('pageerror', e => er.push(e.message)); await p.goto(adres); await p.waitForTimeout(500);
  const T = palce(await c.newCDPSession(p)), cx = W / 2, cy = H / 2, stuk = async (x, y) => { await T('touchStart', [[x, y]]); await T('touchEnd', []); };
  const ruch = async (a, z, n = 14) => { await T('touchStart', a.slice(0, 1)); if (a[1]) await T('touchStart', a); for (let i = 1; i <= n; i++) { await T('touchMove', a.map((q, j) => [q[0] + (z[j][0] - q[0]) * i / n, q[1] + (z[j][1] - q[1]) * i / n])); await p.waitForTimeout(12); } };
  for (const [ch, fig] of [['gardlo', 'gardlo-lykanie'], ['slinianki', 'slinianki-polozenie'], ['zoladek', 'zoladek-wiezadla'], ['przewod-ogolnie', null]]) {
    let id = fig; if (!id) { await p.evaluate(h => { location.hash = h; }, '#notatki/' + ch); await p.waitForSelector('.ntfig .ntfig-b>svg'); id = await p.evaluate(() => { const L = [...document.querySelectorAll('.ntfig:not(.ph)')]; return L[L.length - 1].id.slice(3); }); }
    console.log(' ' + ch + ' / ' + id); await otworzRozdz(p, p, ch, id); const s0 = await stan(p);
    const bb = await p.locator('#nf-' + id + ' .ntfig-b').boundingBox(), sx = bb.x + bb.width / 2, sy = Math.max(100, Math.min(H - 100, bb.y + bb.height / 2)), otw = async () => { await stuk(sx, sy); return czekaj(p, true); };
    ok(await otw(), 'stuknięcie otwiera (scrollY ' + Math.round(s0.y) + ')'); let s = await stan(p);
    ok(s.gora && s.x.w >= 44 && s.x.h >= 44 && s.x.x >= 0 && s.x.x + s.x.w <= W && s.x.y >= 0, '✕ na wierzchu, ' + s.x.w + ' px');
    // rozsunięcie palców przybliża w miejscu palców, układ się nie przelicza (stały rozmiar bazowy)
    const px = cx - 30, py = cy + 40; await ruch([[px - 40, py], [px + 40, py]], [[px - 130, py], [px + 130, py]]); const w1 = await spokoj(p); await T('touchEnd', []);
    const u0 = (px - s.r.x) / s.r.w, v0 = (py - s.r.y) / s.r.h, u1 = (px - w1.r.x) / w1.r.w, v1 = (py - w1.r.y) / w1.r.h, bl = Math.hypot((u1 - u0) * w1.r.w, (v1 - v0) * w1.r.h);
    ok(w1.r.w / s.r.w > 2.9 && w1.r.w / s.r.w < 3.6, 'rozsunięcie palców przybliża (' + (w1.r.w / s.r.w).toFixed(2) + '×)'); ok(bl < 12, 'przybliża w miejscu palców (odchyłka ' + bl.toFixed(1) + ' px)');
    ok(w1.baza === s.baza, 'przybliżanie samym transform'); ok((await p.evaluate(() => visualViewport.scale)) === 1, 'strona się przy tym nie powiększa');
    s = await spokoj(p); await ruch([[cx, cy]], [[cx - 70, cy - 90]]); const w2 = await spokoj(p); await T('touchEnd', []);
    ok(Math.abs(w2.r.x - s.r.x + 70) < 3 && Math.abs(w2.r.y - s.r.y + 90) < 3, 'jeden palec przesuwa za palcem (' + Math.round(w2.r.x - s.r.x) + ', ' + Math.round(w2.r.y - s.r.y) + ')');
    await ruch([[cx - 160, cy], [cx + 160, cy]], [[cx - 15, cy], [cx + 15, cy]]); await T('touchEnd', []); s = await spokoj(p);
    ok(s.open && s.r.w <= W + 1 && s.r.h <= H + 1, 'zsunięcie palców oddala do całej ryciny');
    ok(Math.abs(s.y - s0.y) < 1, 'strona pod spodem stoi');
    await p.touchscreen.tap(W - s.x.w / 2 - 12, s.x.y + s.x.h / 2); ok(await czekaj(p, false), '✕ zamyka'); s = await spokoj(p); ok(Math.abs(s.y - s0.y) < 1 && s.hash === s0.hash && !/ryc/.test(s.st), 'to samo miejsce notatek i ten sam adres po ✕');
    // dwukrotne stuknięcie
    await otw(); await p.waitForTimeout(450); s = await spokoj(p); const d2 = async () => { await stuk(cx, cy); await p.waitForTimeout(40); await stuk(cx, cy); await p.waitForTimeout(600); }; const f0 = Math.min(W / s.r.w, H / s.r.h) * s.r.w;
    await d2(); const a1 = await spokoj(p); ok(a1.r.w > s.r.w * 2.2, 'dwa stuknięcia przybliżają (' + (a1.r.w / s.r.w).toFixed(2) + '×)'); await d2(); s = await spokoj(p); ok(s.open && Math.abs(s.r.w - f0) < 2, 'drugie dwa wracają do całości');
    // poza ryciną
    s = await stan(p); const wol = [[s.r.x / 2, cy, s.r.x], [cx, s.r.y / 2, s.r.y]].sort((a, z) => z[2] - a[2])[0];
    if (wol[2] > 6) { await stuk(wol[0], wol[1]); ok(await czekaj(p, false), 'stuknięcie poza ryciną zamyka'); s = await spokoj(p); ok(Math.abs(s.y - s0.y) < 1 && !s.open, 'to samo miejsce notatek'); } else { ok(false, 'brak miejsca obok ryciny'); }
    await otw(); await p.keyboard.press('Escape'); ok(await czekaj(p, false), 'Escape zamyka'); await p.waitForTimeout(250); ok(Math.abs((await stan(p)).y - s0.y) < 1, 'to samo miejsce notatek po Escape');
    await otw(); await p.goBack({waitUntil: 'commit'}).catch(() => 0); ok(await czekaj(p, false), '„wstecz” zamyka rycinę'); s = await stan(p); ok(Math.abs(s.y - s0.y) < 1 && s.hash === s0.hash, '„wstecz” zostaje w tym samym miejscu notatek');
    // szybkie zamknięcie i ponowne otwarcie; rozsunięcie palców wprost na rycinie w notatce
    await otw(); await p.evaluate(q => { document.querySelector('.fzv-x').click(); document.querySelector('#nf-' + q + ' .ntfig-b').click(); }, id); ok(await czekaj(p, true), 'od razu po zamknięciu otwiera się znowu'); await p.waitForTimeout(500); ok((await stan(p)).open, '…i zostaje otwarta');
    await p.keyboard.press('Escape'); await p.waitForTimeout(350); await ruch([[sx - 25, sy], [sx + 25, sy]], [[sx - 90, sy], [sx + 90, sy]]); await T('touchEnd', []); await p.waitForTimeout(350); s = await stan(p);
    ok(s.open && (await p.evaluate(() => visualViewport.scale)) === 1, 'rozsunięcie palców na rycinie w notatce otwiera ją zamiast powiększać stronę'); await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    const y1 = (await stan(p)).y; await ruch([[sx, sy + 60]], [[sx, sy - 140]]); await T('touchEnd', []); await p.waitForTimeout(500); ok((await stan(p)).y > y1 + 60 && !(await stan(p)).open, 'przewijanie notatek palcem po rycinie działa'); }
  ok(!er.length, 'bez błędów JS ' + er.slice(0, 2)); await c.close(); }

async function komputer(b, adres) {
  const p = await b.newPage({viewport: {width: 1280, height: 900}}), er = []; await p.addInitScript(JEZ); p.on('pageerror', e => er.push(e.message)); await p.goto(adres);
  await otworzRozdz(p, p, 'gardlo', 'gardlo-lykanie'); const s0 = await stan(p), bb = await p.locator('#nf-gardlo-lykanie .ntfig-b').boundingBox(), otw = async () => { await p.mouse.click(bb.x + bb.width / 2, 450); return czekaj(p, true); };
  const sz = () => p.evaluate(() => document.querySelector('.ntfig').getBoundingClientRect().width), w0 = await sz(); ok(await otw(), 'kliknięcie otwiera'); await spokoj(p); ok(Math.abs(await sz() - w0) < 1, 'tekst pod spodem się nie przełamuje'); let s = await stan(p); ok(s.gora, '✕ na wierzchu');
  await p.mouse.move(700, 300); await p.mouse.wheel(0, -900); let t = await spokoj(p); ok(t.r.w > s.r.w * 1.7 && Math.abs((700 - t.r.x) / t.r.w - (700 - s.r.x) / s.r.w) < .02, 'kółko przybliża w miejscu kursora');
  await p.mouse.down(); await p.mouse.move(640, 260, {steps: 6}); await spokoj(p); await p.mouse.up(); s = await spokoj(p); ok(Math.abs(s.r.x - t.r.x + 60) < 3 && Math.abs(s.r.y - t.r.y + 40) < 3 && s.open, 'przeciąganie przesuwa');
  await p.click('.fzv-bar [data-z="+"]'); t = await spokoj(p); ok(Math.abs(t.r.w / s.r.w - 1.5) < .02, '„+” przybliża'); await p.click('.fzv-bar [data-z="0"]'); s = await spokoj(p); ok(s.r.h <= 901, '„dopasuj” pokazuje całość');
  await p.setViewportSize({width: 900, height: 700}); s = await spokoj(p); ok(s.r.h <= 701 && Math.abs(s.r.x + s.r.w / 2 - 450) < 12, 'zmiana rozmiaru okna: rycina znów na środku'); await p.setViewportSize({width: 1280, height: 900}); await p.waitForTimeout(300);
  await p.mouse.click(60, 450); ok(await czekaj(p, false), 'kliknięcie poza ryciną zamyka'); await p.waitForTimeout(200); ok(Math.abs((await stan(p)).y - s0.y) < 1, 'to samo miejsce notatek');
  await p.focus('#nf-gardlo-lykanie .ntfig-b'); await p.keyboard.press('Enter'); ok(await czekaj(p, true), 'Enter otwiera'); await p.keyboard.press('Escape'); ok(await czekaj(p, false), 'Escape zamyka'); ok(!er.length, 'bez błędów JS ' + er.slice(0, 2)); await p.close(); }

async function ramka(port, W, H) { // osobna przeglądarka: ramka z innego adresu w osobnym procesie, jak na prawdziwej stronie
  const b = await chromium.launch({args: ['--site-per-process']}), s2 = await serwer(u => u === '/r' && '<!DOCTYPE html><meta name=viewport content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%;overflow:hidden}iframe{border:0;display:block;margin-top:50px;width:100%;height:calc(100% - 50px)}</style><iframe src="http://localhost:' + port + '/index.html"></iframe>');
  const c = await b.newContext({viewport: {width: W, height: H}, hasTouch: true, isMobile: true, deviceScaleFactor: 2}); await c.addInitScript(JEZ); const p = await c.newPage(); await p.goto('http://127.0.0.1:' + s2.address().port + '/r'); await p.waitForTimeout(1200);
  const f = p.frames().find(x => /index\.html/.test(x.url())), T = palce(await c.newCDPSession(p)), skala = () => p.evaluate(() => visualViewport.scale); await otworzRozdz(p, f, 'gardlo', 'gardlo-lykanie');
  const ruch = async (a, z) => { await T('touchStart', a.slice(0, 1)); if (a[1]) await T('touchStart', a); for (let i = 1; i <= 14; i++) { await T('touchMove', a.map((q, j) => [q[0] + (z[j][0] - q[0]) * i / 14, q[1] + (z[j][1] - q[1]) * i / 14])); await p.waitForTimeout(16); } await T('touchEnd', []); await p.waitForTimeout(500); }, szer = (d0, d1, y = H / 2) => ruch([[W / 2 - d0, y], [W / 2 + d0, y]], [[W / 2 - d1, y], [W / 2 + d1, y]]);
  await ruch([[W / 2, H / 2]], [[W / 2, H / 2 + 60]]);       // zwykłe przewinięcie, jak przy czytaniu
  await szer(40, 110); ok((await stan(f)).open && await skala() === 1, 'ramka: rozsunięcie na rycinie otwiera ją, strona się nie powiększa'); await f.evaluate(() => document.querySelector('.fzv-x').click()); await p.waitForTimeout(400);
  // powiększona cała strona: dwa palce na tekście, potem stuknięcie w rycinę
  const yT = await f.evaluate(() => { scrollTo(0, scrollY - (innerHeight * .75 - document.querySelector('#nf-gardlo-lykanie').getBoundingClientRect().top)); return innerHeight * .3 + 50; }); await p.waitForTimeout(500); await szer(40, 100, yT); const z = await skala(); ok(z > 1.5, 'ramka: dwa palce na tekście powiększają stronę (' + z.toFixed(1) + '×)');
  await f.evaluate(() => document.querySelector('#nf-gardlo-lykanie .ntfig-b').click()); await p.waitForTimeout(500); ok((await stan(f)).open, 'ramka: rycina otwarta na powiększonej stronie');
  for (let i = 0; i < 3 && await skala() > 1.05; i++) await szer(150, 20); ok(await skala() < 1.05, 'ramka: zsunięcie palców oddala stronę (' + (await skala()).toFixed(2) + '×), nie ma pułapki');
  let s = await stan(f); await szer(40, 120); let t = await stan(f); ok(t.r.w > s.r.w * 2.4 && await skala() < 1.05, 'ramka: potem palce znów przybliżają rycinę'); await p.touchscreen.tap(s.x.x + 23, s.x.y + 73); ok(await czekaj(f, false), 'ramka: ✕ zamyka');
  await f.evaluate(() => document.querySelector('#nf-gardlo-lykanie .ntfig-b').click()); await czekaj(f, true); await p.goBack({waitUntil: 'commit'}).catch(() => 0); ok(await czekaj(f, false) && /\/r$/.test(p.url()), 'ramka: „wstecz” zamyka rycinę i zostaje na stronie'); await b.close(); s2.close(); }

(async () => { const s = await serwer(), port = s.address().port, adres = 'http://127.0.0.1:' + port + '/index.html', b = await chromium.launch();
  for (const [n, W, H] of [['tab-poziomo', 1280, 800], ['tab-pionowo', 800, 1280], ['telefon', 390, 844]]) if (co.includes(n)) { console.log('== ' + n + ' ' + W + '×' + H); await dotyk(b, adres, W, H); }
  if (co.includes('komputer')) { console.log('== komputer'); await komputer(b, adres); }
  if (co.includes('ramka')) for (const [W, H] of [[1280, 800], [390, 844]]) { console.log('== ramka ' + W + '×' + H); await ramka(port, W, H); }
  await b.close(); s.close(); console.log(zle ? 'NIEZALICZONE: ' + zle : 'WSZYSTKO OK'); process.exit(zle ? 1 : 0); })();
