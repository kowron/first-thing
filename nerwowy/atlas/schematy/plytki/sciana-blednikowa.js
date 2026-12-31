// Ściana przyśrodkowa (błędnikowa) lewej jamy bębenkowej, widziana od strony przewodu po zdjęciu błony, lekki skos od przodu; przód po lewej: wzgórek, oba okienka, wyniosłość kanału nerwu twarzowego i nad nią kanału półkolistego bocznego.
// Własny rysunek; wyniosłości, okienka i ich wzajemne położenie sprawdzone z opisem (t. V, s. 409–411, 439).
import { elipsa, pas, podklad } from '../rdzen/klocki.js';
const S = (id, k, kol, o = {}) => [id, 'sluz', k, { kol, brzeg: null, miekko: 4, ...o }];
export default podklad({
  id: 'sciana-blednikowa', nazwa: 'Ściana błędnikowa', poziom: 'jama bębenkowa od strony bocznej', la: 'paries labyrinthicus', str: 't. V, s. 409–411, 439', bezOdbicia: 1, pole: [-104, -100, 104, 96], malarz: { okno: 8, naczynka: 0 },
  tlo: [['gabczasta', [[-200, -200], [200, -200], [200, 200], [-200, 200]], { gladkosc: 0, peczki: 1.2 }], ['kosc', [[-86, -44], [-40, -86], [20, -92], [78, -82], [90, -52], [68, -30], [66, 20], [54, 62], [14, 80], [-32, 72], [-60, 36], [-92, 4]], { wl: 'wzdluz' }]],
  pola: [
    S(0, [[-78, -40], [-38, -78], [20, -84], [70, -75], [81, -52], [60, -32], [58, 18], [47, 55], [12, 72], [-29, 64], [-53, 32], [-84, 0]], '#D98F84', { miekko: 1, brzeg: ['#8E4A42', .9, .6], obwod: ['#8E4A42', 7, .6] }), [0, 'swiatlo', [[-92, -24], [-72, -28], [-58, -14], [-66, 2], [-92, 6]], { miekko: 1.4 }],
    S(0, elipsa(-8, 18, 36, 30, 20), '#C4776D', { miekko: 9 }), S('wzgorek', elipsa(-10, 14, 27, 23, 20), '#EDB4A8', { w: [-12, 14], miekko: 8, wys: 3 }), S(0, elipsa(-17, 6, 11, 8, 20), '#F8D3C8', { miekko: 7 }),
    S(0, pas([[-58, -40], [-20, -36], [24, -40], [52, -26], [56, 10]], [8, 10, 11, 10, 8]), '#E8A89C', { miekko: 2.6, wys: 2 }), ['wynioslosc-kanalu-polkolistego-bocznego', 'sluz', pas([[4, -56], [32, -60], [62, -54]], [9, 14, 9]), { kol: '#F0BBB0', brzeg: null, miekko: 3, wys: 3, w: [34, -60] }], S(0, pas([[-74, -22], [-44, -22], [-14, -22]], [7, 7, 6]), '#E6A599', { miekko: 2, wys: 1.6 }),
    ['okienko-przedsionka', 'jama', elipsa(20, -20, 12.5, 7.4, -6), { brzeg: ['#8E4A42', 1, .6], w: [20, -20] }], [0, 'kosc', elipsa(20.5, -20, 10, 5.4, -6), { wys: 2 }], [0, 'kosc', [pas([[14, -20], [13, -8], [18, 1]], [2.6, 2, 2.4]), pas([[27, -21], [28, -9], [22, 1]], [2.6, 2, 2.4]), elipsa(20, 3, 4.6, 3)], { wys: 2 }], ['okienko-slimaka', 'jama', elipsa(28, 32, 9, 7.4, 24), { brzeg: ['#8E4A42', 1, .6], w: [28, 32] }], [0, 'jama', elipsa(47, 4, 5, 13, 6), { kol: '#8A4B42', brzeg: null, miekko: 2.6 }], S(0, elipsa(53, -12, 6, 4.6), '#F0BBB0', { miekko: 1.6, wys: 3 }),
  ],
});
