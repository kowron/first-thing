// Gdzie na kolejnych stacjach leżą ćwiartki i plamka (t. IV, s. 399–408)
import { polaczenia } from '../rdzen/klocki.js';
import OKO from '../plytki/galka-oczna.js';

export default polaczenia({
  id: 's-droga-wzrokowa-odwzorowanie', rodzina: 'droga', tytul: 'Ćwiartki siatkówki w drodze', la: null, temat: ['droga-wzrokowa'],
  plansza: { na: 'gora', wstawki: [{ p: OKO, u: -31, v: -45, sk: .12, obrot: 90, odbij: 1, dla: [] }] }, gdzie: { 'plamka-zolta': [32, 34.4, 0, [1.4, 1, 1]], 'cwiartki-siatkowki': [39.4, 38, 0, [1.6, 2.4, 1], 0], '~a': [2, 26, 0], '~b': [2, -20, 0], '~c': [34, -98, 0], 'bruzda-ostrogowa': [3, -97, 0, 0] },
  uklad: `
    plamka-zolta | cwiartki-siatkowki |
    | nerw-wzrokowy | ~a = plamka z boku, / dalej w środku
    | pasmo-wzrokowe |
    | cialo-kolankowate-boczne | ~b = plamka w środku, / góra przyśrodkowo
    | promienistosc-wzrokowa |
    | kora-wzrokowa | ~c = góra nad bruzdą, / dół pod nią
    | bruzda-ostrogowa |
  `,
  polaczenia: `
    plamka-zolta -> nerw-wzrokowy : peczek-plamkowo-brodawkowy [z5 x3 1]
    cwiartki-siatkowki -> nerw-wzrokowy [czucie x3]
    nerw-wzrokowy -> pasmo-wzrokowe [czucie x3]
    pasmo-wzrokowe -> cialo-kolankowate-boczne [czucie x3]
    cialo-kolankowate-boczne -> promienistosc-wzrokowa [czucie x3]
    promienistosc-wzrokowa -> kora-wzrokowa [czucie x3]
    kora-wzrokowa - bruzda-ostrogowa [am x1]
  `,
});
