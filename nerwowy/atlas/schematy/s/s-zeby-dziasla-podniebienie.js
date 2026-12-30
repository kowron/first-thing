// Czucie zębów, dziąseł i podniebienia: łuk górny z podniebieniem i łuk dolny (t. V, s. 192–204). Przebieg nitek i pola orientacyjne.
import { narzad, pas, elipsa } from '../rdzen/klocki.js';
import gora from '../plytki/podniebienie.js';
import dol from '../plytki/luk-zebowy-dolny.js';

const nitka = (pkt, gr = 2) => pas(pkt, pkt.map(() => gr));
const L = pkt => pkt.map(([x, y]) => [-x, y]);
const obie = (pkt, gr) => [nitka(pkt, gr), nitka(L(pkt), gr)];
const pole = (x, y, a, b, k = 0) => [elipsa(x, y, a, b, k), elipsa(-x, y, a, b, -k)];
const nerw = (cel, pkt, w, gr) => [cel, 'nerw', obie(pkt, gr), { w, cienkie: 1 }];
const strefa = (cel, tk, pkt, gr, w) => [cel, tk, obie(pkt, gr), { w, cienkie: 1 }];

export default narzad({
  id: 's-zeby-dziasla-podniebienie', tytul: 'Czucie zębów i podniebienia', la: null, temat: ['nerw-trojdzielny'],
  obok: [
    { p: gora, pola: [
      strefa('galezie-dziaslowe-gorne', 'n3', [[73, 12], [70, -30], [62, -55], [44, -76], [22, -90], [2, -96]], 4, [-58, -61]),
      strefa('galezie-zebodolowe-gorne-tylne', 'n1', [[77, 18], [76, -2], [73, -16]], 7, [-77, 4]),
      strefa('galaz-zebodolowa-gorna-srodkowa', 'ws', [[71, -25], [67, -38], [61, -49]], 7, [-68, -35]),
      strefa('galezie-zebodolowe-gorne-przednie', 'pw', [[55, -63], [34, -86], [8, -97]], 7, [-36, -85]),
      nerw('splot-zebowy-gorny', [[47, 16], [49, -10], [44, -34], [34, -55], [18, -68], [3, -72]], [-48, -14], 3),
      nerw('nerw-podniebienny-wiekszy', [[37, 12], [33, -8], [30, -30], [21, -50], [9, -60]], [-32, -22], 3),
      nerw('nerwy-podniebienne-mniejsze', [[38, 16], [30, 30], [20, 40], [12, 56]], [-24, 36], 2.4),
      nerw('nerw-przysieczny', [[1.6, -58], [6, -54], [12, -56], [18, -62]], [-9, -54], 2.6),
      ['nerw-nosowo-podniebienny', 0, elipsa(0, -48, 4, 5), { w: [0, -48] }],
      ['kanal-przysieczny', 'jama', elipsa(0, -62, 3.6, 4), { w: [0, -62] }],
      ['otwor-podniebienny-wiekszy', 'jama', pole(37, 13, 3.4, 4), { w: [37, 13] }],
    ] },
    { p: dol, pola: [
      strefa('galezie-dziaslowe-dolne', 'n3', [[13, 77], [30, 69], [44, 52]], 3.4, [-30, 69]),
      nerw('nerw-zebodolowy-dolny', [[62, -68], [62, -44], [60, -20], [58, 2], [54, 24], [47, 42]], [-61, -30], 3.4),
      nerw('splot-zebowy-dolny', [[47, 42], [40, 45], [35, 56], [26, 62], [14, 66], [3, 68]], [-24, 62], 2.4),
      ['otwor-brodkowy', 'jama', pole(47, 44, 3.6, 3.6), { w: [-47, 44] }],
      nerw('nerw-brodkowy', [[47, 45], [58, 52], [62, 62]], [-59, 55], 3),
      nerw('galezie-wargowe-dolne', [[60, 58], [50, 74], [32, 84], [14, 88]], [-30, 85], 2),
      nerw('nerw-policzkowy', [[74, -40], [70, -16], [66, 2], [60, 14]], [-72, -26], 3),
      nerw('nerw-jezykowy', [[40, -60], [36, -30], [31, -2], [27, 22], [20, 42], [8, 52]], [-35, -26], 3.4),
      nerw('galaz-podjezykowa', [[20, 42], [12, 38], [5, 40]], [-10, 37], 2),
      ['kanal-zuchwy', 0, pole(58, -48, 5, 12), { w: [-58, -48] }],
      ['galezie-zebowe-dolne', 0, pole(40, 26, 5, 8, -30), { w: [-41, 24] }],
    ] },
  ],
});
