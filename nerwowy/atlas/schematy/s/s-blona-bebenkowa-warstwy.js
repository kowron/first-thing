// Trzy warstwy błony bębenkowej i dwa kierunki włókien (t. V, s. 400–401, 404)
import { narzad } from '../rdzen/klocki.js';
import warstwy from '../plytki/blona-warstwy.js';
import brzeg from '../plytki/blona-brzeg.js';

export default narzad({
  id: 's-blona-bebenkowa-warstwy', tytul: 'Warstwy błony bębenkowej', la: 'membrana tympani', temat: ['blona-bebenkowa'],
  siatka: 2,
  obok: [{ p: warstwy, napis: 'warstwy rozsunięte:|1 od przewodu, 4 od jamy' }, { p: brzeg, napis: 'brzeg w przekroju' }],
  grupy: { 'blaszka-wlasciwa-blony-bebenkowej': ['blaszka-wlasciwa-blony-bebenkowej', 'warstwa-wlokien-promienistych-blony-bebenkowej', 'warstwa-wlokien-okreznych-blony-bebenkowej'] },
});
