// Jądra podwzgórza w powiększeniu: połowa przekroju czołowego przez guz popielaty (przyśrodek po lewej, komora trzecia jako szpara).
// Układ i nazwy jąder porównane z opisem w podręczniku (t. IV, s. 287, 290); wielkość i granice orientacyjne, ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

const B = { brzeg: ['#7A5560', 1, .5] };

export default podklad({
  id: 'podwzgorze-jadra', nazwa: 'Jądra podwzgórza', poziom: 'przekrój czołowy przez guz popielaty', la: 'hypothalamus', str: '287, 290', bezOdbicia: 1,
  pole: [-14, -72, 134, 92], malarz: { okno: 4, naczynka: 0.4 },
  pola: [
    [0, 'pk', [[4, -66], [50, -68], [96, -60], [128, -34], [130, 16], [106, 52], [74, 62], [40, 70], [14, 80], [4, 72], [6, 40], [4, 0]]],
    ['komora-trzecia', 'jama', [[-12, -70], [2, -68], [4, -20], [2, 30], [5, 62], [2, 76], [-6, 66], [-12, 40]], { w: [-5, -36] }],
    ['torebka-wewnetrzna', 'bi', pas([[58, -64], [80, -38], [88, -8], [84, 22], [72, 44]], [16, 18, 18, 16, 10]), { w: [84, -22], wl: 'wzdluz' }],
    ['galka-blada', 'sz', [[98, -46], [124, -28], [126, 12], [108, 40], [96, 22], [102, -8]], { w: [112, -6] }],
    ['wzgorze', 'sz', [[6, -66], [40, -68], [62, -58], [54, -44], [26, -40], [6, -46]], { w: [34, -55] }],
    ['jadro-przykomorowe', 'sz2', elipsa(13, -22, 6, 17), { ...B, w: [13, -24] }],
    ['jadro-grzbietowo-przysrodkowe', 'sz2', elipsa(19, 8, 11, 10), { ...B, w: [19, 8] }],
    ['jadro-brzuszno-przysrodkowe', 'sz2', elipsa(20, 34, 12, 12), { ...B, w: [20, 34] }],
    ['jadro-lejka', 'sz2', elipsa(11, 57, 6, 9), { ...B, w: [11, 57] }],
    ['czesc-ukryta-slupa-sklepienia', 'bi', elipsa(37, 4, 6.5, 6.5), { ...B, w: [37, 4] }],
    ['pole-boczne-podwzgorza', 'sz', elipsa(56, -6, 14, 22, 8), { w: [58, -12] }],
    ['jadra-boczne-guza', 'sz2', elipsa(40, 50, 9, 7), { ...B, w: [40, 50] }],
    ['jadro-guzowo-suteczkowe', 'sz2', elipsa(28, 62, 9, 6.5), { ...B, w: [28, 62] }],
    ['pasmo-wzrokowe', 'nerw', elipsa(70, 40, 18, 9, -24), { w: [74, 39] }],
    ['jadro-nadwzrokowe', 'sz2', pas([[50, 34], [62, 24], [76, 22]], [6, 9, 6]), { ...B, w: [62, 25] }],
  ],
});
