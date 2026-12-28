// Nerw zasłonowy – kanał zasłonowy i dwie gałęzie końcowe (t. V, s. 113–116)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-zaslonowy', tytul: 'Nerw zasłonowy', la: 'nervus obturatorius',
  drzewo: `
    < splot-ledzwiowy = splot lędźwiowy
    nerw-zaslonowy
      kanal-zaslonowy [miejsce 1]
      galaz-do-miesnia-zaslaniacza-zewnetrznego > m. zasłaniacz zewnętrzny [^ miesien r1]
      galaz-stawowa-nerwu-zaslonowego-do-stawu-biodrowego > staw biodrowy [^ staw c1]
      galaz-przednia-nerwu-zaslonowego [^]
        galezie-miesniowe-galezi-przedniej-nerwu-zaslonowego > przywodziciele krótki i długi, smukły [miesien r3]
        galaz-skorna-nerwu-zaslonowego > przyśrodkowa skóra uda [skora c2]
      galaz-tylna-nerwu-zaslonowego [v]
        galezie-miesniowe-galezi-tylnej-nerwu-zaslonowego > przywodziciel wielki [miesien r2]
        galaz-stawowa-nerwu-zaslonowego-do-stawu-kolanowego > staw kolanowy [staw c1]
  `,
  karty: {
    'nerw-zaslonowy': { opis: 'Jako jedyny nerw splotu lędźwiowego biegnie częściowo w miednicy mniejszej; przez kanał zasłonowy dochodzi do przywodzicieli uda.', zrodlo: 't. V, s. 113' },
  },
});
