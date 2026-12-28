// Rdzeń kręgowy, zgrubienie szyjne. Własny rysunek; do porównania ryc. 58 i 81 (t. IV, s. 73, 106).
import { symetria, elipsa } from '../rdzen/klocki.js';
const H = [[0, -10], [14, -12], [28, -28], [46, -54], [60, -66], [66, -60], [58, -42], [42, -18], [44, -2], [66, 6], [84, 22], [80, 44], [58, 52], [38, 46], [26, 28], [16, 12], [0, 8]];
export default {
  nazwa: 'Rdzeń, część szyjna', poziom: 'zgrubienie szyjne', la: 'pars cervicalis', str: '69–73, 106',
  obrys: symetria([[0, -78], [8, -84], [48, -84], [94, -62], [122, -22], [120, 20], [92, 58], [52, 80], [16, 84], [3, 74], [0, 26]]),
  pola: [
    { b: 'szH', srodek: 1, k: H },
    { cel: 'rog-tylny-rdzenia-kregowego', n: 'róg tylny', ukryte: 1, b: 'szH', srodek: 1, k: H, ytnij: [-90, -14], w: [52, -54] },
    { cel: 'rog-przedni-rdzenia-kregowego', n: 'róg przedni', ukryte: 1, b: 'szH', srodek: 1, k: H, ytnij: [6, 90], w: [66, 36] },
    { cel: 'kanal-srodkowy-rdzenia-kregowego', n: 'kanał środkowy', b: 'pl', srodek: 1, k: elipsa(0, -1, 3, 3.6) },
    { cel: 'peczek-smukly', n: 'pęczek smukły', b: 'cz', k: [[3, -76], [16, -78], [16, -44], [8, -18], [3, -18]] },
    { cel: 'peczek-klinowaty', n: 'pęczek klinowaty', b: 'cz', k: [[20, -78], [46, -74], [40, -52], [24, -28], [12, -18], [20, -46]] },
    { cel: 'droga-rdzeniowo-wzgorzowa-boczna', n: 'droga rdzeniowo-wzgórzowa boczna', b: 'cz', k: [[98, 26], [110, 20], [100, 44], [86, 56], [82, 50]] },
  ],
  drogi: {
    'droga-korowo-rdzeniowa-boczna': { n: 'droga boczna', k: [[62, -30], [82, -44], [100, -26], [98, -4], [78, -4], [60, -14]], os: [80, -22], w: [82, -24] },
    'droga-korowo-rdzeniowa-przednia': { n: 'droga przednia', nieskrzyzowana: 1, k: [[3, 34], [12, 40], [16, 66], [12, 78], [4, 72]], os: [9, 58], w: [9, 60] },
  },
  miejsca: { 'rog-przedni': [66, 32] },
};
