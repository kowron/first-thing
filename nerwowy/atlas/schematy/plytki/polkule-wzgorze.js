// Przekrój czołowy półkul przez środek wzgórza i tylną odnogę torebki wewnętrznej. Zdjęcie i pola: wolumen mózgowia (malarz/z_wolumenu.py).
import { zWolumenu, linijka } from '../rdzen/klocki.js';
import W from './wolumen/polkule-wzgorze.js';
export default zWolumenu(W, {
  nazwa: 'Półkule mózgu', poziom: 'przekrój czołowy przez wzgórze', la: null, str: '104, 380, 391', kora: 1, skalaStoi: 1.32, dyStoi: 47, naKorze: linijka([[4, -136], [12, -143], [30, -137], [50, -139], [68, -130], [83, -118], [96, -105], [107, -91], [111, -72], [117, -58], [117, -41], [116, -27]], [28, -30]),
  orient: ['kora-mozgu', 'cialo-modzelowate', 'jadro-ogoniaste', 'komora-boczna', 'wzgorze', 'odnoga-tylna-torebki-wewnetrznej', 'skorupa'],
  nazwy: { 'kora-mozgu': 'kora mózgu', 'cialo-modzelowate': 'ciało modzelowate', 'jadro-ogoniaste': 'jądro ogoniaste', 'komora-boczna': 'komora boczna', wzgorze: 'wzgórze', 'odnoga-tylna-torebki-wewnetrznej': 'torebka wewnętrzna, odnoga tylna', skorupa: 'skorupa' },
});
