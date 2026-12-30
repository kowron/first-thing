// Linie napięcia skóry na postaci dorosłego i warstwa, w której leżą włókna (t. V, s. 314, 324, 329). Przebieg linii orientacyjny (wiedza ogólna);
// na klatce piersiowej dorosłego skośnie zstępujące.
import { narzad, pas, elipsa } from '../rdzen/klocki.js';
import cialo from '../plytki/cialo-przod.js';
import skora from '../plytki/skora.js';

const linia = pkt => pas(pkt, pkt.map(() => .9));
const para = pkt => [linia(pkt), linia(pkt.map(([x, y]) => [-x, y]))];
const LINIE = [
  ...[[-121, -116], [-124, -119]].flatMap(([a, b]) => para([[1, a], [8, b]])),
  ...[[-103, -112], [-92, -103], [-80, -92], [-68, -79], [-55, -64]].flatMap(([a, b]) => para([[2, a], [14, (a + b) / 2 - 1], [27, b]])),
  ...[[-44, -48], [-31, -36], [-19, -26], [-7, -17], [4, -8]].flatMap(([a, b]) => para([[2, a], [12, (a + b) / 2 + .5], [24, b]])),
  ...[[-98, -84], [-80, -66], [-60, -46], [-38, -26], [-20, -10]].flatMap(([a, b]) => para([[36, a], [43, (a + b) / 2], [b > -40 ? 52 : 46, b]])),
  ...[[18, 44], [40, 66], [70, 80], [88, 112], [116, 142]].flatMap(([a, b]) => para([[7, a], [14, (a + b) / 2], [19, b]])),
];

export default narzad({
  id: 's-linie-napiecia', tytul: 'Linie napięcia skóry', la: null, temat: ['linie-napiecia-skory'],
  obok: [
    { p: cialo, napis: 'linie napięcia', pola: [
      ['linie-napiecia-skory', 'n3', LINIE, { w: [12, -86], cienkie: 1 }],
      ['skora', 0, elipsa(-44, -60, 5, 7), { w: [-44, -60] }],
    ] },
    { p: skora, napis: 'skóra w przekroju', pola: [
      ['wlokna-klejorodne-skory', 0, elipsa(30, 120, 18, 11), { w: [30, 120] }],
      ['wlokna-sprezyste-skory', 0, elipsa(-28, 160, 18, 9), { w: [-28, 160] }],
      ['komory-tluszczowe', 0, elipsa(34, 208, 16, 12), { w: [34, 208] }],
    ] },
  ],
  bez: ['warstwa-zrogowaciala', 'warstwa-jasna', 'warstwa-ziarnista', 'warstwa-kolczysta', 'warstwa-podstawna', 'warstwa-brodawkowa', 'warstwa-podbrodawkowa', 'brodawki-skory', 'sople-naskorkowe', 'naskorek', 'skora-wlasciwa', 'tkanka-podskorna', 'powiez-powierzchowna', 'tetnicza-siec-powieziowa', 'tetnicza-siec-skorna', 'tetnicza-siec-podbrodawkowa', 'petle-naczyniowe-brodawek', 'przewod-potowy', 'cialo-gruczolu-potowego', 'gruczoly-potowe', 'otwor-potowy', 'cialka-dotykowe', 'cialka-blaszkowate', 'siec-nerwowa-podbrodawkowa', 'nerwy-skory', 'mieszek-wlosa', 'gruczoly-lojowe', 'miesien-przywlosowy', 'wlosy', 'cebulka-wlosa', 'lodyga-wlosa', 'korzen-wlosa', 'brodawka-wlosa', 'lejek-mieszka-wlosa'],
});
