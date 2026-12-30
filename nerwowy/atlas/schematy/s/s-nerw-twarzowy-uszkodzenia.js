// Nerw twarzowy – po kolei, co odchodzi i co przestaje działać poniżej uszkodzenia (t. IV, s. 183, 240; t. V, s. 215–218)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-nerw-twarzowy-uszkodzenia', rodzina: 'droga', tytul: 'Nerw twarzowy – uszkodzenia', la: 'nervus facialis', temat: ['nerw-twarzowy'],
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
