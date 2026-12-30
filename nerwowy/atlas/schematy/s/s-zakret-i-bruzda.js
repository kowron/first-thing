// Zakręt i bruzda w przekroju – kora ukryta w głębi (t. IV, s. 342, 396)
import { przekroj, pas } from '../rdzen/klocki.js';
import skrawek from '../plytki/zakret-bruzda.js';

export default przekroj({
  id: 's-zakret-i-bruzda', tytul: 'Zakręt i bruzda', la: null, temat: ['istota-biala-polkul'],
  podklad: skrawek,
  pola: [
    ['wlokna-lukowate-krotkie', 'n3', pas([[-100, -8], [-92, 42], [-73, 55], [-54, 42], [-46, -8]], [3, 5, 5, 5, 3]), { w: [-73, 55] }],
    ['wlokna-lukowate-dlugie', 'n1', pas([[-124, -34], [-112, 34], [-78, 70], [-20, 80], [40, 79], [92, 60], [116, 20], [122, -34]], [2.4, 6, 8, 8, 8, 7, 5, 2.4]), { w: [-30, 79] }],
  ],
  dodaj: [['wlokna-kojarzeniowe', 40, 78], ['wlokna-kojarzeniowe-krotkie', 5, 66]],
});
