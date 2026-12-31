// Sieć w lejku, żyły wrotne i sieć w płacie przednim (t. IV, s. 345–347)
import { polaczenia } from '../rdzen/klocki.js';
import PRZYSADKA from '../plytki/przysadka-os.js';

export default polaczenia({
  id: 's-uklad-wrotny-przysadki', rodzina: 'droga', tytul: 'Układ wrotny przysadki', la: null, temat: ['uklad-wrotny-przysadki'],
  plansza: { plytka: PRZYSADKA, margines: 330 }, klamra: ['uklad-wrotny-przysadki', 'jadra-neurosekrecyjne-drobnokomorkowe'], obrys: ['lejek'], gdzie: { 'jadro-przykomorowe': [-36, -82, [8, 5.6]], 'jadro-nadwzrokowe': [-54, -72, [7, 5]], 'jadro-lejka': [17, -56, [6, 5]], 'tetnica-przysadkowa-gorna': [-66, -30, 0], 'klebuszki-naczyniowe-lejka': [-1, -39, [5, 4]], 'plat-przedni-przysadki': [-24, 20, 0], 'plat-tylny-przysadki': [25, 14, 0] }, tory: { 'zyly-wrotne-przysadki': [[-9, -26], [-11, -8]] },
  uklad: `
    jadro-lejka | |
    tetnica-przysadkowa-gorna | klebuszki-naczyniowe-lejka |
    | zyly-wrotne-przysadki |
    | plat-przedni-przysadki | plat-tylny-przysadki
  `,
  polaczenia: `
    jadro-lejka -> klebuszki-naczyniowe-lejka : droga-guzowo-przysadkowa [z3 x3 1]
    tetnica-przysadkowa-gorna -> klebuszki-naczyniowe-lejka [tet x2]
    klebuszki-naczyniowe-lejka -> zyly-wrotne-przysadki [zyl x3]
    zyly-wrotne-przysadki -> plat-przedni-przysadki [zyl x3]
  `,
  ramki: { 'jadra-neurosekrecyjne-drobnokomorkowe': ['jadro-lejka'], 'lejek': ['klebuszki-naczyniowe-lejka'], 'uklad-wrotny-przysadki': ['lejek', 'zyly-wrotne-przysadki'] },
});
