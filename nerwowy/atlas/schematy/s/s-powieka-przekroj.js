// Powieka w przekroju – cztery warstwy i brzeg (t. V, s. 558–561, 571–572)
import { narzad } from '../rdzen/klocki.js';
import podklad from '../plytki/powieka.js';

export default narzad({
  id: 's-powieka-przekroj', tytul: 'Powieka w przekroju', la: 'palpebrae', temat: ['powieki'],
  podklad,
  grupy: { 'powierzchnia-przednia-powiek': ['skora-powiek'], 'powierzchnia-tylna-powiek': ['spojowka-powiek'] },
});
