// Krążenie płynu mózgowo-rdzeniowego: od splotów naczyniówkowych przez komory i otwory do ziarnistości pajęczynówki (t. IV, s. 132, 228, 447–466)
import { obieg } from '../rdzen/klocki.js';

export default obieg({
  id: 's-krazenie-plynu', tytul: 'Płyn mózgowo-rdzeniowy', la: 'liquor cerebrospinalis', temat: ['plyn-mozgowo-rdzeniowy'],
  tabela: 1,
  uklad: `
    splot-naczyniowkowy-komory-bocznej = splot naczyniówkowy komory bocznej | komora-boczna = komory boczne |
    splot-naczyniowkowy-komory-trzeciej = splot naczyniówkowy komory trzeciej | komora-trzecia = komora trzecia |
    splot-naczyniowkowy-komory-czwartej = splot naczyniówkowy komory czwartej | komora-czwarta = komora czwarta | kanal-srodkowy-rdzenia-kregowego = kanał środkowy
    |
    |
    jama-podpajeczynowkowa-rdzenia-kregowego = jama podpajęczynówkowa rdzenia | zbiornik-mozdzkowo-rdzeniowy = zbiornik móżdżkowo-rdzeniowy | jama-podpajeczynowkowa = jama podpajęczynówkowa
    |
    | zatoka-strzalkowa-gorna = zatoka strzałkowa górna | ziarnistosci-pajeczynowki = ziarnistości pajęczynówki
  `,
  polaczenia: `
    splot-naczyniowkowy-komory-bocznej -> komora-boczna
    splot-naczyniowkowy-komory-trzeciej -> komora-trzecia
    splot-naczyniowkowy-komory-czwartej -> komora-czwarta
    komora-boczna -> komora-trzecia : otwor-miedzykomorowy [1]
    komora-trzecia -> komora-czwarta : wodociag-mozgu [1]
    komora-czwarta -> kanal-srodkowy-rdzenia-kregowego
    komora-czwarta -> zbiornik-mozdzkowo-rdzeniowy : otwor-posrodkowy-komory-czwartej [1]
    komora-czwarta -> jama-podpajeczynowkowa : otwory-boczne-komory-czwartej [1]
    zbiornik-mozdzkowo-rdzeniowy -> jama-podpajeczynowkowa-rdzenia-kregowego
    zbiornik-mozdzkowo-rdzeniowy -> jama-podpajeczynowkowa
    jama-podpajeczynowkowa -> ziarnistosci-pajeczynowki
    ziarnistosci-pajeczynowki -> zatoka-strzalkowa-gorna
  `,
  grupy: {
    'jama-podpajeczynowkowa-mozgowia': ['jama-podpajeczynowkowa'], 'zbiorniki-podpajeczynowkowe': ['zbiornik-mozdzkowo-rdzeniowy', 'jama-podpajeczynowkowa'], 'zbiornik-mostu': ['jama-podpajeczynowkowa'],
    'komory-mozgowia': ['komora-boczna', 'komora-trzecia', 'komora-czwarta'], 'sploty-naczyniowkowe': ['splot-naczyniowkowy-komory-bocznej', 'splot-naczyniowkowy-komory-trzeciej', 'splot-naczyniowkowy-komory-czwartej'],
  },
});
