// PO WYBORZE: co naprawdę zasłania wybraną strukturę. Reszta modelu zostaje sobą – tylko przygasa (bryly.js, stany()); przejrzyste stają się wyłącznie te bryły, które leżą
// między okiem a tym, co wybrane, i to tylko tyle z nich, żeby było ją widać. Liczy się na procesorze, raz na ustawienie kamery: próbka punktów wybranej struktury i trójkąty brył przed nią.
import { ogr } from './kamera.js';
import { os } from './rury.js';

const PROBEK = 110, OCZEK = 24, RAD = Math.PI / 180;
const MA_ODSLONIC = .72, OD_ILU = .09, ZOSTAJE = .04, MA_ZOSTAC = .62;                          // jaka część próbek ma być odsłonięta; od jakiej części zasłoniętych próbek bryła się liczy i kiedy – raz przejrzysta – wraca (żeby przy obracaniu nie migała); dopóki widać mniej niż MA_ZOSTAC, liczą się i te, które zasłaniają po trochu (rdzeń za dwudziestoma kręgami)
let RX = new Float32Array(0), RY = RX, RZ = RX;

export const Zaslony = {
  /** ustawienie kamery, do którego się szykujemy: koniec lotu albo to, co jest */
  poza() { const K = this.K, b = K.lot && K.lot.b; return b ? { az: b.az, el: b.el, ro: b.ro, cel: b.cel, skala: 1 / b.w } : { az: K.az, el: K.elw, ro: K.ro, cel: K.cel, skala: K.skala }; },
  /** po wyborze i po każdym zatrzymaniu kamery z innej strony: od nowa, co zasłania. Prawda, gdy coś się zmieniło */
  krokZaslon() {
    const y = this.wyb, K = this.K; if (!y) { if (this.zaslon) { this.zaslon = null; this.zasK = null; } return false; } if (!K.lot && (K.wRuchu() || K.pal.size)) return false;
    const p = this.poza(), q = this.zasK, k = [y.klucz, y.str, this.okol, this.wid, this.gleb, this.gotowe.size, this.rozsuniecie.toFixed(1)].join('|');
    if (q && q.k === k && Math.abs(q.p.az - p.az) + Math.abs(q.p.el - p.el) + Math.abs(q.p.ro - p.ro) < 5 && Math.abs(Math.log(q.p.skala / p.skala)) < .2 && Math.hypot(...p.cel.map((v, i) => v - q.p.cel[i])) * p.skala < 60) return false;
    const nowy = !q || q.k !== k, Z = this.policzZaslony(p, nowy ? null : this.zaslon), bylo = this.zaslon; this.zasK = { k, p: { ...p, cel: p.cel.slice() } }; if (bylo ? bylo.size === Z.size && [...Z].every(x => bylo.has(x)) : !Z.size) return false; this.zaslon = Z; this.tloCele(); this.napisy.trzeba = true; this.glebia.nieaktualna(); return true;
  },
  policzZaslony(p, stare) {
    const Z = new Set(), y = this.wyb, KD = []; for (const B of this.bl.values()) if (B.zas) KD.push(B); if (!KD.length) return Z;
    const K = this.K, { P, R, U, F } = this.uklad(p), D = K.odleglosc(p.skala), T = this.tnie && this.prze.uni.uTnij, f = p.skala * D, [fw, fh] = K.wolne(), mx = fw / 2 / f, my = fh / 2 / f;
    // próbki: powierzchnia wybranych brył, a dla nerwu jego oś; liczy się to, co jest w kadrze
    const W = [], dod = (x, z, u, g, B) => { const d0 = x - P[0], d1 = z - P[1], d2 = u - P[2], d = d0 * F[0] + d1 * F[1] + d2 * F[2]; if (d < 1 || (T && B && !B.cale && T[0] * x + T[1] * z + T[2] * u + T[3] > 0)) return; W.push([(d0 * R[0] + d1 * R[1] + d2 * R[2]) / d, (d0 * U[0] + d1 * U[1] + d2 * U[2]) / d, d - g, B]); };
    const S = [...y.bryly].map(k => this.bl.get(k)).filter(B => B && !B.wid && B.kpC > .5), suma = S.reduce((s, B) => s + B.b[3], 0) || 1; for (const B of S) { const o = this.lodDla(B); if (!o) continue; const Q = o.pak.poz, [v0, n] = o.w, ile = Math.max(6, Math.round(2 * PROBEK * B.b[3] / suma)), kr = Math.max(1, Math.floor(n / ile)); for (let i = v0; i < v0 + n; i += kr) dod(Q[3 * i] + B.o3[0], Q[3 * i + 1] + B.o3[1], Q[3 * i + 2] + B.o3[2], .8, B); }
    if (!S.length) for (const E of this.D.E) if (E && this.rola[E.nr] === 1) { const o = os(E), kr = Math.max(1, Math.floor(o.n / 24)); for (let i = 0; i < o.n; i += kr) dod(o.P[3 * i], o.P[3 * i + 1], o.P[3 * i + 2], o.r[i] + .8, null); }
    // miejsce (otwór, kanał, dół): odsłania się samo ono – kilkanaście punktów wokół jego środka
    if (!S.length && !W.length) for (const Q of y.L) if (Q.p && !this.naPreparacie(Q)) { const c = this.punktMiejsca(Q, y.str), r = (Q.prom || 6) * .6; for (let i = 0; i < 13; i++) { const u = i * 2.4, q = i ? r * Math.sqrt(i / 12) : 0, x = Math.cos(u) * q, z = Math.sin(u) * q; dod(...c.map((v, j) => v + R[j] * x + U[j] * z), (Q.prom || 6) + .8, null); } }
    let L = W.filter(q => Math.abs(q[0]) < mx && Math.abs(q[1]) < my); if (L.length < 6) L = W; if (L.length < 3) return Z;
    if (S.length) { const H = this.zakrywaja(S, L, P, R, U, F, T), wid = L.filter((_, i) => !H.some(h => h.has(i))); if (wid.length >= 8) L = wid; }                    // tył wybranej bryły zasłania ona sama – tego się nie odsłania
    // bryły jednej powierzchni (zakręty kory, części móżdżku i pnia) ustępują razem, chyba że wybrana jest jedną z nich
    const swoje = new Set(S.map(B => B.gr)), G = new Map(), klucz = B => (B.zas === 2 && !swoje.has(B.gr) ? B.gr + '|' + B.str : B.k); const H = this.zakrywaja(KD, L, P, R, U, F, T); KD.forEach((B, i) => { if (!H[i].size) return; const k = klucz(B), g = G.get(k) || G.set(k, { s: new Set(), B: [] }).get(k); for (const x of H[i]) g.s.add(x); g.B.push(B); }); if (!G.size) return Z;
    // zamknięty preparat (trwaly=1, zostan=) zostaje cały; przejrzyste robi się w nim coś tylko wtedy, gdy wybranej struktury inaczej nie byłoby widać wcale
    if (this.zamkniety) { if (!S.length) return Z; const zakr = new Set(); for (const g of G.values()) for (const x of g.s) zakr.add(x); if (L.length - zakr.size >= (stare && stare.size ? .3 : .15) * L.length) return Z; }
    for (const [k, g] of G) if (stare && g.B.some(B => stare.has(B.k)) && g.s.size > ZOSTAJE * L.length) { g.wz = true; }
    for (;;) { const zakr = new Set(); let nk = null, nn = 0; for (const [k, g] of G) if (!g.wz) { for (const x of g.s) zakr.add(x); if (g.s.size > nn) { nn = g.s.size; nk = k; } } if (!nk || L.length - zakr.size >= MA_ODSLONIC * L.length || (nn < OD_ILU * L.length && L.length - zakr.size >= MA_ZOSTAC * L.length)) break; G.get(nk).wz = true; }
    const grupy = new Set([...G].filter(([, g]) => g.wz).map(([k]) => k)); for (const B of KD) if (grupy.has(klucz(B))) Z.add(B.k); return Z;
  },
  /** układ kamery przy ustawieniu p: {P – oko, R, U, F} */
  uklad(p) { const a = p.az * RAD, e = p.el * RAD, r = (p.ro || 0) * RAD, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e), cr = Math.cos(r), sr = Math.sin(r), R0 = [ca, sa, 0], U0 = [-sa * se, ca * se, ce], F = [-sa * ce, ca * ce, -se], D = this.K.odleglosc(p.skala); return { F, R: R0.map((v, i) => v * cr + U0[i] * sr), U: U0.map((v, i) => v * cr - R0[i] * sr), P: p.cel.map((v, i) => v - F[i] * D) }; },
  /** jaka część powierzchni brył S jest odsłonięta z ustawienia p, zanim cokolwiek zrobi się przejrzyste (tył bryły nie liczy się jako zasłonięty przez nią samą) */
  widocznaCzesc(S, p, N = []) {
    const { P, R, U, F } = this.uklad(p), T = this.tnie && this.prze.uni.uTnij, L = [], swoje = new Set(S), dod = (x, y, z, g0) => { const d = [x - P[0], y - P[1], z - P[2]], g = d[0] * F[0] + d[1] * F[1] + d[2] * F[2]; if (g > 1) L.push([(d[0] * R[0] + d[1] * R[1] + d[2] * R[2]) / g, (d[0] * U[0] + d[1] * U[1] + d[2] * U[2]) / g, g - g0]); }; for (const B of S) { const o = this.lodDla(B); if (!o) continue; const Q = o.pak.poz, [v0, n] = o.w, kr = Math.max(1, Math.floor(n / Math.max(20, 160 / S.length))); for (let i = v0; i < v0 + n; i += kr) dod(Q[3 * i] + B.o3[0], Q[3 * i + 1] + B.o3[1], Q[3 * i + 2] + B.o3[2], .8); }
    for (const e of N) { const o = os(e); for (let i = 0; i < o.n; i += Math.max(1, Math.floor(o.n / 20))) dod(o.P[3 * i], o.P[3 * i + 1], o.P[3 * i + 2], o.r[i] + .8); }
    if (L.length < 3) return 1; const H = this.zakrywaja(S, L, P, R, U, F, T), W = L.filter((_, i) => !H.some(h => h.has(i))), M = W.length >= 8 ? W : L, Z = new Set(); for (const h of this.zakrywaja([...this.bl.values()].filter(B => B.kpC > .5 && !swoje.has(B) && !B.wid && B.war !== 'skora'), M, P, R, U, F, T)) for (const x of h) Z.add(x); return 1 - Z.size / M.length;
  },
  /** dla każdej bryły: numery próbek (x/z, y/z, głębokość), które zasłania. Próbki leżą w siatce oczek, więc trójkąt sprawdza tylko te pod sobą */
  zakrywaja(BR, L, P, R, U, F, T) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, dal = 0; for (const q of L) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); dal = Math.max(dal, q[2]); } const kx = OCZEK / (x1 - x0 + 1e-6), ky = OCZEK / (y1 - y0 + 1e-6), O = Array.from({ length: OCZEK * OCZEK }, () => null), ok = v => ogr(Math.floor(v), 0, OCZEK - 1);
    L.forEach((q, i) => { const c = ok((q[1] - y0) * ky) * OCZEK + ok((q[0] - x0) * kx); (O[c] || (O[c] = [])).push(i); });
    return BR.map(B => {
      const W = new Set(), o = this.lodDla(B); if (!o) return W; const b = this.kulaBryly(o, B), g = (b[0] - P[0]) * F[0] + (b[1] - P[1]) * F[1] + (b[2] - P[2]) * F[2]; if (g + b[3] < 1 || g - b[3] > dal) return W; const pr = b[3] / Math.max(1, g - b[3]), sx = ((b[0] - P[0]) * R[0] + (b[1] - P[1]) * R[1] + (b[2] - P[2]) * R[2]) / g, sy = ((b[0] - P[0]) * U[0] + (b[1] - P[1]) * U[1] + (b[2] - P[2]) * U[2]) / g; if (sx + pr < x0 || sx - pr > x1 || sy + pr < y0 || sy - pr > y1) return W;
      const Q = o.pak.poz, I = o.pak.idx, [v0, n] = o.w, d = B.o3; if (RX.length < n) { RX = new Float32Array(n * 1.3 | 0); RY = new Float32Array(RX.length); RZ = new Float32Array(RX.length); }
      for (let i = 0; i < n; i++) { const j = 3 * (v0 + i), X = Q[j] + d[0], Y = Q[j + 1] + d[1], V = Q[j + 2] + d[2], a = X - P[0], c = Y - P[1], e = V - P[2], z = a * F[0] + c * F[1] + e * F[2]; RZ[i] = T && !B.cale && T[0] * X + T[1] * Y + T[2] * V + T[3] > 0 ? -1 : z; RX[i] = (a * R[0] + c * R[1] + e * R[2]) / z; RY[i] = (a * U[0] + c * U[1] + e * U[2]) / z; }
      for (let t = o.t[0], kon = o.t[0] + o.t[1]; t < kon; t += 3) {
        const i = I[t] - v0, j = I[t + 1] - v0, k = I[t + 2] - v0, za = RZ[i], zb = RZ[j], zc = RZ[k]; if (za < 1 || zb < 1 || zc < 1 || (za > dal && zb > dal && zc > dal)) continue; const ax = RX[i], ay = RY[i], bx = RX[j], by = RY[j], cx = RX[k], cy = RY[k], l = Math.min(ax, bx, cx), p = Math.max(ax, bx, cx), dd = Math.min(ay, by, cy), g2 = Math.max(ay, by, cy); if (p < x0 || l > x1 || g2 < y0 || dd > y1) continue; const pole = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay); if (Math.abs(pole) < 1e-14) continue;
        for (let u = ok((dd - y0) * ky), u1 = ok((g2 - y0) * ky); u <= u1; u++) for (let v = ok((l - x0) * kx), v1 = ok((p - x0) * kx); v <= v1; v++) { const C = O[u * OCZEK + v]; if (C) for (const s of C) { if (W.has(s)) continue; const q = L[s], w1 = ((q[0] - ax) * (cy - ay) - (cx - ax) * (q[1] - ay)) / pole, w2 = ((bx - ax) * (q[1] - ay) - (q[0] - ax) * (by - ay)) / pole; if (w1 >= 0 && w2 >= 0 && w1 + w2 <= 1 && za + (zb - za) * w1 + (zc - za) * w2 < q[2]) W.add(s); } }
      } return W;
    });
  },
};
