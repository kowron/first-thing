// „Pokaż na postaci”: gdy wybrany nerw chowa się za pełną bryłą (np. n. odwodzący za gałką), obraca widok tam, gdzie go widać.
// Silnik daje mapę zasłonięć tylko dla bieżącego ujęcia, więc inne kąty sprawdzamy tu promieniami od oka do punktów nerwu.
import { os } from '../src/rury.js';

const R = Math.PI / 180, OBROTY = [-45, 45, -80, 80, -115, 115, 180];
const stoi = (ms) => new Promise(r => setTimeout(r, ms));

/** do 24 punktów z osi wybranych odcinków */
function punkty(A) {
  const W = [];
  for (const e of A.D.E) { if (!e || A.rola[e.nr] !== 1) continue; const q = os(e); for (let i = 0; i < q.n; i += Math.max(1, Math.floor(q.n / 16))) W.push([q.P[3 * i], q.P[3 * i + 1], q.P[3 * i + 2], q.r[i]]); }
  return W.length > 24 ? W.filter((_, i) => i % Math.ceil(W.length / 24) === 0) : W;
}

/** czy między okiem a punktem (nie dalej niż `do_`) stoi któryś trójkąt */
function zaslania(A, B, o, P, d, do_) {
  const c = A.kulaBryly(o, B), h = [c[0] - P[0], c[1] - P[1], c[2] - P[2]], t = h[0] * d[0] + h[1] * d[1] + h[2] * d[2];
  if (h[0] ** 2 + h[1] ** 2 + h[2] ** 2 - t * t > c[3] ** 2 || t - c[3] > do_) return false;
  const V = o.pak.poz, I = o.pak.idx, s = [P[0] - B.o3[0], P[1] - B.o3[1], P[2] - B.o3[2]];
  for (let i = o.t[0]; i < o.t[0] + o.t[1]; i += 3) {
    const u = 3 * I[i], v = 3 * I[i + 1], w = 3 * I[i + 2], ax = V[v] - V[u], ay = V[v + 1] - V[u + 1], az = V[v + 2] - V[u + 2], bx = V[w] - V[u], by = V[w + 1] - V[u + 1], bz = V[w + 2] - V[u + 2];
    const px = d[1] * bz - d[2] * by, py = d[2] * bx - d[0] * bz, pz = d[0] * by - d[1] * bx, det = ax * px + ay * py + az * pz; if (Math.abs(det) < 1e-9) continue;
    const sx = s[0] - V[u], sy = s[1] - V[u + 1], sz = s[2] - V[u + 2], m = (sx * px + sy * py + sz * pz) / det; if (m < 0 || m > 1) continue;
    const qx = sy * az - sz * ay, qy = sz * ax - sx * az, qz = sx * ay - sy * ax, n = (d[0] * qx + d[1] * qy + d[2] * qz) / det; if (n < 0 || m + n > 1) continue;
    const l = (bx * qx + by * qy + bz * qz) / det; if (l > 0 && l < do_) return true;
  }
  return false;
}

/** jaka część punktów jest w wolnym polu ekranu i nic jej nie zasłania, gdy patrzeć pod kątem (az, el) */
function widac(A, pkt, bryly, az, el) {
  const K = A.K, a = az * R, e = el * R, D = K.odleglosc(K.skala), f = K.skala * D, F = [-Math.sin(a) * Math.cos(e), Math.cos(a) * Math.cos(e), -Math.sin(e)], X = [Math.cos(a), Math.sin(a), 0], Y = [-Math.sin(a) * Math.sin(e), Math.cos(a) * Math.sin(e), Math.cos(e)], P = K.cel.map((c, i) => c - F[i] * D);
  let ile = 0;
  for (const [x, y, z, r] of pkt) {
    const h = [x - P[0], y - P[1], z - P[2]], l = Math.hypot(...h), d = h.map(v => v / l), gl = h[0] * F[0] + h[1] * F[1] + h[2] * F[2], sx = K.cx + (h[0] * X[0] + h[1] * X[1]) * f / gl, sy = K.cy - (h[0] * Y[0] + h[1] * Y[1] + h[2] * Y[2]) * f / gl;
    if (sx < 8 || sx > K.W - 8 || sy < 8 || sy > K.H - 8) continue;
    if (!bryly.some(([B, o]) => zaslania(A, B, o, P, d, l - r - 4))) ile++;
  }
  return ile / pkt.length;
}

export async function odslon(A) {
  const wyb = A.wyb, K = A.K; if (!wyb) return;
  for (let i = 0; i < 60 && (K.leci() || A.wToku.size); i++) await stoi(100);
  await stoi(350);                                                             // bryły dochodzą do swojego krycia, karta zajmuje miejsce
  if (A.koniec || A.wyb !== wyb || K.leci() || K.pal.size) return;              // ktoś już sam coś zrobił
  const pkt = punkty(A); if (pkt.length < 3) return;
  const bryly = [...A.bl.values()].filter(B => B.kp > .5).map(B => [B, A.lodDla(B)]).filter(x => x[1]);
  const az = K.az, el = K.elw, teraz = widac(A, pkt, bryly, az, el); if (teraz >= .5) return;
  const W = []; for (const de of [0, 30]) for (const da of [0, ...OBROTY]) if (da || de) W.push({ az: az + da, el: Math.min(70, el + de), obrot: Math.abs(da) + de * 1.5 });
  for (const w of W) w.ile = widac(A, pkt, bryly, w.az, w.el);
  const naj = Math.max(...W.map(w => w.ile)); if (naj < teraz + .2) return;
  const w = W.filter(w => w.ile >= naj * .85).sort((a, b) => a.obrot - b.obrot)[0];
  await K.lec({ az: w.az, el: w.el, cel: K.cel.slice(), skala: K.skala }, A.bez ? 0 : 800);
}
