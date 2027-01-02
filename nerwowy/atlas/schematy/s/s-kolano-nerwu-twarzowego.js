// Włókna nerwu twarzowego obchodzą jądro nerwu odwodzącego (t. IV, s. 183)
import { polaczenia } from '../rdzen/klocki.js';
import MOST from '../plytki/pien-4-most-dolny.js';

export default polaczenia({
  id: 's-kolano-nerwu-twarzowego', rodzina: 'droga', tytul: 'Nerwy VI i VII w moście', la: null, temat: ['kolano-nerwu-twarzowego'],
  plansza: { plytka: MOST, margines: 230 }, klamra: ['wzgorek-nerwu-twarzowego'], gdzie: { 'jadro-nerwu-odwodzacego': [29, -55, [9, 8]], 'jadro-nerwu-twarzowego': [67, -12, [10, 11]], 'jadro-slinowe-gorne': [50, -40, [5, 4.4]], 'nerw-odwodzacy': [27, 128, 0], 'nerw-twarzowy': [128, 104, 0], 'nerw-posredni': [140, 84, 0] }, tory: { 'czesc-pierwsza-korzenia-nerwu-twarzowego': [[52, -22], [24, -36], [11, -46]], 'kolano-nerwu-twarzowego': [[10, -62], [20, -75], [38, -72]], 'czesc-druga-korzenia-nerwu-twarzowego': [[62, -56], [80, -36]], 'wlokna-korzeniowe-nerwu-twarzowego': [[88, -6], [98, 48]], 'wlokna-korzeniowe-nerwu-odwodzacego': [[17, -24], [17, 32], [21, 90]], 'nerw-odwodzacy': [[27, 128]], 'nerw-twarzowy': [[128, 104]], 'nerw-posredni': [[72, -42], [96, -10], [110, 40], [140, 84]] },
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
