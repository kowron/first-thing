// Od rdzenia kręgowego do rdzenia przedłużonego – jak istota szara rozpada się na jądra (t. IV, s. 146–152)
import { przekroj } from '../rdzen/klocki.js';
import rdzenSzyjny from '../plytki/rdzen-szyjny.js';
import pien1Piramidy from '../plytki/pien-1-piramidy.js';
import pien2Wstegi from '../plytki/pien-2-wstegi.js';
import pien3Oliwki from '../plytki/pien-3-oliwki.js';

export default przekroj({
  id: 's-z-rdzenia-do-rdzenia-przedluzonego', tytul: 'Od rdzenia do opuszki', la: null, temat: ['rdzen-kregowy'],
  siatka: 2,
  obok: [{ p: rdzenSzyjny, napis: 'zgrubienie szyjne' }, { p: pien1Piramidy, napis: 'skrzyżowanie piramid' }, { p: pien2Wstegi, napis: 'skrzyżowanie wstęg' }, { p: pien3Oliwki, napis: 'przez jądra oliwki' }],
});
