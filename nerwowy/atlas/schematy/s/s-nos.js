// Nerwy jamy nosowej: ściana boczna i przegroda obok siebie (t. V, s. 161, 188, 193, 195–196, 377). Przebieg nitek i pola orientacyjne.
import { narzad, pas, elipsa } from '../rdzen/klocki.js';
import jama from '../plytki/jama-nosowa.js';

const nitka = (p, gr = 1.6) => pas(p, p.map(() => gr));
const nerw = (cel, linie, w, gr) => [cel, 'nerw', linie.map(p => nitka(p, gr)), { w, cienkie: 1 }];
const otwory = [-4, 3, 10, 17, 24].map(x => elipsa(x, -63, 1.3, 1.6));
const wechowe = xs => xs.map(([x, y]) => [[x, -67], [x + 1, -58], [x - 1, -50], [y, -42]]);

export default narzad({
  id: 's-nos', tytul: 'Nerwy jamy nosowej', la: 'cavitas nasi', temat: ['nerwy-wechowe'],
  obok: [
    { p: jama('boczna'), napis: 'ściana boczna', pola: [
      ['opuszka-wechowa', 'zwoj', elipsa(10, -74, 21, 6.4), { w: [28, -76] }],
      nerw('nerwy-wechowe', wechowe([[-4, -10], [3, 0], [10, 12], [17, 20], [24, 30]]), [-7, -44], 1.3),
      ['otwory-sitowe', 'jama', otwory, { w: [-4, -63] }],
      nerw('nerw-sitowy-przedni', [[[-30, -66], [-18, -66], [-12, -57], [-22, -42]]], [-27, -66], 3),
      nerw('galezie-nosowe-przednie-boczne', [[[-22, -42], [-36, -24], [-48, -8]], [[-22, -42], [-26, -26], [-30, -12]], [[-22, -42], [-10, -32], [2, -28]]], [-38, -21], 1.6),
      nerw('galaz-nosowa-zewnetrzna', [[[-22, -42], [-46, -16], [-70, 6], [-84, 16], [-92, 24]]], [-89, 20], 2),
      nerw('galezie-nosowe-wewnetrzne-nerwu-podoczodolowego', [[[-86, 40], [-72, 32], [-62, 28]], [[-86, 40], [-76, 24], [-70, 16]]], [-64, 29], 1.6),
      ['zwoj-skrzydlowo-podniebienny', 'zwoj', elipsa(80, -16, 7, 6), { w: [80, -16] }],
      ['otwor-klinowo-podniebienny', 'jama', elipsa(66, -15, 3.4, 4.6), { w: [66, -15] }],
      nerw('galezie-nosowe-tylne-gorne-boczne', [[[74, -16], [62, -18], [46, -31], [28, -35]], [[62, -16], [40, -12], [18, -12], [0, -10]]], [46, -31], 1.6),
      nerw('nerw-podniebienny-wiekszy', [[[80, -11], [76, 8], [74, 28], [66, 41], [44, 44], [10, 45]]], [74, 26], 2.4),
      nerw('galezie-nosowe-tylne-dolne-boczne', [[[76, 6], [64, 14], [44, 17], [18, 16], [-6, 18]]], [30, 16], 1.6),
    ] },
    { p: jama('przegroda'), napis: 'przegroda', pola: [
      ['okolica-wechowa-blony-sluzowej-nosa', 0, [[-12, -52], [-4, -58], [30, -58], [42, -50], [38, -42], [-2, -42]], { w: [34, -52] }],
      ['okolica-oddechowa-blony-sluzowej-nosa', 0, elipsa(-18, 18, 16, 10), { w: [-18, 18] }],
      ['blaszka-sitowa', 0, pas([[-8, -63], [32, -63]], 5), { w: [30, -64] }],
      nerw('galezie-nosowe-przednie-przysrodkowe', [[[-24, -66], [-14, -54], [-30, -30], [-48, -6], [-56, 12]], [[-20, -40], [-26, -16], [-32, 4]]], [-44, -11], 1.6),
      nerw('galezie-nosowe-tylne-gorne-przysrodkowe', [[[72, -18], [56, -30], [40, -34], [22, -34]], [[56, -30], [44, -16], [30, -16]]], [34, -34], 1.6),
      nerw('nerw-nosowo-podniebienny', [[[72, -18], [50, -22], [26, -8], [0, 10], [-24, 26], [-40, 36], [-44, 46]]], [2, 9], 2.6),
      ['kanal-przysieczny', 'jama', elipsa(-43, 45, 4, 5.4, 20), { w: [-43, 45] }],
      nerw('nerw-przysieczny', [[[-44, 46], [-50, 54], [-60, 55]]], [-58, 55], 2.2),
      ['narzad-lemieszowo-nosowy', 'jama', elipsa(-38, 27, 4.4, 2.6, -20), { w: [-38, 27] }],
    ] },
  ],
});
