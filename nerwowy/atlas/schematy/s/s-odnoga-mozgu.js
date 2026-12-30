// Odnoga mózgu – kolejność dróg od strony przyśrodkowej (t. IV, s. 239–240). Szerokości pasm: skrajne po 1/5, reszta orientacyjnie.
import { przekroj } from '../rdzen/klocki.js';
import odnoga, { pasmo, punkt } from '../plytki/odnoga-z-bliska.js';

const P = (cel, barwa, a, b, r = .55, n) => [cel, barwa, pasmo(a, b), { w: punkt((a + b) / 2, r), n }];

export default przekroj({
  id: 's-odnoga-mozgu', tytul: 'Odnoga mózgu', la: 'crus cerebri', temat: ['odnogi-mozgu'],
  podklad: odnoga,
  pola: [
    P('droga-czolowo-mostowa', 'n1', 0, .2),
    P('droga-korowo-jadrowa-przysrodkowa', 'n3', .2, .29, .4),
    P('drogi-korowo-rdzeniowe', 'ru', .29, .71),
    P('droga-korowo-jadrowa-boczna', 'n3', .71, .8, .4),
    P('droga-ciemieniowo-potyliczno-skroniowo-mostowa', 'n1', .8, 1, .55, 'droga ciemieniowo-|potyliczno-|skroniowo-mostowa'),
  ],
  dodaj: [['bruzda-przysrodkowa-odnogi-mozgu', -156, -10], ['bruzda-boczna-odnogi-mozgu', 156, -10]],
  grupy: { 'drogi-korowo-mostowe': ['droga-czolowo-mostowa', 'droga-ciemieniowo-potyliczno-skroniowo-mostowa'], 'droga-korowo-jadrowa': ['droga-korowo-jadrowa-przysrodkowa', 'droga-korowo-jadrowa-boczna'] },
});
