// Ściana przyśrodkowa jamy bębenkowej (błona zdjęta): wzgórek ze splotem bębenkowym; z boku nerw przedsionkowo-ślimakowy w przewodzie słuchowym
// wewnętrznym. Własny rysunek, schematyczny; skład splotu według podręcznika (t. V, s. 222–223).
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

const n = (p, s) => pas(p, s);
export default podklad({
  id: 'sciana-bebenkowa-splot', nazwa: 'Ściana przyśrodkowa jamy bębenkowej', poziom: 'błona bębenkowa zdjęta', la: null, str: '222–223', bezOdbicia: 1, pole: [-72, -66, 92, 70], malarz: { okno: 4, naczynka: 0 },
  pola: [
    [0, 'gabczasta', [[-70, -58], [-10, -66], [56, -56], [62, 0], [52, 62], [-20, 68], [-70, 48]], { miekko: 1.4 }],
    ['jama-bebenkowa', 'sluz', [[-52, -44], [-4, -54], [38, -44], [46, -2], [36, 44], [-12, 52], [-52, 34], [-60, -6]], { kol: '#D99A92', w: [-44, -24] }],
    [0, 'sluz', elipsa(-4, 6, 27, 22, -12), { kol: '#E7B1A6', miekko: 6, brzeg: null }],
    [0, 'swiatlo', elipsa(14, -22, 7, 5, 10)], [0, 'swiatlo', elipsa(18, 27, 7, 8, -20)],
    ['trabka-sluchowa', 'swiatlo', elipsa(-48, -26, 8, 10, 30), { w: [-49, -27] }],
    ['splot-bebenkowy', 'nerw', [n([[0, 34], [-4, 18], [-2, 4], [2, -8], [-2, -30]], [3.4, 3, 2.6, 2.4, 2]), n([[-4, 18], [-18, 8], [-30, -8], [-42, -20]], [2, 1.8, 1.4, 1]), n([[-2, 4], [14, 2], [28, 10]], [2, 1.4, 1]), n([[-18, 8], [-10, -6], [2, -8]], [1.4, 1.2, 1]), n([[2, -8], [18, -6], [30, -18]], [1.8, 1.2, .9]), n([[-4, 18], [10, 16], [14, 2]], [1.4, 1.2, 1])], { w: [-19, 8] }],
    ['galaz-laczaca-nerwu-twarzowego-ze-splotem-bebenkowym', 'nerw', n([[24, -62], [16, -40], [2, -8]], [2.2, 1.8, 1.4]), { w: [20, -48], cienkie: 1 }],
    ['nerw-bebenkowy', 'nerw', n([[4, 70], [2, 52], [0, 34]], [5.4, 4.4, 3.6]), { w: [2, 55] }],
    ['nerwy-szyjno-bebenkowe', 'nerw', n([[-58, 52], [-36, 30], [-18, 8]], [2.8, 2, 1.6]), { w: [-40, 35], cienkie: 1 }],
    ['nerw-skalisty-mniejszy', 'nerw', n([[-2, -30], [-8, -48], [-22, -66]], [2.6, 2.8, 3]), { w: [-10, -52] }],
    ['nerw-miesnia-napinacza-blony-bebenkowej', 'nerw', n([[-58, -54], [-52, -44], [-48, -38]], [2.4, 2, 1.6]), { w: [-54, -47], cienkie: 1 }],
    [0, 'kosc', [[58, -18], [92, -26], [92, 14], [60, 18]], { kol: '#E9DCC4' }],
    ['nerw-przedsionkowo-slimakowy', 'nerw', [n([[92, -6], [70, -6], [52, -10]], [15, 13, 8]), n([[68, -5], [54, 8]], [6, 4])], { w: [78, -6] }],
  ],
  drogi: {},
});
