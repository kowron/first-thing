// Wnętrze rdzenia – gałęzie środkowe i obwodowe (t. IV, s. 418–419)
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import podklad from '../plytki/rdzen-szyjny.js';

export default przekroj({
  id: 's-tetnice-rdzenia-przekroj', tytul: 'Tętnice wewnątrz rdzenia', la: null, temat: ['istota-szara'],
  podklad,
  pola: [
    ['wieniec-naczyniowy', 'tet', pas([[0, 70], [30, 76], [62, 66], [92, 44], [108, 14], [110, -18], [96, -44], [66, -66], [34, -76], [4, -72]], 1.8), { w: [104, -30] }],
    ['tetnica-rdzeniowa-przednia', 'tet', elipsa(0, 66, 4.6, 4.6), { w: [0, 66] }], ['tetnica-rdzeniowa-tylna', 'tet', elipsa(72, -64, 3.6, 3.6), { w: [72, -64] }],
    ['galezie-srodkowe-tetnicy-rdzeniowej-przedniej', 'tet', [pas([[0, 62], [1, 34], [3, 16], [16, 8], [32, 14]], [2.4, 2, 1.5, 1.1, .7]), pas([[3, 16], [22, 2], [30, -14]], [1.3, 1, .6])], { w: [2, 34] }],
    ['galezie-obwodowe', 'tet', [pas([[60, 68], [50, 52]], 1.4), pas([[92, 44], [76, 36]], 1.4), pas([[109, -4], [88, -6]], 1.4), pas([[96, -44], [78, -38]], 1.3), pas([[34, -76], [28, -56]], 1.3), pas([[70, -62], [52, -46]], 1.2)], { w: [100, -6] }],
  ],
});
