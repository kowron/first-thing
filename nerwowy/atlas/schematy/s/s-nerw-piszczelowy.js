// Nerw piszczelowy – dół podkolanowy, goleń, kanał za kostką przyśrodkową i dwa nerwy podeszwowe (t. V, s. 126–134)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-piszczelowy', tytul: 'Nerw piszczelowy', la: 'nervus tibialis',
  drzewo: `
    < skladnik-piszczelowy-nerwu-kulszowego = składnik piszczelowy
    nerw-piszczelowy
      nerw-skorny-przysrodkowy-lydki [^]
        nerw-lydkowy
          galezie-pietowe-boczne > pięta, strona boczna [skora c1]
          nerw-skorny-grzbietowy-boczny > boczny brzeg stopy [skora c2]
      galezie-miesniowe-blizsze-nerwu-piszczelowego > m. brzuchaty, płaszczkowaty, podeszwowy [miesien r3]
      galaz-podkolanowa > m. podkolanowy [miesien r1]
        nerw-miedzykostny-goleni > staw skokowy [staw c1]
      galezie-stawowe-blizsze-nerwu-piszczelowego > staw kolanowy [staw c1]
      galezie-miesniowe-dalsze-nerwu-piszczelowego > głębokie mięśnie goleni [miesien r2]
      galezie-stawowe-dalsze-nerwu-piszczelowego > staw skokowo-goleniowy [staw c1]
      galezie-pietowe-przysrodkowe > pięta i podeszwa [skora c1]
      kanal-kostki-przysrodkowej [miejsce 1]
      nerw-podeszwowy-przysrodkowy [^]
        galaz-skorna-nerwu-podeszwowego-przysrodkowego > przyśrodkowy brzeg stopy [skora c1]
        galezie-miesniowe-nerwu-podeszwowego-przysrodkowego > odwodziciel palucha i zginacze [miesien r2]
        nerw-podeszwowy-wlasciwy-palca-pierwszego > paluch [skora c1]
        nerwy-podeszwowe-wspolne-palcow
          nerwy-podeszwowe-wlasciwe-palcow > brzegi palców I–IV [skora c2]
      nerw-podeszwowy-boczny [v]
        galezie-miesniowe-nerwu-podeszwowego-bocznego > czworoboczny, odwodziciel palca małego [miesien r2]
        galaz-powierzchowna-nerwu-podeszwowego-bocznego
          nerw-podeszwowy-wspolny-palca-czwartego > czwarta przestrzeń stopy [skora c2]
            galaz-laczaca-miedzy-nerwami-podeszwowymi [nerw c1]
          nerwy-podeszwowe-wlasciwe-palcow-od-nerwu-podeszwowego-bocznego > palec mały [skora c2]
        galaz-gleboka-nerwu-podeszwowego-bocznego > głębokie mięśnie stopy [miesien r2]
  `,
  grupy: { 'galaz-laczaca-strzalkowa': ['nerw-lydkowy'] },
  karty: {
    'nerw-piszczelowy': { opis: 'Grubsza gałąź końcowa nerwu kulszowego. Za kostką przyśrodkową przechodzi kanałem na podeszwę, gdzie dzieli się na dwa nerwy podeszwowe.', zrodlo: 't. V, s. 126–131' },
    'galezie-miesniowe-nerwu-podeszwowego-przysrodkowego': { porusza: ['m. odwodziciel palucha', 'm. zginacz krótki palców', 'm. zginacz krótki palucha – głowa przyśrodkowa'], zrodlo: 't. V, s. 131, 134' },
    'nerwy-podeszwowe-wspolne-palcow': { porusza: ['mm. glistowate I i II'], czuje: ['zwrócone do siebie brzegi palców I–IV'], zrodlo: 't. V, s. 131, 134' },
    'galaz-powierzchowna-nerwu-podeszwowego-bocznego': { porusza: ['m. zginacz krótki palca małego', 'm. przeciwstawiacz palca małego', 'mm. glistowate III i IV', 'mm. międzykostne czwartej przestrzeni'], czuje: ['bok palca małego i czwarta przestrzeń międzypalcowa'], zrodlo: 't. V, s. 131, 134' },
    'galaz-gleboka-nerwu-podeszwowego-bocznego': { porusza: ['mm. międzykostne przestrzeni I–III', 'm. przywodziciel palucha', 'm. zginacz krótki palucha – głowa boczna'], zrodlo: 't. V, s. 131–132, 134' },
  },
});
