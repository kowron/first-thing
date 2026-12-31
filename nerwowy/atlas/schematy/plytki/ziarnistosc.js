// Ziarnistość pajęczynówki w zatoce strzałkowej górnej, przekrój czołowy w dużym powiększeniu. Własny rysunek; cztery warstwy, rozstęp boczny
// i dołeczek w kości porównane z opisem w podręczniku (t. IV, s. 465–466); ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

let z = 61; const los = () => (z = (z * 16807) % 2147483647) / 2147483647;
/** grudka na szypułce: warstwy od zewnątrz (opona, szczelina, pajęczynówka, tkanka podpajęczynówkowa) */
const grudka = (x, y, r) => {
  // szypułka rozszerza się ku dołowi: opona kończy się na dnie zatoki, pajęczynówka przechodzi w pajęczynówkę, a rdzeń w jamę podpajęczynówkową
  const K = (k, dol) => [elipsa(x, y, r * k, r * k * .9), pas([[x, y + r * .5], [x - 1, (y + r + dol) / 2], [x, dol]], [r * .66 * k, r * .48 * k, r * .9 * k])];
  return [[0, 'opona', K(1.16, 22), { brzeg: ['#8E6355', .6, .6], miekko: .4 }], [0, 'swiatlo', K(1.0, 25), { brzeg: null, miekko: .3 }], [0, 'pajecza', K(.89, 29), { kol: '#D7C3CF', brzeg: null, miekko: .4 }], [0, 'plyn', K(.6, 38), { kol: '#CBDDE4', brzeg: null, miekko: 1 }]];
};
const beleczki = (n, x0, x1, y0, y1) => Array.from({ length: n }, () => { const x = x0 + los() * (x1 - x0), y = y0 + los() * (y1 - y0), a = los() * Math.PI; return ['pasma', [[x, y], [x + 7 * Math.cos(a), y + 6 * Math.sin(a)]], { szer: 1.4, ile: 1, sila: .8, kol: '#9C8AA0' }]; });
const kora = [[-104, 58], [-78, 52], [-52, 60], [-24, 52], [6, 58], [34, 50], [58, 62], [84, 52], [104, 57], [104, 82], [-104, 82]];

export default podklad({
  id: 'ziarnistosc', nazwa: 'Ziarnistość pajęczynówki', poziom: 'przekrój w dużym powiększeniu', la: 'granulationes arachnoideae', str: '465–466', bezOdbicia: 1, pole: [-104, -76, 104, 76], malarz: { okno: 4, naczynka: 0 },
  pola: [
    [0, 'gabczasta', [[-104, -78], [104, -78], [104, -44], [78, -40], [72, -54], [62, -58], [52, -54], [46, -40], [-104, -40]], { gladkosc: .4, miekko: .8 }],
    ['opona-twarda-mozgowia', 'opona', [[-104, -41], [46, -41], [52, -54], [62, -57], [72, -54], [78, -41], [104, -41], [104, 30], [-104, 30]], { gladkosc: .5, w: [-82, -6] }],
    ['zatoka-strzalkowa-gorna', 'krewz', [[-58, -31], [-8, -36], [40, -30], [26, -2], [6, 18], [-12, 22], [-34, 14], [-50, -8]], { w: [-40, -20], brzeg: ['#4A3A5A', 1, .7] }],
    ['rozstepy-boczne-zatoki-strzalkowej-gornej', 'krewz', [[46, -32], [53, -49], [62, -52], [74, -47], [86, -28], [78, -6], [52, -6], [40, -16]], { w: [80, -18], brzeg: ['#4A3A5A', 1, .7] }],
    ['doleczki-ziarenkowe', 0, elipsa(62, -54, 13, 7), { w: [62, -60] }],
    ['jama-podpajeczynowkowa', 'plyn', [[-104, 34], [104, 34], [104, 64], [-104, 64]], { kol: '#CBDDE4', w: [-64, 45], brzeg: null }],
    ['pajeczynowka-mozgowia', 'pajecza', pas([[-104, 33], [-30, 34], [40, 32], [104, 34]], 6), { kol: '#D7C3CF', w: [-80, 33] }],
    [0, 'kora', kora, { gladkosc: .6 }], [0, 'miekka', pas(kora.slice(0, 9), 2.4)],
    // duża grudka w zatoce, mniejsza w rozstępie bocznym i drobne kosmki
    ...grudka(-13, -5, 19), ...grudka(62, -30, 12.5),
    ['kosmki-pajeczynowki', 'pajecza', [pas([[14, 32], [15, 18], [14, 9]], [5, 3.6, 4.6]), pas([[22, 32], [24, 16], [27, 9]], [4, 3, 3.8]), pas([[10, 32], [7, 20], [5, 15]], [3.6, 2.6, 3.2])], { kol: '#D7C3CF', w: [15, 11] }],
    ['ziarnistosci-pajeczynowki', 0, elipsa(-13, -5, 14, 13), { w: [-13, -8] }], ['warstwy-ziarnistosci-pajeczynowki', 0, pas([[-32, -2], [-31, -12], [-24, -20]], 6), { w: [-31, -12] }],
    ['jama-podtwardowkowa', 0, pas([[34, 29], [54, 28]], 4), { w: [44, 29] }],
  ],
  wierzch: [...beleczki(60, -100, 100, 38, 50), ...beleczki(14, -22, -6, -13, 3), ...beleczki(6, 58, 66, -34, -26), ['pasma', [[-104, -35], [-70, -34], [-60, -33]], { szer: 7, ile: 6, sila: .5, kol: '#F2E8DC' }]],
  drogi: {},
});
