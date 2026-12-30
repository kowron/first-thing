// Prążki i promienie – włókna w korze (t. IV, s. 349–350)
import { narzad } from '../rdzen/klocki.js';
import zwykla from '../plytki/kora-wlokna.js';
import wzrokowa from '../plytki/kora-wlokna-wzrokowa.js';
import jedno from '../plytki/kora-wlokna-jedno.js';
import dwa from '../plytki/kora-wlokna-dwa.js';

export default narzad({
  id: 's-prazki-kory', tytul: 'Prążki i promienie', la: null, temat: ['warstwa-drobinowa'],
  obok: [{ p: jedno, napis: 'jeden prążek' }, { p: dwa, napis: 'dwa prążki' }, { p: zwykla, napis: 'wiele prążków' }, { p: wzrokowa, napis: 'kora wzrokowa' }],
});
