// Nerw rdzeniowy – dwa korzenie, pień, cztery gałęzie (t. V, s. 10–24)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/kregoslup-przekroj.js';

export default przekroj({
  id: 's-nerw-rdzeniowy', tytul: 'Nerw rdzeniowy', la: 'nervus spinalis', temat: ['nerw-rdzeniowy'],
  podklad,
  grupy: { 'galaz-laczaca-nerwu-rdzeniowego': ['galezie-laczace-biale', 'galezie-laczace-szare'], 'nerw-rdzeniowy': ['pien-nerwu-rdzeniowego'] },
});
