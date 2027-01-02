// Od siatkówki do kory – połowa włókien przechodzi na drugą stronę (t. IV, s. 394, 399–408)
import { polaczenia } from '../rdzen/klocki.js';
import SIATKOWKA from '../plytki/siatkowka.js';
import OKO from '../plytki/galka-oczna.js';

export default polaczenia({
  id: 's-droga-wzrokowa', rodzina: 'droga', tytul: 'Droga wzrokowa', la: null, temat: ['droga-wzrokowa'],
  plansza: { na: 'gora', wstawki: [{ p: OKO, u: -31, v: -45, sk: .12, obrot: 90, odbij: 1, dla: [] }, { p: OKO, u: 31, v: -45, sk: .12, obrot: 90, dla: [] }, { p: SIATKOWKA, u: -92, v: -22, sk: .17, lupa: [-33, -34.6, 2.6] }] }, strona: {}, gdzie: { '~lo': [47, 58, 0], '~po': [-47, 58, 0], 'polowa-boczna-siatkowki': [38, 36.6, 0, [2.4, 1.1, 1], 0], 'polowa-przysrodkowa-siatkowki': [26, 35, 0, [2, 1.1, 1], 0], 'polowa-przysrodkowa-siatkowki#2': [26, 35, 0, [2, 1.1, 1], 0], 'polowa-boczna-siatkowki#2': [38, 36.6, 0, [2.4, 1.1, 1], 0], 'nerw-wzrokowy': [17, 17, -14], 'nerw-wzrokowy#2': [17, 17, -14], 'pasmo-wzrokowe': [14, -9, -9], 'pasmo-wzrokowe#2': [14, -9, -9] },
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
