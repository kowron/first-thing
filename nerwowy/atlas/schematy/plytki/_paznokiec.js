// Wspólne dla przekrojów paznokcia: rząd listewek macierzy i brodawek. Źródło sprawdzone z opisem (t. V, s. 356–359).
import { losuj, nablonek, r1 } from '../rdzen/komorki.js';
export { losuj, r1 };
export const nab = (D, G, l, o = {}) => { const N = nablonek(D, G, o.rzedy || [[5, 3.8, [.45, 1.05, 1.5]], [5, 5, [.5, 1.4, 1.2]], [4, 6.2, [.5, 1.5, .8]]], { los: l, ...o }); return [[0, 'm-splotowate', N.obrys, { gladkosc: 0, brzeg: null, kol: o.kol0 || '#CF9690' }], [0, 'm-cialo', N.ciala, { kol: o.kol || '#E0AEA2' }], [0, 'm-jadro', N.jadra, { kryc: .8 }]]; };
