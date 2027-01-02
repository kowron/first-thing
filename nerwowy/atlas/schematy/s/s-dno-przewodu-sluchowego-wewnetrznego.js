// Dno przewodu słuchowego wewnętrznego – cztery pola i otwór pojedynczy (t. V, s. 440–441, 447–449, 481–482)
import { narzad } from '../rdzen/klocki.js';
import dno from '../plytki/dno-przewodu.js';
import nerwy from '../plytki/dno-przewodu-nerwy.js';

export default narzad({
  id: 's-dno-przewodu-sluchowego-wewnetrznego', tytul: 'Dno przewodu słuchowego', la: 'fundus meatus acustici interni', temat: ['przewod-sluchowy-wewnetrzny'],
  siatka: 2,
  obok: [{ p: dno, napis: 'kość' }, { p: nerwy, napis: 'z nerwami' }],
  grupy: { 'plamka-sitkowata-gorna': ['pole-przedsionkowe-gorne'], 'plamka-sitkowata-srodkowa': ['pole-przedsionkowe-dolne'], 'plamka-sitkowata-dolna': ['otwor-pojedynczy'], 'otwor-sluchowy-wewnetrzny': ['przewod-sluchowy-wewnetrzny'] },
});
