// Rdzeń kręgowy, segment Th5. Własny rysunek; do porównania ryc. 58 i 81 (t. IV, s. 73, 106).
import { symetria, elipsa } from '../rdzen/klocki.js';
const H = [[0, -8], [12, -10], [22, -30], [32, -56], [40, -64], [44, -56], [36, -32], [28, -8], [38, -2], [32, 8], [38, 24], [34, 38], [22, 36], [16, 16], [0, 8]];
export default {
  nazwa: 'Rdzeń, część piersiowa', poziom: 'segment Th5', la: 'pars thoracica', str: '73, 106',
  obrys: symetria([[0, -72], [8, -78], [44, -74], [76, -48], [88, -8], [80, 32], [52, 64], [18, 76], [3, 68], [0, 24]]),
  pola: [
    { b: 'szH', srodek: 1, k: H },
    { cel: 'rog-boczny-rdzenia-kregowego', n: 'róg boczny', ukryte: 1, b: 'szH', srodek: 1, k: H, ytnij: [-10, 10, 24], w: [32, -1] },
    { cel: 'kanal-srodkowy-rdzenia-kregowego', n: 'kanał środkowy', b: 'pl', srodek: 1, k: elipsa(0, 0, 3, 3.4) },
    { cel: 'sznur-tylny', n: 'sznur tylny', b: 'cz', k: [[3, -70], [24, -70], [20, -40], [8, -16], [3, -16]] },
  ],
  drogi: {
    'droga-korowo-rdzeniowa-boczna': { n: 'droga boczna', k: [[44, -28], [60, -34], [70, -16], [66, 0], [48, -2], [42, -12]], os: [57, -16], w: [57, -16] },
    'droga-korowo-rdzeniowa-przednia': { n: 'droga przednia', nieskrzyzowana: 1, k: [[3, 32], [11, 38], [13, 58], [4, 66]], os: [8, 50], w: [9, 60] },
  },
  miejsca: { 'rog-przedni': [30, 28] },
};
