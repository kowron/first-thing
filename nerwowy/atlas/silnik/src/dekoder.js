// Dekoder paczek ciała (moduł ES, bez zależności). await rozpakuj(json) → {pak, n, poz, nor, ao, go, kr, wl, nr, idx, obiekty}
// Siatka zapisana jako spacer po trójkątach (symbol na trójkąt), punkty = reszta z przewidywania równoległobokiem,
// normalne = poprawka do normalnych policzonych z siatki, reszta atrybutów = różnice. Wszystko w gzip+base64 w zwykłym JSON.
const bajty = b => { if (Uint8Array.fromBase64) return Uint8Array.fromBase64(b); const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < u.length; i++) u[i] = s.charCodeAt(i); return u }
const rozpreż = async b => { const u = bajty(b); if (typeof DecompressionStream === 'undefined') return nadmuchaj(u); return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()) }
/** base64(gzip) → bajty; używa tego też silnik do danych naczyń */
export const rozprez = b => rozpreż(b)
/** gzip bez pomocy przeglądarki (starsze Safari): zwykły DEFLATE */
export function nadmuchaj(z) {
  let i = 10, bit = 0, buf = 0; const o = new Uint8Array(z[z.length - 4] | z[z.length - 3] << 8 | z[z.length - 2] << 16 | z[z.length - 1] << 24 >>> 0); let n = 0
  const b = k => { while (bit < k) { buf |= z[i++] << bit; bit += 8 } const v = buf & (1 << k) - 1; buf >>>= k; bit -= k; return v }
  const drzewo = L => { const c = new Uint16Array(16), p = new Uint16Array(16), s = new Uint16Array(L.length); for (const l of L) c[l]++; c[0] = 0; for (let k = 1; k < 16; k++) p[k] = p[k - 1] + c[k - 1]; L.forEach((l, k) => { if (l) s[p[l]++] = k }); return { c, s } }
  const znak = d => { let kod = 0, pierw = 0, poz = 0; for (let l = 1; l < 16; l++) { kod |= b(1); const c = d.c[l]; if (kod - c < pierw) return d.s[poz + kod - pierw]; poz += c; pierw = pierw + c << 1; kod <<= 1 } throw Error('gzip') }
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = i => i < 2 ? 0 : (i >> 1) - 1
  for (let kon = 0; !kon;) {
    kon = b(1); const typ = b(2); if (!typ) { bit = buf = 0; const l = z[i] | z[i + 1] << 8; i += 4; o.set(z.subarray(i, i + l), n); n += l; i += l; continue }
    let l, d; if (typ === 1) { l = drzewo(Array.from({ length: 288 }, (_, k) => k < 144 ? 8 : k < 256 ? 9 : k < 280 ? 7 : 8)); d = drzewo(Array(30).fill(5)) }
    else { const nl = b(5) + 257, nd = b(5) + 1, nc = b(4) + 4, C = Array(19).fill(0), K = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]; for (let k = 0; k < nc; k++) C[K[k]] = b(3); const dc = drzewo(C), L = []; while (L.length < nl + nd) { const s = znak(dc); if (s < 16) L.push(s); else { const p = s === 16 ? L[L.length - 1] : 0; let r = s === 16 ? 3 + b(2) : s === 17 ? 3 + b(3) : 11 + b(7); while (r--) L.push(p) } } l = drzewo(L.slice(0, nl)); d = drzewo(L.slice(nl)) }
    for (;;) { const s = znak(l); if (s < 256) o[n++] = s; else if (s === 256) break; else { let k = LB[s - 257] + b(LX[s - 257]); const q = znak(d), od = DB[q] + b(DX(q)); while (k--) { o[n] = o[n - od]; n++ } } }
  }
  return o
}
const oddech = () => new Promise(r => setTimeout(r))

/** normalne ważone polem dla punktów [v0, v0+n) i trójkątów [t0, t1) – ta sama funkcja w koderze i dekoderze */
export function normalneSiatki(P, I, v0, n, t0, t1, N) {
  N.fill(0, v0 * 3, (v0 + n) * 3)
  for (let i = t0; i < t1; i += 3) {
    const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, ax = P[a], ay = P[a + 1], az = P[a + 2]
    const ux = P[b] - ax, uy = P[b + 1] - ay, uz = P[b + 2] - az, vx = P[c] - ax, vy = P[c + 1] - ay, vz = P[c + 2] - az
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx
    N[a] += x; N[a + 1] += y; N[a + 2] += z; N[b] += x; N[b + 1] += y; N[b + 2] += z; N[c] += x; N[c + 1] += y; N[c + 2] += z
  }
  for (let i = v0 * 3, e = (v0 + n) * 3; i < e; i += 3) { const d = Math.hypot(N[i], N[i + 1], N[i + 2]); if (d > 1e-12) { N[i] /= d; N[i + 1] /= d; N[i + 2] /= d } else { N[i] = N[i + 1] = 0; N[i + 2] = 1 } }
}
/** układ styczny do normalnej (bez osobliwości poza z = −1) */
export function styczne(x, y, z, o) { const s = z >= 0 ? 1 : -1, a = -1 / (s + z), b = x * y * a; o[0] = 1 + s * x * x * a; o[1] = s * b; o[2] = -s * x; o[3] = b; o[4] = s + y * y * a; o[5] = -y }
export const KROK_N = 1 / 100

export async function rozpakuj(j, { plynnie = true } = {}) {
  const S = {}; await Promise.all(Object.keys(j.s).map(async k => { S[k] = await rozpreż(j.s[k]) }))
  let nv = 0, nt = 0; for (const o of j.ob) { const k = o.l == null ? 1 : 2; nv += o.nv * k; nt += o.nt * k }
  const poz = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), ao = new Uint8Array(nv), go = new Uint8Array(nv), kr = new Uint8Array(nv), wl = j.wl ? new Uint8Array(nv * 4) : null, nr = new Uint16Array(nv), idx = new Uint32Array(nt * 3), obiekty = []
  const { sy, od, pl, ph, no } = S; let iy = 0, by = 0, zy = 0, io = 0, ip = 0, ino = 0, ia = 0, iw = 0, V = 0, T = 0, czas = performance.now()
  const symbol = () => { if (!zy) { by = sy[iy++]; zy = 3 } const s = by % 5; by = (by - s) / 5; zy--; return s }
  const vint = () => { let r = 0, m = 1, b; do { b = od[io++]; r += (b & 127) * m; m *= 128 } while (b & 128); return r }
  const mx = Math.max(...j.ob.map(o => o.nv)), mt = Math.max(...j.ob.map(o => o.nt)), Q = new Int32Array(mx * 3), st6 = new Float64Array(6)
  const ga = new Int32Array(mt * 3 + 9), gb = new Int32Array(mt * 3 + 9), gc = new Int32Array(mt * 3 + 9), nx = new Int32Array(mt * 3 + 9), pv = new Int32Array(mt * 3 + 9), zyje = new Uint8Array(mt * 3 + 9), stos = new Int32Array(mt * 3 + 9)
  const kan = [S.a0, S.a1, S.a2, S.w0, S.w1, S.w2, S.w3], lustra = []
  const opis = (o, str, v, n, t, l) => { let a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9], r = 0; for (let i = v * 3; i < (v + n) * 3; i += 3) for (let k = 0; k < 3; k++) { const q = poz[i + k]; if (q < a[k]) a[k] = q; if (q > b[k]) b[k] = q } const c = a.map((q, k) => (q + b[k]) / 2); for (let i = v * 3; i < (v + n) * 3; i += 3) r = Math.max(r, Math.hypot(poz[i] - c[0], poz[i + 1] - c[1], poz[i + 2] - c[2]))
    const { id, n: nz, la, g, mat, gleb } = o; obiekty.push({ id, n: nz, la, g, mat, gleb, str, ...o.d, t: [t, o.nt * 3], w: [v, n], b: [...c, r], ...(l ? { lustro: true } : {}) }) }
  for (const o of j.ob) {
    const v0 = V, t0 = T, W = !!o.w, nrob = obiekty.length; let n = 0, m = 0, g = 0, s = 0
    // nowy punkt: przewidywanie z trójkąta (a,b,c) albo z poprzedniego punktu
    const nowy = (a, b, c) => {
      const i = n++, q = i * 3, A = a * 3, B = b * 3, C = c * 3, p0 = ip * 3; ip++
      for (let k = 0; k < 3; k++) { const z = pl[p0 + k] | ph[p0 + k] << 8, r = z >>> 1 ^ -(z & 1); Q[q + k] = r + (c >= 0 ? Q[A + k] + Q[B + k] - Q[C + k] : a >= 0 ? Q[A + k] : 0) }
      const w = v0 + i, pr = (T, st, k) => c >= 0 ? T[(v0 + a) * st + k] + T[(v0 + b) * st + k] + 1 >> 1 : a >= 0 ? T[(v0 + a) * st + k] : 128
      const de = (S, i, p) => { const z = S[i]; return p + (z >>> 1 ^ -(z & 1)) & 255 }
      ao[w] = de(kan[0], ia, pr(ao, 1, 0)); go[w] = de(kan[1], ia, pr(go, 1, 0)); kr[w] = de(kan[2], ia, pr(kr, 1, 0)); ia++
      if (W) { for (let k = 0; k < 4; k++) wl[w * 4 + k] = de(kan[3 + k], iw, pr(wl, 4, k)); iw++ }
      return i
    }
    const troj = (a, b, c) => { idx[T++] = v0 + a; idx[T++] = v0 + b; idx[T++] = v0 + c; m++ }
    const brama = (a, b, c) => { ga[g] = a; gb[g] = b; gc[g] = c; zyje[g] = 1; return g++ }
    const usun = e => { zyje[e] = 0; nx[pv[e]] = nx[e]; pv[nx[e]] = pv[e] }
    const zamek = e => { let p = pv[e]; if (p !== e && ga[p] === gb[e] && gb[p] === ga[e]) { usun(p); usun(e); return } p = nx[e]; if (p !== e && ga[p] === gb[e] && gb[p] === ga[e]) { usun(p); usun(e) } }
    while (m < o.nt) {
      const z = [0, 0, 0]; for (let k = 0; k < 3; k++) { const r = vint(); z[k] = r ? n - r : nowy(n - 1, -1, -1) }
      troj(z[0], z[1], z[2]); const e0 = brama(z[0], z[1], z[2]), e1 = brama(z[1], z[2], z[0]), e2 = brama(z[2], z[0], z[1]); nx[e0] = e1; nx[e1] = e2; nx[e2] = e0; pv[e0] = e2; pv[e1] = e0; pv[e2] = e1; s = 0; stos[s++] = e0; stos[s++] = e1; stos[s++] = e2
      while (s) {
        const e = stos[--s]; if (!zyje[e]) continue
        const y = symbol(), a = ga[e], b = gb[e]; if (y === 0) { usun(e); continue }
        if (y === 2) { const q = nx[e], x = gb[q]; troj(b, a, x); usun(q); const h = brama(a, x, b); nx[h] = nx[e]; pv[h] = pv[e]; nx[pv[e]] = h; pv[nx[e]] = h; if (nx[h] === e) nx[h] = h; if (pv[h] === e) pv[h] = h; zyje[e] = 0; zamek(h); if (zyje[h]) stos[s++] = h; continue }
        if (y === 3) { const q = pv[e], x = ga[q]; troj(b, a, x); usun(q); const h = brama(x, b, a); nx[h] = nx[e]; pv[h] = pv[e]; nx[pv[e]] = h; pv[nx[e]] = h; if (nx[h] === e) nx[h] = h; if (pv[h] === e) pv[h] = h; zyje[e] = 0; zamek(h); if (zyje[h]) stos[s++] = h; continue }
        const x = y === 1 ? nowy(a, b, gc[e]) : n - vint(); troj(b, a, x)
        const h1 = brama(a, x, b), h2 = brama(x, b, a), P = pv[e], X = nx[e]; nx[h1] = h2; pv[h2] = h1; if (P === e) { nx[h2] = h1; pv[h1] = h2 } else { pv[h1] = P; nx[P] = h1; nx[h2] = X; pv[X] = h2 } zyje[e] = 0
        if (y === 4) { zamek(h1); if (zyje[h2]) zamek(h2) } if (zyje[h1]) stos[s++] = h1; if (zyje[h2]) stos[s++] = h2
      }
    }
    for (let i = 0, k = v0 * 3; i < n * 3; i += 3, k += 3) { poz[k] = o.q[0] + Q[i] * o.q[3]; poz[k + 1] = o.q[1] + Q[i + 1] * o.q[3]; poz[k + 2] = o.q[2] + Q[i + 2] * o.q[3] }
    normalneSiatki(poz, idx, v0, n, t0, T, nor)
    for (let i = v0 * 3, e = (v0 + n) * 3; i < e; i += 3, ino += 2) {
      const zx = no[ino], zy = no[ino + 1]; if (!zx && !zy) continue
      const X = (zx >>> 1 ^ -(zx & 1)) * KROK_N, Y = (zy >>> 1 ^ -(zy & 1)) * KROK_N, x = nor[i], y = nor[i + 1], z = nor[i + 2], Z = Math.sqrt(Math.max(0, 1 - X * X - Y * Y)); styczne(x, y, z, st6)
      const a = st6[0] * X + st6[3] * Y + x * Z, b = st6[1] * X + st6[4] * Y + y * Z, c = st6[2] * X + st6[5] * Y + z * Z, d = Math.hypot(a, b, c) || 1; nor[i] = a / d; nor[i + 1] = b / d; nor[i + 2] = c / d
    }
    nr.fill(nrob, v0, v0 + n); V += n
    opis(o, o.str || 'S', v0, n, t0); if (o.l != null) lustra.push([o, v0, n, t0, T])
    if (plynnie && performance.now() - czas > 9) { await oddech(); czas = performance.now() }
  }
  for (const [o, v0, n, t0, t1] of lustra) {       // prawa strona = odbicie lewej w płaszczyźnie x = l/2. Osobno i na końcu: wtedy lewe strony całej warstwy leżą w siatce obok siebie i rysują się jednym poleceniem
    const v1 = V, d = v1 - v0, tp = T; for (let i = v0 * 3, k = v1 * 3, e = (v0 + n) * 3; i < e; i += 3, k += 3) { poz[k] = o.l - poz[i]; poz[k + 1] = poz[i + 1]; poz[k + 2] = poz[i + 2]; nor[k] = -nor[i]; nor[k + 1] = nor[i + 1]; nor[k + 2] = nor[i + 2] }
    ao.copyWithin(v1, v0, v0 + n); go.copyWithin(v1, v0, v0 + n); kr.copyWithin(v1, v0, v0 + n); if (wl) wl.copyWithin(v1 * 4, v0 * 4, (v0 + n) * 4); nr.fill(obiekty.length, v1, v1 + n)
    for (let i = t0; i < t1; i += 3) { idx[T++] = idx[i] + d; idx[T++] = idx[i + 2] + d; idx[T++] = idx[i + 1] + d } V += n; opis(o, 'P', v1, n, tp, 1)
    if (plynnie && performance.now() - czas > 9) { await oddech(); czas = performance.now() }
  }
  return { pak: j.pak, n: nv, poz, nor, ao, go, kr, wl, nr, idx, obiekty }
}
