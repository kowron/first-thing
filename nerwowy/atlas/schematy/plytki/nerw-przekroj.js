// Nerw obwodowy przecięty w poprzek: nanerwie, onerwie dookoła pęczków, śródnerwie między włóknami. Własny rysunek; porównane z opisem (t. V, s. 8–9).
import { elipsa, podklad } from '../rdzen/klocki.js';
const PE = [[-44, -34, 34, 28, 10], [22, -48, 30, 22, -14], [62, -6, 24, 30, 0], [-62, 26, 22, 24, 20], [2, 14, 34, 28, 6], [50, 48, 24, 19, -24], [-22, 62, 27, 17, 8], [-6, -20, 9, 8, 0]].map(q => elipsa(...q)), R = (d, L = PE) => L.map(({ e: [x, y, a, b, k] }) => elipsa(x, y, a - d, b - d, k));
export default podklad({
  id: 'nerw-przekroj', nazwa: 'Nerw', poziom: 'przekrój poprzeczny', la: 'nervus', str: 't. V, s. 8–9', bezOdbicia: 1,
  pola: [
    ['nanerwie', 'laczna', [[-4, -92], [48, -88], [92, -52], [104, 0], [88, 56], [40, 88], [-26, 94], [-76, 72], [-102, 22], [-96, -36], [-58, -78]], { w: [-84, -30], grubosc: 5, bok: '#CDB49E' }], [0, 'tluszcz', [elipsa(-8, -58, 13, 10, 20), elipsa(-32, 32, 10, 8), elipsa(30, -14, 7, 9), elipsa(22, 72, 11, 8)], { peczki: .5 }],
    ['onerwie', 'powiez', PE, { w: [-44, -61], brzeg: ['#8E6355', .7, .5], wys: .8 }], ['srodnerwie', 0, R(3.4), { w: [54, -28] }], ['peczek-wlokien-nerwowych', 'nerwp', R(3.2), { w: [2, 14], peczki: .34, kol: '#EBD6A8', przegrody: .8 }],
  ],
  wierzch: [...[[-14, 40, 4.6], [36, 16, 4], [-66, -8, 3.6]].flatMap(([x, y, r]) => [['scianat', elipsa(x, y, r, r)], ['krew', elipsa(x, y, r * .55, r * .55)]]), ...[[-4, 42, 5], [44, 22, 4.4]].flatMap(([x, y, r]) => [['scianaz', elipsa(x + 6, y + 5, r, r * .8)], ['krewz', elipsa(x + 6, y + 5, r * .7, r * .55)]])],
});
