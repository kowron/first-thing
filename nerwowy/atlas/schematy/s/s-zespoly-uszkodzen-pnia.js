// Uszkodzenia pnia – nerw po tej samej stronie, kończyny po przeciwnej (t. IV, s. 187–188, 258)
import { przekroj } from '../rdzen/klocki.js';
import pien3Oliwki from '../plytki/pien-3-oliwki.js';
import pien4MostDolny from '../plytki/pien-4-most-dolny.js';
import pien8WzgorkiGorne from '../plytki/pien-8-wzgorki-gorne.js';

export default przekroj({
  id: 's-zespoly-uszkodzen-pnia', tytul: 'Uszkodzenia pnia', la: null, temat: ['jadra-czuciowe-nerwu-trojdzielnego'],
  siatka: 2,
  obok: [{ p: pien3Oliwki, napis: 'opuszka' }, { p: pien4MostDolny, napis: 'most' }, { p: pien8WzgorkiGorne, napis: 'śródmózgowie' }],
});
