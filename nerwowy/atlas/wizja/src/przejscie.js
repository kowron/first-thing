// Przejście postać ⇄ schemat splotu ramiennego: którędy każda nić schematu biegnie na ciele.
import { Nici } from './schemat/nici.js'; import { odcinki, nici } from './schemat/splot_ramienny.js'; import { rozwin } from './3d/rozwin.js';
const KORZ = { C5: 1490, C6: 1473, C7: 1458, C8: 1448, Th1: 1435 };
const OS = { pg: 'sr-pien-g', ps: 'sr-pien-s', pd: 'sr-pien-d', pgp: 'sr-cz-pg', psp: 'sr-cz-ps', pdp: 'sr-cz-pd', pgt: 'sr-cz-tg', pst: 'sr-cz-ts', pdt: 'sr-cz-td', pt: 'sr-pecz-t', ms: 'n-mskorny', po: 'n-posrodkowy', prom: 'n-promieniowy', pach: 'n-pachowy', lok: 'n-lokciowy', skp: 'n-sk-prz-przed', skr: 'n-sk-prz-ram', nadl: 'n-nadlop', podob: 'n-podobojcz', grzb: 'n-grzb-lop', dlugi: 'n-piers-dl', pb: 'n-piers-b', pp: 'n-piers-p', podl: 'n-podlop-g', pgrz: 'n-piers-grzb' };
const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim(), JAS = { z1: '#FFF6D8', z2: '#FFE9AE', z3: '#FBD58C', z4: '#ECB56C', z5: '#DDA270' };
export function niciNaCiele(D) {
  const S2 = new Nici({ classList: { toggle() {} } }, { szer: 5.4, przerwa: .3, odcinki: odcinki(), nici: nici() }), W = [], os = id => D.e.find(e => e.i === id && e.s === 'L' && !e.gal), kor = k => D.e.find(e => e.i === 'sr-korzenie' && e.s === 'L' && Math.abs(D.P[e.o * 3 + 2] - KORZ[k]) < 4 && D.P[e.o * 3] < 20), pkt = e => Array.from({ length: e.n }, (_, i) => [D.P[(e.o + i) * 3], D.P[(e.o + i) * 3 + 1], D.P[(e.o + i) * 3 + 2]]);
  S2.o.nici.forEach((n, nr) => {
    const P3 = [], w3 = [0], w2 = [0], dl = () => { let s = 0; for (let i = 1; i < P3.length; i++) s += Math.hypot(P3[i][0] - P3[i - 1][0], P3[i][1] - P3[i - 1][1], P3[i][2] - P3[i - 1][2]); return s; }; let R = 2;
    n.droga.forEach((id, i) => { const e = i === 0 ? kor(n.korzen) : OS[id] && os(OS[id]); if (!e) return; let p = pkt(e); if (i === n.droga.length - 1) { let s = 0, j = 1; while (j < p.length && s < 330) { s += Math.hypot(p[j][0] - p[j - 1][0], p[j][1] - p[j - 1][1], p[j][2] - p[j - 1][2]); j++; } p = p.slice(0, j); }
      if (P3.length > 2) { let naj = 1e9, kt = P3.length - 1; for (let j = Math.max(1, P3.length - 30); j < P3.length; j++) { const d = Math.hypot(P3[j][0] - p[0][0], P3[j][1] - p[0][1], P3[j][2] - p[0][2]); if (d < naj) { naj = d; kt = j; } } if (naj < 40) { P3.length = kt; w3[w3.length - 1] = dl(); } }   // gałąź odchodzi przed końcem pnia: ucinamy pień tam, gdzie się zaczyna, żeby nić nie zawracała
      P3.push(...p); R = Math.max(1.2, e.r[0]); if (i < n.droga.length - 1) { w3.push(dl()); w2.push(n.S[n.znacz[id][1]] / n.dl); } });
    for (let r = 0; r < 4; r++) for (let j = 1; j < P3.length - 1; j++) P3[j] = P3[j].map((v, k) => (P3[j - 1][k] + 2 * v + P3[j + 1][k]) / 4);
    const L3 = dl(); for (let i = 0; i < w3.length; i++) w3[i] /= L3; w3.push(1); w2.push(1); const c = n.cel, ile = S2.o.nici.filter(x => x.cel === c).length;
    W.push({ P3, w3, P2: n.P, w2, r3: .82, r2: (5.4 + .5) / 2, przes: [nr * 2.39996, 1.35 * Math.sqrt((nr % ile + .4) / ile)], ton: { g: css('--' + n.ton), b: css('--' + n.ton + 'b'), j: JAS[n.ton] }, war: n.war || 0, nr });
  });
  return W;
}
export const przygotuj = (S, D, svg) => rozwin(S, niciNaCiele(D), svg);
