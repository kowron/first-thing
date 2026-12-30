// Hormony płata tylnego spływają włóknami z podwzgórza (t. IV, s. 345–347)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-przysadka-plat-tylny', rodzina: 'droga', tytul: 'Podwzgórze i płat tylny', la: null, temat: ['plat-tylny-przysadki'],
  uklad: `
    jadro-przykomorowe | | jadro-nadwzrokowe
    droga-przykomorowo-przysadkowa | | droga-nadwzrokowo-przysadkowa
    | lejek | skrzyzowanie-wzrokowe
    plat-przedni-przysadki | plat-tylny-przysadki |
    | ~krew = hormony do krwi |
  `,
  polaczenia: `
    jadro-przykomorowe -> droga-przykomorowo-przysadkowa [z3 x3]
    droga-przykomorowo-przysadkowa -> lejek [z3 x3]
    jadro-nadwzrokowe -> droga-nadwzrokowo-przysadkowa [z3 x3]
    droga-nadwzrokowo-przysadkowa -> lejek [z3 x3]
    lejek -> plat-tylny-przysadki [z3 x4]
    plat-tylny-przysadki -> ~krew [z4 x3]
  `,
  ramki: { 'jadra-neurosekrecyjne-wielkokomorkowe': ['jadro-przykomorowe', 'jadro-nadwzrokowe'] },
});
