// NICI – wspólny język rysunku wszystkich schematów atlasu nerwowego.
// Nerw to pęczek nici. Każda nić ma początek, drogę i koniec; nigdy nie jest urwana. Autor podaje odcinki (oś + kolejność)
// i nici (którędy idą), a biblioteka układa je obok siebie, przeplata w węzłach i rysuje jedwab, cień, pierścienie i zwoje.
//
//   const S = new Nici(svg, { szer: 5.2, przerwa: .5, odcinki: { C5: { os: [[140,190],[300,196]], kol: ['a','b'] } }, nici: [ { id, cel, droga: ['C5','pg'], ton: 'z1', war: 1 } ] });
//   S.rysuj();  S.wybierz(nic => nic.cel === 'n-promieniowy');  S.wybierz(null);  S.przetnij('pg', .5);
const NS = 'http://www.w3.org/2000/svg';
export const el = (n, a = {}, r) => { const e = document.createElementNS(NS, n); for (const k in a) if (a[k] != null) e.setAttribute(k, a[k]); if (r) r.appendChild(e); return e; };
const od = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], f1 = x => Math.round(x * 10) / 10;

/** gładka krzywa przez punkty (Catmull–Rom, dośrodkowa) → gęsta łamana [[x,y]…] */
export function krzywa(P, krok = 4) {
  if (P.length === 2) { const n = Math.max(2, Math.round(od(P[0], P[1]) / krok)); return Array.from({ length: n + 1 }, (_, i) => mix(P[0], P[1], i / n)); }
  const Q = [mix(P[1], P[0], 2).map((v, i) => 2 * P[0][i] - P[1][i]), ...P, P[P.length - 1].map((v, i) => 2 * v - P[P.length - 2][i])], W = [];
  for (let i = 1; i < Q.length - 2; i++) {
    const [p0, p1, p2, p3] = [Q[i - 1], Q[i], Q[i + 1], Q[i + 2]], t0 = 0, t1 = t0 + Math.sqrt(od(p0, p1)) || 1e-3, t2 = t1 + Math.sqrt(od(p1, p2)), t3 = t2 + Math.sqrt(od(p2, p3)), n = Math.max(2, Math.round(od(p1, p2) / krok));
    for (let j = 0; j < n; j++) { const t = t1 + (t2 - t1) * j / n, L = (a, b, u, v) => a.map((x, k) => (v - t) / (v - u) * x + (t - u) / (v - u) * b[k]), a1 = L(p0, p1, t0, t1), a2 = L(p1, p2, t1, t2), a3 = L(p2, p3, t2, t3), b1 = L(a1, a2, t0, t2), b2 = L(a2, a3, t1, t3); W.push(L(b1, b2, t1, t2)); }
  }
  W.push(P[P.length - 1]); return W;
}
/** łamana → gładka ścieżka SVG (krzywe kwadratowe przez środki) */
export function sciezka(P) { if (P.length < 3) return 'M' + P.map(p => f1(p[0]) + ' ' + f1(p[1])).join('L'); let s = `M${f1(P[0][0])} ${f1(P[0][1])}`; for (let i = 1; i < P.length - 1; i++) { const m = i === P.length - 2 ? P[i + 1] : mix(P[i], P[i + 1], .5); s += `Q${f1(P[i][0])} ${f1(P[i][1])} ${f1(m[0])} ${f1(m[1])}`; } return s; }
const styczna = (P, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], d = od(a, b) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
const hermit = (a, ta, b, tb, krok, sila = .42) => { const d = od(a, b), h = d * sila, c1 = [a[0] + ta[0] * h, a[1] + ta[1] * h], c2 = [b[0] - tb[0] * h, b[1] - tb[1] * h], n = Math.max(3, Math.round(d / krok)), W = []; for (let i = 1; i < n; i++) { const t = i / n, u = 1 - t; W.push([u * u * u * a[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * b[0], u * u * u * a[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * b[1]]); } return W; };

/** wewnętrzna strona ciasnego łuku: punkty, które by zawróciły, wypadają, a reszta lekko się wygładza */
const bezCofania = (L, P, krok) => { const W = [L[0]]; for (let j = 1; j < L.length - 1; j++) { const a = W[W.length - 1], t = styczna(P, j); if ((L[j][0] - a[0]) * t[0] + (L[j][1] - a[1]) * t[1] > krok * .3) W.push(L[j]); } W.push(L[L.length - 1]); if (W.length < L.length) for (let r = 0; r < 4; r++) for (let j = 1; j < W.length - 1; j++) W[j] = [0, 1].map(k => (W[j - 1][k] + 2 * W[j][k] + W[j + 1][k]) / 4); return W; };

export class Nici {
  constructor(svg, o) { this.svg = svg; this.o = { szer: 5.2, przerwa: .5, krok: 5, ...o }; this.grupy = {}; this.policz(); }
  get skok() { return this.o.szer + this.o.przerwa; }
  policz() {
    const { odcinki, nici, krok } = this.o, D = this.skok;
    for (const id in odcinki) { const q = odcinki[id]; q.id = id; q.P = krzywa(q.os, krok); q.N = nici.filter(n => n.droga.includes(id)); const R = q.kol || []; const r = n => { const i = R.indexOf(n.id); if (i >= 0) return i; const j = R.indexOf(n.cel); return j < 0 ? 999 : j; }; q.N.sort((a, b) => r(a) - r(b) || (q.odwr ? -1 : 1) * ((a.nr ?? 0) - (b.nr ?? 0))); q.n = q.N.length; q.szer = q.n * D; q.poz = new Map(q.N.map((n, i) => [n.id, (i - (q.n - 1) / 2) * D * (q.ciasno || 1)])); q.szer *= 1; }
    for (const n of nici) {
      const W = []; n.znacz = {};
      n.droga.forEach((id, i) => {
        const q = odcinki[id], d = q.poz.get(n.id), L = bezCofania(q.P.map((p, j) => { const t = styczna(q.P, j); return [p[0] - t[1] * d, p[1] + t[0] * d]; }), q.P, krok);
        if (W.length) { const a = W[W.length - 1], ta = styczna(W, W.length - 1); W.push(...hermit(a, ta, L[0], styczna(L, 0), krok, q.sila || .42)); }
        n.znacz[id] = [W.length, W.length + L.length - 1]; W.push(...L);
      });
      n.P = W; let s = 0; n.S = W.map((p, i) => (s += i ? od(p, W[i - 1]) : 0)); n.dl = s; n.d = sciezka(W);
    }
  }
  /** Rysuje nici warstwami: niższa warstwa leży pod wyższą i dostaje od niej cień */
  rysuj(r = this.svg) {
    const { nici, szer } = this.o, wg = {}; this.r = r; for (const n of nici) (wg[n.war || 0] ||= []).push(n);
    for (const w of Object.keys(wg).map(Number).sort((a, b) => a - b)) {
      const g = this.grupy[w] = el('g', { class: 'nici', 'data-w': w }, r), c = el('g', { class: 'nici-cien' }, g);
      for (const n of wg[w]) { n.ec = el('path', { d: n.d, 'stroke-width': szer + 7 }, c); n.ec2 = el('path', { d: n.d, 'stroke-width': szer + 2.5 }, c); }
      for (const n of wg[w]) { const e = n.e = el('g', { class: `nic ton-${n.ton}` + (n.kl ? ' ' + n.kl : ''), 'data-cel': n.cel, 'data-id': n.id }, g); el('path', { class: 'nb', d: n.d, 'stroke-width': szer + .5 }, e); el('path', { class: 'ns', d: n.d, 'stroke-width': szer - 1.1 }, e); el('path', { class: 'nj', d: n.d, 'stroke-width': szer * .26 }, e); }
    }
    return this;
  }
  /** fn(nić) → true: ta nić zostaje złota, reszta cichnie. null = wszystkie. */
  wybierz(fn) { this.svg.classList.toggle('jest-wybor', !!fn); for (const n of this.o.nici) { const t = !fn || fn(n); n.wyb = !!fn && t; n.e.classList.toggle('cicha', !t); n.e.classList.toggle('wyb', !!fn && t); n.ec.classList.toggle('cicha', !t); n.ec2.classList.toggle('cicha', !t); } }
  /** oś całego pęczka przez kolejne odcinki (jak nić z przesunięciem 0) – do kanału, osłonki, świateł */
  osDrogi(ids) { const { odcinki, krok } = this.o, W = []; for (const id of ids) { const L = odcinki[id].P; if (W.length) W.push(...hermit(W[W.length - 1], styczna(W, W.length - 1), L[0], styczna(L, 0), krok, odcinki[id].sila || .42)); W.push(...L); } return W; }
  /** Przecięcie w miejscu t (0–1) odcinka: to, co dalej, szarzeje. Zwraca zbiór celów: { cale:[…], czesc:[…] }. null = zagój. */
  przetnij(id, t = .5) {
    for (const n of this.o.nici) if (n.em) { n.em.remove(); n.em = null; for (const p of n.e.children) p.setAttribute('d', n.d); } this.svg.querySelectorAll('.ciecie').forEach(e => e.remove()); if (!id) return null;
    const T = this.o.nici.filter(n => n.droga.includes(id));
    for (const n of T) { const [a, b] = n.znacz[id], i = Math.round(a + (b - a) * t), P1 = n.P.slice(0, i), P2 = n.P.slice(i + 1); if (P1.length > 1) { const d = sciezka(P1); for (const p of n.e.children) p.setAttribute('d', d); } if (P2.length > 1) { const d = sciezka(P2), g = n.em = el('g', { class: 'nic martwa' }); el('path', { class: 'nb', d, 'stroke-width': this.o.szer + .5 }, g); el('path', { class: 'ns', d, 'stroke-width': this.o.szer - 1.1 }, g); el('path', { class: 'nj', d, 'stroke-width': this.o.szer * .26 }, g); n.e.before(g); } }
    const p = this.punkt(id, t, 0, 0), q = this.o.odcinki[id], w = q.szer * (q.ciasno || 1) / 2 + 7, g = el('g', { class: 'ciecie', transform: `translate(${p.x} ${p.y}) rotate(${p.k})` }, this.r || this.svg); el('rect', { x: -4.5, y: -w, width: 9, height: 2 * w, fill: '#FBF9FE' }, g); for (const z of [-4.5, 4.5]) el('path', { d: `M${z} ${-w}V${w}`, stroke: '#6A4BA3', 'stroke-width': 1.7, 'stroke-dasharray': '3.2 3.2', fill: 'none' }, g);
    const cele = [...new Set(T.map(n => n.cel))], cale = cele.filter(c => this.o.nici.every(n => n.cel !== c || T.includes(n))); return { cale, czesc: cele.filter(c => !cale.includes(c)), nici: T };
  }
  /** punkt na osi odcinka (0–1) z przesunięciem w bok od brzegu pęczka: bok −1 / +1, odst w px */
  punkt(id, t, bok = 0, odst = 0) { const q = this.o.odcinki[id], i = Math.min(q.P.length - 1, Math.max(0, Math.round(t * (q.P.length - 1)))), p = q.P[i], s = styczna(q.P, i), d = bok * (q.szer / 2 + odst); return { x: p[0] - s[1] * d, y: p[1] + s[0] * d, k: Math.atan2(s[1], s[0]) * 180 / Math.PI }; }
  /** ścieżka równoległa do odcinka – do napisu biegnącego wzdłuż nerwu jak nazwa rzeki na mapie */
  wzdluz(id, bok = -1, odst = 6) { const q = this.o.odcinki[id], d = bok * (q.szer / 2 + odst); return sciezka(q.P.map((p, i) => { const t = styczna(q.P, i); return [p[0] - t[1] * d, p[1] + t[0] * d]; })); }
}
/** Definicje SVG wspólne dla wszystkich schematów (zwój, jądro, pierścień, szkło, cienie) – wstawić raz do <svg> */
export function definicje(svg) {
  const d = el('defs', {}, svg); d.innerHTML = `
  <radialGradient id="g-zwoj" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#F4EEFC"/><stop offset=".28" stop-color="#C5B0EA"/><stop offset=".7" stop-color="#8F72C9"/><stop offset="1" stop-color="#5F4296"/></radialGradient>
  <radialGradient id="g-ruch" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#FCE6EA"/><stop offset=".3" stop-color="#EE8FA4"/><stop offset=".72" stop-color="#C42B55"/><stop offset="1" stop-color="#861437"/></radialGradient>
  <radialGradient id="g-czucie" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#E6F0FC"/><stop offset=".3" stop-color="#8FB8EE"/><stop offset=".72" stop-color="#2C6BC9"/><stop offset="1" stop-color="#163F86"/></radialGradient>
  <radialGradient id="g-pw" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#FFF0DF"/><stop offset=".3" stop-color="#F9BE86"/><stop offset=".72" stop-color="#E57A18"/><stop offset="1" stop-color="#A24E07"/></radialGradient>
  <radialGradient id="g-ws" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="#E2F6EF"/><stop offset=".3" stop-color="#83D0B7"/><stop offset=".72" stop-color="#1F9470"/><stop offset="1" stop-color="#0D5A43"/></radialGradient>
  <linearGradient id="g-porc" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#F3EEFA"/><stop offset="1" stop-color="#D5C8EA"/></linearGradient>
  <linearGradient id="g-ametyst" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#7A5CB8"/><stop offset=".35" stop-color="#B49CE2"/><stop offset=".55" stop-color="#A58AD9"/><stop offset="1" stop-color="#5E4196"/></linearGradient>
  <linearGradient id="g-tetnica" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6D3D6"/><stop offset=".3" stop-color="#FBE9EA"/><stop offset="1" stop-color="#DDA0A8"/></linearGradient>
  <filter id="f-cien" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3.2" flood-color="#4A2E88" flood-opacity=".28"/></filter>
  <filter id="f-cien2" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="7" stdDeviation="9" flood-color="#4A2E88" flood-opacity=".22"/></filter>`;
  return d;
}
