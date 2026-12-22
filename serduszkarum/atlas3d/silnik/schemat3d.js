/* SCHEMATY ROZGAŁĘZIEŃ – rysunek jednego pnia z gałęziami, budowany z prawdziwej geometrii (dane3d.json): grubość i zwężenie z promieni, miejsca odejścia
   z ułamka „od”, strony z kierunku gałęzi względem pnia. Bez geometrii: strona i miejsce z tablic 2D (boki).
   const G = Schemat3.geo(dane3d);  const S = Schemat3(host, {G, D, boki, linie, etykieta(poz) → element, najazd(id, str), klik(id, str)});
   S.pokaz({id, str, dzieci, wyb, tryb}, {maxH, zrodla: [Schemat3…]}) – rysuje albo płynnie przebudowuje;  S.podswietl(id);  S.czysc(). */
(function () {
'use strict';
const NS = 'http://www.w3.org/2000/svg', sv = (t, k) => { const e = document.createElementNS(NS, t); if (k) e.setAttribute('class', k); return e; };
const ogr = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, t) => a + (b - a) * t, gladko = t => t * t * (3 - 2 * t), wy = t => 1 - Math.pow(1 - t, 3), wewy = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const bezRuchu = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

// ================================================================ geometria 3D
function geo(d) {
  const E = (d && d.e) || [], ix = new Map(), mem = new Map(); E.forEach((e, n) => { const k = e.i + '|' + e.s; if (!ix.has(k)) ix.set(k, []); ix.get(k).push(n); });
  // egzemplarze tylko tej płci, która jest wybrana (pole plec w danych: 'm' | 'k')
  let plec = 'm'; const wzor = new Map(), dokl = (id, s) => { const k = id + '|' + s + plec; let L = wzor.get(k); if (!L) wzor.set(k, L = (ix.get(id + '|' + s) || []).filter(n => !E[n].plec || E[n].plec === plec)); return L; }, egz = (id, s) => { for (const q of [s, 'S', 'L', 'P']) { const L = dokl(id, q); if (L.length) return L; } return []; }, jest = id => 'LPS'.split('').some(s => dokl(id, s).length);
  function os(n) { let q = mem.get(n); if (q) return q; const e = E[n], m = e.os.length / 3, P = new Float64Array(m * 3), l = new Float64Array(m), r = e.r.map(x => x / 50); for (let i = 0; i < m * 3; i++) P[i] = e.os[i] / 20; for (let i = 1; i < m; i++) l[i] = l[i - 1] + Math.hypot(P[3 * i] - P[3 * i - 3], P[3 * i + 1] - P[3 * i - 2], P[3 * i + 2] - P[3 * i - 1]); q = {P, l, r, m, L: l[m - 1] || 1}; mem.set(n, q); return q; }
  function punkt(n, u) { const q = os(n), s = ogr(u, 0, 1) * q.L; let i = 1; while (i < q.m - 1 && q.l[i] < s) i++; const t = (s - q.l[i - 1]) / ((q.l[i] - q.l[i - 1]) || 1), a = 3 * i - 3; return [mix(q.P[a], q.P[a + 3], t), mix(q.P[a + 1], q.P[a + 4], t), mix(q.P[a + 2], q.P[a + 5], t)]; }
  function promien(n, u) { const q = os(n), x = ogr(u, 0, 1) * (q.r.length - 1), i = Math.min(q.r.length - 2, Math.floor(x)); return q.r.length < 2 ? q.r[0] : mix(q.r[i], q.r[i + 1], x - i); }
  function kier(n, u, mm) { const q = os(n), w = (mm || 10) / q.L, a = punkt(n, u - w), b = punkt(n, u + w); return jedn([b[0] - a[0], b[1] - a[1], b[2] - a[2]]); }
  return {E, get plec() { return plec; }, set plec(p) { plec = p; }, ma: (id, s) => dokl(id, s).length > 0, jest, strony: id => 'LPS'.split('').filter(s => dokl(id, s).length), innaPlec: id => !jest(id) && 'LPS'.split('').some(s => ix.has(id + '|' + s)), dokl, egz, os, punkt, promien, kier};
}
const jedn = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); }, il = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function baza(az, el) { const a = az * Math.PI / 180, e = el * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e); return {w: [ca, sa, 0], g: [-sa * se, ca * se, ce]}; }      // w prawo i w górę ekranu dla kamery z tego kierunku

// ================================================================ model: co, skąd i po której stronie odchodzi
/* m = {id, str, dzieci:[id…], plec}  →  {kier: 1 (w dół) | -1 (w górę), luk, r: [promienie mm], G: [{id, str, f, F:[…], bok, sila, zwrot, r0, rk, kon, dal, para, wiele}], strL, strP, wijak:[…]} */
function model(m, o) {
  const {G, D, boki} = o, n0 = D[m.id], s = m.str || 'L', K = m.dzieci, W = {id: m.id, str: s, G: [], luk: n0.typ === 'luk' || n0.typ === 'luk-aorty' ? n0.typ : null};
  const kand = G.dokl(m.id, s).concat(G.dokl(m.id, 'S')); const F = kand.length ? kand : G.egz(m.id, s); let T = -1;
  const DZ = K.map(id => { let L = G.dokl(id, s); let dr = false; if (!L.length) L = G.dokl(id, 'S'); if (!L.length && !F.some(q => G.E[q].s === s)) L = G.egz(id, s); if (F.length && G.E[F[0]].s === 'S' && G.ma(id, 'L') && G.ma(id, 'P')) dr = true; const wl = L.filter(q => G.E[q].od && F.includes(G.E[q].od[0])); return {id, L: wl.length ? wl : [], dr}; });
  if (F.length) { const licz = {}; for (const c of DZ) for (const q of c.L) licz[G.E[q].od[0]] = (licz[G.E[q].od[0]] || 0) + 1; T = F.reduce((a, b) => ((licz[b] || 0) * 1000 + G.E[b].dl > (licz[a] || 0) * 1000 + G.E[a].dl ? b : a)); }
  // widok: z danych, a bez nich taki, w którym gałęzie najlepiej rozchodzą się na boki
  const zn = s === 'P' ? -1 : 1; let wid = T >= 0 && G.E[T].widok;
  const wek = T < 0 ? [] : DZ.map(c => c.L.filter(q => G.E[q].od[0] === T).map(q => { const u = G.E[q].od[1], w = Math.min(.9, Math.max(16, G.promien(T, u) * 5) / G.os(q).L), a = G.punkt(q, 0), b = G.punkt(q, w), c2 = G.punkt(q, Math.min(1, w * 2.6)); return {u, d: jedn([b[0] * .55 + c2[0] * .45 - a[0], b[1] * .55 + c2[1] * .45 - a[1], b[2] * .55 + c2[2] * .45 - a[2]]), t: G.kier(T, u, 9)}; }));
  const rzut = (B, q) => { const tx = il(q.t, B.w), ty = -il(q.t, B.g), dx = il(q.d, B.w), dy = -il(q.d, B.g), l = Math.max(.35, Math.hypot(tx, ty)); return {b: (tx * dy - ty * dx) / l, z: (tx * dx + ty * dy) / l}; };
  if (T >= 0) { const a = G.punkt(T, 0), b = G.punkt(T, 1); W.ch = jedn([b[0] - a[0], b[1] - a[1], b[2] - a[2]]); }
  if (T >= 0 && !wid) {
    let naj = -1; for (const [az, el, w] of [[0, 0, 1.16], [90 * zn, 0, 1.08], [180, 0, .96], [-90 * zn, 0, .9], [0, 80, .8]]) { const B = baza(az, el), wid2 = Math.hypot(il(W.ch, B.w), il(W.ch, B.g)); let q = 0, n = 0; for (const L of wek) for (const v of L) { q += Math.abs(rzut(B, v).b); n++; } const oc = (n ? q / n : .5) * w * (.35 + .65 * wid2); if (oc > naj + .02) { naj = oc; wid = [az, el]; } }
  }
  const B = baza(...(wid || [0, 0])); W.wid = wid || null; W.T = T;
  const gora = D[m.id].u === 'gora' || (n0.r === 'glowa' && D[m.id].u !== 'dalej'); W.kier = T >= 0 ? (W.ch[2] > (n0.r === 'glowa' ? .3 : .55) ? -1 : 1) : gora ? -1 : 1;
  DZ.forEach((c, i) => {
    const bk = boki[c.id], g = {id: c.id, str: c.dr ? s : (c.L.length ? G.E[c.L[0]].s : G.ma(c.id, s) ? s : G.ma(c.id, 'S') ? 'S' : s), nr: i, gr: D[c.id].gr || null, para: c.dr, dz: D[c.id].dz.length, u: D[c.id].u};
    const v = wek[i] || []; if (v.length) { let b = 0, z = 0; for (const q of v) { const p = rzut(B, q); b += p.b / v.length; z += p.z / v.length; } g.bok = (b < 0) === (W.kier > 0) ? 1 : -1; g.sila = Math.min(1, Math.abs(b)); g.zwrot = z; g.F = v.map(q => q.u).sort((x, y) => x - y); g.f = g.F[g.F.length >> 1]; }
    else { g.F = [bk ? bk[1] : D[c.id].u === 'dalej' ? 1 : (i + .75) / (K.length + .5)]; g.f = g.F[0]; g.bok = (bk ? bk[0] === 'P' : i % 2 === 1) === (s !== 'P') ? 1 : -1; g.sila = bk ? .6 : .1; g.zwrot = .45; }
    const q = c.L[0] ?? G.egz(c.id, s)[0]; g.r0 = q == null ? null : G.promien(q, Math.min(.5, 6 / G.os(q).L)); g.rk = q == null ? null : G.promien(q, .95); g.dl = q == null ? 40 : G.os(q).L; if (W.luk && D[c.id].u === 'dalej' && g.f < .9) g.f = 1; W.G.push(g);
  });
  // brak promienia: połowa promienia pnia
  const NR = 25; W.r = T >= 0 ? Array.from({length: NR}, (_, i) => G.promien(T, i / (NR - 1))) : Array.from({length: NR}, (_, i) => mix(1.6, 1.1, i / (NR - 1))); { const med = (a, b) => { const q = W.r.slice(a, b).sort((x, y) => x - y); return q[q.length >> 1]; }; W.r = W.r.map((_, i) => med(Math.max(0, i - 3), Math.min(NR, i + 4))); for (let i = 1; i < NR; i++) W.r[i] = Math.min(W.r[i], W.r[i - 1] * 1.03); W.r = W.r.map((_, i) => { const q = W.r.slice(Math.max(0, i - 4), i + 5); return q.reduce((x, y) => x + y, 0) / q.length; }); }
  for (const g of W.G) { const rp = W.r[Math.round(ogr(g.f, 0, 1) * (NR - 1))]; if (g.r0 == null) { g.r0 = rp * .5; g.rk = rp * .32; } g.r0 = Math.min(g.r0, rp * 1.02); g.rk = Math.min(g.rk, g.r0); }
  for (const g of W.G) if (g.u === 'dalej' && !W.luk) g.f = 1;
  const kon = W.G.filter(g => g.f >= .965 && !W.luk), dal = kon.find(g => g.u === 'dalej' && !g.para);      // rozwidlenie: co najmniej dwa duże naczynia na końcu; samo przedłużenie biegnie dalej osią
  if (W.luk) { for (const g of W.G) if (g.u === 'dalej') g.dal = true; }
  else if (dal) { const duze = kon.filter(g => g !== dal && g.r0 >= .55 * dal.r0 && g.u !== 'most'); if (duze.length) { dal.kon = true; for (const g of duze) g.kon = true; } else dal.dal = true; }
  else { const pary = kon.some(g => g.para); for (const g of kon) { if (pary && !g.para && g.str === 'S') g.os = true; else g.kon = true; } if (kon.length === 1 && !pary && kon[0].r0 < .6 * W.r[NR - 1]) kon[0].kon = false; }
  // łagodna falistość pnia: prawdziwe odchylenia od cięciwy w obranym widoku
  W.fala = Array(NR).fill(0); if (T >= 0) { const q = Array.from({length: NR}, (_, i) => { const p = G.punkt(T, i / (NR - 1)); return [il(p, B.w), -il(p, B.g)]; }), a = q[0], b = q[NR - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / l, ty = (b[1] - a[1]) / l; W.fala = q.map(p => { const c = (tx * (p[1] - a[1]) - ty * (p[0] - a[0])) / l; return (W.kier > 0 ? -c : c); }); for (let k = 0; k < 3; k++) W.fala = W.fala.map((x, i, F) => ((F[i - 1] ?? x) + x * 2 + (F[i + 1] ?? x)) / 4); }
  // które strony świata: co jest po prawej stronie rysunku
  if (T >= 0) { const tx = il(W.ch, B.w), ty = -il(W.ch, B.g), l = Math.hypot(tx, ty) || 1, nx = -(-ty) / l * W.kier, ny = -(tx / l) * W.kier; const v = [0, 1, 2].map(k => nx * B.w[k] - ny * B.g[k]), po = G.E[T].s === 'S'; const L = [[v[0] * (s === 'P' && !po ? -1 : 1), po ? ['lewa strona', 'prawa strona'] : ['bocznie', 'przyśrodkowo']], [-v[1], ['przód', 'tył']], [v[2], ['góra', 'dół']]].sort((x, y) => Math.abs(y[0]) - Math.abs(x[0]))[0]; if (Math.abs(L[0]) > .8) { W.strP = L[1][L[0] > 0 ? 0 : 1]; W.strL = L[1][L[0] > 0 ? 1 : 0]; } }
  if (W.G.length && !W.G.some(g => g.bok > 0 && !g.dal) && W.G.filter(g => !g.dal).length > 5) W.jednost = 1;
  return W;
}

// ================================================================ układ na płaszczyźnie
const RP = mm => .8 + 14.5 * Math.pow(Math.max(.2, mm) / 12, .7);
/* Rozstawienie napisów w kolumnie: kolejność zachowana, odległości nie mniejsze niż wysokości, jak najbliżej życzonych miejsc (regresja izotoniczna z wagami i granicami). a, d = ile zajmuje nad i pod środkiem, wa = waga */
function rozstaw(L, odst, g0, g1) {
  const n = L.length; if (!n) return; const S = [0]; for (let i = 1; i < n; i++) S[i] = S[i - 1] + L[i - 1].d + odst + L[i].a; const lo = g0 + L[0].a, hi = Math.max(lo, g1 - L[n - 1].d - S[n - 1]), B = [];
  L.forEach((q, i) => { const w = q.wa || 1; let b = {s: (q.zy - S[i]) * w, w, n: 1}; while (B.length && B[B.length - 1].s / B[B.length - 1].w > b.s / b.w) { const a = B.pop(); b = {s: a.s + b.s, w: a.w + b.w, n: a.n + b.n}; } B.push(b); });
  let i = 0; for (const b of B) { const v = ogr(b.s / b.w, lo, hi); for (let k = 0; k < b.n; k++, i++) L[i].y = v + S[i]; }
}
const probka = (P0, P1, P2, P3, n) => { const r = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const t = i / (n - 1), a = 1 - t, b0 = a * a * a, b1 = 3 * a * a * t, b2 = 3 * a * t * t, b3 = t * t * t; r[2 * i] = b0 * P0[0] + b1 * P1[0] + b2 * P2[0] + b3 * P3[0]; r[2 * i + 1] = b0 * P0[1] + b1 * P1[1] + b2 * P2[1] + b3 * P3[1]; } return r; };
const NG = 16, NT = 34, NZ = 7;
/* promień gałęzi: rozszerzenie przy odejściu, potem zwężanie */
const promG = (r0, rk, n) => Float32Array.from({length: n}, (_, i) => { const t = i / (n - 1); return mix(r0, rk, Math.pow(t, .8)) * (1 + .5 * Math.exp(-Math.pow(t / .13, 2))); });

const napis = (op, n, kl, mw) => { const e = document.createElement('span'); e.className = 's3-t ' + kl; e.textContent = n; e.style.maxWidth = Math.floor(mw || 240) + 'px'; op.pole.append(e); return e; };
/* Na którą stronę każda gałąź: silne zostają po swojej (chyba że brakuje miejsca), symetryczne pary i słabe tak, żeby kolumny były równe, a grupy razem. Sprawdzane są wszystkie układy (do 13 gałęzi). */
function strony(N, avail, str, czesci) {
  const n = N.length, kon = N.filter(p => p.g.kon && !p.g.para), dwa = kon.length === 2; let naj = null; const kara = N.map(p => (p.g.para ? 0 : p.g.sila < .3 ? 26 * p.g.sila : 40 + 170 * p.g.sila));
  if (n > 14) { for (const p of N) p.b = p.g.bok; return; }
  for (let m = 0; m < 1 << n; m++) {
    const h = [0, 0]; let c = 0; const ost = [null, null]; for (let i = 0; i < n; i++) { const p = N[i], b = m >> i & 1; h[b] += 35; if (p.g.gr && !czesci && p.g.gr !== ost[b]) { h[b] += 17; c += 34; } ost[b] = p.g.gr; if ((b ? 1 : -1) !== p.g.bok) c += kara[i]; if (p.g.para && p.g.kon && (b ? 1 : -1) !== (str === 'P' ? -1 : 1)) c += 60; }
    if (dwa && kon[0].k === kon[1].k) { /* nic */ } if (dwa && (m >> N.indexOf(kon[0]) & 1) === (m >> N.indexOf(kon[1]) & 1)) c += 900; const mx = Math.max(h[0], h[1]); c += mx * .6 + Math.abs(h[0] - h[1]) * .3 + Math.max(0, mx - avail) * 9; if (!naj || c < naj.c) naj = {c, m};
  }
  N.forEach((p, i) => { p.b = naj.m >> i & 1 ? 1 : -1; });
}
/* poz: [{g, e (element napisu)}]; zwraca {w, h, kr: kreski, et: napisy, oz: ozdoby} */
function uklad(M, W, poz, op) {
  const os = poz.find(p => p.g.dal) || poz.find(p => p.g.os), N = poz.filter(p => p !== os).sort((a, b) => a.g.f - b.g.f || a.g.nr - b.g.nr), maxR = Math.max(...M.r), sk = ogr(5.4 / RP(maxR), 1, 2.1) * (op.maly ? .88 : 1), R = mm => Math.max(1.15, RP(mm) * sk), Rt = M.r.map(R), rM = Math.max(...Rt), kr = [], oz = [], kie = M.kier, lin = op.lin || {};
  // grupy leżące jedna za drugą wzdłuż pnia (np. trzy części t. szczękowej) rysują się jako pasy
  const GR = [...new Set(N.map(p => p.g.gr).filter(Boolean))]; let czesci = GR.length > 1 && N.every(p => p.g.gr); if (czesci) { let po = -1; for (const p of N) { const i = GR.indexOf(p.g.gr); if (i < po) czesci = false; po = Math.max(po, i); } }
  strony(N, op.maxH - 40 - (os ? 50 : 0), M.str, czesci); const L = N.filter(p => p.b < 0), P = N.filter(p => p.b > 0), dw = L.length && P.length;
  // szerokości kolumn i położenie pnia: najdłuższe słowo musi się zmieścić, reszta miejsca dzielona tak, żeby było jak najmniej łamania
  for (const p of poz) { p.e.style.maxWidth = 'none'; p.e.style.width = 'min-content'; } const mc = poz.map(p => p.e.offsetWidth); for (const p of poz) p.e.style.width = ''; const w1 = poz.map(p => p.e.offsetWidth); poz.forEach((p, i) => { p.mc = mc[i]; p.w1 = w1[i]; });
  let przerwa = ogr(W * .135, op.zwarty ? 32 : 38, 58) + rM * .6; const min1 = Q => Math.max(0, ...Q.map(p => p.mc)), chce = Q => Math.max(0, ...Q.map(p => Math.min(p.w1, Math.max(p.mc, p.w1 * .6)))), sz = {}; let cx, tlok = false;
  if (dw) {
    let a = min1(L), b = min1(P); const zap = W - 2 * przerwa - 4 - a - b; if (zap < 0) przerwa = Math.max((op.zwarty ? 21 : 25) + rM * .5, przerwa + zap / 2); let wolne = W - 2 * przerwa - 4; if (a + b > wolne + 1) { tlok = true; const l = wolne / (a + b); a *= l; b *= l; for (const p of N) if (p.mc > (p.b < 0 ? a : b)) p.e.style.hyphens = 'manual'; }
    const ea = Math.max(0, chce(L) - a), eb = Math.max(0, chce(P) - b), nad = wolne - a - b, d = Math.min(nad, ea + eb), wsp = ea + eb ? d / (ea + eb) : 0; a += ea * wsp; b += eb * wsp; let r = wolne - a - b; const wyr = ogr(b - a, -r, r); a += (r + wyr) / 2; b += (r - wyr) / 2; sz[-1] = a; sz[1] = b; cx = 2 + a + przerwa;
  } else { const b = P.length || !L.length ? 1 : -1, sw = Math.max(24, W * .11) + rM, mx = Math.max(0, ...N.map(p => p.w1)); sz[b] = Math.min(W - sw - przerwa - 4, 240); sz[-b] = 0; const luz = N.length ? Math.max(0, W - sw - przerwa - 6 - Math.min(sz[b], mx)) * .36 : 0; cx = N.length ? (b > 0 ? sw + luz : W - sw - luz) : W / 2; }
  for (const p of N) p.e.style.maxWidth = Math.ceil(sz[p.b]) + 'px'; if (os) os.e.style.maxWidth = Math.floor(W * .92) + 'px'; const nap = (n, kl, mw) => napis(op, n, kl, mw);
  // podpisy grup: nad pierwszym napisem ciągu tej samej grupy; w pasach tylko raz, po stronie z większą liczbą gałęzi
  const ciagi = [], gdzie = {}; if (czesci) for (const g of GR) { const a = L.filter(p => p.g.gr === g).length, b = P.filter(p => p.g.gr === g).length; gdzie[g] = a > b ? -1 : 1; }
  for (const Q of [L, P]) { let ost = null; for (const p of kie > 0 ? Q : [...Q].reverse()) { if (p.g.gr && p.g.gr !== ost && (!czesci || gdzie[p.g.gr] === p.b)) { p.cap = {gr: p.g.gr, b: p.b, e: nap(op.grupa(p.g.gr), 'grupa', Math.max(sz[p.b] - 12, 60))}; ciagi.push(p.cap); } ost = p.g.gr; } }
  // poziomy orientacyjne na końcach pnia
  const wol = (Q, f) => Q.filter(p => Math.abs(p.g.f - f) < .3).length * 40 + Q.length * 4 - (sz[Q === L ? -1 : 1] || 0) * .1, gr0 = f => { if (!lin[f ? 'd' : 'p']) return null; const e = nap(lin[f ? 'd' : 'p'], 'gran', 400); e.style.width = 'min-content'; const slo = e.offsetWidth; e.style.width = ''; const mw = b => (b < 0 ? cx : W - cx) - rM - 20; let b = !dw && N.length ? (P.length ? 1 : -1) : wol(L, f) <= wol(P, f) ? -1 : 1; if (mw(b) < slo && mw(-b) > mw(b)) b = -b; const q = {f, b, b0: b, e, mw}; q.szer = () => { e.style.maxWidth = Math.floor(Math.max(Math.min(slo, mw(q.b) + 8), mw(q.b))) + 'px'; }; q.szer(); return q; }, ga = gr0(0), gz = gr0(1); if (gz && lin.przed) { const i = N.findIndex(p => p.g.id === lin.przed); if (i > 0 && N[i].g.f < .93 && !N[i].g.kon) { gz.f = (N[i - 1].g.f + N[i].g.f) / 2; gz.sr = N[i]; } }
  const wys = poz.map(p => [p.e.offsetWidth, p.e.offsetHeight]), capH = ciagi.map(c => c.e.offsetHeight), gH = [ga, gz].map(g => (g ? g.e.offsetHeight : 0)); poz.forEach((p, i) => { p.w = wys[i][0]; p.h = wys[i][1]; p.a = p.d = p.h / 2; }); ciagi.forEach((c, i) => { c.h = capH[i]; }); for (const p of N) if (p.cap) p.a += p.cap.h + (p.g.id === op.wyb ? 7 : 3);
  const odst = op.zwarty ? 1 : op.maly ? 4 : 6, dolS = M.strP && N.length ? 15 : 0, g0 = 1 + (os && kie < 0 ? os.h + 5 : 0), g1 = 1 + dolS + (os && kie > 0 ? os.h + 5 : 0), maKon = N.some(p => p.g.kon), ram = Math.max(0, ...N.filter(p => p.g.kon).map(p => (kie > 0 ? p.d : p.a))) + 24;
  const fal = Math.max(...M.fala.map(Math.abs)), sr = M.fala.reduce((a, b) => a + b, 0) / M.fala.length, na = f => { const x = ogr(f, 0, 1) * 24, i = Math.min(23, Math.floor(x)); return [i, x - i]; }, Rf = f => { const [i, t] = na(f); return mix(Rt[i], Rt[i + 1], t); }; let H, y0, y1, fs; const Yf = f => mix(y0, y1, f), Xf = f => { const [i, t] = na(f); return cx + (mix(M.fala[i], M.fala[i + 1], t) - sr) * fs; };
  /* wysokość rysunku i położenie początku i końca pnia – z tego, ile zajmują napisy po obu stronach */
  const wymiary = () => {
    const dl = (Q, b) => Q.reduce((a, p) => a + p.a + p.d + odst, 0) + (ga && ga.b === b ? gH[0] + 6 : 0) + (gz && gz.b === b ? gH[1] + 6 : 0), wK = Math.max(dl(L, -1), dl(P, 1)); H = Math.round(Math.max(wK + g0 + g1 + 4, N.length ? 190 : 150, Math.min(op.maxH, Math.max(op.minH || 0, g0 + g1 + 78 + Math.max(L.length, P.length) * 45))));
    const dlT = H - g0 - g1, kn = os ? 30 : maKon ? ogr(dlT * .12, ram, 60) : N.length ? 20 : 10; y0 = kie > 0 ? g0 + 11 : H - g1 - 11; y1 = kie > 0 ? H - g1 - kn : g0 + kn; fs = fal > .001 ? Math.min(Math.abs(y1 - y0), ogr(10 - rM * .4, 3, 8) / fal) : 0;
  };
  const kol = (Q, b) => { const w = Q.map(p => { p.zy = Yf(p.g.f) + kie * (p.g.kon ? 26 : ogr(p.g.zwrot, -.7, 1) * 17 + 4); return p; }), ps = g => ({a: gH[g === ga ? 0 : 1] / 2, d: gH[g === ga ? 0 : 1] / 2, zy: Yf(g.f), wa: g.sr ? 4 : 60, ps: g}); if (ga && ga.b === b) w.unshift(ps(ga)); if (gz && gz.b === b) { const i = w.findIndex(p => p.g && (gz.sr ? p.g.f >= gz.sr.g.f : p.g.kon)); w.splice(i < 0 ? w.length : i, 0, ps(gz)); } if (kie < 0) w.reverse(); rozstaw(w, odst, g0, H - g1); for (const q of w) if (q.ps) q.ps.y = q.y; };
  // po której stronie napis poziomu: tam, gdzie najmniej rozsuwa kolumnę i nie leży na drugim ramieniu rozwidlenia
  if (dw) [ga, gz].forEach((g, i) => { if (!g) return; const ods = {}, para = N.find(p => p.g.para && p.g.kon), bok = b => { g.b = b; g.szer(); gH[i] = g.e.offsetHeight; }; for (const b of [-1, 1]) { bok(b); wymiary(); const Q = b < 0 ? L : P; kol(Q, b); ods[b] = H * .5 + gH[i] * .9 + Math.abs(g.y - Yf(g.f)) + Q.reduce((a, p) => a + Math.abs(p.y - p.zy), 0) * .3 + (g.mw(b) < 60 ? 400 : 0) + (g === gz && para && b !== para.b ? 60 : 0) + (b === g.b0 ? 0 : 4); } bok(ods[-1] <= ods[1] ? -1 : 1); });
  wymiary(); kol(L, -1); kol(P, 1);
  // pień
  const tp = new Float32Array(NT * 2), tr = new Float32Array(NT), sam = !os && !maKon; for (let i = 0; i < NT; i++) { const f = i / (NT - 1); tp[2 * i] = Xf(f); tp[2 * i + 1] = Yf(f); tr[i] = Rf(f) * (sam && f > .8 ? 1 - .5 * Math.pow((f - .8) / .2, 1.5) : 1); }
  kr.push({k: M.id, id: M.id, str: M.str, rola: 'pien', p: tp, r: tr, op: 0, pocz: 1}); const et = [];
  for (const p of N) {
    const g = p.g, b = p.b, A = [Xf(g.f), Yf(g.f)], E = [cx + b * przerwa, p.y], dx = Math.abs(E[0] - A[0]), r0 = Math.min(R(g.r0), Rf(g.f) * (g.kon ? 1 : .9)), rk = Math.max(.9, Math.min(R(g.rk), r0) * (g.kon ? .85 : .7)), zw = ogr(g.zwrot, -.8, 1);
    const kreska = (A, E, b, k, rr0, rrk, rola, str) => { const dx = Math.abs(E[0] - A[0]), dl = Math.abs(E[1] - A[1]), kat = .32 + .5 * Math.max(0, zw), z1 = g.kon ? [A[0] + b * dx * .1, A[1] + kie * Math.max(12, dl * .6)] : [A[0] + b * dx * .3, A[1] + kie * dx * kat * (zw < -.15 ? -.45 : .62)], z2 = [E[0] - b * dx * (g.kon ? .5 : .34 + Math.min(.22, dl / 400)), E[1] - (g.kon ? kie * 4 : 0)]; return {k, id: g.id, str, rola, p: probka(A, z1, z2, E, NG), r: promG(rr0, rrk, NG), op: g.f, sz: g}; }, dru = g.str === 'L' ? 'P' : 'L';
    const F = g.F.length > 11 ? g.F.filter((_, i) => i % 2 === 0) : g.F, sred = F.length >> 1; F.forEach((f, j) => { const Aj = g.kon ? A : [Xf(f), Yf(f)], glowna = j === sred || g.kon; if (g.kon && j !== sred) return; if (glowna) kr.push(kreska(Aj, E, b, g.id, r0, rk, 'gal', g.str)); else kr.push(kreska(Aj, [Aj[0] + b * (Rf(f) + dx * .36), Aj[1] + kie * (6 + ogr(zw, -.6, 1) * 7)], b, g.id + '#' + j, r0 * .92, .6, 'wiel', g.str)); if (g.para) kr.push(g.kon ? kreska(A, [cx - b * przerwa * .92, E[1]], -b, g.id + '#l', r0, rk, 'lustro', dru) : kreska(Aj, [Aj[0] - b * (Rf(f) + dx * .36), Aj[1] + kie * (6 + ogr(zw, -.6, 1) * 7)], -b, g.id + '#l' + j, r0 * .92, .6, 'lustro', dru)); });
    // drobne odgałęzienia: gałąź dzieli się dalej
    const gl = kr.find(q => q.k === g.id), ile = Math.min(4, g.dz), TT = [[], [.56], [.46, .66], [.4, .56, .72], [.36, .49, .62, .75]][ile]; if (dx > 24) TT.forEach((t, j) => { const i = Math.round(t * (NG - 1)), x = gl.p[2 * i], y = gl.p[2 * i + 1], i2 = Math.min(NG - 1, i + 1), tx = gl.p[2 * i2] - gl.p[2 * i - 2], ty = gl.p[2 * i2 + 1] - gl.p[2 * i - 1], l = Math.hypot(tx, ty) || 1, u = [tx / l, ty / l], zn = (j % 2 ? 1 : -1) * b, n = [-u[1] * zn, u[0] * zn], d = 14 - j * 1.6 + r0 * .3, E2 = [x + u[0] * d * .92 + n[0] * d * .62, y + u[1] * d * .92 + n[1] * d * .62], za = b > 0 ? E2[0] - E[0] + 1 : E[0] + 1 - E2[0]; if (za > 0) E2[0] -= b * za; kr.push({k: g.id + '#g' + j, id: g.id, str: g.str, rola: 'galazka', p: probka([x, y], [x + u[0] * d * .3 + n[0] * d * .1, y + u[1] * d * .3 + n[1] * d * .1], [E2[0] - u[0] * d * .45 - n[0] * d * .02, E2[1] - u[1] * d * .45 - n[1] * d * .02], E2, NZ), r: Float32Array.from({length: NZ}, (_, q) => mix(Math.max(.95, Math.min(rk * .7, 2.2)), .55, q / (NZ - 1))), op: g.f, sz: g}); });
    et.push({p, k: g.id, id: g.id, str: g.str, x: E[0] + b * 4, y: p.y, kot: b > 0 ? 'l' : 'p', op: g.f});
  }
  // przedłużenie pnia albo gałąź biegnąca dalej osią
  if (os) { const g = os.g, n = 9, yk = kie > 0 ? H - g1 + 1 : g0 - 1, q = new Float32Array(n * 2), rr = new Float32Array(n), re = Rf(1), rd = g.dal ? Math.min(re, Math.max(2, R(g.r0))) : Math.max(1.3, R(g.r0)); for (let i = 0; i < n; i++) { const t = i / (n - 1); q[2 * i] = mix(Xf(1), cx, gladko(t)); q[2 * i + 1] = mix(y1, yk, t); rr[i] = g.dal ? mix(re, rd, Math.min(1, t * 1.6)) : mix(rd, rd * .7, t); } kr.push({k: g.id, id: g.id, str: g.str, rola: g.dal ? 'dalej' : 'gal', p: q, r: rr, op: 1, sz: g, kon: g.dal}); et.push({p: os, k: g.id, id: g.id, str: g.str, x: ogr(cx, os.w / 2 + 2, W - os.w / 2 - 2), y: kie > 0 ? H - dolS - os.h / 2 - 1 : os.h / 2 + 1, kot: 's', op: 1}); }
  // granice, strony, podpisy grup, pasy, zespolenia między gałęziami
  for (const g of [ga, gz]) if (g) { const y = Yf(g.f), x = Xf(g.f), tw = g.e.offsetWidth, w = Math.max(rM + 2, Math.min(rM + 12, (g.b > 0 ? W - x : x) - tw - 11)); oz.push({t: 'linia', d: `M${x - g.b * w} ${y}H${x + g.b * w}` + (Math.abs(g.y - y) > 3 ? `L${x + g.b * (w + 7)} ${g.y}` : `h${g.b * 7}`)}, {t: 'tekst', e: g.e, x: x + g.b * (w + 11), y: g.y, kot: g.b > 0 ? 'l' : 'p'}); }
  if (dolS) { oz.push({t: 'tekst', e: nap(M.strL, 'str', 200), x: 2, y: H - 7, kot: 'l'}, {t: 'tekst', e: nap(M.strP, 'str', 200), x: W - 2, y: H - 7, kot: 'p'}); }
  for (const p of N) if (p.cap) oz.push({t: 'tekst', e: p.cap.e, gr: p.cap.gr, x: cx + p.b * (przerwa + 11), y: p.y - p.h / 2 - (p.g.id === op.wyb ? 5 : 2) - p.cap.h / 2, kot: p.b > 0 ? 'l' : 'p'});
  if (czesci) { const krw = []; if (gz && gz.sr) { const h = gH[1] / 2 + 1; N.push({g: {f: gz.f - 1e-4, gr: N[N.indexOf(gz.sr) - 1].g.gr}, b: gz.b, y: gz.y, a: h, d: h, ps: 1}); } for (let i = 1; i < GR.length; i++) { const po = N.filter(p => GR.indexOf(p.g.gr) >= i), pr = N.filter(p => GR.indexOf(p.g.gr) < i), yT = Yf((Math.max(...pr.map(p => p.g.f)) + Math.min(...po.map(p => p.g.f))) / 2), bok = b => { const g = p => [p.y - p.a, p.y + p.d], a = pr.filter(p => p.b === b).map(p => (kie > 0 ? g(p)[1] : g(p)[0])), z = po.filter(p => p.b === b).map(p => (kie > 0 ? g(p)[0] : g(p)[1])), u = a.length ? (kie > 0 ? Math.max(...a) : Math.min(...a)) : null, v = z.length ? (kie > 0 ? Math.min(...z) : Math.max(...z)) : null; return u != null && v != null ? (u + v) / 2 : u != null ? (kie > 0 ? Math.max(yT, u + 3) : Math.min(yT, u - 3)) : v != null ? (kie > 0 ? Math.min(yT, v - 3) : Math.max(yT, v + 3)) : yT; }; krw.push([bok(-1), yT, bok(1)]); } oz.push({t: 'pasy', krw, cx, w: W, h: H - dolS, kie, g: przerwa}); if (N[N.length - 1].ps) N.pop(); }
  for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) { const a = N[i], b = N[j]; if (a.b === b.b && op.laczy(a.g.id, b.g.id)) { const x = cx + a.b * (przerwa - 1), wd = Math.min(18, przerwa * .36); oz.push({t: 'luk', d: `M${x} ${a.y}C${x - a.b * wd} ${mix(a.y, b.y, .25)} ${x - a.b * wd} ${mix(a.y, b.y, .75)} ${x} ${b.y}`, a: a.g.id, b: b.g.id}); } }
  return {w: W, h: H, kr, et, oz, cx, tlok};
}
/* Łuk (aorta, dłoń, stopa): pień jako łuk, gałęzie od strony wypukłej. */
function ukladLuku(M, W, poz, op) {
  const ao = M.luk === 'luk-aorty', dal = poz.find(p => p.g.dal), N = poz.filter(p => !p.g.dal).sort((a, b) => a.g.f - b.g.f), dr = op.drugie, maxR = Math.max(...M.r), sk = ogr(6 / RP(maxR), 1, 2.1) * (op.maly ? .88 : 1), R = mm => Math.max(1.2, RP(mm) * sk), kr = [], oz = [], et = [], lin = op.lin || {}, wsz = poz.concat(dr || []);
  for (const p of wsz) { p.e.style.maxWidth = 'none'; p.e.style.width = 'min-content'; } const mc = wsz.map(p => p.e.offsetWidth); for (const p of wsz) p.e.style.width = ''; wsz.forEach((p, i) => { p.mc = mc[i]; });
  // aorta: trzy kolumny napisów nad łukiem, szerokość według najdłuższego słowa (gdy ciasno – z podziałem słów)
  if (ao && N.reduce((a, p) => a + p.mc, 0) > W - 6) { const cel = (W - 6) / N.length, mal = N.filter(p => p.mc <= cel), wol = (W - 6 - mal.reduce((a, p) => a + p.mc, 0)) / Math.max(1, N.length - mal.length); for (const p of N) if (p.mc > cel) { p.mc = Math.min(p.mc, wol); p.e.style.hyphens = 'manual'; } }
  const sum = N.reduce((a, p) => a + p.mc, 0), luz = Math.max(0, W - 4 - sum) / Math.max(1, N.length), srod = []; { let x = 2; for (const p of N) { const w = p.mc + luz; srod.push(x + w / 2); if (ao) p.e.style.maxWidth = Math.floor(Math.min(w - 4, 150)) + 'px'; x += w; } } if (!ao) for (const p of N) p.e.style.maxWidth = Math.floor(W * .9) + 'px';
  if (dal) dal.e.style.maxWidth = Math.floor(Math.max(dal.mc, W * .4)) + 'px'; if (dr) dr.e.style.maxWidth = Math.floor(W * .5) + 'px'; const wh = wsz.map(p => [p.e.offsetWidth, p.e.offsetHeight]); wsz.forEach((p, i) => { p.w = wh[i][0]; p.h = wh[i][1]; });
  const hE = Math.max(0, ...N.map(p => p.h)), H = Math.round(ao ? ogr(op.maxH, 250, 330) : ogr(op.maxH, 200, 270)), a = Math.min(W * .27, 104), xz = ao || !M.ch || M.ch[0] >= 0 ? 1 : -1, yd = ao ? H - 58 : 46, yg = ao ? hE + 14 + ogr((H - hE) * .26, 52, 84) : 46 + Math.min(86, H * .34), pt = u => { const k = Math.PI * u, s = Math.pow(Math.max(0, Math.sin(k)), .8); return [W / 2 - xz * a * Math.cos(k), ao ? yd - (yd - yg) * s : yd + (yg - yd) * s]; };
  const n = 46, tp = new Float32Array(n * 2), tr = new Float32Array(n), Rf = f => { const x = ogr(f, 0, 1) * 24, i = Math.min(23, Math.floor(x)); return R(mix(M.r[i], M.r[i + 1], x - i)); }; for (let i = 0; i < n; i++) { const q = pt(i / (n - 1)); tp[2 * i] = q[0]; tp[2 * i + 1] = q[1]; tr[i] = Rf(i / (n - 1)); } kr.push({k: M.id, id: M.id, str: M.str, rola: 'pien', p: tp, r: tr, op: 0, pocz: 1, kon: !dal && !dr});
  if (ao) N.forEach((p, i) => { const fu = N.length === 3 ? [.33, .5, .665][i] : .2 + .6 * (i + .5) / N.length, A = pt(fu), E = [srod[i], hE + 14], r0 = Math.min(R(p.g.r0), Rf(fu) * .72), rk = Math.max(1, Math.min(R(p.g.rk), r0) * .94); kr.push({k: p.g.id, id: p.g.id, str: p.g.str, rola: 'gal', p: probka(A, [mix(A[0], E[0], .12), A[1] - 30], [E[0], E[1] + 30], E, NG), r: promG(r0, rk, NG), op: fu, sz: p.g, kon: 1}); et.push({p, k: p.g.id, id: p.g.id, str: p.g.str, x: E[0], y: hE + 3 - p.h / 2, kot: 's', op: fu}); });
  else N.forEach((p, i) => { const dol = i === 0 ? 1 : -1, xg = !dr || p.w < 2 * a - 2 * Rf(.1) - 8 ? W / 2 : xz > 0 ? p.w / 2 + 2 : W - p.w / 2 - 2, k = Math.max(p.g.F.length, 1), yE = H - p.h - 14; let sred = 0; for (let j = 0; j < k; j++) { const f = k > 1 ? (dol > 0 ? .18 + .64 * j / (k - 1) : .37 + .26 * j / (k - 1)) : .5, A = pt(f), E = [dol > 0 ? W / 2 + (A[0] - W / 2) * 1.3 : W / 2 + (A[0] - W / 2) * .86 + (xg - W / 2) * .5, dol > 0 ? yE - 8 * Math.abs(2 * f - 1) : Math.max(A[1] - 34, (dr ? 17 + dr.h : 2) + p.h + 3)], r0 = Math.min(R(p.g.r0), Rf(f) * .8); kr.push({k: p.g.id + (j === (k >> 1) ? '' : '#' + j), id: p.g.id, str: p.g.str, rola: 'gal', p: probka(A, [A[0], A[1] + dol * 26], [E[0], E[1] - dol * 26], E, NG), r: promG(r0, Math.max(.9, R(p.g.rk) * .7), NG), op: f, sz: p.g}); sred = Math.min(sred || 1e9, E[1]); } et.push({p, k: p.g.id, id: p.g.id, str: p.g.str, x: dol > 0 ? W / 2 : xg, y: dol > 0 ? H - p.h / 2 - 3 : sred - p.h / 2 - 1, kot: 's', op: .6}); });
  const K = pt(1), P0 = pt(0), re = Rf(1); if (dal) { const q = new Float32Array(16), rr = new Float32Array(8); for (let i = 0; i < 8; i++) { q[2 * i] = K[0]; q[2 * i + 1] = K[1] + 34 * i / 7; rr[i] = re; } kr.push({k: dal.g.id, id: dal.g.id, str: dal.g.str, rola: 'dalej', p: q, r: rr, op: 1, sz: dal.g, kon: 1}); et.push({p: dal, k: dal.g.id, id: dal.g.id, str: dal.g.str, x: K[0] - re - 6, y: K[1] + 24, kot: 'p', op: 1}); }
  if (dr) { kr.push({k: dr.id, id: dr.id, str: M.str, rola: 'gal', p: probka(K, [K[0], K[1] - 10], [K[0] + xz * 3, 24], [K[0] + xz * 8, 12], NG), r: promG(re * .85, re * .75, NG), op: 1, sz: {}, kon: 1}); et.push({p: dr, k: dr.id, id: dr.id, str: M.str, x: ogr(K[0] - xz * (re + 8), 4, W - 4), y: 12 + dr.h / 2, kot: xz > 0 ? 'p' : 'l', op: 1}); }
  const gran = (f, Q, y, x, b, mw) => { const t = lin[f ? 'd' : 'p']; if (!t || !ao) return; const e = napis(op, t, 'gran', mw); oz.push({t: 'linia', d: `M${Q[0] - Rf(f) - 9} ${Q[1]}H${Q[0] + Rf(f) + 9}`}, {t: 'tekst', e, x, y: f ? y : Q[1] - 1 - e.offsetHeight / 2, kot: b}); }; gran(0, P0, 0, P0[0] + Rf(0) + 13, 'l', 2 * a - Rf(0) - re - 26); gran(1, K, K[1] - 16, W - 2, 'p', W - K[0] - re - 8);
  return {w: W, h: H, kr, et, oz, cx: W / 2};
}
/* Koło tętnicze mózgu – widok od podstawy, przód u góry. */
function ukladKola(M, W, poz, op) {
  const kr = [], et = [], oz = [], H = Math.round(ogr(op.maxH, 250, 330)), cx = W / 2, a = ogr((W / 2 - 97) / 1.5, 40, 54), y = f => 20 + (H - 34) * f, kres = (k, i, q, r0, r1, rola) => kr.push({k, id: i, str: k.endsWith('#l') ? 'P' : 'L', rola: rola || 'gal', p: probka(...q, NG), r: Float32Array.from({length: NG}, (_, j) => mix(r0, r1, j / (NG - 1))), op: .3, sz: {kon: 1}});
  for (const z of [-1, 1]) { const s = z > 0 ? '' : '#l', I = [cx + z * a, y(.46)], Pm = [cx + z * a * .3, y(.2)], T = [cx + z * a * .78, y(.73)];
    kres('t-laczaca-tylna' + s, 't-laczaca-tylna', [I, [I[0] + z * 1, y(.55)], [T[0] + z * 5, y(.63)], T], 2.1, 2.1); kres('t-tylna-mozgu' + s, 't-tylna-mozgu', [[cx, y(.82)], [cx + z * a * .4, y(.74)], T, [cx + z * a * 1.9, y(.86)]], 4, 2.4);
    kres('t-szyjna-wewnetrzna' + s, 't-szyjna-wewnetrzna', [[cx + z * a * 1.5, y(.66)], [cx + z * a * 1.5, y(.55)], [I[0] + z * 14, I[1] + 8], I], 5.4, 4.8); kres('t-przednia-mozgu' + s, 't-przednia-mozgu', [I, [I[0] - z * 6, y(.32)], [Pm[0] + z * 6, y(.27)], [cx + z * a * .26, y(.02)]], 3.6, 2.4); kres('t-srodkowa-mozgu' + s, 't-srodkowa-mozgu', [I, [I[0] + z * 16, I[1] - 10], [I[0] + z * 34, I[1] - 6], [I[0] + z * (W / 2 - a - 26), I[1] - 26]], 4.2, 2.2); }
  kres('t-laczaca-przednia', 't-laczaca-przednia', [[cx - a * .3, y(.2)], [cx - 4, y(.195)], [cx + 4, y(.195)], [cx + a * .3, y(.2)]], 2.1, 2.1); kres('t-podstawna', 't-podstawna', [[cx, y(1.03)], [cx, y(.96)], [cx, y(.89)], [cx, y(.82)]], 5.4, 5); for (const q of kr) if (/^t-(podstawna|szyjna)/.test(q.k)) q.pocz = 1;
  const M1 = {'t-przednia-mozgu': [cx + a * .42 + 8, .07, 'l', W / 2 - a * .5], 't-laczaca-przednia': [cx - a * .42 - 8, .2, 'p', W / 2 - a * .5], 't-srodkowa-mozgu': [W - 2, .27, 'p', W / 2 - a - 10], 't-szyjna-wewnetrzna': cx - a * 1.5 - 8 > 88 ? [cx - a * 1.5 - 7, .58, 'p', cx - a * 1.5 - 8] : [cx - a * 1.5, .66, 's', W / 2 - 20], 't-laczaca-tylna': [cx, .58, 's', a * 1.75], 't-tylna-mozgu': [W - 2, .98, 'p', W / 2 - 14], 't-podstawna': [cx - 12, .95, 'p', W / 2 - 20]};
  for (const p of poz) { const q = M1[p.g.id]; if (!q) continue; p.e.style.maxWidth = Math.floor(q[3]) + 'px'; const h = p.e.offsetHeight; et.push({p, k: p.g.id, id: p.g.id, str: M.str === 'P' ? 'P' : 'L', x: q[2] === 's' ? Math.max(p.e.offsetWidth / 2 + 1, q[0]) : q[0], y: y(q[1]) + (q[2] === 's' && p.g.id === 't-szyjna-wewnetrzna' ? h / 2 + 5 : 0), kot: q[2], op: .5}); }
  oz.push({t: 'tekst', e: napis(op, 'przód', 'str'), x: cx, y: 7, kot: 's'}); return {w: W, h: H, kr, et, oz, cx};
}
/* Serce jako początek drogi krwi: komora lewa i wychodząca z niej aorta. */
const SERCE = ['M58 66C36 70 26 92 34 118C44 150 86 178 132 186C146 188 152 174 148 152C144 122 126 90 104 74C90 64 74 62 58 66Z', 'M58 66C44 60 30 66 25 82C20 100 26 116 34 118C30 98 40 76 58 66Z', 'M100 72C118 74 136 92 143 116C132 110 112 100 100 72Z', 'M82 74C92 100 116 142 146 176'];
function ukladSerca(M, W, poz, op) {
  const H = Math.round(Math.min(op.maxH, 290)), k = ogr((H - 40) / 230, .8, 1.15), x0 = W / 2 - 82 * k, y0 = H - 196 * k, T = (x, y) => [x0 + x * k, y0 + y * k], p = poz[0], A = T(84, 84), C = T(66, 18), E = [C[0] + 4, Math.max(26, C[1] - 38)]; if (p) { p.e.style.maxWidth = Math.floor(W * .5) + 'px'; p.w = p.e.offsetWidth; p.h = p.e.offsetHeight; }
  const kr = p ? [{k: p.g.id, id: p.g.id, str: 'S', rola: 'gal', p: probka(A, T(76, 52), [C[0], C[1] + 6], E, 20), r: Float32Array.from({length: 20}, (_, i) => mix(12.5, 11, i / 19)), op: .3, sz: p.g, kon: 1}] : [];
  return {w: W, h: H, kr, et: p ? [{p, k: p.g.id, id: p.g.id, str: 'S', x: E[0] + 20, y: E[1] + 14, kot: 'l', op: .4}] : [], oz: SERCE.map((d, i) => ({t: 'serce', d, i, tr: `translate(${x0} ${y0}) scale(${k})`})), cx: W / 2};
}

// ================================================================ rysowanie kresek jako rurek
const SW = [-.62, -.78];                                                  // skąd pada światło (z lewej, z góry)
/* wielokąt wzdłuż osi: połowa szerokości = r·k, odsunięcie ku światłu = r·od; g = jaka część długości już wyrosła */
const CZ = [[.5, .87], [.87, .5], [1, 0], [.87, -.5], [.5, -.87]], f1 = v => (Math.round(v * 10) / 10).toString();
function wst(q, k, od, g, a0) {
  const n = q.n, P = q.P, R = q.R, m = g >= 1 ? n - 1 : Math.max(.001, g * (n - 1)), c = Math.min(n - 1, Math.ceil(m)); let L = '', D = '', kap = '';
  for (let i = a0 ? 1 : 0; i <= c; i++) {
    const kon = i === c && m < i, t = kon ? m - (i - 1) : 0, x = kon ? P[2 * i - 2] + (P[2 * i] - P[2 * i - 2]) * t : P[2 * i], y = kon ? P[2 * i - 1] + (P[2 * i + 1] - P[2 * i - 1]) * t : P[2 * i + 1]; const i0 = Math.max(0, i - 1), i1 = Math.min(n - 1, kon ? i : i + 1); let tx = P[2 * i1] - P[2 * i0], ty = P[2 * i1 + 1] - P[2 * i0 + 1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    let r = kon ? R[i - 1] + (R[i] - R[i - 1]) * t : R[i]; if (g < 1) { const d = (m - i) / Math.max(1, (n - 1) * .16); if (d < 1) r *= Math.max(.25, Math.sqrt(Math.max(0, d))); } const s = -ty * SW[0] + tx * SW[1], ox = x - ty * s * r * od, oy = y + tx * s * r * od, h = r * k;
    L += (L ? 'L' : 'M') + f1(ox - ty * h) + ' ' + f1(oy + tx * h); D = 'L' + f1(ox + ty * h) + ' ' + f1(oy - tx * h) + D; if (i === c && !(q.kon && g >= 1)) for (const [u, v] of CZ) kap += 'L' + f1(ox + tx * h * u - ty * h * v) + ' ' + f1(oy + ty * h * u + tx * h * v);
  }
  return L + kap + D + 'Z';
}
function osD(q, g) { const n = q.n, m = Math.max(1, Math.round((n - 1) * Math.min(1, g))); let s = 'M' + q.P[0].toFixed(1) + ' ' + q.P[1].toFixed(1); for (let i = 1; i <= m; i++) s += 'L' + q.P[2 * i].toFixed(1) + ' ' + q.P[2 * i + 1].toFixed(1); return s; }
const przeprob = (P, R, n) => { const m = R.length; if (m === n) return [Float32Array.from(P), Float32Array.from(R)]; const a = new Float32Array(n * 2), b = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i / (n - 1) * (m - 1), j = Math.min(m - 2, Math.floor(x)), t = x - j; a[2 * i] = mix(P[2 * j], P[2 * j + 2], t); a[2 * i + 1] = mix(P[2 * j + 1], P[2 * j + 3], t); b[i] = mix(R[j], R[j + 1], t); } return [a, b]; };
const KLASY = ['cicha', 'zwykla', 'wyb'], WARST = [['ob', 1, 0], ['sc0', 1, 0], ['sc1', .74, .16], ['sw', .2, .46]];

// ================================================================ jeden schemat w swoim polu
function Schemat3(host, o) {
  const box = document.createElement('div'); box.className = 's3'; const svg = sv('svg', 's3-r'); svg.setAttribute('aria-hidden', 'true'); const nap = document.createElement('div'); nap.className = 's3-n'; box.append(svg, nap); host.append(box);
  const gS = sv('g', 's3-serce'), gO = sv('g', 's3-ozd'), wCien = sv('path', 's3-cien'), wBl = sv('path', 's3-blask'), W = {}, gL = sv('g', 's3-luki'), wNurt = sv('path', 's3-nurt'), wPuls = sv('path', 's3-puls'), gC = sv('g', 's3-ciecia'), gT = sv('g', 's3-traf'), wNaj = sv('path', 's3-naj'); svg.append(gS, gO, wCien, wBl, wNaj);
  for (const [w] of WARST) for (const k of KLASY) svg.append(W[w + k] = sv('path', w + ' ' + k)); svg.append(wNurt, wPuls, gC, gL, gT);
  let K = [], E = [], U = null, M = null, rama = 0, t0 = 0, wybr = null, naj = null, opis = {}, cz = 0;
  const gasPuls = () => { clearTimeout(cz); wPuls.classList.remove('gra'); wPuls.setAttribute('d', ''); };
  const S = {el: box, get model() { return M; }, get id() { return M && M.id; }, get wys() { return U ? U.h : 0; }, get szer() { return U ? U.w : 0; }, get kreski() { return K; }, get napisy() { return E; }, gotowe: Promise.resolve()};
  /* bieżące położenie kresek w oknie – z niego startuje przebudowa (także z sąsiedniego schematu) */
  S.migawka = () => { const b = svg.getBoundingClientRect(), m = new Map(), e = new Map(); if (!K.length || !b.width) return {id: null, m, e}; for (const q of K) if (q.gr > .5 && !q.znika) m.set(q.k, {P: q.P.map((v, i) => v + (i % 2 ? b.top : b.left)), R: q.R.slice(), n: q.n}); for (const q of E) if (q.al > .4 && !q.znika) e.set(q.k, {x: q.x + b.left, y: q.y + b.top, kot: q.kot, w: q.w}); return {id: M.id, m, e}; };
  S.pokaz = (m, op) => {
    op = op || {}; const zr = op.zrodla || [S.migawka()], szer = Math.floor(host.clientWidth); if (szer < 60) return false; const stare = K.slice(); opis = m; gasPuls(); M = m.serce ? {id: m.id, str: 'S', G: [], serce: 1} : m.kolo ? {id: m.id, str: m.str || 'L', G: m.dzieci.map(id => ({id, str: 'L', f: .5, F: [.5], bok: 1, dz: 0})), kolo: 1} : model(m, o); if (m.serce) M.G = m.dzieci.map(id => ({id, str: 'S', f: 1, F: [1], dz: 0}));
    const nowe = document.createElement('div'); nowe.className = 's3-n'; const ozd = document.createElement('div'); ozd.className = 's3-o'; box.append(ozd, nowe); const poz = M.G.map(g => { const e = o.etykieta(g, m); nowe.append(e); return {g, e}; }); let drugie = null; if (M.luk === 'luk' && m.drugie) { drugie = {id: m.drugie, e: o.etykieta({id: m.drugie, str: M.str, dz: 0, drugie: 1}, m)}; nowe.append(drugie.e); }
    const zmierz = zw => { box.classList.toggle('zwarty', zw); ozd.textContent = ''; for (const p of poz) p.e.style.cssText = ''; if (drugie) drugie.e.style.cssText = ''; for (const p of poz) p.cap = null; const opU = {maxH: Math.max(170, op.maxH || 400), minH: op.minH || 0, maly: op.maly, lin: m.lin, grupa: o.grupa, laczy: o.laczy, drugie, pole: ozd, zwarty: zw, wyb: m.wyb}; return (M.serce ? ukladSerca : M.kolo ? ukladKola : M.luk ? ukladLuku : uklad)(M, szer, poz, opU); };
    U = zmierz(szer < 270); if ((U.tlok || U.h > Math.max(170, op.maxH || 400) + 3) && !box.classList.contains('zwarty')) U = zmierz(true);
    box.style.height = U.h + 'px'; svg.setAttribute('width', U.w); svg.setAttribute('height', U.h); svg.setAttribute('viewBox', `0 0 ${U.w} ${U.h}`); const b = svg.getBoundingClientRect(), stoj = op.bezRuchu || bezRuchu(), zrM = new Map(), zrE = new Map(); for (const z of zr) if (z) { for (const [k, v] of z.m) if (!zrM.has(k)) zrM.set(k, v); for (const [k, v] of z.e) if (!zrE.has(k)) zrE.set(k, v); }
    wybr = m.wyb || null; const ruchome = [];
    K = U.kr.map(q => { const n = q.r.length, s = zrM.get(q.k), r = {...q, n, Pz: q.p, Rz: q.r, P: new Float32Array(n * 2), R: new Float32Array(n)}; if (s && q.rola !== 'galazka') { [r.P0, r.R0] = przeprob(s.P, s.R, n); for (let i = 0; i < n; i++) { r.P0[2 * i] -= b.left; r.P0[2 * i + 1] -= b.top; } r.st = 0; r.dl = 640; r.g0 = 1; ruchome.push(q.k); } else { r.g0 = 0; const op1 = q.rola === 'pien' ? 0 : 150 + 300 * q.op; r.st = op1 + (q.rola === 'galazka' ? 260 : 0); r.dl = q.rola === 'pien' ? 520 : q.rola === 'galazka' ? 260 : 430; } r.kl = q.id === wybr ? 'wyb' : (wybr && q.rola !== 'pien') || (q.rola === 'lustro' && !q.sz.kon) ? 'cicha' : 'zwykla'; r.gr = stoj ? 1 : r.g0; return r; });
    // co znika: skraca się i gaśnie w miejscu
    if (!stoj && !op.zabierz) { const ma = new Set(K.map(q => q.k)); for (const q of stare) if (!ma.has(q.k) && q.rola !== 'galazka' && !q.znika) K.push({...q, P0: null, Pz: q.P.slice(), Rz: q.R.slice(), g0: q.gr, znika: 1, st: 0, dl: 240}); }
    E = U.et.map(q => { const s = zrE.get(q.k), r = {...q, e: q.p.e, w: q.p.e.offsetWidth, h: q.p.e.offsetHeight, x1: q.x, y1: q.y}; r.e.classList.add('k-' + q.kot); if (s) { let sx = s.x - b.left; if (s.kot !== q.kot) sx += (s.kot === 'p' ? -s.w : s.kot === 's' ? -s.w / 2 : 0) + (q.kot === 'p' ? r.w : q.kot === 's' ? r.w / 2 : 0); r.x0 = sx; r.y0 = s.y - b.top; r.st = 0; r.dl = 640; r.a0 = 1; } else { r.x0 = q.x; r.y0 = q.y; r.a0 = 0; r.st = 330 + 300 * q.op; r.dl = 260; } return r; });
    for (const n of [...box.querySelectorAll('.s3-n,.s3-o')]) if (n !== nowe && n !== ozd) n.remove(); S._oz = ozd;
    ozdoby(); traf(); box.classList.toggle('rosnie', !stoj); cancelAnimationFrame(rama); if (stoj) { klatka(1e6); koniec(); S.gotowe = Promise.resolve(); } else S.gotowe = new Promise(r => { S._ok = r; t0 = performance.now(); klatka(0); const f = t => { const dt = t - t0; if (klatka(dt)) rama = requestAnimationFrame(f); else { koniec(); r(); } }; rama = requestAnimationFrame(f); }); return true;
  };
  function koniec() { K = K.filter(q => !q.znika); box.classList.remove('rosnie'); box.classList.add('gotowy'); maluj(); if (wybr && !bezRuchu()) puls(); }
  function klatka(dt) {
    let trwa = false; for (const q of K) { const u = ogr((dt - q.st) / q.dl, 0, 1); if (u < 1) trwa = true; if (q.znika) { q.gr = q.g0 * (1 - gladko(u)); q.P.set(q.Pz); q.R.set(q.Rz); continue; } if (q.P0) { const e = wewy(u); for (let i = 0; i < q.n; i++) { q.P[2 * i] = mix(q.P0[2 * i], q.Pz[2 * i], e); q.P[2 * i + 1] = mix(q.P0[2 * i + 1], q.Pz[2 * i + 1], e); q.R[i] = mix(q.R0[i], q.Rz[i], e); } q.gr = 1; } else { q.P.set(q.Pz); q.R.set(q.Rz); q.gr = wy(u); } }
    for (const q of E) { const u = ogr((dt - q.st) / q.dl, 0, 1), e = wewy(u); if (u < 1) trwa = true; q.x = mix(q.x0, q.x1, e); q.y = mix(q.y0, q.y1, e); q.al = mix(q.a0, 1, u); q.e.style.opacity = q.al === 1 ? '' : q.al.toFixed(3); { const X = q.x - (q.kot === 'l' ? 0 : q.kot === 'p' ? q.w : q.w / 2), Y = q.y - q.h / 2, f = u < 1 ? v => v.toFixed(1) : Math.round; q.e.style.transform = `translate(${f(X)}px,${f(Y)}px)`; } }
    gO.style.opacity = gL.style.opacity = gS.style.opacity = String(ogr((dt - 380) / 320, 0, 1)); if (S._oz) S._oz.style.opacity = gO.style.opacity; maluj(); return trwa;
  }
  function maluj() {
    const T = {}; let cien = '', bl = '', nu = ''; for (const [w] of WARST) for (const k of KLASY) T[w + k] = ''; const cie = [];
    for (const q of K) { if (q.gr <= .002) continue; const d = wst(q, 1, 0, q.gr); cien += d; for (const [w, k, od] of WARST) { if (w === 'ob') { T.ob + ''; T['ob' + q.kl] += d; } else if (w === 'sc0') T['sc0' + q.kl] += d; else if (w === 'sw' && q.rola === 'galazka') continue; else T[w + q.kl] += wst(q, k, od, q.gr, w === 'sw' && q.rola !== 'pien'); } if (q.kl === 'wyb' && q.rola !== 'lustro' && q.rola !== 'galazka') bl += d; if (q.pocz && q.gr > .05) cie.push([q, 0]); if (q.kon && q.gr > .95) cie.push([q, 1]); }
    for (const k in T) W[k].setAttribute('d', T[k]); wCien.setAttribute('d', cien); wBl.setAttribute('d', bl); const g = wybr && K.find(q => q.k === wybr && !q.znika), pi = K.find(q => q.rola === 'pien'); if (g && pi && g.rola !== 'pien') { const f = g.rola === 'dalej' ? 1 : g.op; nu = osD(pi, f) + ' ' + osD(g, g.gr).replace('M', 'L'); } wNurt.setAttribute('d', nu);
    // przecięte końce: widać światło naczynia
    while (gC.childNodes.length < cie.length * 2) { gC.append(sv('ellipse', 'scia'), sv('ellipse', 'swia')); } while (gC.childNodes.length > cie.length * 2) gC.lastChild.remove();
    cie.forEach(([q, kon], i) => { const j = kon ? q.n - 1 : 0, j2 = kon ? q.n - 2 : 1, x = q.P[2 * j], y = q.P[2 * j + 1], a = Math.atan2(q.P[2 * j2 + 1] - y, q.P[2 * j2] - x) * 180 / Math.PI + 90, r = q.R[j]; [[1, .44], [.6, .24]].forEach(([k, m], h) => { const e = gC.childNodes[2 * i + h]; if (!h) e.setAttribute('class', 'scia ' + q.kl); e.setAttribute('cx', x.toFixed(1)); e.setAttribute('cy', y.toFixed(1)); e.setAttribute('rx', (r * k).toFixed(1)); e.setAttribute('ry', (r * m).toFixed(1)); e.setAttribute('transform', `rotate(${a.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})`); }); });
    if (naj) rysNaj();
  }
  function rysNaj() { let d = ''; if (naj) for (const q of K) if (q.id === naj && q.gr > .5) d += wst(q, 1, 0, q.gr); wNaj.setAttribute('d', d); }
  function ozdoby() {
    gO.textContent = gL.textContent = gS.textContent = ''; const F = v => v.toFixed(1), dod = (g, k, d) => { const e = sv('path', k); e.setAttribute('d', d); g.append(e); return e; };
    for (const q of U.oz) {
      if (q.t === 'linia') dod(gO, 'gran', q.d); else if (q.t === 'luk') dod(gL, 'zes', q.d); else if (q.t === 'serce') dod(gS, 'se' + q.i, q.d).setAttribute('transform', q.tr);
      else if (q.t === 'pasy') { const {cx, w} = q, a = -10, z = w + 10, kr = ([l, t, p]) => [[a, l], [cx - q.g, l], [cx, t], [cx + q.g, p], [z, p]], sc = (K, od) => (od ? K.slice().reverse() : K).map((p, i, T) => { if (!i) return F(p[0]) + ' ' + F(p[1]); const o = T[i - 1], m = (o[0] + p[0]) / 2; return `C${F(m)} ${F(o[1])} ${F(m)} ${F(p[1])} ${F(p[0])} ${F(p[1])}`; }).join(''); const kras = q.kie > 0 ? [[-6, -6, -6], ...q.krw, [q.h + 4, q.h + 4, q.h + 4]] : [[q.h + 4, q.h + 4, q.h + 4], ...q.krw, [-6, -6, -6]]; for (let i = 0; i < kras.length - 1; i++) if (i % 2 === 0) dod(gO, 'pas', 'M' + sc(kr(kras[i])) + 'L' + sc(kr(kras[i + 1]), 1) + 'Z'); for (const k of q.krw) dod(gO, 'pas-l', 'M' + sc(kr(k))); }
      else { const w = q.e.offsetWidth, h = q.e.offsetHeight; q.e.style.textAlign = q.kot === 'p' ? 'right' : q.kot === 's' ? 'center' : 'left'; q.e.style.transform = `translate(${Math.round(q.x - (q.kot === 'l' ? 0 : q.kot === 'p' ? w : w / 2))}px,${Math.round(q.y - h / 2)}px)`; }
    }
  }
  /* niewidoczne, szerokie pola dotyku wzdłuż gałęzi */
  function traf() { gT.textContent = ''; const kol = K.filter(q => !q.znika && q.rola !== 'galazka').sort((a, b) => (a.rola === 'pien' ? 0 : 1) - (b.rola === 'pien' ? 0 : 1)); for (const q of kol) { const p = sv('path'); p.setAttribute('d', osD({P: q.Pz, n: q.n}, 1)); p.setAttribute('stroke-width', Math.max(20, 2 * Math.max(...q.Rz) + 10).toFixed(0)); p.dataset.id = q.id; p.dataset.str = q.str; gT.append(p); } }
  function puls() { const d = wNurt.getAttribute('d'); if (!d) return; wPuls.setAttribute('d', d); wPuls.setAttribute('pathLength', '100'); wPuls.classList.remove('gra'); void wPuls.getBoundingClientRect(); wPuls.classList.add('gra'); clearTimeout(cz); cz = setTimeout(gasPuls, 2700); }
  /* po której stronie rysunku leży każda gałąź: 1 = prawa, −1 = lewa (to samo dla „Rozłóż na schemat” w 3D) */
  S.strony = () => Object.fromEntries(E.filter(q => q.p && q.p.b).map(q => [q.id, q.p.b]));
  S.podswietl = id => { if (naj === id) return; naj = id; rysNaj(); for (const q of E) q.e.classList.toggle('hv', q.id === id); };
  S.czysc = () => { cancelAnimationFrame(rama); gasPuls(); K = []; E = []; U = M = null; for (const k in W) W[k].setAttribute('d', ''); for (const p of [wCien, wBl, wNurt, wNaj]) p.setAttribute('d', ''); gC.textContent = gT.textContent = gO.textContent = gL.textContent = gS.textContent = ''; for (const n of box.querySelectorAll('.s3-n,.s3-o')) n.textContent = ''; box.style.height = '0'; };
  S._klatka = ms => { cancelAnimationFrame(rama); klatka(ms); };      // testy: zatrzymany kadr przebudowy
  S.stoj = () => { if (box.classList.contains('rosnie')) { cancelAnimationFrame(rama); klatka(1e6); koniec(); if (S._ok) S._ok(); } };
  gT.addEventListener('click', e => { const p = e.target.closest('[data-id]'); if (p) o.klik(p.dataset.id, p.dataset.str); });
  box.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const p = e.target.closest('[data-id]'); o.najazd(p ? p.dataset.id : null, p ? p.dataset.str : null); }); box.addEventListener('pointerleave', () => o.najazd(null));
  return S;
}
Schemat3.geo = geo; Schemat3.model = model; Schemat3.baza = baza; window.Schemat3 = Schemat3;
})();
