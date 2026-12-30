// Splot krzyżowy i guziczny: L4–Co; gałęzie krótkie do mięśni, gałęzie długie przez otwór nad i pod mięśniem gruszkowatym (t. V, s. 95–98, 116–146)
import { splot } from '../rdzen/klocki.js';

export default splot({
  id: 's-splot-krzyzowy', tytul: 'Splot krzyżowy i guziczny', la: 'plexus sacralis', temat: ['splot-krzyzowy'],
  korzenie: 'L4 L5 S1 S2 S3 S4 S5 Co',
  pnie: { 'pien-ledzwiowo-krzyzowy': 'L4 L5', 'splot-guziczny': 'S4 S5 Co' },
  nerwy: `
    nerw-widelkowy: L4 > do splotu lędźwiowego [1]
    nerw-posladkowy-gorny: L4 L5 S1 / pien otwor-nadgruszkowy > mm. pośladkowe średni i mały [miesien]
    galaz-do-miesnia-gruszkowatego: S1 S2 > m. gruszkowaty [miesien 1]
    galaz-do-miesnia-zaslaniacza-wewnetrznego-i-blizniaczego-gornego: L5 S1 S2 / pien otwor-podgruszkowy > m. zasłaniacz wewnętrzny [miesien 1]
    galaz-do-miesnia-czworobocznego-uda-i-blizniaczego-dolnego: L4 L5 S1 / pien otwor-podgruszkowy > m. czworoboczny uda [miesien 1]
    nerw-posladkowy-dolny: L5 S1 S2 / pien otwor-podgruszkowy > m. pośladkowy wielki [miesien]
    nerw-kulszowy: L4 L5 S1x2 S2 S3 / pien otwor-podgruszkowy > mięśnie i skóra kończyny dolnej [1]
    nerw-skorny-tylny-uda: S1 S2 S3 / otwor-podgruszkowy > skóra tyłu uda [skora]
    nerw-sromowy: S2 S3 S4 / otwor-podgruszkowy > krocze i narządy płciowe [1]
    nerwy-odbytowo-guziczne: S4 S5 Co / pien > skóra okolicy guzicznej [skora]
    galezie-miesniowe-splotu-guzicznego: S4 S5 Co / pien > m. guziczny, dźwigacz odbytu [miesien 1]
  `,
  grupy: {
    'galezie-dlugie-splotu-krzyzowego': ['nerw-posladkowy-gorny', 'nerw-posladkowy-dolny', 'nerw-skorny-tylny-uda', 'nerw-kulszowy', 'nerw-sromowy', 'nerw-guziczny'],
    'galezie-krotkie-splotu-krzyzowego': ['galaz-do-miesnia-gruszkowatego', 'galaz-do-miesnia-czworobocznego-uda-i-blizniaczego-dolnego', 'galaz-do-miesnia-zaslaniacza-wewnetrznego-i-blizniaczego-gornego'],
    'skladnik-piszczelowy-nerwu-kulszowego': ['nerw-kulszowy'], 'skladnik-strzalkowy-nerwu-kulszowego': ['nerw-kulszowy'], 'otwor-kulszowy-wiekszy': ['otwor-nadgruszkowy', 'otwor-podgruszkowy'],
    'splot-kulszowy': ['nerw-kulszowy', 'nerw-posladkowy-gorny', 'nerw-posladkowy-dolny', 'nerw-skorny-tylny-uda'], 'splot-sromowy': ['nerw-sromowy'], 'nerwy-krzyzowe': ['pien-ledzwiowo-krzyzowy'],
    'splot-ledzwiowo-krzyzowy': ['pien-ledzwiowo-krzyzowy'],
  },
});
