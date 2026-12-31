// Te same ciałka w jednej podziałce: 1 jednostka = 20 mikrometrów. Wielkości ciałka dotykowego, Ruffiniego i blaszkowatego sprawdzone z opisem (t. V, s. 366–367); buławkowatego i kolby końcowej książka nie podaje – z wiedzy ogólnej.
import { elipsa, pas, podklad } from '../rdzen/klocki.js';
import { r1 } from '../rdzen/komorki.js';
const C = Math.cos(24 / 57.3), S = Math.sin(24 / 57.3), ow = (x, y, a, b) => Array.from({ length: 49 }, (_, i) => { const u = a * Math.cos(i / 48 * 6.283), v = b * Math.sin(i / 48 * 6.283); return [r1(x + u * C - v * S), r1(y + u * S + v * C)]; });
export default podklad({
  id: 'cialka-skala', nazwa: 'Ciałka czuciowe', poziom: 'w jednej podziałce', la: null, str: 't. V, s. 366–367', bezOdbicia: 1, pole: [-62, -80, 62, 84], malarz: { okno: 5, naczynka: 0 },
  znaki: [[-34, 74, '1 mm']],
  pola: [
    [0, 'wlasciwa', [[-90, -110], [90, -110], [90, 110], [-90, 110]], { gladkosc: 0, kol: '#EFD6CB', sila: .4 }], ['cialka-blaszkowate', 'szkliste', elipsa(18, 0, 34, 62, 24), { kol: '#EADDDB', brzeg: ['#8F5F70', 1, .5], w: [30, -30], wys: 1.6 }], [0, 'm-splotowate', elipsa(16, 5, 2.6, 30, 24), { kol: '#E2CDCC', brzeg: null }], ['cialka-ruffiniego', 'laczna', elipsa(-36, -52, 17, 4, -8), { kol: '#E8C9B4', brzeg: ['#8F5F70', .7, .6], w: [-36, -52] }], ['cialka-bulawkowate', 'szkliste', elipsa(-38, -24, 3.2, 5), { kol: '#EADDDB', brzeg: ['#8F5F70', .8, .7], w: [-38, -24], cienkie: 1 }], ['cialka-dotykowe', 'm-cialo', elipsa(-38, 4, 1.4, 2), { kol: '#B77F9B', w: [-38, 4], cienkie: 1 }], ['kolby-koncowe', 'm-cialo', elipsa(-38, 26, 1.3, 1.4), { kol: '#C58E5E', w: [-38, 26], cienkie: 1 }],
  ],
  wierzch: [['pasma', Array.from({ length: 13 }, (_, i) => ow(18, 0, 34 - i * 2.4, 62 - i * 2.4)), { grub: .7, kol: '#FFF9F4', cien: '#9C7276' }], ['pasma', [[[-59, 62], [-9, 62]], [[-59, 59.5], [-59, 64.5]], [[-9, 59.5], [-9, 64.5]]], { grub: 1, kol: '#4A2E48', cien: '#4A2E48' }]],
});
