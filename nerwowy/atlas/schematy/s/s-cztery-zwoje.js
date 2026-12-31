// Cztery zwoje głowy – ten sam układ cztery razy: nerw z włóknami przywspółczulnymi, zwój (tu przełączenie), narząd (t. V, s. 176, 189, 195, 202, 205)
import { polaczenia } from '../rdzen/klocki.js';
import GLOWA from '../plytki/glowa-srodek.js';
import NARZADY from '../plytki/glowa-narzady.js';

export default polaczenia({
  id: 's-cztery-zwoje', tytul: 'Cztery zwoje głowy', la: 'ganglia parasympathica capitis', temat: ['zwoje-przywspolczulne-nerwow-czaszkowych'],
  plansza: { plytka: GLOWA, margines: 250, kadr: [-48, 100, -108, 72], wstawki: [{ p: NARZADY, u: 0, v: 0, sk: 1, nakladka: 1 }] }, gdzie: { 'zwoj-rzeskowy': [-35, -2, [3, 2.4]], 'zwoj-skrzydlowo-podniebienny': [-36, 19, [3, 2.6]], 'zwoj-podzuchwowy': [-40, 56, [3, 2.4]], 'zwoj-uszny': [-16, 24, [2.6, 3]], 'miesien-zwieracz-zrenicy': [-69, -2, 0], 'gruczol-lzowy': [-63, -16, 0], 'galezie-gruczolowe': [-46, 68, 0], 'galezie-przyusznicze': [-8, 40, 0] }, tory: { 'nerw-okoruchowy': [[13, -24], [4, -15], [-14, -9]], 'nerw-skalisty-wiekszy': [[21, 0], [8, 7], [-8, 11], [-22, 15]], 'struna-bebenkowa': [[22, 4], [9, 11], [6, 24], [-6, 31], [-22, 40], [-34, 50]], 'nerw-skalisty-mniejszy': [[27, 13], [14, 22], [5, 16], [-6, 15]], 'galezie-gruczolowe': [[-46, 68]], 'galezie-przyusznicze': [[-8, 40]] },
  uklad: `
    nerw-okoruchowy = n. okoruchowy (III) [pw] | zwoj-rzeskowy [zwoj] | miesien-zwieracz-zrenicy = m. rzęskowy i zwieracz źrenicy
    nerw-skalisty-wiekszy = n. skalisty większy (VII) [pw] | zwoj-skrzydlowo-podniebienny = zwój skrzydłowo- podniebienny [zwoj] | gruczol-lzowy = gruczoł łzowy i gruczoły nosa
    struna-bebenkowa = struna bębenkowa (VII) [pw] | zwoj-podzuchwowy [zwoj] | galezie-gruczolowe = ślinianki podżuchwowa i podjęzykowa
    nerw-skalisty-mniejszy = n. skalisty mniejszy (IX) [pw] | zwoj-uszny [zwoj] | galezie-przyusznicze = ślinianka przyuszna
  `,
  polaczenia: `
    nerw-okoruchowy -> zwoj-rzeskowy [x3 przyw]
    zwoj-rzeskowy -> miesien-zwieracz-zrenicy [x2 przyw]
    nerw-skalisty-wiekszy -> zwoj-skrzydlowo-podniebienny [x3 przyw]
    zwoj-skrzydlowo-podniebienny -> gruczol-lzowy [x2 przyw]
    struna-bebenkowa -> zwoj-podzuchwowy [x3 przyw]
    zwoj-podzuchwowy -> galezie-gruczolowe [x2 przyw]
    nerw-skalisty-mniejszy -> zwoj-uszny [x3 przyw]
    zwoj-uszny -> galezie-przyusznicze [x2 przyw]
  `,
  grupy: { 'korzen-okoruchowy-zwoju-rzeskowego': ['nerw-okoruchowy'], 'nerwy-rzeskowe-krotkie': ['zwoj-rzeskowy'], 'korzen-przywspolczulny-zwoju-skrzydlowo-podniebiennego': ['nerw-skalisty-wiekszy'],
    'korzen-przywspolczulny-zwoju-podzuchwowego': ['struna-bebenkowa'], 'korzen-przywspolczulny-zwoju-usznego': ['nerw-skalisty-mniejszy'], 'jadro-dodatkowe-nerwu-okoruchowego': ['nerw-okoruchowy'], 'nerw-twarzowy': ['nerw-skalisty-wiekszy', 'struna-bebenkowa'], 'jadro-slinowe-gorne': ['nerw-skalisty-wiekszy', 'struna-bebenkowa'],
    'nerw-jezykowo-gardlowy': ['nerw-skalisty-mniejszy'], 'jadro-slinowe-dolne': ['nerw-skalisty-mniejszy'], 'zwoj-szyjny-gorny': ['zwoj-rzeskowy', 'zwoj-skrzydlowo-podniebienny', 'zwoj-podzuchwowy', 'zwoj-uszny'],
    'korzen-czuciowy-zwoju-rzeskowego': ['zwoj-rzeskowy'], 'korzen-wspolczulny-zwoju-rzeskowego': ['zwoj-rzeskowy'],
    'korzen-czuciowy-zwoju-skrzydlowo-podniebiennego': ['zwoj-skrzydlowo-podniebienny'], 'korzen-wspolczulny-zwoju-skrzydlowo-podniebiennego': ['zwoj-skrzydlowo-podniebienny'],
    'zwoj-podjezykowy': ['zwoj-podzuchwowy'], 'korzen-czuciowy-zwoju-podzuchwowego': ['zwoj-podzuchwowy'], 'korzen-wspolczulny-zwoju-podzuchwowego': ['zwoj-podzuchwowy'],
    'korzen-czuciowy-zwoju-usznego': ['zwoj-uszny'], 'korzen-wspolczulny-zwoju-usznego': ['zwoj-uszny'] },
  karty: {
    'zwoj-rzeskowy': { opis: 'Włókna przywspółczulne przełączają się w zwoju. Korzenie czuciowy i współczulny też wchodzą do zwoju, ale przechodzą bez przełączenia.', zrodlo: 't. V, s. 189' },
    'zwoj-skrzydlowo-podniebienny': { opis: 'Przełączają się tylko włókna przywspółczulne; korzenie czuciowy (od nerwu szczękowego) i współczulny (nerw skalisty głęboki) przechodzą bez przełączenia.', zrodlo: 't. V, s. 195' },
    'zwoj-podzuchwowy': { opis: 'Korzeń przywspółczulny ze struny bębenkowej; czuciowy od nerwu językowego i współczulny ze splotu tętnicy twarzowej przechodzą bez przełączenia.', zrodlo: 't. V, s. 202–203' },
    'zwoj-uszny': { opis: 'Korzeń przywspółczulny to nerw skalisty mniejszy; włókna czuciowe, ruchowe i współczulne przechodzą bez przełączenia.', zrodlo: 't. V, s. 205–206' },
  },
});
