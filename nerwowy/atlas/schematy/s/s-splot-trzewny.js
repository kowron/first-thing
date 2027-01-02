// Splot trzewny: korzenie (nerwy trzewne, lędźwiowe, błędny), trzy zwoje, sploty wtórne nazwane od tętnic (t. V, s. 286–289)
import { polaczenia } from '../rdzen/klocki.js';
import BRZUCH from '../plytki/brzuch-aorta.js';

export default polaczenia({
  id: 's-splot-trzewny', tytul: 'Splot trzewny', la: 'plexus celiacus', temat: ['splot-trzewny'],
  plansza: { plytka: BRZUCH, margines: 260, odGory: 124 }, obrys: ['splot-trzewny'], gdzie: { 'zwoj-trzewny': [-5.3, -56.1, [4, 3.3]], 'zwoj-aortowo-nerkowy': [-10.6, -36.3, [2.6, 2.2]], 'zwoj-krezkowy-gorny': [5.3, -40.3, [2.9, 2.4]], 'splot-aortowy-piersiowy': [7.9, -108.9, 0], 'splot-miedzykrezkowy': [4, -13.9, [2.6, 5.9]], 'splot-przeponowy': [-26.4, -87.8, 0], 'splot-nadnerczowy': [-29, -58.7, 0], 'splot-nerkowy': [-30.4, -24.4, 0], 'splot-sledzionowy': [50.2, -60.1, 0], 'splot-krezkowy-gorny': [22.4, -9.9, 0], 'splot-zoladkowy-gorny': [29, -83.8, 0], 'splot-watrobowy': [-34.3, -71.9, 0], 'splot-zoladkowo-dwunastniczy': [-46.2, -42.9, 0] }, tory: { 'nerw-trzewny-wiekszy': [[-14.5, -128.7], [-11.9, -89.1]], 'nerw-trzewny-mniejszy': [[-17.2, -102.3], [-15.2, -69.3]], 'nerw-trzewny-najnizszy': [[-19.1, -75.9], [-16.5, -53.5]], 'nerwy-trzewne-ledzwiowe': [[-17.2, -9.9], [-13.2, -29.7]], 'galezie-trzewne-nerwu-blednego': [[1.3, -128.7], [-1.3, -89.1]] },
  tabela: 1,
  uklad: `
    nerw-trzewny-wiekszy = n. trzewny większy | splot-aortowy-piersiowy = splot aortowy piersiowy | splot-przeponowy = splot przeponowy
    nerw-trzewny-mniejszy = n. trzewny mniejszy | | splot-nadnerczowy = splot nadnerczowy
    nerw-trzewny-najnizszy = n. trzewny najniższy | zwoj-trzewny = zwój trzewny | splot-nerkowy = splot nerkowy
    nerwy-trzewne-ledzwiowe = nn. trzewne lędźwiowe | zwoj-aortowo-nerkowy = zwój aortowo-nerkowy | splot-sledzionowy = splot śledzionowy
    | zwoj-krezkowy-gorny = zwój krezkowy górny | splot-krezkowy-gorny = splot krezkowy górny
    galezie-trzewne-nerwu-blednego = gg. trzewne n. błędnego | | splot-zoladkowy-gorny = splot żołądkowy górny
    | | splot-watrobowy = splot wątrobowy
    | splot-miedzykrezkowy = splot międzykrezkowy | splot-zoladkowo-dwunastniczy = splot żołądkowo-dwunastniczy
  `,
  ramki: {
    'splot-trzewny': ['zwoj-trzewny', 'zwoj-aortowo-nerkowy', 'zwoj-krezkowy-gorny'],
  },
  polaczenia: `
    nerw-trzewny-wiekszy -> splot-trzewny [wspol x3]
    nerw-trzewny-mniejszy -> splot-trzewny [wspol x2]
    nerw-trzewny-najnizszy -> splot-trzewny [wspol]
    nerwy-trzewne-ledzwiowe -> splot-trzewny [wspol x2]
    galezie-trzewne-nerwu-blednego -> splot-trzewny [przyw x3]
    splot-aortowy-piersiowy -> splot-trzewny [wspol x2]
    splot-trzewny -> splot-miedzykrezkowy [z2 x3]
    splot-trzewny -> splot-przeponowy [z2]
    splot-trzewny -> splot-nadnerczowy [z2]
    splot-trzewny -> splot-nerkowy [z2]
    splot-trzewny -> splot-sledzionowy [z2]
    splot-trzewny -> splot-krezkowy-gorny [z2]
    splot-trzewny -> splot-zoladkowy-gorny [z2]
    splot-trzewny -> splot-watrobowy [z2]
    splot-watrobowy -> splot-zoladkowo-dwunastniczy [z2]
  `,
  grupy: {
    'galaz-tylna-przeponowo-brzuszna': ['splot-przeponowy'], 'zwoj-przeponowy': ['splot-przeponowy'],
    'zwoje-nerkowe': ['splot-nerkowy'], 'splot-moczowodowy': ['splot-nerkowy'], 'splot-jadrowy': ['splot-nerkowy'], 'splot-jajnikowy': ['splot-nerkowy'], 'galaz-nerkowa-nerwu-trzewnego-mniejszego': ['nerw-trzewny-mniejszy'],
    'pien-bledny-tylny': ['galezie-trzewne-nerwu-blednego'], 'pien-bledny-przedni': ['splot-watrobowy'], 'galezie-watrobowe': ['splot-watrobowy'], 'splot-pecherzykowy': ['splot-watrobowy'],
    'splot-zoladkowy-dolny': ['splot-zoladkowo-dwunastniczy'],
    'splot-zoladkowy-przedni': ['splot-zoladkowy-gorny'], 'splot-zoladkowy-tylny': ['splot-zoladkowy-gorny'], 'galezie-zoladkowe-przednie': ['splot-zoladkowy-gorny'], 'galezie-zoladkowe-tylne': ['splot-zoladkowy-gorny'],
    'galezie-trzustkowo-dwunastnicze': ['splot-krezkowy-gorny'], 'galezie-jelitowe': ['splot-krezkowy-gorny'], 'galezie-okreznicze': ['splot-krezkowy-gorny'],
    'zwoje-przedkregowe': ['zwoj-trzewny', 'zwoj-aortowo-nerkowy', 'zwoj-krezkowy-gorny'],
  },
});
