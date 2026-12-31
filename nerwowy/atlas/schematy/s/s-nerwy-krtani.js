// Nerwy krtani – krtaniowy górny (zewnętrzna ruchowa, wewnętrzna czuciowa) i wsteczny (mięśnie krtani); wsteczny zawraca pod łukiem aorty po lewej, pod tętnicą podobojczykową po prawej (t. V, s. 230–237)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerwy-krtani', tytul: 'Nerwy krtani', la: 'nervi laryngei', temat: ['nerw-krtaniowy-gorny', 'nerw-krtaniowy-wsteczny'],
  drzewo: `
    < zwoj-dolny-nerwu-blednego = zwój dolny n. X [c1 r1]
    nerw-krtaniowy-gorny = n. krtaniowy górny
      galaz-zewnetrzna-nerwu-krtaniowego-gornego > m. pierścienno-tarczowy [miesien r1]
      galaz-wewnetrzna-nerwu-krtaniowego-gornego > czucie nad szparą głośni [c2]
    < nerw-bledny = n. błędny w klatce piersiowej [r2 c1]
    nerw-krtaniowy-wsteczny = n. krtaniowy wsteczny
      galezie-tchawicze-gorne > tchawica [c1]
      galezie-przelykowe-nerwu-krtaniowego-wstecznego > górny przełyk [c1]
      nerw-krtaniowy-dolny = n. krtaniowy dolny [^]
        galaz-przednia-nerwu-krtaniowego-dolnego > pozostałe mięśnie krtani [miesien r2]
        galaz-tylna-nerwu-krtaniowego-dolnego > m. pierścienno-nalewkowy tylny i nalewkowy [miesien r1]
  `,
  grupy: { 'galaz-sercowa-nerwu-krtaniowego-gornego': ['nerw-krtaniowy-gorny'], 'galezie-gardlowe-nerwu-krtaniowego-gornego': ['galaz-wewnetrzna-nerwu-krtaniowego-gornego'],
    'galezie-naglosniowe': ['galaz-wewnetrzna-nerwu-krtaniowego-gornego'], 'galezie-krtaniowe': ['galaz-wewnetrzna-nerwu-krtaniowego-gornego'], 'fald-nerwu-krtaniowego': ['galaz-wewnetrzna-nerwu-krtaniowego-gornego'],
    'galaz-laczaca-nerwu-krtaniowego-gornego-z-nerwem-krtaniowym-dolnym': ['galaz-wewnetrzna-nerwu-krtaniowego-gornego', 'galaz-tylna-nerwu-krtaniowego-dolnego'],
    'galezie-gardlowe-nerwu-krtaniowego-wstecznego': ['nerw-krtaniowy-wsteczny'] },
  karty: {
    'nerw-krtaniowy-gorny': { opis: 'Początek: dół zwoju dolnego n. X. Rozdwaja się na gałąź ruchową (zewnętrzną) i czuciową (wewnętrzną).', zrodlo: 't. V, s. 230' },
    'nerw-krtaniowy-wsteczny': { opis: 'Zawraca w klatce piersiowej: po lewej pod łukiem aorty (bocznie od więzadła tętniczego), po prawej pod tętnicą podobojczykową, i wraca do krtani w bruździe między tchawicą a przełykiem.', zrodlo: 't. V, s. 233–234' },
    'nerw-krtaniowy-dolny': { opis: 'Końcowy odcinek nerwu wstecznego po przebiciu zwieracza gardła dolnego. Porusza wszystkie mięśnie krtani oprócz pierścienno-tarczowego i czuje błonę śluzową poniżej szpary głośni.', zrodlo: 't. V, s. 234–235' },
    'galaz-wewnetrzna-nerwu-krtaniowego-gornego': { opis: 'Czucie błony śluzowej krtani do szpary głośni, okolica nagłośni; łączy się z gałęzią tylną nerwu krtaniowego dolnego.', zrodlo: 't. V, s. 233' },
  },
});
