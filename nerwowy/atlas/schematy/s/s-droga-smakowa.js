// Droga smakowa – trzy zwoje, pasmo samotne, wzgórze po drugiej stronie, kora (t. IV, s. 177–178, 411–412; t. V, s. 212, 221, 227)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-droga-smakowa', rodzina: 'droga', tytul: 'Droga smakowa', la: null, temat: ['droga-smakowa'],
  plansza: 'tyl', kadr: [-96, 62], obrys: ['jadro-brzuszne-tylno-przysrodkowe'], strona: { 'jadro-lukowate-dodatkowe': 1, 'kora-smakowa': 1 }, gdzie: { 'kubki-smakowe': [56, -10, -88, [3, 3, 1.6]], 'struna-bebenkowa': [50, -20, -66], 'nerw-jezykowo-gardlowy': [42, -20, -76], 'nerw-bledny': [34, -20, -86], 'zwoj-kolanka': [31, -30, -44, [2.4, 2, 1.8]], 'zwoj-dolny-nerwu-jezykowo-gardlowego': [28, -30, -57, [2.2, 2, 1.8]], 'zwoj-dolny-nerwu-blednego': [24, -30, -69, [2, 2, 2.6]], 'kora-smakowa': [56, -12, 20, [4, 3, 5]], '~kora': [-84, 0, 26], '~wzg': [-84, 0, 6] },
  uklad: `
    ~kora = zakręt / zaśrodkowy | kora-smakowa |
    | |
    ~wzg = wzgórze / po drugiej stronie | jadro-lukowate-dodatkowe |
    | |
    | wlokna-z-jadra-pasma-samotnego-do-wzgorza = włókna do wzgórza |
    | |
    podwzgorze | jadro-pasma-samotnego |
    | pasmo-samotne |
    zwoj-kolanka [zwoj] | zwoj-dolny-nerwu-jezykowo-gardlowego = zwój dolny / n. IX [zwoj] | zwoj-dolny-nerwu-blednego = zwój dolny / n. X [zwoj]
    struna-bebenkowa | nerw-jezykowo-gardlowy | nerw-bledny
    | kubki-smakowe |
  `,
  polaczenia: `
    kubki-smakowe -> struna-bebenkowa [czucie]
    kubki-smakowe -> nerw-jezykowo-gardlowy [czucie]
    kubki-smakowe -> nerw-bledny [czucie]
    struna-bebenkowa -> zwoj-kolanka : nerw-twarzowy [czucie]
    nerw-jezykowo-gardlowy -> zwoj-dolny-nerwu-jezykowo-gardlowego [czucie]
    nerw-bledny -> zwoj-dolny-nerwu-blednego [czucie]
    zwoj-kolanka -> pasmo-samotne [czucie]
    zwoj-dolny-nerwu-jezykowo-gardlowego -> pasmo-samotne [czucie]
    zwoj-dolny-nerwu-blednego -> pasmo-samotne [czucie]
    pasmo-samotne -> jadro-pasma-samotnego [czucie x3]
    jadro-pasma-samotnego -> wlokna-z-jadra-pasma-samotnego-do-wzgorza [czucie2 x3]
    wlokna-z-jadra-pasma-samotnego-do-wzgorza -> jadro-lukowate-dodatkowe [czucie2 x3]
    jadro-pasma-samotnego -> podwzgorze : wlokna-z-jadra-pasma-samotnego-do-podwzgorza [z2]
    jadro-lukowate-dodatkowe -> kora-smakowa : wlokna-wzgorzowo-korowe [czucie2 x2]
  `,
  ramki: { 'jadro-brzuszne-tylno-przysrodkowe': ['jadro-lukowate-dodatkowe'] },
});
