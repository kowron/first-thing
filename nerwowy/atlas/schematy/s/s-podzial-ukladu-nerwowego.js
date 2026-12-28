// Dwie części (ośrodkowa i obwodowa), a przez obie przechodzi warstwa autonomiczna (t. IV, s. 3–4; t. V, s. 248–250)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-podzial-ukladu-nerwowego', tytul: 'Podział układu nerwowego', la: 'systema nervosum', temat: ['uklad-nerwowy-osrodkowy'],
  umie: [], tabela: 1,
  ukladSzeroki: `
    mozgowie = mózgowie | | nerwy-czaszkowe = nerwy czaszkowe
    rdzen-kregowy = rdzeń kręgowy | | nerwy-rdzeniowe = nerwy rdzeniowe
    | | zwoje = zwoje
    | |
    | |
    mozgowie#osrodki = ośrodki w mózgowiu | | pien-wspolczulny = pień współczulny
    rdzen-kregowy#osrodki = ośrodki w rdzeniu | | sploty-ukladu-autonomicznego = sploty autonomiczne
  `,
  uklad: `
    mozgowie = mózgowie | nerwy-czaszkowe = nerwy czaszkowe
    rdzen-kregowy = rdzeń kręgowy | nerwy-rdzeniowe = nerwy rdzeniowe
    | zwoje = zwoje
    | |
    mozgowie#osrodki = ośrodki w mózgowiu | pien-wspolczulny = pień współczulny
    rdzen-kregowy#osrodki = ośrodki w rdzeniu | sploty-ukladu-autonomicznego = sploty autonomiczne
  `,
  ramki: {
    'nerwy': ['nerwy-czaszkowe', 'nerwy-rdzeniowe'],
    'uklad-nerwowy-osrodkowy': ['mozgowie', 'rdzen-kregowy', 'mozgowie#osrodki', 'rdzen-kregowy#osrodki'],
    'uklad-nerwowy-obwodowy': ['nerwy', 'zwoje', 'pien-wspolczulny', 'sploty-ukladu-autonomicznego'],
    'uklad-nerwowy-autonomiczny': ['mozgowie#osrodki', 'rdzen-kregowy#osrodki', 'pien-wspolczulny', 'sploty-ukladu-autonomicznego'],
  },
  polaczenia: ``,
  grupy: {
    'polkule-mozgu': ['mozgowie'], 'pien-mozgu': ['mozgowie'], 'mozdzek': ['mozgowie'], 'zwoj-rdzeniowy': ['zwoje'], 'zwoj-troisty': ['zwoje'], 'zwoje-pnia-wspolczulnego': ['pien-wspolczulny'],
    'zwoje-przywspolczulne-nerwow-czaszkowych': ['zwoje'], 'opony': ['uklad-nerwowy-osrodkowy'],
  },
  karty: {
    'uklad-nerwowy-osrodkowy': { opis: 'Mózgowie i rdzeń kręgowy, otoczone oponami.', zrodlo: 't. IV, s. 3' },
    'uklad-nerwowy-obwodowy': { opis: 'Nerwy z ich zwojami – jakby przedłużenie i rozgałęzienie części ośrodkowej w całym ciele.', zrodlo: 't. IV, s. 3' },
    'uklad-nerwowy-autonomiczny': { opis: 'Nie jest osobną trzecią częścią: należy do obu pozostałych i nie jest od nich ostro odgraniczony. Zaopatruje mięśnie gładkie, serce i gruczoły.', zrodlo: 't. IV, s. 3–4' },
    'pien-wspolczulny': { opis: 'Leży po obu stronach kręgosłupa.', zrodlo: 't. IV, s. 3' },
    'sploty-ukladu-autonomicznego': { opis: 'Szczególnie obfite wokół naczyń krwionośnych.', zrodlo: 't. IV, s. 3' },
  },
});
