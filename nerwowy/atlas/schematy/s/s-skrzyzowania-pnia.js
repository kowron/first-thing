// Co i na jakiej wysokości krzyżuje się w pniu mózgu (t. IV, s. 138, 152, 163, 247–248, 253–255)
import { przekroj, elipsa } from '../rdzen/klocki.js';
import gorne from '../plytki/pien-8-wzgorki-gorne.js';
import dolne from '../plytki/pien-7-wzgorki-dolne.js';
import ciesn from '../plytki/pien-6-most-gorny.js';
import most from '../plytki/pien-4-most-dolny.js';
import wstegi from '../plytki/pien-2-wstegi.js';
import piramidy from '../plytki/pien-1-piramidy.js';

export default przekroj({
  id: 's-skrzyzowania-pnia', tytul: 'Skrzyżowania w pniu', la: null, temat: ['skrzyzowanie-piramid'],
  siatka: 3, numery: 1,
  obok: [
    { p: gorne, napis: '1 · wzgórki górne' },
    { p: dolne, napis: '2 · wzgórki dolne' },
    { p: ciesn, napis: '3 · most, górny brzeg', pola: [['skrzyzowanie-nerwow-bloczkowych', 0, elipsa(0, -74, 14, 5), { w: [0, -74] }]] },
    { p: most, napis: '4 · most, część dolna' },
    { p: wstegi, napis: '5 · rdzeń przedłużony' },
    { p: piramidy, napis: '6 · granica z rdzeniem' },
  ],
});
