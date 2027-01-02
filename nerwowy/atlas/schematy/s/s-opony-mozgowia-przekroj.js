// Od skóry do kory – opony na szczycie głowy (t. IV, s. 445, 453, 460–466, 470–472)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/opony-glowa.js';

export default przekroj({
  id: 's-opony-mozgowia-przekroj', tytul: 'Opony od skóry do kory', la: 'meninges', temat: ['opony'],
  podklad,
  grupy: { 'pajeczynowka-i-opona-miekka-lacznie': ['pajeczynowka-mozgowia', 'opona-miekka-mozgowia'] },
});
