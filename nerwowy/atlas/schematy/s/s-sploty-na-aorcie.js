// Sploty na aorcie – pionowy ciąg od splotu trzewnego do splotu podbrzusznego dolnego, z dopływami i splotami wtórnymi (t. V, s. 286–292)
import { polaczenia } from '../rdzen/klocki.js';
import BRZUCH from '../plytki/brzuch-aorta.js';

export default polaczenia({
  id: 's-sploty-na-aorcie', tytul: 'Sploty na aorcie', la: 'plexus autonomici abdominales', temat: ['splot-trzewny'],
  plansza: { plytka: BRZUCH, margines: 260 }, gdzie: { 'splot-trzewny': [4, -54.8, [5.9, 4.6]], 'splot-krezkowy-gorny': [-19.8, 2, 0], 'splot-nerkowy': [31.7, -27.1, 0], 'splot-miedzykrezkowy': [4, -17.8, [2.9, 9.2]], 'splot-krezkowy-dolny': [22.4, 32.3, 0], 'splot-odbytniczy-gorny': [9.2, 68, 0], 'splot-podbrzuszny-gorny': [1.3, 41.6, [4.6, 5.9]], 'splot-biodrowy': [27.7, 62.7, 0], 'splot-podbrzuszny-dolny': [-22.4, 103.6, [3.3, 5.9]], 'splot-odbytniczy-srodkowy': [-2.6, 123.4, 0] }, tory: { 'nerw-trzewny-wiekszy': [[-14.5, -128.7], [-9.2, -82.5]], 'nerwy-trzewne-ledzwiowe': [[-18.5, -23.1], [-7.9, -19.1]], 'nerwy-podbrzuszne': [[-6.6, 62.7], [-15.8, 85.1]], 'nerwy-trzewne-krzyzowe': [[-9.2, 83.8], [-17.2, 94.4]], 'nerwy-trzewne-miedniczne': [[-9.2, 111.5], [-15.8, 108.9]] },
  uklad: `
    nerw-trzewny-wiekszy = n. trzewny większy [ws] | splot-trzewny = splot trzewny | splot-krezkowy-gorny = splot krezkowy górny
     | | splot-nerkowy = splot nerkowy
    nerwy-trzewne-ledzwiowe = nn. trzewne lędźwiowe [ws] | splot-miedzykrezkowy = splot międzykrezkowy | splot-krezkowy-dolny = splot krezkowy dolny
     | | splot-odbytniczy-gorny = splot odbytniczy górny
     | splot-podbrzuszny-gorny = splot podbrzuszny górny | splot-biodrowy = splot biodrowy
    nerwy-trzewne-krzyzowe = nn. trzewne krzyżowe [ws] | nerwy-podbrzuszne = nn. podbrzuszne |
    nerwy-trzewne-miedniczne = nn. trzewne miedniczne [pw] | splot-podbrzuszny-dolny = splot podbrzuszny dolny | splot-odbytniczy-srodkowy = sploty narządów miednicy
  `,
  polaczenia: `
    nerw-trzewny-wiekszy -> splot-trzewny [x2 wspol]
    nerwy-trzewne-ledzwiowe -> splot-miedzykrezkowy [x2 wspol]
    splot-trzewny -> splot-miedzykrezkowy [x3 wspol]
    splot-miedzykrezkowy -> splot-podbrzuszny-gorny [x3 wspol]
    splot-podbrzuszny-gorny -> nerwy-podbrzuszne [x3 wspol]
    nerwy-podbrzuszne -> splot-podbrzuszny-dolny [x3 wspol]
    nerwy-trzewne-krzyzowe -> splot-podbrzuszny-dolny [x2 wspol]
    nerwy-trzewne-miedniczne -> splot-podbrzuszny-dolny [x2 przyw]
    splot-trzewny -> splot-krezkowy-gorny [x2 wspol]
    splot-trzewny -> splot-nerkowy [x1 wspol]
    splot-miedzykrezkowy -> splot-krezkowy-dolny [x2 wspol]
    splot-miedzykrezkowy -> splot-odbytniczy-gorny [x1 wspol]
    splot-podbrzuszny-gorny -> splot-biodrowy [x1 wspol]
    splot-podbrzuszny-dolny -> splot-odbytniczy-srodkowy [wspol]
    splot-podbrzuszny-dolny -> splot-odbytniczy-srodkowy [przyw]
  `,
  grupy: {
    'zwoje-ledzwiowe': ['nerwy-trzewne-ledzwiowe'], 'zwoje-krzyzowe': ['nerwy-trzewne-krzyzowe'],
    'granica-unerwienia-na-okreznicy-poprzecznej': ['splot-krezkowy-gorny', 'splot-krezkowy-dolny'],
    'splot-moczowodowy': ['splot-nerkowy'], 'splot-jadrowy': ['splot-nerkowy'], 'splot-jajnikowy': ['splot-nerkowy'],
    'galezie-trzustkowo-dwunastnicze': ['splot-krezkowy-gorny'], 'galezie-jelitowe': ['splot-krezkowy-gorny'], 'galezie-okreznicze': ['splot-krezkowy-gorny'],
    'splot-odbytniczy-dolny': ['splot-odbytniczy-srodkowy'],
  },
  karty: {
    'nerwy-trzewne-ledzwiowe': { opis: 'Na rysunku tylko do splotu międzykrezkowego; część z nich dochodzi też do splotu trzewnego, nerkowego i podbrzusznego górnego.', zrodlo: 't. V, s. 286, 290' },
    'splot-trzewny': { opis: 'Największy splot autonomiczny; otacza pień trzewny. Niżej jego przedłużeniem jest splot międzykrezkowy.', zrodlo: 't. V, s. 286' },
    'splot-krezkowy-gorny': { opis: 'Rozchodzi się wzdłuż t. krezkowej górnej: trzustka, dwunastnica, jelito cienkie i grube, aż po 2/3 poprzecznicy.', zrodlo: 't. V, s. 289' },
    'splot-nerkowy': { opis: 'Towarzyszy t. nerkowej. Ze splotu nerkowego odchodzą gałązki do moczowodu; splot jądrowy lub jajnikowy ma tu jeden z korzeni.', zrodlo: 't. V, s. 288' },
    'splot-miedzykrezkowy': { opis: 'Leży na aorcie, między odejściami obu tętnic krezkowych.', zrodlo: 't. V, s. 289' },
    'splot-krezkowy-dolny': { opis: 'Idzie z t. krezkową dolną do lewej trzeciej części okrężnicy poprzecznej, okrężnicy zstępującej, esowatej i odbytnicy.', zrodlo: 't. V, s. 289–290' },
    'splot-podbrzuszny-gorny': { opis: 'Przed dolnym odcinkiem aorty i wzgórkiem; poniżej wzgórka dzieli się na prawy i lewy n. podbrzuszny.', zrodlo: 't. V, s. 290' },
    'splot-podbrzuszny-dolny': { opis: 'Na dnie miednicy, po obu stronach odbytnicy i pęcherza; daje sploty narządów miednicy.', zrodlo: 't. V, s. 292' },
  },
});
