// Który kawałek przekroju zaopatruje która tętnica (t. IV, s. 433–434). Podział stref według opisu słownego, granice orientacyjne.
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import rdzen from '../plytki/pien-3-oliwki.js';
import most from '../plytki/pien-5-most-srodkowy.js';
import srod from '../plytki/pien-8-wzgorki-gorne.js';

/** naczynie obok przekroju i gałązka wchodząca w strefę */
const tt = (cel, x, y, do_, r = 6.5) => [[cel, 'tet', pas([[x, y], [(x + do_[0]) / 2 + 3, (y + do_[1]) / 2 - 3], do_], [3.4, 2.6, 1.6]), { w: [x, y], cienkie: 1 }], [cel, 'tet', elipsa(x, y, r, r), { w: [x, y] }]];
const S = (cel, barwa, k, w) => [cel, barwa, k, { w }];

export default przekroj({
  id: 's-strefy-tetnic-pnia', tytul: 'Która tętnica zaopatruje pień', la: null, temat: ['tetnica-podstawna'],
  siatka: 2,
  obok: [
    { p: rdzen, napis: 'rdzeń przedłużony', pola: [
      S('tetnice-przyposrodkowe-rdzenia-przedluzonego-i-mostu', 'ru', [[0, -68], [20, -66], [28, -40], [30, 0], [34, 30], [52, 62], [56, 90], [42, 104], [12, 106], [2, 80], [0, 40]], [16, 66]),
      S('tetnice-boczne-rdzenia-przedluzonego', 'ws', [[30, -62], [68, -62], [100, -52], [116, -22], [112, 30], [100, 62], [62, 64], [38, 30], [32, 0], [30, -40]], [70, 18]),
      S('tetnice-tylne-rdzenia-przedluzonego', 'cz', [[18, -72], [30, -92], [60, -99], [94, -87], [108, -62], [98, -54], [68, -64], [30, -64]], [78, -82]),
      ...tt('tetnice-dolu-przyoliwkowego-bocznego', 136, 16, [100, 4]),
      ...tt('tetnica-dolna-tylna-mozdzku', 134, -48, [100, -36], 9),
      ...tt('tetnica-kregowa', 84, 114, [70, 86], 10),
      ...tt('tetnica-rdzeniowa-przednia', 0, 118, [8, 84]),
      ...tt('tetnica-rdzeniowa-tylna', 62, -118, [60, -90]),
    ] },
    { p: most, napis: 'most', pola: [
      S('tetnice-przyposrodkowe-rdzenia-przedluzonego-i-mostu', 'ru', [[0, -54], [26, -50], [30, -12], [46, 30], [62, 68], [60, 108], [32, 118], [2, 106], [0, 40]], [20, 82]),
      S('tetnice-boczne-mostu', 'ws', [[34, -50], [66, -52], [110, -30], [138, 0], [146, 32], [130, 72], [100, 102], [66, 110], [66, 70], [50, 28], [34, -12]], [106, 44]),
      ...tt('galezie-do-mostu', 34, 138, [32, 100], 4.5),
      ...tt('galezie-do-mostu', 120, 110, [104, 84], 4.5),
      ...tt('tetnica-podstawna', 0, 134, [10, 116], 13),
      ...tt('tetnica-gorna-mozdzku', 116, -70, [80, -46], 9),
    ] },
    { p: srod, napis: 'śródmózgowie', pola: [
      S('tetnice-przyposrodkowe-srodmozgowia', 'ru', [[0, -44], [28, -30], [46, 2], [62, 30], [68, 56], [94, 96], [78, 108], [52, 88], [22, 52], [0, 56]], [30, 22]),
      S('tetnice-boczne-srodmozgowia', 'ws', [[50, -36], [108, -38], [148, 2], [164, 44], [156, 88], [120, 114], [96, 104], [74, 66], [72, 34], [56, 0]], [138, 56]),
      S('tetnice-tylne-srodmozgowia', 'cz', [[0, -84], [28, -98], [66, -98], [100, -64], [108, -42], [56, -46], [30, -62], [0, -62]], [44, -78]),
      ...tt('tetnica-tylna-mozgu', 180, 26, [154, 34], 11),
    ] },
  ],
});
