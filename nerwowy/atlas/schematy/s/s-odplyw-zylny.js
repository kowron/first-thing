// Od żył mózgu przez zatoki opony twardej do żyły szyjnej wewnętrznej, z wyjściami bocznymi przez czaszkę (t. IV, s. 421, 436–457)
import { obieg } from '../rdzen/klocki.js';

export default obieg({
  id: 's-odplyw-zylny', tytul: 'Odpływ krwi z mózgu', la: 'sinus durae matris', temat: ['zyly-mozgowia'], plynie: 'zyl',
  plansza: 'bok', klamra: ['zatoki-grupy-gornej', 'zatoki-grupy-dolnej'], gdzie: { 'zyly-gorne-mozgu': [8, 22, 56, 0], 'zyla-wielka-mozgu': [0, -36, 4, 0], 'zyly-mozdzku': [6, -58, -26, 0], 'splyw-zatok': [0, -104, -12, 0], 'zyly-dolne-mozgu': [50, -20, -8, 0], 'zyla-oczna-gorna': [16, 48, -30, 0] }, tory: { 'zatoka-strzalkowa-gorna': [[0, 6, 77], [0, -18, 84], [0, -48, 82], [0, -76, 63], [0, -97, 32], [0, -108, 6]], 'zatoka-prosta': [[0, -46, 3], [0, -74, -3]], 'zatoka-poprzeczna-opony-twardej': [[40, -92, -16], [58, -64, -18]], 'zatoka-esowata': [[56, -48, -28], [44, -40, -44]], 'zyla-szyjna-wewnetrzna': [[30, -28, -58], [28, -24, -96]], 'zatoka-jamista': [[12, 8, -29], [12, -2, -30]], 'zatoka-skalista-gorna': [[24, -14, -25], [44, -34, -23]], 'zatoka-skalista-dolna': [[12, -10, -38], [22, -22, -50]], 'zyly-wypustowe': [[54, -58, -44], [60, -84, -50]] },
  tabela: 1,
  uklad: `
    zyly-gorne-mozgu = żyły górne mózgu | zyla-wielka-mozgu = żyła wielka mózgu | zyly-mozdzku = żyły móżdżku
    |
    zatoka-strzalkowa-gorna = zatoka strzałkowa górna [droga] | zatoka-prosta = zatoka prosta [droga] | zyly-dolne-mozgu = żyły dolne mózgu
    |
    | splyw-zatok = spływ zatok | zyla-oczna-gorna = żyła oczna górna
    |
    |
    | zatoka-poprzeczna-opony-twardej = zatoka poprzeczna [droga] | zatoka-jamista = zatoka jamista [droga]
    |
    |
    | zatoka-esowata = zatoka esowata [droga] | zatoka-skalista-dolna = zatoka skalista dolna [droga]
    |
    zyly-wypustowe = żyły wypustowe [droga] | zyla-szyjna-wewnetrzna = żyła szyjna wewnętrzna [droga] |
  `,
  ramki: {
    'zatoki-grupy-gornej': ['zatoka-strzalkowa-gorna', 'zatoka-prosta', 'splyw-zatok', 'zatoka-poprzeczna-opony-twardej', 'zatoka-esowata'],
    'zatoki-grupy-dolnej': ['zatoka-jamista', 'zatoka-skalista-dolna'],
  },
  polaczenia: `
    zyly-gorne-mozgu -> zatoka-strzalkowa-gorna
    zyla-wielka-mozgu -> zatoka-prosta
    zyly-mozdzku -> zatoka-poprzeczna-opony-twardej
    zatoka-strzalkowa-gorna -> splyw-zatok
    zatoka-prosta -> splyw-zatok
    splyw-zatok -> zatoka-poprzeczna-opony-twardej
    zatoka-poprzeczna-opony-twardej -> zatoka-esowata
    zatoka-esowata -> zyla-szyjna-wewnetrzna
    zyly-dolne-mozgu -> zatoka-poprzeczna-opony-twardej
    zyla-oczna-gorna -> zatoka-jamista
    zatoka-jamista -> zatoka-skalista-dolna
    zatoka-jamista -> zatoka-esowata : zatoka-skalista-gorna
    zatoka-skalista-dolna -> zyla-szyjna-wewnetrzna
    zatoka-esowata -> zyly-wypustowe
  `,
  grupy: {
    'zyly-mozgowia': ['zyly-gorne-mozgu', 'zyly-dolne-mozgu', 'zyla-wielka-mozgu', 'zyly-mozdzku'], 'zyly-srodkoscia': ['zyly-wypustowe'],
    'zatoki-opony-twardej': ['zatoki-grupy-gornej', 'zatoki-grupy-dolnej'], 'splot-podstawny': ['zatoka-skalista-dolna'], 'sploty-zylne-kregowe-wewnetrzne': ['zatoka-skalista-dolna'],
  },
  karty: { 'zyly-mozdzku': { opis: 'Dolne i boczne wpadają głównie do zatoki poprzecznej, część do esowatej, potylicznej i skalistych. Górne przyśrodkowe kierują się do zatok skalistych, rzadziej do prostej.', zrodlo: 't. IV, s. 443–444' } },
});
