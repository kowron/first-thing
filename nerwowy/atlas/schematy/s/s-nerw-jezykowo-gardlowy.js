// Nerw językowo-gardłowy (IX) – przez otwór szyjny na szyję; nerw bębenkowy zawraca do ucha i prowadzi do przyusznicy (t. V, s. 221–227; t. IV, s. 176–178)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-jezykowo-gardlowy', tytul: 'Nerw językowo-gardłowy (IX)', la: 'nervus glossopharyngeus',
  drzewo: `
    < jadro-dwuznaczne
    < jadro-slinowe-dolne
    < jadro-pasma-samotnego
    nerw-jezykowo-gardlowy
      bruzda-boczna-tylna [miejsce]
      otwor-szyjny [miejsce]
      zwoj-gorny-nerwu-jezykowo-gardlowego
      zwoj-dolny-nerwu-jezykowo-gardlowego
        nerw-bebenkowy
          splot-bebenkowy [otwarta]
            nerw-skalisty-mniejszy
              szczelina-klinowo-skalista
              zwoj-uszny [zwoj]
                nerw-uszno-skroniowy > ślinianka przyuszna [~ gruczol p1]
            galezie-bebenkowe > jama bębenkowa [skora]
            galaz-trabkowa > trąbka słuchowa [skora]
      galaz-zatoki-tetnicy-szyjnej > zatoka i kłębek szyjny
      galezie-gardlowe-nerwu-jezykowo-gardlowego > splot gardłowy
      galaz-miesnia-rylcowo-gardlowego = g. do m. rylcowo-gardłowego [miesien]
      galezie-migdalkowe > splot migdałkowy
      galezie-jezykowe-nerwu-jezykowo-gardlowego > tylna część języka [pien skora]
  `,
  grupy: { 'czesc-przysrodkowa-otworu-szyjnego': ['otwor-szyjny'], 'kanalik-bebenkowy': ['nerw-bebenkowy'],
    'rozwor-kanalu-nerwu-skalistego-mniejszego': ['nerw-skalisty-mniejszy'], 'bruzda-nerwu-skalistego-mniejszego': ['nerw-skalisty-mniejszy'] },
  karty: {
    'splot-bebenkowy': { opis: 'Leży na wzgórku jamy bębenkowej. Tworzą go nerw bębenkowy, gałąź od nerwu twarzowego i nerwy szyjno-bębenkowe (współczulne, ze splotu tętnicy szyjnej wewnętrznej).', zrodlo: 't. V, s. 222–223' },
    'nerw-skalisty-mniejszy': { opis: 'Prowadzi włókna przedzwojowe dla ślinianki przyusznej: przełączają się w zwoju usznym i dochodzą do niej nerwem uszno-skroniowym.', zrodlo: 't. V, s. 224' },
  },
});
