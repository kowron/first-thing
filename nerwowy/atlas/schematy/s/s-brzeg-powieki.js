// Brzeg powieki z bliska (t. V, s. 558–560, 566)
import { narzad, elipsa } from '../rdzen/klocki.js';
import podklad from '../plytki/powieka-brzeg.js';

export default narzad({
  id: 's-brzeg-powieki', tytul: 'Brzeg powieki', la: null, temat: ['brzeg-wolny-powieki'],
  podklad,
  pola: [['gruczoly-lojowe-rzes', 'gruczol', elipsa(1, -6, 3.2, 4.4), { w: [1, -6] }]],
});
