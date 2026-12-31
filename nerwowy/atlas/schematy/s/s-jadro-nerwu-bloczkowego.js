// Włókna nerwu IV idą do tyłu i w całości się krzyżują (t. IV, s. 248, 252; t. V, s. 176)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-jadro-nerwu-bloczkowego', rodzina: 'droga', tytul: 'Nerw bloczkowy w pniu', la: null, temat: ['nerw-bloczkowy'],
  plansza: 'pien', kadr: [-34, 12], klamra: ['wedzidelko-zaslony-rdzeniowej-gornej'],
  uklad: `
    | wzgorki-dolne |
    | skrzyzowanie-nerwow-bloczkowych |
    wlokna-korzeniowe-nerwu-bloczkowego | | nerw-bloczkowy
    jadro-nerwu-bloczkowego [ruch] | |
  `,
  polaczenia: `
    jadro-nerwu-bloczkowego -> wlokna-korzeniowe-nerwu-bloczkowego [ruch x3]
    wlokna-korzeniowe-nerwu-bloczkowego -> skrzyzowanie-nerwow-bloczkowych [ruch x3]
    skrzyzowanie-nerwow-bloczkowych -> nerw-bloczkowy [ruch x3]
  `,
  ramki: { 'wedzidelko-zaslony-rdzeniowej-gornej': ['skrzyzowanie-nerwow-bloczkowych'] },
});
