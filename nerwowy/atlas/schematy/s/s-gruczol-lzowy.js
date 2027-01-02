// Droga do gruczołu łzowego – od jądra ślinowego górnego po gruczoł (t. IV, s. 183; t. V, s. 186–195, 213–215)
import { polaczenia } from '../rdzen/klocki.js';
import GLOWA from '../plytki/glowa-srodek.js';
import NARZADY from '../plytki/glowa-narzady.js';

export default polaczenia({
  id: 's-gruczol-lzowy', rodzina: 'droga', tytul: 'Droga do gruczołu łzowego', la: null, temat: ['gruczol-lzowy'],
  plansza: { plytka: GLOWA, margines: 250, kadr: [-44, 92, -105, 70], wstawki: [{ p: NARZADY, u: 0, v: 0, sk: 1, nakladka: 1 }] }, gdzie: { 'jadro-slinowe-gorne': [21, -1, [2.6, 3.4]], 'zwoj-skrzydlowo-podniebienny': [-36, 19, [3, 2.6]], 'zwoj-szyjny-gorny': [1, 66, [3, 8]], 'gruczol-lzowy': [-63, -16, 0] }, tory: { 'nerw-posredni': [[17, 3], [9, 8]], 'nerw-skalisty-wiekszy': [[2, 9], [-8, 11]], 'nerw-kanalu-skrzydlowego': [[-16, 14], [-26, 17]], 'nerw-skalisty-gleboki': [[-1, 40], [-3, 20]], 'nerw-szczekowy': [[-39, 13]], 'nerw-jarzmowy': [[-46, 7]], 'galaz-laczaca-nerwu-lzowego-z-nerwem-jarzmowym': [[-55, -1]], 'nerw-lzowy': [[-60, -8]] },
  uklad: `
    jadro-slinowe-gorne [pw] | | gruczol-lzowy
    nerw-posredni | | nerw-lzowy
    nerw-skalisty-wiekszy | | galaz-laczaca-nerwu-lzowego-z-nerwem-jarzmowym = gałąź łącząca z n. łzowym
    nerw-kanalu-skrzydlowego | zwoj-szyjny-gorny [ws] | nerw-jarzmowy
    | zwoj-skrzydlowo-podniebienny [pw] |
  `,
  polaczenia: `
    jadro-slinowe-gorne -> nerw-posredni [przyw x2]
    nerw-posredni -> nerw-skalisty-wiekszy [przyw x2]
    nerw-skalisty-wiekszy -> nerw-kanalu-skrzydlowego [przyw x2]
    zwoj-szyjny-gorny -> nerw-kanalu-skrzydlowego : nerw-skalisty-gleboki [wspol 1]
    nerw-kanalu-skrzydlowego -> zwoj-skrzydlowo-podniebienny [przyw x2]
    zwoj-skrzydlowo-podniebienny -> nerw-jarzmowy : nerw-szczekowy [przyw przer x2]
    nerw-jarzmowy -> galaz-laczaca-nerwu-lzowego-z-nerwem-jarzmowym [przyw przer x2]
    galaz-laczaca-nerwu-lzowego-z-nerwem-jarzmowym -> nerw-lzowy [przyw przer x2]
    nerw-lzowy -> gruczol-lzowy [przyw przer x2]
  `,
});
