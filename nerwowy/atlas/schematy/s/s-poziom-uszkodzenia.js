// Kolumna rdzenia od góry; wybranie części zapala wszystko, co leży poniżej – tego dotyczą zaburzenia (t. IV, s. 58–59, 66, 78, 115)
import { polaczenia } from '../rdzen/klocki.js';
import CIALO from '../plytki/cialo-nerwy.js';

const PONIZEJ = ['czesc-krzyzowa-rdzenia-kregowego', 'osrodki-przywspolczulne-rdzenia-kregowego', 'stozek-rdzeniowy'];
const LEDZWIE = ['czesc-ledzwiowa-rdzenia-kregowego', 'zgrubienie-ledzwiowe', ...PONIZEJ], PIERS = ['czesc-piersiowa-rdzenia-kregowego', 'nerwy-miedzyzebrowe', ...LEDZWIE];

export default polaczenia({
  id: 's-poziom-uszkodzenia', tytul: 'Im wyżej, tym więcej', la: 'medulla spinalis', temat: ['neuromery'],
  plansza: { plytka: CIALO, margines: 250 }, klamra: ['neuromery'], przez: { 'zgrubienie-szyjne>~r': [[-20.4, -56.1], [-44.2, -35.7], [-64.6, 15.3]], 'czesc-piersiowa-rdzenia-kregowego>nerwy-miedzyzebrowe': [[-23.8, -11.9]], 'zgrubienie-ledzwiowe>~n': [[-8.2, 62.9], [-21.8, 93.5]], 'osrodki-przywspolczulne-rdzenia-kregowego>~m': [[6.1, 76.5], [10.2, 107.1]] }, gdzie: { 'czesc-szyjna-rdzenia-kregowego': [0, -73.1, [3.1, 15.6]], 'czesc-piersiowa-rdzenia-kregowego': [0, -18.7, [3.1, 36.7]], 'czesc-ledzwiowa-rdzenia-kregowego': [0, 30.9, [3.1, 10.9]], 'czesc-krzyzowa-rdzenia-kregowego': [0, 49.3, [2.7, 5.8]], 'jadro-srodkowe-rogu-przedniego': [-1.7, -76.5, 0], 'zgrubienie-szyjne': [-1.7, -61.2, 0], 'nerwy-miedzyzebrowe': [-38.1, 5.1, 0], 'zgrubienie-ledzwiowe': [-1.7, 31.6, 0], 'osrodki-przywspolczulne-rdzenia-kregowego': [1.4, 47.9, 0], 'stozek-rdzeniowy': [1, 54.7, 0], '~p': [-21.1, 15.3, 0], '~r': [-83.6, 66.3, 0], '~n': [-32.6, 127.5, 0], '~m': [4.1, 126.8, 0] }, tory: { 'nerw-przeponowy': [[-10.2, -66.3], [-13.6, -32.3], [-21.1, -5.1]] },
  tabela: 1, umie: [], bezKoncow: 1,
  uklad: `
    czesc-szyjna-rdzenia-kregowego = część szyjna | jadro-srodkowe-rogu-przedniego = jądro środkowe (C3–C5) [ruch] | ~p = przepona
    | zgrubienie-szyjne = zgrubienie szyjne [ruch] | ~r = ręce
    | |
    czesc-piersiowa-rdzenia-kregowego = część piersiowa | nerwy-miedzyzebrowe = mięśnie międzyżebrowe (Th1–Th12) [ruch] |
    | |
    czesc-ledzwiowa-rdzenia-kregowego = część lędźwiowa | zgrubienie-ledzwiowe = zgrubienie lędźwiowe [ruch] | ~n = nogi
    | |
    czesc-krzyzowa-rdzenia-kregowego = część krzyżowa | osrodki-przywspolczulne-rdzenia-kregowego = ośrodki S2–S4 [pw] | ~m = mocz i stolec
    | stozek-rdzeniowy = stożek rdzeniowy |
  `,
  ramki: { 'neuromery': ['czesc-szyjna-rdzenia-kregowego', 'czesc-piersiowa-rdzenia-kregowego', 'czesc-ledzwiowa-rdzenia-kregowego', 'czesc-krzyzowa-rdzenia-kregowego'] },
  polaczenia: `
    jadro-srodkowe-rogu-przedniego -> ~p : nerw-przeponowy [ruch x2 1]
    zgrubienie-szyjne -> ~r [ruch x3]
    czesc-piersiowa-rdzenia-kregowego -> nerwy-miedzyzebrowe [ruch x2]
    zgrubienie-ledzwiowe -> ~n [ruch x3]
    osrodki-przywspolczulne-rdzenia-kregowego -> ~m [przyw x2]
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
    'czesc-krzyzowa-rdzenia-kregowego': { opis: 'Pięć neuromerów; razem z guzicznym tworzą część krzyżowo-guziczną. Tu leżą ośrodki przywspółczulne rdzenia.', zrodlo: 't. IV, s. 66, 115' },
    'neuromery': { opis: 'Neuromer to odcinek rdzenia łączący się z korzeniami jednej pary nerwów. Razem 31 (C 8, Th 12, L 5, S 5, Co 1). Zaburzenia po uszkodzeniu dotyczą tego, co leży na jego wysokości i poniżej.', zrodlo: 't. IV, s. 66, 114' },
    'zgrubienie-szyjne': { opis: 'Od dolnych szyjnych po Th1 – stąd nerwy idą do kończyn górnych.', zrodlo: 't. IV, s. 59' },
    'zgrubienie-ledzwiowe': { opis: 'Wszystkie neuromery lędźwiowe i trzy górne krzyżowe – stąd nerwy idą do kończyn dolnych.', zrodlo: 't. IV, s. 66' },
  },
});
