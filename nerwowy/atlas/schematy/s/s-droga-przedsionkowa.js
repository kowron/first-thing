// Od receptorów błędnika do jąder i dalej w pięć stron (t. IV, s. 180–182; t. V, s. 480–485)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-droga-przedsionkowa', rodzina: 'droga', tytul: 'Droga przedsionkowa', la: null, temat: ['droga-przedsionkowa'],
  plansza: 'pien', klamra: ['droga-przedsionkowa'], gdzie: { 'plamka-lagiewki': [47, -36, -36, 1.5], 'plamka-woreczka': [47, -36, -46, 1.5], 'grzebien-bankowy': [47, -36, -27, 1.5], 'zwoj-przedsionkowy': [31, -36, -39, [2.4, 2, 1.7]], 'korowe-zakonczenie-drogi-z-narzadu-rownowagi': [24, -20, 31, 0] },
  uklad: `
    plamka-lagiewki | plamka-woreczka | grzebien-bankowy
    | zwoj-przedsionkowy [zwoj] |
    droga-przedsionkowo-mozdzkowa = przedsionkowo- / móżdżkowa | | peczek-podluzny-przysrodkowy
    | jadra-przedsionkowe |
    droga-przedsionkowo-siatkowa = przedsionkowo- / siatkowa | droga-przedsionkowo-rdzeniowa = przedsionkowo- / rdzeniowa | droga-przedsionkowo-wzgorzowa = przedsionkowo- / wzgórzowa
    | | korowe-zakonczenie-drogi-z-narzadu-rownowagi = kora równowagi
  `,
  polaczenia: `
    plamka-lagiewki -> droga-przedsionkowa [czucie x2]
    plamka-woreczka -> droga-przedsionkowa [czucie x2]
    grzebien-bankowy -> droga-przedsionkowa [czucie x2]
    zwoj-przedsionkowy -> jadra-przedsionkowe [czucie x4]
    jadra-przedsionkowe -> droga-przedsionkowo-mozdzkowa [z2 x2]
    jadra-przedsionkowe -> peczek-podluzny-przysrodkowy [z3 x2]
    jadra-przedsionkowe -> droga-przedsionkowo-siatkowa [z1 x2]
    jadra-przedsionkowe -> droga-przedsionkowo-rdzeniowa [ruch x2]
    jadra-przedsionkowe -> droga-przedsionkowo-wzgorzowa [z4 x2 przer]
    droga-przedsionkowo-wzgorzowa -> korowe-zakonczenie-drogi-z-narzadu-rownowagi [z4 x2 przer]
  `,
  ramki: { 'droga-przedsionkowa': ['zwoj-przedsionkowy'] },
  karty: { 'droga-przedsionkowo-wzgorzowa': { opis: 'Rysowana linią przerywaną, bo nie została dotąd dokładnie stwierdzona.', zrodlo: 't. IV, s. 182' } },
});
