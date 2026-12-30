// Oliwka – pofałdowany woreczek i jego połączenia (t. IV, s. 112, 154–157, 221)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/pien-3-oliwki.js';

export default przekroj({
  id: 's-oliwka', tytul: 'Oliwka i jej połączenia', la: 'oliva', temat: ['oliwka'],
  podklad,
  dodaj: [['torebka-jadra-oliwki', 98, 58], ['konar-jadra-oliwki', 48, 40], ['droga-oliwkowo-mozdzkowa', -34, 36], ['droga-srodkowa-nakrywki', 46, 2], ['droga-oliwkowo-rdzeniowa', 80, 62]],
});
