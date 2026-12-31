// Dolny koniec rdzenia i worka opony twardej (t. IV, s. 58, 449–451, 461; t. V, s. 14)
import { przekroj, pas, elipsa } from '../rdzen/klocki.js';
import kanal, { os, WOREK } from '../plytki/kanal-ledzwiowy.js';

const P = (y, dx) => [Math.round((os(y) + dx) * 10) / 10, y];

export default przekroj({
  id: 's-worek-oponowy', tytul: 'Gdzie kończy się rdzeń', la: 'saccus durae matris', temat: ['rdzen-kregowy'],
  podklad: kanal,
  pola: [
    ['rdzen-kregowy', 0, pas([P(-156, 1), P(-124, 1)], [11, 11]), { w: P(-140, 1) }],
    ['stozek-rdzeniowy', 0, pas([P(-104, 1), P(-86, 1), P(-72, 1)], [13, 9, 5]), { w: P(-86, 1) }],
    ['nic-koncowa', 0, pas([P(-62, 1.5), P(-30, 1.5), P(-6, 1.5)], [4.4, 4.4, 4.4]), { w: P(-36, 1.5) }],
    ['ogon-konski', 0, pas([P(2, 4), P(26, 5), P(46, 4)], [12, 12, 9]), { w: P(22, 7) }],
    ['jama-podpajeczynowkowa-rdzenia-kregowego', 0, pas([P(-52, -5.6), P(-28, -5.6)], [5, 5]), { w: P(-48, -5.8) }],
    ['pajeczynowka-rdzenia-kregowego', 'n3', pas([P(-160, 10.6), P(-110, 10.6), P(-60, 10.6), P(-20, 10.6)], [1.4, 1.4, 1.4, 1.4]), { w: P(-118, 10.6), cienkie: 1 }],
    ['worek-opony-twardej', 0, pas([P(12, 13.5), P(36, 13.5), P(56, 12)], [4, 4, 4]), { w: P(36, 13.5) }],
    ['opona-twarda-rdzenia-kregowego', 0, pas([P(-156, -10.5), P(-126, -10.5), P(-100, -10.5)], [4, 4, 4]), { w: P(-130, -10.5) }],
    ['stozek-opony-twardej', 0, [[os(66) - 8, 66], [os(78) - 6, 77], [os(88), 89], [os(78) + 8, 77], [os(66) + 11, 66]], { w: P(76, 1) }],
    ['nic-opony-twardej', 0, pas([P(94, 1), P(110, 2), P(128, 1), P(140, -8)], [7, 7, 7, 6]), { w: P(112, 2) }],
    ['jama-nadtwardowkowa', 0, pas([P(-10, 15.4), P(14, 15.4), P(40, 15)], [3.6, 3.6, 3.6]), { w: P(-6, -12) }],
    ['zwoj-rdzeniowy', 'zwoj', elipsa(os(46) - 17, 46, 4.6, 6, 30), { w: [os(46) - 17, 46] }],
    ['miejsce-naklucia-ledzwiowego', 'n1', pas([P(27, 78), P(28, 52), P(28, 30)], [2.6, 2.6, 2.6]), { w: P(28, 66), cienkie: 1 }],
  ],
});
