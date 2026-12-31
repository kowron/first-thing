// Siatkówka w okolicy dołka środkowego (pod mikroskopem; naczyniówka u góry, ciało szkliste u dołu): ku środkowi warstwy wewnętrzne
// rozsuwają się na boki, zostają same wydłużone czopki i ich jądra, a na stokach dołka zwojowych komórek jest najwięcej.
// Przebieg warstw porównany z opisem w podręczniku (t. V, s. 526–534); proporcje poglądowe, ryciny nie przerysowywano.
import { elipsa, pas, podklad } from '../rdzen/klocki.js';

const X = Array.from({ length: 45 }, (_, i) => -132 + i * 6);
const g = (x, s) => Math.exp(-((x / s) ** 4)), bok = x => Math.exp(-(((Math.abs(x) - 62) / 26) ** 2));
// grubość warstw w miejscu x; h = 1 na dnie dołka
const T = {
  naczyn: () => 22, wlosn: () => 6, barwnik: x => 11 + 3 * g(x, 40), swiatlo: x => 36 + 18 * g(x, 40), gzew: () => 3, jzew: x => 24 + 10 * g(x, 36),
  szew: x => 15 - 6 * g(x, 30), jwew: x => 32 * (1 - g(x, 40)) * (1 + .12 * bok(x)) + .5, swew: x => 28 * (1 - g(x, 42)) + .5,
  zwoj: x => (22 + 26 * bok(x)) * (1 - g(x, 44)) + .5, wlok: x => (17 + 4 * Math.max(0, x) / 130) * (1 - g(x, 54)) + .8, gwew: () => 2.6,
};
const K = Object.keys(T), Y0 = -46;
const gora = (w, x) => K.slice(0, K.indexOf(w)).reduce((y, k) => y + T[k](x), Y0), dol = (w, x) => gora(w, x) + T[w](x);
const warstwa = w => [...X.map(x => [x, gora(w, x)]), ...[...X].reverse().map(x => [x, dol(w, x)])];
const sr = (w, x) => (gora(w, x) + dol(w, x)) / 2;
let z = 3; const los = () => (z = (z * 16807) % 2147483647) / 2147483647;
const jadra = (w, n, r) => { const L = []; for (let i = 0; i < n * 20 && L.length < n; i++) { const x = -128 + los() * 256; if (T[w](x) < 2 * r + 2) continue; const y = gora(w, x) + r + 1 + los() * (T[w](x) - 2 * r - 2); if (L.every(q => Math.hypot(q[0] - x, q[1] - y) > r * 2.3)) L.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10]); } return L; };
const o = { gladkosc: 0, brzeg: null, miekko: 1 }, W = (cel, b, w, x, a = {}) => [cel, b, warstwa(w), { w: [x, Math.round(sr(w, x))], ...o, ...a }];
const czop = x => { const y0 = gora('swiatlo', x), y1 = dol('swiatlo', x), s = 1 - .5 * g(x, 34); return [[x - .5 * s, y0 + 2], [x + .5 * s, y0 + 2], [x + 1.3 * s, y0 + (y1 - y0) * .5], [x + 2.4 * s, y0 + (y1 - y0) * .72], [x + 1.6 * s, y1], [x - 1.6 * s, y1], [x - 2.4 * s, y0 + (y1 - y0) * .72], [x - 1.3 * s, y0 + (y1 - y0) * .5]]; };
const CZOPY = []; for (let x = -127; x < 128; x += 2.6 + 3.6 * (1 - g(x, 40))) CZOPY.push(Math.round(x * 10) / 10);

export default podklad({
  id: 'siatkowka-dolek', nazwa: 'Dołek środkowy', poziom: 'przekrój pod mikroskopem', la: 'fovea centralis', str: 't. V, s. 526–534', bezOdbicia: 1,
  pole: [-132, -48, 132, 176], malarz: { okno: 4, naczynka: 0 },
  pola: [
    W('naczyniowka', 'naczyniowka', 'naczyn', -96, { peczki: 1.4 }),
    W('blaszka-naczyn-wlosowatych', 'm-splotowate', 'wlosn', -80, { kol: '#C9817F' }),
    ...Array.from({ length: 30 }, (_, i) => [0, 'krew', elipsa(-126 + i * 8.7, sr('wlosn', -126 + i * 8.7), 2.6, 2), { miekko: .3, cienkie: 1 }]),
    W('czesc-barwnikowa-siatkowki', 'm-nablonek', 'barwnik', 92, { kol: '#8A6350', jadro: '#4C2F2A', peczki: 1.5 }),
    W('warstwa-swiatloczula-siatkowki', 'm-splotowate', 'swiatlo', -110, { kol: '#EBD5CF' }),
    ['czopki', 'm-walcowaty', CZOPY.map(czop), { w: [0, Math.round(sr('swiatlo', 0))], kol: '#C88FA2', brzeg: ['#7D4E5C', .5, .5], miekko: .3, peczki: .01, cienkie: 1 }],
    W('warstwa-graniczna-zewnetrzna-siatkowki', 'm-wlokniste', 'gzew', 112, { kol: '#C99AA2', wl: 0 }),
    W('warstwa-jadrzasta-zewnetrzna-siatkowki', 'm-splotowate', 'jzew', -96, { kol: '#E3C6C9' }),
    [0, 'm-geste', jadra('jzew', 190, 2.2).map(([x, y]) => elipsa(x, y, 2.1, 2.4)), { kol: '#8D668C', brzeg: null, miekko: .3 }],
    W('warstwa-splotowata-zewnetrzna-siatkowki', 'm-splotowate', 'szew', 96, { kol: '#EBCDCF' }),
    W('warstwa-jadrzasta-wewnetrzna-siatkowki', 'm-splotowate', 'jwew', -92, { kol: '#E0C3CB' }),
    [0, 'm-geste', jadra('jwew', 170, 2.4).map(([x, y]) => elipsa(x, y, 2.2, 2.6)), { kol: '#9A6E96', brzeg: null, miekko: .3 }],
    W('warstwa-splotowata-wewnetrzna-siatkowki', 'm-splotowate', 'swew', 92, { kol: '#EBCDCF' }),
    W('warstwa-zwojowa-siatkowki', 'm-splotowate', 'zwoj', -82, { kol: '#EAD2CC' }),
    ['komorki-wzrokowo-zwojowe', 'm-komorka', jadra('zwoj', 62, 4.4).map(([x, y]) => elipsa(x, y, 4.4, 3.8)), { w: [-64, Math.round(sr('zwoj', -64))], kol: '#CDA0A8', jadro: '#6E4A78', peczki: 1.2, miekko: .3, brzeg: null }],
    W('warstwa-wlokien-nerwowych-siatkowki', 'm-wlokniste', 'wlok', 104, { wl: 0, kol: '#EFDCD0', drugi: '#F6EADF' }),
    W('warstwa-graniczna-wewnetrzna-siatkowki', 'm-wlokniste', 'gwew', -104, { wl: 0, kol: '#BE8F98' }),
    [0, 'szkliste', [...X.map(x => [x, gora('gwew', x) + 2.4]), [132, 190], [-132, 190]], { gladkosc: 0, brzeg: null }],
  ],
});
export const srodek = w => Math.round(sr(w, 0));
export const dno = () => Math.round(dol('gwew', 0));
