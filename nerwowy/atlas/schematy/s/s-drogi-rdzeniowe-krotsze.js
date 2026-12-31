// Cztery krótsze drogi w górę i to, gdzie się kończą (t. IV, s. 95–96, 104, 113)
import { przekroj, elipsa } from '../rdzen/klocki.js';
import gorne from '../plytki/pien-8-wzgorki-gorne.js';
import oliwki from '../plytki/pien-3-oliwki.js';
import szyjny from '../plytki/rdzen-szyjny.js';

export default przekroj({
  id: 's-drogi-rdzeniowe-krotsze', tytul: 'Krótsze drogi w górę', la: null, temat: ['droga-rdzeniowo-pokrywowa'],
  siatka: 3, numery: 1,
  obok: [
    { p: gorne, napis: 'śródmózgowie' },
    { p: oliwki, napis: 'rdzeń przedłużony' },
    { p: szyjny, napis: 'rdzeń, część szyjna', pola: [['jadro-szyjne-boczne', 0, elipsa(80, -36, 6, 5), { w: [80, -36] }]] },
  ],
  grupy: { 'blaszka-pokrywy': ['pokrywa-srodmozgowia'] },
});
