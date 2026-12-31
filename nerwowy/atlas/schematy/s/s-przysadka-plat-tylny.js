// Hormony płata tylnego spływają włóknami z podwzgórza (t. IV, s. 345–347)
import { polaczenia } from '../rdzen/klocki.js';
import PRZYSADKA from '../plytki/przysadka-os.js';

export default polaczenia({
  id: 's-przysadka-plat-tylny', rodzina: 'droga', tytul: 'Podwzgórze i płat tylny', la: null, temat: ['plat-tylny-przysadki'],
  plansza: { plytka: PRZYSADKA, margines: 330 }, klamra: ['jadra-neurosekrecyjne-wielkokomorkowe'], gdzie: { 'jadro-przykomorowe': [-36, -82, [8, 5.6]], 'jadro-nadwzrokowe': [-54, -72, [7, 5]], 'jadro-lejka': [17, -56, [6, 5]], 'skrzyzowanie-wzrokowe': [-43, -56, 0], 'plat-przedni-przysadki': [-24, 20, 0], 'plat-tylny-przysadki': [25, 14, 0], '~krew': [44, 100, 0], lejek: [6, -26, 0] }, przez: { 'plat-tylny-przysadki>~krew': [[34, 46], [41, 76]] }, tory: { 'droga-przykomorowo-przysadkowa': [[-24, -70], [-8, -54], [2, -40]], 'droga-nadwzrokowo-przysadkowa': [[-34, -61], [-14, -51], [1, -39]], lejek: [[6, -26], [12, -10]] },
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
    plat-tylny-przysadki -> ~krew [zyl x3]
  `,
  ramki: { 'jadra-neurosekrecyjne-wielkokomorkowe': ['jadro-przykomorowe', 'jadro-nadwzrokowe'] },
});
