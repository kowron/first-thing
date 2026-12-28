// Jądra podstawne – pięć brył i ramki wspólnych nazw: kto do czego należy (t. IV, s. 375, 379–382, 385–386)
import { narzad, pas } from '../rdzen/klocki.js';

const BLOK = (x, y, w, h) => { const a = w / 2, b = h / 2; return [[x - a, y - b * .5], [x - a * .55, y - b], [x + a * .55, y - b], [x + a, y - b * .5], [x + a, y + b * .5], [x + a * .55, y + b], [x - a * .55, y + b], [x - a, y + b * .5]]; };
// obwódka: prostokąt z zaokrąglonymi rogami jako pierścień (obrys zewnętrzny i wewnętrzny w przeciwnych kierunkach)
const OBW = (x0, y0, x1, y1, s = 2.6, r = 12) => {
  const h = s / 2, A = (R, sw) => `A${R} ${R} 0 0 ${sw} `, R = r + h, q = Math.max(.1, r - h);
  return { cienki: 1, g: [x0, y0, x1, y1], s: [(x0 + x1) / 2, y0],
    d: `M${x0 + r} ${y0 - h}H${x1 - r}${A(R, 1)}${x1 + h} ${y0 + r}V${y1 - r}${A(R, 1)}${x1 - r} ${y1 + h}H${x0 + r}${A(R, 1)}${x0 - h} ${y1 - r}V${y0 + r}${A(R, 1)}${x0 + r} ${y0 - h}Z` +
      `M${x0 + r} ${y0 + h}${A(q, 0)}${x0 + h} ${y0 + r}V${y1 - r}${A(q, 0)}${x0 + r} ${y1 - h}H${x1 - r}${A(q, 0)}${x1 - h} ${y1 - r}V${y0 + r}${A(q, 0)}${x1 - r} ${y0 + h}Z` };
};

export default narzad({
  rodzina: 'polaczenia',
  id: 's-jadra-podstawne-podzial', tytul: 'Jądra podstawne', la: 'nuclei basales', temat: ['jadra-podstawne'],
  pola: [
    ['jadra-podstawne', '#8F72C9', OBW(-168, -92, 88, 122), { od: 1, w: [-128, -92] }],
    ['cialo-prazkowane', '#1F9470', OBW(-122, -68, 80, 82), { od: 1, w: [20, -68] }],
    ['prazkowie', '#4B3182', OBW(-114, -46, 10, 74), { od: 1, w: [-84, 74] }],
    ['jadro-soczewkowate', '#E9A92B', OBW(-42, -56, 72, 44), { od: 1, w: [40, -56] }],
    ['galka-blada', '#8F72C9', OBW(18, -38, 68, 34, 2.2, 8), { od: 1, w: [60, 34] }],
    ['przedmurze', '#B49FDD', pas([[-144, -34], [-148, 0], [-142, 36]], 13), { od: 1, w: [-146, -16] }],
    ['jadro-ogoniaste', '#8F72C9', BLOK(-84, -4, 44, 66), { od: 1, w: [-84, -16] }],
    ['skorupa', '#8F72C9', BLOK(-18, -6, 40, 64), { od: 1, w: [-18, -20] }],
    ['galka-blada-boczna', '#D3C3EE', BLOK(30, -4, 20, 56), { od: 1, n: 'gałka blada boczna', w: [30, 4] }],
    ['galka-blada-przysrodkowa', '#D3C3EE', BLOK(55, -2, 20, 40), { od: 1, n: 'gałka blada przyśrodkowa', w: [55, 8] }],
    ['jadro-pollezace', '#A98FD8', BLOK(-52, 50, 30, 24), { od: 1, n: 'jądro półleżące (dno prążkowia)', w: [-52, 52] }],
    ['cialo-migdalowate', '#C79AAE', BLOK(-60, 101, 34, 26), { od: 1, w: [-60, 101] }],
    ['wzgorze', 'sz', BLOK(132, 8, 56, 80), { od: 1, n: 'wzgórze – nie jest jądrem podstawnym', w: [132, 8] }],
  ],
  grupy: {
    'glowa-jadra-ogoniastego': ['jadro-ogoniaste'], 'trzon-jadra-ogoniastego': ['jadro-ogoniaste'], 'ogon-jadra-ogoniastego': ['jadro-ogoniaste'],
    'blaszka-rdzenna-boczna-jadra-soczewkowatego': ['skorupa', 'galka-blada-boczna'], 'blaszka-rdzenna-przysrodkowa-jadra-soczewkowatego': ['galka-blada-boczna', 'galka-blada-przysrodkowa'], 'torebka-wewnetrzna': ['jadro-soczewkowate'],
  },
  karty: {
    'jadra-podstawne': { opis: 'Istota szara w głębi półkul: ciało prążkowane, przedmurze i ciało migdałowate.', zrodlo: 't. IV, s. 375' },
    'cialo-prazkowane': { opis: 'Jądro ogoniaste i jądro soczewkowate.', zrodlo: 't. IV, s. 379' },
    'prazkowie': { opis: 'Jądro ogoniaste i skorupa – mają taką samą budowę wewnętrzną.', zrodlo: 't. IV, s. 382' },
    'jadro-soczewkowate': { opis: 'Dwie różne części: skorupa (bocznie) i gałka blada (przyśrodkowo), przedzielone blaszką rdzenną boczną.', zrodlo: 't. IV, s. 382' },
    'jadro-pollezace': { opis: 'Odpowiada dnu prążkowia – przednio-dolnej części prążkowia.', zrodlo: 't. IV, s. 382' },
    'galka-blada-boczna': { opis: 'Od przyśrodkowej dzieli ją blaszka rdzenna przyśrodkowa.', zrodlo: 't. IV, s. 382' },
    'jadro-ogoniaste': { opis: 'Ma głowę, trzon i ogon. Od skorupy oddzielają je włókna torebki wewnętrznej.', zrodlo: 't. IV, s. 379–382' },
  },
});
