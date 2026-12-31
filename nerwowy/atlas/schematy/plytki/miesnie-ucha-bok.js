// Mięśnie i więzadła małżowiny od boku (przód po lewej): trzy mięśnie dookoła ucha i cztery z sześciu mięśni samej małżowiny, na chrząstce bez skóry.
// Własny rysunek; przyczepy i przebieg mięśni i więzadeł sprawdzone z opisem (t. V, s. 392–394, 398).
import { elipsa, pas, podklad } from '../rdzen/klocki.js';
import { bok, bokWierzch } from './_chrzastka-ucha.js';
const nieme = new Set(['malzowina-uszna', 'kolec-obrabka', 'blaszka-skrawka']), M = (id, k, L, o = {}) => [id, 'miesien', k, { wl: { linie: L }, wys: 1, brzeg: ['#7A3A30', .5, .4], ...o }];
export default podklad({
  id: 'miesnie-ucha-bok', nazwa: 'Mięśnie małżowiny', poziom: 'od strony bocznej', la: null, str: 't. V, s. 392–394', bezOdbicia: 1, pole: [-128, -146, 118, 106], malarz: { okno: 12, naczynka: .6 },
  tlo: [['powiez', [[-190, -200], [190, -200], [190, 160], [-190, 160]], { gladkosc: 0, kol: '#EADFD3', wl: { linie: [[[-160, -60], [0, -120], [160, -60]], [[-160, 60], [-60, 20], [60, 30], [160, 60]]] }, sila: .3 }], ['kosc', pas([[-190, 24], [-120, 14], [-76, 6], [-50, 10]], [20, 18, 14, 8]), {}], ['sciegno', [[72, 26], [100, 14], [150, 30], [150, 130], [104, 150], [78, 90]], { kol: '#E4D3BC', wl: 70, sila: .5, miekko: 2 }]],
  pola: [
    M('miesien-uszny-gorny', [[-60, -140], [-20, -152], [40, -152], [78, -136], [40, -76], [10, -72], [-14, -70]], [[[-58, -140], [-8, -76]], [[-20, -152], [4, -74]], [[36, -152], [14, -74]], [[76, -138], [34, -76]]], { w: [14, -114] }),
    M('miesien-uszny-tylny', [pas([[116, -22], [84, -14], [50, -8]], [9, 9, 7]), pas([[118, -2], [84, 2], [50, 2]], [9, 9, 7])], [[[118, -10], [50, -4]]], { w: [86, -14] }), M('miesien-uszny-przedni', [[-124, -78], [-104, -74], [-44, -34], [-38, -22], [-52, -20], [-122, -40]], [[[-124, -76], [-40, -28]], [[-122, -42], [-42, -24]]], { w: [-88, -52] }),
    ['wiezadlo-uszne-przednie', 'sciegno', [[-112, 0], [-76, -6], [-44, -18], [-38, -10], [-40, 4], [-46, 14], [-78, 8], [-112, 10]], { w: [-78, 1], wys: 1, wl: 0 }], ['nerw-uszny-tylny', 'nerw', [pas([[30, 128], [66, 96], [82, 56], [86, 16], [82, -14]], [3.4, 3.2, 2.8, 2.2, 1.2]), pas([[86, 20], [100, 0], [104, -18]], [1.8, 1.4, .8])], { w: [80, 62] }], ['nerw-twarzowy', 'nerw', [pas([[30, 130], [-10, 112], [-56, 92], [-86, 56], [-98, 10], [-96, -40]], [5, 4.6, 4, 3, 2.4, 1.2]), pas([[-88, 50], [-110, 20], [-114, -40]], [2.4, 1.8, 1])], { w: [-60, 88] }],
    ...bok.map(q => (nieme.has(q[0]) ? q : [0, ...q.slice(1)])), ['malzowina-uszna', 0, [[-24, -58], [10, -84], [52, -60], [60, -10], [42, 50], [16, 44], [30, -10], [10, -60]], { w: [54, 14] }],
    M('miesien-skrawka', [[-41, 12], [-34, 8], [-25, 10], [-23, 24], [-24, 38], [-32, 42], [-41, 34], [-43, 22]], [[[-33, 8], [-33, 42]]], { od: 1, w: [-33, 26] }), M('miesien-przeciwskrawka', pas([[3, 41], [18, 41], [34, 47]], [7, 8, 6]), [[[3, 41], [18, 41], [34, 47]]], { od: 1, w: [22, 42] }),
    M('miesien-wiekszy-obrabka', pas([[-40, -23], [-36, -38], [-29, -55], [-18, -69]], [5, 8, 8, 4]), [[[-40, -23], [-36, -38], [-29, -55], [-18, -69]]], { od: 1, w: [-34, -42] }), M('miesien-mniejszy-obrabka', pas([[-32, -19], [-20, -13], [-8, -8.5]], [4, 7, 3.4]), [[[-32, -19], [-8, -8]]], { od: 1, w: [-20, -13] }),
  ],
  wierzch: bokWierzch,
});
