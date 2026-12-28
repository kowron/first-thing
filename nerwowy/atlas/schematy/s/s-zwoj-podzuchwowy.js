// Zwój podżuchwowy (i podjęzykowy) – trzy korzenie od nerwu językowego i splotu, gałęzie do ślinianek (t. V, s. 202–203)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-zwoj-podzuchwowy', tytul: 'Zwój podżuchwowy', la: 'ganglion submandibulare', temat: ['zwoj-podzuchwowy'],
  drzewo: `
    < korzen-przywspolczulny-zwoju-podzuchwowego = struna bębenkowa [p1]
    < korzen-wspolczulny-zwoju-podzuchwowego = splot t. twarzowej [w1]
    < korzen-czuciowy-zwoju-podzuchwowego = n. językowy [c1]
    zwoj-podzuchwowy
      galezie-gruczolowe > ślinianka podżuchwowa [gruczol p2 w1 c1]
      galaz-podjezykowa > ślinianka podjęzykowa [gruczol p1 c1]
  `,
  grupy: { 'struna-bebenkowa': ['korzen-przywspolczulny-zwoju-podzuchwowego'], 'nerw-posredni': ['korzen-przywspolczulny-zwoju-podzuchwowego'], 'jadro-slinowe-gorne': ['korzen-przywspolczulny-zwoju-podzuchwowego'],
    'nerw-jezykowy': ['korzen-czuciowy-zwoju-podzuchwowego'], 'galezie-laczace-zwoju-podzuchwowego-z-nerwem-jezykowym': ['korzen-czuciowy-zwoju-podzuchwowego'],
    'splot-tetnicy-twarzowej': ['korzen-wspolczulny-zwoju-podzuchwowego'], 'zwoj-szyjny-gorny': ['korzen-wspolczulny-zwoju-podzuchwowego'], 'zwoj-podjezykowy': ['galaz-podjezykowa'] },
  karty: {
    'zwoj-podzuchwowy': { opis: 'Zwój przywspółczulny pod nerwem językowym, nad ślinianką podżuchwową. Przełączają się w nim tylko włókna przywspółczulne.', zrodlo: 't. V, s. 202–203' },
    'korzen-przywspolczulny-zwoju-podzuchwowego': { opis: 'Przedzwojowe włókna przywspółczulne ze struny bębenkowej (nerw twarzowy), dochodzące drogą nerwu językowego.', zrodlo: 't. V, s. 202' },
    'galaz-podjezykowa': { opis: 'Włókna wydzielnicze dla ślinianki podjęzykowej pochodzą ze zwoju podżuchwowego, przypuszczalnie także z komórek rozsianych po nerwie (zwój podjęzykowy).', zrodlo: 't. V, s. 202' },
  },
});
