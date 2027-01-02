// Dwie pętle schodzące się w korze ruchowej (t. IV, s. 327–332, 379–381)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-wzgorze-ruch', rodzina: 'droga', tytul: 'Ruch przez wzgórze', la: null, temat: ['jadro-brzuszne-przednie', 'jadro-brzuszne-posrednie'],
  plansza: 'polkula', strona: { 'jadro-zebate': 1 }, gdzie: { 'jadro-brzuszne-przednie': [8.6, -11, 18, [3.2, 3, 3.2]], 'jadro-brzuszne-posrednie': [14.4, -18, 10.6, [3.4, 3, 3.4]] }, tory: { 'droga-mozdzkowo-wzgorzowa': [[9.4, -50, -23], [6.4, -42, -16], [0, -31, -10.5], [-5, -26, -3]] },
  uklad: `
    kora-przedruchowa | | kora-ruchowa
    jadro-brzuszne-przednie | | jadro-brzuszne-posrednie
    peczek-wzgorzowy | |
    petla-soczewkowa | peczek-soczewkowy |
    galka-blada | | jadro-zebate
    prazkowie | |
  `,
  polaczenia: `
    prazkowie -> galka-blada [z2 x3]
    galka-blada -> petla-soczewkowa [z3 x3]
    galka-blada -> peczek-soczewkowy [z3 x3]
    petla-soczewkowa -> peczek-wzgorzowy [z3 x3]
    peczek-soczewkowy -> peczek-wzgorzowy [z3 x3]
    peczek-wzgorzowy -> jadro-brzuszne-przednie [z3 x3]
    jadro-brzuszne-przednie -> kora-przedruchowa [z3 x3]
    jadro-zebate -> jadro-brzuszne-posrednie : droga-mozdzkowo-wzgorzowa [z5 x3 1]
    jadro-brzuszne-posrednie -> kora-ruchowa [z5 x3]
  `,
});
