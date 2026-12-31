// Drogi odmóżdżkowe: konarem dolnym w dół (z jądra wierzchu), konarem górnym w górę (z pozostałych jąder, ze skrzyżowaniem) (t. IV, s. 222–223, 247–248)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-drogi-odmozdzkowe', tytul: 'Co wychodzi z móżdżku', la: null, temat: ['drogi-odprowadzajace-mozdzku'],
  plansza: { na: 'mozdzek', margines: 215 }, kadr: [-66, 24], strona: { wzgorze: 1, 'jadro-czerwienne': 1 }, gdzie: { 'twor-siatkowaty#gora': [6, -32, -7, [1.8, 2, 3]], 'twor-siatkowaty': [4.6, -42, -43, [1.8, 2, 7], -10] },
  tabela: 1,
  uklad: `
    wzgorze = wzgórze | jadro-czerwienne = jądro czerwienne |
    droga-mozdzkowo-wzgorzowa = móżdżkowo-wzgórzowa | droga-mozdzkowo-czerwienna = móżdżkowo-czerwienna |
    | skrzyzowanie-konarow-gornych-mozdzku = skrzyżowanie konarów górnych | twor-siatkowaty#gora = twór siatkowaty śródmózgowia
    | konar-gorny-mozdzku = konar górny |
    jadro-zebate = jądro zębate (i czopowate, kulkowate) | | droga-mozdzkowo-siatkowa-gorna = móżdżkowo-siatkowa górna
    |
    jadro-wierzchu = jądro wierzchu | jadro-wierzchu#2 = jądro wierzchu drugiej strony |
    cialo-przypowrozkowe = ciało przypowrózkowe | peczek-haczykowaty-mozdzku = pęczek haczykowaty |
    |
    droga-mozdzkowo-przedsionkowa = móżdżkowo-przedsionkowa | droga-mozdzkowo-siatkowa-dolna = móżdżkowo-siatkowa dolna |
    jadra-przedsionkowe = jądra przedsionkowe | twor-siatkowaty = twór siatkowaty |
  `,
  ukladSzeroki: `
    jadro-zebate = jądro zębate (i czopowate, kulkowate) | konar-gorny-mozdzku = konar górny | skrzyzowanie-konarow-gornych-mozdzku = skrzyżowanie konarów górnych | droga-mozdzkowo-wzgorzowa = móżdżkowo-wzgórzowa | wzgorze = wzgórze
    | | | droga-mozdzkowo-czerwienna = móżdżkowo-czerwienna | jadro-czerwienne = jądro czerwienne
    | | | | twor-siatkowaty#gora = twór siatkowaty śródmózgowia
    | | | droga-mozdzkowo-siatkowa-gorna = móżdżkowo-siatkowa górna |
    | | |
    jadro-wierzchu = jądro wierzchu | cialo-przypowrozkowe = ciało przypowrózkowe | | droga-mozdzkowo-siatkowa-dolna = móżdżkowo-siatkowa dolna | twor-siatkowaty = twór siatkowaty
    | | |
    jadro-wierzchu#2 = jądro wierzchu drugiej strony | peczek-haczykowaty-mozdzku = pęczek haczykowaty | | droga-mozdzkowo-przedsionkowa = móżdżkowo-przedsionkowa | jadra-przedsionkowe = jądra przedsionkowe
  `,
  ramki: { 'peczki-mozdzkowo-opuszkowe': ['cialo-przypowrozkowe', 'peczek-haczykowaty-mozdzku'] },
  polaczenia: `
    jadro-zebate -> konar-gorny-mozdzku [z4 x4]
    konar-gorny-mozdzku -> skrzyzowanie-konarow-gornych-mozdzku [z4 x4]
    skrzyzowanie-konarow-gornych-mozdzku -> droga-mozdzkowo-wzgorzowa [z4 x3]
    skrzyzowanie-konarow-gornych-mozdzku -> droga-mozdzkowo-czerwienna [z4 x3]
    droga-mozdzkowo-wzgorzowa -> wzgorze [z4 x3]
    droga-mozdzkowo-czerwienna -> jadro-czerwienne [z4 x3]
    konar-gorny-mozdzku -> twor-siatkowaty#gora [z4 x1]
    konar-gorny-mozdzku -> droga-mozdzkowo-siatkowa-gorna [z4]
    droga-mozdzkowo-siatkowa-gorna -> twor-siatkowaty [z4]
    jadro-wierzchu -> cialo-przypowrozkowe [z2]
    jadro-wierzchu#2 -> peczek-haczykowaty-mozdzku [z2 x3]
    cialo-przypowrozkowe -> droga-mozdzkowo-przedsionkowa [z2 x2]
    cialo-przypowrozkowe -> droga-mozdzkowo-siatkowa-dolna [z2 x1]
    peczek-haczykowaty-mozdzku -> droga-mozdzkowo-przedsionkowa [z2 x1]
    peczek-haczykowaty-mozdzku -> droga-mozdzkowo-siatkowa-dolna [z2 x2]
    droga-mozdzkowo-przedsionkowa -> jadra-przedsionkowe [z2 x3]
    droga-mozdzkowo-siatkowa-dolna -> twor-siatkowaty [z2 x3]
  `,
  grupy: {
    'jadro-czopowate': ['jadro-zebate'], 'jadro-kulkowate': ['jadro-zebate'], 'jadra-mozdzku': ['jadro-zebate', 'jadro-wierzchu'], 'cialo-rdzenne': ['jadro-zebate'],
    'konar-dolny-mozdzku': ['peczki-mozdzkowo-opuszkowe'], 'mozdzek-dawny': ['jadro-wierzchu'],
  },
});
