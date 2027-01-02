// Jądro niskowzgórzowe w środku; kierunek podany tylko dla drogi z kory i pęczka niskowzgórzowego (t. IV, s. 297, 383, 385)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-niskowzgorzowe-polaczenia', tytul: 'Jądro niskowzgórzowe', la: 'subthalamus', temat: ['niskowzgorze'],
  plansza: { na: 'polkula', bezOsi: 1 }, kadr: [-32, 46, -56, 16], gdzie: { 'plat-czolowy': [20, 0, 45, 0], podwzgorze: [2, -6, -5, [1.6, 3, 4]], 'twor-siatkowaty': [5, -34, -23, [2, 2.4, 5], -10] },
  ukladSzeroki: `
    prazkowie = prążkowie | plat-czolowy = płat czołowy | wzgorze = wzgórze
    | |
    | |
    galka-blada = gałka blada | jadro-niskowzgorzowe = jądro niskowzgórzowe | jadro-niskowzgorzowe#2 = po drugiej stronie
    | |
    podwzgorze = istota szara środkowa podwzgórza | |
    | |
    jadro-czerwienne = jądro czerwienne | twor-siatkowaty = twór siatkowaty | warstwa-niepewna = warstwa niepewna
  `,
  uklad: `
    | plat-czolowy = płat czołowy |
    | |
    prazkowie = prążkowie | | wzgorze = wzgórze
    | |
    galka-blada = gałka blada | jadro-niskowzgorzowe = jądro niskowzgórzowe |
    | | jadro-niskowzgorzowe#2 = po drugiej stronie
    podwzgorze = istota szara środkowa podwzgórza | |
    | |
    jadro-czerwienne = jądro czerwienne | twor-siatkowaty = twór siatkowaty | warstwa-niepewna = warstwa niepewna
  `,
  polaczenia: `
    galka-blada -> jadro-niskowzgorzowe : peczek-niskowzgorzowy [x3 1]
    plat-czolowy -> jadro-niskowzgorzowe : droga-korowo-niskowzgorzowa [x3 1]
    jadro-niskowzgorzowe - prazkowie
    jadro-niskowzgorzowe - wzgorze
    jadro-niskowzgorzowe - jadro-niskowzgorzowe#2
    jadro-niskowzgorzowe - podwzgorze
    jadro-niskowzgorzowe - jadro-czerwienne
    jadro-niskowzgorzowe - twor-siatkowaty
    jadro-niskowzgorzowe - warstwa-niepewna
  `,
  grupy: { 'niskowzgorze': ['jadro-niskowzgorzowe'], 'skorupa': ['prazkowie'], 'jadro-ogoniaste': ['prazkowie'] },
  karty: {
    'jadro-niskowzgorzowe': { opis: 'Jego połączenia są na razie słabo poznane. Uszkodzenie daje gwałtowne ruchy mimowolne (hemibalizm), głównie tułowia i bliższych części kończyn.', zrodlo: 't. IV, s. 297' },
    'galka-blada': { opis: 'Włókna z gałki bladej przebijają torebkę wewnętrzną i tworzą pęczek niskowzgórzowy; jądro niskowzgórzowe wysyła też włókna z powrotem do gałki.', zrodlo: 't. IV, s. 383, 385' },
    'prazkowie': { opis: 'Skorupa i jądro ogoniaste.', zrodlo: 't. IV, s. 297' },
  },
});
