// Nerw kulszowy – dwa nerwy we wspólnej osłonie: składnik piszczelowy i strzałkowy (t. V, s. 121–125)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-kulszowy', tytul: 'Nerw kulszowy', la: 'nervus ischiadicus',
  drzewo: `
    < splot-krzyzowy = splot krzyżowy
    nerw-kulszowy
      galezie-stawowe-nerwu-kulszowego > staw biodrowy [^ staw c1]
      otwor-podgruszkowy [miejsce 1]
      skladnik-piszczelowy-nerwu-kulszowego = składnik piszczelowy [^]
        galezie-nerwu-kulszowego-do-miesni-zginaczy-uda > zginacze uda [miesien r2]
        nerw-piszczelowy [pien]
          nerw-skorny-przysrodkowy-lydki
            nerw-lydkowy > boczny brzeg stopy [skora]
          nerw-podeszwowy-przysrodkowy > podeszwa, strona przyśrodkowa
          nerw-podeszwowy-boczny > podeszwa, strona boczna
      skladnik-strzalkowy-nerwu-kulszowego = składnik strzałkowy [v]
        galaz-do-glowy-krotkiej-miesnia-dwuglowego-uda > głowa krótka m. dwugłowego [miesien r1]
        nerw-strzalkowy-wspolny [pien]
          nerw-skorny-boczny-lydki
            galaz-laczaca-strzalkowa > do nerwu łydkowego
          nerw-strzalkowy-powierzchowny > boczna strona goleni i grzbiet stopy
          nerw-strzalkowy-gleboki > przednia strona goleni
  `,
  grupy: { 'splot-kulszowy': ['splot-krzyzowy'] },
  karty: {
    'nerw-kulszowy': { opis: 'Najgrubszy nerw ciała. Składnik piszczelowy i strzałkowy można rozdzielić aż do pośladka; w kącie górnym dołu podkolanowego rozchodzą się jako dwa nerwy.', zrodlo: 't. V, s. 121–124' },
  },
});
