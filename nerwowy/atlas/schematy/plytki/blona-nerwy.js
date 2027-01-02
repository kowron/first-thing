// Błona bębenkowa od strony przewodu (lewa, przód po lewej) w pierścieniu skóry przewodu. Własny rysunek; bieg rękojeści młoteczka, pępek, część wiotka
// i stożek świetlny porównane z opisem w podręczniku (t. V, s. 401–402); ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

export default podklad({
  id: 'blona-nerwy', nazwa: 'Błona bębenkowa', poziom: 'od strony przewodu słuchowego', la: 'membrana tympani', str: '401–402', bezOdbicia: 1, pole: [-60, -62, 60, 62], malarz: { okno: 4, naczynka: 0 },
  pola: [
    [0, 'skora', elipsa(0, 0, 54, 56), { kol: '#DFA894', miekko: 1.6 }], [0, 'skora', elipsa(1, 2, 42, 45, -8), { kol: '#C98B7C', brzeg: null, miekko: 3 }],
    ['blona-bebenkowa', 'miekka', elipsa(1, 3, 36, 39, -10), { kol: '#D9C8C4', w: [-14, 18] }],
    [0, 'sluz', [[-24, -31], [-14, -36], [-2, -34], [-12, -25]], { kol: '#D7A9A2', brzeg: null }],
    [0, 'kosc', pas([[-13, -26], [-8, -10], [-3, 6]], [4.6, 4, 3]), { kol: '#EDE1C8', miekko: .6 }], [0, 'kosc', elipsa(-13.5, -27, 4, 3.6), { kol: '#EFE4CC' }],
    [0, 'ciecz', [[-3, 6], [-24, 26], [-12, 33]], { kol: '#F6F0EC', brzeg: null, miekko: 2.4 }],
  ],
  wierzch: [['pasma', [[-32, -10], [-16, -1], [-3, 6]], { szer: 9, ile: 5, sila: .25, kol: '#EFE6E2' }], ['pasma', [[30, -14], [14, -2], [-3, 6]], { szer: 9, ile: 5, sila: .25, kol: '#EFE6E2' }], ['pasma', [[6, 40], [1, 22], [-3, 6]], { szer: 9, ile: 5, sila: .25, kol: '#EFE6E2' }]],
  drogi: {},
});
