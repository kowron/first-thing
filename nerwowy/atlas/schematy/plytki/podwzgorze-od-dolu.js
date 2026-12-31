// Prawa połowa podwzgórza od dołu (przód u góry, płaszczyzna pośrodkowa po lewej): skrzyżowanie i pasmo wzrokowe, guz popielaty z lejkiem,
// ciało suteczkowate; obok nich część przyśrodkowa i boczna. Układ według opisu w podręczniku (t. IV, s. 287); ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

export default podklad({
  id: 'podwzgorze-od-dolu', nazwa: 'Podwzgórze od dołu', poziom: 'prawa połowa, przód u góry', la: 'hypothalamus', str: '287', bezOdbicia: 1,
  pole: [-10, -86, 96, 92], malarz: { okno: 4, naczynka: 0.6 },
  pola: [
    [0, 'pk', [[0, -82], [34, -80], [66, -60], [80, -24], [82, 20], [70, 58], [48, 80], [0, 86]]],
    ['pasmo-wzrokowe', 'nerw', pas([[10, -44], [36, -34], [56, -10], [66, 24], [68, 56]], [16, 13, 12, 10, 8]), { w: [62, 8] }],
    ['skrzyzowanie-wzrokowe', 'nerw', [[0, -56], [14, -54], [20, -44], [14, -34], [0, -32]], { w: [6, -44] }],
    [0, 'nerw', pas([[10, -52], [26, -66], [34, -84]], [12, 11, 10])],
    ['guz-popielaty', 'sz', [[0, -28], [24, -24], [34, -4], [30, 18], [14, 30], [0, 32]], { w: [22, 14] }],
    ['lejek', 'jama', elipsa(3, -6, 6.5, 8), { w: [5, -8] }],
    ['ciala-suteczkowate', 'sz2', elipsa(13, 48, 11, 12), { w: [13, 48], brzeg: ['#7A5560', 1.2, .55] }],
    [0, 'bi', pas([[36, 80], [40, 50], [56, 40]], [16, 14, 8])],
  ],
});
