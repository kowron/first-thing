// NICI – wspólny język rysunku wszystkich schematów (WIZJA.md, p. 8).
// Nerw to pęczek nici. Każda nić ma początek, drogę i koniec. Autor podaje odcinki (oś + kolejność w poprzek) i nici (którędy idą),
// a biblioteka układa je obok siebie, przeplata w węzłach i rysuje jedwab z cieniem.
//
//   odcinki: { C5: { os: [[140,190],[300,196]], kol: ['prom','po'], cel: 'identyfikator', os3d: 'nerw na ciele' } }
//   nici:    [ { id, cel, skr, droga: ['C5','pg'], ton: 'z1', war: 1 } ]
//
// Matematyka przeniesiona z wzorca (wizja/src/schemat/nici.js) bez zmian: rysunek ma wychodzić co do piksela taki sam.
const NS = 'http://www.w3.org/2000/svg';
/** element SVG; klasy podaje się bez przedrostka, dostają go tutaj */
export const el = (n, a = {}, r) => { const e = document.createElementNS(NS, n); for (const k in a) if (a[k] != null && a[k] !== false) e.setAttribute(k, k === 'class' ? kl(a[k]) : a[k]); if (r) r.appendChild(e); return e; };
/** 'nap cel' → 'sch-nap sch-cel' */
export const kl = s => String(s).trim().split(/\s+/).filter(Boolean).map(x => (x.startsWith('sch-') ? x : 'sch-' + x)).join(' ');

export const odl = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const f1 = x => Math.round(x * 10) / 10;

/** gładka krzywa przez punkty (Catmull–Rom, dośrodkowa) → gęsta łamana [[x,y]…] */
export function krzywa(P, krok = 4) {
  if (P.length === 2) { const n = Math.max(2, Math.round(odl(P[0], P[1]) / krok)); return Array.from({ length: n + 1 }, (_, i) => mix(P[0], P[1], i / n)); }
  const k = P.length - 1, Q = [P[0].map((v, i) => 2 * v - P[1][i]), ...P, P[k].map((v, i) => 2 * v - P[k - 1][i])], W = [];
  for (let i = 1; i < Q.length - 2; i++) {
    const [p0, p1, p2, p3] = [Q[i - 1], Q[i], Q[i + 1], Q[i + 2]];
    const t0 = 0, t1 = t0 + Math.sqrt(odl(p0, p1)) || 1e-3, t2 = t1 + Math.sqrt(odl(p1, p2)), t3 = t2 + Math.sqrt(odl(p2, p3)), n = Math.max(2, Math.round(odl(p1, p2) / krok));
    for (let j = 0; j < n; j++) {
      const t = t1 + (t2 - t1) * j / n, L = (a, b, u, v) => a.map((x, m) => (v - t) / (v - u) * x + (t - u) / (v - u) * b[m]);
      const a1 = L(p0, p1, t0, t1), a2 = L(p1, p2, t1, t2), a3 = L(p2, p3, t2, t3); W.push(L(L(a1, a2, t0, t2), L(a2, a3, t1, t3), t1, t2));
    }
  }
  W.push(P[k]); return W;
}
/** łamana → gładka ścieżka SVG (krzywe kwadratowe przez środki) */
export function sciezka(P) {
  if (P.length < 3) return 'M' + P.map(p => f1(p[0]) + ' ' + f1(p[1])).join('L');
  let s = `M${f1(P[0][0])} ${f1(P[0][1])}`;
  for (let i = 1; i < P.length - 1; i++) { const m = i === P.length - 2 ? P[i + 1] : mix(P[i], P[i + 1], .5); s += `Q${f1(P[i][0])} ${f1(P[i][1])} ${f1(m[0])} ${f1(m[1])}`; }
  return s;
}
export const styczna = (P, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], d = odl(a, b) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
/** płynne przejście między końcem jednego odcinka a początkiem następnego */
export const hermit = (a, ta, b, tb, krok, sila = .42) => {
  const d = odl(a, b), h = d * sila, c1 = [a[0] + ta[0] * h, a[1] + ta[1] * h], c2 = [b[0] - tb[0] * h, b[1] - tb[1] * h], n = Math.max(3, Math.round(d / krok)), W = [];
  for (let i = 1; i < n; i++) { const t = i / n, u = 1 - t; W.push([0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * c1[k] + 3 * u * t * t * c2[k] + t * t * t * b[k])); }
  return W;
};
/** wewnętrzna strona ciasnego łuku: punkty, które by zawróciły, wypadają, a reszta lekko się wygładza */
const bezCofania = (L, P, krok) => {
  const W = [L[0]];
  for (let j = 1; j < L.length - 1; j++) { const a = W[W.length - 1], t = styczna(P, j); if ((L[j][0] - a[0]) * t[0] + (L[j][1] - a[1]) * t[1] > krok * .3) W.push(L[j]); }
  W.push(L[L.length - 1]);
  if (W.length < L.length) for (let r = 0; r < 4; r++) for (let j = 1; j < W.length - 1; j++) W[j] = [0, 1].map(k => (W[j - 1][k] + 2 * W[j][k] + W[j + 1][k]) / 4);
  return W;
};
/** odległość punktu od łamanej: { d, i, u } – najbliższy bok i miejsce na nim (0–1) */
export function doLamanej(P, x, y) {
  let d = 1e9, i = 0, u = 0;
  for (let k = 0; k < P.length - 1; k++) {
    const [ax, ay] = P[k], bx = P[k + 1][0] - ax, by = P[k + 1][1] - ay, dl = bx * bx + by * by || 1, t = Math.min(1, Math.max(0, ((x - ax) * bx + (y - ay) * by) / dl)), q = Math.hypot(ax + bx * t - x, ay + by * t - y);
    if (q < d) { d = q; i = k; u = t; }
  }
  return { d, i, u };
}

/** trzy kreski jednej nici: ciemny brzeg, barwa, jasny refleks */
const jedwab = (g, d, szer) => { el('path', { class: 'nb', d, 'stroke-width': szer + .5 }, g); el('path', { class: 'ns', d, 'stroke-width': szer - 1.1 }, g); el('path', { class: 'nj', d, 'stroke-width': szer * .26 }, g); };

const przesun = (P, f) => P.map((p, i) => { const t = styczna(P, i), d = f(i / (P.length - 1)); return [f1(p[0] - t[1] * d), f1(p[1] + t[0] * d)]; });
const lam = P => 'M' + P.map(p => p[0] + ' ' + p[1]).join('L');

/** wstęga: szerokość rośnie od komórki i maleje przed zakończeniem; na niej podłużne włókna */
export function wstega(g, P, w, { a = .5, b = .72, blada } = {}) {
  let s = 0; const S = P.map((p, i) => (s += i ? odl(p, P[i - 1]) : 0)), sz = t => { const x = t * s, p = Math.min(1, x / Math.min(46, s * .4)), k = Math.min(1, (s - x) / Math.min(26, s * .3)), g1 = q => q * q * (3 - 2 * q); return w / 2 * (a + (1 - a) * g1(p)) * (b + (1 - b) * g1(k)); }, T = S.map(x => x / s), brzeg = o => { const A = P.map((p, i) => { const t = styczna(P, i), d = sz(T[i]) + o; return [[f1(p[0] - t[1] * d), f1(p[1] + t[0] * d)], [f1(p[0] + t[1] * d), f1(p[1] - t[0] * d)]]; }); return lam([...A.map(q => q[0]), ...A.map(q => q[1]).reverse()]) + 'Z'; };
  el('path', { class: 'wst-b', d: brzeg(.9) }, g); el('path', { class: 'wst-c', d: brzeg(0) }, g); if (blada) return;
  const n = Math.max(1, Math.round(w / 2.7)); for (let i = 0; i < n; i++) { const u = (i + .5) / n * 2 - 1; el('path', { class: i % 2 ? 'wst-w' : 'wst-j', d: sciezka(przesun(P.filter((_, j) => j % 2 === 0 || j === P.length - 1), t => u * sz(t) * .86 + .35 * Math.sin(t * 9 + i * 2))) }, g); }
}

export class Nici {
  constructor(o) { this.o = { szer: 5.2, przerwa: .5, krok: 5, ...o }; this.grupy = {}; this.policz(); }
  get skok() { return this.o.szer + this.o.przerwa; }
  policz() {
    const { odcinki, nici, krok } = this.o, D = this.skok;
    for (const n of nici) for (const id of n.droga) if (!odcinki[id]) throw new Error(`Nić „${n.id}”: nie ma odcinka „${id}”.`);
    for (const id in odcinki) {
      const q = odcinki[id]; q.id = id; q.P = krzywa(q.os, krok); q.N = nici.filter(n => n.droga.includes(id));
      const R = q.kol || [], miejsce = n => { for (const k of [n.id, n.cel, n.skr]) { const i = R.indexOf(k); if (i >= 0) return i; } return 999; };
      q.N.sort((a, b) => miejsce(a) - miejsce(b) || (q.odwr ? -1 : 1) * ((a.nr ?? 0) - (b.nr ?? 0)));
      q.n = q.tory ? q.ileTorow : q.N.length; q.szer = q.n * D; q.poz = new Map(q.N.map((n, i) => [n.id, ((q.tory ? q.tory[n.id] : i) - (q.n - 1) / 2) * D * (q.ciasno || 1)]));      // tory – kilka nici może dzielić jedno miejsce w pęczku
    }
    for (const n of nici) {
      const W = []; n.znacz = {};
      n.droga.forEach(id => {
        const q = odcinki[id], d = q.poz.get(n.id), L = bezCofania(q.P.map((p, j) => { const t = styczna(q.P, j); return [p[0] - t[1] * d, p[1] + t[0] * d]; }), q.P, krok);
        if (W.length) { const a = W[W.length - 1], ta = styczna(W, W.length - 1); W.push(...hermit(a, ta, L[0], styczna(L, 0), krok, q.sila || .42)); }
        n.znacz[id] = [W.length, W.length + L.length - 1]; W.push(...L);
      });
      n.P = W; let s = 0; n.S = W.map((p, i) => (s += i ? odl(p, W[i - 1]) : 0)); n.dl = s; n.d = sciezka(W);
    }
  }
  /** Rysuje nici warstwami: niższa warstwa (war) leży pod wyższą i dostaje od niej cień */
  rysuj(r) {
    const { nici, szer } = this.o, wg = {}; this.r = r; for (const n of nici) (wg[n.war || 0] ||= []).push(n);
    for (const w of Object.keys(wg).map(Number).sort((a, b) => a - b)) {
      const g = this.grupy[w] = el('g', { class: 'nici', 'data-w': w }, r), c = el('g', { class: 'nici-cien' }, g);
      for (const n of wg[w]) n.ec = [el('path', { d: n.d, 'stroke-width': szer + 7 }, c), el('path', { d: n.d, 'stroke-width': szer + 2.5 }, c)];
      if (this.o.styl === 'naczynie') { const spod = el('g', { class: 'naczynie' }, g), wierzch = el('g', { class: 'naczynie' }, g); for (const n of wg[w]) { const a = { class: `nic ton-${n.ton}`, 'data-cel': n.cel }, e1 = el('g', a, spod); n.e = el('g', a, wierzch); el('path', { class: 'nb', d: n.d, 'stroke-width': szer + 3 }, e1); el('path', { class: 'ns', d: n.d, 'stroke-width': szer + 1 }, n.e); n.E = [e1, n.e]; } continue; }      // naczynie: nici zlewają się w jedną rurkę
      if (this.o.styl === 'wstega') { for (const n of wg[w]) { n.e = el('g', { class: `nic wst ton-${n.ton}` + (n.blada ? ' niepewna' : ''), 'data-cel': n.cel, 'data-id': n.id }, g); wstega(n.e, n.P, szer, { a: n.konce?.[0], b: n.konce?.[1] }); n.E = [n.e]; } continue; }      // droga na planszy: wstęga (rodziny/plansza.js)
      for (const n of wg[w]) { n.e = el('g', { class: `nic ton-${n.ton}` + (n.kl ? ' ' + n.kl : ''), 'data-cel': n.cel, 'data-id': n.id }, g); jedwab(n.e, n.d, szer); n.E = [n.e]; }
    }
    return this;
  }
  /** oś całego pęczka przez kolejne odcinki (jak nić z przesunięciem 0) – do kanału i osłonki */
  osDrogi(ids) { const { odcinki, krok } = this.o, W = []; for (const id of ids) { const L = odcinki[id].P; if (W.length) W.push(...hermit(W[W.length - 1], styczna(W, W.length - 1), L[0], styczna(L, 0), krok, odcinki[id].sila || .42)); W.push(...L); } return W; }

  /** Miejsce na nici: { odc, t } na odcinku albo { od, doo, t } na przejściu między dwoma odcinkami */
  miejsce(n, i) {
    for (let k = 0; k < n.droga.length; k++) {
      const id = n.droga[k], [a, b] = n.znacz[id]; if (i >= a && i <= b) return { odc: id, t: (i - a) / (b - a || 1) };
      const nast = n.droga[k + 1]; if (nast && i > b && i < n.znacz[nast][0]) return { od: id, doo: nast, t: (i - b) / (n.znacz[nast][0] - b) };
    }
    return { odc: n.droga[0], t: 0 };
  }
  /** które nici przechodzą przez miejsce i w którym punkcie każda */
  wMiejscu(m) {
    if (m.odc) return this.o.nici.filter(n => n.droga.includes(m.odc)).map(n => { const [a, b] = n.znacz[m.odc]; return { n, i: Math.round(a + (b - a) * m.t) }; });
    return this.o.nici.filter(n => n.droga.some((id, k) => id === m.od && n.droga[k + 1] === m.doo)).map(n => { const a = n.znacz[m.od][1], b = n.znacz[m.doo][0]; return { n, i: Math.round(a + (b - a) * m.t) }; });
  }
  /** Przecięcie: to, co dalej, szarzeje. Zwraca { cale:[…], czesc:[…], nici:[…] } – cele całkiem odcięte i odcięte częściowo. null = zagój. */
  przetnij(m) {
    for (const n of this.o.nici) if (n.em) { n.em.remove(); n.em = null; for (const p of n.e.children) p.setAttribute('d', n.d); }
    this.ciecie?.remove(); this.ciecie = null; if (!m) return null;
    const T = this.wMiejscu(m), szer = this.o.szer; if (!T.length) return null;
    for (const { n, i } of T) {
      const P1 = n.P.slice(0, i), P2 = n.P.slice(i + 1);
      if (P1.length > 1) { const d = sciezka(P1); for (const p of n.e.children) p.setAttribute('d', d); }
      if (P2.length > 1) { const g = n.em = el('g', { class: 'nic martwa' + (n.kl ? ' ' + n.kl : '') }); jedwab(g, sciezka(P2), szer); n.e.before(g); }
    }
    let x = 0, y = 0, tx = 0, ty = 0; for (const { n, i } of T) { const p = n.P[Math.min(i, n.P.length - 1)], s = styczna(n.P, Math.min(i, n.P.length - 1)); x += p[0]; y += p[1]; tx += s[0]; ty += s[1]; }
    x /= T.length; y /= T.length; const kat = Math.atan2(ty, tx), nx = -Math.sin(kat), ny = Math.cos(kat);
    const w = Math.max(...T.map(({ n, i }) => { const p = n.P[Math.min(i, n.P.length - 1)]; return Math.abs((p[0] - x) * nx + (p[1] - y) * ny); })) + this.skok / 2 + 7;
    const g = this.ciecie = el('g', { class: 'ciecie', transform: `translate(${f1(x)} ${f1(y)}) rotate(${f1(kat * 180 / Math.PI)})` }, this.r); el('rect', { x: -4.5, y: -w, width: 9, height: 2 * w, fill: '#FBF9FE' }, g);
    for (const z of [-4.5, 4.5]) el('path', { d: `M${z} ${-w}V${w}`, stroke: '#6A4BA3', 'stroke-width': 1.7, 'stroke-dasharray': '3.2 3.2', fill: 'none' }, g);
    const T2 = new Set(T.map(q => q.n)), cele = [...new Set(T.map(q => q.n.cel))], cale = cele.filter(c => this.o.nici.every(n => n.cel !== c || T2.has(n)));
    return { cale, czesc: cele.filter(c => !cale.includes(c)), nici: [...T2], miejsce: m, x, y };
  }
  /** najbliższa nić: { d (od brzegu nici, w jednostkach rysunku), n, i } */
  najblizsza(x, y) { let W = { d: 1e9 }; for (const n of this.o.nici) { const q = doLamanej(n.P, x, y), d = q.d - this.o.szer / 2; if (d < W.d) W = { d, n, i: q.i + Math.round(q.u) }; } return W; }

  /** punkt na osi odcinka (0–1) z przesunięciem w bok od brzegu pęczka: bok −1 / +1, odst w px */
  punkt(id, t, bok = 0, odst = 0) { const q = this.o.odcinki[id], i = Math.min(q.P.length - 1, Math.max(0, Math.round(t * (q.P.length - 1)))), p = q.P[i], s = styczna(q.P, i), d = bok * (q.szer / 2 + odst); return { x: p[0] - s[1] * d, y: p[1] + s[0] * d, k: Math.atan2(s[1], s[0]) * 180 / Math.PI }; }
  /** ścieżka równoległa do odcinka – do napisu biegnącego wzdłuż nerwu jak nazwa rzeki na mapie */
  wzdluz(id, bok = -1, odst = 6) { const q = this.o.odcinki[id], d = bok * (q.szer / 2 + odst); return sciezka(q.P.map((p, i) => { const t = styczna(q.P, i); return [p[0] - t[1] * d, p[1] + t[0] * d]; })); }
}
