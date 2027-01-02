// Dwie drogi z gałki bladej schodzą się w polu H (t. IV, s. 342–344, 379–381)
import { polaczenia } from '../rdzen/klocki.js';
import NISKOWZGORZE from '../plytki/niskowzgorze-warstwy.js';

export default polaczenia({
  id: 's-pola-forela', rodzina: 'droga', tytul: 'Pola Forela', la: null, temat: ['pole-h-forela'],
  plansza: { plytka: NISKOWZGORZE() }, gdzie: { 'jadro-brzuszne-przednie': [22, -62, [26, 14], 4] }, tory: { 'petla-soczewkowa': [[120, 38], [92, 68], [40, 88], [-20, 78], [-48, 44]], 'torebka-wewnetrzna': [[88, 14]], 'peczek-soczewkowy': [[44, 9], [0, 10]], 'peczek-wzgorzowy': [[-28, -13], [10, -15], [36, -20]] },
  uklad: `
    jadro-brzuszne-przednie | |
    peczek-wzgorzowy | | warstwa-niepewna
    pole-h-forela | peczek-soczewkowy | jadro-niskowzgorzowe
    | torebka-wewnetrzna |
    petla-soczewkowa | |
    | galka-blada |
  `,
  polaczenia: `
    galka-blada -> petla-soczewkowa [z3 x3]
    petla-soczewkowa -> pole-h-forela [z3 x3]
    galka-blada -> torebka-wewnetrzna [z4 x3]
    torebka-wewnetrzna -> peczek-soczewkowy [z4 x3]
    peczek-soczewkowy -> pole-h-forela [z4 x3]
    pole-h-forela -> peczek-wzgorzowy [z3 x4]
    peczek-wzgorzowy -> jadro-brzuszne-przednie [z3 x4]
  `,
});
