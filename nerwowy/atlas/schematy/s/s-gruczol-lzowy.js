// Droga do gruczołu łzowego – od jądra ślinowego górnego po gruczoł (t. IV, s. 183; t. V, s. 186–195, 213–215)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-gruczol-lzowy', rodzina: 'droga', tytul: 'Droga do gruczołu łzowego', la: null, temat: ['gruczol-lzowy'],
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
