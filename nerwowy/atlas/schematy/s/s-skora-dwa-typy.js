// Dwa typy skóry – tułów i dłoń (t. V, s. 307–310, 319–321, 327–329)
import { narzad } from '../rdzen/klocki.js';
import tulow from '../plytki/skora-tulow.js';
import dlon from '../plytki/skora-dlon.js';

export default narzad({ id: 's-skora-dwa-typy', tytul: 'Dwa typy skóry', la: 'cutis', temat: ['skora'], siatka: 2, obok: [{ p: tulow, skala: 1, napis: 'tułów – skóra przesuwalna' }, { p: dlon, skala: 1, napis: 'dłoń – skóra przytwierdzona' }] });
