// PRZEKRÓJ – płytka na wprost i nazwy z odnośnikami. Do 13 nazw: jedna kolumna z prawej, więcej: po obu stronach. Telefon: prawa połowa płytki i kolumna nazw albo (szeroki narząd) cały rysunek i numery.
//   przekroj: { plytka, strona, drogi: ['droga-…'], ton, bez: [cel], dodaj: [{ n, cel, x, y }], pol: false – w pionie cała płytka (domyślnie prawa połowa, bo lewa jest jej odbiciem), dopisz(R, m) }
import { Ekran } from './ekran.js';
import { el, kl } from './nici.js';
import { granicePelne as granice, podpisyPlytki, malowana } from './plytki.js';
import { naWiersze } from './kartka.js';

/** nazwy z rejestru dla pól zapisanych bez własnego napisu; poziomy ustawione pod sobą */
function gotowa(p, I) {
  const naz = q => (q.cel && !q.n && !q.bezNazwy ? { ...q, n: ((I[q.cel] || [q.cel])[0].length > 34 && q.nk) || (I[q.cel] || [q.cel])[0], cicho: q.od == null ? !!(I[q.cel] || [])[4] : !q.od } : q);
  if (p.obok) { // rysunki obok siebie: każdy rząd tak wysoki jak jego najwyższy rysunek, podpis tuż nad swoim rysunkiem
    const H = 260, n = p.siatka || p.czesci.length, K = p.czesci.map(c => { const q = gotowa(c.p, I), g = granice(q), s = c.s || H / (g.y1 - g.y0); return { ...c, p: q, s, g, wy: (g.y1 - g.y0) * s, sz: (g.x1 - g.x0) * s }; }), W = [], sze = L => L.reduce((a, c) => a + c.sz + 26, -26), pelna = sze(K.slice(0, n)); let y0 = 0;
    for (let r = 0; r * n < K.length; r++) { const L = K.slice(r * n, r * n + n), h = Math.max(...L.map(c => c.wy)); let x = n === 1 ? (Math.max(...K.map(c => c.sz)) - sze(L)) / 2 : r && L.length < n ? (pelna - sze(L)) / 2 : 0;   /* jeden pod drugim i niepełny ostatni rząd – pośrodku */ y0 += r ? h / 2 : 0; for (const { g, wy, sz, ...c } of L) { W.push({ ...c, x: x - g.x0 * c.s, y: -(g.y0 + g.y1) / 2 * c.s + y0, gora: y0 - (L.length > 1 && L.some(q => q.wy > wy * 1.5) ? wy : h) / 2, sr: x + sz / 2, sam: L.length === 1 }); x += sz + 26; } y0 += h / 2 + 56; }
    return { ...p, czesci: W };
  }
  if (p.czesci) { let y = 0; return { ...p, czesci: p.czesci.map(c => { const g = granice(c.p), h = g.y1 - g.y0, w = { ...c, p: gotowa(c.p, I), x: 0, y: y - g.y0, gora: y }; y += h * 1.02 + 34; return w; }) }; } return { ...p, pola: p.pola.filter(q => !(q.zp && (I[q.cel] || [])[4] === 2)).map(naz) };
}
/** podpisy rysunków stojących obok siebie: łamane, gdy szersze od swojego rysunku; ostatni wiersz tuż nad nim */
function podpisyRysunkow(R, p, x, y, skala) {
  const Z = [];
  for (const c of p.czesci || []) if (c.napis) { const g = c.g || granice(c.p), sz = c.sam ? R.pole[2] - 24 : (g.x1 - g.x0) * (c.s || 1) * skala + (p.obok ? 26 * skala - 10 : 60), t = c.napis.includes('|') || c.napis.length * 7 > sz ? naWiersze(c.napis, Math.max(9, Math.floor(sz / 7))) : [c.napis]; R.napis(x + (c.sr || 0) * skala, y + (c.gora - 9) * skala - (t.length - 1) * 15, 'nap-cz', t, { kot: 'middle', wys: 15 }); const px = x + (c.sr || 0) * skala, py = y + (c.gora - 9) * skala, sr = Math.max(...t.map(q => q.length)) * 3.4; Z.push([px - sr, py - (t.length - 1) * 15 - 11, px + sr, py + 3]); }
  return Z;
}
const OPCJE = q => ({ strona: q.strona ?? 1, drogi: q.drogi || [], ton: q.ton, bez: q.bez || [] });
/** nazwy, które pokazują się dopiero po dotknięciu: przy samym miejscu */
function ciche(R, C, x, y, skala) {
  const B = [...R.svg.querySelectorAll('text')].map(e => e.getBBox?.()).filter(b => b?.width), [X0, Y0, W, H] = R.pole, zle = b => B.reduce((s, q) => s + Math.max(0, Math.min(b.x + b.width, q.x + q.width) - Math.max(b.x, q.x) + 3) * Math.max(0, Math.min(b.y + b.height, q.y + q.height) - Math.max(b.y, q.y) + 2), 0);
  for (const s of C) {
    const g = R.cel(s.cel), t = naWiersze(s.n, 22), px = x + s.x * skala, py = y + s.y * skala; el('circle', { cx: px, cy: py, r: 3, class: 'kropka szcz swoj' }, g); const e = R.napis(px, py - 9 - (t.length - 1) * 15, 'nap-m ciemny', t, { r: g, kot: 'middle', wys: 15, obrys: true, poziom: 3 }), b = e?.getBBox?.(); if (!b?.width) continue;
    // nad kropką, a gdy tam stoi inna nazwa – pod nią albo z boku; zawsze w oknie
    let naj = null; for (const [dx, dy] of [[0, 0], [0, b.height + 20], [b.width / 2 + 10, b.height / 2 + 8], [-b.width / 2 - 10, b.height / 2 + 8], [0, -18], [0, b.height + 38], [b.width / 2 + 10, -8], [-b.width / 2 - 10, -8]]) { const q = { x: Math.max(X0 + 4, Math.min(X0 + W - 4 - b.width, b.x + dx)), y: Math.max(Y0 + 4, Math.min(Y0 + H - 4 - b.height, b.y + dy)), width: b.width, height: b.height }, k = zle(q); if (!naj || k < naj.k - .5) naj = { k, dx: q.x - b.x, dy: q.y - b.y }; if (k < .5) break; }
    for (const [at, o] of [['x', naj.dx], ['y', naj.dy]]) if (o) for (const s of [e, ...e.children]) if (s.hasAttribute(at)) s.setAttribute(at, +s.getAttribute(at) + o);
  }
}
/** krótkie znaki na samym rysunku (numer warstwy, „przód”): podkład → znaki: [[x, y, 'tekst'], …]; ramka: [x0, y0, x1, y1] – miejsce, które drugi rysunek pokazuje w powiększeniu */
function znaki(R, p, x, y, skala) { for (const c of p.czesci || [{ p, x: 0, y: 0, s: 1 }]) { if (c.p.ramka) { const s = c.s || 1, [a, b, d, e] = c.p.ramka; el('rect', { x: x + (c.x + a * s) * skala, y: y + (c.y + b * s) * skala, width: (d - a) * s * skala, height: (e - b) * s * skala, rx: 5, class: 'ramka-lupy' }, R.svg); } for (const [zx, zy, t, o] of c.p.znaki || []) { const s = c.s || 1, r = o?.cel && R.cel(o.cel); R.napis(x + (c.x + zx * s) * skala, y + (c.y + zy * s) * skala + 4, 'nap-nr znak', t, { kot: 'middle', ...(r ? { r } : {}) }); } } }
function rysuj(R, q, p, L, { x, y, skala, pol, kolumny, szerokosc, wysWiersza, C }) {
  const g = R.plytka(p, { x, y, skala, ...OPCJE(q) });
  if (pol) { const id = R.id('pol'), f = R.id('brzeg'); el('linearGradient', { id: f, x1: 0, x2: 1 }, R.defs).innerHTML = '<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/>'; const m = el('mask', { id, maskUnits: 'userSpaceOnUse', x: x - 40, y: 0, width: 2000, height: 4000 }, R.defs); el('rect', { x: x - 26, y: 0, width: 26, height: 4000, fill: `url(#${f})` }, m); el('rect', { x: x - .5, y: 0, width: 2000, height: 4000, fill: '#fff' }, m); const w = el('g', { mask: `url(#${id})` }); g.replaceWith(w); w.append(g); }
  podpisyRysunkow(R, p, x, y, skala);
  for (const k of kolumny) R.odnosniki(p, { x, y, skala, ...OPCJE(q), lista: k.L, nx: k.nx, lewo: k.lewo, yo: k.yo, krok: k.krok, wys: k.wys, blisko: k.blisko, szerokosc, wysWiersza, pod: { min: pol ? x : 0 } }); znaki(R, p, x, y, skala); ciche(R, C, x, y, skala); q.dopisz?.(R, { x, y, skala });
}
/** numery idą rysunek po rysunku, w każdym z góry na dół */
const poKolei = (p, L) => { const N = L.filter(s => !s.naglowek); return p.obok ? N.sort((a, b) => (a.cz ?? 0) - (b.cz ?? 0) || a.y - b.y) : N; };
/** nazwa w kolumnie: gdy słowo jest dłuższe od kolumny, dzieli się przy łączniku */
const wKolumnie = (t, n) => { const w = naWiersze(t, n); return Math.max(...w.map(x => x.length)) > n + 3 ? naWiersze(t.replace(/\|/g, ' '), n + 3) : w; };
/** wąski ekran: numery na rysunku, nazwy w kolumnach pod nim. nad – miejsce na podpisy nad pierwszym rzędem; kol – ile kolumn nazw; r – promień numeru */
function rysujNumery(R, q, p, L, { W, wysP, sk, rz, C, nad = 12, kol = 2, r = 9.5, ph }) {
  const b = granice(p), skala = Math.min((W - 24) / (b.x1 - b.x0), wysP / (b.y1 - b.y0)), wy = (b.y1 - b.y0) * skala, luz = ph ? Math.max(0, ph - nad - wy - 26 - rz * sk - 12) / 2 : 0, y00 = nad + luz, x = W / 2 - (b.x0 + b.x1) / 2 * skala, y = y00 - b.y0 * skala; R.plytka(p, { x, y, skala, ...OPCJE(q) }); const POD = nad > 12 ? podpisyRysunkow(R, p, x, y, skala) : [], K = L.map((s, i) => ({ ...s, nr: i + 1, px: x + s.x * skala, py: y + s.y * skala })), od = 2 * r + 1; for (const k of K) { k.kx = k.px; k.ky = k.py; }
  for (let t = 0; t < 60; t++) for (let i = 0; i < K.length; i++) for (let j = i + 1; j < K.length; j++) { const a = K[i], c = K[j], d = Math.hypot(a.kx - c.kx, a.ky - c.ky) || .1, br = (od - d) / 2; if (br > 0) { const ux = (a.kx - c.kx) / d || .7, uy = (a.ky - c.ky) / d || .7; a.kx += ux * br; a.ky += uy * br; c.kx -= ux * br; c.ky -= uy * br; for (const s of [a, c]) { s.kx = Math.max(r + 1.5, Math.min(W - r - 1.5, s.kx)); s.ky = Math.max(r + 1.5, s.ky); } } }
  for (const k of K) for (const [a, b, c, d] of POD) if (k.kx > a - r && k.kx < c + r && k.ky > b - r && k.ky < d + r) k.ky = d + r + 3;      // numer nie leży na podpisie rysunku
  const krazek = (g, x, y, nr, w) => { el('circle', { cx: x, cy: y, r, class: 'numer' + (w ? ' wazny' : '') }, g); const t = el('text', { x, y: y + 4, 'text-anchor': 'middle', class: 't nap-nr' }, g); t.textContent = nr; }, y0 = y00 + wy + 26;
  for (const k of K) { const g = R.cel(k.cel); if (Math.hypot(k.kx - k.px, k.ky - k.py) > 7) { el('path', { d: `M${k.px} ${k.py}L${k.kx} ${k.ky}`, class: 'odnosnik' }, g); el('circle', { cx: k.px, cy: k.py, r: 2, class: 'kropka' }, g); } krazek(g, k.kx, k.ky, k.nr, k.wazne); }
  // kolumny są równe, chyba że w którejś nazwa jest szersza – wtedy dostaje tyle, ile potrzebuje
  const TK = K.map(k => wKolumnie(k.n, kol > 2 ? 23 : 19)), SZ = Array.from({ length: kol }, (_, c) => Math.max(0, ...TK.slice(c * rz, c * rz + rz).flatMap(t => t.map(x => x.length * 7.7 + 2 * r + 12)))), suma = SZ.reduce((a, b) => a + b, 0), ciasno = SZ.some(s => s > W / kol) && suma < W, LX = SZ.map((_, c) => (ciasno ? SZ.slice(0, c).reduce((a, b) => a + b, 0) + c * (W - suma) / kol : c * W / kol));
  K.forEach((k, i) => { const c = Math.floor(i / rz), X = LX[c] + 4, Y = y0 + (i % rz + .5) * sk, t = TK[i], g = R.cel(k.cel); krazek(g, X + r + 1.5, Y - 4, k.nr, k.wazne); R.napis(X + 2 * r + 7, Y - (t.length - 1) * 7, 'nap-m ciemny', t, { r: g, wys: 14 }); }); znaki(R, p, x, y, skala); ciche(R, C, x, y, skala);
}
/** szeroki ekran, kilka przekrojów w siatce (opcja numery: 1): duże płytki z numerami, spis obok – nazwy po obu bokach zostawiały rysunek mały */
function rysujNumeryBok(R, q, p, { L, C, dol }) {
  const b = granice(p), POLE = 900, skala = Math.min(POLE / (b.x1 - b.x0), (640 - dol) / (b.y1 - b.y0), 4.2), x = 30 + POLE / 2 - (b.x0 + b.x1) / 2 * skala, y = 446 - (b.y0 + b.y1) / 2 * skala - dol / 2; R.plytka(p, { x, y, skala, ...OPCJE(q) });
  podpisyRysunkow(R, p, x, y, skala);
  const K = L.map((s, i) => ({ ...s, nr: i + 1, px: x + s.x * skala, py: y + s.y * skala })); for (const k of K) { k.kx = k.px; k.ky = k.py; }
  for (let r = 0; r < 60; r++) for (let i = 0; i < K.length; i++) for (let j = i + 1; j < K.length; j++) { const a = K[i], c = K[j], d = Math.hypot(a.kx - c.kx, a.ky - c.ky) || .1, br = (25 - d) / 2; if (br > 0) { const ux = (a.kx - c.kx) / d || .7, uy = (a.ky - c.ky) / d || .7; a.kx += ux * br; a.ky += uy * br; c.kx -= ux * br; c.ky -= uy * br; } }
  const krazek = (g, x, y, nr, w) => { el('circle', { cx: x, cy: y, r: 11.5, class: 'numer' + (w ? ' wazny' : '') }, g); const t = el('text', { x, y: y + 4, 'text-anchor': 'middle', class: 't nap-nr' }, g); t.textContent = nr; };
  for (const k of K) { const g = R.cel(k.cel); if (Math.hypot(k.kx - k.px, k.ky - k.py) > 8) { el('path', { d: `M${k.px} ${k.py}L${k.kx} ${k.ky}`, class: 'odnosnik' }, g); el('circle', { cx: k.px, cy: k.py, r: 2.4, class: 'kropka' }, g); } krazek(g, k.kx, k.ky, k.nr, k.wazne); }
  const sk = Math.min(46, (660 - dol) / K.length), y0 = 446 - K.length * sk / 2 - dol / 2;
  K.forEach((k, i) => { const Y = y0 + (i + .5) * sk, t = naWiersze(k.n, 34), g = R.cel(k.cel); krazek(g, 962, Y - 4, k.nr, k.wazne); R.napis(984, Y - (t.length - 1) * 8, 'nap-m ciemny', t, { r: g, wys: 16 }); }); znaki(R, p, x, y, skala); ciche(R, C, x, y, skala); q.dopisz?.(R, { x, y, skala });
}
/** tablet w pionie, kilka rysunków: ile w rzędzie i gdzie nazwy, żeby rysunki były jak największe – jeden pod drugim z nazwami z boku albo siatka na całą szerokość z numerami i spisem pod nią */
const POW = 1.12, KOL = 236;
function najwiekszy(plytka, I, ile, { W, H }) {
  let naj = null; const Wn = Math.round(W / POW), Hn = Math.round(H / POW), rz = Math.ceil(ile / 3), sk = 36;
  for (let n = 1; n <= Math.min(4, plytka.czesci.length); n++) { const p = gotowa({ ...plytka, siatka: n }, I), b = granice(p), sz = b.x1 - b.x0, wy = b.y1 - b.y0;
    for (const [rodz, skala, premia] of [['bok', Math.min((W - KOL - 62) / sz, (H - 96) / wy), n > 1 ? .8 : 1.15], ['nr', Math.min((Wn - 24) / sz, (Hn - 46 - 38 - rz * sk) / wy) * POW, 1]]) if (!naj || skala * premia > naj.w) naj = { w: skala * premia, skala, rodz, p, n, rz, sk, Wn, Hn }; }
  return naj;
}
export class EkranPrzekroju extends Ekran {
  zbuduj() { this.w.classList.add(kl('rodzina-przekroj')); super.zbuduj(); }
  ukladNa(e) {
    const q = this.spec.przekroj, I = this.spec.dane?.struktury || {}, waski = e && this.czyWaski(e), tel = waski && e.urz === 'telefon', W = waski ? Math.round(e.w) : 1280, H = waski ? Math.max(e.h - e.wolne.y - this.dolPas(e), 380) : 800, kol = tel ? 158 : 236, naz = s => (s.n ? s : { ...s, n: (I[s.cel] || [s.cel])[0], cicho: s.od == null ? !!(I[s.cel] || [])[4] : !s.od });
    let p = gotowa(tel && (q.plytka.siatka === 1 || q.numery) ? { ...q.plytka, siatka: 2 } : q.plytka, I); /* jedna w rzędzie – tylko na szerokim ekranie */ if (waski && p.wyzszy) p = gotowa(p.wyzszy(Math.min(640, Math.max(260, (H - 80) / ((W - kol - 62) / 200)))), I); const N0 = [...podpisyPlytki(p, OPCJE(q)), ...(q.dodaj || []).map(naz).map(s => (p.razy ? { ...s, y: s.y * p.razy } : s))], juz = new Set(), L = N0.filter(s => !s.cicho && !(s.cel && juz.has(s.cel)) && (juz.add(s.cel), true)); this.ciche = N0.filter(s => s.cicho && !juz.has(s.cel) && (juz.add(s.cel), true)); const C = this.ciche; for (const s of q.naglowki || []) L.push({ ...naz(s), y: (L.find(x => x.cel === s.przed)?.y ?? 0) - .01 }); L.sort((a, b) => a.y - b.y); let pion = null, telNr = 0;
    if (p.obok) { // kilka rysunków: ile w rzędzie zależy od ekranu, żeby były jak największe
      const N = L.filter(s => !s.naglowek).length; let naj = null;
      if (waski && !tel) { pion = najwiekszy(q.plytka, I, N, { W, H }); naj = pion.p; }
      else { const f = tel ? (sz, wy) => Math.min((W - 24) / sz, Math.max(150, H - 52 - Math.ceil(N / 2) * 31) / wy) : q.numery ? (sz, wy) => Math.min(900 / sz, 640 / wy, 4.2) : (sz, wy) => Math.min(724 / sz, 610 / wy, 3), w = r => { const b = granice(r); return f(b.x1 - b.x0, b.y1 - b.y0); }, w0 = w(p); let wn = w0 * 1.2; if (!q.skala) for (let n = 1; n <= Math.min(4, p.czesci.length); n++) { const r = gotowa({ ...q.plytka, siatka: n }, I), v = w(r); if (v > wn) { wn = v; naj = r; } } if (tel) { const b = granice(naj || p); telNr = w(naj || p) > 1.15 * Math.min((W - 220) / (b.x1 - b.x0), (H - 60) / (b.y1 - b.y0)); } }
      if (naj) { p = naj; const M = new Map(podpisyPlytki(p, OPCJE(q)).map(s => [s.cel || s.n, s])); for (const l of [L, C]) for (const [i, s] of l.entries()) { const w = M.get(s.cel || s.n); if (w) l[i] = { ...s, x: w.x, y: w.y, inne: w.inne, cz: w.cz }; } L.sort((a, b) => a.y - b.y); }
    }
    const b = granice(p), sz = b.x1 - b.x0, wy = b.y1 - b.y0, dol = L.some(s => s.dol) ? 44 : 0, ile = L.filter(s => !s.dol).length;
    if (pion?.rodz === 'nr') { const { Wn, Hn, rz, sk } = pion, N = poKolei(p, L), wysP = Hn - 46 - 38 - rz * sk; return { klucz: `pnr${W}x${H}`, waski: 1, pole: [0, 0, Wn, Hn], rysuj: R => rysujNumery(R, q, p, N, { C, W: Wn, wysP, sk, rz, nad: 46, kol: 3, r: 11, ph: Hn }) }; }
    if (!waski) {
      if (q.numery) return { klucz: 'num', rysuj: R => rysujNumeryBok(R, q, p, { L: poKolei(p, L), C, dol }) };
      if ((!p.czesci || p.obok) && !p.warstwy && ile > (p.obok ? 3 : p.bezOdbicia ? 7 : malowana(p) ? 9 : 13)) { // po obu stronach: pola z lewej w lewo; płytka z odbicia – na przemian
        const sr = (b.x0 + b.x1) / 2, K = L.filter(s => !s.dol), W = !p.bezOdbicia && !q.plytka.pola.some(s => s.strona) ? K.map((s, i) => (i % 2 && !s.wazne ? { ...s, x: -s.x, l: 1 } : s)) : (() => { if (p.obok) for (const z of [1, -1]) { // ta sama struktura na dwóch rysunkach: nazwa staje przy tym, po którego stronie jest luźniej
          const po = s => (s.x - sr) * z < 0, R = K.filter(s => po(s) && s.inne?.some(([x]) => (x - sr) * z > 0)); for (let i = 0; R.length && K.filter(po).length - K.filter(s => !po(s)).length > 1 && i < 20; i++) { const s = R.splice(Math.floor(R.length / 2), 1)[0], [x, y] = s.inne.find(([x]) => (x - sr) * z > 0); K[K.indexOf(s)] = { ...s, x, y }; } }
        const S = K.slice().sort((a, c) => a.x - c.x), nl = S.filter(s => s.x < sr).length, naj = p.obok ? Math.max(11, Math.ceil(ile * .6)) : Math.ceil(ile * .6), n = Math.max(ile - naj, Math.min(naj, nl)); /* rysunki obok siebie: nazwy lewego w lewo, prawego w prawo */ return S.map((s, i) => (i < n ? { ...s, l: 1 } : s)).sort((a, c) => a.y - c.y); })();
        const skala = q.skala || Math.min((p.obok ? 724 : 640) / sz, 610 / wy, 3), x = 640 - sr * skala, pd = sz * skala / 2, y = 438 - (b.y0 + b.y1) / 2 * skala - dol / 2, kol = lewo => { const l = W.filter(s => !!s.l === lewo); return { L: lewo ? l : [...l, ...L.filter(s => s.dol)], lewo, nx: 640 + (lewo ? -1 : 1) * (p.obok ? Math.max(330, Math.min(404, pd + 42)) : Math.max(330, Math.min(390, pd + 64))), yo: 436, krok: Math.min(56, Math.max(36, wy * skala / Math.max(1, l.length))), wys: 650 }; };
        return { klucz: 'caly', rysuj: R => rysuj(R, q, p, L, { C, x, y, skala, kolumny: [kol(true), kol(false)], szerokosc: 27, wysWiersza: 17 }) };
      }
      const mal = malowana(p) || p.czesci?.some(c => malowana(c.p)), skala = q.skala || Math.min((p.warstwy ? 520 : 700) / sz, 610 / wy, mal ? 3.8 : 2.7), x0 = mal ? Math.max(50, (1280 - sz * skala - 90 - 290) / 2) : p.warstwy || p.czesci ? 150 : 60, x = x0 - b.x0 * skala, prawo = x + b.x1 * skala, nx = mal || p.warstwy || p.czesci ? prawo + 80 : Math.max(880, prawo + 90);
      return { klucz: 'caly', rysuj: R => rysuj(R, q, p, L, { C, x, y: 440 - (b.y0 + b.y1) / 2 * skala - dol / 2, skala, kolumny: [{ L, nx, yo: 436, krok: Math.min(p.warstwy ? 62 : 50, Math.max(34, wy * skala / Math.max(1, ile))), wys: 660 }], szerokosc: 34, wysWiersza: 17 }) };
    }
    const pol = tel && q.pol !== false && !malowana(p) && b.x0 < -20 && !p.bezOdbicia && !p.pola.some(s => s.strona === -1);
    if (tel && !pol && (telNr || sz / wy > .8)) { const N = poKolei(p, L), rz = Math.ceil(N.length / 2), nad = p.obok && p.czesci.some(c => c.napis) ? 34 : 12, wysP = Math.min(wy * (W - 24) / sz, Math.max(150, H - 40 - nad + 12 - rz * 31)), sk = Math.max(29, Math.min(38, (H - 32 - nad - wysP) / rz)), ph = Math.max(H, 32 + nad + wysP + rz * sk); return { klucz: `nr${W}x${H}`, waski: 1, pole: [0, 0, W, ph], rysuj: R => rysujNumery(R, q, p, N, { C, W, wysP, sk, rz, nad }) }; }
    // pion, rysunki jeden pod drugim: nazwy z prawej, każda na wysokości swojego miejsca; całość pośrodku ekranu
    if (pion) { const { skala } = pion, naj = Math.min(KOL, 8 + 7.7 * Math.max(...L.flatMap(s => naWiersze(s.n, 28)).map(t => t.length))), lewy = Math.max(24, (W - sz * skala - 60 - naj) / 2), ph = H; return { klucz: `pion${W}x${H}`, waski: 1, pole: [0, 0, W, ph], rysuj: R => rysuj(R, q, p, L, { C, x: lewy - b.x0 * skala, y: ph / 2 + 14 - (b.y0 + b.y1) / 2 * skala, skala, kolumny: [{ L, nx: lewy + sz * skala + 60, yo: ph / 2, krok: 46, wys: H - 40, blisko: 34 }], szerokosc: Math.min(28, Math.floor((W - 8 - lewy - sz * skala - 60) / 8.1)), wysWiersza: 15 }) }; }
    // pion: płytka po lewej, nazwy po prawej, wszystko w szerokości ekranu
    const skala = Math.min((W - kol - (pol ? 74 : 62)) / (pol ? b.x1 + 14 : sz), (H - 60 - dol) / wy), wys = Math.max(H - 40, ile * (tel ? 26 : 30)), ph = Math.max(H, wys + 40), yo = ph / 2;
    return { klucz: `pion${W}x${H}`, waski: 1, pole: [0, 0, W, ph], rysuj: R => rysuj(R, q, p, L, { C, x: pol ? 34 : 24 - b.x0 * skala, y: yo - (b.y0 + b.y1) / 2 * skala - dol / 2, skala, pol, kolumny: [{ L, nx: W - kol, yo, krok: p.warstwy ? Math.min(58, Math.max(27, wy * skala / Math.max(1, ile))) : tel ? 36 : 40, wys }], szerokosc: tel ? 20 : 28, wysWiersza: 15 }) };
  }
}
