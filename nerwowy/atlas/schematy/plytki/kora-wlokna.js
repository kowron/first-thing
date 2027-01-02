// Słup kory mózgu zabarwiony na włókna: poziome prążki w poprzek i promienie rdzenne wchodzące od istoty białej. Własny rysunek; kolejność, głębokość
// i zasięg prążków oraz promieni porównane z opisem w podręczniku (t. IV, s. 349–350); ryciny nie przerysowywano.
import { podklad, pas } from '../rdzen/klocki.js';

/** typ: 'wiele' (cztery prążki, z opisem), 'wzrok' (okolica bruzdy ostrogowej – prążek w IV tak gruby, że widać go gołym okiem), 'jedno' i 'dwa' (same liczby prążków) */
export function kolumna(id, typ = 'wiele') {
  const wzrokowa = typ === 'wzrok', waska = typ !== 'wiele';
  let z = { wiele: 7, wzrok: 31, jedno: 53, dwa: 97 }[typ]; const los = () => (z = (z * 16807) % 2147483647) / 2147483647, szer = { wiele: 62, wzrok: 36, jedno: 28, dwa: 28 }[typ];
  const P = (y0, y1) => [[-szer, y0], [szer, y0], [szer, y1], [-szer, y1]], tlo = (y0, y1, kol) => [0, 'm-splotowate', P(y0, y1), { gladkosc: 0, brzeg: null, miekko: 3, kol }];
  const smuga = (y, grubosc, sila, ile) => ['pasma', [[-szer, y], [-szer / 2, y + .8], [0, y - .5], [szer / 2, y + .6], [szer, y]], { szer: grubosc, ile, sila, kol: '#4A3158', cale: 1 }];
  const peczek = (x, gora, grubosc) => ['pasma', [[x, 248], [x + 2 * los() - 1, 196], [x + 3 * los() - 1.5, (196 + gora) / 2], [x + 4 * los() - 2, gora]], { szer: grubosc, ile: 4, sila: .55, kol: '#5A3F68' }];
  const prazki = { wiele: [[13, 9, .75, 12], [50, 11, .6, 12], [123, 17, .9, 24], [167, 12, .8, 17]], wzrok: [[13, 6, .55, 7], [50, 8, .5, 8], [123, 30, .95, 46], [167, 9, .6, 11]],
    jedno: [[123, 17, .9, 18]], dwa: [[123, 17, .9, 18], [167, 12, .8, 13]] }[typ];
  // cienkie włókna we wszystkich kierunkach – między prążkami
  const sploty = [...Array(waska ? 70 : 130)].map(() => { const x = (los() * 2 - 1) * (szer - 8), y = 6 + los() * 208, a = los() * Math.PI, r = 4 + 8 * los(); return ['pasma', [[x, y], [x + r * Math.cos(a), y + r * Math.sin(a) * .5]], { szer: 1.4, ile: 1, sila: .3, kol: '#6E5278' }]; });
  const n = waska ? (wzrokowa ? 5 : 4) : 9, promienie = [...Array(n)].flatMap((_, i) => { const x = -szer + 8 + i * (2 * szer - 16) / (n - 1); return [peczek(x, i % 2 ? 62 : 138, i % 2 ? 4 : 6), ...(i % 4 === 1 ? [peczek(x + 3, 30, 1.6)] : [])]; });
  const pola = [
    [0, 'plyn', P(-24, -2), { gladkosc: 0 }], [0, 'miekka', P(-4, 1), { gladkosc: 0 }],
    tlo(0, 28, '#F0E3DC'), tlo(28, 44, '#EFE0DA'), tlo(44, 112, '#F1E6DF'), tlo(112, 136, '#E9D8D6'), tlo(136, 188, '#EEE0DA'), tlo(188, 222, '#ECDDD6'),
    [0, 'biala', P(218, 262), { gladkosc: 0, brzeg: null, miekko: 4 }],
  ];
  const typKory = { jedno: 'kora-jednoprazkowa', dwa: 'kora-dwuprazkowa' }[typ];
  const cele = typKory ? [[typKory, 0, P(188, 216), { gladkosc: 0, w: [0, 202] }]] : wzrokowa ? [['prazek-gennariego', 0, P(108, 138), { gladkosc: 0, w: [14, 123] }]] : [
    ['kora-wieloprazkowa', 0, P(198, 216), { gladkosc: 0, w: [8, 207] }],
    ['prazek-warstwy-drobinowej', 0, P(8, 19), { gladkosc: 0, w: [30, 13] }], ['prazek-warstwy-ziarnistej-zewnetrznej', 0, P(44, 57), { gladkosc: 0, w: [40, 50] }],
    ['prazek-warstwy-ziarnistej-wewnetrznej', 0, P(114, 133), { gladkosc: 0, w: [22, 123] }], ['prazek-warstwy-zwojowej', 0, P(161, 174), { gladkosc: 0, w: [40, 167] }],
    ['wlokna-nerwowe-styczne', 0, P(78, 96), { gladkosc: 0, w: [-24, 86] }],
    ['promienie-rdzenne', 0, pas([[-32, 248], [-32, 196], [-32, 144]], 6), { w: [-32, 184] }], ['wlokna-nerwowe-promieniste', 0, pas([[18, 248], [18, 160], [18, 66]], 5), { w: [18, 100] }],
  ];
  return podklad({ id, nazwa: wzrokowa ? 'Kora wzrokowa' : 'Kora mózgu', poziom: 'włókna – przekrój pod mikroskopem', la: 'cortex cerebri', str: '349–350', bezOdbicia: 1, pole: [-szer, -10, szer, 248], malarz: { okno: 5, naczynka: 0 }, pola: [...pola, ...cele], wierzch: [...sploty, ...promienie, smuga(86, 3, .35, 3), ...prazki.map(a => smuga(...a))], drogi: {} });
}
export default kolumna('kora-wlokna');
