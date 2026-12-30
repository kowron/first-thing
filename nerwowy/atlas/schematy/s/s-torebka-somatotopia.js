// Torebka wewnętrzna – kolejność części ciała (t. IV, s. 390–391)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/jadra-poziomo.js';

export default przekroj({
  id: 's-torebka-somatotopia', tytul: 'Kolejność w torebce', la: 'capsula interna', temat: ['torebka-wewnetrzna'],
  podklad,
  grupy: { 'galka-blada': ['galka-blada-boczna', 'galka-blada-przysrodkowa'] },
  dodaj: [['droga-korowo-jadrowa', 30, -5], ['drogi-korowo-rdzeniowe', 50, 34]],
});
