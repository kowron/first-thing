// Swobodny obrót na każdym ekranie 3D prawdziwymi zdarzeniami dotyku i myszy: przez biegun w pionie, skręt dwoma palcami, stuknięcie nadal wybiera,
// widoki i „dwa stuknięcia w tło” stawiają obraz prosto.   node narzedzia/testy/obrot.mjs tablet|pion|telefon|komputer KATALOG_STRONY [postac,oko,ucho,dotyk]
// dotyk: każde płótno 3D (silnik, wszystkie stany oka, spacer) na przewijalnej stronie i z wyłączonym touch-action. Tak zachowuje się iPad, gdy nie uzna touch-action z pojemnika: bez zatrzymanego „touchstart” ruch w pionie zabiera
// przewijanie, a w poziomie wszystko działa – zwykła emulacja tego nie pokazuje.
// KATALOG_STRONY: strona próbna (zbuduj.py strona) albo całe wydanie (zbuduj.py wydanie) – uchwyt do atlasu w wydaniu zakłada sama próba (zrzuty.mjs).
import { otworz } from '../zrzuty.mjs';
const [,, ekran = 'tablet', strona, co = 'postac,oko,ucho,dotyk'] = process.argv, mysz = ekran === 'komputer';
const { b, p, bledy } = await otworz({ ekran, motyw: 'dzien', strona }), s = await p.context().newCDPSession(p), W = [];
const { width: w, height: h } = p.viewportSize(), cx = Math.round(w / 2), cy = Math.round(h / 2), czek = ms => p.waitForTimeout(ms);
const spr = (n, war, ...o) => { console.log((war ? 'ok   ' : 'ŹLE  ') + n, ...o.map(x => JSON.stringify(x))); if (!war) W.push(n); };
const dot = (type, P) => s.send('Input.dispatchTouchEvent', { type, touchPoints: P.map(([x, y], id) => ({ x, y, id })) });
/** palec albo mysz od A do B */
const ciag = async (A, B, { klawisz } = {}) => {
  if (mysz) { if (klawisz) await p.keyboard.down(klawisz); await p.mouse.move(...A); await p.mouse.down(); for (let i = 1; i <= 10; i++) { await p.mouse.move(A[0] + (B[0] - A[0]) * i / 10, A[1] + (B[1] - A[1]) * i / 10); await czek(25); } await czek(130); await p.mouse.up(); if (klawisz) await p.keyboard.up(klawisz); }
  else { await dot('touchStart', [A]); for (let i = 1; i <= 10; i++) { await dot('touchMove', [[A[0] + (B[0] - A[0]) * i / 10, A[1] + (B[1] - A[1]) * i / 10]]); await czek(25); } await czek(130); await dot('touchEnd', []); }
  await czek(500);
};
/** dwa palce skręcone o kąt (stopnie, dodatni = zgodnie z zegarem) wokół środka */
const skrec = async (kat, r = 90, [x, y] = [cx, cy]) => {
  const P = k => { const a = k * Math.PI / 180; return [[x - r * Math.cos(a), y - r * Math.sin(a)], [x + r * Math.cos(a), y + r * Math.sin(a)]]; };
  await dot('touchStart', P(0)); for (let i = 1; i <= 14; i++) { await dot('touchMove', P(kat * i / 14)); await czek(30); } await czek(130); await dot('touchEnd', []); await czek(600);
};
const spij = ms => new Promise(r => setTimeout(r, ms));
/** jedno albo dwa stuknięcia; przy dwóch zdarzenia idą bez czekania na przeglądarkę, żeby na wolnej maszynie nie rozpadły się na dwa pojedyncze */
const stuk = async (x, y, razy = 1) => {
  if (mysz) return razy > 1 ? p.mouse.dblclick(x, y) : p.mouse.click(x, y);
  const Q = []; for (let i = 0; i < razy; i++) { Q.push(dot('touchStart', [[x, y]])); await spij(35); Q.push(dot('touchEnd', [])); if (i < razy - 1) await spij(80); } await Promise.all(Q);
};

// ——— postać i okolice ———
const ust = () => p.evaluate(() => { const K = a.K; return { az: +K.az.toFixed(1), el: +K.elw.toFixed(1), ro: +K.ro.toFixed(1), gora: +K.U[2].toFixed(2), m: +K.m.toFixed(2), cel: K.cel.map(v => Math.round(v)), wyb: a.wyb && a.wyb.klucz }; });
const spokoj = async () => { await czek(300); await p.waitForFunction(() => !a.wToku.size && !a.K.leci(), null, { timeout: 120000 }); await p.evaluate(() => cisza(30000)); await czek(500); };
const widok = async o => { await p.evaluate(o => { a.wybierz(null); a.powloka.hist.length = 0; a.lec(o); }, o); await spokoj(); };
/** punkt ekranu, pod którym nic nie ma (na brzegu, poza przyciskami) */
const tlo = () => p.evaluate(() => { const K = a.K; for (const fx of [.05, .12, .2, .88, .8, .95]) for (const fy of [.45, .55, .35, .65, .25]) { const x = K.W * fx, y = K.H * fy, wolne = [[0, 0], [26, 0], [-18, 0], [0, 26], [0, -26], [18, 18], [-18, -18], [18, -18], [-18, 18]].every(([dx, dy]) => { const e = document.elementFromPoint(x + dx, y + dy); return e && e.closest('.an-plotno') && !e.closest('[data-napis], .an-n, button'); }); if (wolne && a.pusteTlo([x, y])) return [Math.round(x), Math.round(y)]; } return null; });
async function postac() {
  await p.evaluate(() => { a.K.bezRuchu = false; });
  for (const [n, o] of [['cała postać', 'calosc'], ['okolica obwodowa', 'o-splot-ramienny'], ['okolica mózgowia', 'o-polkule-z-zewnatrz']]) {
    await widok(o); const A = await ust();
    let odwrocony = false; for (let i = 0; i < 4 && !odwrocony; i++) { await ciag([cx, Math.round(h * .25)], [cx, Math.round(h * .8)]); odwrocony = (await ust()).gora < -.2; }
    spr(`${n}: w pionie przez biegun (do góry nogami)`, odwrocony, await ust());
    let B = await ust(); await ciag([Math.round(cx - w * .2), cy], [Math.round(cx + w * .2), cy]); let C = await ust(); spr(`${n}: w bok nadal obraca`, Math.abs(C.az - B.az) > 15, B.az, C.az);
    B = await ust(); if (mysz) { await p.keyboard.down('Control'); await ciag([cx + 150, cy], [cx, cy + 150]); await p.keyboard.up('Control'); } else await skrec(70); C = await ust(); spr(`${n}: ${mysz ? 'Ctrl i przeciągnięcie' : 'skręt dwoma palcami'} przechyla`, Math.abs(((C.ro - B.ro + 540) % 360) - 180) > 25, B.ro, C.ro);
    // stuknięcie w kropkę napisu po obrocie wybiera
    await spokoj(); const q = await p.evaluate(() => { const L = a.napisy.lista ? a.napisy.lista() : []; const r = a.plotno.getBoundingClientRect(); return L.map(q => [q.ax + r.left, q.ay + r.top, q.t]).find(([x, y]) => { const e = document.elementFromPoint(x, y); return e && e.closest('.an-plotno') && x > 20 && y > 90 && x < innerWidth - 20 && y < innerHeight - 90; }) || null; });
    if (q) { await stuk(q[0], q[1]); await czek(900); await spokoj(); const D = await ust(); spr(`${n}: stuknięcie po obrocie wybiera (${q[2]})`, !!D.wyb || D.m > C.m * 1.2 || (await p.evaluate(o => o !== a.okol && a.sk, o)), D.wyb); await p.evaluate(() => a.wybierz(null)); await czek(400); } else console.log('     (brak napisu do stuknięcia)', n);
    // dwa stuknięcia w tło: ujęcie bieżącego widoku
    await widok(o); await ciag([Math.round(cx - w * .15), cy], [Math.round(cx + w * .1), Math.round(cy + h * .2)]); if (mysz) { await p.keyboard.down('Control'); await ciag([cx + 150, cy], [cx, cy + 150]); await p.keyboard.up('Control'); } else await skrec(60); await spokoj(); const t = await tlo();
    if (t) { await stuk(t[0], t[1], 2); await czek(2200); await spokoj(); const D = await ust(); spr(`${n}: dwa stuknięcia w tło przywracają widok`, Math.abs(D.ro) < 1 && Math.abs(((D.az - A.az + 540) % 360) - 180) < 2 && Math.abs(D.el - A.el) < 2 && Math.abs(D.m / A.m - 1) < .06, D, A); } else console.log('     (brak pustego tła)', n);
    // przycisk widoku / powrót do widoku
    if (mysz) { await p.keyboard.down('Control'); await ciag([cx + 150, cy], [cx, cy + 150]); await p.keyboard.up('Control'); } else await skrec(60); for (let i = 0; i < 2; i++) await ciag([cx, Math.round(h * .25)], [cx, Math.round(h * .8)]);
    const guzik = p.locator('.an-widoki button').first(); if (await guzik.count() && await guzik.isVisible()) { const inny = p.locator('.an-widoki button').nth(1); await inny.click({ timeout: 30000 }); await spokoj(); } else { await p.evaluate(o => a.lec(o), o); await spokoj(); }
    const D = await ust(); spr(`${n}: widok stawia prosto (głowa do góry)`, Math.abs(D.ro) < 1 && D.gora > .15, D);
  }
}

// ——— rozkładane oko i oglądanie w spacerze po uchu: te same ruchy, inne kamery ———
const przechylRuch = async (kat, sel) => {
  if (mysz) { await p.keyboard.down('Control'); await ciag([cx + 150, cy], [cx, cy + 150]); await p.keyboard.up('Control'); return; }
  // oba palce muszą stanąć na samej scenie (nie na nazwie ani przycisku)
  const [r, x, y] = await p.evaluate(([sel, cx, cy]) => { for (const r of [90, 70, 50, 120]) for (const dy of [0, 40, -40, 80, -80, 130, -130]) if ([-r, r].every(dx => { const e = document.elementFromPoint(cx + dx, cy + dy); return e && e.closest(sel) && !e.closest('button, input'); })) return [r, cx, cy + dy]; return [90, cx, cy]; }, [sel, cx, cy]);
  await skrec(kat, r, [x, y]);
};
/** punkt na brzegu sceny, poza przyciskami i kartą */
const brzeg = sel => p.evaluate(sel => { for (const fx of [.06, .12, .2, .3]) for (const fy of [.5, .4, .6, .3, .7]) { const x = innerWidth * fx, y = innerHeight * fy, e = document.elementFromPoint(x, y); if (e && (e.matches(sel) || e.closest(sel)) && !e.closest('button, input, .an-karta')) return [Math.round(x), Math.round(y)]; } return null; }, sel);
async function inny(n, ust, { plotno, dom, widokInny, stoi = async () => {} }) {
  const A = await ust();
  let odwrocony = false; for (let i = 0; i < 5 && !odwrocony; i++) { await ciag([cx, Math.round(h * .25)], [cx, Math.round(h * .75)]); odwrocony = (await ust()).gora < -.2; }
  spr(`${n}: w pionie przez biegun (do góry nogami)`, odwrocony, await ust());
  let B = await ust(); await ciag([Math.round(cx - w * .18), cy], [Math.round(cx + w * .18), cy]); let C = await ust(); spr(`${n}: w bok nadal obraca`, Math.abs(C.az - B.az) > 15, B.az, C.az);
  B = await ust(); await przechylRuch(70, plotno); C = await ust(); spr(`${n}: ${mysz ? 'Ctrl i przeciągnięcie' : 'skręt dwoma palcami'} przechyla`, Math.abs(((C.ro - B.ro + 540) % 360) - 180) > 25, B.ro, C.ro);
  const t = await brzeg(plotno); if (t) { await stuk(t[0], t[1], 2); await czek(2600); await stoi(); const D = await ust(); spr(`${n}: dwa stuknięcia w tło przywracają widok`, dom(D, A), D, A); } else console.log('     (brak pustego tła)', n);
  await przechylRuch(60, plotno); await widokInny(); await czek(2600); await stoi(); const D = await ust(); spr(`${n}: widok stawia prosto (głowa do góry)`, Math.abs(D.ro) < 1 && D.gora > .15, D);
}
const rowne = (x, y, tol) => Math.abs(((x - y + 540) % 360) - 180) < tol;
async function oko() {
  await p.evaluate(() => a.powloka.oko.otworz(null, null)); await p.waitForFunction(() => a.powloka.oko.ekran, null, { timeout: 90000 }); await czek(3500);
  const ust = () => p.evaluate(() => { const e = a.powloka.oko.ekran, S = e.S, k = S.k; return { az: +k.az.toFixed(1), el: +k.el.toFixed(1), ro: +(k.ro || 0).toFixed(1), gora: +S.kam.matrixWorld.elements[5].toFixed(2), d: Math.round(k.d), wyb: e.wybrana }; });
  await inny('oko', ust, { plotno: '.an-oko-scena', dom: (D, A) => Math.abs(D.ro) < 1 && rowne(D.az, A.az, 2) && Math.abs(D.el - A.el) < 2, widokInny: async () => { await p.locator('.an-oko-widoki button:visible').nth(1).click({ timeout: 30000 }); } });
  // stuknięcie w środek sceny po obrocie wybiera część
  await ciag([cx, Math.round(h * .3)], [Math.round(cx + w * .15), Math.round(h * .55)]); const s = await p.evaluate(() => { const r = document.querySelector('.an-oko-scena').getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; });
  await stuk(...s); await czek(2000); spr('oko: stuknięcie po obrocie wybiera', !!(await ust()).wyb, (await ust()).wyb);
}
async function ucho() {
  await p.evaluate(() => { a.powloka.oko.otwarty && a.powloka.oko.zamknij(); a.powloka.spacer.otworz(); }); await p.waitForFunction(() => a.powloka.spacer.ekran, null, { timeout: 120000 }); await czek(3500);
  // przy pierwszym wejściu widać przez chwilę całe ucho, potem wlot do środka – czekamy, aż wędrowiec stanie
  await p.waitForFunction(() => { const S = a.powloka.spacer.ekran.S; return !S.mapa && !S.prz; }, null, { timeout: 180000 }); await czek(1500);
  await p.evaluate(() => a.powloka.spacer.ekran.idz('kanaly')); await p.waitForFunction(() => a.powloka.spacer.ekran.L.S.orbita && !a.powloka.spacer.ekran.S.prz, null, { timeout: 120000 }); await czek(2500);
  const ust = () => p.evaluate(() => { const e = a.powloka.spacer.ekran, L = e.L, z = L.S.orbita, st = r => +(r * 180 / Math.PI).toFixed(1); return { az: st(z.az), el: st(z.el), ro: st(Math.atan2(Math.sin(z.ro), Math.cos(z.ro))), gora: +L.kam.matrixWorld.elements[5].toFixed(2), r: +z.r.toFixed(1), wyb: e.S.wyb }; });
  const stoi = async () => { await p.waitForFunction(() => !a.powloka.spacer.ekran.L.S.orbita.ku, null, { timeout: 90000 }); await czek(300); };      // dolot liczy się klatkami
  const dom = (D, A) => Math.abs(D.ro) < 1 && rowne(D.az, A.az, 3) && Math.abs(D.el - A.el) < 3;
  await inny('ucho', ust, { plotno: 'canvas', dom, stoi, widokInny: async () => { await p.evaluate(() => a.powloka.spacer.ekran.pokaz('kanal-polkolisty-przedni')); } });
  // całe ucho z zewnątrz (przełącznik przy mapce) obraca się tak samo
  await p.evaluate(() => { a.powloka.spacer.ekran.wybierz(null); a.powloka.spacer.ekran.zZewnatrz(true); }); await czek(2500);
  if (await p.evaluate(() => !!a.powloka.spacer.ekran.S.mapa)) await inny('ucho z zewnątrz', ust, { plotno: 'canvas', dom, stoi, widokInny: async () => { await p.evaluate(() => a.powloka.spacer.ekran.L.prosto()); } });
}

// ——— prawdziwy ekran dotykowy: przewijanie strony nie może zabrać palca ———
async function dotyk() {
  if (mysz) return; const oko = () => p.evaluate(() => { const S = a.powloka.oko.ekran.S; return { az: S.k.az, el: S.k.el, gora: S.kam.matrixWorld.elements[5] }; });
  /** palec musi trafić w scenę: pionowy odcinek długości pół ekranu, którego początek jest na płótnie (nie na nazwie, suwaku ani karcie) */
  const start = sel => p.evaluate(sel => { for (const fx of [.5, .4, .6, .3, .7, .2, .8]) for (const fy of [.3, .24, .36, .42, .2]) { const x = innerWidth * fx, y = innerHeight * fy, e = document.elementFromPoint(x, y); if (e && e.closest(sel) && !e.closest('button, input, .an-karta')) return [Math.round(x), Math.round(y)]; } return null; }, sel);
  const style = (n, sel) => p.evaluate(([sel]) => [...document.querySelectorAll(sel)].filter(e => e.offsetWidth).map(e => getComputedStyle(e)).map(c => c.touchAction + '/' + (c.userSelect || c.webkitUserSelect)), [sel]).then(W => spr(`${n}: touch-action na każdym płótnie`, W.length > 0 && W.every(x => x === 'none/none'), W));
  /** strona dłuższa niż ekran i bez touch-action; zwraca funkcję, która to cofa i mówi, czy coś się przewinęło */
  const wrogo = async () => { await p.evaluate(() => { const s = document.createElement('style'); s.id = 'wrogo'; s.textContent = '* { touch-action: auto !important; } html, body { overflow: visible !important; height: auto !important; } body::after { content: ""; display: block; height: 3000px; }'; document.head.append(s); scrollTo(0, 700); window.__sy = scrollY; window.__z = 0; document.addEventListener('touchstart', window.__f = e => setTimeout(() => { if (!e.defaultPrevented) window.__z++; }), { capture: true, passive: true }); document.addEventListener('pointercancel', window.__c = () => { window.__pc = (window.__pc || 0) + 1; }, true); }); await czek(400); return p.evaluate(() => scrollY); };
  const koniec = () => p.evaluate(() => { const w = { przewinelo: Math.round(scrollY - window.__sy), niezatrzymane: window.__z, zabrane: window.__pc || 0, skala: +visualViewport.scale.toFixed(2) }; document.getElementById('wrogo').remove(); document.removeEventListener('touchstart', window.__f, true); document.removeEventListener('pointercancel', window.__c, true); window.__pc = 0; scrollTo(0, 0); return w; });
  /** pół ekranu w dół: pochylenie zmienia się wyraźnie, a po najwyżej trzech ruchach widok przechodzi przez biegun */
  const proba = async (n, sel, ust) => {
    const A0 = await start(sel); if (!A0) return spr(`${n}: jest wolne miejsce na palec`, false); const sy = await wrogo(); let A = await ust(), pierwszy = null, minal = false;
    for (let i = 0; i < 3 && !minal; i++) { const q = (await start(sel)) || A0; await ciag(q, [q[0], Math.min(h - 6, q[1] + Math.round(h / 2))]); const B = await ust(); if (pierwszy == null) pierwszy = Math.round(Math.abs(((B.el - A.el + 540) % 360) - 180)); minal = B.gora < -.02; }
    const k = await koniec(); spr(`${n}: palec w pionie obraca (${pierwszy}°) i przechodzi przez biegun`, pierwszy > 25 && minal && !k.przewinelo && !k.zabrane && !k.niezatrzymane && k.skala === 1, sy ? k : 'strona próbna się nie przewija');
  };
  // silnik
  await p.evaluate(() => { a.powloka.oko.otwarty && a.powloka.oko.zamknij(); a.powloka.spacer.otwarty && a.powloka.spacer.zamknij(); a.K.bezRuchu = false; }); await widok('calosc'); await style('postać', '.an-plotno'); await proba('postać', '.an-plotno, .an-napisy', async () => { const u = await p.evaluate(() => ({ az: a.K.az, el: a.K.elw, gora: a.K.U[2] })); return u; });
  // oko: każdy widok gałki i oczodołu, gałka złożona, otwarta karta, przeciągnięcie zaczęte na nazwie
  await p.evaluate(() => a.powloka.oko.otworz(null, null)); await p.waitForFunction(() => a.powloka.oko.ekran, null, { timeout: 90000 }); await czek(3000); await style('oko', '.an-oko-scena, .an-oko-scena canvas, .an-oko-napisy, .an-oko-n');
  await proba('oko, rozłożone', '.an-oko-scena', oko); await p.evaluate(() => { const e = a.powloka.oko.ekran; e.rozloz(0); }); await czek(900); await proba('oko, złożone', '.an-oko-scena', oko);
  await p.evaluate(() => { a.powloka.oko.ekran.rozloz(1); a.powloka.oko.ekran.wybierz('siatkowka'); }); await czek(2200); await proba('oko, otwarta karta', '.an-oko-scena', oko); await p.evaluate(() => a.powloka.oko.ekran.wybierz(null)); await czek(1500);
  for (const [w, nz] of await p.evaluate(() => Object.entries(a.powloka.oko.ekran.WIDOKI).filter(([k]) => k !== 'warstwy').map(([k, q]) => [k, q.n]))) { await p.evaluate(w => a.powloka.oko.ekran.widok(w), w); await p.waitForFunction(w => a.powloka.oko.ekran.st.wid === w, w, { timeout: 90000 }); await czek(1500); await proba(`oko, ${nz}`, '.an-oko-scena', oko); }
  await p.evaluate(() => a.powloka.oko.ekran.widok('dno')); await czek(1500); const d0 = await oko(), sr = await start('.an-oko-scena'); await ciag(sr, [sr[0] + Math.round(w * .2), sr[1] + Math.round(h * .3)]); await stuk(...((await start('.an-oko-scena')) || sr), 2); await czek(2600); const d1 = await oko(); spr('dno oka: dwa stuknięcia wracają do widoku przez źrenicę', rowne(d1.az, d0.az, 2) && rowne(d1.el, d0.el, 2), d1);
  await p.evaluate(() => { const e = a.powloka.oko.ekran; e.widok('naczynia'); }); await czek(2500); const nap = await p.evaluate(() => { for (const b of document.querySelectorAll('.an-oko-n:not(.an-oko-poza)')) { const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; if (y > innerHeight * .15 && y < innerHeight * .6 && b.contains(document.elementFromPoint(x, y))) return [Math.round(x), Math.round(y), b.textContent]; } return null; });
  if (nap) { const A = await oko(); await ciag([nap[0], nap[1]], [nap[0], nap[1] + Math.round(h * .25)]); const B = await oko(), wyb = await p.evaluate(() => a.powloka.oko.ekran.wybrana); spr(`oko: przeciągnięcie zaczęte na nazwie (${nap[2]}) obraca i nie wybiera`, Math.abs(B.el - A.el) > 15 && !wyb, Math.round(B.el - A.el), wyb); } else console.log('     (brak nazwy do przeciągnięcia)');
  const nz = await p.evaluate(() => { for (const b of document.querySelectorAll('.an-oko-n:not(.an-oko-poza)')) { const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; if (r.width && b.contains(document.elementFromPoint(x, y))) return [Math.round(x), Math.round(y)]; } return null; }); if (nz) { await stuk(...nz); await czek(1500); spr('oko: dotknięcie nazwy nadal wybiera', await p.evaluate(() => !!a.powloka.oko.ekran.wybrana)); }
  // spacer: ucho z zewnątrz (obrót) i wnętrze (rozglądanie prawą połową ekranu)
  await p.evaluate(() => { a.powloka.oko.zamknij(); a.powloka.spacer.otworz(); }); await p.waitForFunction(() => a.powloka.spacer.ekran, null, { timeout: 120000 }); await p.waitForFunction(() => { const S = a.powloka.spacer.ekran.S; return !S.mapa && !S.prz; }, null, { timeout: 180000 }); await czek(1500); await style('spacer', '.su-plotno');
  { const q = await p.evaluate(() => { for (const fx of [.7, .62, .8]) for (const fy of [.3, .4, .5]) { const x = innerWidth * fx, y = innerHeight * fy, e = document.elementFromPoint(x, y); if (e && e.closest('.su-plotno')) return [Math.round(x), Math.round(y)]; } return null; }), kier = () => p.evaluate(() => { const e = a.powloka.spacer.ekran.L.kam.matrixWorld.elements; return -e[9]; }); if (q) { await wrogo(); const A = await kier(); await ciag(q, [q[0], q[1] + Math.round(h * .3)]); const B = await kier(), k = await koniec(); spr('spacer, w środku: palec w pionie rozgląda się', Math.abs(A - B) > .08 && !k.przewinelo && !k.zabrane && !k.niezatrzymane, +(B - A).toFixed(2), k); } }
  await p.evaluate(() => { a.powloka.spacer.ekran.zZewnatrz(true); }); await czek(2500); if (await p.evaluate(() => !!a.powloka.spacer.ekran.S.mapa)) await proba('ucho z zewnątrz', '.su-plotno', () => p.evaluate(() => { const L = a.powloka.spacer.ekran.L, z = L.S.orbita; return { az: z.az * 180 / Math.PI, el: z.el * 180 / Math.PI, gora: L.kam.matrixWorld.elements[5] }; }));
}

if (co.includes('postac')) await postac();
if (co.includes('oko')) await oko();
if (co.includes('ucho')) await ucho();
if (co.includes('dotyk')) await dotyk();
console.log(W.length ? 'UWAGI: ' + W.join(' · ') : 'obrót: wszystko dobrze'); console.log(bledy.length ? [...new Set(bledy)].join('\n') : 'konsola czysta'); await b.close(); process.exit(W.length ? 1 : 0);
