// Pętla szyjna – włókna C1–C2 jadą kawałek w nerwie podjęzykowym i z włóknami C2–C3 zamykają pętlę do mięśni podgnykowych (t. V, s. 30–32, 241)
import { polaczenia } from '../rdzen/klocki.js';
import SZYJA from '../plytki/szyja-bok.js';

export default polaczenia({
  id: 's-petla-szyjna', tytul: 'Pętla szyjna', la: 'ansa cervicalis', temat: ['petla-szyjna'],
  plansza: { plytka: SZYJA, margines: 260 }, gdzie: { 'splot-szyjny': [16, -26, [4, 16]], 'galezie-jezykowe-nerwu-podjezykowego': [-62, -26, 0], 'galaz-do-miesnia-tarczowo-gnykowego-i-brodkowo-gnykowego': [-34, 8, 0], 'galezie-miesniowe-petli-szyjnej': [-34, 58, 0] }, tory: { 'nerw-podjezykowy': [[4, -62], [-6, -40], [-14, -22], [-34, -14]], 'galaz-laczaca-nerwu-podjezykowego-ze-splotem-szyjnym': [[8, -44]], 'galaz-gorna-petli-szyjnej': [[-14, -6], [-16, 20]], 'galaz-dolna-petli-szyjnej': [[8, 2], [-2, 26]], 'petla-szyjna': [[-13, 44]], 'galaz-do-miesnia-tarczowo-gnykowego-i-brodkowo-gnykowego': [[-34, 8]], 'galezie-jezykowe-nerwu-podjezykowego': [[-62, -26]], 'galezie-miesniowe-petli-szyjnej': [[-34, 58]] },
  uklad: `
    | | nerw-podjezykowy | galezie-jezykowe-nerwu-podjezykowego = mięśnie języka
    splot-szyjny = splot szyjny (C1–C3) | | | galaz-do-miesnia-tarczowo-gnykowego-i-brodkowo-gnykowego = m. tarczowo- i bródkowo-gnykowy
    | petla-szyjna | |
    | galezie-miesniowe-petli-szyjnej = mięśnie podgnykowe | |
  `,
  polaczenia: `
    splot-szyjny -> nerw-podjezykowy : galaz-laczaca-nerwu-podjezykowego-ze-splotem-szyjnym [x2 ruch]
    nerw-podjezykowy -> petla-szyjna : galaz-gorna-petli-szyjnej [x2 ruch 1]
    splot-szyjny -> petla-szyjna : galaz-dolna-petli-szyjnej [x2 ruch 1]
    petla-szyjna -> galezie-miesniowe-petli-szyjnej : galezie-miesniowe-petli-szyjnej [x3 ruch]
    nerw-podjezykowy -> galaz-do-miesnia-tarczowo-gnykowego-i-brodkowo-gnykowego : galaz-do-miesnia-tarczowo-gnykowego-i-brodkowo-gnykowego [ruch]
    nerw-podjezykowy -> galezie-jezykowe-nerwu-podjezykowego : galezie-jezykowe-nerwu-podjezykowego [x4 z2]
  `,
  grupy: { 'nerwy-szyjne': ['splot-szyjny'], 'luk-nerwu-podjezykowego': ['nerw-podjezykowy'] },
  karty: {
    'petla-szyjna': { opis: 'Gałąź górna to włókna C1–C2, które kawałek biegną w nerwie podjęzykowym; gałąź dolna (C2–C3) idzie wprost ze splotu. Włókien nerwu XII pętla nie zawiera.', zrodlo: 't. V, s. 30–32' },
  },
});
