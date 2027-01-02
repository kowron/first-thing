// Ten sam gruczoł skosem od przodu, bez skóry w dolnej połowie: płaty jak szprychy dokoła brodawki, każdy z własnym przewodem i zatoką. Liczba i układ płatów sprawdzone z opisem (t. V, s. 341).
import { elipsa, pas, podklad } from '../rdzen/klocki.js';
import { losuj, r1 } from '../rdzen/komorki.js';
const l = losuj(9), n = 16, W = (k, r, s = 0) => { const a = k / 57.3; return [r1(r * Math.cos(a) - s * Math.sin(a)), r1((r * Math.sin(a) + s * Math.cos(a)) * .96)]; }, K = Array.from({ length: n }, (_, i) => ({ k: i * 360 / n + (l() - .5) * 5, d: 70 + (l() - .5) * 16 })), kolo = (r, m = 48) => Array.from({ length: m }, (_, i) => W(i * 360 / m, r));
export default podklad({
  id: 'sutek-platy', nazwa: 'Płaty gruczołu sutkowego', poziom: 'od przodu, bez skóry', la: null, str: 't. V, s. 341', bezOdbicia: 1, pole: [-104, -100, 104, 100], malarz: { naczynka: 0 },
  pola: [
    [0, 'skora', kolo(98), { kol: '#E2AC90', brzeg: ['#B4866E', 1, .4] }], ['cialo-tluszczowe-sutka', 'tluszcz', kolo(92), { peczki: .8, w: [62, 62], brzeg: ['#B4866E', .8, .5] }], ['platy-gruczolu-sutkowego', 'laczna', K.map(({ k, d }) => [W(k, 22), W(k, 40, -5.4), W(k, d, -9), W(k, d + 6), W(k, d, 9), W(k, 40, 5.4)]), { kol: '#EFD6C8', brzeg: ['#B98A7A', .6, .5], w: W(K[14].k, 58) }], [0, 'gruczol', K.flatMap(({ k, d }) => Array.from({ length: 6 }, (_, i) => { const r = 36 + i * (d - 36) / 5; return [-1, 1].map(z => elipsa(...W(k, r + l() * 3, z * (1.6 + i * .95)), 4.4, 4, r1(k))); }).flat()), { peczki: .24, kol: '#D98E78', brzeg: ['#9A5646', .5, .5], wys: 1 }],
    ['przewody-mleczne', 'przewod', K.map(({ k, d }) => pas([W(k, 6), W(k, 13), W(k, 19), W(k, 26), W(k, 44), W(k, d * .88)], [1.2, 1.6, 4.6, 2.4, 2, 1])), { kol: '#F3D2BC', brzeg: ['#9A5646', .6, .5], w: W(K[2].k, 40), wys: 1 }], ['zatoki-mleczne', 0, K.map(({ k }) => elipsa(...W(k, 19), 5, 4, r1(k))), { w: W(K[1].k, 19) }], ['otoczka-brodawki-sutkowej', 'skora', kolo(24), { kol: '#C48D72', kryc: .45, brzeg: ['#8A5644', .7, .5], w: W(200, 20) }], ['brodawka-sutka', 'skora', kolo(9), { kol: '#B97C60', brzeg: ['#8A5644', .9, .6], wys: 3, w: [0, 0] }],
  ],
});
