// Przekrój czołowy półkul przez tylną odnogę torebki wewnętrznej – góra każdej „drogi przez piętra”. Własny rysunek; do porównania ryc. 233 i 240 (t. IV, s. 380, 389).
import { symetria, elipsa, krzywa } from '../rdzen/klocki.js';
// obrys prawej połowy bez bruzd; od szczeliny podłużnej przez sklepistość, bruzdę boczną i płat skroniowy do środka
const SKLEP = [[6, -46], [6, -74], [14, -100], [44, -113], [84, -108], [122, -90], [152, -60], [169, -24], [170, 10]], SKRON = [[166, 44], [168, 66], [154, 90], [126, 103], [94, 100], [66, 86]];
/** pofałdowanie: bruzda to wąskie, zaokrąglone wcięcie, zakręt – łagodny pagórek między dwiema bruzdami */
function faldy(P, gdzie) {
  const L = krzywa(P, 2), n = L.length, W = [], nor = i => { const a = L[Math.max(0, i - 3)], b = L[Math.min(n - 1, i + 3)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / d, -(b[0] - a[0]) / d]; };
  const p = (t, o) => { const i = Math.max(0, Math.min(n - 1, Math.round(t * (n - 1)))), m = nor(i); return [L[i][0] + m[0] * o, L[i][1] + m[1] * o]; }; let pop = 0;
  const zakret = (a, b) => { const d = b - a; W.push(p(a + d * .24, 3.6), p(a + d * .5, 5.4), p(a + d * .76, 3.6)); };
  for (const [t, g] of gdzie) { zakret(pop, t); W.push(p(t - .011, -1), p(t - .006, -g * .6), p(t, -g), p(t + .006, -g * .6), p(t + .011, -1)); pop = t; } zakret(pop, 1); return { W, p };
}
const G = faldy(SKLEP, [[.15, 6], [.28, 13], [.385, 17], [.49, 24], [.6, 17], [.705, 21], [.81, 15], [.91, 12]]), T = faldy(SKRON, [[.27, 11], [.52, 13], [.8, 7]]);
/** miejsce na korze: t 0–1 od szczeliny podłużnej do bruzdy bocznej; w – ile w głąb */
export const naKorze = (t, w = 7) => G.p(t, -w);
export default {
  nazwa: 'Kora i torebka wewnętrzna', poziom: 'przekrój czołowy półkul', la: null, str: '104, 391', kora: 1, gladkosc: .92,
  obrys: symetria([[0, -40], ...G.W, [158, 22], [134, 14], [112, 8], [101, 8], [103, 17], [120, 22], [144, 30], [160, 36], ...T.W, [56, 78], [46, 66], [40, 74], [30, 78], [14, 71], [0, 67]]),
  pola: [
    { cel: 'cialo-modzelowate', n: 'ciało modzelowate', bezNazwy: 1, b: 'spoidlo', srodek: 1, k: [[0, -40], [30, -42], [58, -54], [74, -56], [60, -44], [36, -33], [0, -30]] },
    { cel: 'komora-boczna', n: 'komora boczna', b: 'pl', k: [[4, -27], [22, -30], [44, -39], [53, -35], [40, -22], [20, -13], [5, -15]] },
    { cel: 'komora-trzecia', n: 'komora trzecia', bezNazwy: 1, b: 'pl', srodek: 1, k: [[0, -6], [3.4, 6], [3, 26], [0, 34]] },
    { cel: 'jadro-ogoniaste', n: 'jądro ogoniaste', b: 'sz', k: elipsa(60, -27, 8, 12, 34) },
    { cel: 'wzgorze', n: 'wzgórze', b: 'sz', k: [[5, -8], [22, -14], [38, -8], [43, 8], [32, 24], [14, 22], [5, 12]] },
    { cel: 'galka-blada', n: 'gałka blada', b: 'sz2', k: [[62, 10], [76, -8], [82, 6], [80, 24], [68, 24]] },
    { cel: 'skorupa', n: 'skorupa', b: 'sz', k: [[80, -14], [92, -20], [101, -8], [101, 10], [92, 28], [84, 24], [86, 6]] },
    { cel: 'hipokamp', n: 'hipokamp', bezNazwy: 1, b: 'sz', k: [[56, 56], [68, 50], [80, 56], [78, 68], [66, 68], [70, 60], [60, 63]] },
  ],
};
