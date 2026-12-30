// Przekrój rdzenia – rogi w środku, sznury dookoła (t. IV, s. 68–72)
import { przekroj } from '../rdzen/klocki.js';
import szyjny from '../plytki/rdzen-szyjny.js';

export default przekroj({
  id: 's-przekroj-rdzenia', tytul: 'Przekrój rdzenia', la: 'medulla spinalis', temat: ['rdzen-kregowy'], podklad: szyjny,
});
