// Światło w jednym oku, a zwężają się obie źrenice (t. V, s. 405–408)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-odruch-zrenicy', rodzina: 'droga', tytul: 'Odruch źrenicy na światło', la: null, temat: ['okolica-przedpokrywowa'],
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
