// Dwie części (ośrodkowa i obwodowa), a pod nimi autonomiczna, z podpisem, że należy do obu (t. IV, s. 3–4; t. V, s. 248–250)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-podzial-ukladu-nerwowego', tytul: 'Podział układu nerwowego', la: 'systema nervosum', temat: ['uklad-nerwowy-osrodkowy'],
  umie: [], tabela: 1,
  ukladSzeroki: `
    |
    |
    mozgowie = mózgowie | rdzen-kregowy = rdzeń kręgowy | nerwy-czaszkowe = nerwy czaszkowe | nerwy-rdzeniowe = nerwy rdzeniowe | zwoje = zwoje
    | | ~obie = należy do obu powyższych | |
    mozgowie#osrodki = ośrodki w mózgowiu | rdzen-kregowy#osrodki = ośrodki w rdzeniu | pien-wspolczulny = pień współczulny | sploty-ukladu-autonomicznego = sploty autonomiczne |
    |
    |
  `,
  uklad: `
    mozgowie = mózgowie | nerwy-czaszkowe = nerwy czaszkowe
    rdzen-kregowy = rdzeń kręgowy | nerwy-rdzeniowe = nerwy rdzeniowe
    | zwoje = zwoje
    ~obie = należy do obu |
    mozgowie#osrodki = ośrodki w mózgowiu | pien-wspolczulny = pień współczulny
    rdzen-kregowy#osrodki = ośrodki w rdzeniu | sploty-ukladu-autonomicznego = sploty autonomiczne
  `,
  ramki: {
    'nerwy': ['nerwy-czaszkowe', 'nerwy-rdzeniowe'],
    'uklad-nerwowy-osrodkowy': ['mozgowie', 'rdzen-kregowy'],
    'uklad-nerwowy-obwodowy': ['nerwy', 'zwoje'],
    'uklad-nerwowy-autonomiczny': ['mozgowie#osrodki', 'rdzen-kregowy#osrodki', 'pien-wspolczulny', 'sploty-ukladu-autonomicznego'],
  },
  polaczenia: ``,
  grupy: {
    'polkule-mozgu': ['mozgowie'], 'pien-mozgu': ['mozgowie'], 'mozdzek': ['mozgowie'], 'zwoj-rdzeniowy': ['zwoje'], 'zwoj-troisty': ['zwoje'], 'zwoje-pnia-wspolczulnego': ['pien-wspolczulny'],
    'zwoje-przywspolczulne-nerwow-czaszkowych': ['zwoje'], 'opony': ['uklad-nerwowy-osrodkowy'],
    // ośrodki, pień i sploty świecą też z częścią, do której należą
    'uklad-nerwowy-obwodowy': ['pien-wspolczulny', 'sploty-ukladu-autonomicznego'],
  },
  karty: {
    'uklad-nerwowy-osrodkowy': { opis: 'Mózgowie i rdzeń kręgowy, otoczone oponami.', zrodlo: 't. IV, s. 3' },
    'uklad-nerwowy-obwodowy': { opis: 'Nerwy z ich zwojami – jakby przedłużenie i rozgałęzienie części ośrodkowej w całym ciele.', zrodlo: 't. IV, s. 3' },
    'uklad-nerwowy-autonomiczny': { opis: 'Nie jest osobną trzecią częścią: należy do obu pozostałych i nie jest od nich ostro odgraniczony. Zaopatruje mięśnie gładkie, serce i gruczoły.', zrodlo: 't. IV, s. 3–4' },
    'pien-wspolczulny': { opis: 'Biegnie parzyście, wzdłuż kręgosłupa.', zrodlo: 't. IV, s. 3' },
    'sploty-ukladu-autonomicznego': { opis: 'Szczególnie obfite wokół naczyń krwionośnych.', zrodlo: 't. IV, s. 3' },
  },
});
