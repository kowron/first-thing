// Zasada układu jąder – połowa pnia od tyłu jako podłużne pasy; drugi słup ruchowy leży głębiej, z przodu (t. IV, s. 171–174)
import { narzad, pas } from '../rdzen/klocki.js';

const SLUP = (x, sz = 22) => pas([[x + 6, -96], [x, -40], [x, 40], [x + 6, 96]], sz);

export default narzad({
  rodzina: 'polaczenia',
  id: 's-slupy-jader', tytul: 'Układ jąder w słupy', la: null, temat: ['jadra-nerwow-czaszkowych'],
  pola: [
    [null, 'sz', [[-2, -112], [70, -112], [142, -104], [128, -40], [126, 40], [142, 104], [70, 112], [-2, 112]], { gladkosc: .6 }],
    [null, '#6A4BA3', pas([[0, -112], [0, 112]], 1.6, { prosty: 1 })],
    ['slup-przednio-boczny-jader-ruchowych', '#F3C6D1', SLUP(70, 24), { od: 1, n: 'słup przednio-boczny (głębiej)', w: [77, -6] }],
    ['slup-tylno-przysrodkowy-jader-ruchowych', 'ru', pas([[16, -96], [16, 96]], 22), { od: 1, n: 'słup tylno-przyśrodkowy', w: [16, -62] }],
    ['jadra-autonomiczne', 'pw', SLUP(46, 20), { od: 1, w: [46, -34] }],
    ['bruzda-graniczna', '#8E74C4', pas([[94, -106], [88, -40], [88, 40], [94, 106]], 3.4), { od: 1, w: [88, 22] }],
    ['jadra-krancowe', 'cz', SLUP(110, 30), { od: 1, n: 'jądra krańcowe (czuciowe)', w: [110, 54] }],
    ['jadra-ruchowe-nerwow-czaszkowych', 'ru', pas([[12, -103], [12, -120], [76, -120], [76, -103]], 3.6, { prosty: 1 }), { od: 1, n: 'jądra ruchowe', w: [60, -120] }],
  ],
  grupy: {
    'jadra-ruchowe-nerwow-czaszkowych': ['slup-tylno-przysrodkowy-jader-ruchowych', 'slup-przednio-boczny-jader-ruchowych'],
    'jadro-nerwu-podjezykowego': ['slup-tylno-przysrodkowy-jader-ruchowych'], 'jadro-nerwu-odwodzacego': ['slup-tylno-przysrodkowy-jader-ruchowych'], 'jadro-nerwu-bloczkowego': ['slup-tylno-przysrodkowy-jader-ruchowych'],
    'jadro-glowne-nerwu-okoruchowego': ['slup-tylno-przysrodkowy-jader-ruchowych'], 'jadro-srodkowe-nerwu-okoruchowego': ['slup-tylno-przysrodkowy-jader-ruchowych'],
    'jadro-dwuznaczne': ['slup-przednio-boczny-jader-ruchowych'], 'jadro-nerwu-twarzowego': ['slup-przednio-boczny-jader-ruchowych'], 'jadro-ruchowe-nerwu-trojdzielnego': ['slup-przednio-boczny-jader-ruchowych'],
    'jadro-dodatkowe-nerwu-okoruchowego': ['jadra-autonomiczne'], 'jadro-slinowe-gorne': ['jadra-autonomiczne'], 'jadro-slinowe-dolne': ['jadra-autonomiczne'], 'jadro-grzbietowe-nerwu-blednego': ['jadra-autonomiczne'], 'jadro-grzbietowe-nerwu-jezykowo-gardlowego': ['jadra-autonomiczne'],
    'jadra-czuciowe-nerwu-trojdzielnego': ['jadra-krancowe'], 'jadro-pasma-samotnego': ['jadra-krancowe'], 'jadra-przedsionkowe': ['jadra-krancowe'], 'jadra-slimakowe': ['jadra-krancowe'],
    'jadra-poczatkowe': ['slup-tylno-przysrodkowy-jader-ruchowych', 'slup-przednio-boczny-jader-ruchowych', 'jadra-autonomiczne'],
  },
  karty: {
    'slup-tylno-przysrodkowy-jader-ruchowych': { opis: 'Jądra nerwów XII, VI, IV oraz główne i środkowe III – dla mięśni z miotomów.', zrodlo: 't. IV, s. 171–173' },
    'slup-przednio-boczny-jader-ruchowych': { opis: 'Jądro dwuznaczne, twarzowego i ruchowe trójdzielnego – dla mięśni z łuków skrzelowych. Leżą w bocznej części nakrywki, z dala od istoty szarej środkowej.', zrodlo: 't. IV, s. 173–174' },
    'jadra-autonomiczne': { opis: 'Przywspółczulne: w istocie szarej środkowej lub obok niej.', zrodlo: 't. IV, s. 174' },
    'jadra-krancowe': { opis: 'Czuciowe: trójdzielnego, pasma samotnego, ślimakowe i przedsionkowe.', zrodlo: 't. IV, s. 171, 174' },
  },
});
