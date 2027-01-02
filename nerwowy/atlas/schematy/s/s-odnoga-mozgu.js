// Odnoga mózgu – kolejność dróg od strony przyśrodkowej (t. IV, s. 239–240). Szerokości pasm: skrajne po 1/5, reszta orientacyjnie.
// Korowo-jądrowa przyśrodkowa na samym końcu przyśrodkowym, boczna tylko przy tylnym brzegu, na styku korowo-rdzeniowej i bocznej korowo-mostowej (ryc. 156).
import { przekroj } from '../rdzen/klocki.js';
import odnoga, { pasmo, punkt } from '../plytki/odnoga-z-bliska.js';

const P = (cel, barwa, a, b, r = .55, n) => [cel, barwa, pasmo(a, b), { w: punkt((a + b) / 2, r), n }];
/** brzegi pasm: przod – przy istocie czarnej, tyl – wolny brzeg odnogi, glab – dolna granica drogi korowo-jądrowej bocznej */
const linia = (a, b, r) => Array.from({ length: 7 }, (_, i) => a + (b - a) * i / 6).map(t => punkt(t, r(t)));
const przod = (a, b) => linia(a, b, () => 0), tyl = (a, b) => linia(a, b, () => 1), glab = (a, b) => linia(a, b, t => t <= .8 ? .42 * (t - .62) / .18 : .42 * (.9 - t) / .1);

export default przekroj({
  id: 's-odnoga-mozgu', tytul: 'Odnoga mózgu', la: 'crus cerebri', temat: ['odnogi-mozgu'],
  podklad: odnoga,
  pola: [
    P('droga-korowo-jadrowa-przysrodkowa', 'n3', 0, .1, .6),
    P('droga-czolowo-mostowa', 'n1', .1, .27),
    ['drogi-korowo-rdzeniowe', 'ru', [...przod(.27, .62), ...glab(.62, .8), ...tyl(.8, .27)], { w: punkt(.5, .55) }],
    ['droga-ciemieniowo-potyliczno-skroniowo-mostowa', 'n1', [...glab(.8, .9), ...przod(.9, 1), ...tyl(1, .8)], { w: punkt(.9, .6), n: 'droga ciemieniowo-|potyliczno-|skroniowo-mostowa' }],
    ['droga-korowo-jadrowa-boczna', 'n3', [...przod(.62, .9), ...glab(.9, .62)], { w: punkt(.79, .2) }],
  ],
  dodaj: [['bruzda-przysrodkowa-odnogi-mozgu', -156, -10], ['bruzda-boczna-odnogi-mozgu', 156, -10]],
  grupy: { 'drogi-korowo-mostowe': ['droga-czolowo-mostowa', 'droga-ciemieniowo-potyliczno-skroniowo-mostowa'], 'droga-korowo-jadrowa': ['droga-korowo-jadrowa-przysrodkowa', 'droga-korowo-jadrowa-boczna'] },
});
