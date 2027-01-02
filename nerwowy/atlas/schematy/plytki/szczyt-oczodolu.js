// Szczyt prawego oczodołu od przodu (przyśrodek po prawej): kanał wzrokowy, szczelina oczodołowa górna i pierścień ścięgnisty. Własny rysunek;
// co przechodzi przez pierścień, a co obok niego, porównane z opisem w podręczniku (t. V, s. 175, 186–187) i z ryc. 89: żyła oczna górna leży najbardziej z boku, dalej nerw łzowy, czołowy i bloczkowy; ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

const nerw = (cel, x, y, r, w) => [cel, 'nerwp', elipsa(x, y, r, r), { w: w || [x, y], miekko: .3 }];
const miesien = (cel, x, y, rx, ry, a = 0, w) => [cel, 'miesienp', elipsa(x, y, rx, ry, a), { w: w || [x, y], miekko: .5 }];

export default podklad({
  id: 'szczyt-oczodolu', nazwa: 'Szczyt oczodołu', poziom: 'widok od przodu', la: 'apex orbitae', str: '175, 186–187', bezOdbicia: 1, pole: [-90, -80, 90, 78], malarz: { okno: 4, naczynka: 0 },
  pola: [
    [0, 'kosc', [[-82, -58], [-40, -74], [20, -72], [70, -62], [86, -20], [80, 34], [52, 70], [0, 74], [-48, 56], [-84, 12]], { miekko: 1.4 }],
    [0, 'gabczasta', [[-78, -12], [-60, 6], [-44, 34], [-56, 40], [-76, 18]], { brzeg: null, miekko: 3 }],
    ['szczelina-oczodolowa-gorna', 'swiatlo', [[-68, -49], [-54, -46], [-28, -30], [0, -12], [20, 6], [24, 24], [14, 32], [-2, 24], [-20, 4], [-44, -22], [-66, -40]], { w: [-22, -14], brzeg: ['#8E6355', 1, .7] }],
    ['kanal-wzrokowy', 'swiatlo', elipsa(36, -20, 17, 17), { w: [48, -31], brzeg: ['#8E6355', 1, .7] }],
    // pierścień ścięgnisty wspólny
    ['pierscien-sciegnisty-wspolny', 'sciegno', pas(Array.from({ length: 33 }, (_, i) => { const t = 2 * Math.PI * i / 32; return [15 + 45 * Math.cos(t), 2 + 40 * Math.sin(t)]; }), 6.4), { wl: 'wzdluz', w: [50, 27] }],
    // początki mięśni na obwodzie pierścienia
    miesien('miesien-prosty-gorny', 10, -43, 17, 6.5, -5), miesien('miesien-dzwigacz-powieki-gornej', 14, -57, 13, 5, -3), miesien('miesien-skosny-gorny', 60, -42, 8, 7),
    miesien('miesien-prosty-przysrodkowy', 67, 6, 7, 18), miesien('miesien-prosty-dolny', 14, 47, 19, 7, 3), miesien('miesien-prosty-boczny', -36, 12, 7, 18, -20),
    // w kanale: nerw wzrokowy i tętnica oczna
    nerw('nerw-wzrokowy', 36, -22, 11), ['tetnica-oczna', 'krew', elipsa(31, -8, 4.6, 4.2), { w: [31, -8], brzeg: ['#7A2A2A', 1, .8] }],
    // w pierścieniu (przez szczelinę)
    nerw('galaz-gorna-nerwu-okoruchowego', -6, -9, 5.4), nerw('nerw-nosowo-rzeskowy', 7, 3, 4), nerw('nerw-odwodzacy', -13, 8, 4.4), nerw('galaz-dolna-nerwu-okoruchowego', 5, 19, 6),
    // poza pierścieniem, od boku ku środkowi (przez szczelinę)
    nerw('nerw-lzowy', -50.5, -37, 3.4), nerw('nerw-czolowy', -39.5, -29.5, 4.8), nerw('nerw-bloczkowy', -28.5, -24, 3.2),
    ['zyla-oczna-gorna', 'krewz', elipsa(-61.5, -43.5, 4.8, 4, 30), { w: [-61.5, -43.5], brzeg: ['#4A3A5A', 1, .8] }], ['zyla-oczna-dolna', 'krewz', elipsa(4, 59, 4.6, 4), { w: [4, 59], brzeg: ['#4A3A5A', 1, .8] }],
  ],
  drogi: {},
});
