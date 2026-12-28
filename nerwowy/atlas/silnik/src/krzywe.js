// Krzywe nerwów: gładka krzywa przez punkty zapisane w paczce, ramka wzdłuż osi, odległość od osi rodzica.
// Ta sama krzywa (dośrodkowa Catmulla–Roma) jest policzona w narzedzia/nerwy.py, więc w przeglądarce nerw biegnie dokładnie tam, gdzie go sprawdzono.

const d3 = (P, a, b) => Math.hypot(P[3 * a] - P[3 * b], P[3 * a + 1] - P[3 * b + 1], P[3 * a + 2] - P[3 * b + 2]);

/** K = punkty (3n), r = promienie (n) → gęsta oś: P, r, s (długość łuku), n, dl. tol = dopuszczalna strzałka łuku w mm */
export function gesto(K, r, tol = .03) {
  const n = r.length, P = [K[0], K[1], K[2]], R = [r[0]], q = [0, 0, 0];
  const E = i => (i < 0 ? [2 * K[0] - K[3], 2 * K[1] - K[4], 2 * K[2] - K[5]] : i >= n ? [2 * K[3 * n - 3] - K[3 * n - 6], 2 * K[3 * n - 2] - K[3 * n - 5], 2 * K[3 * n - 1] - K[3 * n - 4]] : [K[3 * i], K[3 * i + 1], K[3 * i + 2]]);
  const od = (a, b) => Math.max(1e-3, Math.sqrt(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])));
  for (let i = 0; i < n - 1; i++) {
    const a = E(i - 1), b = E(i), c = E(i + 1), d = E(i + 2), t1 = od(a, b), t2 = t1 + od(b, c), t3 = t2 + od(c, d);
    const w = t => { for (let k = 0; k < 3; k++) { const A1 = ((t1 - t) * a[k] + t * b[k]) / t1, A2 = ((t2 - t) * b[k] + (t - t1) * c[k]) / (t2 - t1), A3 = ((t3 - t) * c[k] + (t - t2) * d[k]) / (t3 - t2), B1 = ((t2 - t) * A1 + t * A2) / t2, B2 = ((t3 - t) * A2 + (t - t1) * A3) / (t3 - t1); q[k] = ((t2 - t) * B1 + (t - t1) * B2) / (t2 - t1); } return q; };
    // liczba odcinków z wygięcia: strzałka w połowie i w ćwiartkach względem cięciwy
    let f = 0; for (const u of [.25, .5, .75]) { const p = w(t1 + (t2 - t1) * u), x = p[0] - b[0], y = p[1] - b[1], z = p[2] - b[2], X = c[0] - b[0], Y = c[1] - b[1], Z = c[2] - b[2], L = X * X + Y * Y + Z * Z || 1, k = (x * X + y * Y + z * Z) / L; f = Math.max(f, Math.hypot(x - k * X, y - k * Y, z - k * Z)); }
    const m = Math.max(1, Math.min(24, Math.ceil(Math.sqrt(f / tol)))); for (let j = 1; j <= m; j++) { const u = j / m, p = w(t1 + (t2 - t1) * u); P.push(p[0], p[1], p[2]); R.push(r[i] + (r[i + 1] - r[i]) * u); }
  }
  const N = R.length, S = new Float32Array(N), Q = new Float32Array(P); for (let i = 1; i < N; i++) S[i] = S[i - 1] + d3(Q, i, i - 1); return { P: Q, r: new Float32Array(R), s: S, n: N, dl: S[N - 1] };
}

/** styczna i ramka równoległa (N, B) w każdym punkcie osi */
export function ramka(o, n0) {
  const { P, n } = o, T = new Float32Array(3 * n), N = new Float32Array(3 * n), B = new Float32Array(3 * n); let nx = 0, ny = 0, nz = 0;
  for (let i = 0; i < n; i++) {
    const a = 3 * Math.max(0, i - 1), b = 3 * Math.min(n - 1, i + 1), j = 3 * i; let x = P[b] - P[a], y = P[b + 1] - P[a + 1], z = P[b + 2] - P[a + 2], l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l;
    if (!i && n0) { [nx, ny, nz] = n0; } else if (!i) { if (Math.abs(z) < .9) { nx = y; ny = -x; nz = 0; } else { nx = 0; ny = z; nz = -y; } }
    const k = nx * x + ny * y + nz * z; nx -= k * x; ny -= k * y; nz -= k * z; l = Math.hypot(nx, ny, nz); if (l < 1e-4) { nx = y; ny = -x; nz = 1e-3; l = Math.hypot(nx, ny, nz) || 1; } nx /= l; ny /= l; nz /= l;
    T[j] = x; T[j + 1] = y; T[j + 2] = z; N[j] = nx; N[j + 1] = ny; N[j + 2] = nz; B[j] = y * nz - z * ny; B[j + 1] = z * nx - x * nz; B[j + 2] = x * ny - y * nx;
  }
  o.T = T; o.N = N; o.B = B; return o;
}

/** interpolacja osi w miejscu s → w: [x,y,z, r, Tx,Ty,Tz, Nx,Ny,Nz, Bx,By,Bz] */
export function wMiejscu(o, s, w) {
  const { P, r, S = o.s, T, N, B, n } = o; let a = 0, b = n - 1; if (s <= 0) b = 1; else if (s >= o.dl) a = n - 2; else while (b - a > 1) { const m = (a + b) >> 1; S[m] <= s ? a = m : b = m; }
  if (b <= a) b = a + 1; const d = S[b] - S[a] || 1, t = (s - S[a]) / d, i = 3 * a, j = 3 * b, u = Math.max(0, Math.min(1, t));
  for (let k = 0; k < 3; k++) { w[k] = P[i + k] + (P[j + k] - P[i + k]) * t; w[4 + k] = T[i + k] + (T[j + k] - T[i + k]) * u; w[7 + k] = N[i + k] + (N[j + k] - N[i + k]) * u; w[10 + k] = B[i + k] + (B[j + k] - B[i + k]) * u; }
  w[3] = r[a] + (r[b] - r[a]) * u; return w;
}

/** najbliższy punkt osi o (między s0 a s1) do punktu (x,y,z) → w: [odległość od powierzchni, nx, ny, nz (na zewnątrz), r, s] */
export function odRodzica(o, x, y, z, w, i0 = 0, i1 = o.n - 1) {
  const { P, r, s } = o; let nb = 1e9;
  for (let i = i0; i < i1; i++) {
    const a = 3 * i, b = a + 3, dx = P[b] - P[a], dy = P[b + 1] - P[a + 1], dz = P[b + 2] - P[a + 2], l = dx * dx + dy * dy + dz * dz || 1e-9; let t = ((x - P[a]) * dx + (y - P[a + 1]) * dy + (z - P[a + 2]) * dz) / l; t = t < 0 ? 0 : t > 1 ? 1 : t;
    const ex = x - P[a] - dx * t, ey = y - P[a + 1] - dy * t, ez = z - P[a + 2] - dz * t, e = Math.sqrt(ex * ex + ey * ey + ez * ez), q = r[i] + (r[i + 1] - r[i]) * t, d = e - q; if (d < nb) { nb = d; const k = 1 / (e || 1e-6); w[0] = d; w[1] = ex * k; w[2] = ey * k; w[3] = ez * k; w[4] = q; w[5] = s[i] + (s[i + 1] - s[i]) * t; }
  }
  return w;
}
