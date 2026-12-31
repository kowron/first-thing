// Nerwy jamy nosowej: ściana boczna i przegroda obok siebie (t. V, s. 161, 188, 193, 195–196, 377). Przebieg nitek i pola orientacyjne.
import { narzad, pas, elipsa } from '../rdzen/klocki.js';
import boczna from '../plytki/nos-boczna.js';
import przegroda from '../plytki/nos-przegroda.js';

const nitka = (p, gr = 1.6) => pas(p, p.map(() => gr));
const nerw = (cel, linie, w, gr) => [cel, 'nerw', linie.map(p => nitka(p, gr)), { w, cienkie: 1, kol: '#EBC463', brzeg: ['#9A7430', .35, .5] }];
const otwory = [-14, -7, 0, 7, 14].map(x => elipsa(x, -39, 1, 1.2));
const wechowe = xs => xs.map(([x, y]) => [[x, -41], [x + 1, -36], [x - .6, -31], [y, -26]]);

export default narzad({
  id: 's-nos', tytul: 'Nerwy jamy nosowej', la: 'cavitas nasi', temat: ['nerwy-wechowe'],
  obok: [
    { p: boczna, napis: 'ściana boczna', pola: [
      ['opuszka-wechowa', 'zwoj', elipsa(-2, -46, 16, 4.4), { w: [10, -46] }],
      nerw('nerwy-wechowe', wechowe([[-14, -17], [-7, -9], [0, 1], [7, 9], [14, 18]]), [-8, -28], 1),
      ['otwory-sitowe', 'jama', otwory, { w: [-14, -39] }],
      nerw('nerw-sitowy-przedni', [[[-30, -52], [-23, -44], [-23, -34], [-28, -20]]], [-23, -42], 2.4),
      nerw('galezie-nosowe-przednie-boczne', [[[-28, -20], [-44, -6], [-54, 6]], [[-28, -20], [-36, 0]], [[-28, -20], [-20, -14], [-10, -16]]], [-45, -5], 1.4),
      nerw('galaz-nosowa-zewnetrzna', [[[-28, -20], [-50, -17], [-70, -14], [-87, 5]]], [-83, 0], 1.8),
      nerw('galezie-nosowe-wewnetrzne-nerwu-podoczodolowego', [[[-70, 37], [-66, 24], [-60, 16]], [[-70, 37], [-77, 24], [-77, 15]]], [-77, 17], 1.4),
      ['zwoj-skrzydlowo-podniebienny', 'zwoj', elipsa(43, -19, 5.4, 4.8), { w: [43, -19] }],
      ['otwor-klinowo-podniebienny', 'jama', elipsa(34, -17, 2.2, 3.2), { w: [34, -17] }],
      nerw('galezie-nosowe-tylne-gorne-boczne', [[[39, -20], [28, -25], [14, -28], [4, -28]], [[38, -17], [18, -17], [-4, -17], [-20, -15]]], [12, -28], 1.4),
      nerw('nerw-podniebienny-wiekszy', [[[43, -15], [42, 2], [36, 18], [29, 27], [8, 31], [-14, 31]]], [40, 6], 2.2),
      nerw('galezie-nosowe-tylne-dolne-boczne', [[[42, 4], [26, 5], [4, 5], [-22, 8]]], [4, 5], 1.4),
    ] },
    { p: przegroda, napis: 'przegroda', pola: [
      ['okolica-wechowa-blony-sluzowej-nosa', 0, [[-24, -36], [20, -37], [23, -29], [10, -23], [-20, -22]], { w: [14, -32] }],
      ['okolica-oddechowa-blony-sluzowej-nosa', 0, elipsa(4, 8, 14, 8), { w: [8, 9] }],
      ['blaszka-sitowa', 0, pas([[-18, -39], [22, -39]], 3.6), { w: [20, -39] }],
      nerw('galezie-nosowe-przednie-przysrodkowe', [[[-28, -40], [-32, -24], [-44, -7], [-58, 6], [-72, 11]], [[-33, -22], [-40, 4], [-46, 14]]], [-45, -6], 1.4),
      nerw('galezie-nosowe-tylne-gorne-przysrodkowe', [[[42, -18], [30, -27], [14, -26], [-4, -24]], [[30, -27], [18, -16], [6, -12]]], [14, -26], 1.4),
      nerw('nerw-nosowo-podniebienny', [[[42, -18], [26, -12], [6, 0], [-16, 13], [-34, 23], [-41, 31]]], [6, 0], 2.4),
      ['kanal-przysieczny', 'jama', elipsa(-41, 32, 2.6, 4.4, 20), { w: [-41, 32] }],
      nerw('nerw-przysieczny', [[[-41, 34], [-39, 40], [-31, 40]]], [-35, 40], 2),
      ['narzad-lemieszowo-nosowy', 'jama', elipsa(-41, 19, 3.6, 2, -20), { w: [-41, 19] }],
    ] },
  ],
});
