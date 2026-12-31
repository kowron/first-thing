// Cztery wstęgi – czucie w drodze do wzgórza (t. IV, s. 151–152, 158, 162–163, 186, 248, 251, 410)
import { przekroj, elipsa } from '../rdzen/klocki.js';
import wzgorze from '../plytki/miedzymozgowie-tyl.js';
import dolne from '../plytki/pien-7-wzgorki-dolne.js';
import srodkowy from '../plytki/pien-5-most-srodkowy.js';
import dolny from '../plytki/pien-4-most-dolny.js';
import wstegi from '../plytki/pien-2-wstegi.js';

export default przekroj({
  id: 's-wstegi', tytul: 'Cztery wstęgi', la: null, temat: ['wstegi'],
  siatka: 3, numery: 1,
  obok: [
    { p: wzgorze, napis: 'wzgórze', pola: [['cialo-kolankowate-przysrodkowe', 0, elipsa(52, 9, 8, 7), { w: [52, 9] }]] },
    { p: dolne, napis: 'śródmózgowie', pola: [['trojkat-wstegi', 0, elipsa(90, -28, 6, 10), { w: [90, -28] }]] },
    { p: srodkowy, napis: 'most, część środkowa' },
    { p: dolny, napis: 'most, część dolna' },
    { p: wstegi, napis: 'skrzyżowanie wstęg' },
  ],
});
