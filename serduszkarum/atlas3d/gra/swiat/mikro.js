// Rejestr wszystkich mikroświatów: cel wejścia → moduł {id, n, jedn (mm na jednostkę), lataR?, nastroj|nastroje, podpis, powrot, wroc, koniec, zbuduj(jakosc, wejscie, rodzic, telefon) → {id?, ru, g, karty, wejscia, kraina(s), mat?, rysuj?, rytm?}}
import usta from './usta-mikro.js'; import jelita from './jelita-mikro.js'; import gruczol from './gruczol-zoladkowy.js'; import warstwy from './sciana-jelita.js';
// ściana żołądka: te same warstwy co w jelicie, w błonie mięśniowej dodatkowo najgłębsza warstwa ukośna
const sciana = { ...warstwy, id: 'sciana', n: 'Ściana żołądka', jedn: .008, wroc: 'Wróć do gruczołu', groza: [{ typ: 'makrofag', s: 52, th: .5, dom: [34, 71] }], zapis: [{ s: 25, th: 0, n: 'blaszka mięśniowa' }, { s: 80, th: 0, n: 'błona mięśniowa' }, { s: 126, th: 0, n: 'warstwa podłużna' }], zbuduj(jak, w, rodzic, tel) { return warstwy.zbuduj.call(this, jak, { ...w, wariant: 'zoladek' }, rodzic, tel) } };
export default { ...usta, ...jelita, gruczol, sciana };
