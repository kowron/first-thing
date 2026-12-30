// Od skorupy do wyspy – przedmurze między dwiema torebkami (t. IV, s. 381, 385–386, 389, 398)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/miedzymozgowie-suteczkowate.js';

export default przekroj({
  id: 's-przedmurze-i-torebki', tytul: 'Skorupa, przedmurze, wyspa', la: null, temat: ['istota-biala-polkul'],
  podklad,
  dodaj: [['wlokna-korowo-przedmurzowe', 128, -34], ['peczek-haczykowaty-mozgu', 108, 34]],
});
