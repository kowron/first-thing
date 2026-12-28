// Komórki skupione w jądrach, polach i blaszkach; włókna zebrane w pęczki i drogi (t. IV, s. 20–22)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-od-jadra-do-drogi', tytul: 'Od jądra do drogi', la: null, temat: ['osrodki-nerwowe'],
  umie: [], tabela: 1,
  uklad: `
    jadro = jądro [jadro] | pole = pole [pole] | blaszki = blaszki [blaszka]
    | |
    peczki = pęczki [peczek] | droga-nerwowa = droga nerwowa [droga] | skrzyzowanie-drogi-nerwowej = skrzyżowanie drogi [skrzyzowanie]
    | |
    wlokna-rzutowe = włókna rzutowe [rzutowa] | wlokna-kojarzeniowe = włókna kojarzeniowe [kojarzeniowa] | wlokna-spoidlowe = włókna spoidłowe [spoidlowa]
  `,
  ramki: {
    'osrodki-nerwowe': ['jadro', 'pole', 'blaszki'],
    'istota-biala': ['peczki', 'droga-nerwowa', 'skrzyzowanie-drogi-nerwowej', 'wlokna-rzutowe', 'wlokna-kojarzeniowe', 'wlokna-spoidlowe'],
  },
  polaczenia: ``,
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
