// Kolumna rdzenia od góry; wybranie części zapala wszystko, co leży poniżej – tego dotyczą zaburzenia (t. IV, s. 58–59, 66, 78, 115)
import { polaczenia } from '../rdzen/klocki.js';

const PONIZEJ = ['czesc-krzyzowa-rdzenia-kregowego', 'osrodki-przywspolczulne-rdzenia-kregowego', 'stozek-rdzeniowy'];
const LEDZWIE = ['czesc-ledzwiowa-rdzenia-kregowego', 'zgrubienie-ledzwiowe', ...PONIZEJ], PIERS = ['czesc-piersiowa-rdzenia-kregowego', 'nerwy-miedzyzebrowe', ...LEDZWIE];

export default polaczenia({
  id: 's-poziom-uszkodzenia', tytul: 'Im wyżej, tym więcej', la: 'medulla spinalis', temat: ['neuromery'],
  tabela: 1, umie: [], bezKoncow: 1,
  uklad: `
    czesc-szyjna-rdzenia-kregowego = część szyjna | jadro-srodkowe-rogu-przedniego = jądro środkowe: przepona (C3–C5) [ruch]
    | zgrubienie-szyjne = zgrubienie szyjne: ręce [ruch]
    | |
    czesc-piersiowa-rdzenia-kregowego = część piersiowa | nerwy-miedzyzebrowe = mięśnie międzyżebrowe (Th1–Th11) [ruch]
    | |
    czesc-ledzwiowa-rdzenia-kregowego = część lędźwiowa | zgrubienie-ledzwiowe = zgrubienie lędźwiowe: nogi [ruch]
    | |
    czesc-krzyzowa-rdzenia-kregowego = część krzyżowa | osrodki-przywspolczulne-rdzenia-kregowego = mocz i stolec [pw]
    | stozek-rdzeniowy = stożek rdzeniowy
  `,
  ramki: { 'neuromery': ['czesc-szyjna-rdzenia-kregowego', 'czesc-piersiowa-rdzenia-kregowego', 'czesc-ledzwiowa-rdzenia-kregowego', 'czesc-krzyzowa-rdzenia-kregowego'] },
  polaczenia: `
    czesc-szyjna-rdzenia-kregowego -> jadro-srodkowe-rogu-przedniego [ruch]
    czesc-szyjna-rdzenia-kregowego -> zgrubienie-szyjne [ruch]
    czesc-szyjna-rdzenia-kregowego -> czesc-piersiowa-rdzenia-kregowego [x4]
    czesc-piersiowa-rdzenia-kregowego -> nerwy-miedzyzebrowe [ruch]
    czesc-piersiowa-rdzenia-kregowego -> czesc-ledzwiowa-rdzenia-kregowego [x4]
    czesc-ledzwiowa-rdzenia-kregowego -> zgrubienie-ledzwiowe [ruch]
    czesc-ledzwiowa-rdzenia-kregowego -> czesc-krzyzowa-rdzenia-kregowego [x4]
    czesc-krzyzowa-rdzenia-kregowego -> osrodki-przywspolczulne-rdzenia-kregowego [pw]
    czesc-krzyzowa-rdzenia-kregowego -> stozek-rdzeniowy
  `,
  grupy: {
    'czesc-szyjna-rdzenia-kregowego': ['jadro-srodkowe-rogu-przedniego', 'zgrubienie-szyjne', ...PIERS], 'czesc-piersiowa-rdzenia-kregowego': PIERS.slice(1),
    'czesc-ledzwiowa-rdzenia-kregowego': LEDZWIE.slice(1), 'czesc-krzyzowa-rdzenia-kregowego': PONIZEJ.slice(1),
    'jadra-ruchowe': ['jadro-srodkowe-rogu-przedniego'], 'nerw-przeponowy': ['jadro-srodkowe-rogu-przedniego'], 'uklad-wlasny-rdzenia-kregowego': ['neuromery'],
  },
  karty: {
    'czesc-szyjna-rdzenia-kregowego': { opis: 'Osiem neuromerów. Przerwanie rdzenia powyżej czwartego prowadzi do śmierci: ośrodki oddechowe pnia tracą połączenie z jądrami mięśni oddechowych.', zrodlo: 't. IV, s. 66, 115' },
    'czesc-piersiowa-rdzenia-kregowego': { opis: 'Dwanaście neuromerów. Uszkodzenie tu dotyczy głównie kończyn dolnych (paraplegia).', zrodlo: 't. IV, s. 66, 115' },
    'czesc-ledzwiowa-rdzenia-kregowego': { opis: 'Pięć neuromerów. Uszkodzenie części lędźwiowo-krzyżowej daje różne obrazy, zależnie od miejsca.', zrodlo: 't. IV, s. 66, 115' },
    'czesc-krzyzowa-rdzenia-kregowego': { opis: 'Pięć neuromerów (razem z guzicznym). Tu leżą ośrodki przywspółczulne rdzenia.', zrodlo: 't. IV, s. 66, 115' },
    'neuromery': { opis: 'Neuromer to odcinek rdzenia łączący się z korzeniami jednej pary nerwów. Jest ich 31: 8 szyjnych, 12 piersiowych, 5 lędźwiowych, 5 krzyżowych i 1 guziczny. Zaburzenia po uszkodzeniu dotyczą tego, co leży na jego wysokości i poniżej.', zrodlo: 't. IV, s. 66, 114' },
    'zgrubienie-szyjne': { opis: 'Dolne neuromery szyjne i pierwszy piersiowy; związane z unerwieniem kończyn górnych.', zrodlo: 't. IV, s. 59' },
    'zgrubienie-ledzwiowe': { opis: 'Związane z unerwieniem kończyn dolnych.', zrodlo: 't. IV, s. 59' },
  },
});
