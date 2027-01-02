// Śródmózgowie i układ limbiczny – po lewej przodomózgowie, po prawej jądra pnia i to, co je łączy (t. IV, s. 167–168, 178, 243–247, 286, 292–293, 388)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-pien-a-uklad-limbiczny', tytul: 'Pień a układ limbiczny', la: null, temat: ['srodmozgowie'],
  plansza: 'limbiczny', kadr: [-60, 57], klamry: { 'uklad-limbiczny': ['przegroda-kresomozgowia', 'zakret-obreczy', 'hipokamp'] },
  uklad: `
    uklad-limbiczny = układ limbiczny | | jadro-grzbietowe-szwu
    cialo-migdalowate = ciało migdałowate | | jadro-grzbietowe-nakrywki
    podwzgorze = podwzgórze | | pole-nakrywkowe-brzuszne
    | | jadro-pasma-samotnego
    jadra-uzdeczki = jądra uzdeczki | | istota-szara-srodkowa-srodmozgowia = istota szara środkowa
    jadra-ciala-suteczkowatego = jądra ciała suteczkowatego | | jadro-miedzykonarowe
  `,
  polaczenia: `
    pole-nakrywkowe-brzuszne -> uklad-limbiczny [x3]
    jadro-grzbietowe-szwu -> uklad-limbiczny [x2]
    jadro-grzbietowe-nakrywki <-> uklad-limbiczny
    jadro-pasma-samotnego -> cialo-migdalowate
    jadro-pasma-samotnego -> podwzgorze
    podwzgorze - pole-nakrywkowe-brzuszne : peczek-przysrodkowy-przodomozgowia [1]
    podwzgorze -> istota-szara-srodkowa-srodmozgowia : peczek-podluzny-grzbietowy [1]
    jadra-uzdeczki -> jadro-miedzykonarowe : peczek-tylozgiety [x3 1]
    jadra-ciala-suteczkowatego -> jadro-miedzykonarowe : droga-suteczkowo-miedzykonarowa [x3 1]
  `,
  grupy: { 'jadro-posrodkowe-szwu': ['jadro-grzbietowe-szwu'], 'peczek-suteczkowo-nakrywkowy': ['jadra-ciala-suteczkowatego'], 'twor-siatkowaty': ['jadro-miedzykonarowe'] },
  karty: {
    'jadro-miedzykonarowe': { opis: 'Włókna dostaje głównie z międzymózgowia (jądra uzdeczki i ciała suteczkowatego), wysyła je ku tyłowi – do tworu siatkowatego i istoty szarej środkowej.', zrodlo: 't. IV, s. 247' },
    'pole-nakrywkowe-brzuszne': { opis: 'Neurony z dopaminą; aksony do międzymózgowia i półkul, przede wszystkim do układu limbicznego.', zrodlo: 't. IV, s. 244' },
    'jadro-grzbietowe-szwu': { opis: 'Serotonina; aksony wstępujące do dużych obszarów przodomózgowia (razem z jądrem pośrodkowym szwu), także do ciała migdałowatego.', zrodlo: 't. IV, s. 243–244, 388' },
    'jadro-grzbietowe-nakrywki': { opis: 'Siedzi w istocie szarej środkowej i gęsto łączy się z układem limbicznym.', zrodlo: 't. IV, s. 167' },
    'jadro-pasma-samotnego': { opis: 'Wysyła aksony do śródmózgowia, podwzgórza i ciała migdałowatego.', zrodlo: 't. IV, s. 178' },
    'peczek-tylozgiety': { opis: 'Droga uzdeczkowo-międzykonarowa.', zrodlo: 't. IV, s. 247' },
    'peczek-przysrodkowy-przodomozgowia': { opis: 'Biegnie podłużnie w bocznej części podwzgórza, z włóknami w obu kierunkach: wstępujące przychodzą z nakrywki konarów mózgu, zstępujące głównie z układu limbicznego, kory węchowej i przegrody. Książka nie wymienia jądra nakrywki – pole nakrywkowe brzuszne oznacza tu tylko nakrywkę śródmózgowia.', zrodlo: 't. IV, s. 292–293' },
  },
});
