// Komora czwarta: dno (dół równoległoboczny), strop, wierzch i oba przejścia (t. IV, s. 225–228). Linie ścian orientacyjne.
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import robak from '../plytki/robak.js';

export default przekroj({
  id: 's-komora-czwarta-sciany', tytul: 'Komora czwarta i jej ściany', la: 'ventriculus quartus', temat: ['komora-czwarta'],
  podklad: robak,
  bez: ['spadzistosc', 'placik-srodkowy', 'czub', 'lisc-robaka', 'guz-robaka', 'piramida-robaka', 'czopek', 'jezyczek-mozdzku', 'szczelina-pierwsza', 'drzewo-zycia', 'cialo-rdzenne'],
  pola: [
    ['dol-rownolegloboczny', 'cz', pas([[-78, -54], [-74, -20], [-68, 14], [-62, 40], [-56, 62]], [4, 5, 5, 5, 4]), { w: [-72, -10] }],
    ['strop-komory-czwartej', 'ru', pas([[-74, -62], [-54, -44], [-38, -12], [-32, 6], [-44, 22], [-52, 44], [-55, 62]], [3.4, 4, 4, 4, 3.6, 3.4, 3]), { w: [-46, -26] }],
    ['tkanka-naczyniowkowa-komory-czwartej', 'n3', pas([[-34, 16], [-46, 28], [-53, 44], [-54, 56]], [2.4, 2.8, 2.6, 2]), { w: [-52, 40], cienkie: 1 }],
    ['wodociag-mozgu', 'jama', pas([[-86, -96], [-82, -80], [-78, -60]], [6, 6, 7]), { w: [-84, -88] }],
    ['kanal-srodkowy-rdzenia-przedluzonego', 'jama', pas([[-57, 62], [-66, 80], [-72, 96], [-73, 112]], [3.4, 2.6, 2.4, 2.4]), { w: [-70, 92], cienkie: 1 }],
    ['otwor-posrodkowy-komory-czwartej', 0, elipsa(-52, 56, 4, 6), { w: [-51, 55] }],
  ],
  dodaj: [['mozdzek', 46, -20]],
});
