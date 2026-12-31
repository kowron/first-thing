// koder paczki: node koder.mjs <wejście bez rozszerzenia> <wyjście.json>   (odwrotność dekoder.js; po zapisie sprawdza, czy dekoder oddaje to samo)
import fs from 'fs'; import zlib from 'zlib'; import { normalneSiatki, styczne, KROK_N, rozpakuj } from '../silnik/src/dekoder.js'
const [, , p, wy] = process.argv, D = JSON.parse(fs.readFileSync(p + '.json')), raw = fs.readFileSync(p + '.bin'), B = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length)
const sy = [], od = [], pl = [], ph = [], no = [], kan = [[], [], [], [], [], [], []], ob = [], kontr = []
const zz = v => v << 1 ^ v >> 31, vint = v => { while (v > 127) { od.push(v & 127 | 128); v = Math.floor(v / 128) } od.push(v) }
let wlk = false
for (const o of D.ob) {
  const n = o.nv, nt = o.nt, P = new Float32Array(B, o.p, n * 3), N = new Float32Array(B, o.nn, n * 3), I = new Uint32Array(B, o.t, nt * 3), At = new Uint8Array(B, o.a, n * (o.w ? 7 : 3)), na = o.w ? 7 : 3; wlk ||= !!o.w
  const lo = [1e9, 1e9, 1e9]; for (let i = 0; i < n * 3; i++) lo[i % 3] = Math.min(lo[i % 3], P[i]); const krok = o.krok, q = [...lo.map(x => o.krata ? +(Math.floor(x / krok + 1e-6) * krok).toFixed(2) : +x.toFixed(2)), krok], Q = new Int32Array(n * 3)
  for (let i = 0; i < n * 3; i++) Q[i] = Math.round((P[i] - q[i % 3]) / krok)
  // sąsiedztwo: krawędź skierowana → nieodwiedzony trójkąt
  const K = new Map(), byl = new Uint8Array(nt), nowyNr = new Int32Array(n).fill(-1), kol = [], tr = []
  for (let f = 0; f < nt; f++) for (let k = 0; k < 3; k++) { const e = I[f * 3 + k] * 2097152 + I[f * 3 + (k + 1) % 3]; const l = K.get(e); if (l === undefined) K.set(e, f); else if (Array.isArray(l)) l.push(f); else K.set(e, [l, f]) }
  const znajdz = (a, b) => { const l = K.get(a * 2097152 + b); if (l === undefined) return -1; if (Array.isArray(l)) { for (const f of l) if (!byl[f]) return f; return -1 } return byl[l] ? -1 : l }
  const ga = [], gb = [], gc = [], nx = [], pv = [], zyje = [], stos = []
  const pisz = (x, a, b, c) => { // numery pierwotne; -1 = brak
    nowyNr[x] = kol.length; kol.push(x); const r = [0, 0, 0]
    for (let k = 0; k < 3; k++) { const pr = c >= 0 ? Q[a * 3 + k] + Q[b * 3 + k] - Q[c * 3 + k] : a >= 0 ? Q[a * 3 + k] : 0, z = zz(Q[x * 3 + k] - pr); if (z > 65535) throw Error('reszta poza zakresem ' + o.id + ' ' + z); pl.push(z & 255); ph.push(z >> 8) }
    for (let k = 0; k < na; k++) { const pr = c >= 0 ? At[a * na + k] + At[b * na + k] + 1 >> 1 : a >= 0 ? At[a * na + k] : 128; let d = At[x * na + k] - pr; d = (d + 128 & 255) - 128; kan[k].push(zz(d) & 255) }
  }
  const troj = (a, b, c) => tr.push(a, b, c), brama = (a, b, c) => { ga.push(a); gb.push(b); gc.push(c); zyje.push(1); nx.push(0); pv.push(0); return ga.length - 1 }
  const usun = e => { zyje[e] = 0; nx[pv[e]] = nx[e]; pv[nx[e]] = pv[e] }
  const zamek = e => { let p = pv[e]; if (p !== e && ga[p] === gb[e] && gb[p] === ga[e]) { usun(p); usun(e); return } p = nx[e]; if (p !== e && ga[p] === gb[e] && gb[p] === ga[e]) { usun(p); usun(e) } }
  for (let f0 = 0; f0 < nt; f0++) {
    if (byl[f0]) continue; byl[f0] = 1; const z = [I[f0 * 3], I[f0 * 3 + 1], I[f0 * 3 + 2]]
    for (const x of z) if (nowyNr[x] >= 0) vint(kol.length - nowyNr[x]); else { vint(0); pisz(x, kol.length ? kol[kol.length - 1] : -1, -1, -1) }
    troj(...z); const e0 = brama(z[0], z[1], z[2]), e1 = brama(z[1], z[2], z[0]), e2 = brama(z[2], z[0], z[1]); nx[e0] = e1; nx[e1] = e2; nx[e2] = e0; pv[e0] = e2; pv[e1] = e0; pv[e2] = e1; stos.push(e0, e1, e2)
    while (stos.length) {
      const e = stos.pop(); if (!zyje[e]) continue; const a = ga[e], b = gb[e], f = znajdz(b, a); if (f < 0) { sy.push(0); usun(e); continue }
      byl[f] = 1; const x = [0, 1, 2].map(k => I[f * 3 + k]).find((x, k) => x !== a && x !== b), Nx = nx[e], Pv = pv[e]
      const zam = h => { nx[h] = nx[e]; pv[h] = pv[e]; nx[pv[e]] = h; pv[nx[e]] = h; if (nx[h] === e) nx[h] = h; if (pv[h] === e) pv[h] = h; zyje[e] = 0; zamek(h); if (zyje[h]) stos.push(h) }
      if (nowyNr[x] >= 0 && Nx !== e && ga[Nx] === b && gb[Nx] === x) { sy.push(2); troj(b, a, x); usun(Nx); zam(brama(a, x, b)); continue }
      if (nowyNr[x] >= 0 && Pv !== e && gb[Pv] === a && ga[Pv] === x) { sy.push(3); troj(b, a, x); usun(Pv); zam(brama(x, b, a)); continue }
      const nowy = nowyNr[x] < 0; if (nowy) { sy.push(1); pisz(x, a, b, gc[e]) } else { sy.push(4); vint(kol.length - nowyNr[x]) } troj(b, a, x)
      const h1 = brama(a, x, b), h2 = brama(x, b, a), P = pv[e], X = nx[e]; nx[h1] = h2; pv[h2] = h1; if (P === e) { nx[h2] = h1; pv[h1] = h2 } else { pv[h1] = P; nx[P] = h1; nx[h2] = X; pv[X] = h2 } zyje[e] = 0
      if (!nowy) { zamek(h1); if (zyje[h2]) zamek(h2) } if (zyje[h1]) stos.push(h1); if (zyje[h2]) stos.push(h2)
    }
  }
  if (kol.length !== n) throw Error(o.id + ': punkty nieużyte ' + (n - kol.length))
  // normalne: te same rachunki co w dekoderze (kolejność punktów i trójkątów po zapisie)
  const R = new Float32Array(n * 3), G = new Float32Array(n * 3), J = Uint32Array.from(tr, x => nowyNr[x]), s = new Float64Array(6)
  kol.forEach((x, i) => { for (let k = 0; k < 3; k++) R[i * 3 + k] = q[k] + Q[x * 3 + k] * krok }); normalneSiatki(R, J, 0, n, 0, J.length, G)
  let odch = 0; kol.forEach((x, i) => { const g = i * 3, a = x * 3; styczne(G[g], G[g + 1], G[g + 2], s); let X = N[a] * s[0] + N[a + 1] * s[1] + N[a + 2] * s[2], Y = N[a] * s[3] + N[a + 1] * s[4] + N[a + 2] * s[5], Z = N[a] * G[g] + N[a + 1] * G[g + 1] + N[a + 2] * G[g + 2]; if (Z < .15) { const d = Math.hypot(X, Y) || 1; X *= .95 / d; Y *= .95 / d } odch += Math.hypot(X, Y); for (const c of [X, Y]) no.push(zz(Math.max(-100, Math.min(100, Math.round(c / KROK_N)))) & 255) })
  ob.push({ id: o.id, n: o.n, la: o.la, g: o.g, mat: o.mat, str: o.str, gleb: o.gleb, nv: n, nt, q, ...(o.l != null ? { l: o.l } : {}), ...(o.w ? { w: 1 } : {}), ...(o.d ? { d: o.d } : {}) }); kontr.push([o, kol, odch / n])
}
while (sy.length % 3) sy.push(0); const syb = []; for (let i = 0; i < sy.length; i += 3) syb.push(sy[i] + sy[i + 1] * 5 + sy[i + 2] * 25)
const gz = a => zlib.gzipSync(Uint8Array.from(a), { level: 9, memLevel: 9 }), s = {}, waga = {}; const daj = (k, a) => { if (!a.length) a = [0]; const g = gz(a); waga[k] = g.length; s[k] = g.toString('base64') }
daj('sy', syb); daj('od', od); daj('pl', pl); daj('ph', ph); daj('no', no); kan.forEach((a, i) => daj(i < 3 ? 'a' + i : 'w' + (i - 3), a))
const J = { v: 2, pak: D.pak, ...(wlk ? { wl: 1 } : {}), ob, s }; fs.writeFileSync(wy, JSON.stringify(J))
const d = await rozpakuj(J, { plynnie: false }); let blad = 0, i = 0; if (d.idx.length !== d.obiekty.reduce((a, o) => a + o.t[1], 0)) throw Error('liczba trójkątów')
for (const [o, kol] of kontr) { const P = new Float32Array(B, o.p, o.nv * 3), w = d.obiekty[i++]; kol.forEach((x, k) => { for (let c = 0; c < 3; c++) blad = Math.max(blad, Math.abs(d.poz[(w.w[0] + k) * 3 + c] - P[x * 3 + c]) / o.krok) }) }
console.log(JSON.stringify({ pak: D.pak, kB: Math.round(fs.statSync(wy).size / 1024), punkty: d.n, trojkaty: d.idx.length / 3, zapisane: ob.reduce((a, o) => a + o.nv, 0), blad_kroku: +blad.toFixed(3), waga }))
if (blad > .51) throw Error('dekoder nie oddaje tych samych punktów')
