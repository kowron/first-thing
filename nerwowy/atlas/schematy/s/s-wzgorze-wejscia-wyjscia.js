// Jądra wzgórza – po lewej, co do nich dochodzi, po prawej, dokąd wysyłają; każdy rząd to jeden tor (t. IV, s. 274–284, 382–383)
import { polaczenia } from '../rdzen/klocki.js';
import WZGORZE from '../plytki/wzgorze-jadra.js';
const WZG = WZGORZE();

export default polaczenia({
  id: 's-wzgorze-wejscia-wyjscia', tytul: 'Wejścia i wyjścia wzgórza', la: 'thalamus', temat: ['jadra-boczne-wzgorza'],
  plansza: { plytka: WZG, margines: 330 }, klamra: ['jadra-boczne-wzgorza'], gdzie: {
    'jadra-przednie-wzgorza': [-4, -74, [11, 12]], 'jadro-przysrodkowe-wzgorza': [-32, -8, [13, 26]], 'jadro-brzuszne-przednie': [36, -62, [10, 11]], 'jadro-brzuszne-posrednie': [44, -30, [11, 12]], 'jadro-brzuszne-tylno-boczne': [46, 8, [10, 14]], 'jadro-brzuszne-tylno-przysrodkowe': [25, 24, [8, 10]], 'jadro-ciala-kolankowatego-przysrodkowego': [0, 101, [9, 8]], 'jadra-ciala-kolankowatego-bocznego': [34, 90, [9, 8]], 'jadra-poduszki': [-12, 72, [20, 13]], 'jadra-srodblaszkowe': [-6, -14, [4, 9]], 'jadro-siatkowate-wzgorza': [64, -12, [3, 22]],
    'peczek-suteczkowo-wzgorzowy': [-150, -100], 'zakret-obreczy': [-150, -80, 0], 'cialo-migdalowate': [-150, -50, 0], 'plat-czolowy': [-150, -28, 0], 'twor-siatkowaty': [-150, 0, 0], prazkowie: [-150, 24, 0], 'plat-ciemieniowy': [-150, 62, 0], 'ramie-wzgorka-dolnego': [-150, 92], 'kora-sluchowa': [-150, 114, 0],
    'galka-blada': [150, -104, 0], 'kora-przedruchowa': [150, -84, 0], 'droga-mozdzkowo-wzgorzowa': [150, -60], 'kora-ruchowa': [150, -40, 0], 'kora-mozgu': [150, -14, 0], 'wstega-przysrodkowa': [150, 8], 'kora-czuciowa': [150, 28, 0], 'wstega-trojdzielna': [150, 52], 'korzen-boczny-pasma-wzrokowego': [150, 84], 'kora-wzrokowa': [150, 108, 0] },
    'jadra-przednie-wzgorza': [-4, -74, [11, 12]], 'jadro-przysrodkowe-wzgorza': [-32, -8, [13, 26]], 'jadro-brzuszne-przednie': [36, -62, [10, 11]], 'jadro-brzuszne-posrednie': [44, -30, [11, 12]], 'jadro-brzuszne-tylno-boczne': [46, 8, [10, 14]], 'jadro-brzuszne-tylno-przysrodkowe': [25, 24, [8, 10]], 'jadro-ciala-kolankowatego-przysrodkowego': [0, 101, [9, 8]], 'jadra-ciala-kolankowatego-bocznego': [34, 90, [9, 8]], 'jadra-poduszki': [-12, 72, [20, 13]], 'jadra-srodblaszkowe': [-6, -14, [4, 9]], 'jadro-siatkowate-wzgorza': [64, -12, [3, 22]],
    'peczek-suteczkowo-wzgorzowy': [-150, -100], 'zakret-obreczy': [-150, -80, 0], 'cialo-migdalowate': [-150, -50, 0], 'plat-czolowy': [-150, -28, 0], 'twor-siatkowaty': [-150, 0, 0], prazkowie: [-150, 24, 0], 'plat-ciemieniowy': [-150, 62, 0], 'ramie-wzgorka-dolnego': [-150, 92], 'kora-sluchowa': [-150, 114, 0],
    'galka-blada': [150, -104, 0], 'kora-przedruchowa': [150, -84, 0], 'droga-mozdzkowo-wzgorzowa': [150, -60], 'kora-ruchowa': [150, -40, 0], 'kora-mozgu': [150, -14, 0], 'wstega-przysrodkowa': [150, 8], 'kora-czuciowa': [150, 28, 0], 'wstega-trojdzielna': [150, 52], 'korzen-boczny-pasma-wzrokowego': [150, 84], 'kora-wzrokowa': [150, 108, 0] },
  tabela: 1,
  uklad: `
    peczek-suteczkowo-wzgorzowy = pęczek suteczkowo-wzgórzowy | jadra-przednie-wzgorza = jądra przednie | zakret-obreczy = zakręt obręczy
    cialo-migdalowate = ciało migdałowate | jadro-przysrodkowe-wzgorza = jądro przyśrodkowe | plat-czolowy = płat czołowy
    galka-blada = gałka blada | jadro-brzuszne-przednie = brzuszne przednie | kora-przedruchowa = kora przedruchowa
    droga-mozdzkowo-wzgorzowa = droga móżdżkowo-wzgórzowa | jadro-brzuszne-posrednie = brzuszne pośrednie | kora-ruchowa = kora ruchowa
    wstega-przysrodkowa = wstęgi przyśrodkowa i rdzeniowa | jadro-brzuszne-tylno-boczne = brzuszne tylno-boczne | kora-czuciowa = kora czuciowa
    wstega-trojdzielna = wstęga trójdzielna | jadro-brzuszne-tylno-przysrodkowe = brzuszne tylno-przyśrodkowe |
    ramie-wzgorka-dolnego = ramię wzgórka dolnego | jadro-ciala-kolankowatego-przysrodkowego = jądro ciała kolankowatego przyśrodkowego | kora-sluchowa = kora słuchowa
    korzen-boczny-pasma-wzrokowego = pasmo wzrokowe | jadra-ciala-kolankowatego-bocznego = jądra ciała kolankowatego bocznego | kora-wzrokowa = kora wzrokowa
    | jadra-poduszki = jądra poduszki | plat-ciemieniowy = płat ciemieniowy, skroniowy, potyliczny
    twor-siatkowaty = twór siatkowaty | jadra-srodblaszkowe = jądra śródblaszkowe | prazkowie = prążkowie
    kora-mozgu = kora mózgu | jadro-siatkowate-wzgorza = jądro siatkowate |
  `,
  ramki: { 'jadra-boczne-wzgorza': ['jadro-brzuszne-przednie', 'jadro-brzuszne-posrednie', 'jadro-brzuszne-tylno-boczne', 'jadro-brzuszne-tylno-przysrodkowe'] },
  polaczenia: `
    peczek-suteczkowo-wzgorzowy -> jadra-przednie-wzgorza
    jadra-przednie-wzgorza -> zakret-obreczy
    cialo-migdalowate -> jadro-przysrodkowe-wzgorza
    jadro-przysrodkowe-wzgorza -> plat-czolowy
    galka-blada -> jadro-brzuszne-przednie
    jadro-brzuszne-przednie -> kora-przedruchowa
    droga-mozdzkowo-wzgorzowa -> jadro-brzuszne-posrednie
    jadro-brzuszne-posrednie -> kora-ruchowa
    wstega-przysrodkowa -> jadro-brzuszne-tylno-boczne [czucie]
    jadro-brzuszne-tylno-boczne -> kora-czuciowa [czucie]
    wstega-trojdzielna -> jadro-brzuszne-tylno-przysrodkowe [czucie]
    jadro-brzuszne-tylno-przysrodkowe -> kora-czuciowa [czucie]
    ramie-wzgorka-dolnego -> jadro-ciala-kolankowatego-przysrodkowego [czucie]
    jadro-ciala-kolankowatego-przysrodkowego -> kora-sluchowa [czucie]
    korzen-boczny-pasma-wzrokowego -> jadra-ciala-kolankowatego-bocznego [czucie]
    jadra-ciala-kolankowatego-bocznego -> kora-wzrokowa [czucie]
    jadra-poduszki -> plat-ciemieniowy
    twor-siatkowaty -> jadra-srodblaszkowe
    jadra-srodblaszkowe -> prazkowie
    kora-mozgu -> jadro-siatkowate-wzgorza
    jadro-siatkowate-wzgorza -> twor-siatkowaty
  `,
  grupy: {
    'wstega-rdzeniowa': ['wstega-przysrodkowa'], 'jadro-srodkowo-posrodkowe': ['jadra-srodblaszkowe'], 'jadro-lukowate-dodatkowe': ['jadro-brzuszne-tylno-przysrodkowe'], 'jadro-boczne-grzbietowe': ['jadra-boczne-wzgorza'], 'jadro-boczne-tylne': ['jadra-boczne-wzgorza'],
    'jadra-posrodkowe-wzgorza': ['jadra-srodblaszkowe'], 'podwzgorze': ['jadro-przysrodkowe-wzgorza'], 'hipokamp': ['jadra-przednie-wzgorza'], 'jadro-pasma-samotnego': ['jadro-brzuszne-tylno-przysrodkowe'], 'promienistosc-sluchowa': ['jadro-ciala-kolankowatego-przysrodkowego'], 'promienistosc-wzrokowa': ['jadra-ciala-kolankowatego-bocznego'], 'wlokna-wzgorzowo-prazkowiowe': ['jadra-srodblaszkowe'],
    'droga-przedsionkowo-wzgorzowa': ['jadro-brzuszne-posrednie'], 'jadro-czerwienne': ['jadro-brzuszne-posrednie'], 'kora-smakowa': ['kora-czuciowa'], 'plat-potyliczny': ['plat-ciemieniowy'], 'plat-skroniowy': ['plat-ciemieniowy'],
  },
  karty: {
    'jadra-boczne-wzgorza': { opis: 'Połączenia jąder wzgórza z korą biegną w obie strony; strzałka pokazuje kierunek przekazywania dalej.', zrodlo: 't. IV, s. 276–284' },
    'jadra-przednie-wzgorza': { opis: 'Dochodzi pęczek suteczkowo-wzgórzowy; połączenia z zakrętem obręczy.', zrodlo: 't. IV, s. 284' },
    'jadro-przysrodkowe-wzgorza': { opis: 'Połączone z płatem czołowym (częścią przed korą ruchową), ciałem migdałowatym i podwzgórzem.', zrodlo: 't. IV, s. 284, 387' },
    'jadro-brzuszne-przednie': { opis: 'Odbiera włókna z gałki bladej (pęczek wzgórzowy); rzutuje do kory ruchowej i przedruchowej oraz do prążkowia.', zrodlo: 't. IV, s. 283–284, 383' },
    'jadro-brzuszne-posrednie': { opis: 'Przystanek między móżdżkiem a korą ruchową.', zrodlo: 't. IV, s. 284' },
    'jadra-poduszki': { opis: 'Jądra kojarzeniowe: połączone z polami kojarzeniowymi płatów ciemieniowego, potylicznego i skroniowego.', zrodlo: 't. IV, s. 284' },
    'jadro-siatkowate-wzgorza': { opis: 'Dostaje włókna z kory, a nie wysyła aksonów do kory – biegną w dół, do pnia.', zrodlo: 't. IV, s. 282, 284' },
    'jadra-srodblaszkowe': { opis: 'Jądra niespecyficzne: z tworem siatkowatym i prążkowiem.', zrodlo: 't. IV, s. 282, 284' },
  },
});
