// Szyszynka z bliska – na czym wisi (t. IV, s. 268, 271)
import { przekroj, elipsa } from '../rdzen/klocki.js';
import szyszynka from '../plytki/szyszynka.js';

export default przekroj({
  id: 's-szyszynka', tytul: 'Szyszynka i jej umocowania', la: 'corpus pineale', temat: ['szyszynka'],
  podklad: szyszynka,
  dodaj: [['trojkat-podszyszynkowy', 36, 24]],
});
