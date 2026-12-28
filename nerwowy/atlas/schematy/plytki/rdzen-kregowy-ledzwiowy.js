// Rdzeń kręgowy, zgrubienie lędźwiowe. Własny rysunek; do porównania ryc. 58 i 81 (t. IV, s. 73, 106).
import { symetria, elipsa } from '../rdzen/klocki.js';
const H = [[0, -10], [16, -14], [28, -34], [38, -58], [54, -64], [62, -52], [52, -30], [40, -10], [52, 0], [70, 12], [72, 36], [54, 50], [34, 46], [22, 28], [14, 12], [0, 10]];
export default {
  nazwa: 'Rdzeń, część lędźwiowa', poziom: 'zgrubienie lędźwiowe', la: 'pars lumbalis', str: '73, 106',
  obrys: symetria([[0, -74], [8, -80], [46, -76], [82, -50], [98, -8], [88, 36], [56, 70], [18, 80], [3, 70], [0, 30]]),
  pola: [
    { b: 'szH', srodek: 1, k: H },
    { cel: 'rog-przedni-rdzenia-kregowego', n: 'róg przedni', ukryte: 1, b: 'szH', srodek: 1, k: H, ytnij: [4, 90], w: [52, 26] },
    { cel: 'kanal-srodkowy-rdzenia-kregowego', n: 'kanał środkowy', b: 'pl', srodek: 1, k: elipsa(0, 0, 3, 3.6) },
    { cel: 'peczek-smukly', n: 'pęczek smukły', b: 'cz', k: [[3, -72], [28, -72], [24, -44], [10, -18], [3, -18]] },
  ],
  drogi: { 'droga-korowo-rdzeniowa-boczna': { n: 'droga boczna', k: [[60, -32], [78, -34], [88, -14], [80, 0], [64, -4], [56, -16]], os: [74, -18], w: [74, -18] } },
  miejsca: { 'rog-przedni': [56, 26] },
};
