// Drogi własne rdzenia – pas tuż przy istocie szarej (t. IV, s. 72, 87, 89–90, 100–101, 113–114, 121)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/rdzen-piersiowy.js';

export default przekroj({
  id: 's-drogi-wlasne', tytul: 'Drogi własne rdzenia', la: null, temat: ['istota-biala'],
  podklad,
  dodaj: [['peczki-wlasne', 31, 1]],
  grupy: { 'peczki-wlasne': ['peczek-wlasny-sznura-bocznego', 'peczek-wlasny-sznura-przedniego', 'peczek-wlasny-sznura-tylnego'], 'drogi-wlasne-rdzenia-kregowego': ['peczek-wlasny-sznura-bocznego', 'peczek-wlasny-sznura-przedniego', 'peczek-wlasny-sznura-tylnego'] },
});
