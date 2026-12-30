// Naczynia skóry a ciepło: sieci tętnicze, pętle brodawek, splot żylny podbrodawkowy, skrót przez kłębki i gruczoły potowe (t. V, s. 331, 344–346)
import { obieg } from '../rdzen/klocki.js';

export default obieg({
  id: 's-skora-cieplo', tytul: 'Skóra: ciepło i zimno', la: 'cutis', temat: ['klebki-naczyniowe-skory'],
  plynie: 'tet', impuls: { napis: 'Puść krew' },
  tabela: 1,
  uklad: `
    ~c = w cieple: / splot rozszerzony | | ~z = w zimnie: / splot zwężony
    |
    | petle-naczyniowe-brodawek = pętle naczyniowe brodawek | wlokna-autonomiczne-skory = włókna autonomiczne skóry
    |
    tetnicza-siec-podbrodawkowa = tętnicza sieć podbrodawkowa | | splot-zylny-podbrodawkowy = splot żylny podbrodawkowy
    |
    |
    | gruczoly-potowe = gruczoły potowe |
    |
    |
    tetnicza-siec-skorna = tętnicza sieć skórna | klebki-naczyniowe-skory = kłębki naczyniowe skóry | zylna-siec-skorna = żylna sieć skórna
  `,
  polaczenia: `
    tetnicza-siec-skorna -> tetnicza-siec-podbrodawkowa
    tetnicza-siec-podbrodawkowa -> petle-naczyniowe-brodawek
    petle-naczyniowe-brodawek -> splot-zylny-podbrodawkowy [zyl]
    splot-zylny-podbrodawkowy -> zylna-siec-skorna [zyl]
    tetnicza-siec-skorna -> klebki-naczyniowe-skory
    klebki-naczyniowe-skory -> zylna-siec-skorna [zyl]
    tetnicza-siec-skorna -> gruczoly-potowe
    gruczoly-potowe -> splot-zylny-podbrodawkowy [zyl]
    wlokna-autonomiczne-skory -> splot-zylny-podbrodawkowy [wspol x1]
    wlokna-autonomiczne-skory -> gruczoly-potowe [wspol x1]
  `,
  grupy: { 'naskorek': ['petle-naczyniowe-brodawek'] },
});
