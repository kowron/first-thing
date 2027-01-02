// PĘCZKI – nerw na drzewku: kilka nici w kremowej osłonce, jak w prawdziwym pniu. Nici to te same Nici (dotyk, karta, „Przetnij”, impuls), ale wiele z nich
// może dzielić jedno miejsce w pęczku (odcinek.tory), więc pień ma rozsądną grubość, choćby odchodziło z niego kilkadziesiąt włókien.
// Osłonka to dwie warstwy kresek pod nićmi (najpierw wszystkie brzegi, potem wszystkie środki) – dzięki temu rozwidlenia zlewają się miękko.
import { Nici, el, sciezka, styczna, hermit } from './nici.js';

/** o ile osłonka wystaje poza nici, z każdej strony */
export const OSLONKA = 3.1;
const punkty = P => sciezka(P);

export class Peczki extends Nici {
  rysuj(r) {
    const { nici, odcinki, krok, szer } = this.o, g = this.g = el('g', { class: 'oslona' }, r), W = this.warstwy = ['cien', 'ob', 'md', 'hl'].map(k => el('g', { class: 'o-' + k }, g));
    // kawałki osłonki: odcinki i przejścia między kolejnymi odcinkami którejkolwiek nici
    const K = new Map(), kawalek = (klucz, P, w, n, czesc) => { let q = K.get(klucz); if (!q) K.set(klucz, q = { P, w, nici: [], ...czesc }); q.nici.push(n); return q; };
    for (const n of nici) n.droga.forEach((id, i) => {
      const q = odcinki[id], nast = n.droga[i + 1]; if (id.startsWith('pocz') && !q.nerw) return;     // włókna z jąder wchodzą w pień nagie, jak korzonki
      kawalek(id, q.P, q.szer, n, { odc: id });
      if (nast) { const b = odcinki[nast], a = q.P[q.P.length - 1], c = b.P[0]; if (Math.hypot(a[0] - c[0], a[1] - c[1]) > 1.5) kawalek(id + '>' + nast, [a, ...hermit(a, styczna(q.P, q.P.length - 1), c, styczna(b.P, 0), krok, b.sila || .42), c], Math.min(q.szer, b.szer), n, { od: id, doo: nast }); }
    });
    this.kawalki = [...K.values()];
    for (const q of this.kawalki) q.els = this.kreski(q.P, q.w);
    super.rysuj(r);
    // nici pozycji „+ n dalsze” nie są żadną strukturą: dotknięcie ma je rozwinąć
    for (const n of nici) if (n.cel.startsWith('rozwin:')) { n.e.removeAttribute('data-cel'); n.e.dataset.rozwin = n.cel; }
    // cienie nici leżą jedne na drugich (dzielone miejsca) – przezroczystość dostaje cała warstwa, nie każda nić
    for (const gr of Object.values(this.grupy)) gr.querySelector('.sch-nici-cien')?.classList.add('sch-cien-razem');
    return this;
  }
  kreski(P, w) {
    const d = punkty(P), W = this.warstwy, s = w + 2 * OSLONKA;
    return [el('path', { d, class: 'o o-cien', 'stroke-width': s + 1 }, W[0]), el('path', { d, class: 'o o-ob', 'stroke-width': s + 1.5 }, W[1]), el('path', { d, class: 'o o-md', 'stroke-width': s - .4 }, W[2]), el('path', { d, class: 'o o-hl', 'stroke-width': Math.max(1.6, s * .26) }, W[3])];
  }
  /** T – żywe nici (null: wszystkie): osłonka cichnie tam, gdzie nie przechodzi żadna z nich */
  stan(T) { for (const q of this.kawalki || []) { const t = !T || q.nici.some(n => T.has(n)); for (const e of q.els) e.classList.toggle('sch-cicha', !t); } }
  przetnij(m) {
    for (const e of this.martwe || []) e.remove(); this.martwe = []; for (const q of this.kawalki || []) { for (const e of q.els) { e.classList.remove('sch-martwa'); e.setAttribute('d', punkty(q.P)); } }
    const W = super.przetnij(m); if (!W) return W; const T = new Set(W.nici);
    // za cięciem osłonka blednie razem z nićmi
    const za = (n, q) => { const k = i => n.droga.indexOf(i); const ciete = m.odc ? k(m.odc) : k(m.od) + .5, tu = q.odc ? k(q.odc) : k(q.od) + .5; return tu > ciete; };
    for (const q of this.kawalki) {
      if (q.nici.every(n => T.has(n) && za(n, q))) q.els.forEach(e => e.classList.add('sch-martwa'));
      else if (m.odc && q.odc === m.odc && q.nici.every(n => T.has(n))) { const i = Math.max(1, Math.round((q.P.length - 1) * m.t)), dalej = this.kreski(q.P.slice(i), q.w); dalej.forEach(e => e.classList.add('sch-martwa')); this.martwe.push(...dalej); q.els.forEach(e => e.setAttribute('d', punkty(q.P.slice(0, i + 1)))); }
    }
    return W;
  }
}

/** nici dostają miejsca w pęczkach: pierwszy kawałek pnia i korzenie – podziałem, każdy następny – z miejsc poprzedniego, więc nici biegną prosto, a pęczek chudnie
 *  dopiero tam, gdzie ktoś zabrał ostatnią nić z miejsca. O – odcinki, N – nici w kolejności w poprzek, ileDla(id) – najwięcej miejsc, skok – odstęp miejsc */
export function ulozTory(O, N, ileDla, skok) {
  const zrobione = new Set();
  for (const n of N) n.droga.forEach((id, i) => {
    if (zrobione.has(id)) return; zrobione.add(id); const q = O[id], L = N.filter(m => m.droga.includes(id)), nad = i && !n.droga[i - 1].startsWith('pocz') ? O[n.droga[i - 1]] : null;
    if (!nad) { const t = tory(L, ileDla(id)); q.tory = t.tory; q.ileTorow = t.n; return; }
    const M = [...new Set(L.map(m => nad.tory[m.id]))].sort((a, b) => a - b), naj = ileDla(id);
    if (M.length > naj) { const t = tory(L, naj); q.tory = t.tory; q.ileTorow = t.n; return; }
    q.tory = Object.fromEntries(L.map(m => [m.id, M.indexOf(nad.tory[m.id])])); q.ileTorow = M.length;
    // dalszy kawałek tego samego pnia: oś przesuwa się tak, żeby większość miejsc została tam, gdzie była
    const tenSam = (a, b) => a.replace(/:\d+$/, '') === b.replace(/:\d+$/, '') && a !== b;
    if (tenSam(n.droga[i - 1], id) && Math.abs(q.os[0][1] - nad.os[nad.os.length - 1][1]) < 40) {
      const R = M.map((m, k) => (m - (nad.ileTorow - 1) / 2) - (k - (M.length - 1) / 2)).sort((a, b) => a - b), dy = nad.os[0][1] + R[R.length >> 1] * skok - q.os[0][1];
      q.os = q.os.map(([x, y]) => [x, y + dy]);
    }
  });
}
/** podział nici jednego odcinka na miejsca w pęczku: każdy rodzaj włókien ma swoje miejsca obok siebie, w sumie najwyżej „ile”; lista – nici w kolejności w poprzek. Zwraca { tory: { id: miejsce }, n } */
export function tory(lista, ile) {
  const G = new Map(); lista.forEach((n, i) => { let q = G.get(n.ton); if (!q) G.set(n.ton, q = { L: [], s: 0 }); q.L.push(n); q.s += i; });
  const R = [...G.values()].sort((a, b) => a.s / a.L.length - b.s / b.L.length), ma = przydzial(R.map(q => q.L.length), ile), T = {}; let od = 0;
  R.forEach((q, k) => { q.L.forEach((n, i) => { T[n.id] = od + Math.floor(i * ma[k] / q.L.length); }); od += ma[k]; });
  return { tory: T, n: od };
}
/** ile miejsc dostaje każdy rodzaj: wszystkie, gdy się mieszczą; inaczej proporcjonalnie, ale co najmniej jedno */
export function przydzial(L, ile) {
  const s = L.reduce((a, b) => a + b, 0); if (s <= ile) return L.slice();
  const W = L.map(x => Math.max(1, Math.floor(x * ile / s))), suma = () => W.reduce((a, b) => a + b, 0);
  while (suma() < ile) { let naj = -1; L.forEach((x, i) => { if (W[i] < x && (naj < 0 || x / W[i] > L[naj] / W[naj])) naj = i; }); if (naj < 0) break; W[naj]++; }
  while (suma() > ile && W.some(x => x > 1)) W[W.indexOf(Math.max(...W))]--;
  return W;
}
