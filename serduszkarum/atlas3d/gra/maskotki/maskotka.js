// MASKOTKA gry „Spacer po przewodzie pokarmowym”: mały, okrągły futrzak z długimi oklapniętymi uszami, puszystym ogonem i chustą.
// Jeden plik, bez plików zewnętrznych; THREE przychodzi jako argument (ten sam co w grze).
//
// const m = maskotka(THREE, {jakosc:'telefon'|'tablet'|'komputer', chusta:0x…, oczy:'bursztyn'|'zielone', cien:true, plyn:0x…})
//   m.obj       Group: stopy w y=0, wysokość 1, przód −Z, prawa strona +X. Gra ustawia położenie, obrót i skalę.
//   m.krok(dt, we) → zdarzenia. we (wszystko nieobowiązkowe):
//     ruch 0–1, bieg bool (albo 0–1), skret −1…1 (+ = w prawo; gdy brak, liczony z obrotu obj), skok bool, spada bool, plyw bool, radosc bool  ← kontrakt
//     nurk bool, slizg bool, ciasno 0–1, zdziwienie bool, spij bool, patrzNa Vector3 w świecie | null, v (wysokości ciała na sekundę; bez niej z ruch/bieg)
//     wPowietrzu bool i vy (wys. ciała/s): podaj, gdy lot liczy gra. Samo vy też wystarczy: wtedy „w powietrzu” = skok || spada.
//       Bez wPowietrzu i vy maskotka podnosi się sama (wewnątrz obj). Najładniej: przy naciśnięciu skoku na ziemi podać skok:true, wPowietrzu:false
//       i nadać prędkość dopiero w klatce ze zdarzeniem wybij (przysiad z wyprzedzeniem trwa 0,11 s).
//     nurkuje i przeciska to inne nazwy nurk i ciasno. Prędkości liczone są z ruchu obj albo – gdy to świat przesuwa się pod maskotką – z v i vy.
//   zdarzenia: {wybij: 0 | 1 | 0.62…  (w tej klatce nadać prędkość w górę: m.skoki.v0*wybij), laduj: 0–1 (siła), krokL, krokP, otrzepuje, wys, stan}
//   m.predkosc {chod, bieg} – prędkości przyjmowane dla ruch/bieg, gdy nie ma v (można zmienić na własne); m.skoki {v0, g, opoznienie}
//   m.warstwy(n) – liczba powłok futra w locie (np. mniej, gdy brakuje klatek); m.trojkaty(); m.zwolnij(); m.kolory; m.cien (Mesh plamy cienia)
// Rysowania: futro 3, części gładkie 1, oczy 1, buzia 1, cień 1 (kropelki tylko przy otrzepywaniu i nurkowaniu). Futro jest półprzezroczyste
// na końcach: renderOrder 2; powierzchnia płynu powinna mieć renderOrder ≥ 5.

const JAKOSC = {
  telefon: { dlug: 0.88, warstw: 13, warstw2: 8, gl: 6, tu: 4, uch: [7, 8], og: [9, 7], ra: [5, 4], st: 2, no: 2, chu: [14, 4], oko: 22, detal: 0, tekst: 256 },
  tablet: { dlug: 0.95, warstw: 20, warstw2: 10, gl: 8, tu: 6, uch: [10, 8], og: [12, 9], ra: [8, 5], st: 4, no: 3, chu: [24, 6], oko: 24, detal: 1, tekst: 256 },
  komputer: { dlug: 1, warstw: 28, warstw2: 16, gl: 9, tu: 8, uch: [12, 9], og: [14, 10], ra: [9, 6], st: 4, no: 3, chu: [32, 7], oko: 32, detal: 1, tekst: 512 },
}
const KOL = { futro: 0xfad7a0, jasne: 0xfff7e8, grzbiet: 0xf0bd7c, konce: 0xf88d5e, lapki: 0xeeb27a, srodekUcha: 0xfcbfa6, poduszki: 0x8a5548, nos: 0x4a2b28, chusta: 0x1f9c93, chusta2: 0xfff1d6 }

// ───────── drobna matematyka ─────────
const TAU = Math.PI * 2, { sin, cos, abs, min, max, exp, sqrt, PI } = Math
const og = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x
const mix = (a, b, t) => a + (b - a) * t
const gl = (a, b, x) => { const t = og((x - a) / (b - a)); return t * t * (3 - 2 * t) }
const wsp = (dt, tau) => 1 - exp(-dt / tau)
const dzwon = (x, s) => exp(-x * x / (s * s))
const szum = (t, z = 0) => (sin(t * 0.73 + z * 5.1) + sin(t * 1.27 + z * 2.3) * 0.7 + sin(t * 0.31 + z * 9.7)) / 2.7
function losowe(z) { let s = z >>> 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }

// ───────── kości: wszystkie w spoczynku mają orientację zerową, liczy się tylko położenie ─────────
const K = { mied: 0, klat: 1, glow: 2, raL: 3, dlL: 4, raP: 5, dlP: 6, stL: 7, stP: 8, uchL: 9, uchP: 13, ogon: 17, chuL: 21, chuP: 24, czub: 27 }, NB = 29
const SP = { // spoczynek
  mied: [0, 0.27, 0], klat: [0, 0.40, 0], glow: [0, 0.49, 0],
  bark: [0.172, 0.405, -0.02], ramD: [0.46, -0.88, -0.08], ramL: 0.10, stopa: [0.098, 0.055, -0.02],
  ucho: [0.176, 0.866, 0.05], uchD: [0.5, -0.866, 0], uchL: 0.126, ogon: [0, 0.19, 0.165], ogD: [0, 0.35, 0.937], ogL: 0.105,
  wezel: [-0.112, 0.43, 0.172], chuD: [0.42, -0.88, 0.2], chuL: 0.075, czub: [0, 0.94, -0.07], czD: [0, 0.86, -0.51], czL: 0.045,
}
const GC = [0, 0.695, 0], GR = [0.288, 0.236, 0.262], TC = [0, 0.315, 0], TR = [0.2, 0.222, 0.18]
const OKO = { x: 0.122, y: 0.688, z: -0.244, rx: 0.080, ry: 0.093, wyp: 0.048, n: [0.36, 0.0, -0.93] }

// ───────── budowa siatek ─────────
function Zbior() { return { p: [], n: [], uv: [], kol: [], dl: [], cz: [], kk: [], ty: [], ix: [], ile: 0 } }
const norm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const kr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const od = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dod = (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s], il = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
function wierz(Z, p, n, uv, o) { Z.p.push(...p); Z.n.push(...n); Z.uv.push(...uv); Z.kol.push(...o.k); Z.dl.push(o.d ?? 0, o.ao ?? 1); Z.cz.push(...(o.c || [0, 0, 0])); Z.kk.push(...o.b); Z.ty.push(o.t ?? 0); return Z.ile++ }
// kula z sześcianu: równe trójkąty; f(kierunek) → punkt, w(punkt, normalna, kierunek) → cechy
function kula(Z, n, R, f, w, tile = 0.42) {
  const S = [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [0, 0, 1], [1, 0, 0]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [0, 1, 0], [1, 0, 0]]]
  S.forEach(([a, b, c], sc) => {
    const b0 = Z.ile
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
      const u = i / n * 2 - 1, v = j / n * 2 - 1, tu = Math.tan(u * PI / 4), tv = Math.tan(v * PI / 4)
      const d = norm([0, 1, 2].map(k => a[k] + b[k] * tu + c[k] * tv)), p = f(d)
      const t1 = norm(kr(d, abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0])), t2 = kr(d, t1), e = 0.04
      let N = norm(kr(od(f(norm(dod(d, t1, e))), f(norm(dod(d, t1, -e)))), od(f(norm(dod(d, t2, e))), f(norm(dod(d, t2, -e))))))
      if (il(N, d) < 0) N = N.map(x => -x)
      wierz(Z, p, N, [(u * R * PI / 4 + sc * 0.137) / tile, (v * R * PI / 4 + sc * 0.31) / tile], w(p, N, d))
    }
    const zwrot = il(kr(b, c), a) > 0
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const q = b0 + j * (n + 1) + i, r = q + 1, s = q + n + 1, t = s + 1; zwrot ? Z.ix.push(q, r, t, q, t, s) : Z.ix.push(q, t, r, q, s, t) }
  })
}
// rura zamknięta na końcach: os(t) punkt osi, kierunek D, boki A i B z promieniami prof(t) → [ra, rb]
function rura(Z, nu, nv, P0, D, dlug, A, prof, w, tile = 0.42) {
  const B = kr(D, A), obw = max(1, Math.round(TAU * max(...prof(0.6)) / tile)), pk = (u, t) => { const [ra, rb, wyp = 0] = prof(t), c = dod(P0, D, t * dlug + wyp); return dod(dod(c, A, cos(u) * ra), B, sin(u) * rb) }
  const b0 = Z.ile, T = j => { const x = j / nv; return mix(x, 0.5 - 0.5 * cos(PI * x), 0.72) }
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const u = i / nu * TAU, t = T(j), p = pk(u, t), e = 0.02
    let N; if (t < 0.004) N = D.map(x => -x); else if (t > 0.996) N = D.slice()
    else { N = norm(kr(od(pk(u + 0.05, t), pk(u - 0.05, t)), od(pk(u, min(1, t + e)), pk(u, max(0, t - e))))); if (il(N, dod(dod([0, 0, 0], A, cos(u)), B, sin(u))) < 0) N = N.map(x => -x) }
    wierz(Z, p, N, [i / nu * obw, t * dlug / tile], w(p, N, t, u))
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = b0 + j * (nu + 1) + i, r = q + 1, s = q + nu + 1, t = s + 1; if (j > 0) Z.ix.push(q, r, t); if (j < nv - 1) Z.ix.push(q, t, s) }
}
const lancuchWaga = (baza, n, t) => { const x = og(t * n - 0.5, 0, n - 1 - 1e-6), i = Math.floor(x); return [baza + i, baza + min(n - 1, i + 1), mix(x - i, gl(0, 1, x - i), 0.5)] }

function zbudujSiatki(THREE, J, KO) {
  const kol = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b] }, C = Object.fromEntries(Object.entries(KO).map(([k, v]) => [k, kol(v)])), mk = (a, b, t) => a.map((x, i) => mix(x, b[i], og(t)))
  // zacienienie w zagłębieniach (szyja, pod brodą, między nogami) z odległości do brył
  const bryly = [[GC, GR], [TC, TR], [[0.1, 0.05, -0.05], [0.07, 0.05, 0.1]], [[-0.1, 0.05, -0.05], [0.07, 0.05, 0.1]]]
  const wBryle = (p, i) => { const [c, r] = bryly[i], q = Math.hypot((p[0] - c[0]) / r[0], (p[1] - c[1]) / r[1], (p[2] - c[2]) / r[2]); return (q - 1) * min(...r) }
  const ao = (p, n, bez) => { let o = 0; for (const [d, w] of [[0.05, 0.5], [0.11, 0.32], [0.19, 0.18]]) { const q = dod(p, n, d); let m = d; bryly.forEach((_, i) => { if (i !== bez) m = min(m, wBryle(q, i)) }); m = min(m, q[1] + 0.03); o += w * og(1 - m / d) } return 1 - 0.75 * og(o) }

  // ── futro ──
  const F = Zbior(), F2 = Zbior()
  const glowa = d => {
    const pol = dzwon(abs(d[0]) - 0.70, 0.42) * dzwon(d[1] + 0.42, 0.42) * gl(0.75, -0.25, d[2]), pysk = d[2] < 0 ? dzwon(d[0], 0.27) * dzwon(d[1] + 0.36, 0.25) : 0
    const oczod = d[2] < 0 ? dzwon(abs(d[0]) - 0.42, 0.24) * dzwon(d[1] + 0.02, 0.3) : 0, k = 1 + 0.115 * pol + 0.20 * pysk - 0.06 * oczod
    return [GC[0] + d[0] * GR[0] * k, GC[1] + d[1] * GR[1] * (k - 0.05 * pol), GC[2] + d[2] * GR[2] * k]
  }
  const powierzchnia = (x, y) => { let a = x / GR[0], b = (y - GC[1]) / GR[1], p; for (let i = 0; i < 9; i++) { p = glowa([a, b, -sqrt(max(0.02, 1 - a * a - b * b))]); a += (x - p[0]) / GR[0] * 0.8; b += (y - p[1]) / GR[1] * 0.8 } return p[2] }
  kula(F, J.gl, 0.29, glowa, (p, n, d) => {
    const pysk = d[2] < 0 ? dzwon(d[0], 0.42) * dzwon(d[1] + 0.36, 0.34) : 0, pol = dzwon(abs(d[0]) - 0.72, 0.34) * dzwon(d[1] + 0.38, 0.4) * gl(0.6, -0.1, d[2])
    const okoD = min(...[-1, 1].map(s => Math.hypot((p[0] - s * OKO.x) / 0.1, (p[1] - OKO.y) / 0.115))), oko = d[2] < 0 ? 1 - gl(0.85, 1.75, okoD) : 0
    let k = mk(C.futro, C.grzbiet, 0.75 * gl(0.0, 1, d[2] * 0.75 + d[1] * 0.45)); k = mk(k, C.jasne, max(pysk * 1.1, gl(0.1, -0.75, d[1]) * gl(0.4, -0.5, d[2]) * 0.9)); k = mk(k, C.jasne, 0.35 * oko); k = mk(k, C.konce, 0.5 * dzwon(abs(d[0]) - 0.68, 0.17) * dzwon(d[1] + 0.38, 0.16) * (d[2] < 0 ? 1 : 0))
    const dl = mix(mix(0.082, 0.108, pol), 0.014, max(pysk, oko)) * (1 + 0.12 * gl(0.4, 1, d[1]))
    const c = [d[0] * 0.35, -0.55 + 0.35 * gl(0.5, 1, d[1]), 0.55]; if (d[2] < -0.2) c[2] = 0.25
    return { k, d: dl, c, b: [K.glow, K.klat, 0], ao: ao(p, n, 0) }
  })
  const tulow = d => { const dol = gl(0.35, -0.6, d[1]), zad = d[2] > 0 ? dzwon(d[1] + 0.45, 0.5) : 0, k = 1 + 0.07 * dol - 0.13 * gl(0.3, 1, d[1]); return [TC[0] + d[0] * TR[0] * k, TC[1] + d[1] * TR[1], TC[2] + d[2] * TR[2] * (k + 0.08 * zad)] }
  kula(F, J.tu, 0.21, tulow, (p, n, d) => {
    let k = mk(C.futro, C.grzbiet, 0.85 * gl(-0.1, 0.9, d[2])); k = mk(k, C.jasne, gl(0.62, 0.15, Math.hypot(d[0] * 1.0, (d[1] + 0.15) * 0.62)) * gl(-0.15, -0.6, d[2]))
    return { k, d: 0.078 * mix(1, 0.24, dzwon(p[1] - 0.445, 0.05)) * mix(1, 0.75, gl(-0.5, -1, d[1])), c: [0, -0.8, 0.15], b: [K.mied, K.klat, gl(0.24, 0.45, p[1])], ao: ao(p, n, 1) }
  })
  for (const s of [-1, 1]) {
    // uszy: długie, spłaszczone, szersze ku końcowi
    const D = [s * SP.uchD[0], SP.uchD[1], 0], P0 = [s * SP.ucho[0], SP.ucho[1], SP.ucho[2]], ul = SP.uchL * 4, fi = 0.66, UN = [cos(fi) * 0.866 * s, cos(fi) * 0.5, sin(fi)], UA = [-sin(fi) * 0.866 * s, -sin(fi) * 0.5, cos(fi)]
    rura(F2, J.uch[0], J.uch[1], dod(P0, D, -0.02), D, ul + 0.02, UA, t => { const k = sqrt(max(0, 1 - Math.pow(og((t - 0.62) / 0.38), 2.2))) * sqrt(og(t * 14)); return [mix(0.056, 0.088, gl(0, 0.62, t)) * k, mix(0.036, 0.032, t) * k] }, (p, n, t) => {
      const wew = gl(-0.1, -0.7, il(n, UN)), kon = gl(0.42, 0.92, t); let k = mk(C.futro, C.grzbiet, 0.95 - 0.35 * t); k = mk(k, C.konce, kon); k = mk(k, C.srodekUcha, wew * 0.75)
      return { k, d: mix(0.046, 0.013, wew) * (1 + 0.4 * kon), c: dod([0, 0, 0], D, 0.9), b: lancuchWaga(s < 0 ? K.uchL : K.uchP, 4, t), ao: mix(0.72, 1, gl(0, 0.3, t)) * mix(1, 0.8, wew) }
    })
    // łapki górne
    const RD = norm([s * SP.ramD[0], SP.ramD[1], SP.ramD[2]]), R0 = [s * SP.bark[0], SP.bark[1], SP.bark[2]]
    rura(F2, J.ra[0], J.ra[1], dod(R0, RD, -0.045), RD, 0.245, norm(kr(RD, [0, 0, 1])), t => { const k = sqrt(max(0, 1 - Math.pow(abs(t - 0.5) * 2, 3.4))); const r = mix(0.05, 0.057, gl(0.4, 0.8, t)) * k; return [r, r] }, (p, n, t) => {
      return { k: mk(C.futro, C.lapki, gl(0.45, 0.95, t)), d: mix(0.036, 0.022, gl(0.55, 0.95, t)), c: dod([0, 0, 0], RD, 0.8), b: [s < 0 ? K.raL : K.raP, s < 0 ? K.dlL : K.dlP, gl(0.42, 0.72, t)], ao: mix(0.7, 1, gl(0, 0.5, t)) }
    })
    // stopy i krótkie nogi
    kula(F2, J.st, 0.07, d => [s * 0.098 + d[0] * 0.067 * (1 + 0.12 * gl(0, -1, d[2])), 0.05 + d[1] * 0.048 * (d[1] < 0 ? 0.92 : 1), -0.045 + d[2] * 0.103], (p, n, d) => ({ k: mk(C.lapki, C.futro, gl(0.1, 0.9, d[1]) * 0.6), d: 0.026 * mix(1, 0.2, gl(-0.35, -0.8, d[1])), c: [0, -0.4, -0.4], b: [s < 0 ? K.stL : K.stP, K.mied, 0], ao: mix(0.62, 1, gl(0.0, 0.09, p[1])) }))
    kula(F2, J.no, 0.085, d => [s * 0.102 + d[0] * 0.082, 0.155 + d[1] * 0.1, 0.0 + d[2] * 0.09], (p, n, d) => ({ k: mk(C.futro, C.grzbiet, 0.6 * gl(0, 1, d[2])), d: 0.036, c: [0, -0.8, 0], b: [s < 0 ? K.stL : K.stP, K.mied, gl(0.075, 0.2, p[1])], ao: ao(p, n, 1) * 0.92 }))
  }
  // ogon: puszysta kita
  rura(F, J.og[0], J.og[1], dod(SP.ogon, SP.ogD, -0.03), SP.ogD, SP.ogL * 4 + 0.05, [1, 0, 0], t => { const r = mix(0.032, 0.085, gl(0.02, 0.6, t)) * sqrt(max(0, 1 - Math.pow(og((t - 0.55) / 0.45), 2.4))) * sqrt(og(t * 12)); return [r, r] }, (p, n, t) => {
    let k = mk(C.grzbiet, C.futro, gl(0.1, 0.5, t)); k = mk(k, C.konce, gl(0.5, 0.86, t)); return { k, d: mix(0.045, 0.088, gl(0.1, 0.55, t)), c: dod([0, 0, 0], SP.ogD, 0.95), b: lancuchWaga(K.ogon, 4, t), ao: mix(0.7, 1, gl(0, 0.25, t)) }
  })
  // czubek na głowie
  rura(F, 5, 3, dod(SP.czub, SP.czD, -0.03), SP.czD, 0.115, [1, 0, 0], t => { const r = 0.03 * sqrt(max(0, 1 - t * t)) * sqrt(og(t * 9)); return [r, r] }, (p, n, t) => ({ k: mk(C.futro, C.jasne, t * 0.7), d: 0.06, c: dod([0, 0, 0], SP.czD, 1.5), b: lancuchWaga(K.czub, 2, t), ao: 1 }))

  // ── części gładkie: nos, poduszki, chusta (typ: 0 błyszczące, 1 matowe, 2 tkanina) ──
  const G = Zbior(), st = J.detal ? 6 : 5
  const elip = (c, r, k, b, t, nu = 8, nv = 5, D = [0, 0, -1], pol = false) => rura(G, nu, nv, dod(c, D, pol ? 0 : -r[2]), D, r[2] * (pol ? 1 : 2), abs(D[1]) > 0.9 ? [1, 0, 0] : norm(kr([0, 1, 0], D)), x => { const q = pol ? sqrt(max(0, 1 - x * x)) : sqrt(max(0, 1 - (2 * x - 1) ** 2)); return [r[0] * q, r[1] * q] }, () => ({ k, b, t, ao: 1 }), 1)
  const nosP = [0, 0.6365, powierzchnia(0, 0.6365) - 0.010]
  rura(G, J.detal ? 14 : 10, J.detal ? 7 : 5, dod(nosP, [0, 0, 1], 0.012), [0, 0, -1], 0.04, [1, 0, 0], t => { const q = sqrt(max(0, 1 - (2 * t - 1) ** 2)); return [0.034 * q, 0.0235 * q] }, () => ({ k: C.nos, b: [K.glow, K.glow, 0], t: 0, ao: 1 }), 1)
  for (let i = 0; i < G.ile; i++) { const y = G.p[i * 3 + 1] - nosP[1]; G.p[i * 3] *= y < 0 ? 1 + y * 17 : 1; if (y > 0) G.p[i * 3 + 1] -= y * 0.15 } // zaokrąglony trójkącik
  for (const s of [-1, 1]) {
    const b = [s < 0 ? K.stL : K.stP, 0, 0], h = s < 0 ? K.dlL : K.dlP, dl = [0, -1, 0]
    elip([s * 0.098, 0.009, -0.02], [0.036, 0.036, 0.012], C.poduszki, b, 1, st + 2, 2, dl, true)
    for (const [x, z] of J.detal ? [[-0.043, -0.085], [-0.015, -0.115], [0.015, -0.115], [0.043, -0.085]] : [[-0.036, -0.092], [0, -0.115], [0.036, -0.092]]) elip([s * 0.098 + x, 0.012, z], [0.0145, 0.017, 0.012], C.poduszki, b, 1, st, 2, dl, true)
    const RD = norm([s * SP.ramD[0], SP.ramD[1], SP.ramD[2]]), dc = dod([s * SP.bark[0], SP.bark[1], SP.bark[2]], RD, 0.158), wd = norm([-s * 0.25, 0.1, 1])
    elip(dod(dc, wd, 0.053), [0.023, 0.021, 0.011], C.poduszki, [h, 0, 0], 1, 7, 2, wd, true)
    if (J.detal) for (const [a, c] of [[-0.024, 0.026], [0, 0.034], [0.024, 0.026]]) elip(dod(dod(dod(dc, wd, 0.049), RD, c), norm(kr(RD, wd)), a), [0.0095, 0.0095, 0.012], C.poduszki, [h, 0, 0], 1, 5, 2, wd, true)
  }
  // chusta: wałek wokół szyi, trójkąt z przodu, węzeł i dwa końce z tyłu
  { const [nu, nv] = J.chu, b0 = G.ile, R = [0.196, 0.18]
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      const u = i / nu * TAU, w = j / nv * TAU, przod = -cos(u), c = [sin(u) * R[0], 0.448 - 0.02 * (1 - przod) * 0.5 - 0.012 * przod, cos(u) * R[1] * 1.03], r = 0.031 + 0.004 * sin(u * 5 + 1) + 0.002 * sin(u * 11), n = norm([sin(u) * cos(w), sin(w) * 1.0, cos(u) * cos(w)])
      wierz(G, [c[0] + sin(u) * cos(w) * r * 0.85, c[1] + sin(w) * r * 1.18, c[2] + cos(u) * cos(w) * r * 0.85], n, [i / nu * 9, j / nv * 1.5 + 0.25], { k: C.chusta, b: [K.klat, 0, 0], t: 2, ao: mix(1, 0.6, gl(0.2, 1, sin(w))) })
    }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const q = b0 + i * (nv + 1) + j, r = q + nv + 1; G.ix.push(q, r, r + 1, q, r + 1, q + 1) }
    // trójkąt na piersi
    const m = J.detal ? 8 : 4, b1 = G.ile
    for (let j = 0; j <= m; j++) for (let i = 0; i <= m; i++) {
      const v = j / m, u = (i / m * 2 - 1), sz = 0.158 * (1 - v * 0.93), x = u * sz, y = 0.437 - 0.135 * v + 0.012 * u * u * (1 - v), vz = Math.pow(v, 0.6), z = -mix(0.200, 0.236, vz) * sqrt(max(0, 1 - (x / mix(0.206, 0.27, vz)) ** 2)) - 0.006
      wierz(G, [x, y, z], norm([x * 3.4, 0.12, -1]), [u * sz * 9 + 0.5, (1 - v) * 1.2], { k: C.chusta, b: [K.klat, K.mied, 0.25 * v], t: 2 + min(1, min(1 - abs(u), 1 - v) * 0) , ao: mix(0.7, 1, gl(0, 0.35, v)) })
    }
    for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) { const q = b1 + j * (m + 1) + i, r = q + m + 1; G.ix.push(q, q + 1, r + 1, q, r + 1, r) }
    elip(dod(SP.wezel, [0, 0, 1], 0.012), [0.034, 0.029, 0.026], C.chusta, [K.klat, 0, 0], 2, J.detal ? 10 : 7, J.detal ? 6 : 4, [0, 0, 1])
    for (const s of [-1, 1]) {
      const D = norm([s * SP.chuD[0], SP.chuD[1], SP.chuD[2]]), A = norm(kr(D, [0, 0, 1])), nk = J.detal ? 6 : 4, b2 = G.ile
      for (let j = 0; j <= nk; j++) for (let i = 0; i <= 2; i++) {
        const t = j / nk, u = i - 1, sz = mix(0.016, 0.056, gl(0, 0.8, t)), p = dod(dod(SP.wezel, D, t * SP.chuL * 3 - (i === 1 ? 0 : 0) + (abs(u) * -0.022 * gl(0.6, 1, t))), A, u * sz)
        p[2] += 0.02 + 0.012 * (1 - u * u) * (1 - t * 0.4); wierz(G, p, norm([u * 0.5 * s * 0, 0.1, 1]), [u * 0.6, t * 2], { k: C.chusta, b: lancuchWaga(s < 0 ? K.chuL : K.chuP, 3, t), t: 3, ao: mix(0.75, 1, t) })
      }
      for (let j = 0; j < nk; j++) for (let i = 0; i < 2; i++) { const q = b2 + j * 3 + i, r = q + 3; G.ix.push(q, r + 1, r, q, q + 1, r + 1) }
    }
  }
  // ── oczy ──
  const O = Zbior(), no = J.oko, pier = J.detal ? 6 : 2
  for (const s of [-1, 1]) {
    const N = norm([s * OKO.n[0], OKO.n[1], OKO.n[2]]), X = norm(kr(N, [0, 1, 0])).map(x => -x * 1), Y = kr(X, N).map(x => -x), c = [s * OKO.x, OKO.y, OKO.z], b0 = O.ile
    const Y2 = Y[1] < 0 ? Y.map(x => -x) : Y, X2 = X[0] < 0 ? X.map(x => -x) : X
    const pk = (r, a) => dod(dod(dod(c, X2, cos(a) * r * OKO.rx), Y2, sin(a) * r * OKO.ry), N, OKO.wyp * sqrt(max(0, 1 - r * r * 0.92)) - 0.012 - 0.026 * max(0, cos(a) * r * s) ** 2)
    const nn = (r, a) => norm(dod(dod(dod([0, 0, 0], X2, cos(a) * r * 0.62), Y2, sin(a) * r * 0.62), N, sqrt(max(0.02, 1 - r * r * 0.6))))
    wierz(O, pk(0, 0), N, [0, 0], { k: [s, 0, 0], b: [K.glow, 0, 0] })
    for (let j = 1; j <= pier; j++) for (let i = 0; i < no; i++) { const r = Math.pow(j / pier, 0.8), a = i / no * TAU; wierz(O, pk(r, a), nn(r, a), [cos(a) * r, sin(a) * r], { k: [s, 0, 0], b: [K.glow, 0, 0] }) }
    for (let i = 0; i < no; i++) { const i2 = (i + 1) % no; O.ix.push(b0, b0 + 1 + i2, b0 + 1 + i); for (let j = 1; j < pier; j++) { const q = b0 + 1 + (j - 1) * no + i, q2 = b0 + 1 + (j - 1) * no + i2; O.ix.push(q, q2, q2 + no, q, q2 + no, q + no) } }
  }
  // ── buzia: łatka na pyszczku ──
  const U = Zbior(), mb = J.detal ? 8 : 6
  for (let j = 0; j <= 4; j++) for (let i = 0; i <= mb; i++) { const u = i / mb * 2 - 1, v = j / 4 * 2 - 1, x = u * 0.085, y = 0.583 + v * 0.055; wierz(U, [x, y, powierzchnia(x, y) - 0.0165], norm([x * 6, 0, -1]), [u, v], { k: [1, 1, 1], b: [K.glow, 0, 0] }) }
  for (let j = 0; j < 4; j++) for (let i = 0; i < mb; i++) { const q = j * (mb + 1) + i, r = q + mb + 1; U.ix.push(q, r, r + 1, q, r + 1, q + 1) }
  const geo = (Z, inst) => { const g = inst ? new THREE.InstancedBufferGeometry() : new THREE.BufferGeometry(), a = (n, t, k) => g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(t), k)); a('position', Z.p, 3); a('normal', Z.n, 3); a('uv', Z.uv, 2); a('aKol', Z.kol, 3); a('aDl', Z.dl, 2); a('aCzes', Z.cz, 3); a('aKosc', Z.kk, 3); a('aTyp', Z.ty, 1); g.setIndex(Z.ix); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.6, 0), 1.6); return g }
  const gf = geo(F, true), gf2 = geo(F2, true); gf.instanceCount = J.warstw; gf2.instanceCount = J.warstw2 - 1; const gs = new THREE.InstancedBufferGeometry(); for (const n in gf2.attributes) gs.setAttribute(n, gf2.attributes[n]); gs.setIndex(gf2.index); gs.boundingSphere = gf2.boundingSphere; gs.instanceCount = 1
  return { futro: gf, futro2: gf2, skora: gs, gladkie: geo(G), oczy: geo(O), buzia: geo(U), tri: { futro: F.ix.length / 3, futro2: F2.ix.length / 3, reszta: (G.ix.length + O.ix.length + U.ix.length) / 3 } }
}

// ───────── tekstura włosów: R wysokość włosa, G odcień, B kępki, A drobny szum ─────────
function teksturaWlosow(THREE, N) {
  const los = losowe(77), d = new Uint8Array(N * N * 4), H = new Float32Array(N * N), O = new Float32Array(N * N), ile = 46, kom = N / ile
  for (let j = 0; j < ile; j++) for (let i = 0; i < ile; i++) {
    const x = (i + 0.5 + (los() - 0.5) * 0.95) * kom, y = (j + 0.5 + (los() - 0.5) * 0.95) * kom, h = 0.5 + 0.5 * los(), od = los(), r = kom * (0.95 + 0.35 * los()), R = Math.ceil(r)
    for (let b = -R; b <= R; b++) for (let a = -R; a <= R; a++) { const X = Math.floor(x) + a, Y = Math.floor(y) + b, q = Math.hypot(X + 0.5 - x, Y + 0.5 - y) / r; if (q >= 1) continue; const k = ((Y % N + N) % N) * N + (X % N + N) % N, t = h * (1 - Math.pow(q, 1.1)); if (t > H[k]) { H[k] = t; O[k] = od } }
  }
  const KE = 5, kp = []; for (let j = 0; j < KE; j++) for (let i = 0; i < KE; i++) kp.push([(i + los()) / KE, (j + los()) / KE, los()])
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const k = y * N + x; let m = 9, m2 = 9; for (const [a, b] of kp) { let u = abs(x / N - a), v = abs(y / N - b); u = min(u, 1 - u); v = min(v, 1 - v); const q = Math.hypot(u, v) * KE; if (q < m) { m2 = m; m = q } else if (q < m2) m2 = q }
    d[k * 4] = 255 * og(H[k]); d[k * 4 + 1] = 255 * O[k]; d[k * 4 + 2] = 255 * og(1 - m * 0.95); d[k * 4 + 3] = 255 * los()
  }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t
}

// ───────── cieniowanie ─────────
const GL_KOSCI = /* glsl */`
uniform mat4 uK[${NB}];
attribute vec3 aKosc; attribute vec3 aKol; attribute vec2 aDl; attribute vec3 aCzes; attribute float aTyp;
mat4 kosc(){ return uK[int(aKosc.x+.5)]*(1.-aKosc.z)+uK[int(aKosc.y+.5)]*aKosc.z; }
`
const GL_SWIATLO = /* glsl */`
#include <common>
#include <lights_pars_begin>
uniform float uObrys;
varying vec3 vPoz; // w układzie kamery
// miękkie światło: rozproszone z zawinięciem w (0–1); tyl – prześwit od tyłu
vec3 oswietl(vec3 N, vec3 V, float w, out vec3 tyl, out vec3 odb, float gladk){
  vec3 irr = ambientLightColor; tyl = vec3(0.); odb = vec3(0.);
  #if NUM_HEMI_LIGHTS > 0
  for(int i=0;i<NUM_HEMI_LIGHTS;i++) irr += getHemisphereLightIrradiance(hemisphereLights[i], N);
  #endif
  #if NUM_DIR_LIGHTS > 0
  for(int i=0;i<NUM_DIR_LIGHTS;i++){ vec3 L=directionalLights[i].direction; vec3 c=directionalLights[i].color; float d=saturate((dot(N,L)+w)/(1.+w)); irr += c*d*mix(1.,d,.35);
    tyl += c*pow(saturate(dot(V,-L)*.6+.4),3.); vec3 H=normalize(L+V); odb += c*pow(saturate(dot(N,H)),gladk)*saturate(dot(N,L)*4.); }
  #endif
  #if NUM_POINT_LIGHTS > 0
  for(int i=0;i<NUM_POINT_LIGHTS;i++){ IncidentLight l; getPointLightInfo(pointLights[i], vPoz, l); float d=saturate((dot(N,l.direction)+w)/(1.+w)); irr += l.color*d; tyl += l.color*pow(saturate(dot(V,-l.direction)*.6+.4),3.); vec3 H=normalize(l.direction+V); odb += l.color*pow(saturate(dot(N,H)),gladk); }
  #endif
  return irr*RECIPROCAL_PI;
}
`
const GL_KON = /* glsl */`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
`
const FUTRO_V = /* glsl */`
${GL_KOSCI}
uniform float uWarstw, uOd, uDlug, uOpad, uMokre, uPuch; uniform vec3 uBez[${NB}];
varying vec2 vUv; varying vec3 vKol, vN, vR, vPoz; varying float vH, vAo, vGl;
#include <fog_pars_vertex>
void main(){
  float h = (float(gl_InstanceID)+uOd)/max(1.,uWarstw-1.); h = pow(h,.9);
  mat4 M = kosc(); mat3 R = mat3(M);
  vec3 n = normalize(R*normal), p = (M*vec4(position,1.)).xyz;
  vec3 b = uBez[int(aKosc.x+.5)]*(1.-aKosc.z)+uBez[int(aKosc.y+.5)]*aKosc.z;
  float ogon = step(16.5,aKosc.x)*step(aKosc.x,20.5);
  float L = aDl.x*uDlug*(1.+uPuch*(.25+.9*ogon));
  vec3 giecie = R*aCzes*(.75+.5*uMokre)+b+vec3(0.,-uOpad-.5*uMokre,0.);
  vec3 kier = normalize(n+giecie*h);
  p += kier*(h*L);
  vec4 mvPosition = modelViewMatrix*vec4(p,1.);
  gl_Position = projectionMatrix*mvPosition;
  vPoz = mvPosition.xyz; vN = normalMatrix*normalize(n+giecie*.22*h); vUv = uv; vKol = aKol; vH = h; vAo = aDl.y; vR = position; vGl = step(1.5,aKosc.x)*step(aKosc.x,2.5);
  #include <fog_vertex>
}`
const FUTRO_F = /* glsl */`
${GL_SWIATLO}
#include <fog_pars_fragment>
uniform sampler2D uWlos; uniform float uMokre, uWarstw, uGest;
varying vec2 vUv; varying vec3 vKol, vN, vR; varying float vH, vAo, vGl;
void main(){
  vec4 t = texture2D(uWlos, vUv);
  vec4 t2 = texture2D(uWlos, vUv*vec2(.37,.41)+.23);
  float szu = fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  float h = vH, kep = mix(t2.b, t.b, .45);
  float mo = 1.; float wys = mix(t.r*(.60+.62*kep), t.r*(.25+.7*kep)+.42*kep-.06, uMokre*.8);
  if(vGl>.5 && vR.z<0.){ float d = min(length((vR.xy-vec2(${OKO.x},${OKO.y}))/vec2(${(OKO.rx * 1.02).toFixed(4)},${(OKO.ry * 1.02).toFixed(4)})), length((vR.xy-vec2(-${OKO.x},${OKO.y}))/vec2(${(OKO.rx * 1.02).toFixed(4)},${(OKO.ry * 1.02).toFixed(4)}))); mo = smoothstep(.9,1.25,d); wys *= mo; }
  float px = length(fwidth(vUv))*30., sz = .05+.5/uWarstw+.16*min(px,1.4);
  float nw = abs(dot(normalize(vN),normalize(vPoz))); sz += .22*(1.-nw)*(1.-nw);
  float hs = h+szu*1.5/uWarstw, a = h<.001 ? 1. : smoothstep(hs-sz, hs+sz, wys*uGest);
  a = max(a, .62*(1.-h)*smoothstep(.55,.0,nw)*mo); // mgiełka między włosami na obrzeżu
  a *= 1.-.55*h*h;
  a *= mix(1., smoothstep(.0,.5,nw+.12), .75*h);
  if(a<.26) discard;
  vec3 V = normalize(-vPoz), N = normalize(vN);
  float nv = saturate(dot(N,V));
  vec3 tyl, odb; vec3 irr = oswietl(N, V, .55, tyl, odb, 14.);
  // korzenie ciemniejsze i cieplejsze, końce jasne
  float glab = mix(.52+.10*nv, 1., smoothstep(0.,.8,h))*mix(.88,1.05,kep); glab = mix(.92,glab,mo);
  vec3 k = vKol; k = mix(k*k*1.02, k, .35+.65*h); k *= .93+.14*t.g; k *= mix(1.,.55,uMokre*(.5+.5*(1.-kep)));
  vec3 c = k*irr*glab*mix(1.,vAo,.95);
  float brzeg = pow(1.-nv, 2.2)*(.25+.75*h);
  c += k*tyl*RECIPROCAL_PI*brzeg*.85*mix(.5,1.,vAo);
  c += mix(k,vec3(1.),.35)*irr*brzeg*uObrys*mix(.35,1.,vAo);
  c += odb*RECIPROCAL_PI*(.05+.5*uMokre*t.r)*h*vAo;
  gl_FragColor = vec4(c, a);
${GL_KON}
}`
const GLADKIE_V = /* glsl */`
${GL_KOSCI}
varying vec2 vUv; varying vec3 vKol, vN, vPoz; varying float vAo, vTyp;
#include <fog_pars_vertex>
void main(){ mat4 M=kosc(); vec4 mvPosition=modelViewMatrix*M*vec4(position,1.); gl_Position=projectionMatrix*mvPosition; vPoz=mvPosition.xyz; vN=normalMatrix*(mat3(M)*normal); vUv=uv; vKol=aKol; vAo=aDl.y; vTyp=aTyp;
  #include <fog_vertex>
}`
const GLADKIE_F = /* glsl */`
${GL_SWIATLO}
#include <fog_pars_fragment>
uniform vec3 uChusta2; uniform float uMokre;
varying vec2 vUv; varying vec3 vKol, vN; varying float vAo, vTyp;
void main(){
  vec3 V=normalize(-vPoz), N=normalize(vN)*(gl_FrontFacing?1.:-1.), k=vKol; float tk=step(1.5,vTyp);
  if(tk>.5){ // tkanina: splot i drobne kropki
    vec2 g=vUv*2.2; g.x+=.5*mod(floor(g.y),2.); vec2 q=fract(g)-.5; float aa=fwidth(g.y)+.02; k=mix(k,uChusta2,(1.-smoothstep(.17-aa,.17+aa,length(q)))*.92);
    k*=.94+.06*sin(vUv.x*70.)*sin(vUv.y*70.)*(1.-saturate(fwidth(vUv.x)*22.)); if(vTyp>2.5) k=mix(k,uChusta2,smoothstep(1.74-aa,1.74+aa,vUv.y)); }
  vec3 tyl, odb; float gl=mix(mix(46.,12.,step(.5,vTyp)),6.,tk); vec3 irr=oswietl(N,V,mix(.35,.45,tk),tyl,odb,gl);
  float br=pow(1.-saturate(dot(N,V)),3.);
  vec3 c=k*irr*vAo*mix(1.,.8,uMokre*tk)+odb*RECIPROCAL_PI*mix(mix(.55,.10,step(.5,vTyp)),.03+.12*uMokre,tk)+irr*br*mix(.22,.5*uObrys,tk)*mix(vec3(1.),k+.25,tk);
  gl_FragColor=vec4(c,1.);
${GL_KON}
}`
const OCZY_V = GLADKIE_V
const OCZY_F = /* glsl */`
${GL_SWIATLO}
#include <fog_pars_fragment>
uniform sampler2D uWlos; uniform vec4 uLid; uniform vec2 uWzrok; uniform vec2 uZren; uniform vec3 uTecz1, uTecz2, uPow; uniform float uCzas;
varying vec2 vUv; varying vec3 vKol, vN; varying float vAo, vTyp;
void main(){
  vec2 q=vUv; float s=vKol.x, r=length(q), aa=fwidth(q.y)+.004; q.x*=1.; vec3 V=normalize(-vPoz), N=normalize(vN);
  float lg=s<0.?uLid.x:uLid.z, ld=s<0.?uLid.y:uLid.w;
  // białko, tęczówka, źrenica
  vec2 g=q-uWzrok*vec2(.20,.18); g.x-=-s*.035; float ri=length(g*vec2(1.03,.97)), kat=atan(g.y,g.x);
  vec3 c=mix(vec3(.98,.93,.86),vec3(.80,.66,.56),smoothstep(.75,1.,r));
  float prom=.5+.5*sin(kat*23.+sin(kat*7.)*2.); vec3 te=mix(uTecz2,uTecz1,smoothstep(-.55,.62,g.y+.12*prom*ri)); te*=.86+.28*prom*smoothstep(.3,.7,ri);
  te=mix(te,uTecz2*1.35,smoothstep(.5,.0,length(g-vec2(0.,-.46)))*.75);
  te*=mix(1.,.28,smoothstep(.76,.95,ri)); float R=.955; c=mix(c,te,1.-smoothstep(R-aa*1.5,R+aa*1.5,ri));
  float rz=.58*uZren.x; c=mix(c,vec3(.035,.018,.02),1.-smoothstep(rz-.05,rz+.035,ri));
  c*=mix(.52,1.,smoothstep(.95,.1,q.y)); c*=mix(1.,.45,smoothstep(.86,1.,r));
  vec3 tyl, odb; vec3 irr=oswietl(N,V,.7,tyl,odb,60.); vec3 j=irr*.55+vec3(dot(irr,vec3(.333)))*.45; c*=max(j*1.25,vec3(.24));
  // odbicia światła – stałe, dzięki nim oko żyje
  float lum=max(dot(irr,vec3(.333)),.35); vec2 o1=q-vec2(-.27,.37), o2=q-vec2(.30,-.30); 
  float b1=1.-smoothstep(.17,.17+aa*2.+.03,length(o1*vec2(1.,.86))), b2=1.-smoothstep(.07,.07+aa*2.+.03,length(o2)), b3=smoothstep(.62,.74,r)*(1.-smoothstep(.78,.86,r))*smoothstep(.25,.95,-q.y);
  c+=vec3(1.,.97,.92)*lum*(b1*1.5+b2*.85)+uTecz2*lum*b3*.55;
  // powieki: górna i dolna spotykają się na łuku; uśmiechnięte oczy zamykają się w „∩”, śpiące w „∪”
  float zam=mix(-.34+.42*q.x*q.x, .20-.62*q.x*q.x, ld), gorna=mix(1.22-.12*q.x*s, zam, lg)-(2.6*q.x*q.x-.45+1.5*q.x*s)*lg*(1.-lg), dolna=mix(-1.25,zam-.02,max(ld,smoothstep(.72,1.,lg)));
  float pow=max(smoothstep(gorna-aa,gorna+aa,q.y), 1.-smoothstep(dolna-aa,dolna+aa,q.y));
  float cien=smoothstep(gorna-.30,gorna,q.y)*.42*step(.02,lg); c*=1.-cien;
  vec4 fw=texture2D(uWlos,vUv*vec2(.26,.22)+.1); vec3 kp=uPow*irr*mix(.86,1.04,smoothstep(1.,.3,r))*(.74+.42*fw.r+.12*fw.b);
  c=mix(c,kp,pow);
  float kre=max((1.-smoothstep(.045,.045+aa*1.5,abs(q.y-gorna)))*smoothstep(.0,.12,lg+.10), (1.-smoothstep(.035,.035+aa*1.5,abs(q.y-dolna)))*smoothstep(.12,.5,ld));
  kre=max(kre,smoothstep(.915,.955,r)*(1.-pow*.9)); c=mix(c,vec3(.10,.045,.035)*max(lum,.4),kre*.94);
  gl_FragColor=vec4(c,1.);
${GL_KON}
}`
const BUZIA_F = /* glsl */`
${GL_SWIATLO}
#include <fog_pars_fragment>
uniform vec3 uBuzia; // uśmiech −1…1, otwarcie 0–1, zaokrąglenie 0–1
varying vec2 vUv; varying vec3 vKol, vN; varying float vAo, vTyp;
void main(){
  vec2 q=vUv; float us=uBuzia.x, ot=uBuzia.y, okr=uBuzia.z, x=abs(q.x), aa=fwidth(q.y)+.01;
  float sz=mix(mix(.52,.66,ot),.30,okr); float g=.24-.17*(1.-exp(-x*x*30.))*(1.-ot)+us*1.55*x*x; // łuk z „ω” pośrodku
  float d=g-ot*mix(.95,1.05,okr)*sqrt(max(0.,1.-(x*x)/(sz*sz)));
  if(okr>.01) g+=okr*ot*.18*sqrt(max(0.,1.-(x*x)/(sz*sz)));
  float kraj=1.-smoothstep(sz-.03,sz+.03,x), linia=(1.-smoothstep(.055,.055+aa*1.3,abs(q.y-g)*(1.-.35*us*x)))*kraj;
  float srod=smoothstep(d-aa,d+aa,q.y)*(1.-smoothstep(g-aa,g+aa,q.y))*kraj*step(.03,ot);
  float obw=(1.-smoothstep(.04,.04+aa*1.3,abs(q.y-d)))*kraj*step(.03,ot);
  float rynna=(1.-smoothstep(.022,.022+aa,x))*step(g,q.y)*(1.-smoothstep(.62,.7,q.y))*(1.-ot);
  float a=max(max(linia,srod),max(obw,rynna*.8)); if(a<.02) discard;
  vec3 V=normalize(-vPoz), tyl, odb, irr=oswietl(normalize(vN),V,.6,tyl,odb,20.);
  vec3 c=vec3(.16,.07,.06); vec3 w=mix(vec3(.30,.07,.08),vec3(.90,.38,.38),smoothstep(.34,.18,length((q-vec2(0.,d+.02))*vec2(.62,.9)))); c=mix(c,w,srod*(1.-max(linia,obw)*.9));
  gl_FragColor=vec4(c*irr*1.05,a);
${GL_KON}
}`

// ───────── łańcuch sprężyn (ucho, ogon, chusta, czubek) ─────────
class Lancuch {
  constructor(T, o) { // o: {kosc, n, P0, D, dl, spocz:[katy…], os, k:[…], tlum, graw, wiatr, prom}
    Object.assign(this, o); this.x = []; this.v = []; this.q = []; for (let i = 0; i < o.n; i++) { this.x.push(new T.Vector3()); this.v.push(new T.Vector3()); this.q.push(new T.Quaternion()) } this.nowy = true; this.wp = new T.Vector3(); this.Dv = new T.Vector3(...o.D); this.dod = new Float32Array(o.n); this.bok = new Float32Array(o.n)
  }
}

export function maskotka(THREE, opcje = {}) {
  const T = THREE, autoJ = () => { try { return matchMedia('(pointer:coarse)').matches ? (min(innerWidth, innerHeight) < 600 ? 'telefon' : 'tablet') : 'komputer' } catch (e) { return 'telefon' } }
  const jn = JAKOSC[opcje.jakosc] ? opcje.jakosc : autoJ(), J = { ...JAKOSC[jn] }, KO = { ...KOL, ...(opcje.kolory || {}) }
  if (opcje.chusta != null) KO.chusta = opcje.chusta
  const V3 = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Q = () => new T.Quaternion(), los = losowe(opcje.ziarno ?? 4242), kv = h => { const c = new T.Color(h); return V3(c.r, c.g, c.b) }
  const siatki = zbudujSiatki(T, J, KO), wlos = teksturaWlosow(T, J.tekst)

  // wspólne dane dla karty graficznej
  const kosciGl = new Float32Array(NB * 16), bezGl = new Float32Array(NB * 3), W = { value: kosciGl }
  for (let i = 0; i < NB; i++) for (const j of [0, 5, 10, 15]) kosciGl[i * 16 + j] = 1
  const U = { uK: W, uBez: { value: bezGl }, uWlos: { value: wlos }, uWarstw: { value: J.warstw }, uOd: { value: 0 }, uDlug: { value: J.dlug }, uOpad: { value: 0.32 }, uMokre: { value: 0 }, uPuch: { value: 0 }, uGest: { value: 1.12 }, uObrys: { value: opcje.obrys ?? 0.55 }, uChusta2: { value: kv(KO.chusta2) }, uLid: { value: new T.Vector4() }, uWzrok: { value: new T.Vector2() }, uZren: { value: new T.Vector2(1, 1) }, uPow: { value: kv(0xf9e2ba) }, uBuzia: { value: V3(0.6, 0, 0) }, uCzas: { value: 0 },
    uTecz1: { value: kv(opcje.oczy === 'zielone' ? 0x2f5d2a : 0x8a3f0a) }, uTecz2: { value: kv(opcje.oczy === 'zielone' ? 0xa9d24a : 0xffb52e) } }
  const mat = (vs, fs, o = {}) => { const m = new T.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, lights: true, fog: true, ...o }); m.uniforms = { ...T.UniformsUtils.merge([T.UniformsLib.lights, T.UniformsLib.fog]), ...U }; return m }
  const mf = mat(FUTRO_V, FUTRO_F, { transparent: true, depthWrite: true }), mf2 = mat(FUTRO_V, FUTRO_F, { transparent: true, depthWrite: true }), mg = mat(GLADKIE_V, GLADKIE_F, { side: T.DoubleSide }), mo = mat(OCZY_V, OCZY_F), mb = mat(GLADKIE_V, BUZIA_F, { transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })
  const ms = mat(FUTRO_V, FUTRO_F); mf2.uniforms.uWarstw = { value: J.warstw2 }; mf2.uniforms.uOd = { value: 1 }
  const obj = new T.Group(); obj.name = 'maskotka'
  const S = [[siatki.gladkie, mg, 1], [siatki.oczy, mo, 1], [siatki.skora, ms, 1], [siatki.futro, mf, 2], [siatki.futro2, mf2, 2.5], [siatki.buzia, mb, 3]].map(([g, m, r]) => { const s = new T.Mesh(g, m); s.renderOrder = r; s.frustumCulled = false; obj.add(s); return s })
  // plama cienia pod stopami
  const cien = new T.Mesh(new T.CircleGeometry(0.42, 20), new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, uniforms: { uMoc: { value: 0.4 }, uKol: { value: kv(opcje.kolorCienia ?? 0x2a0a10) } }, vertexShader: 'varying vec2 u; void main(){u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u; uniform float uMoc; uniform vec3 uKol; void main(){float r=length(u); float a=uMoc*pow(max(0.,1.-r),1.5); gl_FragColor=vec4(uKol,a);\n#include <colorspace_fragment>\n}' }))
  cien.rotation.x = -PI / 2; cien.position.y = 0.012; cien.renderOrder = 0; cien.visible = opcje.cien !== false; obj.add(cien)
  // kropelki (otrzepywanie) i pęcherzyki (nurkowanie)
  const NK = 28, krP = new Float32Array(NK * 3), krR = new Float32Array(NK), krV = new Float32Array(NK * 3), krZ = new Float32Array(NK), gk = new T.BufferGeometry(); gk.setAttribute('position', new T.BufferAttribute(krP, 3)); gk.setAttribute('aR', new T.BufferAttribute(krR, 1)); gk.boundingSphere = new T.Sphere(V3(0, 0.5, 0), 4)
  const mk = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uKol: { value: kv(opcje.plyn ?? 0xffe9b8) }, uEkr: { value: 700 } }, vertexShader: 'attribute float aR; varying float a; uniform float uEkr; void main(){ vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; float sk=length(modelMatrix[1].xyz); gl_PointSize=aR*sk*uEkr*projectionMatrix[1][1]/max(.05,-m.z); a=step(.0005,aR);}', fragmentShader: 'varying float a; uniform vec3 uKol; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=length(q); if(r>1.||a<.5) discard; float br=smoothstep(.55,1.,r)*(1.-smoothstep(.92,1.,r)); float o=1.-smoothstep(.16,.26,length(q-vec2(-.32,-.36))); gl_FragColor=vec4(mix(uKol,vec3(1.),.35+o),(.25+.55*br+o)*(1.-smoothstep(.94,1.,r)));\n#include <colorspace_fragment>\n}' })
  const krople = new T.Points(gk, mk); krople.frustumCulled = false; krople.renderOrder = 4; krople.visible = false; obj.add(krople); let krI = 0
  krople.onBeforeRender = r => { r.getDrawingBufferSize(tmp2); mk.uniforms.uEkr.value = tmp2.y }; const tmp2 = new T.Vector2()
  const kropla = (p, v, r, z) => { const i = krI = (krI + 1) % NK; krP.set([p.x, p.y, p.z], i * 3); krV.set(v, i * 3); krR[i] = r; krZ[i] = z }

  // ───────── poza: wszystkie ruchy mówią tym samym językiem liczb, dlatego dają się płynnie mieszać ─────────
  const NAZWY = 'ox oy oz ow bx by bz brx bry brz s sx sz krx kry krz gy gz grx gry grz la lb ll pa pb pl slx sly slz slr spx spy spz spr ul up uo op oy2 oc lg ld zr us ot ok ex ey pu gr'.split(' '), I = Object.fromEntries(NAZWY.map((n, i) => [n, i])), NP = NAZWY.length
  // ox oy oz ow: całe ciało (przesunięcie, obrót wokół pionu) · b…: miednica · s: rozciągnięcie w pionie · k: klatka · g: głowa · l/p a b l: łapka (do przodu, na bok, łokieć) · sl/sp: stopy · ul up uo: uszy w górę / w tył · op oy2 oc: ogon góra / bok / zwinięcie · lg ld: powieki · zr źrenice · us ot ok: buzia · ex ey: spojrzenie · pu: napuszenie · gr: ciężar uszu
  const poza = () => { const p = {}; for (const n of NAZWY) p[n] = 0; return p }, zero = p => { for (const n of NAZWY) p[n] = 0; p.la = p.pa = 0.22; p.lb = p.pb = 0.42; p.ll = p.pl = 0.45; p.lg = 0.13; p.zr = 1; p.us = 0.6; p.gr = 1; return p }
  const RUCHY = ['stoi', 'idzie', 'biegnie', 'przysiad', 'wgore', 'szczyt', 'spada', 'laduje', 'slizg', 'ciasno', 'plywa', 'unosi', 'nurkuje', 'siedzi', 'kulka'], P = Object.fromEntries(RUCHY.map(r => [r, zero(poza())])), w = Object.fromEntries(RUCHY.map(r => [r, 0])); w.stoi = 1
  const X = zero(poza()), G = zero(poza()) // X – suma, G – wygładzona
  const e1 = new T.Euler(), q1 = Q(), q2 = Q(), q3 = Q(), v1 = V3(), v2 = V3(), v3 = V3(), v4 = V3(), m1 = new T.Matrix4(), m2 = new T.Matrix4()
  // stopy idące za miednicą (pływanie, lot): (x, y, z) w układzie miednicy
  const stopaZa = (p, s, x, y, z, r) => { q1.setFromEuler(e1.set(p.brx, p.bry, p.brz, 'YXZ')); v1.set(x, y, z).applyQuaternion(q1); const S0 = SP.stopa, k = s < 0 ? 'sl' : 'sp'; p[k + 'x'] = v1.x + p.bx + SP.mied[0] - s * S0[0]; p[k + 'y'] = v1.y + p.by + SP.mied[1] - S0[1]; p[k + 'z'] = v1.z + p.bz + SP.mied[2] - S0[2]; p[k + 'r'] = p.brx + r }
  const stopa = (p, k, f, d, A, H, bieg) => { f -= Math.floor(f); if (f < d) { const u = f / d; p[k + 'z'] = -A + 2 * A * u; p[k + 'y'] = 0.02 * bieg * gl(0.7, 1, u); p[k + 'r'] = mix(0.22, 0, gl(0, 0.25, u)) - 0.55 * gl(0.62, 1, u) } else { const u = (f - d) / (1 - d), e = u * u * (3 - 2 * u); p[k + 'z'] = A - 2 * A * e; p[k + 'y'] = H * sin(PI * Math.pow(u, 0.85)); p[k + 'r'] = -(0.55 + (0.85 + 0.5 * bieg) * sin(PI * min(1, u * 1.25)) * (1 - u)) * (1 - gl(0.55, 0.95, u)) + 0.32 * gl(0.6, 1, u) } }

  const st = { t: 0, faza: 0, v: 0, ruch: 0, bieg: 0, skret: 0, odRuchu: 0, odGestu: 0, nastGest: 4.5, gest: null, gt: 0, sen: 0, wys: 0, vy: 0, lot: 0, faza_sk: '', tsk: 0, moc: 1, kolejka: 0, bufor: 0, odLad: 9, silaLad: 0, wPow: false, tPow: 0, poprzSkok: false, mokre: 0, bylPlyn: false, trzep: 0, trzepT: -1, radoscT: -1, zdziwT: -1, popRad: false, popZdz: false, mruga: 0, nastMrug: 2, sq: 1, sqv: 0, poch: 0, pochv: 0, plywFaza: 0, ciasno: 0, hop: 0, odSlizgu: 0, wiatr: 0, resztaDt: 0, obrDod: 0, gvy: 0, grunt: 1 }
  const wz = { y: 0, p: 0, vy: 0, vp: 0, cy: 0, cp: 0, nast: 1.5, ey: 0, ep: 0 }
  const PRED = { chod: 0.95, bieg: 2.5 }, SKOK = { v0: 3.95, g: 10.5, opoznienie: 0.11 }

  // ── ruchy podstawowe ──
  function pozy(dt) {
    const t = st.t; let p
    { p = zero(P.stoi); const b = sin(t * TAU * 0.36), b2 = sin(t * TAU * 0.36 - 0.7), prz = gl(-0.35, 0.35, szum(t * 0.8, 3)) * 2 - 1
      p.s = 0.016 * b; p.krx = 0.02 * b; p.gy = 0.006 * b2; p.grx = 0.03 * b2; p.bx = 0.013 * prz; p.brz = -0.035 * prz; p.krz = 0.02 * prz; p.grz = 0.035 * prz + 0.03 * szum(t, 1); p.lb = 0.42 + 0.05 * b; p.pb = 0.42 + 0.05 * b; p.oy2 = 0.35 * sin(t * 1.5) * (0.6 + 0.4 * szum(t * 0.5, 7)); p.op = 0.05 * b; p.pl = p.ll = 0.5 }
    // krok: φ=0 to postawienie lewej stopy
    const f = st.faza, c1 = cos(TAU * f), s1 = sin(TAU * f), pol = (2 * f) % 1, drep = gl(0.02, 0.2, st.ruch)
    { p = zero(P.idzie); const A = 0.105 * drep, H = 0.062; stopa(p, 'sl', f, 0.52, A, H, 0); stopa(p, 'sp', f + 0.5, 0.52, A, H, 0)
      p.by = -0.012 + 0.032 * (0.5 - 0.5 * cos(TAU * Math.pow(pol, 0.85))); p.s = -0.045 * cos(TAU * (pol - 0.13)); p.bx = -0.021 * s1; p.brz = 0.095 * s1; p.bry = -0.12 * c1; p.brx = -0.06; p.kry = 0.21 * c1; p.krz = -0.05 * s1; p.krx = -0.03
      p.grz = -0.10 * sin(TAU * f - 0.5); p.gry = -0.06 * c1; p.grx = 0.09 + 0.035 * cos(TAU * (pol - 0.25)); p.gy = 0.006 * cos(TAU * (pol - 0.4))
      p.la = 0.2 - 0.62 * c1; p.pa = 0.2 + 0.62 * c1; p.lb = p.pb = 0.5; p.ll = p.pl = 0.6; p.oy2 = 0.36 * sin(TAU * f - 0.6); p.op = 0.12 + 0.08 * cos(TAU * pol); p.us = 0.75 }
    { p = zero(P.biegnie); stopa(p, 'sl', f, 0.36, 0.15, 0.13, 1); stopa(p, 'sp', f + 0.5, 0.36, 0.15, 0.13, 1)
      p.by = -0.022 + 0.098 * (0.5 - 0.5 * cos(TAU * Math.pow(pol, 0.8))); p.s = -0.105 * cos(TAU * (pol - 0.14)); p.bx = -0.014 * s1; p.brz = 0.07 * s1; p.bry = -0.20 * c1; p.brx = -0.30; p.kry = 0.34 * c1; p.krx = -0.09; p.krz = -0.04 * s1
      p.grz = -0.07 * sin(TAU * f - 0.6); p.gry = -0.12 * c1; p.grx = 0.36 + 0.07 * cos(TAU * (pol - 0.3)); p.gy = 0.012 * cos(TAU * (pol - 0.45))
      p.la = 0.15 - 1.15 * c1; p.pa = 0.15 + 1.15 * c1; p.lb = p.pb = 0.62; p.ll = p.pl = 1.05; p.oy2 = 0.3 * sin(TAU * f - 0.7); p.op = 0.30; p.oc = -0.25; p.uo = 0.35; p.us = 0.9; p.ot = 0.28; p.zr = 1.06 }
    // skok
    { p = zero(P.przysiad); p.s = -0.30; p.by = -0.075; p.brx = -0.26; p.krx = -0.12; p.grx = 0.30; p.gy = -0.012; p.la = p.pa = -1.05; p.lb = p.pb = 0.55; p.ll = p.pl = 0.25; p.uo = 0.3; p.op = -0.35; p.lg = 0.12; p.ld = 0.12; p.ey = 0.7; p.us = 0.8; p.slx = -0.012; p.spx = 0.012 }
    { p = zero(P.wgore); p.s = 0.19; p.brx = -0.12; p.krx = 0.06; p.grx = 0.16; p.gy = 0.012; p.la = p.pa = 2.7; p.lb = p.pb = 0.72; p.ll = p.pl = 0.1; stopaZa(p, -1, -0.075, -0.262, 0.085, -0.95); stopaZa(p, 1, 0.075, -0.25, 0.065, -0.85); p.op = -0.55; p.oc = 0.2; p.lg = 0; p.ot = 0.45; p.us = 1; p.zr = 1.1; p.ey = 0.5 }
    { p = zero(P.szczyt); const m = sin(t * 9) * 0.12; p.s = 0.0; p.brx = 0.03; p.grx = 0.05; p.la = p.pa = 1.75; p.lb = p.pb = 1.05 + m; p.ll = p.pl = 0.2; stopaZa(p, -1, -0.105, -0.165, -0.085, 0.42); stopaZa(p, 1, 0.105, -0.165, -0.085, 0.42); p.op = 0.1; p.lg = 0; p.ot = 0.5; p.us = 1; p.zr = 1.12; p.pu = 0.12 }
    { p = zero(P.spada); const m = sin(t * 21) * 0.22 * gl(0.5, 1.2, st.tPow); p.s = 0.075; p.brx = 0.05; p.grx = -0.20; p.la = p.pa = 2.25; p.la += m; p.pa -= m; p.lb = p.pb = 0.95; p.ll = p.pl = 0.15; const k = sin(t * 17) * 0.05 * gl(0.5, 1.2, st.tPow); stopaZa(p, -1, -0.11, -0.232, -0.045 + k, 0.16); stopaZa(p, 1, 0.11, -0.232, -0.045 - k, 0.16); p.op = 0.75; p.lg = 0; p.ot = 0.2; p.us = 0.7; p.ey = -0.8; p.zr = 1.05 }
    { p = zero(P.laduje); p.s = -0.17; p.by = -0.06; p.brx = -0.18; p.krx = -0.08; p.grx = 0.30; p.gy = -0.02; p.la = p.pa = 0.65; p.lb = p.pb = 1.1; p.ll = p.pl = 0.15; p.slx = -0.02; p.spx = 0.02; p.lg = 0.22; p.ld = 0.42; p.op = -0.1; p.us = 1 }
    // zjazd na pupie: nogi w górze, łapki w górze, wiatr w uszach
    { p = zero(P.slizg); const d = szum(t * 9, 2) * 0.012, k = sin(t * 11); p.by = -0.165 + d; p.brx = 0.42 + 0.05 * szum(t * 3, 4); p.brz = -0.22 * st.skret + 0.04 * szum(t * 5, 5); p.krx = -0.10; p.grx = -0.26; p.grz = -p.brz * 0.7; p.s = -0.03 + d * 2; p.la = 2.4 + 0.18 * k; p.pa = 2.4 - 0.18 * k; p.lb = p.pb = 1.12; p.ll = p.pl = 0.12
      stopaZa(p, -1, -0.125, -0.085 + 0.012 * k, -0.245, 0.72); stopaZa(p, 1, 0.125, -0.085 - 0.012 * k, -0.245, 0.72); p.op = 0.95; p.oc = -0.2; p.ot = 0.85; p.us = 1; p.lg = 0.05; p.ld = 0.32; p.zr = 1.1; p.uo = 0.3 }
    // przeciskanie: wąsko i długo, łapki przed sobą, wiercenie
    { p = zero(P.ciasno); const q = t * TAU * 1.5, m = 0.35 + 0.65 * gl(0, 0.2, st.ruch), a = sin(q) * m, b = cos(q) * m; stopa(p, 'sl', f, 0.6, 0.05 * drep, 0.03, 0); stopa(p, 'sp', f + 0.5, 0.6, 0.05 * drep, 0.03, 0); p.slx = 0.045; p.spx = -0.045; p.sx = -0.38; p.sz = 0.16; p.s = -0.10 + 0.04 * sin(q * 2); p.brx = -0.32; p.bry = 0.20 * a; p.brz = 0.10 * b; p.kry = -0.28 * a; p.krz = -0.10 * b; p.grx = 0.24; p.gry = 0.18 * a; p.grz = 0.14 * b; p.bz = 0.02 * sin(q * 2)
      p.la = 1.75 + 0.5 * a; p.pa = 1.75 - 0.5 * a; p.lb = p.pb = 0.12; p.ll = p.pl = 0.3; p.uo = 1; p.ul = p.up = -0.35; p.op = -0.2; p.oy2 = 0.5 * a; const zerk = gl(0.55, 0.9, sin(q * 0.5)); p.lg = mix(0.97, 0.1, zerk); p.ld = mix(0.75, 0.2, zerk); p.us = 0.3; p.pu = -0.35 }
    // kulka (przeciskanie przez zwieracz, wskakiwanie do dołka): głowa do brzucha, łapki i stopy podkulone, uszy po sobie, ogon zawinięty; całość mieści się w kuli wokół y = 0,43
    { p = zero(P.kulka); const q = sin(t * 7) * 0.02; p.by = 0.055; p.bz = 0.045; p.brx = 0.10; p.krx = -0.42 + q; p.gy = -0.125; p.gz = -0.045; p.grx = -0.62; p.s = -0.10; p.sx = 0.06; p.sz = 0.02; p.la = p.pa = 1.15; p.lb = p.pb = -0.22; p.ll = p.pl = 1.05; stopaZa(p, -1, -0.065, -0.115, -0.155, 0.95); stopaZa(p, 1, 0.065, -0.115, -0.155, 0.95); p.uo = 1; p.ul = p.up = -0.45; p.op = -0.9; p.oc = 0.6; p.lg = 0.97; p.ld = 0.8; p.us = 0.8; p.pu = 0.30; p.gr = 0.2 }
    // pływanie pieskiem: łapki kopią na zmianę, głowa nad powierzchnią
    const pf = st.plywFaza
    { p = zero(P.plywa); const b = sin(TAU * pf), c = cos(TAU * pf); p.by = 0.10 + 0.014 * sin(TAU * pf * 2); p.bz = 0.10; p.brx = -1.02 + 0.04 * sin(TAU * pf * 2); p.brz = 0.10 * b; p.bry = 0.06 * c; p.krx = 0.18; p.krz = -0.08 * b; p.grx = 0.86 + 0.05 * cos(TAU * pf * 2); p.grz = -0.05 * b; p.gy = 0.02
      p.la = 1.75 + 0.75 * b; p.ll = 0.55 - 0.65 * c; p.pa = 1.75 - 0.75 * b; p.pl = 0.55 + 0.65 * c; p.lb = p.pb = 0.28
      const k = 2 * TAU * pf; stopaZa(p, -1, -0.09, -0.235, 0.03 + 0.085 * sin(k), -0.85 + 0.5 * cos(k)); stopaZa(p, 1, 0.09, -0.235, 0.03 - 0.085 * sin(k), -0.85 - 0.5 * cos(k)); p.op = -0.55; p.oy2 = 0.5 * sin(TAU * pf - 0.5); p.oc = -0.1; p.us = 0.75; p.lg = 0.04; p.gr = 0.25 }
    { p = zero(P.unosi); const q = t * TAU * 0.95, b = sin(q); p.by = 0.03 + 0.016 * sin(t * TAU * 0.5); p.brx = -0.16 + 0.03 * b; p.brz = 0.04 * szum(t * 1.5, 8); p.grx = 0.18; p.la = 0.95 + 0.25 * sin(q); p.pa = 0.95 + 0.25 * sin(q + PI * 0.9); p.lb = 1.0 + 0.32 * cos(q); p.pb = 1.0 + 0.32 * cos(q + PI * 0.9); p.ll = p.pl = 0.35; stopaZa(p, -1, -0.10, -0.215, 0.06 * b, -0.35 + 0.3 * b); stopaZa(p, 1, 0.10, -0.215, -0.06 * b, -0.35 - 0.3 * b); p.op = 0.25; p.oy2 = 0.4 * sin(t * 1.9); p.gr = 0.15 }
    // nurkowanie: ciało płynie falą, łapki odgarniają
    { p = zero(P.nurkuje); const f2 = (pf * 0.62) % 1, k = TAU * pf * 0.62, od2 = gl(0, 0.4, f2), wr = gl(0.45, 0.95, f2), z = od2 * (1 - wr); p.by = 0.09 + 0.02 * sin(k); p.bz = 0.12; p.brx = -1.42 + 0.13 * sin(k + 0.5); p.krx = 0.12 + 0.10 * sin(k + 1.4); p.grx = 0.98 - 0.10 * sin(k + 1.9); p.brz = 0.05 * szum(t, 6); p.s = 0.04 + 0.05 * sin(k + 0.9)
      p.la = p.pa = mix(2.75, 0.55, z); p.lb = p.pb = 0.22 + 1.05 * sin(PI * z); p.ll = p.pl = 0.1; const kop = sin(k - 0.7); stopaZa(p, -1, -0.07, -0.258, 0.05 + 0.09 * kop, -1.05 + 0.4 * cos(k - 0.7)); stopaZa(p, 1, 0.07, -0.258, 0.05 + 0.09 * kop, -1.05 + 0.4 * cos(k - 0.7)); p.op = -1.45; p.oc = -0.25 + 0.3 * sin(k - 1.2); p.uo = 0.5; p.us = 0.35; p.lg = 0; p.zr = 1.12; p.gr = -0.05 }
    // siedzenie i sen
    { p = zero(P.siedzi); const o = sin(t * TAU * 0.2), sn = st.sen; p.by = -0.155; p.brx = 0.10 - 0.16 * sn; p.krx = -0.05 - 0.14 * sn + 0.02 * o; p.s = 0.022 * o - 0.02; stopaZa(p, -1, -0.115, -0.075, -0.20, 0.85); stopaZa(p, 1, 0.115, -0.075, -0.20, 0.85); p.la = p.pa = 0.85; p.lb = p.pb = 0.12; p.ll = p.pl = 0.45; p.grx = -0.06 - 0.36 * sn + 0.02 * o; p.grz = 0.16 * sn; p.gy = -0.012 * sn + 0.004 * o; p.oy2 = 0.9 * sn; p.op = 0.1; p.oc = 0.3 * sn; p.us = 0.55; p.pu = 0.05 * sn }
  }

  // ── gesty w bezruchu: u 0–1 to postęp, e to siła (narasta i opada) ──
  const GESTY = {
    przechyl: [2.0, (p, u, e, z) => { p.grz += 0.34 * z * e; p.grx += 0.10 * e; p.ey += 0.4 * e; p.zr += 0.08 * e; p[z > 0 ? 'ul' : 'up'] += 0.35 * e }],
    drapie: [2.4, (p, u, e) => { const d = sin(u * 2.4 * TAU * 6.5) * gl(0.18, 0.28, u) * gl(0.92, 0.8, u); p.pa = mix(p.pa, 2.75 + 0.14 * d, e); p.pb = mix(p.pb, 1.05, e); p.pl = mix(p.pl, 0.25 + 0.4 * d, e); p.grz += (-0.30 + 0.035 * d) * e; p.gry += 0.12 * e; p.lg = mix(p.lg, 1, gl(0.3, 0.7, e)); p.ld = mix(p.ld, 1, gl(0.2, 0.6, e)); p.brz += 0.04 * e; p.up += 0.10 * d * e; p.us = mix(p.us, 1, e) }],
    ogonek: [2.8, (p, u, e, z) => { p.gry += 1.05 * z * e; p.grx -= 0.16 * e; p.kry += 0.38 * z * e; p.bry += 0.16 * z * e; p.oy2 += (0.45 * z + 0.65 * sin(u * 2.8 * TAU * 2.6) * gl(0.25, 0.35, u)) * e; p.op += 0.4 * e; p.ey -= 0.5 * e; p.ex -= 0.6 * z * e; p.us = mix(p.us, 1, e) }],
    przeciaga: [3.0, (p, u, e) => { const n = gl(0.05, 0.45, u) * gl(0.95, 0.66, u); p.la = mix(p.la, 2.95, n); p.pa = mix(p.pa, 2.95, n); p.lb = mix(p.lb, 0.5 + 0.12 * sin(u * 40) * n, n); p.pb = mix(p.pb, 0.5 - 0.12 * sin(u * 40) * n, n); p.ll = mix(p.ll, 0.05, n); p.pl = mix(p.pl, 0.05, n); p.s += 0.13 * n; p.krx += 0.12 * n; p.grx += 0.26 * n; p.sly += 0.02 * n; p.spy += 0.02 * n; p.slr -= 0.32 * n; p.spr -= 0.32 * n; p.by += 0.025 * n; p.lg = mix(p.lg, 1, n); p.ot = mix(p.ot, 0.9, n); p.us = mix(p.us, 0.2, n); p.op += 0.5 * n; p.oc -= 0.3 * n; p.ul += 0.15 * n; p.up += 0.15 * n }],
    kolysze: [3.4, (p, u, e) => { const k = u * 3.4 * TAU * 0.9, a = sin(k); p.brx += 0.10 * a * e; p.bz += -0.022 * a * e; p.slr += (a > 0 ? 0.22 * a : 0.30 * a) * e; p.spr += (a > 0 ? 0.22 * a : 0.30 * a) * e; p.by += 0.012 * abs(a) * e; p.la = mix(p.la, -0.55, e); p.pa = mix(p.pa, -0.55, e); p.lb = mix(p.lb, 0.10, e); p.pb = mix(p.pb, 0.10, e); p.grz += 0.17 * sin(k * 0.5) * e; p.grx -= 0.08 * a * e; p.oy2 += 0.5 * sin(k) * e; p.us = mix(p.us, 1, e) }],
    macha: [4.0, (p, u, e) => { const o = gl(0, 0.17, u) * gl(1, 0.83, u), n = gl(0.17, 0.27, u) * gl(0.86, 0.74, u), ma = sin(u * 4.0 * TAU * 2.6), dr = sin(PI * og(u / 0.17)) + sin(PI * og((1 - u) / 0.17)); p.ow += 2.62 * o; p.by += 0.045 * dr; p.s += 0.05 * dr; p.sly += 0.03 * dr; p.spy += 0.03 * dr; p.gry += 0.32 * o; p.kry += 0.12 * o; p.pa = mix(p.pa, 2.62, n); p.pb = mix(p.pb, 0.95 + 0.30 * ma, n); p.pl = mix(p.pl, 0.18, n); p.krz += 0.06 * n; p.brz += 0.03 * ma * n; p.grz += (0.14 + 0.05 * ma) * n; p.ld = mix(p.ld, 0.42, n); p.ot = mix(p.ot, 0.55, n); p.us = mix(p.us, 1, o); p.oy2 += 0.7 * sin(u * 4 * TAU * 2.4) * n; p.grx += 0.14 * o }],
    chusta: [2.4, (p, u, e) => { const d = sin(u * 2.4 * TAU * 2.4) * gl(0.2, 0.3, u) * gl(0.9, 0.8, u); p.la = mix(p.la, 1.55 + 0.1 * d, e); p.pa = mix(p.pa, 1.55 - 0.1 * d, e); p.lb = mix(p.lb, -0.25, e); p.pb = mix(p.pb, -0.25, e); p.ll = mix(p.ll, 1.1, e); p.pl = mix(p.pl, 1.1, e); p.grx -= 0.26 * e; p.grz += 0.05 * d * e; p.kry += 0.07 * d * e; p.ey -= 0.8 * e; p.us = mix(p.us, 0.9, e) }],
    hopki: [1.5, (p, u, e) => { const a = abs(sin(u * PI * 3)) * gl(0, 0.05, u) * gl(1, 0.95, u); p.oy += 0.085 * a; p.s += (a - 0.45) * 0.15 * e; p.la = mix(p.la, 1.1, e); p.pa = mix(p.pa, 1.1, e); p.lb = mix(p.lb, 0.7, e); p.pb = mix(p.pb, 0.7, e); p.ll = mix(p.ll, 0.8, e); p.pl = mix(p.pl, 0.8, e); p.grz += 0.09 * sin(u * PI * 6) * e; p.slr -= 0.4 * a; p.spr -= 0.4 * a; p.us = mix(p.us, 1, e); p.ot = mix(p.ot, 0.35, e) }],
    uszko: [3.0, (p, u, e) => { const k = u * 3.0 * TAU * 1.05, d = 0.5 + 0.5 * sin(k); p.pa = mix(p.pa, 2.25 - 0.6 * d, e); p.pb = mix(p.pb, 0.62, e); p.pl = mix(p.pl, 0.55, e); p.la = mix(p.la, 2.05 - 0.5 * d, e); p.lb = mix(p.lb, -0.42, e); p.ll = mix(p.ll, 0.5, e); p.grz -= 0.26 * e; p.gry -= 0.30 * e; p.grx -= 0.10 * e; p.kry -= 0.16 * e; p.ex += 0.7 * e; p.ey -= 0.3 * e; p.lg = mix(p.lg, 0.16, e); p.ld = mix(p.ld, 0.42, e); p.up += -0.12 * d * e }],
  }, KOLEJ = ['przechyl', 'ogonek', 'uszko', 'kolysze', 'macha', 'drapie', 'przeciaga', 'chusta', 'hopki']
  let nrGestu = Math.floor(los() * 3)

  // ───────── łańcuchy ─────────
  const L = []
  for (const s of [-1, 1]) L.push(new Lancuch(T, { nazwa: 'ucho', s, kosc: s < 0 ? K.uchL : K.uchP, n: 4, P0: V3(s * SP.ucho[0], SP.ucho[1], SP.ucho[2]), D: [s * SP.uchD[0], SP.uchD[1], 0], dl: SP.uchL, rodzic: K.glow, k: [980, 330, 200, 150], gn: [0.85, 0.6, 0.55, 0.55], tlum: 7.0, ciag: 0.38, graw: 15, wiatr: 5.2, prom: 0.052, zgl: true, ztu: true }))
  L.push(new Lancuch(T, { nazwa: 'ogon', s: 0, kosc: K.ogon, n: 4, P0: V3(...SP.ogon), D: SP.ogD, dl: SP.ogL, rodzic: K.mied, k: [620, 330, 210, 150], gn: [0.6, 0.55, 0.55, 0.55], tlum: 6.0, ciag: 0.3, graw: 3.0, wiatr: 1.6, prom: 0.06, ztu: false }))
  for (const s of [-1, 1]) L.push(new Lancuch(T, { nazwa: 'chusta', s, kosc: s < 0 ? K.chuL : K.chuP, n: 3, P0: V3(...SP.wezel), D: norm([s * SP.chuD[0], SP.chuD[1], SP.chuD[2]]), dl: SP.chuL, rodzic: K.klat, k: [150, 70, 45], gn: [1.3, 0.9, 0.9], tlum: 5.5, ciag: 0.15, graw: 9, wiatr: 6.5, prom: 0.055, ztu: true }))
  L.push(new Lancuch(T, { nazwa: 'czub', s: 0, kosc: K.czub, n: 2, P0: V3(...SP.czub), D: SP.czD, dl: SP.czL, rodzic: K.glow, k: [900, 520], gn: [0.7, 0.7], tlum: 7, ciag: 0, graw: 4, wiatr: 3, prom: 0 }))
  const MK = Array.from({ length: NB }, () => new T.Matrix4()), QK = Array.from({ length: NB }, () => Q()), odwG = new T.Matrix4(), odwT = new T.Matrix4(), OSZ = V3(0, 0, 1), OSX = V3(1, 0, 0), OSY = V3(0, 1, 0)
  const elipsy = [{ c: V3(...GC), r: V3(GR[0], GR[1], GR[2]) }, { c: V3(TC[0], TC[1], TC[2]), r: V3(TR[0] + 0.012, TR[1], TR[2] + 0.012) }]
  const wypchnij = (x, odw, M, el, pr) => { v3.copy(x).applyMatrix4(odw).sub(el.c); const a = el.r.x + pr, b = el.r.y + pr, c = el.r.z + pr, q = sqrt((v3.x / a) ** 2 + (v3.y / b) ** 2 + (v3.z / c) ** 2); if (q >= 1 || q < 1e-4) return false; v3.multiplyScalar(1 / q).add(el.c).applyMatrix4(M); x.copy(v3); return true }

  // siły pozorne od ruchu obj w świecie
  const sw = { nowy: true, p: V3(), q: Q(), v: V3(), a: V3(), om: 0, alfa: 0, sk: 1 }, wp = V3(), wq = Q(), ws = V3()
  function bezwladnosc(dt) {
    obj.updateWorldMatrix(true, false); obj.matrixWorld.decompose(wp, wq, ws); const sk = abs(ws.y) || 1
    if (sw.nowy) { sw.p.copy(wp); sw.q.copy(wq); sw.nowy = false; sw.v.set(0, 0, 0); return }
    v1.subVectors(wp, sw.p); if (v1.length() > sk * 1.2) { v1.set(0, 0, 0); sw.v.set(0, 0, 0) } // przeniesienie w inne miejsce
    v1.divideScalar(max(dt, 1e-3) * sk).applyQuaternion(q1.copy(wq).invert()); if (v1.lengthSq() < 4e-4) v1.set(0, st.gvy, -st.v) // świat przesuwany pod nieruchomą maskotką
     v2.subVectors(v1, sw.v).divideScalar(max(dt, 1e-3)); const l = v2.length(); if (l > 45) v2.multiplyScalar(45 / l)
    sw.a.lerp(v2, wsp(dt, 0.03)); sw.v.copy(v1)
    q2.copy(sw.q).invert().multiply(wq); const om = 2 * Math.atan2(q2.y, q2.w), o2 = og((abs(om) > PI ? om - TAU * Math.sign(om) : om) / max(dt, 1e-3), -14, 14); sw.alfa = mix(sw.alfa, og((o2 - sw.om) / max(dt, 1e-3), -160, 160), wsp(dt, 0.03)); sw.om = mix(sw.om, o2, wsp(dt, 0.05)); sw.p.copy(wp); sw.q.copy(wq)
  }

  function symuluj(h, woda) {
    for (const c of L) {
      const Mr = MK[c.rodzic]; v1.copy(c.P0).applyMatrix4(Mr); if (!c.nowy) { v2.subVectors(v1, c.wp).multiplyScalar(st.wPow ? c.ciag * 0.3 : c.ciag); for (const x of c.x) x.add(v2) } c.wp.copy(v1); q1.copy(QK[c.rodzic]); const ucho = c.nazwa === 'ucho', ogon = c.nazwa === 'ogon', ch = c.nazwa === 'chusta'
      for (let i = 0; i < c.n; i++) {
        // kierunek spoczynkowy (praca mięśni) względem poprzedniego członu
        let kat = 0; const s = c.s
        if (ucho) { const g = s < 0 ? G.ul : G.up; kat = [0.92 + 0.88 * g, -0.55 + 0.45 * max(0, g) - 0.35 * max(0, -g), -0.55 + 0.48 * max(0, g), -0.22][i]; q2.setFromAxisAngle(OSZ, kat * s); if (i === 0) { q3.setFromAxisAngle(OSX, -0.75 * G.uo + 0.05); q2.premultiply(q3) } if (i === 1) { q3.setFromAxisAngle(OSX, -0.35 * G.uo); q2.premultiply(q3) } }
        else if (ogon) { q2.setFromAxisAngle(OSX, [-0.02 - 0.8 * G.op, -0.22 - 0.35 * G.op - 0.5 * G.oc, -0.42 - 0.7 * G.oc, -0.5 - 0.7 * G.oc][i]); q3.setFromAxisAngle(OSY, G.oy2 * [0.55, 0.45, 0.4, 0.35][i]); q2.premultiply(q3) }
        else if (ch) { q2.setFromAxisAngle(OSX, i === 0 ? -0.10 : 0.02) } else q2.identity()
        q2.premultiply(q1); v2.copy(c.Dv).applyQuaternion(q2) // v2 – kierunek docelowy
        const x = c.x[i], v = c.v[i]; if (c.nowy) { x.copy(v1).addScaledVector(v2, c.dl); v.set(0, 0, 0) }
        const k = c.k[i]; v3.copy(v1).addScaledVector(v2, c.dl).sub(x).multiplyScalar(k)
        let g = c.graw * (ucho ? G.gr : ch ? (woda ? 0.2 : 1) : 1), tl = c.tlum; if (woda && !st.nurk && x.y < 0.56 && (ucho || ch)) { g = -14 * og((0.56 - x.y) * 8); tl = 9 } else if (woda) tl = 8
        v3.y -= g; v3.addScaledVector(sw.a, -0.55); // rozpęd
        v3.z += st.wiatr * c.wiatr * (1 + 0.45 * sin(st.t * 23 + i * 1.3 + c.s)); v3.y += st.wiatr * c.wiatr * 0.35 * sin(st.t * 17 + i + c.s * 2)
        if (st.wPow) { v3.y -= og(st.vyWid, -5, 5) * (ucho ? 3.4 : ch ? 4.2 : 0.8) } // pęd powietrza przy wznoszeniu i spadaniu
        v3.x -= x.z * sw.alfa * 0.5; v3.z += x.x * sw.alfa * 0.5
        v.addScaledVector(v3, h).multiplyScalar(exp(-tl * h)); x.addScaledVector(v, h)
        for (let it = 0; it < 2; it++) { v3.subVectors(x, v1); const l = v3.length() || 1e-4; v4.copy(x); x.copy(v1).addScaledVector(v3, c.dl / l); v.addScaledVector(v4.subVectors(x, v4), 0.6 / h * 0.5)
          if (it === 0) { if (c.zgl && i > 0 && wypchnij(x, odwG, MK[K.glow], elipsy[0], c.prom)) { v.multiplyScalar(0.92) } if (c.ztu && wypchnij(x, odwT, MK[K.klat], elipsy[1], c.prom - 0.01)) v.multiplyScalar(0.92); if (x.y < 0.03) { x.y = 0.03; v.y = max(0, v.y) } } }
        const vl = v.length(); if (vl > 14) v.multiplyScalar(14 / vl)
        v3.subVectors(x, v1).normalize(); const kz = og(v3.dot(v2), -1, 1), gn = c.gn[i]
        if (kz < cos(gn)) { v4.copy(v3).addScaledVector(v2, -kz); if (v4.lengthSq() < 1e-6) v4.set(1, 0, 0).addScaledVector(v2, -v2.x); v4.normalize(); const zp = v.dot(v3); v3.copy(v2).multiplyScalar(cos(gn)).addScaledVector(v4, sin(gn)); x.copy(v1).addScaledVector(v3, c.dl); v.multiplyScalar(0.9); void zp }
        q3.setFromUnitVectors(v2, v3).multiply(q2); c.q[i].copy(q3)
        const b = c.kosc + i; QK[b].copy(q3); m1.compose(v1, q3, JEDEN); v4.copy(c.P0).addScaledVector(c.Dv, c.dl * i); MK[b].copy(m1).multiply(m2.makeTranslation(-v4.x, -v4.y, -v4.z))
        v1.copy(x); q1.copy(q3)
      }
      c.nowy = false
    }
  }
  const JEDEN = V3(1, 1, 1)

  // ── ustawienie kości z pozy ──
  const RAM = [-1, 1].map(s => ({ s, S: V3(s * SP.bark[0], SP.bark[1], SP.bark[2]), D: V3(...norm([s * SP.ramD[0], SP.ramD[1], SP.ramD[2]])) })), skala = V3(), WM = new T.Matrix4(), qO = Q()
  const kierLapki = (a, b, s, o) => o.set(s * sin(b), -cos(b) * cos(a), -cos(b) * sin(a))
  function ustawKosci(g, sq) {
    const sy = og(1 + g.s + (sq - 1), 0.5, 1.45), sb = 1 / sqrt(sy); skala.set(sb * (1 + g.sx), sy, sb * (1 + g.sz)); qO.setFromAxisAngle(OSY, g.ow + st.obrDod)
    const air = (1 - st.grunt) * (1 - sy) * 0.42; WM.compose(v1.set(g.ox, g.oy + st.wys * (st.sama ? 1 : 0) + air, g.oz), qO, skala)
    const cz = (i, rodzicM, px, py, pz, qx, piv) => { m1.compose(v1.set(px, py, pz), qx, JEDEN); MK[i].copy(rodzicM).multiply(m1).multiply(m2.makeTranslation(-piv[0], -piv[1], -piv[2])) }
    q1.setFromEuler(e1.set(g.brx, g.bry, g.brz, 'YXZ')); cz(K.mied, WM, g.bx, SP.mied[1] + g.by, g.bz, q1, SP.mied); QK[K.mied].copy(qO).multiply(q1)
    q1.setFromEuler(e1.set(g.krx, g.kry, g.krz, 'YXZ')); cz(K.klat, MK[K.mied], 0, SP.klat[1], 0, q1, SP.klat); QK[K.klat].copy(QK[K.mied]).multiply(q1)
    q1.setFromEuler(e1.set(g.grx, g.gry, g.grz, 'YXZ')); cz(K.glow, MK[K.klat], 0, SP.glow[1] + g.gy, g.gz, q1, SP.glow); QK[K.glow].copy(QK[K.klat]).multiply(q1)
    for (const r of RAM) { const l = r.s < 0, a = l ? g.la : g.pa, b = l ? g.lb : g.pb, lk = l ? g.ll : g.pl, i = l ? K.raL : K.raP; kierLapki(a, b, r.s, v2); q1.setFromUnitVectors(r.D, v2)
      const un = gl(-0.35, 0.75, v2.y), bx = r.S.x + r.s * 0.052 * un, by = r.S.y + 0.035 * un, bz = r.S.z - 0.025 * un // bark unosi się, żeby łapka ominęła głowę
      cz(i, MK[K.klat], bx, by, bz, q1, [r.S.x, r.S.y, r.S.z]); QK[i].copy(QK[K.klat]).multiply(q1)
      v3.set(bx, by, bz).addScaledVector(v2, SP.ramL * (1 + 0.22 * un)); kierLapki(a + lk, b - 0.3 * lk, r.s, v4); q1.setFromUnitVectors(r.D, v4); const px = v3.x, py = v3.y, pz = v3.z; cz(i + 1, MK[K.klat], px, py, pz, q1, [r.S.x + r.D.x * SP.ramL, r.S.y + r.D.y * SP.ramL, r.S.z + r.D.z * SP.ramL]); QK[i + 1].copy(QK[K.klat]).multiply(q1) }
    for (const s of [-1, 1]) { const k = s < 0 ? 'sl' : 'sp', i = s < 0 ? K.stL : K.stP, S0 = SP.stopa; q1.setFromEuler(e1.set(g[k + 'r'], -s * 0.17, 0, 'YXZ')); cz(i, WM, s * S0[0] + g[k + 'x'], S0[1] + g[k + 'y'], S0[2] + g[k + 'z'], q1, [s * S0[0], S0[1], S0[2]]); QK[i].copy(qO).multiply(q1) }
    odwG.copy(MK[K.glow]).invert(); odwT.copy(MK[K.klat]).invert()
  }

  // futro: opóźnienie każdej kości
  const fu = Array.from({ length: NB }, () => ({ p: V3(), v: V3(), x: V3(), u: V3(), n: true })), PIV = []; for (let i = 0; i < NB; i++) PIV.push(V3(0, 0.5, 0)); PIV[0].set(...SP.mied); PIV[1].set(...SP.klat); PIV[2].set(0, 0.75, 0); for (const r of RAM) { const i = r.s < 0 ? 3 : 5; PIV[i].copy(r.S); PIV[i + 1].copy(r.S).addScaledVector(r.D, 0.15) } PIV[7].set(-0.1, 0.05, 0); PIV[8].set(0.1, 0.05, 0); for (const c of L) for (let i = 0; i < c.n; i++) PIV[c.kosc + i].copy(c.P0).addScaledVector(c.Dv, c.dl * (i + 0.6))
  function futro(dt) {
    const k = 330, c = 11
    for (let i = 0; i < NB; i++) { const f = fu[i]; v1.copy(PIV[i]).applyMatrix4(MK[i]); if (f.n) { f.p.copy(v1); f.n = false } v2.subVectors(v1, f.p).divideScalar(max(dt, 1e-3)); f.p.copy(v1); v2.x = og(v2.x, -9, 9); v2.y = og(v2.y, -9, 9); v2.z = og(v2.z, -9, 9)
      v3.subVectors(v2, f.v).multiplyScalar(0.5 / max(dt, 1e-3)); f.v.copy(v2); const n = max(1, Math.ceil(dt / 0.012)), h = dt / n
      for (let j = 0; j < n; j++) { f.u.addScaledVector(f.x, -k * h).addScaledVector(v3, -h).addScaledVector(sw.a, -0.3 * h).multiplyScalar(exp(-c * h)); f.u.z += st.wiatr * 14 * h; f.x.addScaledVector(f.u, h) }
      const l = f.x.length(); if (l > 0.3) f.x.multiplyScalar(0.3 / l)
      v4.copy(f.x).multiplyScalar(7).addScaledVector(v2, -0.12); v4.y -= (st.wPow ? og(st.vyWid, -5, 5) * 0.13 : 0); const m = v4.length(); if (m > 1.15) v4.multiplyScalar(1.15 / m); bezGl[i * 3] = v4.x; bezGl[i * 3 + 1] = v4.y; bezGl[i * 3 + 2] = v4.z }
  }

  const zd = { wybij: 0, laduj: 0, krokL: false, krokP: false, otrzepuje: false, wys: 0, stan: 'stoi' }
  const zacznijSkok = maly => { st.faza_sk = 'przysiad'; st.tsk = 0; st.maly = maly; st.moc = maly ? (st.kolejka === 1 ? 0.66 : 0.6) : 1 }

  function krok(dt, we = {}) {
    dt = og(dt || 0, 0, 0.066); if (dt <= 0) return zd
    st.t += dt; zd.wybij = 0; zd.laduj = 0; zd.krokL = zd.krokP = false
    st.gvy = we.vy ?? 0; bezwladnosc(dt)
    const plyw = !!we.plyw, nurk = plyw && !!(we.nurk || we.nurkuje), slizg = !!we.slizg && !plyw, ciasno = og(+(we.ciasno ?? we.przeciska) || 0), ruchC = og(+we.ruch || 0), biegC = ruchC > 0.05 ? og(we.bieg === true ? 1 : +we.bieg || 0) : 0, skC = we.skret != null ? og(we.skret, -1, 1) : og(-sw.om / 3.2, -1, 1)
    st.nurk = nurk; st.ruch += (ruchC - st.ruch) * wsp(dt, 0.09); st.bieg += (biegC - st.bieg) * wsp(dt, 0.12); st.skret += (skC - st.skret) * wsp(dt, 0.11); st.ciasno += (ciasno - st.ciasno) * wsp(dt, ciasno > st.ciasno ? 0.13 : 0.07)
    st.kulka = (st.kulka || 0) + (og(+we.kulka || 0) - (st.kulka || 0)) * wsp(dt, 0.06)
    const v = we.v != null ? abs(we.v) : ruchC * mix(PRED.chod, PRED.bieg, st.bieg), dv = v - st.v; st.v += dv * wsp(dt, 0.08); st.wiatr = og(st.v * 0.34 + (slizg ? 1.1 : 0), 0, 1.5) * (plyw ? 0.25 : 1)

    // ── skok ──
    const graLiczy = we.wPowietrzu != null || we.vy != null, wLocie = we.wPowietrzu ?? !!(we.skok || we.spada); st.sama = !graLiczy; const wcisk = !!we.skok && !st.poprzSkok && !(graLiczy && we.wPowietrzu == null && wLocie); st.poprzSkok = !!we.skok; st.bufor = max(0, st.bufor - dt); st.odLad += dt
    if (wcisk && !plyw) { if (st.wPow || st.faza_sk) st.bufor = 0.9; else if (st.odLad < 0.42) { st.kolejka = 2; zacznijSkok(true) } else zacznijSkok(false) }
    st.tsk += dt
    if (st.faza_sk === 'przysiad' && st.tsk >= (st.maly ? 0.065 : SKOK.opoznienie)) { zd.wybij = st.moc; st.faza_sk = ''; st.sqv += 2.6 * st.moc; if (!graLiczy) { st.vy = SKOK.v0 * st.moc; st.wys = 0.001 } if (st.kolejka > 0) st.kolejka-- }
    const bylo = st.wPow
    if (graLiczy) { st.wPow = wLocie && !plyw; if (st.wPow && !bylo) { if (st.faza_sk) st.faza_sk = ''; else if ((we.vy ?? 0) > 1) st.sqv += 2.4 } const d = (we.vy ?? (st.wPow ? st.vyWid - SKOK.g * dt : 0)); st.vyWid = d; st.wys = max(0, +we.wys || 0) }
    else if (!plyw) { if (st.wys > 0 || st.vy > 0) { const g = SKOK.g * (abs(st.vy) < 1.1 ? 0.72 : st.vy < 0 ? 1.12 : 1); st.vy -= g * dt; st.wys += st.vy * dt; if (st.wys <= 0) { st.wys = 0; st.silaLad = -st.vy; st.vy = 0 } } st.wPow = st.wys > 0 || !!we.spada; st.vyWid = st.wys > 0 ? st.vy : we.spada ? max(-4.5, (st.vyWid || 0) - 11 * dt) : 0 }
    if (plyw) { if (st.sama) st.wys = st.wys > 0.002 ? st.wys * exp(-dt / 0.09) : 0; st.vy = 0; st.faza_sk = ''; st.kolejka = 0; st.wPow = false }
    if (st.wPow) { st.tPow = bylo ? st.tPow + dt : 0; st.vyMin = min(bylo ? st.vyMin : 0, st.vyWid) }
    if (bylo && !st.wPow) { const si = og(-(st.vyMin || 0) / 4.2, 0.25, 1.35); st.vyMin = 0; if (!plyw) { zd.laduj = min(1, si); st.odLad = 0; st.sila = si; st.sqv -= 4.6 * si; if (si > 0.6) st.mruga = max(st.mruga, 0.85); if (st.bufor > 0 && !st.kolejka) { st.kolejka = 2; st.bufor = 0 } if (st.kolejka > 0) zacznijSkok(true) } }

    // ── faza kroku: długość kroku rośnie z prędkością, więc stopy się nie ślizgają ──
    const drepcze = max(0, abs(st.skret) - 0.12) * (1 - gl(0.05, 0.25, st.ruch)), dlk = (mix(0.47, 1.02, gl(0.66, 2.5, st.v)) + 0.19 * max(0, st.v - 2.5)) * (1 - 0.45 * st.ciasno), cz = st.v / dlk + drepcze * 1.7, f0 = st.faza
    st.faza = (st.faza + cz * dt) % 1; if (!st.wPow && !plyw && !slizg && cz > 0.2) { if (st.faza < f0) zd.krokL = true; if (f0 < 0.5 && st.faza >= 0.5) zd.krokP = true }
    st.plywFaza += dt * mix(0.9, nurk ? 1.15 : 1.75, og(st.ruch)); const aktywny = ruchC > 0.05 || wcisk || plyw || slizg || ciasno > 0.05 || st.wPow || st.faza_sk || abs(skC) > 0.25 || we.radosc || we.zdziwienie || st.trzepT >= 0
    if (aktywny && !we.spij) { if (st.sen > 0.3) { st.mruga = 1; st.sqv += 0.8 } st.odRuchu = 0; st.odGestu = 0; st.nastGest = 4 + 2 * los() } else { st.odRuchu += dt; st.odGestu += dt }

    // ── wagi ruchów ──
    const cel = {}; for (const r of RUCHY) cel[r] = 0
    const sen = !!we.spij || st.odRuchu > 34, senny = sen || st.odRuchu > 27; st.sen += ((sen ? 1 : senny ? 0.55 : 0) - st.sen) * wsp(dt, sen ? 1.1 : senny ? 1.6 : 0.16)
    if (plyw) { if (nurk) cel.nurkuje = 1; else { cel.plywa = gl(0.03, 0.4, st.ruch); cel.unosi = 1 - cel.plywa } }
    else if (st.wPow) { const y = st.vyWid; cel.wgore = gl(0.5, 2.1, y); cel.spada = gl(-0.4, -2.4, y); cel.szczyt = max(0, 1 - cel.wgore - cel.spada) }
    else if (slizg) cel.slizg = 1
    else { const idz = max(gl(0.02, 0.35, st.ruch), gl(0, 0.3, drepcze) * 0.8), b = we.v != null || PRED.chod > 1.6 ? max(gl(1.25, 2.2, st.v), 0) : gl(0.15, 0.9, st.bieg); cel.stoi = 1 - idz; cel.idzie = idz * (1 - b); cel.biegnie = idz * b; const lad = (1 - gl(0.05, 0.34, st.odLad)) * og(st.sila || 0) * (1 - 0.45 * idz); for (const r of ['stoi', 'idzie', 'biegnie']) cel[r] *= 1 - lad; cel.laduje = lad
      if (st.faza_sk === 'przysiad') { for (const r of RUCHY) cel[r] *= 0.1; cel.przysiad = 0.9 } if (senny && !aktywny) { cel.siedzi = cel.stoi; cel.stoi = 0 } const c = gl(0, 1, st.ciasno); if (c > 0.001) { for (const r of RUCHY) cel[r] *= 1 - c; cel.ciasno = c } }
    { const c = gl(0, 1, st.kulka); if (c > 0.001) { for (const r of RUCHY) cel[r] = (cel[r] || 0) * (1 - c); cel.kulka = c } }
    let suma = 0; for (const r of RUCHY) { const tau = r === 'kulka' ? 0.05 : r === 'przysiad' ? 0.035 : st.wPow || st.odLad < 0.12 ? 0.05 : r === 'siedzi' && senny ? 0.35 : plyw ? 0.14 : 0.085; w[r] += (cel[r] - w[r]) * wsp(dt, tau); suma += w[r] } let naj = 'stoi'
    pozy(dt); for (const n of NAZWY) X[n] = 0; for (const r of RUCHY) { const a = w[r] / suma; if (a > (w[naj] / suma)) naj = r; if (a < 0.002) continue; const p = P[r]; for (const n of NAZWY) X[n] += p[n] * a } zd.stan = naj

    // ── rozglądanie: oczy wyprzedzają głowę ──
    const spok = (w.stoi / suma) * (1 - st.sen), pl = max(spok, 0.35 * (w.idzie + w.unosi) / suma)
    if (we.patrzNa) { v1.copy(we.patrzNa).applyMatrix4(m1.copy(obj.matrixWorld).invert()).sub(v2.set(0, 0.7, 0)); wz.cy = og(Math.atan2(-v1.x, -v1.z), -1.1, 1.1); wz.cp = og(Math.atan2(v1.y, Math.hypot(v1.x, v1.z)), -0.6, 0.7) }
    else if ((wz.nast -= dt) < 0) { const du = los() < 0.35; wz.nast = du ? 0.6 + los() * 1.2 : 1.4 + los() * 2.8; const c0 = wz.cy; wz.cy = los() < 0.3 ? 0 : (los() * 2 - 1) * 0.85; wz.cp = (los() * 2 - 1) * 0.22 + 0.04; if (abs(wz.cy - c0) > 0.6 && st.mruga <= 0) st.mruga = 1 }
    { const k = we.patrzNa ? 1 : pl, cy = wz.cy * k, cp = wz.cp * k, om = 8.5, z = 0.85, n = 2, h = dt / n; for (let i = 0; i < n; i++) { wz.vy += (om * om * (cy - wz.y) - 2 * z * om * wz.vy) * h; wz.y += wz.vy * h; wz.vp += (om * om * (cp - wz.p) - 2 * z * om * wz.vp) * h; wz.p += wz.vp * h } wz.ey += (og((cy - wz.y) * 1.9 + cy * 0.3, -1, 1) - wz.ey) * wsp(dt, 0.04); wz.ep += (og((cp - wz.p) * 2.2 + cp * 0.8, -1, 1) - wz.ep) * wsp(dt, 0.04)
      X.gry += wz.y * 0.8; X.kry += wz.y * 0.2; X.grx += wz.p * 0.9; X.grz -= wz.y * 0.10; X.ex += -wz.ey; X.ey += wz.ep; X.ul += 0.10 * max(0, wz.y); X.up += 0.10 * max(0, -wz.y) }
    // zakręt: głowa prowadzi, ciało się kładzie
    const zk = st.skret * (0.35 + 0.65 * og(st.v / PRED.bieg)); X.gry -= 0.42 * st.skret; X.brz -= 0.16 * zk; X.kry -= 0.12 * st.skret; X.ex += 0.6 * st.skret; X.oy2 += 0.55 * st.skret
    // rozpęd i hamowanie
    { const a = og(dv * 3.2, -3, 3), k = 95, c = 9, n = 2, h = dt / n; for (let i = 0; i < n; i++) { st.pochv += (k * ((-0.055) * a - st.poch) - c * st.pochv) * h; st.poch += st.pochv * h } const z = 1 - og((w.slizg + w.plywa + w.nurkuje) / suma); X.brx += st.poch * z; X.grx -= st.poch * 0.7 * z; if (a < -0.4) { X.slr += 0.18 * -a * z * 0.4; X.spr += 0.18 * -a * z * 0.4 } }

    // ── gesty ──
    if (st.gest) { const g = GESTY[st.gest]; st.gt += dt; const u = st.gt / g[0]; if (u >= 1 || (aktywny && !st.gwyj)) { if (u >= 1) { st.gest = null; st.gsila = 0 } else st.gwyj = true } if (st.gest) { if (st.gwyj) { st.gsila -= dt / 0.18; if (st.gsila <= 0) { st.gest = null } } else st.gsila = 1; if (st.gest) { const e = gl(0, 0.16, u) * gl(1, 0.84, u); if (st.gsila >= 1) g[1](X, u, e, st.gz); else { const kop = KOP; for (const n of NAZWY) kop[n] = X[n]; g[1](kop, u, e, st.gz); for (const n of NAZWY) X[n] = mix(X[n], kop[n], gl(0, 1, st.gsila)) } } } }
    else if (!senny && st.odRuchu > 3 && st.odGestu > st.nastGest) { st.gest = KOLEJ[nrGestu++ % KOLEJ.length]; st.gt = 0; st.gz = los() < 0.5 ? -1 : 1; st.gwyj = false; st.gsila = 1; st.odGestu = 0; st.nastGest = GESTY[st.gest][0] + 2.2 + los() * 3 }
    // senność: głowa opada i wraca, potem sen
    if (st.sen > 0.02) { const sn = st.sen, kiw = sen ? 0 : Math.pow(max(0, sin(st.t * 1.35)), 3) - 0.5 * dzwon((st.t * 1.35 / TAU) % 1 - 0.47, 0.035); X.grx -= 0.38 * kiw * sn; X.lg = mix(X.lg, sen ? 1 : 0.62 + 0.36 * max(0, kiw), gl(0, 0.6, sn)); X.ld *= 1 - sn; X.us = mix(X.us, 0.75, sn); X.zr = mix(X.zr, 0.9, sn); if (sen) { X.ot = max(X.ot, 0.10 * (0.5 + 0.5 * sin(st.t * TAU * 0.2)) * gl(0.8, 1, sn)); X.ok = 0.6 * gl(0.8, 1, sn) } }

    // ── radość ──
    if (we.radosc && !st.popRad && st.radoscT < 0) { st.radoscT = 0; st.zdziwT = -1 } st.popRad = !!we.radosc
    st.obrDod = 0; st.grunt += ((st.wPow ? 0 : 1) - st.grunt) * wsp(dt, 0.07)
    if (st.radoscT >= 0) { st.radoscT += dt; const t = st.radoscT, D = 1.85, e = gl(0, 0.10, t) * gl(D, D - 0.35, t), spk = 1 - og((w.idzie + w.biegnie + w.plywa + w.nurkuje + w.slizg + w.ciasno) / suma), par = (a, b) => { const u = og((t - a) / (b - a)); return 4 * u * (1 - u) }, h1 = par(0.16, 0.60), h2 = par(0.70, 1.20), wl = st.grunt; X.oy += (0.24 * h1 + 0.36 * h2) * mix(0.35, 1, spk) * wl; X.s += ((t < 0.16 ? -0.24 * sin(PI * t / 0.16) : 0) + 0.10 * h1 + 0.14 * h2 - 0.17 * (dzwon(t - 0.65, 0.05) + dzwon(t - 1.25, 0.06))) * wl
      st.obrDod = -TAU * gl(0.68, 1.22, t) * (spk > 0.6 || st.radObr ? 1 : 0); st.radObr = st.obrDod !== 0 && t < D - 0.05; const ma = sin(t * TAU * 4.2); X.la = mix(X.la, 2.7 + 0.22 * ma, e); X.pa = mix(X.pa, 2.7 - 0.22 * ma, e); X.lb = mix(X.lb, 0.62, e); X.pb = mix(X.pb, 0.62, e); X.ll = mix(X.ll, 0.12, e); X.pl = mix(X.pl, 0.12, e); X.grx += 0.16 * e; X.grz += 0.10 * sin(t * TAU * 2.1) * e; X.oy2 += 0.95 * sin(t * TAU * 3.6) * e; X.op += 0.35 * e; X.lg = mix(X.lg, 0.92, e); X.ld = mix(X.ld, 1, e); X.ot = mix(X.ot, 0.8, e); X.us = mix(X.us, 1, e); X.slr -= 0.5 * (h1 + h2) * wl; X.spr -= 0.35 * (h1 + h2) * wl; X.slz += 0.04 * h2; X.pu += 0.18 * e; X.ul += 0.12 * e; X.up += 0.12 * e; if (t >= D) { st.radoscT = -1; st.obrDod = 0; st.radObr = false } }
    // ── zdziwienie: drgnięcie, uszy stają, ogon się puszy, potem zaciekawione wychylenie ──
    if (we.zdziwienie && !st.popZdz && st.zdziwT < 0 && st.radoscT < 0) { st.zdziwT = 0; st.sqv += 2.4 } st.popZdz = !!we.zdziwienie
    if (st.zdziwT >= 0) { st.zdziwT += dt; const t = st.zdziwT, D = 2.0, a = gl(0, 0.07, t) * gl(1.0, 0.62, t), c = gl(0.62, 1.0, t) * gl(D, D - 0.4, t), h = t < 0.3 ? 4 * (t / 0.3) * (1 - t / 0.3) : 0, dr = sin(t * 55) * 0.02 * a; X.oy += 0.10 * h * st.grunt; X.s += 0.07 * a; X.brx += 0.13 * a - 0.17 * c; X.grx += 0.05 * a + 0.13 * c; X.grz += 0.26 * c + dr; X.gz -= 0.02 * c; X.ul += 1.35 * a + 0.75 * c; X.up += 1.35 * a + 0.15 * c; X.la = mix(X.la, 1.35, a); X.pa = mix(X.pa, 1.35, a); X.lb = mix(X.lb, 0.75, a); X.pb = mix(X.pb, 0.75, a); X.ll = mix(X.ll, 0.9, a); X.pl = mix(X.pl, 0.9, a); X.la = mix(X.la, 1.5, c); X.lb = mix(X.lb, -0.1, c); X.ll = mix(X.ll, 1.25, c); X.lg = mix(X.lg, -0.05, max(a, c)); X.zr = mix(X.zr, 0.66, a); X.zr = mix(X.zr, 1.2, c); X.ot = mix(X.ot, 0.62, a); X.ok = mix(X.ok, 1, a); X.us = mix(X.us, 0.35, a); X.pu += 0.75 * a + 0.25 * c; X.op += 0.55 * a; if (t >= D) st.zdziwT = -1 }

    // ── płyn: mokre futro i otrzepywanie ──
    if (plyw) { st.mokre += (1 - st.mokre) * wsp(dt, 0.25); st.bylPlyn = true; st.trzepT = -1; st.naLadzie = 0 } else if (st.bylPlyn) { if (!st.wPow) st.naLadzie = (st.naLadzie || 0) + dt; if (st.naLadzie > 0.32) { st.bylPlyn = false; st.trzepT = 0 } }
    if (we.otrzep && st.trzepT < 0) st.trzepT = 0
    zd.otrzepuje = st.trzepT >= 0
    if (st.trzepT >= 0) { st.trzepT += dt; const t = st.trzepT, D = 1.75, e = gl(0.12, 0.42, t) * gl(1.42, 1.08, t), cz2 = TAU * 5.6, r = mix(1, 0.6, og(st.ruch)), a = i => sin(cz2 * (t - i * 0.028)) * e * r; const prz = gl(0, 0.16, t) * gl(0.5, 0.2, t)
      X.s += -0.13 * prz - 0.05 * e; X.brx -= 0.16 * (prz + e) * r; X.lb = mix(X.lb, 0.95, e); X.pb = mix(X.pb, 0.95, e); X.gry += 0.34 * a(0); X.grz += 0.52 * a(0.6); X.kry += 0.26 * a(1.6); X.krz += 0.14 * a(2); X.bry += 0.20 * a(3); X.bx += 0.014 * a(3); X.oy2 += 1.2 * a(4.4); X.lg = mix(X.lg, 1, max(e, prz)); X.ld = mix(X.ld, 0.85, max(e, prz)); X.us = mix(X.us, 0.25, e); X.la += 0.45 * a(2); X.pa -= 0.45 * a(2)
      if (t > 0.3) st.mokre += (0 - st.mokre) * wsp(dt, 0.28); X.pu += 0.42 * gl(1.02, 1.28, t) * gl(D + 0.5, 1.42, t); if (t > 1.3 && t - dt <= 1.3) st.sqv += 1.9
      if (e > 0.35 && J) { const ile = los() < dt * 46 ? 2 : 0; for (let i = 0; i < ile; i++) { const kt = los() * TAU, yy = 0.3 + los() * 0.6; v1.set(cos(kt) * 0.26, yy, sin(kt) * 0.24); kropla(v1, [cos(kt) * (1.4 + los() * 1.6), 0.8 + los() * 1.8, sin(kt) * (1.4 + los() * 1.4)], 0.014 + los() * 0.02, 0.75) } } if (t >= D + 0.5) st.trzepT = -1 }
    if (nurk && los() < dt * (2.2 + 3 * st.ruch)) { v1.set((los() - 0.5) * 0.06, 0.60, -0.31).applyMatrix4(MK[K.glow]); kropla(v1, [(los() - 0.5) * 0.2, 0.9 + los() * 0.5, 0.2], 0.012 + los() * 0.018, 1.2) }

    // ── mruganie ──
    if (st.wPow || st.odLad < 0.5 || (st.zdziwT >= 0 && st.zdziwT < 1.1)) st.nastMrug = max(st.nastMrug, 0.4); if ((st.nastMrug -= dt) < 0) { st.mruga = 1; st.nastMrug = los() < 0.18 ? 0.28 : 2.2 + los() * 3.4 } st.mruga = max(0, st.mruga - dt / 0.17); const mr = st.mruga > 0 ? sin(PI * og(st.mruga)) : 0

    // ── wygładzenie całości i sprężyna ciała ──
    const szyb = { lg: 0.02, ld: 0.04, ex: 0.02, ey: 0.02, oy: 0.008, slx: 0.02, sly: 0.016, slz: 0.016, slr: 0.02, spx: 0.02, spy: 0.016, spz: 0.016, spr: 0.02, s: 0.022, gry: 0.026, grz: 0.026, kry: 0.026, bry: 0.026, by: 0.022, ow: 0.03 }
    for (const n of NAZWY) G[n] += (X[n] - G[n]) * wsp(dt, szyb[n] ?? 0.042)
    { const n = max(1, Math.ceil(dt / 0.008)), h = dt / n, om = TAU * 3.7, z = 0.27; for (let i = 0; i < n; i++) { st.sqv += (om * om * (1 - st.sq) - 2 * z * om * st.sqv) * h; st.sq += st.sqv * h } st.sq = og(st.sq, 0.62, 1.32) }
    ustawKosci(G, st.sq)
    st.resztaDt = min(0.07, st.resztaDt + dt); const H = 1 / 110; while (st.resztaDt >= H) { symuluj(H, plyw); st.resztaDt -= H }
    futro(dt); for (let i = 0; i < NB; i++) MK[i].toArray(kosciGl, i * 16)

    // ── karta graficzna: twarz, futro, cień ──
    U.uCzas.value = st.t; { const g = max(G.lg, mr), d = max(G.ld, 0.55 * mr); U.uLid.value.set(g, d, g, d) }; U.uWzrok.value.set(og(G.ex, -1, 1), og(G.ey, -1, 1)); U.uZren.value.x = G.zr; U.uBuzia.value.set(G.us, og(G.ot), og(G.ok)); U.uMokre.value = st.mokre; U.uDlug.value = J.dlug * (1 - 0.30 * st.mokre); U.uPuch.value = G.pu
    zd.wys = st.wys + G.oy; const wc = max(0, (st.sama ? st.wys : +we.wys || 0) + G.oy); cien.position.y = 0.012 - (st.sama ? 0 : +we.wys || 0); const sc = 1 + 0.35 * min(1, wc) + 0.25 * (w.slizg + w.siedzi) / suma; cien.scale.set(sc * (1 + G.sx), sc * (1 + G.sz), 1); cien.material.uniforms.uMoc.value = plyw ? 0 : 0.62 / (1 + 2.4 * wc)
    let zyje = false; for (let i = 0; i < NK; i++) if (krZ[i] > 0) { zyje = true; krZ[i] -= dt; const j = i * 3; if (nurk) krV[j + 1] = mix(krV[j + 1], 1.2, dt * 2); else krV[j + 1] -= 9 * dt; krP[j] += krV[j] * dt; krP[j + 1] += krV[j + 1] * dt; krP[j + 2] += krV[j + 2] * dt; if (krZ[i] <= 0 || (!nurk && krP[j + 1] < -0.02)) { krZ[i] = 0; krR[i] = 0 } }
    krople.visible = zyje; if (zyje) { gk.attributes.position.needsUpdate = true; gk.attributes.aR.needsUpdate = true }
    return zd
  }
  const KOP = poza()

  krok(1 / 60, {}); st.t = los() * 20
  return {
    obj, krok, cien, kolory: { ...KO }, jakosc: jn, predkosc: PRED, skoki: SKOK, stan: st, material: { futro: mf, futro2: mf2, gladkie: mg, oczy: mo, buzia: mb }, jednostki: U,
    gest(n) { if (GESTY[n]) { st.gest = n; st.gt = 0; st.gz = 1; st.gwyj = false; st.gsila = 1; st.odRuchu = 3; st.odGestu = 0; st.nastGest = 9 } }, gesty: Object.keys(GESTY),
    warstwy(n) { n = Math.round(og(n, 4, 40)); const n2 = max(3, Math.round(n * J.warstw2 / J.warstw)); siatki.futro.instanceCount = n; siatki.futro2.instanceCount = n2 - 1; mf.uniforms.uWarstw.value = n; mf2.uniforms.uWarstw.value = n2 }, trojkaty: () => siatki.tri.futro * siatki.futro.instanceCount + siatki.tri.futro2 * (siatki.futro2.instanceCount + 1) + siatki.tri.reszta, trojkatySiatki: siatki.tri,
    przenies() { sw.nowy = true; for (const c of L) c.nowy = true; for (const f of fu) f.n = true }, // po nagłym przeniesieniu
    zwolnij() { for (const s of S) { s.geometry.dispose(); s.material.dispose() } gk.dispose(); mk.dispose(); cien.geometry.dispose(); cien.material.dispose(); wlos.dispose(); obj.removeFromParent() },
  }
}
