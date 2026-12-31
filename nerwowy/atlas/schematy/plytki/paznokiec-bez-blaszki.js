// Ten sam palec po zdjęciu blaszki: podłoże z podłużnymi listewkami, ciemniejsza macierz pod korzeniem i dwa łuki tętnicze, które prześwitują przez skórę. Podłoże i macierz – z opisu (t. V, s. 357–360); przebieg łuków z wiedzy ogólnej.
import { elipsa, pas, podklad } from '../rdzen/klocki.js';
import { BL, cialo } from './paznokiec-od-gory.js';
const LUK = [pas([[-66, 120], [-62, 60], [-52, 12], [-24, -6], [4, -9], [32, -5], [56, 14], [63, 60], [60, 120]], [4.4, 4.2, 3.8, 3.2, 3, 3.2, 3.8, 4.2, 4.4]), pas([[-55, 20], [-54, -30], [-42, -64], [-18, -80], [4, -83], [28, -79], [48, -62], [57, -28], [58, 20]], [3.6, 3.4, 3, 2.6, 2.4, 2.6, 3, 3.4, 3.6])], GAL = [-34, -20, -6, 8, 22, 36].flatMap(x => [pas([[x, -7 + Math.abs(x) * .05], [x * 1.04, -30], [x * 1.02, -48]], [1.7, 1.2, .6]), pas([[x, -5 + Math.abs(x) * .05], [x * .96, 14], [x * .9, 28]], [1.7, 1.2, .6])]);
export default podklad({
  id: 'paznokiec-bez-blaszki', nazwa: 'Podłoże paznokcia', poziom: 'blaszka zdjęta', la: null, str: 't. V, s. 357–360', bezOdbicia: 1, pole: [-78, -118, 78, 134], malarz: { naczynka: 0, okno: 8 },
  pola: [
    ...cialo.map(q => [0, ...q.slice(1)]), [0, 'sluz', BL.map(([x, y]) => [x * .98, y * .98]), { kol: '#D98B84', brzeg: ['#8E4A42', 1, .55], wys: -1, miekko: .8 }], [0, 'sluz', [[-42, 24], [-30, 8], [0, 1], [32, 8], [45, 24], [28, 37], [0, 41], [-28, 36]], { kol: '#C4736E', brzeg: null, miekko: 3 }],
    ['luki-tetnicze-paznokcia', 'tet', [...LUK, ...GAL], { w: LUK[0].os[3], kryc: .82, wys: 1 }],
  ],
  wierzch: [['pasma', Array.from({ length: 34 }, (_, i) => { const x = -42 + i * 2.6; return [[x * .9, 20 - Math.abs(x) * .16], [x * 1.02, -14], [x * .98, -68 + Math.abs(x) * .2]]; }), { grub: .8, sila: .5, kol: '#F0B3A8', cien: '#A8564E' }]],
});
