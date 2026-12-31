// Światło w jednym oku, a zwężają się obie źrenice (t. IV, s. 408; t. V, s. 176, 275)
import { polaczenia } from '../rdzen/klocki.js';
import OKO from '../plytki/galka-oczna.js';

export default polaczenia({
  id: 's-odruch-zrenicy', rodzina: 'droga', tytul: 'Odruch źrenicy na światło', la: null, temat: ['okolica-przedpokrywowa'],
  plansza: { na: 'gora', wstawki: [{ p: OKO, u: -31, v: -45, sk: .12, obrot: 90, odbij: 1, dla: [] }, { p: OKO, u: 31, v: -45, sk: .12, obrot: 90, dla: [] }], margines: 200 }, kadr: [-44, 62], strona: { '~z2': 1 }, gdzie: { '~swiatlo': [31, 66, 0], 'zwoj-rzeskowy': [36, 26, 0, [1.8, 1.8, 1.8]], 'zwoj-rzeskowy#2': [36, 26, 0, [1.8, 1.8, 1.8]], '~z1': [38, 56, 0], '~z2': [38, 56, 0], 'nerw-wzrokowy': [17, 17, -14] }, tory: { 'nerwy-rzeskowe-krotkie': [[43, 34, 0], [43.4, 47, 0]] },
  uklad: `
    ~swiatlo = światło w jedno oko | |
    nerw-wzrokowy [czucie] | |
    | skrzyzowanie-wzrokowe |
    pasmo-wzrokowe | | pasmo-wzrokowe#2
    okolica-przedpokrywowa | | okolica-przedpokrywowa#2
    jadro-dodatkowe-nerwu-okoruchowego [pw] | | jadro-dodatkowe-nerwu-okoruchowego#2 [pw]
    zwoj-rzeskowy | | zwoj-rzeskowy#2
    ~z1 = źrenica się zwęża | | ~z2 = źrenica się zwęża
  `,
  polaczenia: `
    ~swiatlo -> nerw-wzrokowy [czucie x3]
    nerw-wzrokowy -> skrzyzowanie-wzrokowe [czucie x3]
    skrzyzowanie-wzrokowe -> pasmo-wzrokowe [czucie x2]
    skrzyzowanie-wzrokowe -> pasmo-wzrokowe#2 [czucie x2]
    pasmo-wzrokowe -> okolica-przedpokrywowa [czucie x2]
    pasmo-wzrokowe#2 -> okolica-przedpokrywowa#2 [czucie x2]
    okolica-przedpokrywowa -> jadro-dodatkowe-nerwu-okoruchowego [z2 x2]
    okolica-przedpokrywowa#2 -> jadro-dodatkowe-nerwu-okoruchowego#2 [z2 x2]
    okolica-przedpokrywowa -> jadro-dodatkowe-nerwu-okoruchowego#2 [z2 x2]
    okolica-przedpokrywowa#2 -> jadro-dodatkowe-nerwu-okoruchowego [z2 x2]
    jadro-dodatkowe-nerwu-okoruchowego -> zwoj-rzeskowy : nerw-okoruchowy [przyw x2 1]
    jadro-dodatkowe-nerwu-okoruchowego#2 -> zwoj-rzeskowy#2 : nerw-okoruchowy [przyw x2]
    zwoj-rzeskowy -> ~z1 : nerwy-rzeskowe-krotkie [przyw x2 1]
    zwoj-rzeskowy#2 -> ~z2 : nerwy-rzeskowe-krotkie [przyw x2]
  `,
});
