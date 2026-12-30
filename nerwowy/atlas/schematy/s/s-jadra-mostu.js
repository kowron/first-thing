// Kora – jądra mostu – druga półkula móżdżku (t. IV, s. 191, 239)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-jadra-mostu', rodzina: 'droga', tytul: 'Z kory do móżdżku', la: null, temat: ['jadra-mostu'],
  uklad: `
    plat-czolowy | | ~cps = płaty ciemieniowy, / potyliczny, skroniowy
    droga-czolowo-mostowa | | droga-ciemieniowo-potyliczno-skroniowo-mostowa = droga ciemieniowo- / potyliczno- / skroniowo-mostowa
    | drogi-korowo-mostowe |
    | jadra-mostu |
    | wlokna-poprzeczne-mostu |
    | konar-srodkowy-mozdzku |
    | mozdzek = móżdżek – druga strona |
  `,
  polaczenia: `
    plat-czolowy -> droga-czolowo-mostowa [ruch x2]
    droga-czolowo-mostowa -> drogi-korowo-mostowe [ruch x2]
    ~cps -> droga-ciemieniowo-potyliczno-skroniowo-mostowa [ruch x2]
    droga-ciemieniowo-potyliczno-skroniowo-mostowa -> drogi-korowo-mostowe [ruch x2]
    drogi-korowo-mostowe -> jadra-mostu : odnogi-mozgu [ruch x3 1]
    jadra-mostu -> wlokna-poprzeczne-mostu [ruch x3]
    wlokna-poprzeczne-mostu -> konar-srodkowy-mozdzku [ruch x3]
    konar-srodkowy-mozdzku -> mozdzek : droga-mostowo-mozdzkowa [ruch x3 1]
  `,
});
