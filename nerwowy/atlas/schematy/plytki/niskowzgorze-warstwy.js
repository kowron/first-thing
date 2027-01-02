// Niskowzgórze w powiększeniu (przekrój czołowy, przyśrodek po lewej): od góry wzgórze, pęczek wzgórzowy, warstwa niepewna, pęczek soczewkowy
// i jądro niskowzgórzowe; z tyłu jego miejsce zajmuje istota czarna, a przyśrodkowo jądro czerwienne.
// Kolejność warstw porównana z opisem w podręczniku (t. IV, s. 297); kształty z wiedzy ogólnej, ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

export default tyl => podklad({
  id: tyl ? 'niskowzgorze-tyl' : 'niskowzgorze-przod', nazwa: 'Niskowzgórze', poziom: tyl ? 'poziom tylny' : 'poziom przedni', la: 'subthalamus', str: '297', bezOdbicia: 1,
  pole: [-112, -92, 140, 108], malarz: { okno: 4, naczynka: 0.4 },
  pola: [
    [0, 'pk', [[-100, -90], [40, -92], [104, -88], [136, -60], [138, 30], [112, 76], [70, 100], [0, 108], [-60, 100], [-100, 92], [-96, 0]]],
    ['komora-trzecia', 'jama', [[-110, -88], [-96, -80], [-92, -20], [-94, 40], [-100, 96], [-110, 96]], { w: [-101, 0] }],
    ['podwzgorze', 'pk', [[-94, -30], [-66, -22], [-48, 0], [-44, 36], [-56, 70], [-94, 92], [-92, 40]], { w: [-74, 34] }],
    ['wzgorze', 'sz', [[-90, -84], [-30, -90], [40, -84], [70, -62], [68, -34], [30, -22], [-30, -18], [-66, -24], [-90, -36]], { w: [-30, -58] }],
    ['torebka-wewnetrzna', 'bi', pas([[20, 88], [56, 66], [80, 28], [92, -20], [96, -84]], [28, 32, 30, 28, 30]), { w: [90, -10], wl: 'wzdluz' }],
    ['odnogi-mozgu', 'bi', [[-40, 62], [2, 66], [30, 66], [46, 70], [28, 96], [-4, 104], [-34, 92]], { w: [-6, 86] }],
    ['galka-blada', 'sz', [[106, -52], [134, -40], [136, 20], [112, 44], [104, 20], [112, -16]], { w: [122, -4] }],
    ['pole-h-forela', 'bi', [[-64, -20], [-36, -18], [-26, -6], [-30, 24], [-48, 30], [-52, 4]], { w: [-44, -2] }],
    ['peczek-wzgorzowy', 'bi', pas([[-40, -12], [-4, -15], [30, -16], [66, -28]], [11, 11, 11, 9]), { w: [10, -15], wl: 'wzdluz' }],
    ['warstwa-niepewna', 'sz2', pas([[-28, -1], [0, -3], [32, -3], [68, -18]], [9, 10, 9, 6]), { w: [6, -3] }],
    ['peczek-soczewkowy', 'bi', pas([[-32, 12], [-2, 9], [34, 10], [80, -4]], [11, 11, 11, 9]), { w: [16, 10], wl: 'wzdluz' }],
    ...(tyl ? [
      ['istota-czarna', 'ci', pas([[-30, 54], [-6, 46], [20, 48], [44, 56], [62, 56]], [8, 20, 22, 16, 8]), { w: [28, 50] }],
      ['jadro-czerwienne', 'rubin', elipsa(-32, 34, 22, 19), { w: [-32, 34] }],
    ] : [
      ['jadro-niskowzgorzowe', 'sz2', [[-18, 34], [2, 20], [34, 19], [60, 28], [48, 46], [20, 54], [-4, 50]], { w: [22, 36], brzeg: ['#8E5A55', 1.2, .6] }],
    ]),
  ],
});
