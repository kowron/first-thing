// Sala, która nie jest rurą: podłoga i sklepienie jako mapy wysokości nad osią rury, w tych samych współrzędnych (s, x, y), których używa gra.js.
// podepnij(ru, dane) podmienia w istniejącej Rurze metody y, R, R0, dosun w zakresie s < ru.sP; dalej rura działa po staremu. „Dół” to −U rury, tak jak wszędzie.
import * as THREE from 'three'; import { cl, gl, lerp } from '../silnik/rura.js'; import { RUCH } from './usta-material.js';
const { min, max, abs, floor, hypot, cos, sin, sqrt } = Math;
export const b64 = (s, T) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer) };
/** rozpakowuje siatkę z tor_usta.json: {p, n, ix, atrybuty…} */
export function siatka(o) {
  const nv = o.nv, sum = (a, n) => { for (let k = 0; k < a.length / n; k++) { let c = 0; for (let i = k * n; i < (k + 1) * n; i++) a[i] = c = c + a[i] & 65535 } return a }, P = sum(b64(o.p, Uint16Array), nv), N = b64(o.n, Int8Array), I = o.w ? (() => { const a = b64(o.i, Uint8Array), m = o.nt * 3, r = new Uint16Array(m); let h = 0; for (let i = 0; i < m; i++) { r[i] = h - (a[i] | a[m + i] << 8); if (r[i] == h) h++ } return r })() : sum(b64(o.i, Uint16Array), o.nt * 3), p = new Float32Array(3 * nv), n = new Int8Array(4 * nv); for (let i = 0; i < nv; i++) for (let k = 0; k < 3; k++) { p[3 * i + k] = o.lo[k] + P[k * nv + i] / (o.q || 65535) * (o.hi[k] - o.lo[k]); n[4 * i + k] = N[k * nv + i] * 127 / (o.qn || 127) }
  const pas = (s, m) => { const a = b64(s, Uint8Array), r = new Uint8Array(m * nv), z = a.length / nv; for (let i = 0; i < nv; i++) for (let k = 0; k < z; k++) r[m * i + k] = a[k * nv + i]; return r }; return { nv, p, n, ix: I, pas };
}
export function podepnij(ru, D) {
  const m = D.mapa, sum = s => { const a = new Int16Array(b64(s, Uint16Array).buffer); for (let i = m.nx; i < a.length; i++) a[i] += a[i - m.nx]; return a }, F = sum(m.podloga), S = sum(m.sklepienie), d = m.d, nx = m.nx, e = D.nag, E = e.m.map(s => b64(s, Int16Array));
  const pr = (A, s, x) => { const u = cl(s / d, 0, m.ns - 1.001), v = cl(x / d + m.x0, 0, nx - 1.001), i = floor(u), j = floor(v), a = u - i, b = v - j, q = i * nx + j; return ((A[q] * (1 - b) + A[q + 1] * b) * (1 - a) + (A[q + nx] * (1 - b) + A[q + nx + 1] * b) * a) / 100 };
  const nag = (s, x) => { const u = s / d - e.s0, v = x / d + m.x0 - e.x0; if (u < 0 || v < 0 || u > e.ns - 1.001 || v > e.nx - 1.001) return -90; const i = floor(u), j = floor(v), a = u - i, b = v - j, q = i * e.nx + j, f = A => { const c = [A[q], A[q + 1], A[q + e.nx], A[q + e.nx + 1]]; if (max(...c) < -850) return -90; const z = c.map(y => y < -850 ? -30 : y / 10); return (z[0] * (1 - b) + z[1] * b) * (1 - a) + (z[2] * (1 - b) + z[3] * b) * a }; const t = RUCH.uNagl.value; return t < .02 ? f(E[0]) : t > .98 ? f(E[1]) : max(f(E[0]) - t * 26, f(E[1]) - (1 - t) * 14) };
  const Pr = Object.getPrototypeOf(ru), cien = Object.assign(Object.create(ru), { y: Pr.y, R: Pr.R, R0: Pr.R0 }), y0 = (s, x, g) => cien.y(s, x, g), R1 = (s, th) => cien.R(s, th), RR = (s, th) => cien.R0(s, th); ru.sala = true; // cień = ta sama rura bez podmiany
  const dol = (s, x) => max(pr(F, s, x), nag(s, x)), gora = (s, x) => pr(S, s, x), KON = ru.sP - 6; ru.sKon = KON; ru.dodatki = []; // dodatki: funkcje (s, x) → wysokość podłogi albo −99
  ru.y = (s, x, g = false) => { if (s >= ru.sP) return y0(s, x, g); let y = g ? gora(s, x) : dol(s, x); if (!g) for (const f of ru.dodatki) y = max(y, f(s, x)); const z = ru.zw(s); if (z < .999) { const lo = g ? pr(F, s, x) : y, hi = g ? y : gora(s, x); if (lo < 0 && hi > 0) y *= z } // zwężenie ściska tylko kolumny, przez które biegnie oś
    if (s > KON) y = lerp(y, y0(s, x, g), gl(KON, ru.sP, s)); return y };
  /** promień gwiaździsty wokół osi (karty, wejścia): pierwszy punkt promienia (s, th), który dotyka podłogi, sklepienia albo ściany bocznej */
  ru.R = (s, th) => { if (s >= ru.sP) return R1(s, th); const c = -cos(th), q = sin(th), k = .35; let r = .5; const wol = r => { const x = r * q, y = r * c; return y > ru.y(s, x) && y < ru.y(s, x, true) && ru.y(s, x, true) - ru.y(s, x) > .9 * ru.skala(s) }; while (r < 42 && wol(r)) r += k; let a = r - k, b = r; for (let i = 0; i < 6; i++) { const z = (a + b) / 2; wol(z) ? a = z : b = z } return max(.3, a) }; ru.R0 = (s, th) => s >= ru.sP ? RR(s, th) : ru.R(s, th);
  return ru;
}
