// Móżdżek przecięty poziomo na wysokości jąder: w istocie białej półkul jądro zębate, przyśrodkowo od niego czopowate, kulkowate i jądro wierzchu. Własny rysunek; porównane z ryciną i opisem jąder (t. IV, s. 211–215).
import { symetria, elipsa, pas, podklad, drzewkoZycia } from '../rdzen/klocki.js';
const PRAWA = [[0, -26], [10, -30], [26, -38], [42, -58], [62, -62], [86, -54], [108, -34], [120, -6], [120, 24], [108, 52], [86, 76], [58, 90], [32, 92], [14, 82], [6, 70], [0, 72]], OBR = symetria(PRAWA);
const PNIE = [[[40, -18], [54, -40], [60, -58]], [[52, -14], [74, -32], [88, -46]], [[60, -6], [88, -14], [108, -24]], [[64, 6], [92, 8], [114, 6]], [[62, 16], [88, 28], [108, 36]], [[56, 28], [76, 46], [92, 62]], [[46, 36], [58, 58], [68, 80]], [[34, 40], [38, 62], [42, 86]], [[24, 40], [22, 60], [22, 80]]], R = PNIE.map(P => P.map(([x, y]) => [-x, y])), SR = [[[0, 8], [0, 34], [0, 62]]];
// pofałdowany woreczek jądra zębatego z wnęką otwartą ku przodowi i do środka
const ZEB = Array.from({ length: 101 }, (_, i) => { const u = i / 100, a = -1.75 + u * 5.0, f = 2.3 * Math.sin(u * Math.PI * 25) * Math.min(1, 8 * u, 8 * (1 - u)); return [Math.round((50 + (16 + f) * Math.cos(a) - 6 * Math.sin(a)) * 10) / 10, Math.round((14 + (22 + f) * Math.sin(a) + 3 * Math.cos(a)) * 10) / 10]; });
export default podklad({
  id: 'mozdzek-jadra', nazwa: 'Móżdżek', poziom: 'przekrój poziomy przez jądra', la: 'cerebellum', str: '211–215',
  obrys: OBR,
  tlo: [['mi', [[0, -96], [22, -98], [42, -88], [48, -68], [44, -50], [30, -42], [18, -40], [0, -44]], { srodek: 1, wl: 0 }], ['wl', [[34, -84], [48, -72], [58, -52], [52, -34], [40, -30], [32, -46], [38, -66]], { miekko: 2 }]],
  pola: [
    { b: 'mozdzek', k: OBR, jeden: 1, galezie: drzewkoZycia([...PNIE, ...R, ...SR], OBR, { gr: 2.6, co: 7, dl: 20, odstep: 5.6 }) },
    ['cialo-rdzenne-mozdzku', 'wl', [[8, -20], [28, -30], [48, -28], [64, -12], [70, 8], [62, 28], [44, 42], [24, 44], [10, 34], [4, 10]], { w: [66, 14], miekko: 4, brzeg: null, wl: [48, 60] }], [0, 'wl', [[0, -8], [12, -10], [12, 14], [0, 16]], { srodek: 1, miekko: 3, brzeg: null }],
    ['komora-czwarta', 'jama', [[0, -42], [14, -40], [24, -34], [14, -24], [6, -16], [0, -13]], { srodek: 1, w: [0, -30] }], ['robak-mozdzku', 0, [[0, -12], [11, -12], [12, 20], [10, 60], [0, 70]], { srodek: 1, w: [0, 44] }], ['polkule-mozdzku', 0, [[20, -40], [62, -62], [108, -34], [121, 10], [108, 52], [58, 90], [16, 82], [22, 30]], { w: [98, 44] }], ['kora-mozdzku', 0, pas([[62, -60], [86, -52], [108, -34], [119, -6], [119, 24], [107, 52], [85, 75], [58, 88]], 8), { w: [118, 10] }],
    ['jadro-zebate', 'sz', pas(ZEB, 3.4), { w: [66, 20], miekko: .6, cienkie: 1 }], ['wneka-jadra-zebatego', 'bi', elipsa(50, 12, 10, 15), { w: [50, 14], miekko: 3, brzeg: null }], ['jadro-czopowate', 'sz', pas([[31, -6], [33, 6], [35, 18]], 5), { w: [33, 4] }], ['jadro-kulkowate', 'sz', [elipsa(23, 0, 3.4, 4), elipsa(24, 11, 3, 3.6)], { w: [23, 1] }], ['jadro-wierzchu', 'sz', elipsa(8, -2, 4.6, 6.4, 12), { w: [8, -2] }],
    ['konar-gorny-mozdzku', 0, [[32, -22], [44, -20], [42, -6], [34, -8]], { w: [38, -14] }], ['konar-srodkowy-mozdzku', 0, [[34, -84], [48, -72], [58, -52], [52, -34], [40, -30], [32, -46], [38, -66]], { w: [48, -52] }], ['most', 0, [[0, -96], [22, -98], [42, -88], [40, -66], [30, -44], [0, -44]], { srodek: 1, w: [12, -76] }], ['jadra-mozdzku', 0, elipsa(38, 8, 30, 24), { w: [40, -14] }],
  ],
});
