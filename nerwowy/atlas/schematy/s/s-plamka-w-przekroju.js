// Dołek środkowy w przekroju – dlaczego widzi najostrzej (t. V, s. 526–534)
import { narzad, elipsa, pas } from '../rdzen/klocki.js';
import dolek, { dno } from '../plytki/siatkowka-dolek.js';

const Y = dno();
export default narzad({
  id: 's-plamka-w-przekroju', tytul: 'Dołek środkowy w przekroju', la: 'macula lutea', temat: ['plamka-zolta'],
  podklad: dolek,
  pola: [
    ['dolek-srodkowy', 0, elipsa(0, Y + 6, 26, 7), { w: [0, Y + 6] }],
    ['doleczek', 0, elipsa(0, Y - 2, 7, 5), { w: [0, Y - 2] }],
    ['plamka-zolta', 'pw', pas([[-84, Y + 62], [-40, Y + 66], [0, Y + 66], [40, Y + 66], [84, Y + 62]], [4, 5, 5, 5, 4]), { w: [44, Y + 66] }],
    ['os-widzenia', 'n1', pas([[0, Y + 72], [0, Y + 16]], [2, 2]), { w: [0, Y + 40], cienkie: 1 }],
  ],
});
