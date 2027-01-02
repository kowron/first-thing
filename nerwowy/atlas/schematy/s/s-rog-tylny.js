// Róg tylny komory bocznej – ostroga ptasia i obicie (t. IV, s. 341)
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import rog from '../plytki/rog-tylny-przekroj.js';

export default przekroj({
  id: 's-rog-tylny', tytul: 'Róg tylny', la: 'cornu posterius ventriculi lateralis', temat: ['rog-tylny-komory-bocznej'],
  podklad: rog,
  pola: [
    ['warstwa-strzalkowa-zewnetrzna', 0, pas([[-158, -16], [-167, -46], [-156, -70], [-136, -88]], [6, 6, 6, 6]), { w: [-163, -30] }],
    ['warstwa-strzalkowa-wewnetrzna', 0, pas([[-150, -20], [-157, -46], [-147, -67], [-130, -82]], [6, 6, 6, 6]), { w: [-156, -52] }],
    ['obicie', 'cz', pas([[-140, -24], [-148, -46], [-139, -66], [-123, -77]], [6, 7, 7, 5]), { w: [-145, -62] }],
    ['sciana-boczna-rogu-tylnego-komory-bocznej', 'n1', pas([[-139, -30], [-141, -45], [-134, -60], [-123, -72]], [4, 4, 4, 4]), { w: [-141, -42] }],
    ['trojkat-poboczny', 0, elipsa(-129, -26, 9, 5), { w: [-129, -25] }],
    ['opuszka-rogu-tylnego', 'n2', elipsa(-117, -62, 7, 10, 18), { w: [-115, -62] }],
    ['ostroga-ptasia', 'n3', elipsa(-119, -41, 8, 12, -8), { w: [-117, -41] }],
    ['sciana-przysrodkowa-rogu-tylnego-komory-bocznej', 'n1', pas([[-122, -30], [-124, -46], [-120, -60], [-118, -72]], [3, 3, 3, 3]), { w: [-123, -53] }],
    ['bruzda-ostrogowa', 0, pas([[-96, -37], [-80, -39], [-66, -40], [-50, -36]], [8, 8, 8, 8]), { w: [-78, -39] }],
    ['kleszcze-wieksze', 0, pas([[-44, -88], [-70, -82], [-98, -82], [-116, -84]], [8, 11, 11, 8]), { w: [-86, -83] }],
  ],
  dodaj: [['klinek', -52, -66], ['plat-potyliczny', -200, -96], ['bruzda-ciemieniowo-potyliczna', -28, -52], ['wynioslosc-poboczna', -126, -18], ['peczek-podluzny-dolny', -172, -18], ['plat-ciala-modzelowatego', -52, -96]],
});
