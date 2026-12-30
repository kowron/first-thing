// Splot trzewny: korzenie (nerwy trzewne, lędźwiowe, błędny), trzy zwoje, sploty wtórne nazwane od tętnic (t. V, s. 286–289)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-splot-trzewny', tytul: 'Splot trzewny', la: 'plexus celiacus', temat: ['splot-trzewny'],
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
