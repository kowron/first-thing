// Chrząstka ucha zewnętrznego opisana raz dla dwóch schematów (chrząstka, mięśnie): od boku (przód po lewej) i od strony głowy (przód po prawej).
// Własny rysunek; części, cieśń, ogon i kolec obrąbka, obie szczeliny, blaszka skrawka, wyniosłości po stronie głowy, dół grobelki i mostek sprawdzone z opisem (t. V, s. 387–392). Proporcje z rzeźby małżowiny.
import { elipsa, pas } from '../rdzen/klocki.js';
const B = '#DCE2DA', J = '#EEF0E8', C = '#A9B8B4', G = '#8A9C9B';
export const w = (cel, k, kol, o = {}) => [cel, 'chrzastka', k, { kol, brzeg: null, miekko: 2.6, ...o }];
export const MALZ = [[-46, -22], [-39, -30], [-34, -38], [-27, -60], [-10, -79], [10, -84], [36, -78], [52, -60], [60, -32], [58, 0], [51, 27], [42, 49], [36, 61], [30.5, 58], [31, 46], [27, 34], [23, 42], [15, 48], [2, 50], [-8, 54], [-12, 44], [-22, 30], [-27, 10], [-25, -6], [-29, -14], [-38, -15]];
export const SKR = [[-33, -1], [-24, 1], [-19, 12], [-17, 26], [-10, 38], [-3, 51], [-8, 58], [-18, 57], [-30, 49], [-41, 37], [-46, 22], [-43, 7]], PLATEK = [[-26, 60], [-8, 58], [12, 52], [28, 60], [34, 66], [18, 76], [8, 90], [-6, 96], [-20, 88], [-27, 72]];
const lp = (P, s) => pas(P.map(([x, y]) => [-x, y]), s), RAB = [[-14, -5], [-26, -15], [-33, -32], [-25, -56], [-8, -73], [12, -77], [34, -70], [47, -54], [53, -30], [51, 0], [44, 26], [36, 48]], lus = k => (k.e ? { ...k, e: [-k.e[0], k.e[1], k.e[2], k.e[3], -k.e[4]] } : k.map(([x, y]) => [-x, y]));
const brzeg = { brzeg: ['#6E7F80', .8, .55], miekko: .5 };
export const bok = [
  ['platek-malzowiny', 'skora', PLATEK, { kol: '#EFCDB9', kryc: .55, miekko: .6, brzeg: ['#B4866E', .8, .6], w: [-6, 82] }],
  ['chrzastka-przewodu-sluchowego', 'chrzastka', [[-30, 0], [-6, -8], [10, 0], [12, 24], [0, 46], [-16, 52], [-34, 40]], { kol: G, brzeg: null, w: [-6, 44] }], [0, 'jama', elipsa(-10, 12, 12, 17, -12), { kol: '#4E3A38', brzeg: null, miekko: 3 }],
  ['chrzastka-malzowiny-usznej', 'chrzastka', MALZ, { kol: B, ...brzeg, wys: 1.4, w: [54, 6] }],
  w('czolenko', pas([[22, -66], [39, -54], [45, -30], [43, -2], [36, 22], [29, 38]], [4, 8, 10, 10, 8, 3]), C, { w: [43, -14] }),
  w('obrabek', pas(RAB, [4, 7, 9, 11, 12, 12, 12, 11, 10, 9, 8, 5]), J, { miekko: 1.2, w: [49, -48] }),
  w('dol-trojkatny', [[0, -52], [13, -54], [22, -40], [21, -32], [6, -39], [-12, -42], [-16, -46]], C, { w: [6, -46] }),
  w('grobelka', [pas([[20, 38], [26, 22], [32, 4], [33, -14], [28, -28]], [8, 12, 14, 15, 13]), pas([[29, -24], [26, -44], [15, -62]], [12, 9, 6]), pas([[29, -24], [12, -34], [-8, -40], [-18, -41]], [11, 9, 8, 6])], J, { miekko: 1.6, w: [31, 8] }),
  w('muszla-malzowiny', [[-18, -30], [-2, -32], [14, -27], [23, -14], [23, 6], [20, 24], [8, 34], [0, 30], [2, 8], [-8, -8], [-20, -14]], C, { w: [14, 6], miekko: 4 }), w(0, [[-18, -28], [0, -30], [16, -24], [20, -12], [2, -13], [-14, -19]], G, { miekko: 3.4 }),
  w('odnoga-obrabka', pas([[-30, -20], [-16, -12], [-3, -7], [12, -6]], [9, 9, 7, 3]), J, { miekko: 1.2, w: [-8, -9] }), w('kolec-obrabka', [[-46, -22], [-38, -30], [-30, -26], [-30, -16], [-37, -16]], J, { miekko: 1.4, w: [-40, -22] }),
  w('ogon-obrabka', [[51, 24], [45, 45], [37, 62], [29.5, 59], [31, 46], [38, 28]], J, { miekko: 1.6, w: [37, 54] }),
  w('przeciwskrawek', [[-2, 34], [6, 26], [17, 28], [21, 38], [13, 46], [2, 46]], J, { miekko: 1.4, w: [10, 34] }), w('ciesn-chrzastki-ucha', [[-13, 42], [0, 42], [4, 51], [-6, 59], [-16, 54]], B, { w: [-4, 52] }),
  w('blaszka-skrawka', SKR, B, { ...brzeg, wys: 1.6, w: [-37, 26] }), w('skrawek', [[-33, 2], [-26, 4], [-21, 14], [-20, 27], [-28, 32], [-38, 24], [-41, 12]], J, { miekko: 2.6, w: [-30, 16] }),
  [0, 'powiez', pas([[-33, -13], [-32, -7], [-29, -2]], [9, 7, 8]), { kol: '#E6D6C6', kryc: .75, miekko: 1 }], ['wciecie-krancowe-ucha', 0, elipsa(-31, -7, 7, 6), { w: [-31, -7] }], ['szczelina-przeciwskrawkowo-obrabkowa', 0, [[24, 40], [27, 30], [32, 40], [31, 56], [25, 52]], { w: [27.6, 46] }],
];
export const bokWierzch = [['pasma', RAB.slice(2, 11).map(([x, y]) => [x * .96 + .6, y * .96]), { szer: 3, ile: 4, sila: .45, kol: '#8FA09E', cien: '#8FA09E' }], ['pasma', RAB.slice(3, 9).map(([x, y]) => [x * 1.03, y * 1.03 - 1]), { szer: 4, ile: 4, sila: .5, kol: '#FFFFFF' }]];
export const tyl = [
  ['platek-malzowiny', 'skora', lus(PLATEK), { kol: '#EFCDB9', kryc: .55, miekko: .6, brzeg: ['#B4866E', .8, .6], w: [6, 82] }],
  ['chrzastka-malzowiny-usznej', 'chrzastka', lus(MALZ), { kol: B, ...brzeg, wys: 1.4, w: [-56, -36] }],
  w(0, lp(RAB, [4, 5, 5, 5, 6, 6, 6, 5, 5, 5, 5, 4]), C, { miekko: 1.6 }), w('wynioslosc-czolenka', lp([[18, -68], [37, -57], [45, -32], [44, -4], [38, 20], [33, 36]], [6, 11, 13, 13, 11, 5]), J, { w: [-44, -20], miekko: 3 }),
  w('wynioslosc-dolka-trojkatnego', lus([[-14, -46], [0, -60], [15, -62], [24, -46], [22, -36], [6, -40], [-10, -40]]), J, { w: [-8, -51], miekko: 3.4 }),
  w('dol-grobelki', lp([[22, 38], [27, 22], [32, 4], [32, -14], [27, -28]], [4, 7, 8, 8, 8]), G, { w: [-31, 8], miekko: 2.4 }), w(0, lp([[27, -28], [12, -35], [-8, -40], [-22, -42]], [8, 6, 5, 4]), G, { miekko: 2 }),
  w('wynioslosc-muszli', lus([[-22, -34], [-2, -34], [16, -28], [25, -12], [25, 8], [20, 28], [6, 40], [-10, 40], [-21, 22], [-24, 0], [-28, -16]]), J, { w: [-14, -4], miekko: 4 }), w(0, lus(elipsa(6, 2, 9, 13)), '#FAFAF4', { miekko: 7 }), w(0, lp([[-24, -16], [-8, -11], [8, -9]], [4, 4, 1.5]), C, { miekko: 1.8 }),
  w('mostek-ucha', lp([[19, -6], [17, 8], [12, 21]], [2.4, 5, 2.4]), '#FBFBF5', { ...brzeg, brzeg: ['#8FA09E', .7, .4], wys: 1.6, miekko: 1, w: [-16, 9] }),
  w('ogon-obrabka', lus([[51, 24], [45, 45], [37, 62], [29.5, 59], [31, 46], [38, 28]]), J, { miekko: 1.6, w: [-37, 54] }), w('kolec-obrabka', lus([[-46, -22], [-38, -30], [-30, -26], [-30, -16], [-37, -16]]), J, { miekko: 1.4, w: [40, -22] }),
  ['chrzastka-przewodu-sluchowego', 'chrzastka', lus([[-46, 8], [-36, -2], [-20, 0], [-6, 6], [0, 20], [-2, 40], [-12, 56], [-28, 52], [-42, 38], [-48, 22]]), { kol: B, ...brzeg, wys: 3, w: [42, 34] }], [0, 'laczna', lus([[-40, 4], [-24, 1], [-8, 8], [-4, 20], [-10, 26], [-18, 14], [-34, 12]]), { kol: '#E2CDBE', miekko: 1.4 }], [0, 'jama', lus(elipsa(-24, 24, 13, 17, -10)), { kol: '#54403D', brzeg: ['#6E7F80', .8, .5], miekko: 1 }],
  ['ciesn-chrzastki-ucha', 0, lus([[-14, 42], [0, 40], [8, 48], [-4, 58], [-16, 56]]), { w: [4, 50] }], ['szczelina-przeciwskrawkowo-obrabkowa', 0, lus([[24, 40], [27, 30], [32, 40], [31, 56], [25, 52]]), { w: [-27.6, 46] }],
];
export const POLE = [-62, -96, 72, 104], lustro = lus;
