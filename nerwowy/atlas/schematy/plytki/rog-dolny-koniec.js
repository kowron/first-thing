// Dno rogu dolnego widziane od góry po zdjęciu stropu (przód u góry): stopa hipokampa ze szponami, guzek migdałowaty, wyniosłość poboczna.
// Kolejność tworów dna (od boku: wyniosłość poboczna, hipokamp, strzępek) i stopa ze szponami porównane z opisem w podręczniku (t. IV, s. 340–341);
// sam widok z góry – z wiedzy ogólnej, ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

export default podklad({
  id: 'rog-dolny-koniec', nazwa: 'Dno rogu dolnego', poziom: 'widok z góry, przód u góry', la: 'cornu inferius ventriculi lateralis', str: '340–341', bezOdbicia: 1,
  pole: [-92, -124, 92, 126], malarz: { okno: 5, naczynka: 0.3 },
  pola: [
    [0, 'bi', [[-60, -116], [10, -122], [62, -100], [76, -50], [72, 20], [86, 80], [86, 120], [-40, 122], [-68, 70], [-74, -10], [-72, -70]], { wl: 0 }],
    [0, 'jama', [[-44, -106], [14, -110], [50, -88], [60, -44], [56, 14], [66, 66], [76, 112], [20, 116], [-32, 110], [-48, 60], [-56, 0], [-58, -64]]],
    ['guzek-migdalowaty', 'pk', elipsa(0, -92, 28, 17), { w: [0, -94] }],
    ['wynioslosc-poboczna', 'pk', pas([[44, -36], [46, 6], [45, 44], [38, 82]], [8, 14, 17, 22]), { w: [46, 14] }],
    ['trojkat-poboczny', 'bi', [[14, 68], [44, 76], [62, 110], [30, 115], [-4, 106]], { w: [40, 100] }],
    ['hipokamp', 'bi', pas([[-22, 106], [2, 70], [14, 28], [12, -12], [-2, -44]], [11, 20, 26, 30, 36]), { w: [14, 16] }],
    ['stopa-hipokampa', 'bi', elipsa(-4, -48, 32, 20, 8), { w: [10, -40] }],
    [0, 'bi', elipsa(-24, -62, 10, 12, -24), { brzeg: ['#8A6A60', 1.1, .55] }],
    ['szpony-hipokampa', 'bi', elipsa(-4, -67, 10, 12), { w: [-4, -69], brzeg: ['#8A6A60', 1.1, .55] }],
    [0, 'bi', elipsa(17, -61, 10, 12, 24), { brzeg: ['#8A6A60', 1.1, .55] }],
    ['strzepek-hipokampa', 'bi', pas([[-22, -34], [-9, -4], [-10, 34], [-24, 74], [-34, 104]], [4, 7, 7, 5, 3]), { w: [-10, 24], brzeg: ['#8A6A60', 1, .5] }],
  ],
});
