// Trzy podłużne pasy kory: każdy hamuje swoje jądro, a jądro działa dalej na swój cel (t. IV, s. 217–218, 223)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-trzy-pasy-mozdzku', tytul: 'Trzy pasy kory móżdżku', la: null, temat: ['kora-mozdzku'],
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
