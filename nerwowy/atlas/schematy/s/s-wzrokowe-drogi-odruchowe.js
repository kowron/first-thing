// Odgałęzienia drogi wzrokowej, które nie idą do kory (t. IV, s. 402–408)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-wzrokowe-drogi-odruchowe', rodzina: 'droga', tytul: 'Poza korę', la: null, temat: ['wzrokowe-drogi-odruchowe'],
  plansza: 'gora', gdzie: { 'spoidlo-nadwzrokowe-grzbietowe': [-3, -5, -10], 'spoidlo-nadwzrokowe-brzuszne': [-3, -8, -11], 'nakrywka-srodmozgowia': [5, -27, -8, [2.6, 2.6, 2]] },
  uklad: `
    droga-siatkowkowo-podwzgorzowa = droga siatkówkowo- / podwzgórzowa | skrzyzowanie-wzrokowe | spoidlo-nadwzrokowe-grzbietowe = spoidło nadwzrok. / grzbietowe
    jadro-skrzyzowania | pasmo-wzrokowe | spoidlo-nadwzrokowe-brzuszne = spoidło nadwzrok. / brzuszne
    korzen-wzrokowy-podstawny | droga-siatkowkowo-pokrywowa | wlokna-z-siatkowki-do-okolicy-przedpokrywowej = włókna do okolicy / przedpokrywowej
    nakrywka-srodmozgowia | ramie-wzgorka-gornego | okolica-przedpokrywowa
    kora-wzrokowa | wzgorki-gorne |
  `,
  polaczenia: `
    skrzyzowanie-wzrokowe -> droga-siatkowkowo-podwzgorzowa [czucie x1]
    droga-siatkowkowo-podwzgorzowa -> jadro-skrzyzowania [czucie x1]
    skrzyzowanie-wzrokowe -> pasmo-wzrokowe [czucie x4]
    pasmo-wzrokowe -> korzen-wzrokowy-podstawny [czucie x1]
    korzen-wzrokowy-podstawny -> nakrywka-srodmozgowia [czucie x1]
    pasmo-wzrokowe -> droga-siatkowkowo-pokrywowa [czucie x2]
    droga-siatkowkowo-pokrywowa -> ramie-wzgorka-gornego [czucie x2]
    ramie-wzgorka-gornego -> wzgorki-gorne [czucie x2]
    pasmo-wzrokowe -> wlokna-z-siatkowki-do-okolicy-przedpokrywowej [czucie x2]
    wlokna-z-siatkowki-do-okolicy-przedpokrywowej -> okolica-przedpokrywowa [czucie x2]
    kora-wzrokowa -> wzgorki-gorne : droga-korowo-pokrywowa [z3 x2 1]
  `,
});
