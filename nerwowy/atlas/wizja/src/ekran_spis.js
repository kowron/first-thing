// Spis schematów: miniatury prawdziwych rysunków. Na telefonie jedna kolumna, na tablecie trzy.
import { h, gora } from './ui.js'; import { rysuj as splot } from './schemat/splot_ramienny.js'; import { rysuj as vii } from './schemat/nerw_twarzowy.js'; import { rysuj as droga } from './schemat/droga_korowo.js';
const GRUPY = [['Sploty', [['splot', 'Splot ramienny', splot], ['', 'Splot szyjny'], ['', 'Splot lędźwiowy'], ['', 'Splot krzyżowy']]], ['Nerwy czaszkowe', [['vii', 'Nerw twarzowy', vii], ['', 'Nerw trójdzielny'], ['', 'Nerw językowo-gardłowy'], ['', 'Nerw błędny']]], ['Drogi', [['droga', 'Droga korowo-rdzeniowa', droga], ['', 'Drogi rdzeniowo-wzgórzowe'], ['', 'Drogi sznura tylnego'], ['', 'Droga wzrokowa']]]];
export function ekranSpis(host, { wroc, otworz }) {
  const w = h('div', { class: 'warstwa kartka spis' }), k = h('div', { class: 'spis-kolumny' }); w.append(gora({ tytul: 'Schematy', wroc }), k); host.append(w);
  for (const [g, L] of GRUPY) { const s = h('section', {}, h('h2', {}, g)); for (const [id, n, r] of L) { if (r) { const m = h('span', { class: 'mini' }), b = h('button', { class: 'mleko mini-karta', onclick: () => otworz(id) }, m, h('b', {}, n)); s.append(b); r(m); const sv = m.querySelector('svg'); sv.removeAttribute('role'); if (id === 'droga') sv.setAttribute('viewBox', '-150 50 1096 760'); } else s.append(h('p', { class: 'przyszly' }, n)); } k.append(s); }
  return { el: w };
}
