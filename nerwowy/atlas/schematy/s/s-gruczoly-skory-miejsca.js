// Gruczoły skóry z własnymi nazwami – gdzie leżą (t. V, s. 334–335, 337, 340, 560). Punkty orientacyjne na postaci widzianej z przodu;
// okolica odbytu leży z tyłu – punkt wskazuje krocze.
import { narzad, pas, elipsa } from '../rdzen/klocki.js';
import cialo from '../plytki/cialo-przod.js';
import powieka from '../plytki/powieka.js';
import sutek from '../plytki/sutek.js';

const M = [['gruczoly-woskowinowe', -17, -145], ['gruczoly-przedsionkowe-nosa', 1, -141], ['wolne-gruczoly-lojowe', 0, -133], ['gruczoly-pachowe', -35, -86], ['wielkie-gruczoly-klebkowate', 35, -86], ['gruczoly-napletkowe', 0, 13], ['gruczoly-okoloodbytowe', 0, 24]];

export default narzad({
  id: 's-gruczoly-skory-miejsca', tytul: 'Gruczoły skóry', la: 'glandulae cutis', temat: ['gruczoly-skory'],
  obok: [
    { p: cialo, napis: 'miejsca', pola: M.map(([c, x, y]) => [c, 'pw', elipsa(x, y, 2.6, 2.6), { w: [x, y], brzeg: ['#8a5a2a', .8, .9] }]) },
    { p: powieka, napis: 'powieka', pola: [] },
    { p: sutek, napis: 'otoczka sutka', pola: [] },
  ],
});
