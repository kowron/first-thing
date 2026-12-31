// Nazwane miejsca skóry: bruzdy twarzy i dłoni, kaletki podskórne, dołek guziczny z więzadłem ogonowym i szew krocza (t. V, s. 309–310).
import { narzad, pas, elipsa } from '../rdzen/klocki.js';
import twarz from '../plytki/twarz-profil.js';
import dlon from '../plytki/dlon-bruzdy.js';
import krzyz from '../plytki/okolica-krzyzowa.js';

const mm = ([x, y]) => [(x - 361) / 4.9 * 1.35, (y - 513) / 4.9 * 1.35], rowek = (gr, ...P) => pas(P.map(mm), P.map(() => gr)), W = (x, y) => mm([x, y]);
const reka = (...P) => pas(P.map(([x, y]) => [(x - 1318.5) / 3.18 * 1.25, (y - 350) / 3.18 * 1.25]), P.map(() => 5));

export default narzad({
  id: 's-skora-bruzdy-szwy-kaletki', tytul: 'Bruzdy, szwy i kaletki skóry', la: null, temat: ['skora'], numery: 1,
  obok: [
    { p: twarz, napis: 'twarz i szyja', pola: [
      ['bruzda-powiekowa-gorna', 0, rowek(5, [214, 120], [248, 104], [288, 103], [334, 124]), { w: W(290, 103), cienkie: 1, ukryte: 1 }], ['bruzda-powiekowa-dolna', 0, rowek(5, [218, 164], [252, 184], [294, 181], [336, 156]), { w: W(280, 183), cienkie: 1, ukryte: 1 }],
      ['bruzda-nosowo-wargowa', 0, rowek(6, [204, 322], [226, 352], [250, 392], [266, 440], [268, 490]), { w: W(252, 396), cienkie: 1, ukryte: 1 }],
      ['bruzda-brodkowo-wargowa', 0, rowek(6, [196, 551], [222, 545], [250, 556], [270, 588]), { w: W(238, 549), cienkie: 1, ukryte: 1 }],
      ['kaletka-podskorna-wynioslosci-krtaniowej', 0, elipsa(...W(483, 712), 4.6, 10, 16), { w: W(483, 712), ukryte: 1 }],
    ] },
    { p: dlon, napis: 'dłoń', pola: [
      ['bruzdy-i-faldy-stawowe', 0, [reka([1201, 522], [1232, 525], [1263, 521]), reka([1280, 540], [1312, 540], [1343, 532]), reka([1363, 535], [1395, 526], [1427, 510]), reka([1135, 482], [1162, 489], [1188, 491]), reka([1149, 372], [1200, 360], [1250, 358], [1300, 372], [1327, 404]), reka([1386, 340], [1335, 326], [1275, 318], [1218, 324]), reka([1383, 331], [1345, 300], [1305, 262], [1275, 220], [1262, 188]), reka([1159, 176], [1240, 173], [1300, 160], [1344, 142]), reka([1158, 152], [1240, 150], [1295, 138], [1337, 120])], { w: [(1312 - 1318.5) / 3.18 * 1.25, (540 - 350) / 3.18 * 1.25], cienkie: 1, ukryte: 1 }],
    ] },
    { p: krzyz, napis: 'okolica krzyżowa i krocze' },
  ],
  grupy: { 'bruzdy-powiek': ['bruzda-powiekowa-gorna', 'bruzda-powiekowa-dolna'], 'podskorne-kaletki-maziowe': ['kaletka-podskorna-wynioslosci-krtaniowej', 'kaletka-podskorna-krzyzowa-i-guziczna'], 'szwy-skory': ['szew-krocza'] },
});
