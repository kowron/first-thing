// Nerw łokciowy – bruzda za łokciem, przedramię, grzbiet i dłoń: gałąź głęboka i powierzchowna (t. V, s. 62–68)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-lokciowy', tytul: 'Nerw łokciowy', la: 'nervus ulnaris',
  drzewo: `
    < peczek-przysrodkowy-splotu-ramiennego = pęczek przyśrodkowy
    nerw-lokciowy
      galaz-nerwu-lokciowego-do-stawu-lokciowego > staw łokciowy [^ staw c1]
      bruzda-nerwu-lokciowego [miejsce 1]
      galezie-miesniowe-nerwu-lokciowego-na-przedramieniu > zginacz łokciowy i część głębokiego [miesien r2]
      galaz-naczyniowa-do-tetnicy-lokciowej > tętnica łokciowa [^]
      galaz-grzbietowa-reki [v]
        nerwy-grzbietowe-palcow > grzbiet 2½ palca [skora c3]
      galaz-skorna-dloniowa > skóra nadgarstka i dłoni [v skora c1]
      galaz-dloniowa-reki [pien otwarta]
        galaz-gleboka-nerwu-lokciowego [otwarta]
          galezie-do-miesni-klebu-palca-malego > kłąb palca małego [miesien r2]
          galezie-do-miesni-miedzykostnych-i-glistowatych > mięśnie międzykostne i glistowate [miesien r2]
          galezie-do-miesni-klebu-kciuka-od-nerwu-lokciowego > kłąb kciuka (przywodziciel) [miesien r1]
        galaz-powierzchowna-nerwu-lokciowego [otwarta]
          galaz-do-miesnia-dloniowego-krotkiego > mięsień dłoniowy krótki [miesien r1]
          nerw-dloniowy-wspolny-palca-czwartego > palce obrączkowy i mały [skora c2]
          nerwy-dloniowe-wlasciwe-palcow-od-nerwu-lokciowego > przyśrodkowa strona małego palca [skora c2]
  `,
  grupy: { 'nerw-grzbietowy-przysrodkowy-palca-malego': ['nerwy-grzbietowe-palcow'], 'nerw-grzbietowy-boczny-palca-malego': ['nerwy-grzbietowe-palcow'],
    'nerw-grzbietowy-przysrodkowy-palca-obraczkowego': ['nerwy-grzbietowe-palcow'], 'nerw-grzbietowy-boczny-palca-obraczkowego': ['nerwy-grzbietowe-palcow'], 'nerw-grzbietowy-przysrodkowy-palca-srodkowego': ['nerwy-grzbietowe-palcow'] },
  bez: { 'galaz-laczaca-z-nerwem-lokciowym': 'gałąź od nerwu pośrodkowego – jest na jego schemacie' },
  karty: {
    'nerw-lokciowy': { opis: 'Na ramieniu prawie bez gałęzi; biegnie w bruździe za nadkłykciem przyśrodkowym. Na ręku zaopatruje większość drobnych mięśni.', zrodlo: 't. V, s. 62–66' },
  },
});
