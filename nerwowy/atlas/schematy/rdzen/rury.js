// RURY – naczynia z objętością: ciemny brzeg, barwa, jaśniejszy środek, wąski połysk, miękki cień; grubość maleje z każdym podziałem, gałąź wyrasta z pnia.
// Używa ich rodzina „Drzewko naczyń” (rodziny/drzewko.js). Geometrię liczy zDrzewa() z układu drzewka, rysuje klasa Rury – warstwami wielokątów, bez filtrów,
// żeby schemat płynnie przesuwał się i powiększał na tablecie. Rury udają wobec reszty kodu to samo co Nici (odcinki, nici, punkt, miejsce), więc dotyk,
// wyciszanie, karta i kontrola działają bez zmian; „nicią” jest tu jeden odcinek naczynia (od rozwidlenia do rozwidlenia).
import { el, doLamanej, odl, mix, styczna } from './nici.js';

const SW = [-.62, -.78];                                                   // skąd pada światło: z lewej, z góry
const f1 = v => Math.round(v * 10) / 10, gladko = t => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t)), og = (x, a, b) => Math.max(a, Math.min(b, x));
/** grubość i budowa według rodzaju: zatoka szersza i spłaszczona, z opłaszczem opony; chłonka cieńsza, paciorkowata */
export const RODZAJ = { tet: { k: 1, md: [.72, .16], hl: [.42, .34], gl: [.17, .48] }, zyl: { k: 1.03, md: [.74, .14], hl: [.42, .32], gl: [.15, .46] }, zat: { k: 1.2, md: [.78, .1], hl: [.55, .22], gl: [.24, .42], opona: 3 }, chl: { k: .86, md: [.66, .2], hl: [.34, .38], gl: [.12, .48], paciorki: .24 } };
export const rodzajRury = t => (RODZAJ[t] ? t : 'tet');

/** wielokąt wzdłuż osi P o promieniach R: szerokość = promień·k, przesunięcie ku światłu = promień·od; c0, c1 – zaokrąglone końce; wj(i) – mnożnik szerokości (wejście połysku przy rozwidleniu).
 *  Jeden odcinek rysuje się kilkoma warstwami, więc styczne (T) i rzadszy wybór punktów (I) można policzyć raz i podać */
export function wstega(P, R, { k = 1, od = 0, c0 = true, c1 = true, wj, T = styczne(P), I = P.map((_, i) => i) } = {}) {
  const n = I.length; if (n < 2) return ''; let d = 'M', wstecz = ''; const kap = (i, kier, c, h) => { const t = T[i]; if (h < .35) return ''; let s = ''; for (const [cu, su] of LUK) s += 'L' + f1(c[0] + (t[0] * cu * kier - t[1] * su * kier) * h) + ' ' + f1(c[1] + (t[1] * cu * kier + t[0] * su * kier) * h); return s; };
  let c, h, koniec = '';
  for (let j = 0; j < n; j++) {
    const i = I[j], t = T[i], m = wj ? wj(i) : 1, p = R[i] * od * (-t[1] * SW[0] + t[0] * SW[1]) * m; h = R[i] * k * m; c = [P[i][0] - t[1] * p, P[i][1] + t[0] * p];
    d += (j ? 'L' : '') + f1(c[0] - t[1] * h) + ' ' + f1(c[1] + t[0] * h); wstecz = 'L' + f1(c[0] + t[1] * h) + ' ' + f1(c[1] - t[0] * h) + wstecz; if (!j && c0) koniec = kap(i, -1, c, h);
  }
  return d + (c1 ? kap(I[n - 1], 1, c, h) : '') + wstecz + koniec + 'Z';
}
const LUK = [60, 30, 0, -30, -60].map(a => [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)]), styczne = P => P.map((_, i) => styczna(P, i));
/** punkty, których nie da się pominąć bez zmiany kształtu (odchyłka osi albo grubości powyżej tol); ostry – zakres S, w którym zostają wszystkie */
export function rzadziej(P, R, S, ostry, tol = .12) {
  const n = P.length, I = [0]; let a = 0;
  for (let b = 2; b < n; b++) {
    let zle = S[b] - S[a] > 30 || ostry(S[b - 1]); const dx = P[b][0] - P[a][0], dy = P[b][1] - P[a][1], L = Math.hypot(dx, dy) || 1;
    for (let i = a + 1; !zle && i < b; i++) zle = Math.abs((P[i][0] - P[a][0]) * dy - (P[i][1] - P[a][1]) * dx) / L > tol || Math.abs(R[i] - R[a] - (R[b] - R[a]) * (S[i] - S[a]) / (S[b] - S[a] || 1)) > tol;
    if (zle) { a = b - 1; I.push(a); }
  }
  I.push(n - 1); return I;
}

/** krzywa Béziera → punkty co ok. 3,5 jednostki */
export function bezier(a, b, c, d, krok = 3.5) {
  const n = Math.max(4, Math.ceil((odl(a, b) + odl(b, c) + odl(c, d)) / krok)), W = [];
  for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; W.push([0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k])); }
  return W;
}
export const odcinekProsty = (a, b, krok = 5) => { const n = Math.max(1, Math.ceil(odl(a, b) / krok)); return Array.from({ length: n + 1 }, (_, i) => mix(a, b, i / n)); };
/** oś i promienie kolejnych kawałków jednego odcinka; punkty się nie powtarzają */
export const sklej = () => { const P = [], R = []; return { P, R, dodaj(L, r) { const m = L.length; L.forEach((p, i) => { if (P.length && odl(P[P.length - 1], p) < .6) return; P.push(p); R.push(typeof r === 'function' ? r(i / (m - 1 || 1), i, p) : r); }); return this; } }; };

export class Rury {
  /** o: { odcinki: { id: { cel, typ, P, R, przodkowie: [id], od: true – zaczyna się rozwidleniem (połysk wchodzi łagodnie), galazki: [[P, R]], swiatlo: [[x, y, kąt, r]], nurt: [x, y, kąt, h] } } } */
  constructor(o) { this.o = { szer: 6, ...o }; this.grupy = {}; this.policz(); }
  policz() {
    const O = this.o.odcinki, N = [];
    for (const id in O) {
      const q = O[id]; q.id = id; const S = q.P.map((p, i) => 0); for (let i = 1; i < q.P.length; i++) S[i] = S[i - 1] + odl(q.P[i], q.P[i - 1]); q.S = S; q.szer = 2 * q.R.reduce((a, b) => a + b, 0) / q.R.length; q.N = [];
      const n = { id, cel: q.cel, ton: q.typ, war: 1, droga: [...q.przodkowie, id], P: q.P, S, dl: S.at(-1) || 1, znacz: { [id]: [0, q.P.length - 1] }, szer: q.szer, E: [], ec: [] }; N.push(n); q.N.push(n); q.n = 1;
    }
    this.o.nici = N; return this;
  }
  /** punkty osi i obu brzegów – do rozmijania napisów */
  get punkty() { const W = []; for (const q of Object.values(this.o.odcinki)) for (let i = 0; i < q.P.length; i += 2) { const p = q.P[i], r = q.R[i]; W.push(p); if (r > 3.5 && !(i % 4)) { const t = styczna(q.P, i); W.push([p[0] - t[1] * r, p[1] + t[0] * r], [p[0] + t[1] * r, p[1] - t[0] * r]); } } return W; }

  rysuj(r) {
    const g = this.g = el('g', { class: 'rury' }, r), cien = el('g', { class: 'r-cienie' }, g), kl2 = ['op', 'blask', 'ob', 'bd', 'rf', 'md', 'hl', 'gl', 'nurt', 'lum'];
    this.warstwy = [el('g', { class: 'r-tlo' }, g), el('g', { class: 'r-gora' }, g)].map(w => Object.fromEntries(kl2.map(k => [k, el('g', {}, w)])));
    let dc = '';
    // gałąź innego rodzaju niż pień (żyła do zatoki) idzie pod spód: pień przykrywa jej nasadę, inaczej w środku pnia zostaje plama obcej barwy
    for (const q of Object.values(this.o.odcinki).sort((a, b) => (b.inny ? 1 : 0) - (a.inny ? 1 : 0))) {
      const W = RODZAJ[rodzajRury(q.typ)], { P, R, S } = q, E = q.E = {}, gora = this.warstwy[1], c0 = q.c0 !== false, c1 = q.c1 !== false, a = { 'data-cel': q.cel };
      const T = styczne(P), dl = S.at(-1), I = rzadziej(P, R, S, s => s < (q.od ? q.od * 2 + 20 : 14) || s > dl - 18), o = x => ({ c0, c1, T, I, ...x });
      const dod = (w, d, kl) => d && (E[w] = el('path', { d, class: `r r-${w} rr-${rodzajRury(q.typ)}${kl ? ' ' + kl : ''}`, ...a }, gora[w]));
      // połysk i jasny środek gałęzi wchodzą dopiero za brzegiem pnia, z którego wyrasta
      const wej = q.od ? (start => i => (q.inny ? gladko((q.S[i] - start * .8) / 7) : gladko((q.S[i] - start * .45) / (start + 16))))(q.od) : null;
      const gal = (q.galazki || []).map(([p, rr]) => ({ p, rr })), ogon = (k, od) => gal.map(x => wstega(x.p, x.rr, { k, od })).join(''), powiek = d => R.map(x => x + d);
      const maks = Math.max(...R);
      if (W.opona) dod('op', wstega(P, powiek(W.opona), o()));
      // poświata wybranego powstaje dopiero po dotknięciu (stan)
      q.poswiata = () => dod('blask', wstega(P, powiek(4.6), o()));
      const obrys = wstega(P, powiek(1.15), o()) + gal.map(x => wstega(x.p, x.rr.map(v => v + .8))).join(''); dc += obrys;     // cień to ten sam obrys, przesunięty
      dod('ob', obrys);
      dod('bd', wstega(P, R, o()) + ogon(1, 0));
      if (maks >= 3.4) dod('rf', wstega(P, R, o({ k: .13, od: -.66, c0: c0 && !wej, wj: wej })));
      dod('md', wstega(P, R, o({ k: W.md[0], od: W.md[1], c0: c0 && !q.inny, wj: wej && (i => (q.inny ? wej(i) : .5 + .5 * wej(i))) })) + ogon(.62, .2));
      dod('hl', wstega(P, R, o({ k: W.hl[0], od: W.hl[1], c0: false, wj: wej })));
      if (maks >= 2.5) dod('gl', wstega(P, R.map(x => Math.max(.7 / W.gl[0], x)), o({ k: W.gl[0], od: W.gl[1], c0: false, c1: false, wj: wej || (i => (q.glad0 ? gladko(S[i] / 12) : 1) * (q.glad1 || !c1 ? gladko((dl - S[i]) / 16) : 1)) })));
      if (q.nurt) { const [x, y, kat, h] = q.nurt; dod('nurt', `M${f1(-h * .8)} ${f1(-h)}L${f1(h * .55)} 0L${f1(-h * .8)} ${f1(h)}`); E.nurt.setAttribute('transform', `translate(${f1(x)} ${f1(y)}) rotate(${f1(kat)})`); }
      if (q.swiatlo?.length) { const L = el('g', { class: `r rr-${rodzajRury(q.typ)} r-przekroj`, ...a }, gora.lum); for (const [x, y, kat, rr] of q.swiatlo) { const t = `translate(${f1(x)} ${f1(y)}) rotate(${f1(kat)})`; el('ellipse', { rx: f1(rr * .42 + .6), ry: f1(rr + .9), transform: t, class: 'r-sciana' }, L); el('ellipse', { rx: f1(rr * .24 + .2), ry: f1(rr * .64), transform: t, class: 'r-swiatlo' }, L); } E.lum = L; }
    }
    el('path', { d: dc, class: 'r-cien-m', transform: 'translate(2.3 5)' }, cien); el('path', { d: dc, class: 'r-cien', transform: 'translate(1.7 3.4)' }, cien);
    return this;
  }
  /** T – żywe „nici” (null: wszystko); swoje – identyfikatory wybranej struktury (dostaje poświatę). Żywe są też naczynia, przez które krew dochodzi do wybranego */
  stan(T, swoje) {
    if (!this.g) return; const zyje = T && new Set([...T].flatMap(n => n.droga || []));
    for (const q of Object.values(this.o.odcinki)) {
      const t = !zyje || zyje.has(q.id), w = this.warstwy[t ? 1 : 0], sw = !!(T && t && swoje?.has(q.cel));
      if (sw && !q.E.blask) q.poswiata();
      for (const k in q.E) { const e = q.E[k]; if (e.parentNode !== w[k]) w[k].append(e); e.classList.toggle('sch-cicha', !t); e.classList.toggle('sch-swieci', sw); }
    }
  }
  punkt(id, t, bok = 0, odst = 0) { const q = this.o.odcinki[id], i = og(Math.round(t * (q.P.length - 1)), 0, q.P.length - 1), p = q.P[i], s = styczna(q.P, i), d = bok * (q.R[i] + odst); return { x: p[0] - s[1] * d, y: p[1] + s[0] * d, k: Math.atan2(s[1], s[0]) * 180 / Math.PI }; }
  przetnij() { return null; }                                               // naczyń się na schemacie nie przecina
  najblizsza(x, y) { let W = { d: 1e9 }; for (const n of this.o.nici) { const q = doLamanej(n.P, x, y), d = q.d - n.szer / 2; if (d < W.d) W = { d, n, i: q.i + Math.round(q.u) }; } return W; }
  miejsce(n, i) { return { odc: n.id, t: i / (n.P.length - 1 || 1) }; }
}
