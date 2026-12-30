// Sieć w lejku, żyły wrotne i sieć w płacie przednim (t. IV, s. 345–347)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-uklad-wrotny-przysadki', rodzina: 'droga', tytul: 'Układ wrotny przysadki', la: null, temat: ['uklad-wrotny-przysadki'],
  uklad: `
    jadro-lejka | |
    tetnica-przysadkowa-gorna | klebuszki-naczyniowe-lejka |
    | zyly-wrotne-przysadki |
    | plat-przedni-przysadki | plat-tylny-przysadki
  `,
  polaczenia: `
    jadro-lejka -> klebuszki-naczyniowe-lejka : droga-guzowo-przysadkowa [z3 x3 1]
    tetnica-przysadkowa-gorna -> klebuszki-naczyniowe-lejka [ruch x2]
    klebuszki-naczyniowe-lejka -> zyly-wrotne-przysadki [z4 x4]
    zyly-wrotne-przysadki -> plat-przedni-przysadki [z4 x4]
  `,
  ramki: { 'jadra-neurosekrecyjne-drobnokomorkowe': ['jadro-lejka'], 'lejek': ['klebuszki-naczyniowe-lejka'], 'uklad-wrotny-przysadki': ['lejek', 'zyly-wrotne-przysadki'] },
});
