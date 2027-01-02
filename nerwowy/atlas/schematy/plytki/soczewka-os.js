// Soczewka przecięta wzdłuż osi (przód po lewej): torebka, nabłonek tylko z przodu i przy równiku, pas jądrzasty, kora i jądro o układzie
// warstw włókien, szwy w jądrze. Cechy porównane z opisem w podręczniku (t. V, s. 546–550); powierzchnia tylna bardziej wypukła, ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

const r = v => Math.round(v * 10) / 10;
// zarys: przód (x<0) o mniejszej wypukłości, tył (x>0) o większej; równik przy y = ±50
const kontur = (k, a = -90, b = 270, n = 72) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * Math.PI / 180, c = Math.cos(t), s = Math.sin(t); return [r(k * c * (c < 0 ? 24 : 32)), r(k * s * 50)]; });

export default podklad({
  id: 'soczewka-os', nazwa: 'Soczewka', poziom: 'przekrój wzdłuż osi, przód po lewej', la: 'lens', str: 't. V, s. 546–550', bezOdbicia: 1,
  pole: [-44, -60, 52, 60], malarz: { okno: 3, naczynka: 0 },
  pola: [
    [0, 'soczewka', kontur(1), { brzeg: ['#8a7a52', 1.2, .8], gladkosc: 0 }],
    ...[.93, .86, .79, .72].map(k => [0, 'm-wlokniste', pas(kontur(k), Array(73).fill(1.6)), { kol: '#E8D9AE', cienkie: 1 }]),
    ['kora-soczewki', 0, kontur(.94), { w: [-4, -40] }],
    ['istota-soczewki', 0, kontur(.99), { w: [8, 36] }],
    ['jadro-soczewki', 'soczewka', kontur(.56), { kol: '#D5BE86', miekko: 3, brzeg: null, w: [8, -14] }],
    ...[.45, .34, .22].map(k => [0, 'm-wlokniste', pas(kontur(k), Array(73).fill(1)), { kol: '#CDB37A', cienkie: 1 }]),
    ['szwy-soczewki', 'sciegno', [pas([[-9, -16], [-7, 0]], [1.6, 2]), pas([[-7, 0], [-10, 17]], [2, 1.6]), pas([[-7, 0], [-2, 2]], [2, 1.2])], { w: [-7, 0], cienkie: 1 }],
    ['torebka-soczewki', 'twardowka', pas(kontur(1.035), Array(73).fill(2.4)), { w: [20, -41], cienkie: 1, wl: 0 }],
    ['nablonek-soczewki', 'm-nablonek', pas(kontur(.985, 78, 282, 40), Array(41).fill(2.4)), { w: [-22, -20], kol: '#C79A63', jadro: '#8A6238', cienkie: 1 }],
    ['pas-jadrzasty', 0, [elipsa(3, -46, 7, 4), elipsa(3, 46, 7, 4)], { w: [3, -46] }],
    ...[-1, 1].flatMap(s => Array.from({ length: 7 }, (_, i) => [0, 'barwnik', elipsa(r(1.6 + i * 1.6), r(s * (47 - i * i * .28)), .9, 1.2), { brzeg: null, miekko: .2 }])),
  ],
});
