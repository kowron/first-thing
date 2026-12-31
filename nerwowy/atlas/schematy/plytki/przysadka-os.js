// Przysadka w przekroju strzałkowym w powiększeniu (przód po lewej): płat przedni z częścią główną, pośrednią i guzową, płat tylny,
// szypuła z lejkiem, guz popielaty i dno komory trzeciej, siodło tureckie, przepona siodła, skrzyżowanie wzrokowe, ciało suteczkowate.
// Sąsiedztwo porównane z opisem w podręczniku (t. IV, s. 264–265); budowa płatów z wiedzy ogólnej, wielkości przybliżone.
import { podklad, pas, elipsa } from '../rdzen/klocki.js';

export default podklad({
  id: 'przysadka-os', nazwa: 'Przysadka', poziom: 'przekrój strzałkowy, przód po lewej', la: 'hypophysis', str: 't. IV, s. 264–265', bezOdbicia: 1,
  pole: [-96, -92, 96, 90], malarz: { okno: 4, naczynka: .2 },
  pola: [
    // kość: trzon klinowy z siodłem i zatoką klinową
    [0, 'kosc', [[-96, -2], [-74, -4], [-62, 8], [-56, 34], [-34, 56], [0, 64], [34, 56], [52, 32], [56, 4], [70, -6], [96, 30], [96, 90], [-96, 90]], {}],
    [0, 'jama', [[-60, 70], [-34, 66], [-12, 76], [-16, 86], [-52, 86]], {}],
    // podwzgórze z dnem komory trzeciej
    [0, 'kora', [[-70, -92], [80, -92], [84, -70], [60, -58], [44, -60], [22, -48], [8, -40], [-12, -52], [-36, -62], [-70, -66]], { w: [50, -78] }],
    [0, 'jama', [[-30, -92], [30, -92], [18, -70], [4, -52], [-2, -44], [-8, -56], [-20, -74]], {}],
    // skrzyżowanie wzrokowe i ciało suteczkowate
    [0, 'wlokno', elipsa(-42, -56, 15, 10, -18), {}],
    [0, 'kora', elipsa(52, -58, 14, 13), { kol: '#CFA596', brzeg: ['#8A5F55', 1, .8] }],
    // płat przedni
    [0, 'gruczol', [[-6, -10], [-30, -8], [-48, 4], [-50, 24], [-36, 44], [-12, 52], [6, 46], [2, 30], [0, 10]], {}],
    [0, 'gruczol', [[2, -8], [6, 8], [8, 30], [12, 46], [8, 48], [1, 32], [-2, 10], [-5, -9]], { kol: '#C98F7E' }],
    [0, 'gruczol', pas([[-10, -8], [-9, -22], [-3, -36], [4, -42]], [9, 7, 6, 5]), { kol: '#D9A594' }],
    // płat tylny z szypułą i lejkiem
    [0, 'zwoj', [[10, -6], [28, -6], [42, 8], [42, 30], [30, 46], [14, 48], [10, 30], [7, 8]], { kol: '#E3C7A6' }],
    [0, 'zwoj', pas([[3, -44], [6, -28], [10, -14], [20, -2]], [10, 8, 9, 13]), { kol: '#E3C7A6' }],
    [0, 'jama', pas([[1, -46], [4, -34], [6, -26]], [5, 2.6, .8]), {}],
    // przepona siodła (dwie blaszki z otworem na szypułę)
    [0, 'opona', pas([[-72, -8], [-46, -14], [-22, -18], [-13, -19]], [5, 4.4, 4, 2.6]), { wl: 0 }],
    [0, 'opona', pas([[16, -19], [34, -18], [52, -12], [68, -10]], [2.6, 4, 4.4, 5]), {}],
  ],
});
