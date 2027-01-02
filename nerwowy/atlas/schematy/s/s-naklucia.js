// Dwa nakłucia po płyn: lędźwiowe i podpotyliczne (t. IV, s. 449, 461, 463). Igła, kość i miękkie warstwy dorysowane schematycznie.
import { przekroj, pas, elipsa } from '../rdzen/klocki.js';
import kanal, { os } from '../plytki/kanal-ledzwiowy.js';
import robak from '../plytki/robak.js';

const P = (y, dx) => [Math.round((os(y) + dx) * 10) / 10, y];
const igla = pkt => [pas(pkt, pkt.map(() => 2.6)), elipsa(pkt[0][0], pkt[0][1], 4.6, 4.6)];


export default przekroj({
  id: 's-naklucia', tytul: 'Dwa nakłucia', la: null, temat: ['opony'],
  obok: [
    { p: kanal, napis: 'lędźwiowe', pola: [
      ['miejsce-naklucia-ledzwiowego', 'szkliste', igla([[104, 13], P(24, 40), P(29, 6)]), { w: [88, 16], cienkie: 1 }],
      ['jama-podpajeczynowkowa-rdzenia-kregowego', 0, pas([P(-52, -5.6), P(-28, -5.6)], [5, 5]), { w: P(-44, -5.8) }],
      ['jama-nadtwardowkowa', 0, pas([P(-118, 15), P(-92, 15), P(-70, 15)], [3.6, 3.6, 3.6]), { w: P(-92, 15.2) }],
      ['blaszka-wewnetrzna-opony-twardej', 'n3', pas([P(-20, -10), P(10, -10), P(40, -10)], [1.8, 1.8, 1.8]), { w: P(2, -10), cienkie: 1 }],
      ['ogon-konski', 0, pas([P(2, 4), P(26, 5), P(46, 4)], [12, 12, 9]), { w: P(12, 4) }],
      ['worek-opony-twardej', 0, pas([P(54, 9), P(68, 4), P(80, 1)], [5, 5, 4]), { w: P(66, 5) }],
    ] },
    { p: robak, napis: 'podpotyliczne', pola: [
      [0, 'skora', pas([[140, -30], [138, 30], [120, 90], [108, 140], [104, 180]], [11, 11, 11, 11, 10])],
      [0, 'miesien', [[120, 62], [132, 40], [112, 128], [96, 176], [66, 176], [62, 140], [72, 118], [98, 92]], { wl: 'wzdluz' }],
      [0, 'kosc', pas([[126, -24], [126, 12], [112, 48], [86, 78], [58, 92]], [14, 13, 12, 11, 9])],
      [0, 'kosc', pas([[-176, -76], [-172, -20], [-156, 30], [-130, 74], [-116, 104]], [18, 18, 17, 14, 9])],
      [0, 'kosc', [elipsa(-112, 128, 13, 10), elipsa(-106, 160, 15, 13), elipsa(32, 128, 12, 7, 20), elipsa(46, 162, 14, 8, 24)]],
      ['zbiornik-mozdzkowo-rdzeniowy', 'plyn', [[-48, 64], [-28, 62], [0, 70], [34, 68], [66, 62], [62, 82], [34, 96], [12, 112], [10, 140], [10, 182], [-24, 182], [-30, 140], [-34, 108], [-50, 92]], { w: [30, 82] }],
      ['rdzen-przedluzony', 'mi', pas([[-56, 56], [-54, 96], [-50, 130], [-46, 182]], [26, 24, 20, 19]), { w: [-52, 116] }],
      [0, 'opona', [pas([[72, 70], [46, 92], [20, 110], [17, 140], [17, 182]], [3.4, 3.4, 3.4, 3.4, 3.4]), pas([[-106, 92], [-90, 116], [-78, 140], [-72, 182]], [3.4, 3.4, 3.4, 3.4])]],
      ['miejsce-naklucia-podpotylicznego', 'szkliste', igla([[118, 148], [64, 110], [16, 88]]), { w: [88, 127], cienkie: 1 }],
      ['mozdzek', 0, [[-44, 6], [-49, -14], [-29, -37], [-4, -71], [52, -73], [85, -29], [87, 20], [56, 51], [13, 61], [-27, 40], [-30, 10]], { w: [40, 0] }],
    ] },
  ],
  bez: ['wierzch', 'spadzistosc', 'placik-srodkowy', 'czub', 'lisc-robaka', 'guz-robaka', 'piramida-robaka', 'czopek', 'grudka', 'jezyczek-mozdzku', 'szczelina-pierwsza', 'drzewo-zycia', 'cialo-rdzenne', 'zaslona-rdzeniowa-gorna', 'splot-naczyniowkowy-komory-czwartej', 'robak-mozdzku', 'most', 'komora-czwarta'],
});
