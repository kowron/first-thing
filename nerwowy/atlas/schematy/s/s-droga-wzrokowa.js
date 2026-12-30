// Od siatkówki do kory – połowa włókien przechodzi na drugą stronę (t. IV, s. 394, 399–408)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-droga-wzrokowa', rodzina: 'droga', tytul: 'Droga wzrokowa', la: null, temat: ['droga-wzrokowa'],
  uklad: `
    fotoreceptory | komorki-dwubiegunowe-siatkowki | komorki-wzrokowo-zwojowe
    ~lo = lewe oko | | ~po = prawe oko
    polowa-boczna-siatkowki = boczna | polowa-przysrodkowa-siatkowki = przyśrodkowa | polowa-przysrodkowa-siatkowki#2 = przyśrodkowa | polowa-boczna-siatkowki#2 = boczna
    nerw-wzrokowy | | nerw-wzrokowy#2
    | skrzyzowanie-wzrokowe |
    pasmo-wzrokowe | | pasmo-wzrokowe#2
    cialo-kolankowate-boczne | | cialo-kolankowate-boczne#2
    kolano-skroniowe | | kolano-skroniowe#2
    kora-wzrokowa | | kora-wzrokowa#2
  `,
  polaczenia: `
    fotoreceptory -> komorki-dwubiegunowe-siatkowki [czucie x2]
    komorki-dwubiegunowe-siatkowki -> komorki-wzrokowo-zwojowe [czucie x2]
    polowa-boczna-siatkowki -> nerw-wzrokowy [z2 x2]
    polowa-przysrodkowa-siatkowki -> nerw-wzrokowy [z4 x2]
    polowa-przysrodkowa-siatkowki#2 -> nerw-wzrokowy#2 [z4 x2]
    polowa-boczna-siatkowki#2 -> nerw-wzrokowy#2 [z2 x2]
    nerw-wzrokowy -> pasmo-wzrokowe : wlokna-nieskrzyzowane-drogi-wzrokowej [z2 x3 1]
    nerw-wzrokowy#2 -> pasmo-wzrokowe#2 [z2 x3]
    nerw-wzrokowy -> skrzyzowanie-wzrokowe [z4 x3]
    nerw-wzrokowy#2 -> skrzyzowanie-wzrokowe [z4 x3]
    skrzyzowanie-wzrokowe -> pasmo-wzrokowe#2 : wlokna-skrzyzowane-drogi-wzrokowej [z4 x3 1]
    skrzyzowanie-wzrokowe -> pasmo-wzrokowe [z4 x3]
    pasmo-wzrokowe -> cialo-kolankowate-boczne [czucie x4]
    pasmo-wzrokowe#2 -> cialo-kolankowate-boczne#2 [czucie x4]
    cialo-kolankowate-boczne -> kolano-skroniowe : promienistosc-wzrokowa [czucie x4 1]
    cialo-kolankowate-boczne#2 -> kolano-skroniowe#2 [czucie x4]
    kolano-skroniowe -> kora-wzrokowa [czucie x4]
    kolano-skroniowe#2 -> kora-wzrokowa#2 [czucie x4]
  `,
});
