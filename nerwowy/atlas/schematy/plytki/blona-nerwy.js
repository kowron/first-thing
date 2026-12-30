// Błona bębenkowa od strony przewodu (prawa, przód po lewej) w pierścieniu skóry przewodu. Własny rysunek; rękojeść młoteczka, część wiotka
// i stożek świetlny według opisu błony bębenkowej w Bochenku (t. V); ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

export default podklad({
  id: 'blona-nerwy', nazwa: 'Błona bębenkowa', poziom: 'od strony przewodu słuchowego', la: 'membrana tympani', str: 't. V', bezOdbicia: 1, pole: [-60, -62, 60, 62], malarz: { okno: 4, naczynka: 0 },
  pola: [
    [0, 'skora', elipsa(0, 0, 54, 56), { kol: '#DFA894', miekko: 1.6 }], [0, 'skora', elipsa(1, 2, 42, 45, -8), { kol: '#C98B7C', brzeg: null, miekko: 3 }],
    ['blona-bebenkowa', 'miekka', elipsa(1, 3, 36, 39, -10), { kol: '#D9C8C4', w: [-14, 18] }],
    [0, 'sluz', [[-10, -34], [2, -36], [10, -32], [3, -24]], { kol: '#D7A9A2', brzeg: null }],
    [0, 'kosc', pas([[3, -26], [0, -12], [-3, 4]], [4.6, 4, 3]), { kol: '#EDE1C8', miekko: .6 }], [0, 'kosc', elipsa(3.5, -27, 4, 3.6), { kol: '#EFE4CC' }],
    [0, 'ciecz', [[-3, 6], [-24, 26], [-12, 33]], { kol: '#F6F0EC', brzeg: null, miekko: 2.4 }],
  ],
  wierzch: [['pasma', [[-30, -16], [-12, -6], [-3, 4]], { szer: 9, ile: 5, sila: .25, kol: '#EFE6E2' }], ['pasma', [[30, -10], [14, -2], [-3, 4]], { szer: 9, ile: 5, sila: .25, kol: '#EFE6E2' }], ['pasma', [[6, 40], [1, 22], [-3, 4]], { szer: 9, ile: 5, sila: .25, kol: '#EFE6E2' }]],
  drogi: {},
});
