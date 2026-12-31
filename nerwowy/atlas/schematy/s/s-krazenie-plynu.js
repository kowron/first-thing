// Krążenie płynu mózgowo-rdzeniowego: od splotów naczyniówkowych przez komory i otwory do ziarnistości pajęczynówki (t. IV, s. 132, 228, 447–466)
import { obieg } from '../rdzen/klocki.js';

export default obieg({
  id: 's-krazenie-plynu', tytul: 'Płyn mózgowo-rdzeniowy', la: 'liquor cerebrospinalis', temat: ['plyn-mozgowo-rdzeniowy'],
  plansza: 'bok', gdzie: { 'splot-naczyniowkowy-komory-bocznej': [15, -22, 23, 0], 'komora-boczna': [10, -2, 21, 0], 'splot-naczyniowkowy-komory-trzeciej': [0, -18, 13, 0], 'komora-trzecia': [0, -9, 1, 0], 'splot-naczyniowkowy-komory-czwartej': [0, -50, -43, 0], 'komora-czwarta': [0, -47.4, -31, 0], 'kanal-srodkowy-rdzenia-kregowego': [0, -50, -80, 0], 'zbiornik-mozdzkowo-rdzeniowy': [0, -60, -62, 0], 'jama-podpajeczynowkowa': [0, -96, -40, 0], 'jama-podpajeczynowkowa-rdzenia-kregowego': [0, -57, -92, 0], 'ziarnistosci-pajeczynowki': [0, -62, 86, 0], 'zatoka-strzalkowa-gorna': [0, -34, 95, 0] }, tory: { 'otwor-miedzykomorowy': [[4, -1.4, 10]] }, przez: { 'jama-podpajeczynowkowa>ziarnistosci-pajeczynowki': [[0, -113, -10], [0, -112, 30], [0, -92, 66]] },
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
