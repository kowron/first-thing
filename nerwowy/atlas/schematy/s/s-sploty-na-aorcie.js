// Sploty na aorcie – pionowy ciąg od splotu trzewnego do splotu podbrzusznego dolnego, z dopływami i splotami wtórnymi (t. V, s. 286–292)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-sploty-na-aorcie', tytul: 'Sploty na aorcie', la: 'plexus autonomici abdominales', temat: ['splot-trzewny'],
  uklad: `
    nerw-trzewny-wiekszy = n. trzewny większy [ws] | splot-trzewny = splot trzewny | splot-krezkowy-gorny = splot krezkowy górny
     | | splot-nerkowy = splot nerkowy
    nerwy-trzewne-ledzwiowe = nn. trzewne lędźwiowe [ws] | splot-miedzykrezkowy = splot międzykrezkowy | splot-krezkowy-dolny = splot krezkowy dolny
     | | splot-odbytniczy-gorny = splot odbytniczy górny
     | splot-podbrzuszny-gorny = splot podbrzuszny górny | splot-biodrowy = splot biodrowy
    nerwy-trzewne-krzyzowe = nn. trzewne krzyżowe [ws] | nerwy-podbrzuszne = nn. podbrzuszne |
    nerwy-trzewne-miedniczne = nn. trzewne miedniczne [przyw] | splot-podbrzuszny-dolny = splot podbrzuszny dolny | splot-odbytniczy-srodkowy = sploty narządów miednicy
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
    splot-podbrzuszny-dolny -> splot-odbytniczy-srodkowy [x2 wspol przyw]
  `,
  grupy: {
    'zwoje-ledzwiowe': ['nerwy-trzewne-ledzwiowe'], 'zwoje-krzyzowe': ['nerwy-trzewne-krzyzowe'],
    'granica-unerwienia-na-okreznicy-poprzecznej': ['splot-krezkowy-gorny', 'splot-krezkowy-dolny'],
    'splot-moczowodowy': ['splot-nerkowy'], 'splot-jadrowy': ['splot-nerkowy'], 'splot-jajnikowy': ['splot-nerkowy'],
    'galezie-trzustkowo-dwunastnicze': ['splot-krezkowy-gorny'], 'galezie-jelitowe': ['splot-krezkowy-gorny'], 'galezie-okreznicze': ['splot-krezkowy-gorny'],
    'splot-odbytniczy-dolny': ['splot-odbytniczy-srodkowy'],
  },
  karty: {
    'splot-trzewny': { opis: 'Największy splot autonomiczny; otacza pień trzewny. Ku dołowi przechodzi w splot międzykrezkowy.', zrodlo: 't. V, s. 286' },
    'splot-krezkowy-gorny': { opis: 'Idzie z t. krezkową górną do trzustki, dwunastnicy, jelita cienkiego i grubego – do granicy środkowej i lewej trzeciej części okrężnicy poprzecznej.', zrodlo: 't. V, s. 289' },
    'splot-nerkowy': { opis: 'Towarzyszy t. nerkowej. Ze splotu nerkowego odchodzą gałązki do moczowodu; splot jądrowy lub jajnikowy ma tu jeden z korzeni.', zrodlo: 't. V, s. 288' },
    'splot-miedzykrezkowy': { opis: 'Od początku t. krezkowej górnej do odejścia t. krezkowej dolnej, na aorcie.', zrodlo: 't. V, s. 289' },
    'splot-krezkowy-dolny': { opis: 'Idzie z t. krezkową dolną do lewej trzeciej części okrężnicy poprzecznej, okrężnicy zstępującej, esowatej i odbytnicy.', zrodlo: 't. V, s. 289–290' },
    'splot-podbrzuszny-gorny': { opis: 'Przed dolnym odcinkiem aorty i wzgórkiem; poniżej wzgórka dzieli się na prawy i lewy n. podbrzuszny.', zrodlo: 't. V, s. 290' },
    'splot-podbrzuszny-dolny': { opis: 'Na dnie miednicy, po obu stronach odbytnicy i pęcherza; daje sploty narządów miednicy.', zrodlo: 't. V, s. 292' },
  },
});
