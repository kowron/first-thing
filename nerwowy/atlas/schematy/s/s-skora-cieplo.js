// Naczynia skóry a ciepło: sieci tętnicze, pętle brodawek, splot żylny podbrodawkowy, skrót przez kłębki i gruczoły potowe (t. V, s. 331, 344–346)
import { obieg } from '../rdzen/klocki.js';
import SKORA from '../plytki/skora.js';

export default obieg({
  id: 's-skora-cieplo', tytul: 'Skóra: ciepło i zimno', la: 'cutis', temat: ['klebki-naczyniowe-skory'],
  plansza: { plytka: SKORA, margines: 330 }, gdzie: { 'tetnicza-siec-skorna': [56, 171, 0], 'tetnicza-siec-podbrodawkowa': [60, 86, 0], 'petle-naczyniowe-brodawek': [31, 60, 0], 'splot-zylny-podbrodawkowy': [0, 94, 0], 'zylna-siec-skorna': [-8, 179, 0], 'klebki-naczyniowe-skory': [85, 132, [5, 7]], 'gruczoly-potowe': [40.7, 200, [11, 9]], 'wlokna-autonomiczne-skory': [-36, 146, 0], '~c': [-160, 64, 0], '~z': [-160, 116, 0] }, przez: { 'tetnicza-siec-skorna>tetnicza-siec-podbrodawkowa': [[77, 160], [77, 96]], 'tetnicza-siec-podbrodawkowa>petle-naczyniowe-brodawek': [[40, 80]], 'petle-naczyniowe-brodawek>splot-zylny-podbrodawkowy': [[24, 76], [14, 90]], 'splot-zylny-podbrodawkowy>zylna-siec-skorna': [[-12, 130]], 'klebki-naczyniowe-skory>zylna-siec-skorna': [[92, 160], [80, 178], [30, 180]], 'gruczoly-potowe>splot-zylny-podbrodawkowy': [[20, 172], [10, 124]], 'wlokna-autonomiczne-skory>gruczoly-potowe': [[-16, 192]] },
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
