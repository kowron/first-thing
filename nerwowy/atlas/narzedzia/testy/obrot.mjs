// Swobodny obrót na każdym ekranie 3D prawdziwymi zdarzeniami dotyku i myszy: przez biegun w pionie, skręt dwoma palcami, stuknięcie nadal wybiera,
// widoki i „dwa stuknięcia w tło” stawiają obraz prosto.   node narzedzia/testy/obrot.mjs tablet|pion|telefon|komputer KATALOG_STRONY [postac,oko,ucho]
// KATALOG_STRONY: strona próbna (zbuduj.py strona) albo całe wydanie (zbuduj.py wydanie) – uchwyt do atlasu w wydaniu zakłada sama próba (zrzuty.mjs).
import { otworz } from '../zrzuty.mjs';
const [,, ekran = 'tablet', strona, co = 'postac,oko,ucho'] = process.argv, mysz = ekran === 'komputer';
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

if (co.includes('postac')) await postac();
if (co.includes('oko')) await oko();
if (co.includes('ucho')) await ucho();
console.log(W.length ? 'UWAGI: ' + W.join(' · ') : 'obrót: wszystko dobrze'); console.log(bledy.length ? [...new Set(bledy)].join('\n') : 'konsola czysta'); await b.close(); process.exit(W.length ? 1 : 0);
