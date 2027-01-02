// Trzy rodzaje włókien istoty białej: rzutowe, spoidłowe, kojarzeniowe (t. IV, s. 388–397). Przebieg włókien orientacyjny.
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import poklad from '../plytki/polkule-suteczkowate.js';

export default przekroj({
  id: 's-trzy-rodzaje-wlokien', tytul: 'Trzy rodzaje włókien', la: 'substantia alba hemispheriorum', temat: ['istota-biala-polkul'],
  podklad: poklad,
  pola: [
    ['wlokna-rzutowe', 'ru', pas([[24, 12], [28, -2], [34, -18], [38, -40], [40, -58], [50, -82]], [5, 6, 6, 7, 8, 9]), { w: [44, -70] }],
    ['wlokna-spoidlowe', 'cz', pas([[0, -52], [12, -55], [26, -60], [34, -72], [30, -86]], [6, 6, 6, 6, 5]), { w: [12, -55] }],
    ['torebka-wewnetrzna', 0, elipsa(31, -9, 5, 11, 25), { w: [31, -9] }],
    ['obrecz', 'ws', elipsa(7, -67, 6, 5), { w: [7, -67] }],
    ['peczek-podluzny-gorny', 'ws', elipsa(55, -50, 7, 9, 20), { w: [55, -50] }],
    ['wlokna-lukowate-krotkie', 'ws', pas([[66, -82], [58, -68], [72, -58], [84, -72]], [3, 4, 4, 3]), { w: [62, -64] }],
    ['wlokna-kojarzeniowe', 'ws', pas([[54, -40], [66, -30], [74, -8], [72, 16], [64, 28]], [4, 5, 5, 5, 4]), { w: [72, -8] }],
    ['peczek-haczykowaty-mozgu', 'ws', elipsa(58, 26, 5, 5), { w: [58, 26] }],
    ['spoidlo-przednie', 'cz', elipsa(16, 12, 6, 3.5), { w: [16, 12] }],
    ['spoidlo-sklepienia', 'cz', elipsa(0, -30, 3, 3), { w: [0, -30] }],
  ],
  dodaj: [['jadro-soczewkowate', 46, -16], ['wlokna-srodkorowe', 66, -96], ['wlokna-kojarzeniowe-krotkie', 76, -62], ['wlokna-lukowate-dlugie', 56, -62], ['wlokna-kojarzeniowe-dlugie', 62, -46], ['peczek-podspoidlowy', 20, -64], ['promienistosc-wzgorza', 36, -32]],
});
