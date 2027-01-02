// Naskórek w powiększeniu (skóra gruba): od błony podstawnej ku powierzchni – warstwa podstawna z melanocytami, kolczysta, ziarnista, jasna
// i zrogowaciała (część zbita i oddzielająca się). Kolejność i cechy warstw porównane z opisem w podręczniku (t. V, s. 319–324); ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

const r = v => Math.round(v * 10) / 10;
const fala = x => r(150 + 20 * Math.sin(x * .072 + .6) + 4 * Math.sin(x * .19));   // granica z brodawkami skóry
const X = Array.from({ length: 41 }, (_, i) => -100 + i * 5);
let z = 17; const los = () => (z = (z * 16807) % 2147483647) / 2147483647;
const wielokat = (x, y, a, b) => Array.from({ length: 7 }, (_, i) => { const u = i / 7 * Math.PI * 2 + los() * .5; return [r(x + a * Math.cos(u) * (.85 + los() * .3)), r(y + b * Math.sin(u) * (.85 + los() * .3))]; });
const siatka = (y0, y1, dx, dy, a, b) => { const L = []; for (let w = 0, y = y0; y < y1; y += dy, w++) for (let x = -98 + (w % 2) * dx / 2; x < 100; x += dx) L.push(wielokat(x + los() * 2 - 1, y + los() * 2 - 1, a, b)); return L; };
const KOLC = siatka(72, 172, 11.6, 10.4, 6.4, 5.8).filter(k => { const x = k.reduce((s, p) => s + p[0], 0) / k.length, y = k.reduce((s, p) => s + p[1], 0) / k.length; return y < fala(x) - 17; });
const PODST = []; for (let x = -97; x < 99; x += 6.2) { const y = fala(x), k = Math.atan((fala(x + 3) - fala(x - 3)) / 6) * 180 / Math.PI; PODST.push([x, y, k]); }
const ZIARN = siatka(52, 68, 17, 8, 9.6, 3.6);
const luski = (y0, y1, dy, a, b) => { const L = []; for (let w = 0, y = y0; y < y1; y += dy, w++) for (let x = -100 + (w % 3) * 8; x < 104; x += a * 1.85) L.push(elipsa(r(x + los() * 4 - 2), r(y + los() * 1.6), a, b, r(los() * 6 - 3))); return L; };
const P = (y0, y1) => [[-102, y0], [102, y0], [102, y1], [-102, y1]];
const MEL = [-70, -8, 52];

export default podklad({
  id: 'naskorek', nazwa: 'Naskórek', poziom: 'pod mikroskopem', la: 'epidermis', str: 't. V, s. 319–324', bezOdbicia: 1,
  pole: [-100, -14, 100, 204], malarz: { okno: 4, naczynka: 0 },
  pola: [
    [0, 'wlasciwa', [...X.map(x => [x, fala(x)]), [102, 206], [-102, 206]], { gladkosc: 0, wl: 60, sila: .6 }],
    ['brodawki-skory', 0, X.filter(x => x >= 30 && x <= 75).map(x => [x, fala(x) + 1]).concat([[75, 188], [30, 188]]), { w: [48, 176] }],
    [0, 'm-splotowate', [[-102, 66], [102, 66], ...[...X].reverse().map(x => [x, fala(x)])], { gladkosc: 0, kol: '#C58E86', brzeg: null }],
    ['warstwa-kolczysta', 'm-komorka', KOLC, { w: [-52, 102], kol: '#D9A490', jadro: '#B07468', jadra: .5, peczki: .7, wys: .6, brzeg: ['#8E5A55', .6, .5] }],
    ['warstwa-podstawna', 'm-komorka', PODST.map(([x, y, k]) => elipsa(r(x), r(y - 9), 3, 8, r(k * .5))), { w: [-37, r(fala(-37) - 9)], kol: '#BF7F70', jadro: '#8A5250', jadra: .6, peczki: .5, brzeg: ['#7A4544', .5, .5] }],
    ...MEL.map((x, i) => [i === 1 ? 'melanocyty' : 0, 'm-komorka', elipsa(x, r(fala(x) - 6), 5, 4.4), { w: [x, r(fala(x) - 6)], kol: '#7E5142', jadro: '#3E251F', peczki: .4 }]),
    ...MEL.flatMap(x => [[-9, -13], [2, -18], [10, -11]].map(([dx, dy]) => [0, 'barwnik', pas([[x, r(fala(x) - 7)], [x + dx * .5, r(fala(x) - 7 + dy * .6)], [x + dx, r(fala(x) - 7 + dy)]], [2.2, 1.4, .8]), { cienkie: 1 }])),
    ['blona-podstawna-naskorka', 'sciegno', pas(X.map(x => [x, fala(x) + .5]), X.map(() => 3.2)), { w: [88, r(fala(88) + .5)], gladkosc: 1 }],
    ['warstwa-ziarnista', 'm-komorka', ZIARN, { w: [-60, 60], kol: '#B9877C', jadro: '#B9877C', peczki: .5, brzeg: ['#7F5550', .6, .5] }],
    [0, 'barwnik', Array.from({ length: 150 }, () => elipsa(r(-98 + los() * 196), r(53 + los() * 13), 1, .9)), { miekko: .2, brzeg: null }],
    ['warstwa-jasna', 'szkliste', P(38, 50), { w: [-80, 44], kol: '#EFDCC2', gladkosc: 0 }],
    ['warstwa-zbita-naskorka', 'rogowa', P(14, 38), { w: [-70, 26], gladkosc: 0, wl: 0 }],
    [0, 'rogowa', luski(17, 36, 5, 13, 2.4), { brzeg: ['#A8875F', .6, .6] }],
    ['warstwa-oddzielajaca-sie-naskorka', 'rogowa', luski(-4, 14, 6.4, 11, 1.9), { w: [-6, 4], brzeg: ['#A8875F', .7, .7] }],
  ],
});
