// Nerw podjęzykowy (XII) – przez kanał, łukiem do języka; włókna C1–C2 jadą nim do mięśni podgnykowych (t. V, s. 239–242; t. IV, s. 175)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-podjezykowy', tytul: 'Nerw podjęzykowy (XII)', la: 'nervus hypoglossus',
  drzewo: `
    < jadro-nerwu-podjezykowego
    < galaz-laczaca-nerwu-podjezykowego-ze-splotem-szyjnym = włókna z C1 i C2
    nerw-podjezykowy
      bruzda-boczna-przednia [miejsce]
      kanal-nerwu-podjezykowego [miejsce]
      galaz-oponowa-nerwu-podjezykowego > opona tylnego dołu czaszki [^ c1]
      galezie-laczace-nerwu-podjezykowego-ze-zwojem-szyjnym-gornym = zwój szyjny górny [^ w1 nerw]
      luk-nerwu-podjezykowego [miejsce]
      galaz-laczaca-nerwu-podjezykowego-z-nerwem-jezykowym = z nerwem językowym [^ c1 nerw]
      galaz-gorna-petli-szyjnej > pętla szyjna [v r3 miesien]
      galaz-do-miesnia-tarczowo-gnykowego-i-brodkowo-gnykowego = g. tarczowo-gnykowa i bródkowo-gnykowa [v r3 miesien]
      galezie-jezykowe-nerwu-podjezykowego > mięśnie języka [pien r6 miesien]
  `,
  karty: {
    'nerw-podjezykowy': { opis: 'Zaopatruje wszystkie mięśnie języka. Przy porażeniu jednostronnym wysunięty język zbacza w stronę porażoną.', zrodlo: 't. V, s. 239–242' },
    'galaz-gorna-petli-szyjnej': { opis: 'Prowadzi włókna 1. i 2. nerwu szyjnego, które tylko biegną razem z nerwem podjęzykowym. Łączy się z gałęzią dolną w pętlę szyjną.', zrodlo: 't. V, s. 241' },
    'galaz-do-miesnia-tarczowo-gnykowego-i-brodkowo-gnykowego': { opis: 'Włókna pochodzą z nerwów szyjnych, nerw podjęzykowy jest dla nich tylko drogą.', zrodlo: 't. V, s. 241' },
    'galezie-laczace-nerwu-podjezykowego-ze-zwojem-szyjnym-gornym': { opis: 'Dopływ, nie odpływ: ze zwoju wchodzą do nerwu włókna naczynioruchowe dla naczyń języka.', zrodlo: 't. V, s. 241' },
    'galaz-laczaca-nerwu-podjezykowego-z-nerwem-jezykowym': { opis: 'Dopływ, nie odpływ: nerw językowy oddaje nerwowi podjęzykowemu włókna czuciowe.', zrodlo: 't. V, s. 202, 241' },
  },
});
