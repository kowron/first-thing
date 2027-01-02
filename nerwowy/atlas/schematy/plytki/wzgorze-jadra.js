// Wzgórze (prawe) w powiększeniu: widok z góry (przód u góry, przyśrodek po lewej) i przekrój czołowy.
// Układ blaszki rdzennej wewnętrznej w kształcie Y, zewnętrznej i grup jąder porównany z opisem w podręczniku (t. IV, s. 272–275);
// granice orientacyjne, ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

const Y_ = [pas([[-4, -30], [-22, -58], [-30, -84]], [7, 6, 5]), pas([[-4, -30], [16, -56], [20, -86]], [7, 6, 5]), pas([[-4, -32], [-6, 4], [2, 36], [-22, 60], [-48, 62]], [7, 8, 8, 6, 5])];
export const BLASZKA = Y_;
export default przod => (przod ? podklad({
  id: 'wzgorze-jadra-przod', nazwa: 'Wzgórze w przekroju', poziom: 'przekrój czołowy', la: 'thalamus', str: '272–275', bezOdbicia: 1,
  pole: [-86, -72, 96, 72], malarz: { okno: 5, naczynka: 0.4 },
  pola: [
    ['komora-trzecia', 'jama', [[-82, -66], [-70, -58], [-68, -10], [-70, 40], [-76, 66], [-84, 66]], { w: [-76, 20] }],
    ['torebka-wewnetrzna', 'bi', pas([[70, -62], [84, -20], [72, 30], [46, 66]], [20, 24, 24, 20]), { w: [80, -10], wl: 'wzdluz' }],
    ['jadro-siatkowate-wzgorza', 'sz2', pas([[36, -58], [62, -30], [66, 2], [50, 34], [30, 50]], [6, 8, 8, 8, 5]), { w: [66, -2] }],
    ['blaszka-rdzenna-zewnetrzna-wzgorza', 'bi', pas([[30, -56], [54, -28], [58, 2], [44, 30], [26, 44]], [4, 5, 5, 5, 3]), { w: [57, -10] }],
    ['wzgorze', 'sz', [[-64, -46], [-34, -60], [8, -62], [34, -52], [50, -28], [54, 2], [42, 26], [20, 42], [-20, 46], [-58, 34], [-66, 0]], { w: [-50, 36] }],
    ['jadra-boczne-wzgorza', 'sz', [[4, -30], [14, -54], [32, -50], [50, -26], [52, 2], [40, 26], [20, 40], [-4, 40], [-8, 8]], { w: [28, -4] }],
    ['jadro-przysrodkowe-wzgorza', 'sz2', [[-52, -36], [-32, -42], [-12, -30], [-16, 4], [-14, 36], [-40, 34], [-56, 14], [-58, -14]], { w: [-36, -8] }],
    ['jadra-przednie-wzgorza', 'sz2', [[-30, -58], [-6, -62], [8, -58], [2, -44], [-8, -36], [-24, -46]], { w: [-10, -52] }],
    ['blaszka-rdzenna-wewnetrzna-wzgorza', 'bi', pas([[-6, -32], [-10, -4], [-10, 20], [-8, 42]], [6, 6, 6, 5]), { w: [-9, 14] }],
    [0, 'bi', pas([[-6, -32], [-18, -44], [-34, -52]], [6, 5, 4])], [0, 'bi', pas([[-6, -32], [2, -46], [12, -56]], [6, 5, 4])],
    ['jadro-srodkowo-posrodkowe', 'sz2', elipsa(-10, 10, 9, 8), { w: [-10, 10], brzeg: ['#7A5560', 1.2, .6] }],
    ['jadra-srodblaszkowe', 'sz2', elipsa(-8, -16, 4, 6), { w: [-8, -16] }],
    ['istota-szara-srodkowa-wzgorza', 'pk', pas([[-64, -42], [-66, 0], [-58, 30]], [6, 8, 6]), { w: [-63, -26] }],
    ['jadra-posrodkowe-wzgorza', 'sz2', elipsa(-64, 12, 4.5, 12), { w: [-64, 10] }],
    ['zrost-miedzywzgorzowy', 'sz', [[-86, -16], [-66, -20], [-66, 2], [-86, -2]], { w: [-76, -10] }],
  ],
}) : podklad({
  id: 'wzgorze-jadra-gora', nazwa: 'Wzgórze z góry', poziom: 'widok z góry, przód u góry', la: 'thalamus', str: '272–275', bezOdbicia: 1,
  pole: [-86, -106, 86, 118], malarz: { okno: 5, naczynka: 0.4 },
  pola: [
    ['jadro-siatkowate-wzgorza', 'sz2', pas([[34, -86], [56, -48], [66, -4], [64, 40], [48, 72]], [5, 9, 10, 10, 6]), { w: [64, -12] }],
    ['blaszka-rdzenna-zewnetrzna-wzgorza', 'bi', pas([[30, -84], [48, -48], [56, -6], [54, 36], [40, 68]], [3, 5, 5, 5, 3]), { w: [55, 14] }],
    ['wzgorze', 'sz', [[-40, -88], [-10, -100], [22, -94], [42, -66], [52, -24], [52, 26], [38, 66], [8, 84], [-24, 90], [-50, 78], [-56, 30], [-54, -40]], { w: [-44, 36] }],
    ['jadra-boczne-wzgorza', 'sz', [[22, -88], [40, -64], [50, -24], [50, 26], [36, 56], [6, 34], [-2, 0], [0, -28], [18, -56]], { w: [30, -10] }],
    ['jadro-przysrodkowe-wzgorza', 'sz2', [[-32, -76], [-22, -58], [-6, -32], [-10, 4], [0, 34], [-22, 56], [-44, 58], [-50, 26], [-48, -40]], { w: [-30, -8] }],
    ['jadra-przednie-wzgorza', 'sz2', [[-24, -88], [-6, -98], [14, -90], [14, -62], [-4, -38], [-22, -62]], { w: [-4, -74] }],
    ['jadra-poduszki', 'sz2', [[-46, 66], [-22, 62], [4, 38], [34, 60], [8, 82], [-24, 88], [-44, 80]], { w: [-12, 74] }],
    ...Y_.slice(0, 2).map(k => [0, 'bi', k]),
    ['blaszka-rdzenna-wewnetrzna-wzgorza', 'bi', Y_[2], { w: [-6, -8] }],
    ['jadro-srodkowo-posrodkowe', 'sz2', elipsa(-2, 30, 10, 12), { w: [-2, 30], brzeg: ['#7A5560', 1.2, .6] }],
    ['jadra-srodblaszkowe', 'sz2', elipsa(-5.5, -12, 3, 9), { w: [-5.5, -14] }],
    ['jadro-ciala-kolankowatego-przysrodkowego', 'sz', elipsa(0, 101, 13, 11), { w: [0, 101], brzeg: ['#7A5560', 1, .5] }],
    ['jadra-ciala-kolankowatego-bocznego', 'sz', elipsa(34, 90, 16, 12, -30), { w: [34, 90], brzeg: ['#7A5560', 1, .5] }],
    ['jadra-posrodkowe-wzgorza', 'sz2', pas([[-52, -34], [-55, 4], [-52, 40]], [4, 7, 4]), { w: [-54, -8] }],
  ],
}));
