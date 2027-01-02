// Ściana jelita w bloku warstw, światło u góry: błona śluzowa z kosmkami, podśluzowa, mięśniówka okrężna i podłużna, surowicza.
// Kolejność warstw i położenie splotów porównane z opisem w podręczniku (t. V, s. 265–266); grubości przybliżone.
import { podklad, pas, elipsa } from '../rdzen/klocki.js';

const r = v => Math.round(v * 10) / 10;
let z = 23; const los = () => (z = (z * 16807) % 2147483647) / 2147483647;
const P = (y0, y1) => [[-102, y0], [102, y0], [102, y1], [-102, y1]];
const kosmki = Array.from({ length: 13 }, (_, i) => { const x = -96 + i * 16, h = 30 + los() * 10, k = los() * 8 - 4; return pas([[x, -38], [r(x + k * .5), r(-38 - h * .55)], [r(x + k), r(-38 - h)]], [12, 10, 9]); });
const rdzenie = kosmki.map((_, i) => pas([[-96 + i * 16, -40], [-96 + i * 16, -58]], [2.2, 1.6]));
const peczki = []; for (let w = 0, y = 17; y < 36; y += 7.4, w++) for (let x = -98 + (w % 2) * 5; x < 102; x += 10.4) peczki.push(elipsa(r(x + los() * 2 - 1), r(y + los()), 4.8, 3.3));

export default podklad({
  id: 'sciana-jelita', nazwa: 'Ściana jelita', poziom: 'w przekroju, światło u góry', la: null, str: 't. V, s. 265–266', bezOdbicia: 1,
  pole: [-102, -84, 102, 90], malarz: { okno: 4, naczynka: 0 },
  pola: [
    [0, 'sluz', kosmki, { kol: '#DE9C92' }],
    [0, 'krew', rdzenie, { cienkie: 1 }],
    [0, 'sluz', P(-42, -20), { gladkosc: 0, kol: '#D48C84' }],
    [0, 'miesien', P(-20, -15), { gladkosc: 0 }],
    [0, 'laczna', P(-15, 14), { gladkosc: 0, wl: 0 }],
    [0, 'krew', [elipsa(-70, -7, 6, 4.4), elipsa(20, 6, 5, 3.6), elipsa(84, -4, 4.4, 3.4)], {}],
    [0, 'krewz', [elipsa(-56, -6, 7, 4.6), elipsa(33, 6, 6, 4)], {}],
    [0, 'miesien', P(14, 39), { gladkosc: 0 }],
    [0, 'miesien', peczki, { kol: '#B4544A', brzeg: ['#7E3A34', .6, .6] }],
    [0, 'laczna', P(39, 47), { gladkosc: 0 }],
    [0, 'miesien', P(47, 66), { gladkosc: 0, wl: 0, sila: 1.4 }],
    [0, 'laczna', P(66, 76), { gladkosc: 0 }],
    [0, 'opona', P(76, 80), { gladkosc: 0 }],
  ],
});
