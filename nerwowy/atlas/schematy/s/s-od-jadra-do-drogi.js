// Komórki skupione w jądrach, polach i blaszkach; włókna zebrane w pęczki i drogi (t. IV, s. 20–22)
import { polaczenia } from '../rdzen/klocki.js';
import WARSTWY from '../plytki/kora-mozgu-warstwy.js';

export default polaczenia({
  id: 's-od-jadra-do-drogi', tytul: 'Od jądra do drogi', la: null, temat: ['osrodki-nerwowe'],
  plansza: { na: 'tyl', margines: 200, wstawki: [{ p: WARSTWY, u: -112, v: -30, sk: .2, lupa: [-31, -47, 6], miejsca: { blaszki: [0, 0] } }] }, klamra: ['osrodki-nerwowe', 'istota-biala'], strona: { 'pole#2': -1, 'pole#3': 1, peczki: 1 }, gdzie: { jadro: [10, -18, 8, [6, 5, 6]], pole: [24, -14, 58, [6, 5, 5]], 'pole#2': [46, -14, 34, [5, 5, 6]], 'pole#3': [24, -14, 58, [6, 5, 5]], 'skrzyzowanie-drogi-nerwowej': [0, -42, -64], peczki: [4.6, -50, -92] }, tory: { 'wlokna-rzutowe': [[20, -14, 40], [15, -16, 22]], 'wlokna-kojarzeniowe': [[28, -14, 44], [36, -14, 34]], 'wlokna-spoidlowe': [[14, -14, 36], [0, -14, 29], [-14, -14, 36]], 'droga-nerwowa': [[23, -13, 32], [19, -14, 10], [13, -18, -11], [7, -25, -28], [3.6, -36, -50]] },
  umie: [], tabela: 1,
  uklad: `
    jadro = jądro [jadro] | pole = pole [pole] | blaszki = blaszki [blaszka]
    pole#2 = drugie pole [pole] | | pole#3 = pole drugiej półkuli [pole]
    peczki = pęczki [peczek] | | skrzyzowanie-drogi-nerwowej = skrzyżowanie drogi [skrzyzowanie]
  `,
  ramki: {
    'osrodki-nerwowe': ['jadro', 'pole', 'blaszki'],
    'istota-biala': ['peczki', 'skrzyzowanie-drogi-nerwowej'],
  },
  polaczenia: `
    pole -> jadro : wlokna-rzutowe [x3 1]
    pole -> pole#2 : wlokna-kojarzeniowe [x3 1]
    pole -> pole#3 : wlokna-spoidlowe [x3 1]
    pole -> skrzyzowanie-drogi-nerwowej : droga-nerwowa [z4 x3 1]
    skrzyzowanie-drogi-nerwowej -> peczki [z4 x3]
  `,
  grupy: { 'istota-szara': ['osrodki-nerwowe'] },
  karty: {
    'jadro': { opis: 'Skupisko komórek nerwowych w ośrodkowym układzie nerwowym, np. jądro ruchowe nerwu.', zrodlo: 't. IV, s. 21' },
    'blaszki': { opis: 'Istota szara ułożona warstwami, np. blaszki istoty szarej rdzenia.', zrodlo: 't. IV, s. 21' },
    'osrodki-nerwowe': { opis: 'Zespoły komórek związane z określoną czynnością, np. ośrodki oddychania, krążenia, ruchowe i czuciowe.', zrodlo: 't. IV, s. 20–21' },
    'peczki': { opis: 'Długie aksony biegną rozproszone albo łączą się w pęczki, np. pęczek smukły.', zrodlo: 't. IV, s. 21' },
    'droga-nerwowa': { opis: 'Włókna o wspólnym początku, dążące do tego samego ośrodka, np. droga korowo-rdzeniowa. Drogi mogą wstępować albo zstępować.', zrodlo: 't. IV, s. 21' },
    'skrzyzowanie-drogi-nerwowej': { opis: 'Włókna przechodzące przez płaszczyznę pośrodkową na drugą stronę.', zrodlo: 't. IV, s. 22' },
    'wlokna-rzutowe': { opis: 'Drogi wstępujące i zstępujące – przenoszą impulsy między piętrami układu nerwowego.', zrodlo: 't. IV, s. 21–22' },
    'wlokna-kojarzeniowe': { opis: 'Łączą części tej samej połowy, np. pola jednej półkuli mózgu.', zrodlo: 't. IV, s. 22' },
    'wlokna-spoidlowe': { opis: 'Łączą jednoimienne ośrodki prawej i lewej połowy; największe to ciało modzelowate.', zrodlo: 't. IV, s. 22' },
  },
});
