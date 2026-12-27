// Ryciny w Notatkach (dotyk: zwykły obrazek, dwa palce powiększają całą stronę; mysz: przeglądarka rycin): node tests/ryc_test.js [KATALOG_STRONY] [tab-poziomo,tab-pionowo,telefon,komputer,hybryda,ramka,obraz]
// Dotyk (jeden i dwa palce) idzie przez CDP, jak z prawdziwego ekranu. „ramka” = dział w ramce z innego adresu (tak działa Ciałko).
const {chromium} = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const site = path.resolve(process.argv[2] || 'site'), co = (process.argv[3] || 'tab-poziomo,tab-pionowo,telefon,komputer,hybryda,ramka,obraz').split(',');
let zle = 0; const ok = (c, m) => { console.log((c ? '  ok  ' : '  ZLE ') + m); if (!c) zle++; };
const TYP = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp'};
const serwer = f => new Promise(r => { const s = http.createServer((q, o) => { const u = decodeURIComponent(q.url.split(/[?#]/)[0]), t = f && f(u); if (t) { o.setHeader('content-type', 'text/html'); return o.end(t); }
  fs.readFile(path.join(site, u), (e, d) => { if (e) { o.statusCode = 404; return o.end(); } o.setHeader('content-type', TYP[path.extname(u)] || 'application/octet-stream'); if (/webp$/.test(u)) o.setHeader('cache-control', 'no-store'); o.end(d); }); }).listen(0, () => r(s)); });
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

const FIG = '#nf-gardlo-lykanie .ntfig-b';
// co widać na rycinach: touch-action, plakietka „powiększ”, kursor, rola przycisku
const wyglad = f => f.evaluate(() => [...document.querySelectorAll('.ntfig:not(.ph) .ntfig-b')].map(b => { const z = b.querySelector('.ntfig-z'), ta = []; for (let e = b.querySelector('svg') || b; e; e = e.parentElement) ta.push(getComputedStyle(e).touchAction);
  return {ta: ta.every(x => x === 'auto'), plak: !!z && z.getClientRects().length > 0, kur: getComputedStyle(b).cursor, rola: b.hasAttribute('role') || b.hasAttribute('tabindex') || b.hasAttribute('title')}; }));
// gest dwóch palców (zdarzenia dotyku przez CDP; gest rozpoznaje i stronę powiększa sama przeglądarka): strona ma się powiększyć i wrócić, rycina ma zostać w tekście. p = cała strona, f = dział (strona albo ramka)
// Input.synthesizePinchGesture się tu nie nadaje: z dotykiem nie powiększa w Chromium bez okna nawet zwykłego tekstu, a jako gładzik pomija touch-action.
async function gest(p, f, ruch, x, y, co) {
  const sk = () => p.evaluate(() => visualViewport.scale), d = 180; /* od razu szeroko: gest liczy się w Chromium dopiero od ok. 170 px między palcami */ await ruch([[x - 95, y], [x + 95, y]], [[x - d, y], [x + d, y]]); const z = await sk(), o1 = (await stan(f)).open;
  let w = z; for (let i = 0; i < 4 && w > 1.001; i++) { await ruch([[x - 130, y], [x + 130, y]], [[x - 20, y], [x + 20, y]]); w = await sk(); }
  ok(z > 1.3 && Math.abs(w - 1) < .01 && !o1 && !(await stan(f)).open, co + ': dwa palce powiększają stronę (' + z.toFixed(2) + '×) i oddalają z powrotem (' + w.toFixed(2) + '×), nic się nie otwiera'); return z; }

async function dotyk(b, adres, W, H, ram) { // ram = adres strony z ramką
  const c = await b.newContext({viewport: {width: W, height: H}, hasTouch: true, isMobile: true, deviceScaleFactor: 2}); await c.addInitScript(JEZ);
  const p = await c.newPage(), er = []; p.on('pageerror', e => er.push(e.message)); await p.goto(ram || adres); await p.waitForTimeout(ram ? 1200 : 500);
  const f = ram ? p.frames().find(x => /index\.html/.test(x.url())) : p, dy = ram ? 50 : 0, cdp = await c.newCDPSession(p), T = palce(cdp), h0 = await p.evaluate(() => history.length);
  // miejsca palców na szkle: CDP mnoży podane punkty przez powiększenie strony, więc trzeba je przez nie podzielić
  const ruch = async (a, z, n = 14) => { const S = async (t, L) => { const q = await p.evaluate(() => visualViewport.scale); await T(t, L.map(v => [v[0] / q, v[1] / q])); };
    await S('touchStart', a.slice(0, 1)); if (a[1]) await S('touchStart', a); for (let i = 1; i <= n; i++) { await S('touchMove', a.map((q, j) => [q[0] + (z[j][0] - q[0]) * i / n, q[1] + (z[j][1] - q[1]) * i / n])); await p.waitForTimeout(30); } await T('touchEnd', []); await p.waitForTimeout(400); };
  for (const [ch, id] of ram ? [['gardlo', 'gardlo-lykanie']] : [['gardlo', 'gardlo-lykanie'], ['slinianki', 'slinianki-polozenie'], ['zoladek', 'zoladek-wiezadla']]) {
    console.log(' ' + ch + ' / ' + id); await otworzRozdz(p, f, ch, id); const s0 = await stan(f), u0 = p.url();
    const bb = await f.evaluate(q => { const r = document.querySelector('#nf-' + q + ' .ntfig-b').getBoundingClientRect(); return {x: r.x + r.width / 2, y: r.y + r.height / 2}; }, id), sx = bb.x, sy = Math.max(120, Math.min(H - 120, bb.y + dy));
    const wyg = await wyglad(f); ok(wyg.length && wyg.every(w => w.ta), 'touch-action „auto” na ' + wyg.length + ' rycinach i wszystkim nad nimi'); ok(wyg.every(w => !w.plak && !w.rola && w.kur !== 'zoom-in'), 'bez plakietki „powiększ”, roli przycisku, podpowiedzi i lupy');
    const zr = await gest(p, f, ruch, sx, sy, 'rycina'); const sg = await stan(f); ok(p.url() === u0 && sg.hash === s0.hash, 'adres po geście bez zmian');
    // ten sam gest na tekście: ma dać to samo powiększenie
    await f.evaluate(q => { const t = [...document.querySelectorAll('.nts .ntb')].find(e => e.getBoundingClientRect().height > 40 && !e.querySelector('.ntfig')); t.scrollIntoView({block: 'center', behavior: 'instant'}); }, id); await p.waitForTimeout(300); const zt = await gest(p, f, ruch, sx, H / 2, 'tekst');
    ok(zr < 4.5 && zt < 4.5 && Math.abs(zr - zt) < zt * .2, 'rycina i tekst powiększają się tak samo'); await f.evaluate(y => scrollTo({top: y, behavior: 'instant'}), s0.y); await p.waitForTimeout(300);
    // dowód, że palec trafia w rycinę, a nie obok
    await f.evaluate(() => { window.__traf = 0; if (!window.__sl) { window.__sl = 1; document.addEventListener('click', e => { if (e.target.closest('.ntfig-b')) window.__traf++; }, true); } });
    const stuk = async () => { await T('touchStart', [[sx, sy]]); await T('touchEnd', []); };
    await stuk(); await p.waitForTimeout(450); ok(await f.evaluate(() => window.__traf) === 1 && !(await stan(f)).open, 'stuknięcie w rycinę nic nie otwiera');
    await stuk(); await p.waitForTimeout(60); await stuk(); await p.waitForTimeout(600); ok(!(await stan(f)).open, 'dwa szybkie stuknięcia też nie');
    const s1 = await stan(f); ok(p.url() === u0 && s1.hash === s0.hash && !/ryc/.test(s1.st) && await p.evaluate(() => history.length) <= h0 + (ram ? 1 : 3), 'adres i historia bez zmian');
    await ruch([[sx, sy + 60]], [[sx, sy - 140]]); const s2 = await stan(f); ok(s2.y > s1.y + 60 && !s2.open, 'jeden palec na rycinie przewija notatki'); }
  // próba kontrolna: ze starym touch-action ten sam gest strony nie powiększa, więc test naprawdę sprawdza, komu przeglądarka oddaje palce
  if (!ram) { await otworzRozdz(p, f, 'gardlo', 'gardlo-lykanie'); await p.addStyleTag({content: '.ntfig-b{touch-action:pan-x pan-y!important}'}); await p.waitForTimeout(300); await ruch([[W / 2 - 25, H / 2], [W / 2 + 25, H / 2]], [[W / 2 - 70, H / 2], [W / 2 + 70, H / 2]]); ok(await p.evaluate(() => visualViewport.scale) === 1, 'próba kontrolna: blokada gestu jest w teście widoczna'); }
  ok(!er.length, 'bez błędów JS ' + er.slice(0, 2)); await c.close(); }

// laptop z ekranem dotykowym: mysz otwiera, palec i rysik nie
async function hybryda(b, adres) { // bez hasTouch: Playwright udaje wtedy tablet; palce z CDP działają i tak
  const c = await b.newContext({viewport: {width: 1280, height: 800}}); await c.addInitScript(JEZ); const p = await c.newPage(); await p.goto(adres); await otworzRozdz(p, p, 'gardlo', 'gardlo-lykanie');
  const bb = await p.locator(FIG).boundingBox(), x = bb.x + bb.width / 2, cdp = await c.newCDPSession(p), T = palce(cdp), pl = async () => (await wyglad(p)).every(w => w.plak && w.rola);
  ok(await p.evaluate(() => matchMedia('(hover:hover) and (pointer:fine)').matches) && await pl(), 'mysz jako główny wskaźnik, plakietka jest');
  await T('touchStart', [[x, 400]]); await T('touchEnd', []); await p.waitForTimeout(500); ok(!(await stan(p)).open && !(await pl()), 'palec nie otwiera, plakietka znika');
  await p.mouse.click(x, 400); ok(await czekaj(p, true), 'mysz zaraz po palcu otwiera'); let s = await spokoj(p); await T('touchStart', [[600, 400], [680, 400]]); for (let i = 1; i <= 10; i++) { await T('touchMove', [[600 - 8 * i, 400], [680 + 8 * i, 400]]); await p.waitForTimeout(15); } await T('touchEnd', []);
  const t = await spokoj(p); ok(t.r.w > s.r.w * 2, 'w otwartej rycinie palce nadal przybliżają'); await p.mouse.click(s.x.x + 20, s.x.y + 20); ok(await czekaj(p, false), '✕ zamyka'); await p.waitForTimeout(400);
  const M = (type, o) => cdp.send('Input.dispatchMouseEvent', {type, x, y: 400, pointerType: 'pen', button: 'left', clickCount: 1, ...o}); await M('mousePressed', {buttons: 1}); await M('mouseReleased', {}); await p.waitForTimeout(500); ok(!(await stan(p)).open, 'rysik nie otwiera');
  await p.mouse.move(x, 380); ok(await pl(), 'ruch myszy przywraca plakietkę'); await c.close(); }

async function komputer(b, adres) {
  const p = await b.newPage({viewport: {width: 1280, height: 900}}), er = []; await p.addInitScript(JEZ); p.on('pageerror', e => er.push(e.message)); await p.goto(adres);
  await otworzRozdz(p, p, 'gardlo', 'gardlo-lykanie'); const s0 = await stan(p), bb = await p.locator('#nf-gardlo-lykanie .ntfig-b').boundingBox(), otw = async () => { await p.mouse.click(bb.x + bb.width / 2, 450); return czekaj(p, true); };
  ok((await wyglad(p)).every(w => w.plak && w.rola && w.kur === 'zoom-in'), 'plakietka, lupa i rola przycisku są');
  const sz = () => p.evaluate(() => document.querySelector('.ntfig').getBoundingClientRect().width), w0 = await sz(); ok(await otw(), 'kliknięcie otwiera'); await spokoj(p); ok(Math.abs(await sz() - w0) < 1, 'tekst pod spodem się nie przełamuje'); let s = await stan(p); ok(s.gora, '✕ na wierzchu');
  await p.mouse.move(700, 300); await p.mouse.wheel(0, -900); let t = await spokoj(p); ok(t.r.w > s.r.w * 1.7 && Math.abs((700 - t.r.x) / t.r.w - (700 - s.r.x) / s.r.w) < .02, 'kółko przybliża w miejscu kursora');
  await p.mouse.down(); await p.mouse.move(640, 260, {steps: 6}); await spokoj(p); await p.mouse.up(); s = await spokoj(p); ok(Math.abs(s.r.x - t.r.x + 60) < 3 && Math.abs(s.r.y - t.r.y + 40) < 3 && s.open, 'przeciąganie przesuwa');
  await p.click('.fzv-bar [data-z="+"]'); t = await spokoj(p); ok(Math.abs(t.r.w / s.r.w - 1.5) < .02, '„+” przybliża'); await p.click('.fzv-bar [data-z="0"]'); s = await spokoj(p); ok(s.r.h <= 901, '„dopasuj” pokazuje całość');
  await p.setViewportSize({width: 900, height: 700}); s = await spokoj(p); ok(s.r.h <= 701 && Math.abs(s.r.x + s.r.w / 2 - 450) < 12, 'zmiana rozmiaru okna: rycina znów na środku'); await p.setViewportSize({width: 1280, height: 900}); await p.waitForTimeout(300);
  await p.mouse.click(60, 450); ok(await czekaj(p, false), 'kliknięcie poza ryciną zamyka'); await p.waitForTimeout(200); ok(Math.abs((await stan(p)).y - s0.y) < 1, 'to samo miejsce notatek');
  await p.focus('#nf-gardlo-lykanie .ntfig-b'); await p.keyboard.press('Enter'); ok(await czekaj(p, true), 'Enter otwiera'); await p.keyboard.press('Escape'); ok(await czekaj(p, false), 'Escape zamyka'); await p.waitForTimeout(500);
  await p.focus(FIG); await p.keyboard.press(' '); ok(await czekaj(p, true), 'spacja otwiera'); await p.click('.fzv-x'); ok(await czekaj(p, false), '✕ zamyka'); await p.waitForTimeout(500); ok((await stan(p)).hash === s0.hash, 'ten sam adres');
  await otw(); await p.goBack({waitUntil: 'commit'}).catch(() => 0); ok(await czekaj(p, false) && (await stan(p)).hash === s0.hash, '„wstecz” zamyka rycinę i zostaje w notatkach'); ok(!er.length, 'bez błędów JS ' + er.slice(0, 2)); await p.close(); }

// osobna przeglądarka: ramka z innego adresu w osobnym procesie, jak na prawdziwej stronie
async function ramka(port, W, H) {
  const b = await chromium.launch({args: ['--site-per-process']}), s2 = await serwer(u => u === '/r' && '<!DOCTYPE html><meta name=viewport content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%;overflow:hidden}iframe{border:0;display:block;margin-top:50px;width:100%;height:calc(100% - 50px)}</style><iframe src="http://localhost:' + port + '/index.html"></iframe>'), ad = 'http://127.0.0.1:' + s2.address().port + '/r';
  await dotyk(b, null, W, H, ad);
  if (W > 1000) { const p = await b.newPage({viewport: {width: W, height: H}}); await p.addInitScript(JEZ); await p.goto(ad); await p.waitForTimeout(1200); const f = p.frames().find(x => /index\.html/.test(x.url())); await otworzRozdz(p, f, 'gardlo', 'gardlo-lykanie');
    await f.click(FIG); ok(await czekaj(f, true), 'mysz w ramce otwiera rycinę'); await p.keyboard.press('Escape'); ok(await czekaj(f, false), 'Escape w ramce zamyka'); }
  await b.close(); s2.close(); }

// rycina z renderem: napisy są w pliku rozdziału, obraz (ryciny/obrazy/<id>.webp) dochodzi osobno, dopiero przy ekranie
const OB = {ch: 'slinianki', id: 'przyusznica-3d'};
async function obraz(b, port, n, W, H, wRamce) {
  const pc = n === 'komputer', c = await b.newContext(pc ? {viewport: {width: W, height: H}} : {viewport: {width: W, height: H}, hasTouch: true, isMobile: true, deviceScaleFactor: 2}); await c.addInitScript(JEZ);
  const p = await c.newPage(), er = [], zad = []; p.on('pageerror', e => er.push(e.message)); p.on('request', q => { if (/\/ryciny\/obrazy\//.test(q.url())) zad.push(q.url()); });
  let f = p, s2, dy = 0; if (wRamce) { s2 = await serwer(u => u === '/r' && '<!DOCTYPE html><meta name=viewport content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%;overflow:hidden}iframe{border:0;display:block;margin-top:50px;width:100%;height:calc(100% - 50px)}</style><iframe src="http://localhost:' + port + '/index.html"></iframe>'); dy = 50; }
  const wejdz = async () => { await p.goto('about:blank'); await p.goto(wRamce ? 'http://127.0.0.1:' + s2.address().port + '/r' : 'http://127.0.0.1:' + port + '/index.html'); await p.waitForTimeout(wRamce ? 1200 : 400); f = wRamce ? p.frames().find(x => /index\.html/.test(x.url())) : p;
    await f.evaluate(h => { location.hash = h; }, '#notatki/' + OB.ch); await f.waitForSelector('#nf-' + OB.id + ' .ntfig-b>svg', {timeout: 30000}); };
  const st = () => f.evaluate(id => { const F = document.getElementById('nf-' + id), b = F.querySelector('.ntfig-b'), g = b.querySelector('svg'), m = g.querySelector('image'), i = b.querySelector('.ob-i'), r = g.getBoundingClientRect(), ir = i.getBoundingClientRect(), t = [...g.querySelectorAll('text')], N = F.nextElementSibling.getBoundingClientRect();
    return {jest: b.classList.contains('ob-jest'), zle: b.classList.contains('ob-zle'), href: m.getAttribute('href'), h: r.height, w: r.width, nast: N.top + scrollY, dl: document.documentElement.scrollHeight, bok: document.documentElement.scrollWidth <= innerWidth && r.left >= 0 && r.right <= innerWidth,
      odl: Math.round(r.top - innerHeight), ib: i.getClientRects().length > 0, iw: ir.left >= r.left && ir.right <= r.right && ir.top > r.top && ir.bottom < r.bottom, prz: !!i.querySelector('button') && i.querySelector('button').getBoundingClientRect().height, teksty: t.length > 30 && t.every(x => x.getBoundingClientRect().width > 0),
      krycie: getComputedStyle(g.querySelector('use')).opacity, fzv: !!document.querySelector('.fzv')}; }, OB.id);
  const do_ = async d => { await f.evaluate(([id, d]) => scrollTo({top: scrollY + document.querySelector('#nf-' + id + ' svg').getBoundingClientRect().top - innerHeight - d, behavior: 'instant'}), [OB.id, d]); await p.waitForTimeout(350); }, jest = async ms => { const t = Date.now(); while (Date.now() - t < ms) { const s = await st(); if (s.jest && s.krycie === '1') return true; await p.waitForTimeout(50); } return false; };
  await wejdz(); await f.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(500); const a = await st();
  if (a.odl > 1000) { ok(!zad.length && !a.jest, 'po otwarciu rozdziału obraz się nie pobiera (rycina ' + a.odl + ' px pod ekranem)'); await do_(1150); ok(!zad.length, '1150 px przed ekranem: jeszcze nie'); }
  else console.log('      rycina jest od razu ' + a.odl + ' px pod ekranem');
  await do_(800); ok(await jest(5000) && zad.length === 1, '800 px przed ekranem: obraz pobrany, jeden raz (' + zad.length + ')');
  await f.evaluate(id => document.getElementById('nf-' + id).scrollIntoView({block: 'start', behavior: 'instant'}), OB.id); await p.waitForTimeout(300); const z = await st(); ok(Math.abs(z.h - a.h) < .5 && Math.abs(z.nast - a.nast) < 1 && z.dl === a.dl, 'nic nie skacze (' + Math.round(z.h) + ' px przed i po)'); ok(z.bok && z.teksty && !z.ib, 'mieści się w szerokości, napisy są, informacja znikła');
  // ten sam podrozdział narysowany od nowa: obraz jest od razu, bez drugiego pobrania
  await f.evaluate(id => { const k = document.getElementById('nf-' + id).closest('.nts').querySelector('.ntck input'); k.click(); k.click(); }, OB.id); await p.waitForTimeout(500); ok(await jest(1500) && zad.length === 1, 'po przerysowaniu podrozdziału obraz zostaje');
  await f.evaluate(() => { location.hash = '#notatki/jezyk'; }); await p.waitForTimeout(500); await f.evaluate(h => { location.hash = h; }, '#notatki/' + OB.ch); await f.waitForSelector('#nf-' + OB.id + ' svg'); ok(await jest(1500) && zad.length === 1, 'po wyjściu i powrocie do rozdziału też');
  await f.evaluate(id => scrollTo({top: scrollY + document.querySelector('#nf-' + id + ' svg').getBoundingClientRect().top - 60, behavior: 'instant'}), OB.id); await p.waitForTimeout(400); const bb = await f.evaluate(id => { const r = document.querySelector('#nf-' + id + ' svg').getBoundingClientRect(); return {x: r.x + r.width / 2}; }, OB.id);
  if (pc) { await p.mouse.click(bb.x, 400 + dy); ok(await czekaj(f, true), 'kliknięcie otwiera przeglądarkę rycin'); await spokoj(f);
    ok(await f.evaluate(() => { const u = [...document.querySelectorAll('.fzv use')]; return u.length > 0 && u.every(x => getComputedStyle(x).opacity === '1' && x.getBoundingClientRect().width > 50 && !!document.querySelector(x.getAttribute('href')).getAttribute('href')); }), 'obraz jest też w przeglądarce rycin'); await p.keyboard.press('Escape'); await czekaj(f, false); await p.waitForTimeout(400); }
  else { const cdp = await c.newCDPSession(p), T = palce(cdp), sk = () => p.evaluate(() => visualViewport.scale), ruch = async (a, z) => { const S = async (t, L) => { const q = await sk(); await T(t, L.map(v => [v[0] / q, v[1] / q])); }; await S('touchStart', a.slice(0, 1)); await S('touchStart', a); for (let i = 1; i <= 14; i++) { await S('touchMove', a.map((q, j) => [q[0] + (z[j][0] - q[0]) * i / 14, q[1]])); await p.waitForTimeout(30); } await T('touchEnd', []); await p.waitForTimeout(400); };
    await gest(p, f, ruch, bb.x, H / 2, 'rycina z obrazem'); }
  // obraz się nie wczytuje: napisy, tło, krótka informacja i przycisk; ponowna próba działa
  await c.route('**/ryciny/obrazy/**', q => q.abort()); zad.length = 0; await wejdz(); await do_(200); for (let i = 0; i < 40 && !(await st()).zle; i++) await p.waitForTimeout(50); const e = await st(); ok(e.zle && e.ib && e.iw && e.prz >= 44 && e.teksty && !e.href && Math.abs(e.h - a.h) < .5, 'bez obrazu: napisy, informacja i przycisk ' + e.prz + ' px, ta sama wysokość');
  await c.unroute('**/ryciny/obrazy/**'); await f.evaluate(id => document.querySelector('#nf-' + id + ' .ob-i').scrollIntoView({block: 'center', behavior: 'instant'}), OB.id); await p.waitForTimeout(300); const kn = await f.$('#nf-' + OB.id + ' [data-obr]'); if (pc) await kn.click(); else await kn.tap(); ok(await jest(4000) && !(await st()).fzv && !(await st()).ib, '„Spróbuj jeszcze raz” wczytuje obraz i niczego nie otwiera');
  if (pc && !wRamce) { await wejdz(); await p.evaluate(() => { scrollTo(0, 0); dispatchEvent(new Event('beforeprint')); }); await p.waitForTimeout(700); await p.emulateMedia({media: 'print'}); await p.waitForTimeout(500); const d = await st(); ok(d.jest && d.krycie === '1' && d.h > 100 && !d.ib, 'wydruk: obraz jest także wtedy, gdy nikt do ryciny nie dojechał'); await p.emulateMedia({media: 'screen'}); }
  ok(!er.length, 'bez błędów JS ' + er.slice(0, 2)); await c.close(); if (s2) s2.close(); }

(async () => { const s = await serwer(), port = s.address().port, adres = 'http://127.0.0.1:' + port + '/index.html', b = await chromium.launch();
  for (const [n, W, H] of [['tab-poziomo', 1280, 800], ['tab-pionowo', 800, 1280], ['telefon', 390, 844]]) if (co.includes(n)) { console.log('== ' + n + ' ' + W + '×' + H); await dotyk(b, adres, W, H); }
  if (co.includes('komputer')) { console.log('== komputer'); await komputer(b, adres); }
  if (co.includes('hybryda')) { console.log('== laptop z ekranem dotykowym'); await hybryda(b, adres); }
  if (co.includes('ramka')) for (const [W, H] of [[1280, 800], [800, 1280], [390, 844]]) { console.log('== ramka ' + W + '×' + H); await ramka(port, W, H); }
  if (co.includes('obraz')) for (const [n, W, H, r] of [['telefon', 390, 844], ['tab-pionowo', 800, 1280], ['tab-poziomo', 1280, 800, 1], ['telefon', 390, 844, 1], ['komputer', 1280, 900], ['komputer', 1280, 900, 1]]) { console.log('== obraz: ' + n + (r ? ' w ramce' : '')); const q = r ? await chromium.launch({args: ['--site-per-process']}) : b; await obraz(q, port, n, W, H, r); if (r) await q.close(); }
  await b.close(); s.close(); console.log(zle ? 'NIEZALICZONE: ' + zle : 'WSZYSTKO OK'); process.exit(zle ? 1 : 0); })();
