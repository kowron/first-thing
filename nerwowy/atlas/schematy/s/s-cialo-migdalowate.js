// Ciało migdałowate – dwie grupy jąder (t. IV, s. 386–387)
import { przekroj } from '../rdzen/klocki.js';
import przekrojPol from '../plytki/cialo-migdalowate-przekroj.js';
import jadra from '../plytki/migdal-jadra.js';

export default przekroj({
  id: 's-cialo-migdalowate', tytul: 'Ciało migdałowate', la: 'corpus amygdaloideum', temat: ['cialo-migdalowate'],
  siatka: 2,
  obok: [
    { p: przekrojPol, napis: 'gdzie leży: przekrój czołowy' },
    { p: jadra, napis: 'jądra, przyśrodek po prawej', pola: [
      ['czesc-korowo-przysrodkowa-ciala-migdalowatego', 'n1', [[-18, -60], [20, -63], [58, -46], [77, -18], [76, 14], [61, 44], [44, 40], [42, 8], [22, -18], [-16, -20], [-24, -42]], { w: [20, -58] }],
      ['czesc-podstawno-boczna-ciala-migdalowatego', 'n3', [[-70, -46], [-28, -54], [-18, -20], [18, -12], [42, 8], [54, 30], [40, 50], [18, 60], [-20, 63], [-56, 46], [-80, 18], [-81, -18]], { w: [-62, 30] }],
    ] },
  ],
});
