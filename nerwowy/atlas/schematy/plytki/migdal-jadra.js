// Ciało migdałowate w powiększeniu (przekrój czołowy, przyśrodek po prawej): dwie grupy jąder, obok róg dolny i głowa hipokampa.
// Układ jąder porównany z opisem w podręczniku (t. IV, s. 386–387); granice orientacyjne, ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

export default podklad({
  id: 'migdal-jadra', nazwa: 'Jądra ciała migdałowatego', poziom: 'w powiększeniu', la: 'corpus amygdaloideum', str: '386–387', bezOdbicia: 1,
  pole: [-116, -92, 116, 112], malarz: { okno: 5, naczynka: 0.4 },
  pola: [
    [0, 'bi', [[-112, -74], [-60, -90], [30, -84], [86, -66], [96, -30], [106, 0], [106, 46], [82, 84], [30, 108], [-50, 110], [-106, 86], [-114, 20]], { wl: 0 }],
    [0, 'kora', pas([[66, -84], [94, -50], [104, -6], [104, 44], [80, 84], [36, 104]], [12, 12, 14, 14, 14, 10])],
    ['guzek-migdalowaty', 0, elipsa(-78, 34, 9, 9), { w: [-80, 34] }],
    ['rog-dolny-komory-bocznej', 'jama', pas([[-100, 22], [-94, 46], [-76, 66], [-46, 72], [-22, 70]], [3, 7, 9, 7, 2]), { w: [-84, 58] }],
    ['hipokamp', 'kora', [[-76, 82], [-52, 76], [-24, 80], [-6, 90], [-18, 102], [-48, 104], [-70, 96]], { w: [-44, 90] }],
    [0, 'sz', [[-70, -46], [-34, -62], [18, -62], [58, -46], [76, -18], [76, 14], [60, 44], [24, 60], [-20, 62], [-56, 46], [-78, 18], [-80, -18]]],
    ['jadro-boczne-ciala-migdalowatego', 'sz', [[-68, -42], [-40, -50], [-20, -32], [-14, 2], [-20, 30], [-34, 48], [-54, 42], [-73, 16], [-75, -18]], { w: [-46, -2], brzeg: ['#7A5560', 1, .45] }],
    ['jadra-podstawne-ciala-migdalowatego', 'sz', [[-12, 4], [14, -2], [42, 6], [52, 28], [38, 48], [18, 56], [-16, 58], [-30, 50], [-14, 30]], { w: [14, 30], brzeg: ['#7A5560', 1, .45] }],
    ['jadro-srodkowe-ciala-migdalowatego', 'sz2', elipsa(2, -38, 22, 17, -10), { w: [2, -38], brzeg: ['#7A5560', 1, .45] }],
    ['jadro-przysrodkowe-ciala-migdalowatego', 'sz2', elipsa(42, -28, 18, 20, 25), { w: [42, -28], brzeg: ['#7A5560', 1, .45] }],
    ['jadro-korowe-ciala-migdalowatego', 'sz2', [[58, -10], [72, -10], [72, 14], [60, 40], [50, 34], [54, 12]], { w: [62, 12], brzeg: ['#7A5560', 1, .45] }],
  ],
});
