// Zatoka i kłębek szyjny – ciśnienie i skład krwi (t. V, s. 224, 374–375)
import { narzad } from '../rdzen/klocki.js';
import podklad from '../plytki/zatoka-szyjna.js';

export default narzad({
  id: 's-zatoka-i-klebek-szyjny', tytul: 'Zatoka i kłębek szyjny', la: 'sinus et glomus caroticum', temat: ['nerw-jezykowo-gardlowy'], podklad,
  bez: { 'cialo-przyzwojowe-nadsercowe': 'leży w jamie brzusznej, a nie przy tętnicy szyjnej' },
});
