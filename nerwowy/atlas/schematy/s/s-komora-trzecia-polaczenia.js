// Skąd płyn wpływa do komory trzeciej i dokąd wypływa (t. IV, s. 132, 268–272)
import { obieg } from '../rdzen/klocki.js';

export default obieg({
  id: 's-komora-trzecia-polaczenia', tytul: 'Komora trzecia: skąd i dokąd', la: 'ventriculus tertius', temat: ['komora-trzecia'],
  plansza: 'tyl', kadr: [-62, 50], gdzie: { 'splot-naczyniowkowy-komory-bocznej': [15.6, -12, 21.4, 0], 'splot-naczyniowkowy-komory-bocznej#2': [15.6, -12, 21.4, 0], 'komora-boczna': [9, -12, 25.4, 0], 'komora-boczna#2': [9, -12, 25.4, 0], 'komora-trzecia': [0, -12, 2, 0], 'splot-naczyniowkowy-komory-trzeciej': [0, -12, 10.4, 0], 'wejscie-do-wodociagu-mozgu': [0, -28, -4.6, 0], 'komora-czwarta': [0, -46, -32, 0] }, tory: { 'otwor-miedzykomorowy': [[4.6, -2, 13]], 'wodociag-mozgu': [[0, -36, -12]] },
  uklad: `
    splot-naczyniowkowy-komory-bocznej = splot naczyniówkowy komory bocznej | | splot-naczyniowkowy-komory-bocznej#2 = splot naczyniówkowy komory bocznej
    |
    komora-boczna | | komora-boczna#2 = komora boczna
    |
    | komora-trzecia | splot-naczyniowkowy-komory-trzeciej = splot naczyniówkowy komory trzeciej
    |
    | wejscie-do-wodociagu-mozgu |
    |
    | komora-czwarta |
  `,
  polaczenia: `
    splot-naczyniowkowy-komory-bocznej -> komora-boczna
    splot-naczyniowkowy-komory-bocznej#2 -> komora-boczna#2
    komora-boczna -> komora-trzecia : otwor-miedzykomorowy [1]
    komora-boczna#2 -> komora-trzecia : otwor-miedzykomorowy [1]
    splot-naczyniowkowy-komory-trzeciej -> komora-trzecia
    komora-trzecia -> wejscie-do-wodociagu-mozgu
    wejscie-do-wodociagu-mozgu -> komora-czwarta : wodociag-mozgu [1]
  `,
  grupy: {
    'wzgorze': ['komora-trzecia'], 'slup-sklepienia': ['komora-trzecia'],
    'czesc-srodkowa-komory-bocznej': ['komora-boczna', 'komora-boczna#2'], 'rog-przedni-komory-bocznej': ['komora-boczna', 'komora-boczna#2'],
    'plyn-mozgowo-rdzeniowy': ['komora-boczna', 'komora-boczna#2', 'komora-trzecia', 'komora-czwarta'],
  },
});
