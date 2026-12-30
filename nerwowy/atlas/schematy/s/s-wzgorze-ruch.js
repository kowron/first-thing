// Dwie pętle schodzące się w korze ruchowej (t. IV, s. 327–332, 379–381)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-wzgorze-ruch', rodzina: 'droga', tytul: 'Ruch przez wzgórze', la: null, temat: ['jadro-brzuszne-przednie', 'jadro-brzuszne-posrednie'],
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
