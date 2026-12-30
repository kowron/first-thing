// Od receptorów błędnika do jąder i dalej w pięć stron (t. IV, s. 180–182; t. V, s. 480–485)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-droga-przedsionkowa', rodzina: 'droga', tytul: 'Droga przedsionkowa', la: null, temat: ['droga-przedsionkowa'],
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
    jadra-przedsionkowe -> droga-przedsionkowo-wzgorzowa [z4 x2]
    droga-przedsionkowo-wzgorzowa -> korowe-zakonczenie-drogi-z-narzadu-rownowagi [z4 x2]
  `,
  ramki: { 'droga-przedsionkowa': ['zwoj-przedsionkowy'] },
});
