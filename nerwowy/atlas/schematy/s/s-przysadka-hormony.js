// Podwzgórze → płat przysadki → działanie hormonu, ze sprzężeniem zwrotnym (t. IV, s. 293–294)
import { polaczenia } from '../rdzen/klocki.js';
import PRZYSADKA from '../plytki/przysadka-os.js';

export default polaczenia({
  id: 's-przysadka-hormony', tytul: 'Hormony przysadki', la: 'hypophysis', temat: ['podwzgorze'],
  plansza: { plytka: PRZYSADKA, margines: 330 }, klamra: ['podwzgorze'], gdzie: { 'jadro-przykomorowe': [-36, -82, [8, 5.6]], 'jadro-nadwzrokowe': [-54, -72, [7, 5]], 'jadro-lejka': [17, -56, [6, 5]], 'plat-przedni-przysadki': [-24, 20, 0], 'plat-tylny-przysadki': [25, 14, 0], 'plat-tylny-przysadki#woda': [112, -2, 0], 'plat-tylny-przysadki#skurcz': [112, 32, 0], 'plat-przedni-przysadki#tak': [-112, 6, 0], 'plat-przedni-przysadki#nie': [-112, 40, 0], 'plat-przedni-przysadki#zwrot': [-124, -44, 0] }, tory: { 'uklad-wrotny-przysadki': [[-2, -40], [-9, -26], [-11, -8]], 'droga-przykomorowo-przysadkowa': [[-24, -70], [-8, -54], [4, -36], [10, -14]], 'droga-nadwzrokowo-przysadkowa': [[-34, -61], [-14, -51], [4, -34], [10, -12]] },
  tabela: 1, bezKoncow: 1, umie: [],
  uklad: `
    jadro-nadwzrokowe = jądro nadwzrokowe | | plat-tylny-przysadki#woda = wazopresyna: woda w nerkach
    | plat-tylny-przysadki = płat tylny przysadki |
    jadro-przykomorowe = jądro przykomorowe | | plat-tylny-przysadki#skurcz = oksytocyna: macica i sutek
    | |
    jadro-lejka = jądro lejka | uklad-wrotny-przysadki = układ wrotny przysadki [droga] | plat-przedni-przysadki = płat przedni przysadki
    | |
    | | plat-przedni-przysadki#tak = pobudzane: ACTH, TH, GH, FSH, LH
    | | plat-przedni-przysadki#nie = hamowane: prolaktyna i MSH
    | |
    | plat-przedni-przysadki#zwrot = sprzężenie zwrotne (hormony) |
  `,
  ramki: { 'podwzgorze': ['jadro-nadwzrokowe', 'jadro-przykomorowe', 'jadro-lejka'] },
  polaczenia: `
    jadro-nadwzrokowe -> plat-tylny-przysadki : droga-nadwzrokowo-przysadkowa [x3]
    jadro-przykomorowe -> plat-tylny-przysadki : droga-przykomorowo-przysadkowa [x3]
    plat-tylny-przysadki -> plat-tylny-przysadki#woda [zyl]
    plat-tylny-przysadki -> plat-tylny-przysadki#skurcz [zyl]
    jadro-lejka -> uklad-wrotny-przysadki : droga-guzowo-przysadkowa [x3]
    uklad-wrotny-przysadki -> plat-przedni-przysadki [zyl x3]
    uklad-wrotny-przysadki -> plat-przedni-przysadki#tak
    uklad-wrotny-przysadki -| plat-przedni-przysadki#nie
    plat-przedni-przysadki#tak -> plat-przedni-przysadki#zwrot [przer]
    plat-przedni-przysadki#zwrot -> podwzgorze [przer]
  `,
  grupy: { 'przysadka': ['plat-tylny-przysadki', 'plat-przedni-przysadki'], 'czesc-glowna-plata-przedniego-przysadki': ['plat-przedni-przysadki'] },
  karty: {
    'podwzgorze': { opis: 'Hormony przysadki i innych gruczołów wpływają zwrotnie na wydzielanie w podwzgórzu (dodatnio albo ujemnie).', zrodlo: 't. IV, s. 294' },
    'jadro-nadwzrokowe': { opis: 'Wytwarza głównie wazopresynę (hormon antydiuretyczny). Przerwanie drogi nadwzrokowo-przysadkowej daje moczówkę prostą.', zrodlo: 't. IV, s. 293' },
    'jadro-przykomorowe': { opis: 'Wytwarza głównie oksytocynę.', zrodlo: 't. IV, s. 293' },
    'plat-tylny-przysadki': { opis: 'Hormony jąder wielkokomórkowych idą aksonami aż do naczyń płata tylnego. Wazopresyna zwiększa odzyskiwanie wody w nerce, oksytocyna kurczy macicę i sutek.', zrodlo: 't. IV, s. 293' },
    'uklad-wrotny-przysadki': { opis: 'Substancje z podwzgórza trafiają z drogi guzowo-lejkowej do naczyń włosowatych lejka i żyłami układu wrotnego do płata przedniego.', zrodlo: 't. IV, s. 294' },
    'plat-przedni-przysadki': { opis: 'Podwzgórze pobudza wydzielanie ACTH, TH, GH, FSH i LH, a hamuje wydzielanie prolaktyny i hormonu pobudzającego melanocyty.', zrodlo: 't. IV, s. 294' },
  },
});
