// Czopki i pręciki: budowa i rozmieszczenie (t. V, s. 526–534)
import { narzad, pas } from '../rdzen/klocki.js';
import komorki from '../plytki/czopek-i-precik.js';
import galka from '../plytki/galka-oczna.js';

export default narzad({
  id: 's-czopki-i-preciki', tytul: 'Czopki i pręciki', la: 'cellulae opticae coniformes et bacilliformes', temat: ['fotoreceptory'],
  siatka: 2,
  obok: [
    { p: komorki, napis: 'pręciki (po lewej) i czopek' },
    { p: galka, skala: .8, napis: 'gdzie: czopki w dołku, pręciki dalej', pola: [] },
  ],
});
