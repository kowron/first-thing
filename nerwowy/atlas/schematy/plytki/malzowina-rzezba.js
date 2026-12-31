// Małżowina uszna od strony bocznej z pełną rzeźbą (przód po lewej). Własny rysunek; części i ich położenie porównane z opisem w podręczniku
// (t. V, s. 387–388); ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

const OBRYS = [[10, -84], [36, -78], [52, -60], [60, -32], [58, 0], [48, 32], [32, 56], [14, 68], [8, 82], [-6, 90], [-20, 84], [-28, 66], [-28, 50], [-32, 34], [-40, 26], [-42, 6], [-36, -10], [-34, -34], [-26, -60], [-10, -79]];
const SKORA = '#E6B197', JASNA = '#F2C9AE', CIEN = '#C4846C', GLEB = '#A86453';
const w = (cel, k, kol, o = {}) => [cel, 'skora', k, { kol, brzeg: null, miekko: 3.2, ...o }];
const RAB = [[-12, -4], [-24, -16], [-30, -34], [-24, -56], [-8, -73], [12, -77], [34, -70], [47, -54], [53, -30], [51, 0], [42, 28], [28, 50]];

export default podklad({
  id: 'malzowina-rzezba', nazwa: 'Małżowina uszna', poziom: 'od strony bocznej', la: 'auricula', str: '387–388', bezOdbicia: 1, pole: [-62, -92, 68, 96], malarz: { okno: 4, naczynka: 0 },
  pola: [
    w(0, OBRYS.map(([x, y]) => [x + 3, y + 4]), '#B57B66', { miekko: 6 }),
    w('powierzchnia-boczna-malzowiny', OBRYS, SKORA, { miekko: 1, w: [44, 46] }),
    // czółenko – rowek pod obrąbkiem
    w('czolenko', pas([[22, -66], [39, -54], [45, -30], [43, -2], [35, 24], [22, 44]], [4, 8, 10, 10, 8, 4]), CIEN, { w: [43, -20], miekko: 3.5 }),
    // obrąbek – zawinięty brzeg
    w('obrabek', pas(RAB, [5, 7, 9, 11, 12, 12, 12, 11, 10, 9, 7, 4]), JASNA, { w: [49, -48], miekko: 1.6 }),
    // dół trójkątny między odnogami grobelki
    w('dol-trojkatny', [[0, -52], [13, -54], [22, -40], [21, -32], [6, -39], [-12, -42], [-16, -46]], CIEN, { w: [8, -46] }),
    // grobelka: trzon i dwie odnogi
    w('grobelka', [pas([[16, 36], [26, 22], [32, 4], [33, -14], [28, -28]], [9, 12, 14, 15, 13]), pas([[29, -24], [26, -44], [15, -62]], [12, 9, 6]), pas([[29, -24], [12, -34], [-8, -40], [-18, -41]], [11, 9, 8, 6])], JASNA, { w: [30, 8], miekko: 2 }),
    // muszla: łódka nad odnogą obrąbka, jama pod nią
    w('lodka-muszli', [[-18, -30], [-2, -32], [14, -27], [23, -16], [19, -8], [2, -11], [-14, -18]], GLEB, { w: [6, -22] }),
    w('jama-muszli', [[-20, -2], [-4, -4], [16, -6], [23, 4], [20, 20], [9, 28], [-8, 29], [-22, 20], [-24, 8]], GLEB, { w: [10, 8] }),
    // odnoga obrąbka przecina muszlę
    w('odnoga-obrabka', pas([[-26, -22], [-14, -13], [-2, -7], [12, -6]], [9, 9, 7, 3]), JASNA, { w: [-6, -9], miekko: 1.6 }),
    ['przewod-sluchowy-zewnetrzny', 'jama', elipsa(-14, 9, 7, 10, -15), { kol: '#4E2E2C', brzeg: null, miekko: 3, w: [-12, 11] }],
    // skrawek, przeciwskrawek i wcięcia
    w('skrawek', [[-36, -4], [-24, -2], [-16, 6], [-15, 17], [-20, 26], [-32, 27], [-40, 18], [-42, 6]], '#EDBDA1', { w: [-29, 11], miekko: 1.6 }),
    w('guzek-nadskrawkowy', elipsa(-29, -3, 5.5, 4), JASNA, { w: [-29, -3], miekko: 1.4 }),
    w('wciecie-przednie-ucha', elipsa(-31, -12, 6, 3.4, 20), CIEN, { w: [-32, -12], miekko: 1.8 }),
    w('wciecie-miedzyskrawkowe', pas([[-19, 29], [-10, 34], [-2, 31]], [3, 7, 3]), GLEB, { w: [-10, 33], miekko: 2 }),
    // bruzda tylna – płytkie wgłębienie za przeciwskrawkiem i nad nim, oddziela go od grobelki
    w('bruzda-tylna-malzowiny', pas([[10, 22], [17, 26], [21, 34]], [2.6, 5, 2.6]), CIEN, { w: [18, 27], miekko: 1.6 }),
    w('przeciwskrawek', [[-2, 30], [6, 24], [16, 26], [19, 35], [10, 40], [1, 38]], '#EDBDA1', { w: [9, 32], miekko: 1.6 }),
    // płatek
    w('platek-malzowiny', [[-26, 46], [-14, 44], [2, 46], [20, 48], [26, 56], [13, 68], [7, 81], [-6, 88], [-19, 82], [-26, 66]], '#EEBEA6', { w: [-7, 66], miekko: 3.5 }),
    w('guzek-malzowiny', elipsa(46, -44, 3.4, 4.6, -35), '#EDBDA1', { w: [46, -44], miekko: 1.2 }),
  ],
  wierzch: [['pasma', RAB.slice(2, 11).map(([x, y]) => [x * .96 + .6, y * .96]), { szer: 3, ile: 4, sila: .5, kol: '#B8735C' }], ['pasma', [[12, 37], [21, 24], [26, 4], [27, -14], [22, -26], [6, -31], [-12, -34]], { szer: 3, ile: 3, sila: .5, kol: '#B8735C' }],
    ['pasma', RAB.slice(3, 9).map(([x, y]) => [x * 1.03, y * 1.03 - 1]), { szer: 4, ile: 4, sila: .45, kol: '#FFE4D2' }]],
  drogi: {},
});
