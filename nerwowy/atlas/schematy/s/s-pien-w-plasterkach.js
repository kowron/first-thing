// Pień w plasterkach – po jednym znaku rozpoznawczym z ośmiu wysokości, od dołu do góry (t. IV, s. 138–236)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-pien-w-plasterkach', rodzina: 'droga', tytul: 'Pień w plasterkach', la: 'truncus encephalicus', temat: ['pien-mozgu'], bezKoncow: 1, umie: [],
  plansza: 'pien', bezWsteg: 1, obrys: ['srodmozgowie', 'most', 'rdzen-przedluzony'],
  uklad: `
    wzgorki-gorne
    wzgorki-dolne
    jadro-miejsca-sinawego
    jadro-ruchowe-nerwu-trojdzielnego
    wzgorek-nerwu-twarzowego
    jadro-oliwki
    skrzyzowanie-wsteg
    skrzyzowanie-piramid
  `,
  polaczenia: `
    wzgorki-gorne - wzgorki-dolne
    jadro-miejsca-sinawego - jadro-ruchowe-nerwu-trojdzielnego
    jadro-ruchowe-nerwu-trojdzielnego - wzgorek-nerwu-twarzowego
    jadro-oliwki - skrzyzowanie-wsteg
    skrzyzowanie-wsteg - skrzyzowanie-piramid
  `,
  ramki: {
    'srodmozgowie': ['wzgorki-gorne', 'wzgorki-dolne'],
    'most': ['jadro-miejsca-sinawego', 'jadro-ruchowe-nerwu-trojdzielnego', 'wzgorek-nerwu-twarzowego'],
    'rdzen-przedluzony': ['jadro-oliwki', 'skrzyzowanie-wsteg', 'skrzyzowanie-piramid'],
  },
});
