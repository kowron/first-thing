// Róg przedni w pięciu segmentach – gdzie leżą komórki dla ręki i nogi (t. IV, s. 76–78)
import { przekroj } from '../rdzen/klocki.js';
import rdzenSzyjny from '../plytki/rdzen-szyjny.js';
import rdzenPiersiowy from '../plytki/rdzen-piersiowy.js';
import rdzenLedzwiowy from '../plytki/rdzen-ledzwiowy.js';

export default przekroj({
  id: 's-jadra-rogu-przedniego', tytul: 'Róg przedni w segmentach', la: 'cornu anterius', temat: ['rog-przedni-rdzenia-kregowego'],
  siatka: 2,
  obok: [{ p: rdzenSzyjny, napis: 'zgrubienie szyjne' }, { p: rdzenPiersiowy, napis: 'segment Th6' }, { p: rdzenLedzwiowy, napis: 'zgrubienie lędźwiowe' }],
});
