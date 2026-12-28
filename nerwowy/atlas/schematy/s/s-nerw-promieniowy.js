// Nerw promieniowy – spirala w bruździe kości ramiennej, gałąź głęboka i powierzchowna (t. V, s. 70–81)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-promieniowy', tytul: 'Nerw promieniowy', la: 'nervus radialis',
  drzewo: `
    < peczek-tylny-splotu-ramiennego = pęczek tylny
    nerw-promieniowy
      nerw-skorny-tylny-ramienia > tył ramienia [^ skora c2]
      galezie-do-tylnej-grupy-miesni-ramienia > m. trójgłowy i łokciowy [^ miesien r3]
      nerw-skorny-boczny-dolny-ramienia > bok ramienia [^ skora c1]
      bruzda-nerwu-promieniowego = bruzda nerwu [miejsce 1]
      nerw-skorny-tylny-przedramienia > tył przedramienia [^ skora c2]
      galezie-do-bocznej-grupy-miesni-przedramienia > boczne mięśnie przedramienia [miesien r2]
      galezie-nerwu-promieniowego-do-stawu-lokciowego > staw łokciowy [staw c1]
      galaz-gleboka-nerwu-promieniowego [v]
        galezie-do-powierzchownej-warstwy-tylnej-grupy-miesni-przedramienia > prostowniki powierzchowne [miesien r2]
        nerw-miedzykostny-tylny-przedramienia > prostowniki głębokie [miesien r2]
      galaz-powierzchowna-nerwu-promieniowego [pien otwarta]
        nerwy-grzbietowe-palcow-od-nerwu-promieniowego > grzbiet kciuka, wskaziciela, pół środkowego [skora c3]
  `,
  grupy: { 'galaz-poboczna-lokciowa-nerwu-promieniowego': ['galezie-do-tylnej-grupy-miesni-ramienia'], 'galezie-do-glebokiej-warstwy-tylnej-grupy-miesni-przedramienia': ['nerw-miedzykostny-tylny-przedramienia'],
    'nerw-grzbietowy-boczny-kciuka': ['nerwy-grzbietowe-palcow-od-nerwu-promieniowego'], 'nerw-grzbietowy-przysrodkowy-kciuka': ['nerwy-grzbietowe-palcow-od-nerwu-promieniowego'],
    'nerw-grzbietowy-boczny-wskaziciela': ['nerwy-grzbietowe-palcow-od-nerwu-promieniowego'], 'nerw-grzbietowy-przysrodkowy-wskaziciela': ['nerwy-grzbietowe-palcow-od-nerwu-promieniowego'],
    'nerw-grzbietowy-boczny-palca-srodkowego': ['nerwy-grzbietowe-palcow-od-nerwu-promieniowego'] },
  karty: {
    'nerw-promieniowy': { opis: 'Owija się spiralą wokół kości ramiennej w bruździe nerwu promieniowego i przed łokciem dzieli się na gałąź głęboką i powierzchowną.', zrodlo: 't. V, s. 73' },
    'nerw-skorny-boczny-dolny-ramienia': { opis: 'Niestały: bywa osobną gałęzią do skóry bocznej strony ramienia.', zrodlo: 't. V, s. 75' },
  },
});
