// Trzy sploty klatki piersiowej: co do nich dochodzi od nerwu błędnego (przywspółczulne) i z pnia współczulnego (t. V, s. 229, 235–236, 278–283)
import { polaczenia } from '../rdzen/klocki.js';
import KLATKA from '../plytki/klatka-przelyk.js';

export default polaczenia({
  id: 's-sploty-klatki', tytul: 'Sploty klatki piersiowej', la: 'plexus thoracici', temat: ['splot-przelykowy', 'splot-plucny'],
  plansza: { plytka: KLATKA, margines: 250 }, klamra: ['nerw-bledny', 'zwoje-piersiowe', 'rozwor-przelykowy-przepony'], gdzie: { 'splot-sercowy': [6.4, -48, [4.8, 4]], 'splot-plucny': [-32, -17.6, [4.8, 7.2]], 'splot-aortowy-piersiowy': [16, 24, [4, 9.6]], 'splot-przelykowy': [1.6, 48, [4.8, 11.2]], 'splot-trzewny': [4.8, 128, [6.4, 4.8]], 'galezie-tchawicze-gorne': [-40, -72, 0], 'galezie-przelykowe-nerwu-blednego': [-16, 72, 0] }, tory: { 'galezie-tchawicze-gorne': [[-24, -105.6], [-24, -56]], 'galezie-oskrzelowe': [[-30.4, -88], [-32, -48]], 'galezie-srodpiersiowe': [[28.8, -72], [27.2, -16]], 'galezie-do-splotu-plucnego': [[-52.8, -48], [-43.2, -32]], 'galezie-do-splotu-aortowego-piersiowego': [[44.8, 3.2], [30.4, 12.8]], 'nerw-trzewny-wiekszy': [[43.2, 40], [30.4, 35.2]], 'galezie-przelykowe-nerwu-blednego': [[-16, 72]], 'pien-bledny-przedni': [[4.8, 80], [8, 104]], 'pien-bledny-tylny': [[-3.2, 80], [-1.6, 107.2]] },
  tabela: 1,
  uklad: `
    galezie-tchawicze-gorne = gg. tchawicze | splot-sercowy = splot sercowy | galezie-do-splotu-plucnego = gg. do splotu płucnego
    |
    galezie-oskrzelowe = gg. oskrzelowe | splot-plucny = splot płucny |
    |
    galezie-srodpiersiowe = gg. śródpiersiowe | splot-aortowy-piersiowy = splot aortowy piersiowy | galezie-do-splotu-aortowego-piersiowego = gg. do splotu aortowego
    | | nerw-trzewny-wiekszy = n. trzewny większy
    | splot-przelykowy = splot przełykowy |
    |
    galezie-przelykowe-nerwu-blednego = gg. przełykowe | |
    |
    pien-bledny-przedni = pień błędny przedni | pien-bledny-tylny = pień błędny tylny | splot-trzewny = splot trzewny
  `,
  ramki: {
    'nerw-bledny': ['galezie-tchawicze-gorne', 'galezie-oskrzelowe', 'galezie-srodpiersiowe', 'galezie-przelykowe-nerwu-blednego'],
    'zwoje-piersiowe': ['galezie-do-splotu-plucnego', 'galezie-do-splotu-aortowego-piersiowego', 'nerw-trzewny-wiekszy'],
    'rozwor-przelykowy-przepony': ['pien-bledny-przedni', 'pien-bledny-tylny'],
  },
  polaczenia: `
    galezie-tchawicze-gorne -> splot-plucny [przyw]
    galezie-oskrzelowe -> splot-plucny [przyw x3]
    galezie-do-splotu-plucnego -> splot-plucny [wspol x3]
    splot-sercowy -> splot-plucny [wspol]
    galezie-srodpiersiowe -> splot-aortowy-piersiowy [przyw]
    galezie-do-splotu-aortowego-piersiowego -> splot-aortowy-piersiowy [wspol x3]
    nerw-trzewny-wiekszy -> splot-aortowy-piersiowy [wspol]
    splot-aortowy-piersiowy -> splot-przelykowy [wspol]
    nerw-bledny -> splot-przelykowy [przyw x3]
    splot-przelykowy -> galezie-przelykowe-nerwu-blednego [przyw]
    splot-przelykowy -> pien-bledny-przedni [przyw x3]
    splot-przelykowy -> pien-bledny-tylny [przyw x3]
    splot-aortowy-piersiowy -> splot-trzewny [wspol x3]
  `,
  grupy: {
    'galezie-przelykowe-nerwu-krtaniowego-wstecznego': ['galezie-przelykowe-nerwu-blednego'], 'galezie-tchawicze-dolne': ['galezie-tchawicze-gorne'],
    'galezie-przelykowe-pnia-wspolczulnego': ['zwoje-piersiowe'], 'galezie-tchawicze-pnia-wspolczulnego': ['zwoje-piersiowe'],
  },
});
