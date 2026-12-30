// Przekrój rdzenia – rogi w środku, sznury dookoła (t. IV, s. 68–72)
import { przekroj } from '../rdzen/klocki.js';
import szyja from '../plytki/rdzen-kregowy-szyjny.js';

export default przekroj({
  id: 's-przekroj-rdzenia', tytul: 'Przekrój rdzenia', la: 'medulla spinalis', temat: ['rdzen-kregowy'], plytka: szyja, pol: false,
  pola: [
    ['sznur-tylny', 'wl', [[2, -74], [10, -80], [44, -80], [56, -71], [44, -56], [26, -30], [12, -15], [2, -14]]],
    ['sznur-boczny', 'wl', [[72, -66], [92, -58], [116, -20], [114, 18], [94, 48], [87, 44], [88, 20], [68, 2], [48, -5], [47, -17], [62, -40]]],
    ['sznur-przedni', 'wl', [[4, 28], [14, 16], [24, 32], [38, 51], [58, 57], [82, 50], [86, 56], [50, 76], [18, 80], [5, 70]]],
    ...szyja.pola.filter(q => !q.cel || /^(rog|kanal)/.test(q.cel)),
  ],
  dodaj: [
    ['istota-szara', 58, 24], ['istota-szara-posrednia', 34, -4], ['istota-biala', 100, 32], ['spoidlo-biale', 0, 15], ['spoidlo-szare-przednie', 0, 5], ['spoidlo-szare-tylne', 0, -8],
    ['przegroda-posrodkowa-tylna', 0, -44], ['szczelina-posrodkowa-przednia-rdzenia-kregowego', 0, 48],
    ['bruzda-posrodkowa-tylna-rdzenia-kregowego', 0, -78], ['przegroda-szyjna-posrednia', 18, -56], ['bruzda-boczna-tylna', 62, -76], ['rog-boczny-rdzenia-kregowego', 48, -10],
    ['glowa-rogu-tylnego', 54, -56], ['szyjka-rogu-tylnego', 44, -36], ['podstawa-rogu-tylnego', 30, -18], ['droga-grzbietowo-boczna', 64, -70],
  ],
});
