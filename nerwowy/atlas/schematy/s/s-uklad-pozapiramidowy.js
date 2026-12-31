// Układ pozapiramidowy – ośrodki od kory po rdzeń na swoich piętrach; obok cienko układ piramidowy dla porównania (t. IV, s. 109–112, 382–385, 392–393)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-uklad-pozapiramidowy', tytul: 'Układ pozapiramidowy', la: null, temat: ['uklad-pozapiramidowy'],
  plansza: 'tyl', tory: { 'drogi-korowo-rdzeniowe': [[35, -12, 52], [28, -13, 32], [21, -14, 13], [16.8, -16, 0], [13.4, -18, -11], [7.5, -25, -28], [3.6, -36, -50], [2.2, -39, -58], [-3.4, -44, -66], [-6.8, -49, -76], [-6.6, -50, -92]], 'droga-siatkowo-rdzeniowa-boczna': [[1.6, -44, -57], [-1.8, -45, -63], [-3.4, -48, -71], [-3.4, -50, -86]] }, naWaskim: { 'droga-przedsionkowo-rdzeniowa-przysrodkowa': 'droga-przedsionkowo-rdzeniowa-boczna', 'wlokna-korowo-prazkowiowe': 'prazkowie' },
  uklad: `
    pierwotna-kora-ruchowa = pierwotna kora ruchowa | kora-mozgu = kora mózgu |
    | |
    | | prazkowie = prążkowie
    | |
    | | galka-blada = gałka blada
    | |
    | | jadro-niskowzgorzowe = jądro niskowzgórzowe
    | |
    | | istota-czarna = istota czarna
    | | jadro-czerwienne = jądro czerwienne
    | |
    | |
    | twor-siatkowaty = twór siatkowaty | jadra-przedsionkowe = jądra przedsionkowe
    | |
    | |
    rdzen-kregowy = rdzeń kręgowy | |
  `,
  polaczenia: `
    kora-mozgu -> prazkowie : wlokna-korowo-prazkowiowe [szer]
    kora-mozgu -> galka-blada : polaczenia-kory-z-galka-blada [1]
    kora-mozgu -> istota-czarna : polaczenia-kory-z-istota-czarna [1]
    kora-mozgu -> jadro-czerwienne : polaczenia-kory-z-jadrem-czerwiennym [1]
    kora-mozgu -> twor-siatkowaty : droga-korowo-siatkowa [1]
    prazkowie -> galka-blada
    galka-blada <-> jadro-niskowzgorzowe
    jadro-czerwienne -> rdzen-kregowy : droga-czerwienno-rdzeniowa [ruch]
    twor-siatkowaty -> rdzen-kregowy : droga-siatkowo-rdzeniowa-przysrodkowa [ruch x1 1]
    twor-siatkowaty -> rdzen-kregowy : droga-siatkowo-rdzeniowa-boczna [ruch x1 1]
    jadra-przedsionkowe -> rdzen-kregowy : droga-przedsionkowo-rdzeniowa-boczna [ruch x1]
    jadra-przedsionkowe -> rdzen-kregowy : droga-przedsionkowo-rdzeniowa-przysrodkowa [ruch x1 szer]
    pierwotna-kora-ruchowa -> rdzen-kregowy : drogi-korowo-rdzeniowe [porc x1]
  `,
  grupy: {
    'plat-czolowy': ['kora-mozgu'], 'kora-przedruchowa': ['kora-mozgu'], 'uklad-piramidowy': ['pierwotna-kora-ruchowa'], 'wzgorze': ['jadro-niskowzgorzowe'], 'jadro-brzuszne-przednie': ['galka-blada'], 'petla-soczewkowa': ['galka-blada'],
    'peczek-niskowzgorzowy': ['jadro-niskowzgorzowe'], 'droga-korowo-niskowzgorzowa': ['jadro-niskowzgorzowe'], 'droga-korowo-jadrowa': ['pierwotna-kora-ruchowa'], 'mozdzek': ['jadro-czerwienne'],
    'jadro-oliwki': ['jadro-czerwienne'], 'droga-oliwkowo-rdzeniowa': ['twor-siatkowaty'], 'droga-pokrywowo-rdzeniowa': ['rdzen-kregowy'], 'wspolna-droga-koncowa': ['rdzen-kregowy'],
    'neurony-posredniczace': ['rdzen-kregowy'], 'drogi-pozapiramidowe': ['rdzen-kregowy'], 'jadra-ruchowe': ['rdzen-kregowy'],
    'drogi-siatkowo-rdzeniowe': ['droga-siatkowo-rdzeniowa-przysrodkowa', 'droga-siatkowo-rdzeniowa-boczna'],
    'droga-przedsionkowo-rdzeniowa': ['droga-przedsionkowo-rdzeniowa-boczna', 'droga-przedsionkowo-rdzeniowa-przysrodkowa'],
  },
  karty: {
    'kora-mozgu': { opis: 'Włókna do prążkowia zaczynają się na znacznych obszarach kory, najwięcej w korze ruchowej; droga korowo-siatkowa wychodzi z płata czołowego. Dla gałki bladej, istoty czarnej i jądra czerwiennego książka podaje tylko korę mózgu (do jądra czerwiennego – przypuszczalnie). Z kory przedruchowej impulsy szerzą się także przez ośrodki układu pozapiramidowego.', zrodlo: 't. IV, s. 242, 247, 356, 382–383, 392' },
    'kora-przedruchowa': { opis: 'Pole 6. Jej zniszczenie prowadzi raczej do wzmożenia napięcia mięśni i upośledza ruchy złożone.', zrodlo: 't. IV, s. 356' },
    'prazkowie': { opis: 'Z uszkodzeniem jego komórek wiąże się ruchy pląsawicze i atetotyczne. Drogę do niego z istoty czarnej pokazuje schemat połączeń prążkowia.', zrodlo: 't. IV, s. 384' },
    'jadro-niskowzgorzowe': { opis: 'Zniszczenie wywołuje hemibalizm: jednostronne, mimowolne ruchy obrotowe.', zrodlo: 't. IV, s. 385' },
    'galka-blada': { opis: 'Zmiany w gałce bladej i istocie czarnej wiąże się z drżeniem spoczynkowym i zespołem Parkinsona.', zrodlo: 't. IV, s. 385' },
    'istota-czarna': { opis: 'Zmiany w istocie czarnej i gałce bladej wiąże się z drżeniem spoczynkowym i zespołem Parkinsona.', zrodlo: 't. IV, s. 385' },
    'pierwotna-kora-ruchowa': { opis: 'Dla porównania: początek układu piramidowego, który kieruje ruchami dowolnymi. Układ pozapiramidowy z nim współpracuje.', zrodlo: 't. IV, s. 384' },
  },
});
