// Z czego zbudowana jest półkula – kora, istota biała, jądra, komora (t. IV, s. 342, 375, 388, 400)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/polkule-suteczkowate.js';

export default przekroj({
  id: 's-budowa-polkuli', tytul: 'Z czego jest półkula', la: 'hemispheria cerebri', temat: ['polkule-mozgu'],
  podklad,
  bez: ['prazek-krancowy', 'sklepienie', 'pasmo-wzrokowe', 'peczek-suteczkowo-wzgorzowy', 'jadro-niskowzgorzowe', 'jadra-przednie-wzgorza', 'jadra-posrodkowe-wzgorza', 'jadro-brzuszne-przednie', 'czesc-suteczkowa-podwzgorza', 'warstwa-niepewna', 'jadro-boczne-ciala-migdalowatego', 'jadra-podstawne-ciala-migdalowatego', 'jadro-srodkowe-ciala-migdalowatego', 'jadro-korowe-ciala-migdalowatego', 'jadro-przysrodkowe-ciala-migdalowatego', 'blaszka-przytwierdzona', 'pasma-istoty-szarej-miedzy-jadrem-ogoniastym-a-skorupa', 'czesc-nadsoczewkowa-torebki-wewnetrznej', 'czesc-podsoczewkowa-torebki-wewnetrznej', 'torebka-ostatnia', 'zakret-obreczy', 'zakret-przedsrodkowy', 'zakret-zasrodkowy', 'zakret-czolowy-gorny', 'zakret-czolowy-srodkowy', 'zakret-skroniowy-gorny', 'zakret-skroniowy-srodkowy', 'zakret-skroniowy-dolny', 'hipokamp', 'przegroda-prawdziwa'],
  grupy: {
    'jadra-podstawne': ['jadro-ogoniaste', 'skorupa', 'galka-blada-boczna', 'galka-blada-przysrodkowa', 'przedmurze', 'cialo-migdalowate'],
    'torebka-wewnetrzna': ['odnoga-tylna-torebki-wewnetrznej', 'czesc-nadsoczewkowa-torebki-wewnetrznej', 'czesc-podsoczewkowa-torebki-wewnetrznej'],
  },
  dodaj: [['jadra-podstawne', 49, -23], ['torebka-wewnetrzna', 27, -6]],
});
