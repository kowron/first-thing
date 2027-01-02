// Przekrój czołowy półkul przez ciała suteczkowate i tylną odnogę torebki wewnętrznej. Zdjęcie i pola: wolumen mózgowia (malarz/z_wolumenu.py).
import { zWolumenu, linijka, elipsa } from '../rdzen/klocki.js';
import W from './wolumen/polkule-suteczkowate.js';
export default zWolumenu(W, {
  nazwa: 'Półkule mózgu', poziom: 'przekrój czołowy przez ciała suteczkowate', la: null, str: '380, 389–391', kora: 1, skalaStoi: 1.32, dyStoi: 46, naKorze: linijka([[4, -134], [12, -140], [30, -142], [49, -132], [66, -124], [80, -112], [93, -100], [101, -84], [110, -71], [113, -54], [114, -41], [110, -25]], [28, -30]),
  orient: ['kora-mozgu', 'cialo-modzelowate', 'jadro-ogoniaste', 'komora-boczna', 'wzgorze', 'odnoga-tylna-torebki-wewnetrznej', 'skorupa'],
  nazwy: { 'kora-mozgu': 'kora mózgu', 'cialo-modzelowate': 'ciało modzelowate', 'jadro-ogoniaste': 'jądro ogoniaste', 'komora-boczna': 'komora boczna', wzgorze: 'wzgórze', 'odnoga-tylna-torebki-wewnetrznej': 'torebka wewnętrzna, odnoga tylna', skorupa: 'skorupa' },
});
