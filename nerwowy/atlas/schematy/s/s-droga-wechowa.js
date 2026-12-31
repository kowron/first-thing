// Od okolicy węchowej nosa przez opuszkę do kory – tylko dwa neurony (t. IV, s. 361–365, 411–412)
import { polaczenia } from '../rdzen/klocki.js';
import OKOLICA from '../plytki/okolica-wechowa.js';

export default polaczenia({
  id: 's-droga-wechowa', rodzina: 'droga', tytul: 'Droga węchowa', la: null, temat: ['droga-wechowa'],
  plansza: { na: 'limbiczny', margines: 130, wstawki: [{ p: OKOLICA, u: -95, v: -8, sk: .33, lupa: [-40, 30, 6] }] }, kadr: [-46, 40], gdzie: { 'okolica-wechowa-blony-sluzowej-nosa': [0, 79, -51, 0], 'komorki-pedzelkowate': [0, 95.6, 39, 1.6], 'blaszka-sitowa': [0, 85.8, 13] }, obrys: ['opuszka-wechowa'], klamra: ['droga-wechowa'],
  uklad: `
    okolica-wechowa-blony-sluzowej-nosa | | pasmo-wechowe
    komorki-wechowe [kom2] | | trojkat-wechowy
    blaszka-sitowa | | prazek-wechowy-boczny
    klebuszki-wechowe | | pierwotna-kora-wechowa
    komorki-mitralne | | wtorna-kora-wechowa
    komorki-pedzelkowate | |
  `,
  polaczenia: `
    okolica-wechowa-blony-sluzowej-nosa -> komorki-wechowe [czucie x3]
    komorki-wechowe -> blaszka-sitowa [czucie x3]
    blaszka-sitowa -> opuszka-wechowa : nerwy-wechowe [czucie x3 1]
    klebuszki-wechowe -> komorki-mitralne [czucie x3]
    komorki-mitralne -> pasmo-wechowe [czucie x3]
    klebuszki-wechowe -> komorki-pedzelkowate [czucie x1]
    komorki-pedzelkowate -> pasmo-wechowe [czucie x1]
    pasmo-wechowe -> trojkat-wechowy [czucie x3]
    trojkat-wechowy -> prazek-wechowy-boczny [czucie x3]
    prazek-wechowy-boczny -> pierwotna-kora-wechowa [czucie x3]
    pierwotna-kora-wechowa -> wtorna-kora-wechowa [czucie x2]
  `,
  ramki: { 'opuszka-wechowa': ['klebuszki-wechowe', 'komorki-mitralne', 'komorki-pedzelkowate'], 'droga-wechowa': ['pasmo-wechowe', 'trojkat-wechowy', 'prazek-wechowy-boczny'] },
});
