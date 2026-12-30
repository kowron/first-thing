// Naczynia skóry: trzy piętra tętnic, dwie sieci żylne i chłonka (t. V, s. 343–346). Ten sam słupek skóry.
import { narzad, pas, elipsa } from '../rdzen/klocki.js';
import skora from '../plytki/skora.js';

const siec = (y, k, dx = 0) => Array.from({ length: 12 }, (_, i) => { const x = -88 + dx + i * 15; return pas([[x, y], [x + 7, y + (i % 2 ? k : -k)], [x + 15, y]], [1.4, 1.2, 1.4]); });

export default narzad({
  id: 's-skora-naczynia', tytul: 'Naczynia skóry', la: null, temat: ['naczynia-skory'],
  podklad: skora,
  bez: ['warstwa-zrogowaciala', 'warstwa-jasna', 'warstwa-ziarnista', 'warstwa-kolczysta', 'warstwa-podstawna', 'przewod-potowy', 'cialo-gruczolu-potowego', 'gruczoly-potowe', 'otwor-potowy', 'cialka-dotykowe', 'cialka-blaszkowate', 'siec-nerwowa-podbrodawkowa', 'nerwy-skory', 'mieszek-wlosa', 'gruczoly-lojowe', 'miesien-przywlosowy', 'wlosy', 'cebulka-wlosa', 'lodyga-wlosa', 'korzen-wlosa', 'brodawka-wlosa', 'lejek-mieszka-wlosa', 'brodawki-skory', 'sople-naskorkowe', 'skora-wlasciwa'],
  pola: [
    ['splot-zylny-podbrodawkowy', 'cz', pas([[-30, 100], [12, 97], [52, 99], [99, 98]], 5), { w: [40, 99] }],
    ['zylna-siec-skorna', 'cz', pas([[-54, 186], [-6, 187], [34, 183], [99, 186]], 5), { w: [20, 186] }],
    ['klebki-naczyniowe-skory', 'tet', [pas([[64, 114], [70, 108], [76, 114], [70, 120], [64, 114], [70, 111]], [2, 2, 2, 2, 2, 2]), pas([[64, 114], [58, 104], [56, 90]], [1.8, 1.6, 1.4])], { w: [70, 114], cienkie: 1 }],
    ['podnaskorkowa-siec-naczyn-limfatycznych-wlosowatych', 'ws', siec(72, 4), { w: [-44, 72], cienkie: 1 }],
    ['gleboka-skorna-siec-naczyn-limfatycznych-wlosowatych', 'ws', siec(152, 6, 4), { w: [-30, 152], cienkie: 1 }],
    ['splot-limfatyczny-podskorny', 'ws', siec(214, 8, 2), { w: [20, 214], cienkie: 1 }],
  ],
});
