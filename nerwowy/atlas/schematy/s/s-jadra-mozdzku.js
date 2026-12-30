// Jądra móżdżku – cztery, od boku ku środkowi (t. IV, s. 204–205, 215–217, 229)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/mozdzek-jadra.js';

export default przekroj({
  id: 's-jadra-mozdzku', tytul: 'Jądra móżdżku', la: 'nuclei cerebelli', temat: ['jadra-mozdzku'],
  podklad,
  dodaj: [['blaszki-biale', 108, 38]],
});
