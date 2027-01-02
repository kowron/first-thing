// Przekrój czołowy przez guz popielaty – jądra podwzgórza dookoła komory (t. IV, s. 287–290)
import { przekroj, elipsa } from '../rdzen/klocki.js';
import caly from '../plytki/miedzymozgowie-guz.js';
import jadra from '../plytki/podwzgorze-jadra.js';

export default przekroj({
  id: 's-przekroj-czolowy-guz', tytul: 'Jądra przy guzie popielatym', la: 'hypothalamus', temat: ['podwzgorze'],
  siatka: 2,
  obok: [
    { p: caly, napis: 'gdzie leży', pola: [['guz-popielaty', 0, elipsa(0, 33, 8, 5), { w: [0, 34] }]] },
    { p: jadra, napis: 'w powiększeniu, przyśrodek po lewej', pola: [
      ['guz-popielaty', 0, elipsa(20, 72, 14, 6), { w: [20, 73] }],
    ] },
  ],
});
