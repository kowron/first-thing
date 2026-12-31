// Małżowina odchylona, widziana od strony głowy (przód po prawej): mięsień poprzeczny i skośny, odcięte przyczepy mięśni usznych i trzech więzadeł oraz więzadło pierścieniowate dookoła przewodu.
// Własny rysunek; sprawdzone z opisem (t. V, s. 392–394). Długość odciętych kikutów umowna.
import { elipsa, pas, pierscien, podklad } from '../rdzen/klocki.js';
import { tyl } from './_chrzastka-ucha.js';
const M = (id, k, L, o = {}) => [id, 'miesien', k, { wl: { linie: L }, wys: 1.2, brzeg: ['#7A3A30', .5, .4], ...o }];
export default podklad({
  id: 'miesnie-ucha-tyl', nazwa: 'Mięśnie małżowiny', poziom: 'od strony głowy', la: null, str: 't. V, s. 392–394', bezOdbicia: 1, pole: [-84, -126, 92, 104], malarz: { naczynka: 0 },
  pola: [
    M(0, [[-26, -122], [14, -124], [2, -62], [-12, -58]], [[[-24, -122], [-10, -60]], [[12, -124], [0, -62]]], {}), ...tyl.map(q => (['mostek-ucha', 'kolec-obrabka'].includes(q[0]) ? q : [0, ...q.slice(1)])),
    M('miesien-uszny-gorny', [[-15, -84], [6, -84], [2, -54], [-12, -50]], [[[-13, -84], [-10, -52]], [[4, -84], [0, -54]]], { w: [-5, -76] }), M('miesien-uszny-tylny', [[-20, 0], [-12, -2], [22, 8], [22, 20], [-10, 17], [-19, 14]], [[[-18, 6], [22, 13]]], { w: [4, 9] }), M('miesien-uszny-przedni', [[34, -28], [44, -26], [78, -44], [80, -32], [46, -17], [36, -17]], [[[38, -22], [80, -38]]], { w: [62, -32] }),
    ['wiezadlo-uszne-gorne', 'sciegno', pas([[14, -100], [6, -74], [-2, -44], [-6, -24]], [6, 6, 6, 9]), { w: [12, -92], wys: 1.6 }], ['wiezadlo-uszne-tylne', 'sciegno', pas([[-15, 24], [4, 26], [24, 30]], [9, 7, 7]), { w: [-6, 25], wys: 1.6 }], ['wiezadlo-uszne-przednie', 'sciegno', pas([[40, -14], [56, -8], [82, -6]], [7, 6, 7]), { w: [70, -7], wys: 1.6 }],
    ['wiezadlo-pierscieniowate-przewodu-sluchowego-zewnetrznego', 'sciegno', pierscien(24, 24, 15, 21), { od: 1, w: [38, 39], kol: '#EFE3CF', wys: 2.2, wl: 'wzdluz', brzeg: ['#8C7352', .6, .5] }], [0, 'jama', elipsa(24, 24, 12, 15, 10), { kol: '#54403D' }],
    M('miesien-poprzeczny-malzowiny', [-10, -3, 4, 11, 18, 25].map(y => pas([[-21, y + 1], [-32, y], [-43, y - 3]], [4, 5.4, 4])), [[[-20, 8], [-44, 4]]], { od: 1, w: [-32, 11] }), M('miesien-skosny-malzowiny', [pas([[-10, -26], [-15, -36], [-19, -47]], [4, 5.4, 4]), pas([[-3, -26], [-8, -37], [-11, -48]], [4, 5.4, 4]), pas([[-18, -24], [-23, -34], [-27, -44]], [4, 5, 4])], [[[-8, -26], [-16, -48]]], { od: 1, w: [-15, -36] }),
  ],
});
