// Kubek smakowy – od otworka do włókna nerwu (t. V, s. 375–377)
import { narzad } from '../rdzen/klocki.js';
import brodawki from '../plytki/brodawki-przekroj.js';
import kubek from '../plytki/kubek-smakowy.js';

export default narzad({
  id: 's-kubek-smakowy', tytul: 'Kubek smakowy', la: 'caliculus gustatorius', temat: ['narzad-smaku'],
  siatka: 2,
  obok: [{ p: { ...brodawki, ramka: [78, -34, 106, 2] }, skala: .9, napis: 'brodawki języka', pola: [], bez: brodawki.pola.map(q => q.cel).filter(Boolean) }, { p: kubek, skala: 1.3, napis: 'jeden kubek' }],
});
