// Naczynia opony miękkiej w powiększeniu: płyn jamy podpajęczynówkowej omywa żyłki i włośniczki biegnące w oponie miękkiej.
// Droga odpływu porównana z opisem w podręczniku (t. IV, s. 467); rysunek schematyczny z wiedzy ogólnej.
import { podklad, pas, elipsa } from '../rdzen/klocki.js';

export default podklad({
  id: 'opona-miekka-naczynia', nazwa: 'Naczynia opony miękkiej', poziom: 'w powiększeniu', la: 'pia mater', str: '467', bezOdbicia: 1,
  pole: [-56, -54, 56, 56], malarz: { okno: 3, naczynka: 0.4 },
  pola: [
    ['jama-podpajeczynowkowa', 'plyn', [[-54, -40], [54, -40], [54, 4], [-54, 4]], { w: [-38, -30] }],
    [0, 'opona', pas([[-54, -46], [0, -44], [54, -46]], [8, 8, 8])],
    [0, 'sz', [[-54, 18], [54, 18], [54, 54], [-54, 54]]],
    ['opona-miekka', 'opona', [[-54, 2], [-20, 0], [18, 4], [54, 1], [54, 20], [20, 22], [-20, 19], [-54, 21]], { w: [40, 12] }],
    [0, 'zyl', pas([[-54, 10], [-24, 7], [0, 11], [26, 8], [54, 11]], [10, 11, 12, 11, 10])],
    [0, 'tet', elipsa(-36, -12, 7, 7)], [0, 'jama', elipsa(-36, -12, 3.4, 3.4)],
    ...[[[-24, 7], [-22, -8], [-10, -14], [0, -4], [2, 8]], [[20, 9], [18, -6], [28, -16], [38, -8], [40, 8]], [[-36, -5], [-30, 4], [-18, -2]]].map(k => [0, 'zyl', pas(k, k.map(() => 3)), { cienkie: 1 }]),
  ],
});
