// Rogówka – pięć warstw i jej brzeg (t. V, s. 509–512, 562, 564)
import { narzad } from '../rdzen/klocki.js';
import wycinek from '../plytki/rogowka-wycinek.js';
import rabek from '../plytki/rogowka-rabek.js';

export default narzad({
  id: 's-rogowka', tytul: 'Rogówka', la: 'cornea', temat: ['rogowka'],
  siatka: 2,
  obok: [{ p: wycinek, napis: 'środek rogówki, cała grubość' }, { p: rabek, skala: 1.15, napis: 'brzeg rogówki: rąbek' }],
});
