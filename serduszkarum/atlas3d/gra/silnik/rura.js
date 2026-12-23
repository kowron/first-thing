// Rura: zamknięte dookoła wnętrze wzdłuż osi. Współrzędne: s [mm wzdłuż osi], kąt th (0 = „podłoga”, + ku B), wysokość nad ścianą.
// Rama (T, B, U) przenoszona równolegle: „góra” U jest zawsze prostopadła do osi, więc podłoga ciągnie się przez całą trasę.
import * as THREE from 'three';
const { max, min, abs, sin, cos, sqrt, floor, hypot, PI, exp, asin } = Math;
export const TAU = 2 * PI, cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a) * t, gl = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x) };
export const ziarno = n => { let a = n >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } };
// szum gradientowy 2D, okresowy w y (pz komórek na obwód), wartości ok. −1…1
const H = new Float32Array(512); { const r = ziarno(7); for (let i = 0; i < 256; i++) H[i] = H[i + 256] = r() * TAU }
const PM = new Uint8Array(512); { const r = ziarno(11), p = [...Array(256).keys()]; for (let i = 255; i; i--) { const j = floor(r() * (i + 1));[p[i], p[j]] = [p[j], p[i]] } for (let i = 0; i < 512; i++) PM[i] = p[i & 255] }
const GX = Float64Array.from({ length: 256 }, (_, i) => cos(H[i]) * 1.5), GY = Float64Array.from({ length: 256 }, (_, i) => sin(H[i]) * 1.5);
export function szum(x, y, py = 256) {
  const i = floor(x), j = floor(y), u = x - i, v = y - j, a = u * u * u * (u * (u * 6 - 15) + 10), b = v * v * v * (v * (v * 6 - 15) + 10), i0 = PM[i & 255], i1 = PM[(i + 1) & 255], j0 = (((j % py) + py) % py) & 255, j1 = (((j + 1) % py + py) % py) & 255;
  const p = (i0 + j0) & 255, q = (i1 + j0) & 255, r = (i0 + j1) & 255, t = (i1 + j1) & 255, u1 = u - 1, v1 = v - 1, A = GX[p] * u + GY[p] * v, B = GX[q] * u1 + GY[q] * v, C = GX[r] * u + GY[r] * v1, D = GX[t] * u1 + GY[t] * v1, E = A + (B - A) * a; return E + (C + (D - C) * a - E) * b;
}
const V = (a, i) => new THREE.Vector3(a[3 * i], a[3 * i + 1], a[3 * i + 2]);
function rowno(P, krok) { // Catmull-Rom → równe odcinki
  const c = new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(...p)), false, 'centripetal'); c.arcLengthDivisions = 1200; const L = c.getLength(), n = max(8, Math.ceil(L / krok)); return { L, n, P: c.getSpacedPoints(n) };
}
/** wygładzenie osi (splot z krzywą dzwonową, końce odbite punktowo) */
function wygladzOs(P, ds, sigma) {
  const n = P.length - 1, X = new Float64Array(3 * n + 3); P.forEach((p, i) => { X[3 * i] = p.x; X[3 * i + 1] = p.y; X[3 * i + 2] = p.z }); const st = typeof sigma == 'number'; let w = [], ost = -1;
  return P.map((_, i) => { const sig = st ? sigma : sigma(i * ds, n * ds), m = Math.ceil(2.6 * sig / ds); if (abs(sig - ost) > 1e-9) { ost = sig; w = new Float64Array(m + 1); for (let j = 0; j <= m; j++) w[j] = exp(-.5 * (j * ds / sig) ** 2) } let x = 0, y = 0, z = 0, W = 0;
    for (let j = -m; j <= m; j++) { const e = w[j < 0 ? -j : j], q = i + j; W += e; if (q < 0) { const k = 3 * min(n, -q); x += e * (2 * X[0] - X[k]); y += e * (2 * X[1] - X[k + 1]); z += e * (2 * X[2] - X[k + 2]) } else if (q > n) { const k = 3 * max(0, 2 * n - q), l = 3 * n; x += e * (2 * X[l] - X[k]); y += e * (2 * X[l + 1] - X[k + 1]); z += e * (2 * X[l + 2] - X[k + 2]) } else { const k = 3 * q; x += e * X[k]; y += e * X[k + 1]; z += e * X[k + 2] } } return new THREE.Vector3(x / W, y / W, z / W) }) }
export class Rura {
  /** o: {id, os:[[x,y,z]], r:[…] lub f(s), gora:[x,y,z] (początkowa góra), skret(s) [rad], miara(s) = promień w wysokościach maskotki, relief(s,th), przekroj(s,th) (mnożnik promienia), wygladz, krok} */
  constructor(o) {
    Object.assign(this, { obwod: 24, kafel: 3, plyn: null, krok: .5 }, o); let { L, n, P } = rowno(o.os, this.krok); if (o.wygladz) { P = wygladzOs(P, L / n, o.wygladz); const d = [0]; for (let i = 1; i < P.length; i++) d.push(d[i - 1] + P[i].distanceTo(P[i - 1])); L = d[P.length - 1]; n = Math.ceil(L / this.krok); let j = 0; P = Array.from({ length: n + 1 }, (_, i) => { const s = i / n * L; while (j < d.length - 2 && d[j + 1] < s) j++; return P[j].clone().lerp(P[j + 1], cl((s - d[j]) / (d[j + 1] - d[j]))) }) } this.L = L; this.n = n; this.ds = L / n; const N = n + 1;
    const A = k => this[k] = new Float64Array(k.length > 1 || k == 'r' || k == 'k' ? N : 3 * N); this.C = new Float64Array(3 * N); this.T = new Float64Array(3 * N); this.U = new Float64Array(3 * N); this.B = new Float64Array(3 * N); this.r = new Float64Array(N); this.k = new Float64Array(N); this.su = new Float64Array(N);
    const Q = P;
    const fr = typeof o.r == 'function' ? o.r : (() => { const R = o.r, m = R.length - 1; return s => { const x = cl(s / L) * m, i = min(m - 1, floor(x)); return lerp(R[i], R[i + 1], x - i) } })();
    let u = new THREE.Vector3(...(o.gora || [0, 0, 1]));
    for (let i = 0; i < N; i++) {
      const t = Q[min(n, i + 1)].clone().sub(Q[max(0, i - 1)]).normalize(); u.addScaledVector(t, -u.dot(t)).normalize();
      const sk = o.skret ? o.skret(i * this.ds, this.L) : 0, b = new THREE.Vector3().crossVectors(t, u), U = u.clone().multiplyScalar(cos(sk)).addScaledVector(b, sin(sk)), Bv = new THREE.Vector3().crossVectors(t, U);
      Q[i].toArray(this.C, 3 * i); t.toArray(this.T, 3 * i); U.toArray(this.U, 3 * i); Bv.toArray(this.B, 3 * i); this.r[i] = max(.02, fr(i * this.ds, L));
    }
    let rg = Float64Array.from(this.r); const w = o.wygladzR ?? 3; for (let q = 0; q < w; q++) { const a = Float64Array.from(rg); for (let i = 1; i < n; i++) rg[i] = (a[i - 1] + 2 * a[i] + a[i + 1]) / 4 } if (o.wygladzR !== 0) this.r.set(rg);
    const ks = Float64Array.from(rg, (r, i) => r / o.miara(i * this.ds, L)), W = Math.round((o.wygladzK ?? 10) / this.ds); // skala maskotki: średnia krocząca promienia
    if (W) for (let q = 0; q < 2; q++) { const p = [0]; for (let i = 0; i < N; i++) p.push(p[i] + ks[i]); for (let i = 0; i < N; i++) { const a = max(0, i - W), b = min(n, i + W); ks[i] = (p[b + 1] - p[a]) / (b + 1 - a) } }
    for (let i = 0; i < N; i++) { this.k[i] = max(ks[i], o.kMin || 0); this.su[i] = i ? this.su[i - 1] + this.ds * 2 / (this.k[i] + this.k[i - 1]) : 0 }
    // krzywizna osi (wygładzona): po wewnętrznej stronie zakrętu promień nie może przekroczyć promienia zakrętu, bo ściana zawinęłaby się sama w siebie
    { const m = max(1, Math.round((o.oknoK ?? 2) / this.ds)), kx = new Float64Array(N), ky = new Float64Array(N); for (let i = 0; i < N; i++) { const a = max(0, i - m), b = min(n, i + m), h = max(1e-6, (b - a) * this.ds); for (let c = 0; c < 3; c++) { const d = (this.T[3 * b + c] - this.T[3 * a + c]) / h; kx[i] += d * this.B[3 * i + c]; ky[i] += d * this.U[3 * i + c] } } for (let q = 0; q < 5; q++) for (const a of [kx, ky]) { const z = Float64Array.from(a); for (let i = 1; i < n; i++) a[i] = (z[max(0, i - (m >> 1))] + 2 * z[i] + z[min(n, i + (m >> 1))]) / 4 } this.kx = kx; this.ky = ky }
    this.fale = [0, 1, 2, 3].map(() => new THREE.Vector4(-999, 1, 0, 0)); // (s środka, 1/szerokość, głębokość 0–1, rozeta 0–1)
  }
  ix(s) { const x = cl(s / this.ds, 0, this.n - 1e-6), i = floor(x); this._f = x - i; return i }
  sk(a, s) { const i = this.ix(s); return lerp(a[i], a[i + 1], this._f) }
  v3(a, s, o = new THREE.Vector3()) { const i = 3 * this.ix(s), f = this._f; return o.set(lerp(a[i], a[i + 3], f), lerp(a[i + 1], a[i + 4], f), lerp(a[i + 2], a[i + 5], f)) }
  promien(s) { return this.sk(this.r, s) } skala(s) { return this.sk(this.k, s) } miarka(s) { return this.sk(this.su, s) }
  s_z_miarki(m) { let a = 0, b = this.n; while (b - a > 1) { const c = (a + b) >> 1; this.su[c] > m ? b = c : a = c } return (a + (m - this.su[a]) / max(1e-9, this.su[b] - this.su[a])) * this.ds }
  R0(s, th) { let R = this.promien(s) * (this.przekroj ? this.przekroj(s, th) : 1); const i = this.ix(s), f = this._f, z = lerp(this.kx[i], this.kx[i + 1], f) * sin(th) - lerp(this.ky[i], this.ky[i + 1], f) * cos(th); if (z * R > .3) { const l = .80 / z, q = R / l; R = q > .4 ? l * (1 - .6 * exp(-(q - .4) / .6)) : R } return max(.02, R - (this.relief ? this.relief(s, th) : 0)) }
  zw(s, th = 0) { let f = 1; for (const w of this.fale) if (w.z) { const x = (s - w.x) * w.y; if (abs(x) < 3) { const e = exp(-x * x); f *= 1 - w.z * e * (1 + w.w * .22 * cos(th * 7)) } } return max(f, .03) }
  R(s, th) { return this.R0(s, th) * this.zw(s, th) }
  punkt(s, th, R, o = new THREE.Vector3()) { const c = cos(th), q = sin(th), i = 3 * this.ix(s), f = this._f, C = this.C, U = this.U, B = this.B; for (let k = 0; k < 3; k++) o.setComponent(k, lerp(C[i + k], C[i + 3 + k], f) - lerp(U[i + k], U[i + 3 + k], f) * c * R + lerp(B[i + k], B[i + 3 + k], f) * q * R); return o }
  xy(s, x, y, o = new THREE.Vector3()) { const i = 3 * this.ix(s), f = this._f, C = this.C, U = this.U, B = this.B; for (let k = 0; k < 3; k++) o.setComponent(k, lerp(C[i + k], C[i + 3 + k], f) + lerp(U[i + k], U[i + 3 + k], f) * y + lerp(B[i + k], B[i + 3 + k], f) * x); return o }
  /** przekrój pionowy w x: podłoga (gora=false) albo sklepienie; zwraca y względem osi; this._th = kąt */
  y(s, x, gora = false) {
    let th = asin(cl(x / max(this.promien(s) * .97, 1e-6), -.985, .985)); if (gora) th = PI - th; let R = 1;
    for (let q = 0; q < 5; q++) { R = this.R(s, th); const d = .02, g = R * sin(th) - x, R2 = this.R(s, th + d), g2 = R2 * sin(th + d) - x, D = (g2 - g) / d; if (abs(D) < 1e-4 * R) break; th -= cl(g / D, -.25, .25); if (gora) th = cl(th, PI / 2 + .1, 1.5 * PI - .1); else th = cl(th, -1.47, 1.47) }
    // fałdy podłużne (gwiazdka zwiniętego przełyku, zwieracze): x bywa nieosiągalne albo ma kilka rozwiązań i powyższe iteracje się nie schodzą – wtedy pierwsze przecięcie, licząc od podłogi (sklepienia)
    R = this.R(s, th); if (abs(R * sin(th) - x) > .04 * max(this.promien(s) * .2, abs(x))) { const sg = x < 0 ? -1 : 1, X = abs(x), t = q => gora ? PI - sg * q : sg * q, F = q => { const r = this.R(s, t(q)); return r * sin(q) - X }; let a = 0, b = -1, nm = 0, naj = -1e9; for (let i = 1; i <= 14; i++) { const q = i * .105, z = F(q); if (z > naj) { naj = z; nm = q } if (z >= 0) { b = q; break } a = q } if (b < 0) th = t(nm); else { for (let i = 0; i < 7; i++) { const c = (a + b) / 2; F(c) >= 0 ? b = c : a = c } th = t(b) } R = this.R(s, th) }
    this._th = th; return -R * cos(th);
  }
  /** punkt świata rury → (s, x, y); s0 = przybliżenie */
  gdzie(p, s0, o = {}) { let s = s0; const q = new THREE.Vector3(), c = new THREE.Vector3(), t = new THREE.Vector3(); for (let i = 0; i < 4; i++) { this.v3(this.C, s, c); this.v3(this.T, s, t); q.copy(p).sub(c); s = cl(s + q.dot(t) * .8, 0, this.L) } this.v3(this.C, s, c); q.copy(p).sub(c); o.s = s; o.x = q.dot(this.v3(this.B, s, t)); o.y = q.dot(this.v3(this.U, s, t)); return o }
  krzyw(s, x, y) { const h = this.ds * 2, a = this.v3(this.T, max(0, s - h)), b = this.v3(this.T, min(this.L, s + h)); b.sub(a).multiplyScalar(1 / (2 * h)); return max(.25, 1 - x * b.dot(this.v3(this.B, s, a)) - y * b.dot(this.v3(this.U, s, a))) } // ile mm drogi na 1 mm osi
  /** siatka jednego odcinka świata: s od a do b */
  odcinek(a, b, o) { const g = this.odcinekKrokami(a, b, o); while (true) { const k = g.next(); if (k.done) return k.value } }
  /** to samo, ale po kilka pierścieni na raz (yield), żeby budowa nie zatrzymywała klatki */
  *odcinekKrokami(a, b, { gest = .36, barwa, ln }) { let licz_ = 0;
  const S = [a]; { const kr = this.krok * .5; let q = 0, s = a, r0 = this.promien(a); while (s < b) { s += kr; const r1 = this.promien(min(s, b)), k = this.skala(s); q += hypot(kr, r1 - r0) / k; r0 = r1; if (q >= gest || s >= b) { S.push(min(s, b)); q = 0 } } if (S.length > 2 && S[S.length - 1] - S[S.length - 2] < .2 * (S[S.length - 2] - S[S.length - 3])) S.splice(S.length - 2, 1) }
  const M = ln, m1 = M + 1, n = S.length, e0 = max(0, a - (S[1] - S[0])), e1 = min(this.L, b + (S[n - 1] - S[n - 2])), Z = [e0, ...S, e1], G = new Float64Array((n + 2) * M), P = new Float64Array((n + 2) * M * 3), v = new THREE.Vector3(), w = new THREE.Vector3(), c = this.xy((a + b) / 2, 0, 0);
  for (let i = 0; i < n + 2; i++) { if (++licz_ % 3 == 0) yield; for (let j = 0; j < M; j++) { const th = j / M * TAU - PI, R = this.R0(Z[i], th); G[i * M + j] = R; this.punkt(Z[i], th, R, v); P[3 * (i * M + j)] = v.x - c.x; P[3 * (i * M + j) + 1] = v.y - c.y; P[3 * (i * M + j) + 2] = v.z - c.z } }
  const N = n * m1, po = new Float32Array(3 * N), no = new Int8Array(4 * N), ta = new Int8Array(4 * N), uv = new Float32Array(3 * N), os = new Float32Array(4 * N), ba = new Uint8Array(4 * N), mi = new Uint8Array(4 * N), g = (i, j) => (i * M + ((j % M) + M) % M), kol = [1, 1, 1, 1], mm = [0, 1, .5, 0], u = new THREE.Vector3(), z = new THREE.Vector3(), ax = new THREE.Vector3(), plyn = this.plyn ? new Float32Array(N) : null, U = new THREE.Vector3();
  for (let i = 0; i < n; i++) { if (++licz_ % 3 == 0) yield; const s = S[i], I = i + 1, k = this.skala(s), su = this.miarka(s); this.xy(s, 0, 0, ax).sub(c); this.v3(this.U, s, U); const niv = plyn ? this.plyn(s) : 0;
    for (let j = 0; j < m1; j++) { const q = i * m1 + j, f = g(I, j), th = j / M * TAU - PI, D = (o, A, B) => o.set(P[3 * A] - P[3 * B], P[3 * A + 1] - P[3 * B + 1], P[3 * A + 2] - P[3 * B + 2]);
      for (let t = 0; t < 3; t++) po[3 * q + t] = P[3 * f + t]; D(u, g(I + 1, j), g(I - 1, j)); D(w, g(I, j + 1), g(I, j - 1)); z.crossVectors(w, u); if (z.lengthSq() < 1e-14) z.copy(ax).sub(v.fromArray(po, 3 * q)); z.normalize(); v.fromArray(po, 3 * q).sub(ax); if (z.dot(v) > 0 && this.promien(s) > 2 * this.ds) z.negate();
      if (S[i] <= 0) z.copy(this.v3(this.T, 0, v)); if (S[i] >= this.L) z.copy(this.v3(this.T, this.L, v)).negate(); u.addScaledVector(z, -u.dot(z)).normalize(); for (let t = 0; t < 3; t++) { no[4 * q + t] = z.getComponent(t) * 127; ta[4 * q + t] = u.getComponent(t) * 127 }
      let av = 0; for (const [di, dj] of [[0, 2], [0, -2], [0, 5], [0, -5], [1, 1], [1, -1], [-1, 1], [-1, -1]]) av += G[g(cl(I + di, 0, n + 1), j + dj)]; const zag = (G[f] - av / 8) / k, ao = cl(1 - zag * 1.9, .25, 1); // zagłębienie względem otoczenia
      uv[3 * q] = su; uv[3 * q + 1] = j / M * this.obwod; uv[3 * q + 2] = s; os[4 * q] = ax.x - po[3 * q]; os[4 * q + 1] = ax.y - po[3 * q + 1]; os[4 * q + 2] = ax.z - po[3 * q + 2]; os[4 * q + 3] = th; mm[0] = 0; mm[1] = ao; mm[2] = cl(.35 - zag); mm[3] = 0; barwa(s, th, { ao, zag, R: G[f], k }, kol, mm);
      for (let t = 0; t < 3; t++) ba[4 * q + t] = cl(sqrt(kol[t])) * 255; for (let t = 0; t < 4; t++) mi[4 * q + t] = cl(mm[t]) * 255; if (plyn) plyn[q] = ((-G[f] * cos(th)) - niv) / k } }
  const ix = new (N > 65535 ? Uint32Array : Uint16Array)((n - 1) * M * 6); let t = 0; for (let i = 0; i < n - 1; i++) for (let j = 0; j < M; j++) { const a0 = i * m1 + j, b0 = a0 + 1, c0 = a0 + m1, d0 = c0 + 1; ix[t++] = a0; ix[t++] = b0; ix[t++] = c0; ix[t++] = b0; ix[t++] = d0; ix[t++] = c0 }
  const ge = new THREE.BufferGeometry(), A = (n_, a_, s_, z_) => ge.setAttribute(n_, new THREE.BufferAttribute(a_, s_, z_)); A('position', po, 3); A('normal', no, 4, true); A('aT', ta, 4, true); A('aUv', uv, 3); A('aOs', os, 4); A('aBar', ba, 4, true); A('aMix', mi, 4, true); if (plyn) A('aPoz', plyn, 1); ge.setIndex(new THREE.BufferAttribute(ix, 1)); ge.computeBoundingSphere(); ge.userData = { c, a, b, S }; return ge;
  }
}
