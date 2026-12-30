// Gruczoły skóry z własnymi nazwami – gdzie leżą (t. V, s. 334–335, 337, 340, 560). Punkty orientacyjne na postaci widzianej z przodu;
// okolica odbytu leży z tyłu – punkt wskazuje krocze.
import { narzad, pas, elipsa } from '../rdzen/klocki.js';
import cialo from '../plytki/cialo-przod.js';

const M = [['gruczoly-rzeskowe', -7, -150], ['gruczoly-tarczkowe', 7, -150], ['gruczoly-woskowinowe', -17, -145], ['gruczoly-przedsionkowe-nosa', 1, -141], ['wolne-gruczoly-lojowe', 0, -133],
  ['gruczoly-pachowe', -35, -86], ['gruczoly-otoczki', -18, -83], ['wielkie-gruczoly-klebkowate', 35, -86], ['gruczoly-napletkowe', 0, 13], ['gruczoly-okoloodbytowe', 0, 24]];

export default narzad({
  id: 's-gruczoly-skory-miejsca', tytul: 'Gruczoły skóry', la: 'glandulae cutis', temat: ['gruczoly-skory'],
  podklad: cialo,
  pola: M.map(([c, x, y]) => [c, 'pw', elipsa(x, y, 2.6, 2.6), { w: [x, y], brzeg: ['#8a5a2a', .8, .9] }]),
});
