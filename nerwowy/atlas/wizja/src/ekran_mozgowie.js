import { h, gora } from './ui.js';
export async function ekranMozgowie(host, { wroc }) { const w = h('div', { class: 'warstwa kartka' }, gora({ tytul: 'Mozgowie', wroc })); host.append(w); return { el: w }; }
