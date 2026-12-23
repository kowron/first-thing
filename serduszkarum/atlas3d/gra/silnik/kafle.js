// Kafle: powtarzalne mapy powierzchni liczone raz przy starcie (bez plików). RG = normalna, B = wysokość, A = dodatek.
import * as THREE from 'three'; import { ziarno, szum, cl, gl, TAU } from './rura.js';
const { floor, sqrt, abs, min, max, sin, cos, hypot, pow } = Math;
/** krata Woronoja n×n w kaflu; waga: komórki o id > .72 są większe */
export function krata(n, sd, waga = 1, roz = .86) {
  const r = ziarno(sd), K = []; for (let i = 0; i < n * n; i++) K.push([(i % n) + .5 + (r() - .5) * roz, floor(i / n) + .5 + (r() - .5) * roz, r()]);
  const W = K.map(k => k[2] > .72 ? waga : 1), N = n * n, X = Float64Array.from(K, k => k[0]), Y = Float64Array.from(K, k => k[1]), J = Float64Array.from(W, w => 1 / w), z = waga > 1.25 ? 2 : 1;
  return { n, K, W, szukaj(x, y, o) { const cx = floor(x), cy = floor(y); let a = 9, b = 9, c = 0, dx = 0, dy = 0; for (let j = cy - z; j <= cy + z; j++) { const fy = floor(j / n) * n, w = (j - fy) * n, oy = fy - y; for (let i = cx - z; i <= cx + z; i++) { const fx = floor(i / n) * n, q = w + i - fx, ex = X[q] + fx - x, ey = Y[q] + oy, d = sqrt(ex * ex + ey * ey) * J[q]; if (d < a) { b = a; a = d; c = q; dx = ex; dy = ey } else if (d < b) b = d } } o.d1 = a; o.e = b - a; o.id = K[c][2]; o.dx = dx; o.dy = dy; o.c = c; return o } };
}
function mapa(N, f, sila, an = 4) { // f(x,y,o) → wysokość; o[3] = dodatek
  const h = new Float32Array(N * N), d = new Uint8Array(4 * N * N), o = { a: 0 }; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { h[j * N + i] = f(i / N, j / N, o); d[4 * (j * N + i) + 3] = cl(o.a) * 255 }
  const g = (i, j) => h[((j + N) % N) * N + (i + N) % N]; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = (g(i - 1, j) - g(i + 1, j)) * sila * N / 512, y = (g(i, j - 1) - g(i, j + 1)) * sila * N / 512, l = 1 / hypot(x, y, 1), q = 4 * (j * N + i); d[q] = (x * l * .5 + .5) * 255; d[q + 1] = (y * l * .5 + .5) * 255; d[q + 2] = cl(g(i, j)) * 255 }
  return tex(d, N, an);
}
function tex(d, N, an = 4) { const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = an; t.needsUpdate = true; return t }
export const KOM = krata(10, 41, 1.32, .8); // komórki: ta sama krata wypukla siatkę (JS) i maluje komórkę (kafel)
const _o = {}; export function komorka(u, v) { const o = KOM.szukaj(u * KOM.n, v * KOM.n, _o), t = cl(o.e / .62); o.h = t * t * (3 - 2 * t) * .75 + .25 * cl(1 - o.d1 / .7); return o }
/** GLSL: (dx, dy do środka, odstęp do granicy, id) dla kraty komórek; uv w kaflach */
export const GLSL_KRATA = `vec4 krata(sampler2D t, vec2 uv){ vec2 x=uv*10., c=floor(x); float a=9., b=9.; vec4 o=vec4(0.); for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 q=c+vec2(float(i),float(j)), m=mod(q,10.); vec4 k=texelFetch(t,ivec2(m+.01),0); vec2 e=k.xy+(q-m)-x; float d=length(e)/k.w; if(d<a){ b=a; a=d; o=vec4(e,0.,k.z); } else if(d<b) b=d; } o.z=b-a; return o; }`;
const P = {}, raz = (n, f) => () => P[n] || (P[n] = f());
export const kafle = {
  // punkty kraty komórek (10×10, dokładne): cieniowanie liczy komórki co do piksela, więc granice są gładkie z bliska
  komorki: raz('komorki', () => { const n = KOM.n, d = new Float32Array(4 * n * n); KOM.K.forEach((k, i) => d.set([k[0], k[1], k[2], KOM.W[i]], 4 * i)); const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat, THREE.FloatType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t }),
  // pola żołądkowe (areae gastricae): wypukłe wieloboki 1–6 mm, bruzdy między nimi, na nich ujścia dołeczków
  pola: raz('pola', () => { const A = krata(9, 5, 1.2, .8), D = krata(40, 9, 1, .7), a = {}, b = {}; return mapa(512, (x, y, o) => { const wx = x + .022 * szum(x * 7, y * 7, 7) + .008 * szum(x * 19, y * 19, 19), wy = y + .022 * szum(x * 7 + 3.3, y * 7, 7); A.szukaj(wx * 9, wy * 9, a); D.szukaj(x * 40, y * 40, b); const e = cl(a.e / .62), p = e * e * (3 - 2 * e), d = gl(.40, .10, b.d1) * gl(.12, .4, a.e); o.a = d; return .22 + .52 * p + .12 * szum(x * 6 + 4, y * 6, 6) - .16 * d }, 15) }),
  // ujścia dołeczków z bliska (kafel ok. 1,3 mm): lejki w równej śluzówce
  dolki: raz('dolki', () => { const D = krata(8, 23, 1, .6), b = {}; return mapa(512, (x, y, o) => { D.szukaj(x * 8, y * 8, b); const r = b.d1 + .05 * szum(x * 32, y * 32, 32), d = gl(.36, .1, r); o.a = d; return .62 + .16 * cl(b.e) + .05 * szum(x * 32 + 9, y * 32, 32) - .6 * d }, 30) }),
  // kosmki widziane z góry (dalsze partie, gdzie nie ma już osobnych kosmków)
  kosmki: raz('kosmki', () => { const D = krata(26, 31, 1.1, .75), b = {}; return mapa(512, (x, y, o) => { D.szukaj(x * 26, y * 26, b); const t = cl(1 - b.d1 / .66); o.a = b.id; return .08 + .86 * pow(t, .55) }, 20) }),
  wlokna: raz('wlokna', () => mapa(512, (x, y, o) => { const w = y + .035 * szum(x * 4, y * 4, 4); let a = 0; for (const [n, l, z] of [[14, 2, .5], [34, 3, .32], [70, 5, .18]]) a += z * (1 - abs(szum(x * l + n, w * n, n))) ** 2; o.a = cl(.5 + .5 * szum(x * 5, y * 5, 5)); return a }, 16)),
  // R,G szum · B naczynia prześwitujące · A kaustyka
  rozne: raz('rozne', () => { const N = 512, d = new Uint8Array(4 * N * N), A = krata(6, 77, 1, .9), a = {}; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i / N, y = j / N, q = 4 * (j * N + i), f = (n, p) => szum(x * n + p, y * n, n); d[q] = cl(.5 + .34 * f(4, 0) + .2 * f(9, 3) + .1 * f(21, 1)) * 255; d[q + 1] = cl(.5 + .3 * f(16, 5) + .25 * f(40, 7)) * 255; const wx = x + .05 * f(5, 2) + .012 * f(17, 6), wy = y + .05 * f(5, 8) + .012 * f(17, 1), v1 = 1 - abs(szum(wx * 5 + 2, wy * 5, 5)) * 13, v2 = (1 - abs(szum(wx * 12, wy * 12 + 5, 12)) * 9) * .55; d[q + 2] = cl(max(v1, v2)) * 255; A.szukaj((x + .03 * f(6, 1)) * 6, (y + .03 * f(6, 4)) * 6, a); d[q + 3] = cl(1 - a.e * 3.2) ** 2 * 255 } return tex(d, N) }),
};
