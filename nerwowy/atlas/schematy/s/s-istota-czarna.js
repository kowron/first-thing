// Istota czarna – dwie warstwy w jednej ramce i wymiana włókien z prążkowiem; z tyłu warstwa zbita, z przodu siatkowata (t. IV, s. 240–243, 383–384, 392)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-istota-czarna', tytul: 'Istota czarna', la: 'substantia nigra', temat: ['istota-czarna'],
  plansza: 'polkula', kadr: [-28, 44, -56, 10], obrys: ['istota-czarna'], gdzie: { 'kora-mozgu': [23, 0, 43, 0] }, tory: { 'polaczenia-kory-z-istota-czarna': [[22.4, -8, 32], [18, -14, 12], [14, -17, 0]] },
  uklad: `
    | prazkowie = prążkowie |
    | |
    | |
    | |
    | warstwa-zbita-istoty-czarnej = warstwa zbita [ciemna] |
    | warstwa-siatkowata-istoty-czarnej = warstwa siatkowata [rdzawa] |
    | |
    | |
    galka-blada = gałka blada | |
    | kora-mozgu = kora mózgu | jadro-niskowzgorzowe = jądro niskowzgórzowe
  `,
  ramki: { 'istota-czarna': ['warstwa-zbita-istoty-czarnej', 'warstwa-siatkowata-istoty-czarnej'] },
  polaczenia: `
    prazkowie -> istota-czarna : polaczenia-prazkowia-z-istota-czarna [x3 1]
    istota-czarna -> prazkowie : wlokna-z-istoty-czarnej-do-prazkowia [x3 1]
    galka-blada -> istota-czarna : wlokna-z-galki-bladej-do-istoty-czarnej [x3 1]
    kora-mozgu -> istota-czarna : polaczenia-kory-z-istota-czarna
    jadro-niskowzgorzowe -> istota-czarna
  `,
  grupy: { 'jadra-szwu': ['istota-czarna'], 'nakrywka-srodmozgowia': ['istota-czarna'], 'wzgorze': ['istota-czarna'], 'wzgorki-gorne': ['istota-czarna'] },
  karty: {
    'istota-czarna': { opis: 'Ciemna blaszka istoty szarej między odnogą mózgu a nakrywką, z dużą ilością żelaza. Dochodzą też włókna z jąder szwu; wychodzą także do wzgórza, nakrywki i wzgórków górnych.', zrodlo: 't. IV, s. 240–243' },
    'warstwa-zbita-istoty-czarnej': { opis: 'Grzbietowo, od strony nakrywki; gęsto ułożone komórki z barwnikiem i dopaminą.', zrodlo: 't. IV, s. 241' },
    'warstwa-siatkowata-istoty-czarnej': { opis: 'Z przodu, wpukla się w odnogę mózgu; luźny układ komórek, barwa żółtawoczerwona.', zrodlo: 't. IV, s. 241–242' },
    'wlokna-z-istoty-czarnej-do-prazkowia': { opis: 'Bogate w dopaminę. Ich zwyrodnienie wiąże się z chorobą Parkinsona. Razem z drogą z prążkowia zamykają obwód regulujący napięcie mięśni.', zrodlo: 't. IV, s. 383–384' },
    'polaczenia-prazkowia-z-istota-czarna': { opis: 'Prążkowie i istota czarna są połączone w obie strony drogami o odmiennych przekaźnikach.', zrodlo: 't. IV, s. 242–243, 384' },
    'wlokna-z-galki-bladej-do-istoty-czarnej': { opis: 'W części z nich dużo jest GABA (kwasu γ-aminomasłowego).', zrodlo: 't. IV, s. 242–243' },
  },
});
