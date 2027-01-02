// Trąbka słuchowa w przekroju wzdłuż osi, opisana raz; z tego samego opisu powstaje trąbka dorosłego i noworodka w jednej podziałce (4 jednostki na milimetr). Gardło po lewej, ucho po prawej, u dołu podniebienie twarde.
// Własny rysunek; długości, szerokości światła, cieśń, nachylenie, wysokość ujścia nad podniebieniem i ustawienie błony sprawdzone z opisem (t. V, s. 400, 427–431, 499). Stosunek części u dziecka: s. 499 podaje przewagę części kostnej, s. 431 – krótszą część kostną; narysowano wg s. 499 dla noworodka.
import { elipsa, pas, podklad } from '../rdzen/klocki.js';
import { r1 } from '../rdzen/komorki.js';
export function trabka({ id, poziom, L, kat, kostna, sw, pal, blona, wys, pole }) {
  const c = Math.cos(kat / 57.3), s = Math.sin(kat / 57.3), P = (t, w = 0) => { const u = t * L, g = Math.sin(Math.min(1, t) * Math.PI) * L * .035; return [r1(u * c + (w + g) * s), r1(-u * s + (w + g) * c)]; }, os = [-.12, 0, (1 - kostna) * .3, (1 - kostna) * .66, 1 - kostna, 1 - kostna * .45, 1, 1.05].map(t => P(t)), R = k => sw.map(v => v + k), B = P(1), cie = P(1 - kostna);
  const bl = blona / 57.3, q = ([x, y]) => [r1(B[0] + 6 + x * wys), r1(B[1] + y * wys)], sr = [24, 3], T = q([sr[0] + Math.cos(bl) * 19, sr[1] - Math.sin(bl) * 19]), D = q([sr[0] - Math.cos(bl) * 19, sr[1] + Math.sin(bl) * 19]), W = q([sr[0] - 3 * Math.sin(bl), sr[1] - 3 * Math.cos(bl)]);
  const JB = [q([-8, -14]), q([2, -28]), q([16, -34]), [T[0] - 4, T[1] - 7], T, W, D, [D[0] - 5, D[1] + 6], q([-1, 20]), q([-4, 10])], sJ = [r1((T[0] + B[0]) / 2), r1((T[1] + D[1]) / 2 - 2)];
  return podklad({
    id, nazwa: 'Trąbka słuchowa', poziom, la: 'tuba auditiva', str: 't. V, s. 427–431, 499', bezOdbicia: 1, pole, malarz: { okno: 6, naczynka: .5 },
    tlo: [
      ['laczna', [[-400, -400], [400, -400], [400, 400], [-400, 400]], { gladkosc: 0, kol: '#E6CBBE', wl: -kat, sila: .45 }], ['gabczasta', [P(1 - kostna, -30), P(1 - kostna * 1.02, -10), P(1 - kostna, 12), P(1 - kostna * .9, 40), [B[0] + 40, B[1] + 90], [400, B[1] + 90], [400, -400], P(1 - kostna * .6, -90)], { peczki: 1.1 }], ['kosc', pas([P(1 - kostna, -13), P(1 - kostna * .5, -13 * wys), [B[0], B[1] - 26 * wys], [B[0] + 24, B[1] - 36 * wys]], [3, 7, 7, 6]), {}], ['kosc', pas([P(1 - kostna, 9), P(1 - kostna * .5, 11), [B[0] + 2, B[1] + 36 * wys], [B[0] + 26, B[1] + 42 * wys]], [3, 6, 6, 6]), {}],
      ['swiatlo', [[-400, -90], [-34, -86], [-16, -52], [-20, -24], [-12, -13], [-6, 0], [-10, 14], [-18, 30], [-20, pal - 6], [-400, pal - 6]], { gladkosc: .5 }], ['kosc', [[-400, pal + 3], [-60, pal + 3], [-40, pal + 7], [-400, pal + 20]], { wl: 0 }], ['sluz', pas([[-400, pal], [-62, pal], [-34, pal + 6], [-24, pal + 24], [-20, pal + 60]], 6), {}], ['sluz', pas([[-44, pal + 6], [-26, pal + 14], [-16, pal + 34], [-12, pal + 70]], [6, 12, 14, 14]), {}],
    ],
    pola: [
      ['zachylek-gardlowy', 'swiatlo', [[-24, -48], [-4, -44], [4, -36], [-2, -28], [-20, -28]], { w: [-6, -37] }], [0, 'sluz', pas([[-34, -92], [-14, -54], [4, -42], [2, -30], [-16, -25]], 4), {}],
      ['czesc-chrzestna-trabki-sluchowej', 'chrzastka', pas([P(.02, -13), P(.3, -10), P(.6 * (1 - kostna) + .2, -8), P(1 - kostna, -6)], [9, 9, 7, 3]), { w: P((1 - kostna) * .5, -10) }], ['blaszka-bloniasta-trabki-sluchowej', 'powiez', pas([P(.04, 13), P(.35, 9), P(1 - kostna, 5)], [4, 4, 2.4]), { w: P((1 - kostna) * .45, 9), kol: '#EFE3D4' }],
      [0, 'sluz', pas(os, R(7)), { kol: '#D9807C' }], [0, 'sluz', JB, { kol: '#D9807C', gladkosc: .8 }],
      ['wal-trabkowy', 'sluz', [[-20, -26], [-4, -22], [6, -14], [0, -8], [-14, -8], [-26, -16]], { w: [-14, -18], kol: '#E08E86', wys: 1.4 }], [0, 'chrzastka', elipsa(-6, -15.5, 6, 3.4, 14), {}],
      ['trabka-sluchowa', 'swiatlo', pas(os, sw), { w: P(.36), brzeg: ['#9B4A50', 1, .5] }], ['jama-bebenkowa', 'swiatlo', JB.map(([x, y], i) => (i > 3 && i < 7 ? [x, y] : [r1(sJ[0] + (x - sJ[0]) * .84), r1(sJ[1] + (y - sJ[1]) * .86)])), { gladkosc: .8, w: q([10, -14]) }], [0, 'swiatlo', [[-40, -7], [-8, -8], [0, -4], [1, 4], [-6, 11], [-40, 14]], { brzeg: null, miekko: 4 }],
      [0, 'skora', [[D[0] - 3, D[1] + 4], [D[0] + 90, D[1] + 13], [T[0] + 80, T[1] - 7], [T[0] + 2, T[1] - 5]], { gladkosc: .25, kol: '#D9A28E' }], [0, 'swiatlo', [D, [D[0] + 90, D[1] + 7], [T[0] + 80, T[1] - 2], T, W], { gladkosc: .25, kol: '#8A6A60' }], ['blona-bebenkowa', 'sciegno', pas([T, W, D], 3), { w: W, wys: 1 }],
      ['migdalek-trabkowy', 'm-geste', elipsa(-12, 17, 4.6, 8, -8), { kol: '#A2647C', w: [-12, 19] }],
      ['czesc-kostna-trabki-sluchowej', 0, pas([P(1 - kostna), P(1)], 18), { w: P(1 - kostna * .5, 1) }], ['ujscie-bebenkowe-trabki-sluchowej', 0, elipsa(...P(1), 6, 9 * wys, -kat), { w: P(1, 1) }], ['ujscie-gardlowe-trabki-sluchowej', 0, elipsa(-7, 2, 7, 12), { w: [-6, 3] }],
    ],
  });
}
