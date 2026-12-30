// Włókna nerwu twarzowego obchodzą jądro nerwu odwodzącego (t. IV, s. 183)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-kolano-nerwu-twarzowego', rodzina: 'droga', tytul: 'Nerwy VI i VII w moście', la: null, temat: ['kolano-nerwu-twarzowego'],
  uklad: `
    jadro-nerwu-odwodzacego [ruch] | kolano-nerwu-twarzowego |
    | czesc-druga-korzenia-nerwu-twarzowego | czesc-pierwsza-korzenia-nerwu-twarzowego
    wlokna-korzeniowe-nerwu-odwodzacego | wlokna-korzeniowe-nerwu-twarzowego | jadro-nerwu-twarzowego [ruch]
    | | jadro-slinowe-gorne [pw]
    nerw-odwodzacy | nerw-twarzowy | nerw-posredni
  `,
  polaczenia: `
    jadro-nerwu-twarzowego -> czesc-pierwsza-korzenia-nerwu-twarzowego [ruch x2]
    czesc-pierwsza-korzenia-nerwu-twarzowego -> kolano-nerwu-twarzowego [ruch x2]
    kolano-nerwu-twarzowego -> czesc-druga-korzenia-nerwu-twarzowego [ruch x2]
    czesc-druga-korzenia-nerwu-twarzowego -> wlokna-korzeniowe-nerwu-twarzowego [ruch x2]
    wlokna-korzeniowe-nerwu-twarzowego -> nerw-twarzowy [ruch x2]
    jadro-slinowe-gorne -> nerw-posredni [przyw]
    jadro-nerwu-odwodzacego -> wlokna-korzeniowe-nerwu-odwodzacego [ruch x2]
    wlokna-korzeniowe-nerwu-odwodzacego -> nerw-odwodzacy [ruch x2]
  `,
  ramki: { 'wzgorek-nerwu-twarzowego': ['jadro-nerwu-odwodzacego', 'kolano-nerwu-twarzowego'] },
});
