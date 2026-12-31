// Plamki i grzebienie – czujniki równowagi (t. V, s. 385, 451–462, 481–482)
import { narzad } from '../rdzen/klocki.js';
import blednik from '../plytki/blednik-bloniasty.js';
import plamka from '../plytki/plamka-przedsionkowa.js';
import grzebien from '../plytki/grzebien-bankowy.js';

export default narzad({
  id: 's-plamki-i-grzebienie', tytul: 'Plamki i grzebienie', la: 'maculae et cristae ampullares', temat: ['narzad-przedsionkowy'],
  siatka: 2,
  obok: [{ p: plamka, napis: 'plamka', skala: 1.05 }, { p: grzebien, napis: 'bańka z grzebieniem', skala: 1.05 }, { p: blednik, napis: 'gdzie leżą w błędniku', skala: .72, bez: ['przychlonka', 'przedsionek'] }],
  grupy: { 'plamka-woreczka': ['plamka-woreczka', 'plamka-lagiewki'], 'nerw-woreczkowy': ['nerw-lagiewkowy'], 'nerw-bankowy-boczny': ['nerw-bankowy-przedni'], 'nerw-bankowy-tylny': ['nerw-bankowy-przedni'] },
});
