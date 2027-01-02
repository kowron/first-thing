// Nerw udowy i nerw udowo-goleniowy (t. V, s. 105–113)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-udowy', tytul: 'Nerw udowy', la: 'nervus femoralis',
  drzewo: `
    < splot-ledzwiowy
    nerw-udowy
      galezie-miesniowe-blizsze-nerwu-udowego
      rozstep-miesni
      galezie-stawowe-nerwu-udowego [staw]
      galaz-do-miesnia-grzebieniowego
      galezie-naczyniowe-nerwu-udowego
      galezie-skorne-przednie-nerwu-udowego
      galezie-do-miesnia-krawieckiego
      galezie-miesniowe-dalsze-nerwu-udowego
      nerw-udowo-goleniowy [pien]
        kanal-przywodzicieli
        blona-przywodzicielowo-obszerna
        galaz-skorna-uda-nerwu-udowo-goleniowego
        galaz-stawowa-nerwu-udowo-goleniowego-do-stawu-kolanowego [staw]
        galaz-podrzepkowa
        galezie-skorne-przysrodkowe-goleni
  `,
});
