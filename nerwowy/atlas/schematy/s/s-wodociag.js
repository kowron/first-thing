// Wodociąg mózgu – co łączy i co leży dokoła (t. IV, s. 225, 235–238, 243, 254–255, 268)
import { przekroj, elipsa } from '../rdzen/klocki.js';
import posrodek from '../plytki/mozgowie-posrodkowe.js';
import dolne from '../plytki/pien-7-wzgorki-dolne.js';
import gorne from '../plytki/pien-8-wzgorki-gorne.js';

export default przekroj({
  id: 's-wodociag', tytul: 'Wodociąg mózgu', la: 'aqueductus cerebri', temat: ['wodociag-mozgu'],
  siatka: 2,
  obok: [
    { p: posrodek, napis: 'przekrój pośrodkowy', pola: [
      ['komora-trzecia', 0, elipsa(12, -3, 6, 7), { w: [13, -4] }],
      ['blaszka-pokrywy', 0, elipsa(46, 3, 7, 4, 20), { w: [47, 3] }],
      ['spoidlo-tylne', 0, elipsa(33, -4, 2.6, 2.6), { w: [33, -4] }],
      ['kat-gorny-dolu-rownoleglobocznego', 0, elipsa(52, 18, 4, 4), { w: [52, 18] }],
    ] },
    { p: gorne, napis: 'wzgórki górne' },
    { p: dolne, napis: 'wzgórki dolne' },
  ],
});
