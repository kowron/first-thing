// Dwa rodzaje gałęzi tętnic mózgu: środkowe w głąb do jąder i korowe po powierzchni (t. IV, s. 427–431). Przebieg orientacyjny.
import { przekroj, pas } from '../rdzen/klocki.js';
import mozg from '../plytki/polkule-suteczkowate.js';

const t = (cel, pkt, gr, w, o) => [cel, 'tet', pas(pkt, gr), { w, cienkie: 1, ...o }];

export default przekroj({
  id: 's-galezie-srodkowe-i-korowe', tytul: 'Gałęzie w głąb i do kory', la: null, temat: ['tetnice-mozgowia'],
  podklad: mozg,
  pola: [
    ['istota-dziurkowana-przednia', 'sz2', pas([[17, 18], [28, 18], [38, 17]], [5, 6, 5]), { w: [23, 18] }],
    t('tetnica-srodkowa-mozgu', [[10, 26], [24, 25], [40, 24], [50, 14], [58, 2], [64, -12], [70, -24]], [4.4, 4, 3.6, 3, 2.6, 2.2, 1.8], [52, 11]),
    t('tetnice-prazkowiowe', [[28, 24], [31, 8], [38, -6], [46, -20], [46, -32], [38, -40]], [2.2, 1.9, 1.6, 1.3, 1.1, .9], [46, -30]),
    t(0, [[36, 23], [44, 6], [52, -10], [56, -24], [52, -34]], [2, 1.7, 1.4, 1.1, .9]),
    t(0, [[22, 25], [24, 10], [30, -2], [30, -16], [27, -30]], [2, 1.7, 1.4, 1.1, .9]),
    t('galezie-srodkowe-tetnic-mozgu', [[6, 24], [9, 12], [14, 2], [17, -12], [20, -22]], [2.2, 1.9, 1.6, 1.3, 1], [15, -2]),
    t(0, [[6, 24], [4, 12], [6, 0], [9, -16]], [1.8, 1.4, 1.2, .9]),
    t('galezie-korowe-tetnic-mozgu', [[70, -24], [78, -30], [92, -38], [100, -50], [104, -66], [98, -82], [88, -96], [80, -112], [66, -122], [58, -130]], [2.4, 2.2, 2, 1.9, 1.8, 1.7, 1.6, 1.4, 1.2, 1], [101, -74]),
    t(0, [[68, -18], [80, -14], [92, -6], [101, 8], [100, 26], [93, 44], [80, 54], [68, 60]], [2.4, 2, 1.8, 1.6, 1.5, 1.3, 1.1, .9]),
    t(0, [[88, -96], [78, -90], [70, -94], [66, -104]], [1.2, 1, .9, .8]),
    t(0, [[100, -50], [92, -58], [86, -70], [88, -80]], [1.2, 1, .9, .8]),
    t(0, [[101, 8], [90, 16], [86, 28]], [1.1, .9, .8]),
    t('galezie-korowe-tetnicy-przedniej-mozgu', [[5, 26], [2, 8], [2, -22], [3, -62], [4, -74], [5, -100], [6, -124], [16, -138], [32, -140]], [2.6, 2.2, 1.9, 1.8, 1.7, 1.6, 1.4, 1.1, .9], [4, -96]),
    t('galezie-srodkowe-tetnicy-tylnej-mozgu', [[20, 30], [16, 18], [12, 4], [10, -10]], [2, 1.6, 1.2, .9], [13, 9]),
    ['tetnica-przednia-mozgu', 'tet', pas([[9, 27], [3, 26], [2, 14]], [3.6, 3.2, 2.6]), { w: [3, 26] }],
  ],
  dodaj: [['jadro-soczewkowate', 50, -20], ['torebka-wewnetrzna', 26, -10]],
});
