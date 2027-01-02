// Koniec drogi w gałce: nerwy rzęskowe → splot rzęskowy → rogówka i trzy mięśnie; trzy barwy włókien (t. V, s. 188–189, 271, 518–524, 557)
import { polaczenia } from '../rdzen/klocki.js';
import GALKA from '../plytki/galka-oczna.js';

export default polaczenia({
  id: 's-nerwy-w-galce', tytul: 'Nerwy w gałce ocznej', la: 'nervi ciliares', temat: ['galka-oczna'],
  plansza: { plytka: GALKA, margines: 230 }, klamra: ['naczyniowka', 'cialo-rzeskowe', 'teczowka'], przez: { 'rogowka>splot-rzeskowy': [[-84, -52], [-60, -70], [-44, -74]], 'nerwy-rzeskowe-krotkie>splot-rzeskowy': [[62, -66], [36, -74], [6, -76], [-16, -70]] }, gdzie: { rogowka: [-104, -18, 0], 'splot-rzeskowy': [-32, -66, [8, 4], -25], 'splot-naczyniowki': [74, -54, [10, 3.4], 42], 'miesien-zwieracz-zrenicy': [-67, -18, 0], 'miesien-rozwieracz-zrenicy': [-62, -40, 0], 'miesien-rzeskowy': [-50, -52, 0], 'zwoj-rzeskowy': [160, -14, [8, 6]], 'nerw-nosowo-rzeskowy': [172, -76, 0], 'nerw-wzrokowy': [150, 54, 0] }, tory: { 'nerwy-rzeskowe-dlugie': [[-16, -76], [14, -84], [44, -83], [70, -73], [92, -58], [116, -56]], 'nerwy-rzeskowe-krotkie': [[128, -14], [104, -20], [94, -38], [80, -55]] },
  tabela: 1,
  uklad: `
    nerw-nosowo-rzeskowy = n. nosowo-rzęskowy | zwoj-rzeskowy = zwój rzęskowy |
    | |
    | |
    nerwy-rzeskowe-dlugie = nerwy rzęskowe długie | nerw-wzrokowy = nerw wzrokowy | nerwy-rzeskowe-krotkie = nerwy rzęskowe krótkie
    | |
    | | splot-naczyniowki = splot naczyniówki
    | |
    rogowka = rogówka | splot-rzeskowy = splot rzęskowy | miesien-zwieracz-zrenicy = zwieracz źrenicy
    | |
    | miesien-rzeskowy = mięsień rzęskowy | miesien-rozwieracz-zrenicy = rozwieracz źrenicy
  `,
  ramki: {
    'naczyniowka': ['splot-naczyniowki'],
    'cialo-rzeskowe': ['splot-rzeskowy', 'miesien-rzeskowy'],
    'teczowka': ['miesien-zwieracz-zrenicy', 'miesien-rozwieracz-zrenicy'],
  },
  polaczenia: `
    nerwy-rzeskowe-dlugie -> nerw-nosowo-rzeskowy [czucie]
    nerwy-rzeskowe-krotkie -> zwoj-rzeskowy [czucie x1]
    zwoj-rzeskowy -> nerwy-rzeskowe-krotkie [przyw x3]
    rogowka -> splot-rzeskowy [czucie x3]
    splot-rzeskowy -> nerwy-rzeskowe-dlugie [czucie x2]
    nerwy-rzeskowe-krotkie -> splot-rzeskowy [przyw x3]
    nerwy-rzeskowe-krotkie -> splot-rzeskowy [wspol x2]
    nerwy-rzeskowe-dlugie -> splot-rzeskowy [wspol x1]
    nerwy-rzeskowe-krotkie -> splot-naczyniowki [wspol x1]
    splot-rzeskowy -> miesien-zwieracz-zrenicy [przyw x3]
    splot-rzeskowy -> miesien-rzeskowy [przyw x3]
    splot-rzeskowy -> miesien-rozwieracz-zrenicy [wspol x3]
  `,
  grupy: {
    'galka-oczna': ['rogowka'], 'twardowka': ['naczyniowka'], 'przestrzen-przynaczyniowkowa': ['naczyniowka'], 'spojowka-galki-ocznej': ['rogowka'],
    'korzen-czuciowy-zwoju-rzeskowego': ['nerw-nosowo-rzeskowy'], 'korzen-okoruchowy-zwoju-rzeskowego': ['zwoj-rzeskowy'], 'korzen-wspolczulny-zwoju-rzeskowego': ['zwoj-rzeskowy'],
  },
});
