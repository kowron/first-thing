// Sześć dróg z pnia do rdzenia – skąd wychodzą i którym sznurem biegną (t. IV, s. 110–112, 247, 253)
import { przekroj, elipsa } from '../rdzen/klocki.js';
import gorne from '../plytki/pien-8-wzgorki-gorne.js';
import most from '../plytki/pien-4-most-dolny.js';
import oliwki from '../plytki/pien-3-oliwki.js';
import szyjny from '../plytki/rdzen-szyjny.js';

export default przekroj({
  id: 's-drogi-pozapiramidowe', tytul: 'Drogi z pnia do rdzenia', la: null, temat: ['drogi-pozapiramidowe'],
  siatka: 2,
  obok: [
    { p: gorne, napis: 'śródmózgowie' },
    { p: most, napis: 'most' },
    { p: oliwki, napis: 'rdzeń przedłużony' },
    { p: szyjny, napis: 'rdzeń, część szyjna', pola: [['neurony-posredniczace', 0, elipsa(30, 12, 9, 8), { w: [30, 12] }]] },
  ],
  grupy: {
    'drogi-pozapiramidowe': ['droga-czerwienno-rdzeniowa', 'droga-pokrywowo-rdzeniowa', 'droga-siatkowo-rdzeniowa-przysrodkowa', 'droga-siatkowo-rdzeniowa-boczna', 'droga-przedsionkowo-rdzeniowa', 'droga-oliwkowo-rdzeniowa'],
    'wzgorki-gorne': ['istota-szara-wzgorka-gornego'],
    'wspolna-droga-koncowa': ['jadra-ruchowe', 'korzen-brzuszny'],
    'drogi-siatkowo-rdzeniowe': ['droga-siatkowo-rdzeniowa-przysrodkowa', 'droga-siatkowo-rdzeniowa-boczna'],
  },
});
