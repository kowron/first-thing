import { h, gora } from './ui.js';
export async function ekranOko(host, { wroc }) { const w = h('div', { class: 'warstwa kartka' }, gora({ tytul: 'Oko', wroc })); host.append(w); return { el: w }; }
