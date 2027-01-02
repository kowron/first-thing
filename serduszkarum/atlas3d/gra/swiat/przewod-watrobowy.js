// Przewód wątrobowy wspólny i coraz węższe przewody wewnątrzwątrobowe (aż do 0,1 mm), z odnogami; oraz „przewodzik”: przewód międzypłacikowy → kanalik żółcionośny Heringa (1 jednostka = 1 µm), gdzie komórki nabłonka rosną do wielkości maskotki.
import { mieszaj, materialZolci, ileKom, barwa, szum, cl, gl, lerp, TAU, kr, MIARA, komN } from './watroba-tkanka.js'; import { C, sciana, faldyPodluzne, wal, nastrojZolci } from './przewod-zolciowy.js'; const { cos, exp, abs, max, min, hypot, PI, sin } = Math;
const dolek = (s, th, w, L) => { let t = 0; for (const o of L) if (o) { const d = hypot(s - o.s, kr(th, o.th) * w.r); t = max(t, gl(o.r * 2.1, o.r, d)) } return t };
export const wspolny = {
  id: 'przewod-watrobowy', n: 'Przewód wątrobowy wspólny', miara: () => MIARA, gest: .42, ln: 72, margines: .5, szew: 2, nastroj: { ...nastrojZolci, uMgla: '#86363a', uGlow: '#ffbc78' },
  relief: (s, th, w) => faldyPodluzne(s, th, w, .08) + wal(s, th, w, w.pech) + wal(s, th, w, w.lewy), barwa: (s, th, i, k, m, w) => { sciana(s, th, i, k, m, w); const t = max(dolek(s, th, w, [w.pech]), .4 * dolek(s, th, w, [w.lewy])); mieszaj(k, k, C.dno, t * .55); m[1] *= 1 - .45 * t },
  material: o => materialZolci(o), plyn: { barwa: '#f0b42e', poziom: (s, w) => -(w.r - .28 * w.k) },
  karty: [{ karta: 'b-przewod-watrobowy', u: .80, th: .8 }, { karta: 'k-16-drogi-zolciowe', u: .66, th: -.8 }, { karta: 'k-16-boch-watroba', u: .56, th: .8 }, { karta: 'k-16-watroba', u: .46, th: -.8 }, { karta: 'k-16-boch-watroba-wneka', u: .36, th: .8 }, { karta: 'k-16-watroba-wneka', u: .26, th: -.8 }, { karta: 'k-16-watroba-funkcje', u: .13, th: .8 }], wejscia: [], zapis: [{ u: .3, th: 0, n: 'u wrót wątroby' }], groza: [],
};
export const wewnatrz = {
  id: 'przewody-wewnatrz', n: 'Wątroba · przewody żółciowe', miara: () => MIARA, gest: .42, ln: 68, margines: .45, szew: 1.2, nastroj: { ...nastrojZolci, uMgla: '#7e3032', uGlow: '#ffb876', uGest: .036, uNieboD: '#5c1632' },
  relief: (s, th, w) => faldyPodluzne(s, th, w, .06, 7) * gl(.01, .16, s - w.s0) + wal(s, th, w, w.lewy) + (w.odnogi || []).reduce((a, o) => a + wal(s, th, w, o), 0), barwa: (s, th, i, k, m, w) => { sciana(s, th, i, k, m, w); const t = .4 * dolek(s, th, w, [w.lewy, ...(w.odnogi || [])]); mieszaj(k, k, C.dno, t * .55); m[1] *= 1 - .45 * t },
  material: o => materialZolci(o), karty: [{ karta: 'k-16-przewody-lacza-sie', u: .72, th: .8 }, { karta: 'k-16-rak-watroby', u: .30, th: -.8 }], wejscia: [], zapis: [{ u: .55, th: 0, n: 'w głębi wątroby' }], groza: [],
};
/** jednostka = 1 µm: kanalik Heringa (5–6 komórek na obwodzie) → przewód międzypłacikowy → ujście do większych przewodów */
export const przewodzik = {
  id: 'przewodzik', n: 'Wątroba · przewód międzypłacikowy', miara: () => MIARA, gest: .30, ln: 84, margines: .42, szew: 2, nastroj: { uMgla: '#b0623c', uGlow: '#ffc484', uGest: .034, uNieboG: '#ffe0c4', uNieboD: '#6c2440', uKolKlucz: '#fff4dc', uKolLat: '#ffe2ae', uWodaK: '#e8b02c' },
  // komórki wypuklają się do światła – im ich mniej na obwodzie, tym wyraźniej (krata ta sama co w cieniowaniu)
  relief: (s, th, w) => { const ln = Math.log2(max(10, TAU * w.r / 10)) - 3.32, j = Math.floor(ln), f = gl(.55, .95, ln - j), su = w.rura.miarka(s), A = q => komN(su, th, 10 * 2 ** q); const wy = q => TAU * w.r / (10 * 2 ** q) * .24 * gl(2.3, 1.2, q); return (lerp(wy(j) * A(j), f ? wy(j + 1) * A(j + 1) : 0, f) + w.r * .03 * szum(s / (w.r * 1.7), th * 5 / TAU, 5) - w.r * .02) * gl(1, 7, s - w.s0) * gl(4, 40, w.s1 - s) }, barwa: (s, th, i, k, m, w) => { const g = cl(.5 - i.zag); mieszaj(k, C.bok, C.gora, g); m[0] = ileKom(w.r, 1); m[2] = .7; m[3] = .6 * gl(2.2, .2, abs(kr(th))) },
  material: o => materialZolci(o), karty: [{ karta: 'k-16-miedzyplacikowe', u: .62, th: -.8 }, { karta: 'k-16-hering', u: .13, th: .8 }, { karta: 'k-16-komorki-macierzyste', u: .30, th: -.8 }], zapis: [{ u: .5, th: 0, n: 'w przewodziku' }], groza: [], wejscia: [],
};
export default wspolny;
