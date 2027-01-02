// Środek półowalny – cięcie nad ciałem modzelowatym (t. IV, s. 388)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/polkule-srodek-polowalny.js';

export default przekroj({
  id: 's-srodek-polowalny', tytul: 'Środek półowalny', la: 'centrum semiovale', temat: ['srodek-polowalny'],
  podklad,
  bez: { 'torebka-wewnetrzna': 'na tej wysokości jeszcze jej nie ma – włókna biegną tu jako wieniec promienisty' },
  dodaj: [['szczelina-podluzna-mozgu', 0, -30], ['promienistosc-ciala-modzelowatego', 24, -6]],
});
