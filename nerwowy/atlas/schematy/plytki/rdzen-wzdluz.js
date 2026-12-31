// Kanał środkowy: rdzeń przecięty wzdłuż (płaszczyzna czołowa) oraz okolica kanału z bliska. Opis kanału, wyściółki i komory końcowej
// porównany z podręcznikiem (t. IV, s. 58, 68, 75); kształty i szerokości przesadzone dla czytelności, ryciny nie przerysowywano.
import { podklad, pas, elipsa } from '../rdzen/klocki.js';

const r = v => Math.round(v * 10) / 10;
const S = [[-118, 17], [-100, 20], [-72, 27], [-44, 21], [-8, 19], [30, 20], [56, 25], [76, 20], [94, 11], [108, 4]];
const brzeg = k => [...S.map(([y, w]) => [r(-w * k), y]), ...[...S].reverse().map(([y, w]) => [r(w * k), y])];

export default podklad({
  id: 'rdzen-wzdluz', nazwa: 'Rdzeń wzdłuż', poziom: 'płaszczyzna czołowa', la: 'medulla spinalis', str: 't. IV, s. 58', bezOdbicia: 1,
  pole: [-46, -156, 46, 160], malarz: { okno: 4, naczynka: 0 },
  pola: [
    [0, 'mi', [[-20, -156], [20, -156], [19, -132], [17, -118], [-17, -118], [-19, -132]], {}],
    [0, 'wlokno', brzeg(1), { kol: '#EADCC0' }],
    [0, 'sz', [-1, 1].map(z => pas([[z * 6.5, -114], [z * 11, -74], [z * 8, -40], [z * 7, 0], [z * 8, 34], [z * 10, 58], [z * 5, 88], [z * 2.4, 98]], [6, 11, 6, 5.4, 6, 10, 5, 2])), {}],
    [0, 'jama', [[-9, -150], [0, -156], [9, -150], [3, -126], [0, -118], [-3, -126]], {}],
    [0, 'jama', pas([[0, -122], [0, -40], [0, 50], [0, 72]], [2.2, 2.2, 2.2, 2.4]), {}],
    [0, 'jama', elipsa(0, 82, 4.4, 12), {}],
    [0, 'jama', pas([[0, 92], [0, 112]], [1.8, 1]), {}],
    [0, 'sciegno', pas([[0, 106], [-1, 128], [1, 146], [0, 160]], [5, 3.4, 3, 2.6]), {}],
    ...Array.from({ length: 12 }, (_, i) => { const y = -104 + i * 17.5, w = S.reduce((a, [sy, sw]) => (Math.abs(sy - y) < Math.abs(a[0] - y) ? [sy, sw] : a), S[0])[1]; return [0, 'nerw', [-1, 1].map(z => pas([[r(z * (w - 2)), r(y)], [r(z * (w + 9)), r(y + 5 + i * .6)], [r(z * (w + 13)), r(y + 16 + i * 1.6)]], [2.2, 1.8, 1.2])), { cienkie: 1 }]; }),
  ],
});

const pierscien = (n, a, b, rx, ry) => Array.from({ length: n }, (_, i) => { const u = i / n * Math.PI * 2; return elipsa(r(a * Math.cos(u)), r(b * Math.sin(u)), rx, ry, r(u * 180 / Math.PI)); });
export const zBliska = podklad({
  id: 'kanal-z-bliska', nazwa: 'Ściana kanału', poziom: 'w przekroju poprzecznym, z bliska', la: 'canalis centralis', str: 't. IV, s. 75', bezOdbicia: 1,
  pole: [-78, -78, 78, 78], malarz: { okno: 3, naczynka: 0 },
  pola: [
    [0, 'wlokno', elipsa(0, 0, 76, 76), { kol: '#EADCC0' }],
    [0, 'sz', [[-74, -34], [-40, -40], [0, -34], [40, -40], [74, -34], [74, 30], [40, 38], [0, 32], [-40, 38], [-74, 30]], {}],
    [0, 'wlokno', pas([[0, -76], [0, -36]], [3, 2.4]), { cienkie: 1 }],
    [0, 'jama', pas([[0, 76], [0, 46]], [7, 4]), {}],
    [0, 'opona', elipsa(0, 0, 33, 30), { kol: '#D8CFC4', miekko: 2.5, brzeg: null }],
    [0, 'm-walcowaty', pierscien(22, 15.5, 13.5, 6.6, 2.6), { kol: '#D9B7A8', jadro: '#8E5F58', brzeg: ['#8A5F55', .7, .7] }],
    [0, 'plyn', elipsa(0, 0, 10.4, 8.6), { brzeg: ['#7A5245', 1, .8] }],
  ],
});
