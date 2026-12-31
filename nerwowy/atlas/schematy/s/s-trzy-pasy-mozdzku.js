// Trzy podłużne pasy kory: każdy hamuje swoje jądro, a jądro działa dalej na swój cel (t. IV, s. 217–218, 223)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-trzy-pasy-mozdzku', tytul: 'Trzy pasy kory móżdżku', la: null, temat: ['kora-mozdzku'],
  plansza: { na: 'mozdzek', margines: 215 }, kadr: [-66, 30], obrys: ['kora-mozdzku'], klamra: ['jadra-mozdzku'], strona: { wzgorze: 1, 'jadro-czerwienne': 1, 'cialo-prazkowane': 1, 'kora-mozgu': 1 }, gdzie: { 'kora-mozgu': [20, -20, 33, 0], 'cialo-prazkowane': [32, -10, 20, 0], 'twor-siatkowaty#gora': [7.6, -32, -8, [1.7, 2, 2.8]], 'twor-siatkowaty': [4.6, -43, -51, [1.6, 2, 4]], 'jadra-przedsionkowe': [8, -45.5, -41, [1.8, 1.6, 3.6]], 'pas-przysrodkowy-mozdzku': [2.6, -66, -34, [1.6, 8, 4.6]] }, przez: { 'jadro-zebate>wzgorze': [[9, -48, -22], [6.4, -42, -16.5], [0, -31, -10.5], [-3.6, -27.4, -7]], 'jadro-czopowate>jadro-czerwienne': [[9, -48, -22], [6.4, -42, -16.5], [0, -31, -10.5], [-3.6, -27.4, -7]], 'jadro-kulkowate>jadro-czerwienne': [[9, -48, -22], [6.4, -42, -16.5], [0, -31, -10.5], [-3.6, -27.4, -7]], 'jadro-czopowate>twor-siatkowaty#gora': [[8, -45, -19]], 'jadro-kulkowate>twor-siatkowaty#gora': [[8, -45, -19]] },
  tabela: 1,
  uklad: `
    pas-przysrodkowy-mozdzku = pas przyśrodkowy (robak) | jadro-wierzchu = jądro wierzchu | jadra-przedsionkowe = jądra przedsionkowe
    | | twor-siatkowaty = twór siatkowaty rdzenia przedłużonego
    | |
    pas-posredni-mozdzku = pas pośredni (przy robaku) | jadro-czopowate = jądro czopowate | jadro-czerwienne = jądro czerwienne
    | jadro-kulkowate = jądro kulkowate | twor-siatkowaty#gora = twór siatkowaty śródmózgowia
    | |
    pas-boczny-mozdzku = pas boczny (półkula) | jadro-zebate = jądro zębate | wzgorze = wzgórze
    | |
    | kora-mozgu = kora mózgu | cialo-prazkowane = ciało prążkowane
  `,
  ramki: {
    'kora-mozdzku': ['pas-przysrodkowy-mozdzku', 'pas-posredni-mozdzku', 'pas-boczny-mozdzku'],
    'jadra-mozdzku': ['jadro-wierzchu', 'jadro-czopowate', 'jadro-kulkowate', 'jadro-zebate'],
  },
  polaczenia: `
    pas-przysrodkowy-mozdzku -| jadro-wierzchu [z5 x3]
    pas-posredni-mozdzku -| jadro-czopowate : polaczenia-kory-mozdzku-z-jego-jadrami [z5 x3 1]
    pas-boczny-mozdzku -| jadro-zebate [z5 x3]
    jadro-wierzchu -> jadra-przedsionkowe [z2 x3]
    jadro-wierzchu -> twor-siatkowaty [z2]
    pas-posredni-mozdzku -| jadro-kulkowate [z5 x3]
    jadro-czopowate -> jadro-czerwienne [z2 x3]
    jadro-kulkowate -> jadro-czerwienne [z2]
    jadro-czopowate -> twor-siatkowaty#gora [z2]
    jadro-kulkowate -> twor-siatkowaty#gora [z2]
    jadro-zebate -> wzgorze [z2 x3]
    wzgorze -> kora-mozgu [z2]
    wzgorze -> cialo-prazkowane [z2]
  `,
  grupy: {
    'robak-mozdzku': ['pas-przysrodkowy-mozdzku'], 'polkule-mozdzku': ['pas-boczny-mozdzku'], 'klaczek': ['pas-przysrodkowy-mozdzku'],
    'komorki-gruszkowate': ['kora-mozdzku'], 'peczki-mozdzkowo-opuszkowe': ['jadro-wierzchu'], 'droga-mozdzkowo-siatkowa-gorna': ['twor-siatkowaty#gora'],
    'droga-mozdzkowo-czerwienna': ['jadro-czerwienne'], 'droga-mozdzkowo-wzgorzowa': ['wzgorze'], 'jadro-brzuszne-posrednie': ['wzgorze'],
  },
});
