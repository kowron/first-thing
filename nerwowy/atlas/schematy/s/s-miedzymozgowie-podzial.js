// Międzymózgowie – z czego się składa (t. IV, s. 260–262, 268–269). Granice pól orientacyjne.
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import posrodek from '../plytki/miedzymozgowie-posrodkowe.js';
import boki from '../plytki/miedzymozgowie-wzgorze.js';
import tyl from '../plytki/miedzymozgowie-tyl.js';

export default przekroj({
  id: 's-miedzymozgowie-podzial', tytul: 'Z czego się składa międzymózgowie', la: 'diencephalon', temat: ['miedzymozgowie'],
  siatka: 2,
  obok: [
    { p: posrodek, napis: 'przekrój pośrodkowy', pola: [
      ['wzgorzomozgowie', 'cz', [[12, -22], [24, -46], [56, -52], [90, -40], [116, -24], [118, -10], [96, -6], [60, -3], [30, -4]], { w: [60, -48] }],
      ['wzgorze', 'n1', elipsa(46, -25, 28, 17, 6), { w: [34, -28] }],
      ['nadwzgorze', 'n2', elipsa(99, -20, 20, 11, 10), { w: [100, -20] }],
      ['podwzgorze', 'n3', [[4, -2], [30, 1], [52, 3], [46, 24], [34, 40], [16, 48], [2, 38], [-2, 16]], { w: [22, 18] }],
      ['bruzda-podwzgorzowa', 0, pas([[11, -12], [28, -2], [52, -1], [74, -2], [88, -3]], [2, 3, 3, 2, 1.4]), { w: [66, -2] }],
      ['komora-trzecia', 0, elipsa(22, -6, 5, 5), { w: [22, -7] }],
      ['przysadka', 'gruczol', elipsa(15, 76, 11, 9), { w: [15, 76] }],
      [0, 'pk', pas([[14, 50], [14, 62], [15, 69]], [5, 3, 3])],
      ['skrzyzowanie-wzrokowe', 'nerw', elipsa(0, 46, 7, 5, -15), { w: [0, 46] }],
      ['ciala-suteczkowate', 'sz', elipsa(42, 32, 7, 6), { w: [42, 32] }],
      ['blaszka-krancowa', 'bi', pas([[1, 3], [-3, 18], [-2, 32], [-1, 40]], [2.6, 2.4, 2.2, 2.4]), { w: [-3, 24] }],
      ['spoidlo-tylne', 0, elipsa(89, -8, 3.5, 3.5), { w: [89, -8] }],
      ['guz-popielaty', 0, elipsa(27, 46, 5, 4), { w: [27, 46] }],
      ['lejek', 0, elipsa(14, 59, 4, 5), { w: [14, 58] }],
      ['trojkat-uzdeczki', 0, elipsa(83, -25, 5, 4), { w: [83, -25] }],
      ['spoidlo-uzdeczek', 0, elipsa(93, -25, 3.5, 3.5), { w: [93, -25] }],
    ] },
    { p: boki, napis: 'czołowy: niskowzgórze', pola: [['niskowzgorze', 'ru', elipsa(40, 11, 17, 8, -12), { w: [44, 11] }]] },
    { p: tyl, napis: 'czołowy z tyłu: zawzgórze', pola: [
      ['zawzgorze', 'ws', elipsa(60, 7, 19, 11, -8), { w: [56, 13] }],
      ['cialo-kolankowate-przysrodkowe', 'sz', elipsa(52, 8, 6.5, 6), { w: [50, 7] }],
      ['cialo-kolankowate-boczne', 0, elipsa(67, 3, 7, 6), { w: [68, 2] }],
    ] },
  ],
});
