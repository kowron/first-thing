// Kto zaopatruje jądra podstawne i torebkę wewnętrzną (t. IV, s. 429–431, 436). Granice obszarów orientacyjne i miękkie.
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import przod from '../plytki/rog-przedni-przekroj.js';
import tyl from '../plytki/polkule-suteczkowate.js';

const tt = (cel, P, w) => [cel, 'tet', pas(P, [3.4, 2.4, 1.6]), { w, cienkie: 1 }];
const kr = (cel, x, y) => [cel, 0, elipsa(x, y, 3.5, 3.5), { w: [x, y] }];
const kolko = (cel, x, y) => [cel, 'tet', elipsa(x, y, 5, 5), { w: [x, y] }];

export default przekroj({
  id: 's-unaczynienie-jader-i-torebki', tytul: 'Tętnice jąder i torebki', la: 'capsula interna', temat: ['torebka-wewnetrzna'],
  siatka: 1,
  obok: [
    { p: przod, napis: 'z przodu', pola: [
      ['tetnica-przednia-mozgu', 'ws', [[14, -46], [24, -44], [34, -30], [42, -8], [40, 8], [26, 10], [18, -14]], { w: [27, -12] }],
      ['tetnica-srodkowa-mozgu', 'ru', [[44, -68], [62, -62], [68, -44], [82, -30], [90, -12], [84, 4], [70, 6], [58, -16], [46, -42]], { w: [56, -54] }],
      kr('glowa-jadra-ogoniastego', 34, -28), kr('odnoga-przednia-torebki-wewnetrznej', 62, -30),
      kolko('tetnica-przednia-mozgu', 8, 40),
      tt('tetnica-przednia-mozgu', [[9, 38], [18, 24], [28, 8]], [9, 40]),
    ] },
    { p: tyl, napis: 'z tyłu', pola: [
      ['tetnica-srodkowa-mozgu', 'ru', [[20, -54], [36, -54], [52, -42], [64, -22], [62, -6], [50, -4], [42, -14], [34, -26], [22, -40]], { w: [50, -32] }],
      ['tetnica-naczyniowkowa-przednia', 'pw', [[26, -8], [40, -10], [46, 4], [40, 16], [26, 14], [20, 4]], { w: [31, 4] }],
      ['tetnica-tylna-mozgu', 'cz', [[5, -32], [20, -32], [29, -22], [21, -8], [6, -6]], { w: [13, -14] }],
      kolko('tetnica-srodkowa-mozgu', 70, 10), kolko('tetnica-tylna-mozgu', 20, 34), kolko('tetnica-naczyniowkowa-przednia', 38, 30),
      tt('tetnice-prazkowiowe', [[60, 16], [44, 4], [44, -22]], [52, 10]),
      tt('tetnice-prazkowiowe', [[52, 20], [36, 6], [34, -18]], [44, 14]),
      ['galka-blada', 0, elipsa(39, -9, 6, 9, 30), { w: [39, -9] }],
      kr('kolano-torebki-wewnetrznej', 27, -14), kr('istota-dziurkowana-przednia', 38, 24), kr('ogon-jadra-ogoniastego', 52, 36),
    ] },
  ],
});
