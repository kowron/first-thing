// Połączenia prążkowia – pętla kora → prążkowie → gałka blada → wzgórze → kora ruchowa, z boku istota czarna i jądro niskowzgórzowe (t. IV, s. 298, 382–384)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-polaczenia-prazkowia', tytul: 'Połączenia prążkowia', la: 'striatum', temat: ['prazkowie'],
  plansza: 'polkula', kadr: [-24, 46, -56, 12], gdzie: { 'kora-ruchowa': [29, 0, 45, 0], 'jadro-brzuszne-przednie': [8.6, -11, 18, [3.2, 3, 3.2]] }, tory: { 'wlokna-korowo-prazkowiowe': [[29, 0, 36]] },
  uklad: `
    jadra-srodblaszkowe = jądra śródblaszkowe | kora-ruchowa = kora ruchowa |
    | |
    | |
    prazkowie = prążkowie | | jadro-brzuszne-przednie = jądro brzuszne przednie
    | istota-czarna = istota czarna [ciemna] |
    | |
    galka-blada = gałka blada | | pole-h-forela = pole Forela
    | |
    | |
    | jadro-niskowzgorzowe = jądro niskowzgórzowe |
  `,
  polaczenia: `
    kora-ruchowa -> prazkowie : wlokna-korowo-prazkowiowe [x3 1]
    prazkowie -> galka-blada : polaczenia-prazkowia-z-galka-blada [x3 1]
    galka-blada -> pole-h-forela : petla-soczewkowa [x3 1]
    galka-blada -> pole-h-forela : peczek-soczewkowy [x3 1]
    pole-h-forela -> jadro-brzuszne-przednie : peczek-wzgorzowy [x3 1]
    jadro-brzuszne-przednie -> kora-ruchowa [x3]
    jadra-srodblaszkowe -> prazkowie : wlokna-wzgorzowo-prazkowiowe [1]
    istota-czarna -> prazkowie : wlokna-z-istoty-czarnej-do-prazkowia [x2 z5 1]
    prazkowie -> istota-czarna : polaczenia-prazkowia-z-istota-czarna [1]
    galka-blada -> jadro-niskowzgorzowe : peczek-niskowzgorzowy [1]
    jadro-niskowzgorzowe -> galka-blada
  `,
  grupy: {
    'jadro-ogoniaste': ['prazkowie'], 'skorupa': ['prazkowie'], 'jadro-srodkowo-posrodkowe': ['jadra-srodblaszkowe'], 'wzgorze': ['jadro-brzuszne-przednie'], 'jadro-brzuszne-posrednie': ['jadro-brzuszne-przednie'],
    'pierwotna-kora-ruchowa': ['kora-ruchowa'], 'kora-przedruchowa': ['kora-ruchowa'], 'kora-mozgu': ['kora-ruchowa'], 'wlokna-z-galki-bladej-do-istoty-czarnej': ['istota-czarna'], 'wlokna-z-galki-bladej-do-jader-uzdeczki': ['galka-blada'],
    'jadra-uzdeczki': ['galka-blada'], 'torebka-wewnetrzna': ['peczek-soczewkowy'], 'polaczenia-kory-z-galka-blada': ['galka-blada'],
  },
  karty: {
    'kora-ruchowa': { opis: 'Włókna korowo-prążkowiowe zaczynają się na znacznych obszarach kory, najwięcej w korze ruchowej. Pętla wraca ze wzgórza do kory ruchowej i przedruchowej.', zrodlo: 't. IV, s. 382–383' },
    'prazkowie': { opis: 'Skorupa i jądro ogoniaste o takiej samej budowie. Dostaje włókna z kory, ze wzgórza i z istoty czarnej; większość jego włókien idzie do gałki bladej.', zrodlo: 't. IV, s. 382–383' },
    'galka-blada': { opis: 'Odsyła włókna do wzgórza, do jądra niskowzgórzowego, do istoty czarnej (bogate w kwas gamma-aminomasłowy) i do jąder uzdeczki.', zrodlo: 't. IV, s. 383–384' },
    'jadro-brzuszne-przednie': { opis: 'Razem z jądrem brzusznym pośrednim odbiera pęczek wzgórzowy i rzutuje do kory ruchowej i przedruchowej.', zrodlo: 't. IV, s. 383' },
    'jadra-srodblaszkowe': { opis: 'Włókna wzgórzowo-prążkowiowe wychodzą przede wszystkim z jądra środkowo-pośrodkowego i innych jąder śródblaszkowych.', zrodlo: 't. IV, s. 382–383' },
    'wlokna-z-istoty-czarnej-do-prazkowia': { opis: 'Bogate w dopaminę. Ich zniszczenie powoduje spadek dopaminy w prążkowiu, jak w chorobie Parkinsona.', zrodlo: 't. IV, s. 383' },
    'pole-h-forela': { opis: 'Tu łączą się pętla soczewkowa i pęczek soczewkowy i skręcają ku górze jako pęczek wzgórzowy.', zrodlo: 't. IV, s. 383' },
    'petla-soczewkowa': { opis: 'Zawija się pod torebką wewnętrzną i pod przodem odnogi mózgu.', zrodlo: 't. IV, s. 383' },
    'peczek-soczewkowy': { opis: 'Przebija torebkę wewnętrzną.', zrodlo: 't. IV, s. 383' },
  },
});
