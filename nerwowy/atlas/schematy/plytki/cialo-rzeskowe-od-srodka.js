// Wycinek pierścienia ciała rzęskowego widziany od tyłu, od strony ciała szklistego: soczewka z obwódką, wieniec wyrostków, gładka obrączka, rąbek zębaty i siatkówka.
// Kolejność pasów i liczba wyrostków porównane z opisem w podręczniku (t. V, s. 517–518); ryciny nie przerysowywano.
import { podklad, pas } from '../rdzen/klocki.js';

const OD = 208, DO = 332, P = (r, a) => [Math.round(r * Math.cos(a * Math.PI / 180) * 10) / 10, Math.round(r * Math.sin(a * Math.PI / 180) * 10) / 10];
const luk = (r, a = OD, b = DO, n = 24) => Array.from({ length: n + 1 }, (_, i) => P(typeof r === 'function' ? r(i) : r, a + (b - a) * i / n));
const wyc = (r0, r1) => [...luk(r1), ...luk(r0).reverse()];
const zab = luk(i => 100 + (i % 2 ? 6 : -1), OD, DO, 30);

export default podklad({
  id: 'cialo-rzeskowe-od-srodka', nazwa: 'Ciało rzęskowe od środka', poziom: 'wycinek pierścienia, widok od tyłu', la: 'corpus ciliare', str: 't. V, s. 517–518', bezOdbicia: 1,
  pole: [-106, -122, 106, -12], malarz: { okno: 4, naczynka: 0.3 },
  pola: [
    ['siatkowka', 'siatkowka', wyc(98, 118), { w: P(112, 300), gladkosc: 0 }],
    ['czesc-plaska-ciala-rzeskowego', 'naczyniowka', [...zab, ...luk(63).reverse()], { w: P(82, 250), gladkosc: 0 }],
    ['rabek-zebaty', 0, pas(zab, zab.map(() => 3)), { w: P(101, 236) }],
    [0, 'barwnik', wyc(46, 64), { gladkosc: 0 }],
    [0, 'soczewka', wyc(20, 36), { gladkosc: 0 }],
    ...Array.from({ length: 27 }, (_, i) => { const a = OD + 2.4 + i * (DO - OD - 4.8) / 26, d = (i % 3) - 1; return [i === 9 ? 'wyrostki-rzeskowe' : 0, 'sluz', pas([P(47 + d, a), P(55, a + .3), P(65 + d * 2, a)], [3.2, 3.8, 1.4]), { w: P(55, a), cienkie: 1 }]; }),
    ['wieniec-rzeskowy', 0, wyc(46, 65), { w: P(56, 303) }],
    ...Array.from({ length: 34 }, (_, i) => { const a = OD + 2 + i * (DO - OD - 4) / 33; return [i === 8 ? 'obwodka-rzeskowa' : 0, 'wlokno', pas([P(34, a), P(50, a + (i % 2 ? 1.6 : -1.6))], [.8, .8]), { w: P(41, a), cienkie: 1 }]; }),
    ['soczewka', 0, wyc(20, 36), { w: P(28, 270) }],
  ],
});
