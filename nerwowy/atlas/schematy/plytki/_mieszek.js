// Mieszek włosa w przekroju podłużnym, opisany raz: trzy fazy cyklu dostają te same warstwy, inną długość i inny koniec. Oś włosa pionowo, powierzchnia skóry u góry (y = 0).
// Własny rysunek; budowa cebulki, macierzy i brodawki oraz zmiany w kolejnych fazach sprawdzone z opisem (t. V, s. 350–353).
import { elipsa, pas } from '../rdzen/klocki.js';
import { losuj, nablonek, r1, rozsiej } from '../rdzen/komorki.js';
export function skoraDookola(x0, x1, los, tl = 150) { // naskórek, skóra właściwa, tłuszcz
  const X = Array.from({ length: Math.ceil((x1 - x0) / 5) + 3 }, (_, i) => x0 - 5 + i * 5), D = X.map(x => [x, r1(15 + 2.6 * Math.sin(x * .33))]), G = X.map(x => [x, r1(Math.sin(x * .09))]);
  return { D, G, tlo: [[0, 'tluszcz', [[x0 - 10, tl], [(x0 + x1) / 2, tl - 6], [x1 + 10, tl + 2], [x1 + 10, 330], [x0 - 10, 330]], { peczki: 1.05, miekko: 2 }], [0, 'wlasciwa', [...D, [x1 + 10, tl + 6], [(x0 + x1) / 2, tl - 2], [x0 - 10, tl + 4]], { gladkosc: 0, brzeg: null, kol: '#E9C2B4' }], [0, 'm-jadro', rozsiej([[x0, 24], [x1, 24], [x1, tl - 6], [x0, tl - 6]], 13, los).map(([x, y]) => elipsa(x, y, 2.4, .8, los() * 60 - 30)), { kryc: .5 }]] };
}
export function naskorek({ D, G }, x, los, l2 = 10) { const N = nablonek(D, G, [[5, 4.6, [.45, 1.3, 1.6]], [4, 6, [.5, 1.6, 1.2]], [3, 8, [.5, 1.8, .7]], [3, 12, 0]], { los, gdzie: a => Math.abs(a - x) > l2 }); return [[0, 'm-splotowate', N.obrys, { gladkosc: 0, brzeg: null, kol: '#D39C95' }], [0, 'm-cialo', N.ciala, { kol: '#E2B1A6' }], [0, 'm-jadro', N.jadra, { kryc: .8 }]]; }
