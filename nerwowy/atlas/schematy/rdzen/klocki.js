// KLOCKI – jedyny plik, z którego importują schematy, płytki i wspólne rysunki:  import { schemat, symetria, elipsa } from '../rdzen/klocki.js';
export { el, krzywa, sciezka } from './nici.js';
export { symetria, elipsa, zamk, pas, pierscien, gniazda, podklad, przesun, zWolumenu, linijka, drzewkoZycia } from './plytki.js';

export { schemat } from './opis.js';
export { drzewko, naczynia, waskieDrzewko } from './rodziny/drzewko.js';
export { splot, waskiSplot } from './rodziny/splot.js';
export { droga } from './rodziny/droga.js';
export { polaczenia, obieg } from './rodziny/polaczenia.js';
export { przekroj, narzad } from './rodziny/przekroj.js';
