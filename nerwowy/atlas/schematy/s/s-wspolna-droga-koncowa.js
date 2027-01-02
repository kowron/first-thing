// Wszystkie rozkazy dochodzą do komórki ruchowej rogu przedniego; do mięśnia wychodzi jedna droga (t. IV, s. 78, 90–92, 108–112)
import { polaczenia } from '../rdzen/klocki.js';
import SZYJNY from '../plytki/rdzen-szyjny.js';

export default polaczenia({
  id: 's-wspolna-droga-koncowa', tytul: 'Wspólna droga końcowa', la: null, temat: ['wspolna-droga-koncowa'],
  plansza: { plytka: SZYJNY, margines: 260 }, klamra: ['wspolna-droga-koncowa'], gdzie: { 'drogi-korowo-rdzeniowe': [84, -26, [10, 12]], 'droga-czerwienno-rdzeniowa': [93, 0, [8, 8]], 'drogi-siatkowo-rdzeniowe': [94, 40, [7, 7]], 'droga-oliwkowo-rdzeniowa': [86, 62, [5, 5]], 'droga-przedsionkowo-rdzeniowa': [54, 68, [9, 6]], 'droga-pokrywowo-rdzeniowa': [12, 75, [5, 7]], 'neurony-posredniczace': [40, 10, [9, 7]], 'jadra-ruchowe': [74, 32, [9, 8]] }, tory: { 'korzen-grzbietowy': [[140, -120], [104, -92], [70, -66], [52, -40]], 'korzen-brzuszny': [[92, 68], [106, 94], [136, 124]] },
  ukladSzeroki: `
    droga-czerwienno-rdzeniowa = droga czerwienno-rdzeniowa [ruch jadro] | drogi-korowo-rdzeniowe = drogi korowo-rdzeniowe [ruch jadro] | droga-pokrywowo-rdzeniowa = droga pokrywowo-rdzeniowa [ruch jadro]
    drogi-siatkowo-rdzeniowe = drogi siatkowo-rdzeniowe [ruch jadro] | | droga-przedsionkowo-rdzeniowa = droga przedsionkowo-rdzeniowa [ruch jadro]
    droga-oliwkowo-rdzeniowa = droga oliwkowo-rdzeniowa [ruch jadro] | neurony-posredniczace = neurony pośredniczące | korzen-grzbietowy = korzeń grzbietowy (odruchy) [czucie]
    | |
    | |
    | jadra-ruchowe = komórki ruchowe rogu przedniego [ruch] |
    | |
    | korzen-brzuszny = korzeń brzuszny, do mięśnia [ruch] |
  `,
  uklad: `
    drogi-korowo-rdzeniowe = drogi korowo-rdzeniowe [ruch jadro] |
    droga-czerwienno-rdzeniowa = droga czerwienno-rdzeniowa [ruch jadro] |
    droga-pokrywowo-rdzeniowa = droga pokrywowo-rdzeniowa [ruch jadro] |
    drogi-siatkowo-rdzeniowe = drogi siatkowo-rdzeniowe [ruch jadro] | neurony-posredniczace = neurony pośredniczące
    droga-przedsionkowo-rdzeniowa = droga przedsionkowo-rdzeniowa [ruch jadro] |
    droga-oliwkowo-rdzeniowa = droga oliwkowo-rdzeniowa [ruch jadro] |
    | |
    korzen-grzbietowy = korzeń grzbietowy (odruchy) [czucie] | jadra-ruchowe = komórki ruchowe rogu przedniego [ruch]
    | |
    | korzen-brzuszny = korzeń brzuszny, do mięśnia [ruch]
  `,
  ramki: { 'wspolna-droga-koncowa': ['jadra-ruchowe'] },
  polaczenia: `
    drogi-korowo-rdzeniowe -> neurony-posredniczace [ruch]
    droga-czerwienno-rdzeniowa -> neurony-posredniczace [ruch]
    droga-pokrywowo-rdzeniowa -> neurony-posredniczace [ruch]
    drogi-siatkowo-rdzeniowe -> neurony-posredniczace [ruch]
    droga-przedsionkowo-rdzeniowa -> neurony-posredniczace [ruch]
    droga-oliwkowo-rdzeniowa -> neurony-posredniczace [ruch]
    drogi-korowo-rdzeniowe -> jadra-ruchowe [ruch]
    korzen-grzbietowy -> neurony-posredniczace [czucie]
    korzen-grzbietowy -> jadra-ruchowe [czucie]
    neurony-posredniczace -> jadra-ruchowe [x3 ruch]
    jadra-ruchowe -> korzen-brzuszny [x4 ruch]
  `,
  grupy: {
    'rog-przedni-rdzenia-kregowego': ['jadra-ruchowe'], 'zwoj-rdzeniowy': ['korzen-grzbietowy'], 'peczki-wlasne': ['neurony-posredniczace'],
    'droga-siatkowo-rdzeniowa-przysrodkowa': ['drogi-siatkowo-rdzeniowe'], 'droga-siatkowo-rdzeniowa-boczna': ['drogi-siatkowo-rdzeniowe'],
    'droga-przedsionkowo-rdzeniowa-boczna': ['droga-przedsionkowo-rdzeniowa'], 'droga-przedsionkowo-rdzeniowa-przysrodkowa': ['droga-przedsionkowo-rdzeniowa'],
  },
  karty: {
    'wspolna-droga-koncowa': { opis: 'Komórki ruchowe rogu przedniego odbierają impulsy z różnych części układu nerwowego i przekazują je prosto do mięśni. Ich zniszczenie daje nieodwracalne porażenie.', zrodlo: 't. IV, s. 78' },
    'drogi-korowo-rdzeniowe': { opis: 'Kończą się przy komórkach ruchowych bezpośrednio albo przez krótkie neurony pośredniczące.', zrodlo: 't. IV, s. 108' },
    'korzen-grzbietowy': { opis: 'Odruchy własne mięśni: łuk z dwóch neuronów, włókna czuciowe pobudzają komórki ruchowe wprost. Inne odruchy (np. zgięcia) idą przez więcej neuronów.', zrodlo: 't. IV, s. 90–92' },
  },
});
