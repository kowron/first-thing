// Od żył mózgu przez zatoki opony twardej do żyły szyjnej wewnętrznej, z wyjściami bocznymi przez czaszkę (t. IV, s. 421, 436–457)
import { obieg } from '../rdzen/klocki.js';

export default obieg({
  id: 's-odplyw-zylny', tytul: 'Odpływ krwi z mózgu', la: 'sinus durae matris', temat: ['zyly-mozgowia'], plynie: 'zyl',
  tabela: 1,
  uklad: `
    zyly-gorne-mozgu = żyły górne mózgu | zyla-wielka-mozgu = żyła wielka mózgu | zyly-mozdzku = żyły móżdżku
    |
    zatoka-strzalkowa-gorna = zatoka strzałkowa górna | zatoka-prosta = zatoka prosta | zyly-dolne-mozgu = żyły dolne mózgu
    |
    | splyw-zatok = spływ zatok | zyla-oczna-gorna = żyła oczna górna
    |
    |
    | zatoka-poprzeczna-opony-twardej = zatoka poprzeczna | zatoka-jamista = zatoka jamista
    |
    |
    | zatoka-esowata = zatoka esowata | zatoka-skalista-dolna = zatoka skalista dolna
    |
    zyly-wypustowe = żyły wypustowe | zyla-szyjna-wewnetrzna = żyła szyjna wewnętrzna |
  `,
  ramki: {
    'zatoki-grupy-gornej': ['zatoka-strzalkowa-gorna', 'zatoka-prosta', 'splyw-zatok', 'zatoka-poprzeczna-opony-twardej', 'zatoka-esowata'],
    'zatoki-grupy-dolnej': ['zatoka-jamista', 'zatoka-skalista-dolna'],
  },
  polaczenia: `
    zyly-gorne-mozgu -> zatoka-strzalkowa-gorna
    zyla-wielka-mozgu -> zatoka-prosta
    zyly-mozdzku -> zatoka-prosta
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
});
