// Przewód żółciowy wspólny: złocista, gładka błona śluzowa z podłużnymi fałdami (niżej coraz wyraźniejszymi), cienkim strumieniem żółci na dnie; u góry ujście przewodu pęcherzykowego. Wspólna ściana wszystkich większych dróg żółciowych.
import { mieszaj, materialZolci, ileKom, barwa, szum, cl, gl, lerp, TAU, kr, MIARA } from './watroba-tkanka.js'; const { cos, exp, abs, max, min, hypot, pow } = Math;
export const C = { dno: barwa('#6a1a2c'), bok: barwa('#cc5a62'), gora: barwa('#f8a894'), zl: barwa('#f0a83a') };
/** wspólna błona śluzowa przewodów; um = ile µm ma jednostka świata (1000 w mm) */
export function sciana(s, th, i, k, m, w, um = 1000, zl = .75) { const g = cl(.46 - i.zag * 1.3); mieszaj(k, g < .5 ? C.dno : C.bok, g < .5 ? C.bok : C.gora, g < .5 ? g * 2 : g * 2 - 1); m[0] = ileKom(w.r, um); m[2] = cl(.4 + g * .5); m[3] = zl * gl(2.4, .2, abs(kr(th))) }
/** podłużne fałdy: płytkie, falujące; f = siła [ułamek promienia] */
export const faldyPodluzne = (s, th, w, f, n = 9) => { const a = th * n / TAU, r = w.r; return r * f * (.5 + .5 * cos(a * TAU + 1.1 * szum(s / (r * 3.2), th * 6 / TAU, 6) * 2.4)) ** 1.6 * (1 + .5 * szum(s / (r * 2.1) + 5, th * 5 / TAU, 5)) + r * .035 * szum(s / (r * .55), th * 14 / TAU, 14) };
/** wał wokół ujścia bocznej odnogi, żeby otwór miał miękki brzeg */
export const wal = (s, th, w, o) => { if (!o) return 0; const d = hypot(s - o.s, kr(th, o.th) * w.r); return o.r * .30 * exp(-(((d - o.r * 1.32) / (o.r * .34)) ** 2)) };
export const nastrojZolci = { uMgla: '#8c3a36', uGlow: '#ffc07c', uGest: .030, uNieboG: '#ffdacb', uNieboD: '#641a38', uKolKlucz: '#fff1de', uKolLat: '#ffdcac', uWodaK: '#e8b02c' };
const kraina = {
  id: 'przewod-zolciowy', n: 'Przewód żółciowy wspólny', miara: () => MIARA, gest: .42, ln: 72, margines: .5, szew: 2, nastroj: nastrojZolci,
  relief: (s, th, w) => faldyPodluzne(s, th, w, lerp(.07, .17, gl(.45, 1, w.u))) + wal(s, th, w, w.pech) + wal(s, th, w, w.trz), barwa: (s, th, i, k, m, w) => { sciana(s, th, i, k, m, w); for (const o of [w.pech, w.trz]) if (o) { const d = hypot(s - o.s, kr(th, o.th) * w.r), t = gl(o.r * 2.1, o.r * 1.0, d); mieszaj(k, k, C.dno, t * .55); m[1] *= 1 - .45 * t } },
  material: o => materialZolci(o), plyn: { barwa: '#f0b42e', poziom: (s, w) => -(w.r - .30 * w.k) },
  karty: w => [{ karta: 'b-przewod-zolciowy', u: .92, th: .8 }, { karta: 'k-16-przewod-zolciowy', u: .80, th: -.75 }, { karta: 'k-16-cholangiocyty', u: .56, th: .8 }, { karta: 'k-16-przewody-warstwy', u: .32, th: -.8 }, { karta: 'k-16-bilirubina-droga', u: .15, th: .8 }], wejscia: [], zapis: [{ u: .90, th: 0, n: 'nad brodawką' }, { u: .12, th: 0, n: 'przy przewodzie pęcherzykowym' }], groza: [], przystanki: [],
};
export default kraina;
