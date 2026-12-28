// Cztery zwoje głowy – ten sam układ cztery razy: nerw z włóknami przywspółczulnymi, zwój (tu przełączenie), narząd (t. V, s. 176, 189, 195, 202, 205)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-cztery-zwoje', tytul: 'Cztery zwoje głowy', la: 'ganglia parasympathica capitis', temat: ['zwoje-przywspolczulne-nerwow-czaszkowych'],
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
