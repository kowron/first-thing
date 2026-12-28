// KLOCKI – jedyny plik, z którego importują schematy, płytki i wspólne rysunki:  import { schemat, symetria, elipsa } from '../rdzen/klocki.js';
export { el, krzywa, sciezka } from './nici.js';
export { symetria, elipsa, zamk } from './plytki.js';

const RODZINY = ['splot', 'drzewko', 'droga', 'przekroj', 'tablica', 'mapa-skory', 'polaczenia', 'naczynia', 'porownanie', 'obieg', 'narzad'];
/** opis schematu; sprawdza to, bez czego nie da się go pokazać */
export function schemat(s) {
  for (const p of ['id', 'rodzina', 'tytul']) if (!s[p]) throw new Error(`Schemat ${s.id || ''}: brakuje pola „${p}”.`);
  if (!RODZINY.includes(s.rodzina)) throw new Error(`Schemat ${s.id}: nieznana rodzina „${s.rodzina}”. Są: ${RODZINY.join(', ')}.`);
  if (!s.rysuj && !s.pietra && !s.przekroj) throw new Error(`Schemat ${s.id}: brakuje „rysuj”, „pietra” albo „przekroj”.`);
  return s;
}
