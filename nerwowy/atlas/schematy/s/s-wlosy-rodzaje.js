// Włosy, które mają własne nazwy, i kierunki, w których rosną (t. V, s. 306, 348–349, 356). Ryciny nie ma: miejsca z opisu, linie strumieni poglądowe.
import { narzad, elipsa, pas } from '../rdzen/klocki.js';
import glowa from '../plytki/glowa-bok.js';
import tyl from '../plytki/glowa-tyl.js';
import cialo from '../plytki/cialo-przod.js';

const STR = (L, n = 1) => L.map(P => pas(P, n));
export default narzad({
  rodzina: 'mapa-skory', id: 's-wlosy-rodzaje', tytul: 'Rodzaje włosów', la: 'pili', temat: ['wlosy'],
  obok: [
    { p: glowa, napis: 'głowa z boku', pola: [
      ['wlosy-glowy', 'n6', [[-66, -60], [-40, -90], [0, -104], [50, -98], [92, -60], [108, -10], [88, 34], [66, 50], [40, 34], [26, 4], [10, -12], [-14, -8], [-24, -28], [-52, -36]], { w: [40, -60] }],
      ['wlosy-brody', 'n5', [[-14, 6], [-6, 40], [-30, 74], [-56, 84], [-86, 104], [-92, 84], [-84, 72], [-60, 66], [-36, 42], [-22, 8]], { w: [-52, 78] }],
      ['brew', 'n2', pas([[-86, -7], [-74, -10], [-60, 0]], 6), { w: [-70, -8] }], ['rzesy', 'n4', pas([[-72, 12], [-62, 11]], 5), { w: [-68, 12] }],
      ['wlosy-otworu-sluchowego', 'n8', elipsa(4, 22, 6, 7), { w: [4, 22] }], ['wlosy-nozdrzy-przednich', 'n1', elipsa(-92, 44, 6, 4, 20), { w: [-92, 44] }],
    ] },
    { p: tyl, napis: 'z tyłu', pola: [
      ['wiry-wlosow', 'am', elipsa(10, -66, 11, 11), { w: [10, -66] }],
      ['strumienie-wlosow', 'am', STR([[[10, -66], [30, -58], [46, -30], [50, 10]], [[10, -66], [-14, -60], [-40, -34], [-48, 10]], [[8, -64], [10, -30], [6, 20], [4, 60]], [[12, -68], [34, -76], [56, -58]], [[6, -70], [-20, -78], [-46, -60]], [[16, -60], [28, -20], [24, 30], [22, 62]], [[4, -60], [-16, -20], [-16, 30], [-16, 62]]], 1.4), { w: [28, -20], cienkie: 1 }],
    ] },
    { p: cialo, napis: 'ciało', pola: [
      ['wlosy-pachy', 'n3', [elipsa(33, -105, 4, 6), elipsa(-33, -105, 4, 6)], { w: [33, -105] }], ['wlosy-lonowe', 'n7', [[-12, -12], [0, -14], [12, -12], [8, 0], [0, 4], [-8, 0]], { w: [6, -8] }],
      ['meszek-staly', 'n1', [[[24, -80], [0, -84], [-24, -80], [-22, -30], [0, -26], [22, -30]]], { w: [0, -56] }],
    ] },
  ],
  bez: { 'meszek-plodowy': 'rośnie tylko u płodu – na ciele dorosłego nie ma go gdzie pokazać' },
});
