// Trzy drogi odpływu płynu mózgowo-rdzeniowego (t. IV, s. 465, 467). Druga droga przyjęta nie przez wszystkich autorów.
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import pia from '../plytki/opona-miekka-naczynia.js';
import opony from '../plytki/opony-glowa.js';
import pochewka from '../plytki/pochewka-nerwu.js';

const strzalka = (pkt, gr = 1.8) => {
  const [a, b] = pkt.slice(-2), L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-u[1], u[0]], s = gr * 2.4;
  return [[0, 'n1', pas(pkt, pkt.map(() => gr))], [0, 'n1', [[b[0] + u[0] * s, b[1] + u[1] * s], [b[0] + n[0] * s * .7, b[1] + n[1] * s * .7], [b[0] - n[0] * s * .7, b[1] - n[1] * s * .7]]]];
};

export default przekroj({
  id: 's-odplyw-plynu', tytul: 'Drogi odpływu płynu', la: 'arachnoidea', temat: ['pajeczynowka'],
  siatka: 3,
  obok: [
    { p: pia, napis: '1. do naczyń opony miękkiej', pola: [...strzalka([[-8, -30], [-10, -18], [-18, -6], [-12, 2]])] },
    { p: opony, napis: '2. przez ziarnistości do zatoki', pola: [...strzalka([[62, 62], [50, 44], [44, 28]], 3.2)] },
    { p: pochewka, napis: '3. wzdłuż pochewek nerwów', pola: [
      ...strzalka([[-23, -22], [-23, -8], [-23, 6], [-24, 16]], 1.6), ...strzalka([[23, -22], [23, -8], [23, 6], [22, 16]], 1.6),
      ['drogi-odplywu-plynu-mozgowo-rdzeniowego', 0, elipsa(-23, -4, 5, 5), { w: [-23, -4] }],
    ] },
  ],
});
