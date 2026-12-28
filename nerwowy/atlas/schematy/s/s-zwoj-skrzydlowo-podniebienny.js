// Zwój skrzydłowo-podniebienny – trzy korzenie wchodzą, cztery grupy gałęzi wychodzą (t. V, s. 193–197)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-zwoj-skrzydlowo-podniebienny', tytul: 'Zwój skrzydłowo-podniebienny', la: 'ganglion pterygopalatinum', temat: ['zwoj-skrzydlowo-podniebienny'],
  drzewo: `
    < korzen-przywspolczulny-zwoju-skrzydlowo-podniebiennego = n. skalisty większy [p1]
    < korzen-wspolczulny-zwoju-skrzydlowo-podniebiennego = n. skalisty głęboki [w1]
    < korzen-czuciowy-zwoju-skrzydlowo-podniebiennego = nn. skrzydłowo-podniebienne [c1]
    zwoj-skrzydlowo-podniebienny
      galezie-nosowe-tylne > błona śluzowa nosa [p2 c1 w1]
      nerwy-podniebienne > podniebienie [p2 c1 w1]
      galezie-oczodolowe-zwoju-skrzydlowo-podniebiennego > oczodół i komórki sitowe [p1 c1]
      galaz-gardlowa-zwoju-skrzydlowo-podniebiennego > gardło [p1 c1]
      galaz-laczaca-nerwu-lzowego-z-nerwem-jarzmowym = przez n. szczękowy > gruczoł łzowy [gruczol p1]
  `,
  grupy: { 'nerw-kanalu-skrzydlowego': ['korzen-przywspolczulny-zwoju-skrzydlowo-podniebiennego', 'korzen-wspolczulny-zwoju-skrzydlowo-podniebiennego'], 'kanal-skrzydlowy': ['korzen-przywspolczulny-zwoju-skrzydlowo-podniebiennego', 'korzen-wspolczulny-zwoju-skrzydlowo-podniebiennego'],
    'nerw-skalisty-wiekszy': ['korzen-przywspolczulny-zwoju-skrzydlowo-podniebiennego'], 'nerw-posredni': ['korzen-przywspolczulny-zwoju-skrzydlowo-podniebiennego'], 'jadro-slinowe-gorne': ['korzen-przywspolczulny-zwoju-skrzydlowo-podniebiennego'], 'otwor-poszarpany': ['korzen-przywspolczulny-zwoju-skrzydlowo-podniebiennego'],
    'nerw-skalisty-gleboki': ['korzen-wspolczulny-zwoju-skrzydlowo-podniebiennego'], 'splot-szyjno-tetniczy-wewnetrzny': ['korzen-wspolczulny-zwoju-skrzydlowo-podniebiennego'],
    'nerwy-skrzydlowo-podniebienne': ['korzen-czuciowy-zwoju-skrzydlowo-podniebiennego'], 'nerw-szczekowy': ['korzen-czuciowy-zwoju-skrzydlowo-podniebiennego'], 'dol-skrzydlowo-podniebienny': ['zwoj-skrzydlowo-podniebienny'],
    'galezie-nosowe-tylne-gorne-boczne': ['galezie-nosowe-tylne'], 'galezie-nosowe-tylne-gorne-przysrodkowe': ['galezie-nosowe-tylne'], 'galezie-nosowe-tylne-dolne-boczne': ['galezie-nosowe-tylne'], 'otwor-klinowo-podniebienny': ['galezie-nosowe-tylne'],
    'nerw-nosowo-podniebienny': ['galezie-nosowe-tylne'], 'nerw-przysieczny': ['galezie-nosowe-tylne'], 'kanal-przysieczny': ['galezie-nosowe-tylne'],
    'nerw-podniebienny-wiekszy': ['nerwy-podniebienne'], 'otwor-podniebienny-wiekszy': ['nerwy-podniebienne'], 'nerwy-podniebienne-mniejsze': ['nerwy-podniebienne'],
    'nerw-jarzmowy': ['galaz-laczaca-nerwu-lzowego-z-nerwem-jarzmowym'], 'nerw-lzowy': ['galaz-laczaca-nerwu-lzowego-z-nerwem-jarzmowym'] },
  karty: {
    'zwoj-skrzydlowo-podniebienny': { opis: 'Zwój przywspółczulny w dole skrzydłowo-podniebiennym. Przełączają się w nim tylko włókna przywspółczulne; czuciowe i współczulne przechodzą dalej bez przełączenia.', zrodlo: 't. V, s. 195' },
    'korzen-przywspolczulny-zwoju-skrzydlowo-podniebiennego': { opis: 'Nerw skalisty większy (od nerwu twarzowego); w kanale skrzydłowym łączy się z nerwem skalistym głębokim w nerw kanału skrzydłowego.', zrodlo: 't. V, s. 195' },
    'korzen-czuciowy-zwoju-skrzydlowo-podniebiennego': { opis: 'Nerwy skrzydłowo-podniebienne od nerwu szczękowego; ich włókna nie kończą się w zwoju.', zrodlo: 't. V, s. 195' },
    'galaz-laczaca-nerwu-lzowego-z-nerwem-jarzmowym': { opis: 'Włókna wydzielnicze do gruczołu łzowego: ze zwoju wracają nerwami skrzydłowo-podniebiennymi do nerwu szczękowego, dalej przez nerw jarzmowy i tę gałąź do nerwu łzowego.', zrodlo: 't. V, s. 186–187' },
  },
});
