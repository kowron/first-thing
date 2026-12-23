// Rejestr wszystkich mikroświatów: cel wejścia → moduł {id, n, jedn (mm na jednostkę), lataR?, nastroj|nastroje, podpis, powrot, wroc, koniec, zbuduj(jakosc, wejscie, rodzic, telefon) → {ru, g, karty, wejscia, kraina(s), mat?, rysuj?, rytm?}}
import usta from './usta-mikro.js'; import jelita from './jelita-mikro.js'; import gruczol from './gruczol-zoladkowy.js'; import sciana from './sciana-zoladka.js';
export default { ...usta, ...jelita, gruczol, sciana };
