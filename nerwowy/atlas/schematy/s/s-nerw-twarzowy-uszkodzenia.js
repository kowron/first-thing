// Nerw twarzowy – po kolei, co odchodzi i co przestaje działać poniżej uszkodzenia (t. IV, s. 183, 240; t. V, s. 215–218)
import { polaczenia } from '../rdzen/klocki.js';
import GLOWA from '../plytki/glowa-srodek.js';

export default polaczenia({
  id: 's-nerw-twarzowy-uszkodzenia', rodzina: 'droga', tytul: 'Nerw twarzowy – uszkodzenia', la: 'nervus facialis', temat: ['nerw-twarzowy'],
  plansza: { plytka: GLOWA, margines: 250, lam: 1 }, gdzie: { '~kora': [8, -108], 'jadro-nerwu-twarzowego': [24, 5, [3, 4]], 'otwor-rylcowo-sutkowy': [8, 32, 0], 'nerw-skalisty-wiekszy': [-34, 16, 0], 'nerw-strzemiaczkowy': [-2, 18, 0], 'struna-bebenkowa': [-32, 44, 0], 'galaz-gorna-splotu-przyuszniczego': [-72, -34, 0], 'galaz-dolna-splotu-przyuszniczego': [-72, 58, 0] }, tory: { 'droga-korowo-jadrowa': [[8, -104], [13, -50], [17, -20]], 'nerw-twarzowy': [[16, 6]], 'kanal-nerwu-twarzowego': [[6, 9]], 'nerw-skalisty-wiekszy': [[-10, 10], [-34, 16]], 'struna-bebenkowa': [[4, 26], [-10, 32], [-32, 44]], 'galaz-gorna-splotu-przyuszniczego': [[-6, 30], [-34, 4], [-72, -34]], 'galaz-dolna-splotu-przyuszniczego': [[-8, 38], [-34, 52], [-72, 58]] },
  uklad: `
    | ~kora = kora ruchowa |
    | jadro-nerwu-twarzowego |
    | kanal-nerwu-twarzowego | nerw-skalisty-wiekszy = n. skalisty większy / łzy
    | | nerw-strzemiaczkowy = n. strzemiączkowy / słuch
    | | struna-bebenkowa = struna bębenkowa / smak i ślina
    | otwor-rylcowo-sutkowy |
    galaz-gorna-splotu-przyuszniczego = gałąź górna / czoło, oko | | galaz-dolna-splotu-przyuszniczego = gałąź dolna / usta, szyja
  `,
  polaczenia: `
    ~kora -> jadro-nerwu-twarzowego : droga-korowo-jadrowa [ruch x2 1]
    jadro-nerwu-twarzowego -> kanal-nerwu-twarzowego : nerw-twarzowy [ruch x3 1]
    kanal-nerwu-twarzowego -> nerw-skalisty-wiekszy [przyw]
    kanal-nerwu-twarzowego -> nerw-strzemiaczkowy [ruch]
    kanal-nerwu-twarzowego -> struna-bebenkowa [czucie]
    kanal-nerwu-twarzowego -> otwor-rylcowo-sutkowy [ruch x3]
    otwor-rylcowo-sutkowy -> galaz-gorna-splotu-przyuszniczego [ruch x2]
    otwor-rylcowo-sutkowy -> galaz-dolna-splotu-przyuszniczego [ruch x2]
  `,
});
