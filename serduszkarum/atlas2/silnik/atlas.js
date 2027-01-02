/* ATLAS 2 – rdzeń przeglądarki: jedna tablica na ekranie (podkład, naczynia, napisy), kamera, trafianie, wybór z drogą krwi.
   Czysty JS, bez bibliotek. Powłoka (pasek, opis, wyszukiwarka, schemat, sprawdzian) jest w app.js. Dane tablic: A/KONTRAKT.md.
   const at = Atlas2(el, {drzewo, spis, tablica: id => Promise<json>, obraz: nazwa => url, indeks: {id: [tablice]}, start: {tablica, id}, powloka: 1});
   Zdarzenia: at.naWybor(id), at.naTablice(tid), at.naPrzejscie(p), at.naPole(p), at.naNajazd(id), at.naKamere(), at.brakTablicy(tid, id), at.naCel(id) → true = obsłużone. */
(function () {
'use strict';
const NS = 'http://www.w3.org/2000/svg', KIER = {g: '↑', d: '↓', l: '←', p: '→'};
const el = (t, k, tx) => { const e = document.createElement(t); if (k) e.className = k; if (tx != null) e.textContent = tx; return e; };
const sv = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
const ogr = (v, a, b) => Math.max(a, Math.min(b, v));
const spokojnie = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const nbsp = t => t.replace(/(^| )(tt?|gg?|mm?|żż?|nn?|k|z|w|i|I|II)\.? /g, m => m.slice(0, -1) + '\u00a0');

/* Drzewo naczyń w wygodnej postaci: rp – najbliższy przodek będący naczyniem (grupy pominięte), dz – gałęzie bez grup, gr – grupa. */
function drzewoNaczyn(korzen, ukl, D, L) {
  D = D || {}; L = L || []; const od = L.length; ukl = ukl || 't';
  (function w(n, p, r, gl) {
    const q = {...n, p: p ? p.id : null, r: n.r || r, grupa: n.typ === 'grupa', dz: [], gl, ukl}; D[n.id] = q; L.push(q);
    let a = p; while (a && a.grupa) a = D[a.p]; q.rp = a ? a.id : null; q.gr = p && p.grupa ? p.id : null; q.str = n.s || (p && p.str) || ''; q.nacz = !q.grupa && n.typ !== 'serce' && n.typ !== 'kolo';
    q.c = (n.c || []).map(c => c.id); (n.c || []).forEach(c => w(c, q, q.r, gl + 1));
  })(korzen, null, ukl === 'o' ? 'odd' : 'klatka', 0);
  for (const q of L.slice(od)) if (!q.grupa && q.typ !== 'kolo' && q.rp) D[q.rp].dz.push(q.id);
  return {D, L};
}

/* Trzy drzewa razem: [['t', korzeń], ['z', korzeń], ['o', korzeń]] → {D, L}; id się nie powtarzają, D[id].ukl = układ. */
function drzewa(lista) { const D = {}, L = []; for (const [u, k] of lista) drzewoNaczyn(k, u, D, L); return {D, L}; }

/* Tablica złożona z warstw {t, z, o} (pliki <t>.json, <t>.zyly.json, <t>.odd.json) dla trybu 't' | 'z' | 'o' | 'w'. Zwraca null, gdy w tym trybie nie ma czego pokazać.
   Część dostaje c.uk (układ); w trybie Żyły tętnice zostają blade (c.bl) i nie reagują na dotyk. */
function zloz(warstwy, tryb) {
  const W = 'tzo'.split('').filter(u => warstwy[u]), zywe = tryb === 'w' ? W : W.filter(u => u === tryb); if (!zywe.length) return null;
  const B = warstwy[W[0]], G = warstwy[zywe[0]], T = {...B, n: G.n, skad: G.skad || B.skad, okolica: G.okolica || B.okolica, uklad: tryb, uklady: zywe, nacz: [], podp: [], tlop: [], przej: [], obsz: [], lin: [], pkt: [], zest: {}, pola: B.pola || G.pola};
  for (const u of W) {
    const w = warstwy[u], zy = zywe.includes(u), bl = !zy && tryb === 'z' && u === 't'; if (!zy && !bl) { continue; }
    const p = T.nacz.length, id = q => q && [q[0] + p, q[1]];
    for (const c of w.nacz) T.nacz.push({...c, uk: u, ...(bl ? {bl: 1} : {}), ...(c.od ? {od: id(c.od)} : {}), ...(c.do ? {do: id(c.do)} : {})});
    if (zy) { T.podp.push(...w.podp); for (const k of ['obsz', 'lin', 'pkt']) T[k].push(...(w[k] || []).map(c => ({...c, uk: u}))); Object.assign(T.zest, w.zest); for (const d of w.przej) if (!T.przej.some(q => q.t === d.t && Math.hypot(q.x - d.x, q.y - d.y) < (tryb === 'w' ? 140 : 60))) T.przej.push(d); }
    if (u === tryb) T.tlop = T.tlop.filter(q => !w.tlop.some(d => d.n === q.n));   // ten sam napis z oglądanego układu ma pierwszeństwo
    for (const d of w.tlop) if (!T.tlop.some(q => q.n === d.n) && !(warstwy.z && zywe.includes('z') && (warstwy.z.ukryj || []).includes(d.n))) T.tlop.push(d);   // „ukryj”: napis tła z tablicy tętnic, który w żyłach ma prawdziwy podpis
  }
  if (tryb === 'w' && zywe.length > 1) { const L = zywe.map(u => warstwy[u].podp), R = []; for (let i = 0; i < Math.max(...L.map(l => l.length)); i++) for (const l of L) if (l[i]) R.push(l[i]); T.podp = R; }
  return T;
}

function Atlas2(korzen, o) {
  const {D, L: LISTA} = o.D ? {D: o.D, L: Object.values(o.D)} : drzewoNaczyn(o.drzewo);
  const droga = id => { const r = []; for (let i = id; i && D[i]; i = D[i].rp) { r.unshift(i); if (D[i].typ === 'serce') break; } return r; };
  const gdzie = id => (o.spis && o.spis.id && o.spis.id[id]) || null;

  // ---------- warstwy
  korzen.classList.add('at2'); korzen.innerHTML = '';
  const pole = el('div', 'at2-pole'), scena = el('div', 'at2-scena'), mgla = el('div', 'at2-mgla'), brzeg = el('div', 'at2-brzeg'), svg = sv('svg', {class: 'at2-nacz'}), svw = sv('svg', {class: 'at2-nacz at2-wyb'}), svh = sv('svg', {class: 'at2-nacz at2-naj'}), svp = sv('svg', {class: 'at2-nacz at2-pola'});
  const nap = el('div', 'at2-nap'), odn = sv('svg', {class: 'at2-odn'}), wid = el('div', 'at2-wid'), pas = el('div', 'at2-pas'), dym = el('div', 'at2-dym');
  const svo = sv('svg', {class: 'at2-nacz at2-obsz'}), svk = sv('svg', {class: 'at2-nacz at2-stale'});   // wybrane obszary; linie rysowane stale
  let img = el('img', 'at2-tlo'); img.alt = '';
  pole.tabIndex = 0; pole.setAttribute('role', 'application'); pole.setAttribute('aria-label', 'Rycina. Przeciągnij, aby przesunąć; dwa palce lub kółko – przybliżenie; dotknij naczynia, aby zobaczyć opis. Strzałki: góra – pień, dół – gałąź, w bok – sąsiednie gałęzie.');
  scena.append(img, brzeg, svp, mgla, svk, svg, svo, svw, svh); pas.setAttribute('role', 'group'); pas.setAttribute('aria-label', 'Sąsiednie tablice'); pole.append(scena, odn, nap, wid, pas, dym);
  if (o.powloka) korzen.append(pole);
  else { const g = el('div', 'at2-gora'); g.append(el('div', 'at2-okr')); korzen.append(g, pole); }

  let uklad = null, T = null, czesci = [], ksz = [], stos = null, wyb = null, k = 1, x = 0, y = 0, kF = 1, W = 1, H = 1, napisy = [], nr = 0, tryb = 'n', szczeg = 'auto', nad = null, ukryte = null, pilne = null;
  const zasl = {g: 0, d: 0, l: 0, p: 0};              // piksele zajęte przez przyciski na brzegach pola
  const waski = () => (korzen.clientWidth || 1000) < 720;

  // ---------- rysowanie tablicy
  function buduj(obraz) {
    scena.style.width = '1000px'; scena.style.height = T.h + 'px'; if (obraz) { obraz.className = 'at2-tlo'; obraz.alt = ''; obraz.draggable = false; img.replaceWith(obraz); img = obraz; }
    const n = nr, duzy = new Image(); duzy.src = o.obraz(T.tlo[1]); (duzy.decode ? duzy.decode() : Promise.resolve()).then(() => { if (n === nr) { duzy.className = 'at2-tlo'; duzy.alt = ''; duzy.draggable = false; img.replaceWith(duzy); img = duzy; } }, () => {});
    for (const s of [svg, svw, svh, svp, svo, svk]) { s.setAttribute('viewBox', '0 0 1000 ' + T.h); s.textContent = ''; }
    czesci = T.nacz.map((c, i) => ({...c, i, pr2: probki(c.os)}));
    ksz = [...(T.obsz || []).map(c => ({...c, rodz: 'o', sc: new Path2D(c.d)})), ...(T.lin || []).map(c => ({...c, rodz: 'l'})), ...(T.pkt || []).map(c => ({...c, rodz: 'p', a: 0}))]; stos = null;
    for (const c of ksz) if (c.rys) svk.append(sv('path', {d: kawalek(c.os, 1e9), style: `stroke:${c.rys[0]};stroke-width:${c.rys[1]}` + (c.rys[2] ? `;stroke-dasharray:${c.rys[1] * 3} ${c.rys[1] * 2.2}` : '')}));
    for (const z of [...new Set(czesci.map(c => c.z))].sort((a, b) => a - b)) {
      const cz = czesci.filter(c => c.z === z), g = sv('g', {transform: 'scale(.1)'});
      for (const [pole_, kl] of [['c', 'zk'], ['d', 'ci'], ['d', 'ob'], ['d', 'sr0'], ['m', 'sr1'], ['l', 'sw']]) for (const c of cz) {
        const cie = Math.max(...c.r) < 1.7; if (!c[pole_] || (kl === 'ci' && (c.g || cie || c.bl)) || (c.bl && (c.t || c.p > 2 || kl === 'sw' || kl === 'zk'))) continue;
        const p = sv('path', {d: c[pole_], class: kl + ' ' + (c.u || 'a') + (c.g || 0) + (c.t ? ' tl' : '') + (c.bl ? ' bl' : '') + (c.p > 2 ? ' dr3' : '') + (cie ? ' cie' : '')}); p._i = c.i; g.append(p);
      }
      for (const c of cz) if (!(c.bl && (c.t || c.p > 2))) for (const [px, py, r, kat, kolo] of c.pr || []) {
        const e = sv('g', {transform: `translate(${px * 10} ${py * 10}) rotate(${kat})`, class: 'pr ' + (c.u || 'a') + (c.g || 0) + (c.t ? ' tl' : '') + (c.bl ? ' bl' : '')});
        e.append(sv('ellipse', {rx: r * (kolo ? 9.6 : 5), ry: r * 9.6, class: 'sc'}), sv('ellipse', {rx: r * (kolo ? 6 : 2.8), ry: r * 6, class: 'lu'})); e._i = c.i; g.append(e);
      }
      svg.append(g);
    }
    for (const p of T.pola || []) for (const q of prost(p)) { const r = sv('rect', {x: q[0], y: q[1], width: q[2], height: q[3], rx: 34}); r._p = p; svp.append(r); }
    nap.textContent = ''; odn.textContent = ''; napisy = [];
    for (const d of T.podp) { const q = dodaj(d, 'nn ' + kolor(d.id), d.n || (D[d.id] || {}).n || d.id, true); q.id = d.id; q.n = d.n || (D[d.id] || {}).n || d.id; q.go = () => wskaz(d.id, 'napis'); }
    if (T.pola) for (const p of T.pola) { const q = dodaj({x: p.np[0], y: p.np[1], k: p.np[2] || 'l', c: [p.np[0] > 500 ? Math.max(...prost(p).map(r => r[0] + r[2])) : Math.min(...prost(p).map(r => r[0])), p.y + p.h / 2]}, 'po', p.n, true); q.p = 0; q.pole = p; q.go = () => otworzPole(p); }
    else for (const d of T.przej.filter(d => !o.jest || o.jest(d.t))) { const q = dodaj({...d, k: 's'}, 'pj', KIER[d.k] + ' ' + d.n, true); q.p = 0; q.b.title = 'Dalej na tablicy: ' + d.n; q.go = () => (at.naPrzejscie ? at.naPrzejscie(d) : otworz(d.t, d.id)); }
    for (const d of T.widoki) if (d.np) { const q = dodaj({x: d.np[0], y: d.np[1], k: d.np[2]}, 'wi', d.n); if (d.o) q.b.append(el('small', '', d.o)); q.p = 0; }
    for (const d of T.tlop) { const q = dodaj(d, 'tl', d.n); if (d.la) q.b.title = d.la; }
    pas.textContent = ''; if (!T.pola) for (const d of [...T.przej].sort((a, b) => 'glpd'.indexOf(a.k) - 'glpd'.indexOf(b.k))) if (!o.jest || o.jest(d.t)) { if ([...pas.children].some(b => b._t === d.t)) continue; const b = el('button', 'at2-cw pj', KIER[d.k] + ' ' + d.n); b.type = 'button'; b._t = d.t; b.title = 'Dalej na tablicy: ' + d.n; b.onclick = () => (at.naPrzejscie ? at.naPrzejscie(d) : otworz(d.t, d.id)); pas.append(b); } pas.scrollLeft = 0;
    wid.textContent = ''; if (T.widoki.length > 1) for (const d of T.widoki) { const b = el('button', 'at2-cw', d.n); b.type = 'button'; b.onclick = () => pokazWidok(d, true); wid.append(b); }
    tresc();
  }
  function dodaj(d, kl, tekst, przyc) {
    const b = el(przyc ? 'button' : 'div', 'at2-n ' + kl + ' ' + (d.k || 'l')); if (przyc) b.type = 'button'; b.append(el('span', '', nbsp(tekst))); nap.append(b);
    let l = null; if (d.c) { l = sv('g', {class: 'l ' + kl}); l.append(sv('path', {class: 'p0'}), sv('path', {class: 'p1'}), sv('circle', {r: 2.1})); odn.append(l); }
    const q = {d, b, l, p: d.p || 1, kl, dk: d.k || 'l'}; b._q = q; if (przyc) b.addEventListener('click', e => { if (!e.detail) q.go(); /* palec i mysz obsługuje pole: na napisie też można zacząć przesuwanie */ }); napisy.push(q); return q;
  }
  const kolor = i => { const c = czesci.find(c => c.id === i && !c.bl); return c ? c.u || 'a' : (D[i] || {}).ukl === 'o' || ksz.some(q => q.id === i) ? 'o' : 'a'; };
  const prost = p => p.oba ? [[p.x, p.y, p.w, p.h], [1000 - p.x - p.w, p.y, p.w, p.h]] : [[p.x, p.y, p.w, p.h]];
  const probki = q => { const r = []; let z = 0; for (let i = 2; i < q.length; i += 2) { const dx = q[i] - q[i - 2], dy = q[i + 1] - q[i - 1], l = Math.hypot(dx, dy); for (; z < l; z += 12) r.push(q[i - 2] + dx * z / l, q[i - 1] + dy * z / l); z -= l; } return r; };

  /* Treść podpisów naczyń: nazwa, numerek albo znak zapytania (sprawdzian). o.zakryj(id) = nazwa zasłonięta. */
  let numery = {};
  function tresc() {
    numery = {}; let n = 0; const poKolei = LISTA.map(q => q.id).filter(i => T && T.podp.some(p => p.id === i)); for (const i of poKolei) numery[i] = ++n;
    for (const q of napisy) if (q.id) {
      const zak = !!(o.zakryj && o.zakryj(q.id)), f = zak ? 'qz' : tryb === 'num' && !(wyb && wyb.id === q.id) ? 'num' : '', t = zak ? '?' : f ? String(numery[q.id]) : nbsp(q.n);
      if (q.f !== f || q.b.firstChild.textContent !== t) { q.b.classList.toggle('num', f === 'num'); q.b.classList.toggle('qz', f === 'qz'); q.b.firstChild.textContent = t; q.b.setAttribute('aria-label', f === 'qz' ? 'Odsłoń nazwę' : q.n); q.f = f; q.w = 0; }
    }
  }

  // ---------- kamera
  let ruch = 0, stoi = 0, anim = 0, wToku = null, polaH = 0, rowno = false;
  function maluj() {
    scena.style.transform = `translate(${x}px,${y}px) scale(${k})`;
    for (const q of napisy) {
      if (!q.wid) continue; const f = k / q.k0;      // w ruchu napis trzyma stałą odległość od swojego naczynia
      if (q.c && q.kl !== 'po') { q.sx = q.c[0] * k + x + (q.dx - q.c[0] * q.k0); q.sy = q.c[1] * k + y + (q.dy - q.c[1] * q.k0); } else { q.sx = q.dx * f + x; q.sy = q.dy * f + y; } stawiaj(q);
    }
  }
  function stawiaj(q) {
    q.b.style.transform = `translate(${Math.round(q.sx)}px,${Math.round(q.sy - q.h / 2)}px)`;
    if (!q.l) return; const tx = q.c[0] * k + x, ty = q.c[1] * k + y, lx = tx < q.sx ? q.sx - 3 : tx > q.sx + q.w ? q.sx + q.w + 3 : null;
    const wsr = lx == null && Math.abs(ty - q.sy) < q.h / 2 + 3; if (wsr !== !!q.wsr) { q.wsr = wsr; q.l.style.visibility = wsr ? 'hidden' : ''; } if (wsr) return; /* napis leży na swoim miejscu – odnośnik niepotrzebny */
    const ax = lx == null ? ogr(tx, q.sx + 6, q.sx + q.w - 6) : lx, ay = lx == null ? (ty < q.sy ? q.sy - q.h / 2 : q.sy + q.h / 2) : q.sy;
    const d = `M${ax.toFixed(1)} ${ay.toFixed(1)}L${tx.toFixed(1)} ${ty.toFixed(1)}`, [a, b, c] = q.l.children; a.setAttribute('d', d); b.setAttribute('d', d); c.setAttribute('cx', tx); c.setAttribute('cy', ty);
  }
  const prog = () => szczeg === 'all' ? 3 : k / kF >= 2.9 ? 3 : k / kF >= 1.6 ? 2 : 1;
  /* Dobór napisów: stała wielkość na ekranie, im bliżej tym więcej; ważniejsze pierwsze, nachodzące znikają. */
  function dobierz() {
    if (!T) return; const pr = prog(), zaj = [], blisko = pr > 1; for (const s of [svg, svw]) s.classList.toggle('blisko', blisko);
    if (T.pola) { const ys = T.pola.map(p => p.np[1]).sort((a, b) => a - b), od = Math.min(...ys.slice(1).map((v, i) => v - ys[i])); rowno = waski() && k <= kF * 1.15; const ph = Math.round(rowno ? ogr((H - 8) / T.pola.length - 4, 24, 46) : ogr(od * k - 3, 26, 40)); if (ph !== polaH) { polaH = ph; nap.style.setProperty('--po', ph + 'px'); for (const q of napisy) if (q.pole) q.w = 0; } }
    const dr = wyb && wyb.zbior, ga = wyb && wyb.galezie;
    const waga = q => (q.id && wyb && q.id === wyb.id ? -100 : dr && q.id && dr.has(q.id) ? -50 : q.id && q.id === pilne ? -40 : ga && q.id && ga.has(q.id) ? -30 : 0) + q.p * 2 + (q.kl === 'tl' ? 1 : 0);
    const os = []; for (const c of czesci) if (!c.t && !c.bl && (c.p || 1) < 3 && !(ukryte && ukryte.has(c.id))) for (let i = 0; i < c.pr2.length; i += 2) os.push([c.pr2[i] * k + x, c.pr2[i + 1] * k + y]);   // naczynia, na które napis nie wchodzi
    const wKadrze = c => { const a = c[0] * k + x, b = c[1] * k + y; return a >= 0 && a <= W && b >= 0 && b <= H - zasl.d; };
    const byl = new Set();                             // przy wybranym naczyniu: jeden podpis każdego id w kadrze
    for (const q of [...napisy].sort((a, b) => waga(a) - waga(b))) {
      const ak = !!(wyb && q.id === wyb.id), w0 = waga(q); if (ak !== q.ak) { q.ak = ak; q.w = 0; q.b.classList.toggle('akt', ak); }
      if (!q.w || q.fs !== waski()) { q.b.style.width = ''; const cs = getComputedStyle(q.b), sp = [...q.b.children].map(e => e.getBoundingClientRect().width); if (q.kl !== 'pj' && q.kl !== 'po' && !q.f) q.b.style.width = Math.ceil(Math.max(...sp) + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 1) + 'px'; q.w = q.b.offsetWidth; q.h = q.b.offsetHeight; q.fs = waski(); }
      const wazny = w0 < 0, maly = !!q.f; if (q.kl === 'pj' && waski()) { q.wid = false; q.b.classList.remove('w'); continue; } let ok = q.p <= pr + (maly ? 1 : 0) || wazny;
      if (q.id && ukryte && ukryte.has(q.id)) ok = false;
      if (wyb && !wazny && q.id && pr < 3 && !maly) ok = false;
      q.c = q.d.c; if (ok && wazny && q.c && !wKadrze(q.c)) { let nd = 1e9; for (const c of czesci) if (c.id === q.id && (!q.d.w || c.w === q.d.w)) for (let i = c.pr2.length > 12 ? 4 : 0; i < c.pr2.length; i += 2) { const t = [c.pr2[i], c.pr2[i + 1]], d = Math.hypot(t[0] * k + x - W / 2, t[1] * k + y - H / 2); if (d < nd && wKadrze(t)) { nd = d; q.c = t; } } }   // ważny podpis przechodzi na widoczny odcinek
      const cx = q.c && q.c[0] * k + x, cy = q.c && q.c[1] * k + y; if (ok && q.c && q.kl !== 'po' && !wKadrze(q.c)) ok = false;   // naczynie poza ekranem – nie podpisuj
      if (ok) {
        const X0 = q.d.x * k + x, Y0 = q.d.y * k + y, zw = q.dk === 'p' ? -q.w : q.dk === 's' ? -q.w / 2 : 0, proby = [[X0, Y0, zw]]; ok = false;
        if (q.kl === 'po' && rowno) proby[0] = [6, 4 + (H - 8) / T.pola.length * (T.pola.indexOf(q.pole) + .5), 0];   // telefon: przyciski okolic równo na całej wysokości pola
        else if (q.kl === 'po') { const wolne = q.d.x < 500 ? x : W - x - 1000 * k; if (q.d.x < 500 && x > 40) proby[0] = [Math.max(6, X0 - Math.min(wolne - 6, q.w * .8)), Y0, 0]; }
        else if (maly && q.d.c) { proby.length = 0; const kat = Math.atan2(Y0 - cy, X0 - cx); for (const m of [20, 34, 52]) for (const a of [0, .7, -.7, 1.5, -1.5, 2.4, -2.4, 3.14]) proby.push([cx + Math.cos(kat + a) * m, cy + Math.sin(kat + a) * m, -q.w / 2]); }
        else if (q.d.c && pr > 1) { const l = Math.hypot(X0 - cx, Y0 - cy); for (const m of [150, 84, 46]) if (l > m) { const u = m / l; proby.unshift([cx + (X0 - cx) * u, cy + (Y0 - cy) * u, X0 < cx ? -q.w : 0]); proby.splice(1, 0, [cx - (X0 - cx) * u, cy + (Y0 - cy) * u, X0 < cx ? 0 : -q.w]); } }   // po przybliżeniu napis podchodzi bliżej naczynia
        else if (q.d.c && q.dk !== 's') proby.push([X0, Y0, zw ? 0 : -q.w]);
        if (wazny && !ak && !maly && q.d.c) for (const m of [36, 60, 100]) for (const a of [-.4, .4, 2.75, -2.75, -1.2, 1.2, 1.95, -1.95]) proby.push([cx + Math.cos(a) * m, cy + Math.sin(a) * m, Math.cos(a) < 0 ? -q.w : 0]);
        if (ak && q.d.c) for (const m of [50, 90, 135]) for (const a of [-.5, .5, -2.6, 2.6, -1.57, 1.57]) proby.push([cx + Math.cos(a) * m, cy + Math.sin(a) * m, Math.cos(a) < -.1 ? -q.w : Math.cos(a) > .1 ? 0 : -q.w / 2]);
        for (let [bx, by, dx0] of proby) {
          if (q.d.c && !maly) { const b1 = ogr(by, q.h / 2 + 3, Math.max(q.h / 2 + 3, H - zasl.d - q.h / 2 - 3)); if (Math.abs(b1 - by) < 26) by = b1; }   // przy brzegu ekranu napis cofa się w kadr
          let dx = dx0; if (bx > -60 && bx < W + 60) dx = ogr(bx + dx0, 4, Math.max(4, W - q.w - 4)) - bx;
          if (Math.abs(dx - dx0) > (q.kl === 'tl' ? 30 : maly ? 4 : 140)) continue;
          if (dx0 !== zw && pr < 2 && !maly && !wazny && q.kl !== 'po' && bx + dx < x + 1000 * k && bx + dx + q.w > x) continue;   // odwrócony napis tylko poza tablicą
          const r = [bx + dx - 3, by - q.h / 2 - 1, bx + dx + q.w + 3, by + q.h / 2 + 1];
          if (r[0] < -1 || r[2] > W + 1 || r[3] < 0 || r[1] > H) continue;   // napis ucięty z boku jest nieczytelny – szukaj innego miejsca albo schowaj
          if (zaj.some(z => r[0] < z[2] && r[2] > z[0] && r[1] < z[3] && r[3] > z[1])) continue;
          if (zasl.d && r[3] > H - zasl.d) continue;
          if (q.p && (pr > 1 || !wazny || ak)) { let n = 0; for (const s of os) if (s[0] > r[0] && s[0] < r[2] && s[1] > r[1] && s[1] < r[3]) n++; if (n > (maly ? 1 : ak ? 6 : pr > 1 ? (bx === X0 ? 5 : wazny ? 2 : 1) : 9)) continue; }
          q.dx = bx + dx - x; q.dy = by - y; q.k0 = k; zaj.push(r); ok = true; break;
        }
      }
      if (ok && wyb && q.id && pr < 3) { if (byl.has(q.id + (q.d.w || '')) ) { zaj.pop(); ok = false; } else byl.add(q.id + (q.d.w || '')); }
      q.wid = ok; q.b.classList.toggle('w', ok); if (q.l) q.l.classList.toggle('w', ok);
    }
    maluj();
  }
  const spocznij = () => { clearTimeout(stoi); ruch = 0; scena.classList.remove('ruch'); dobierz(); if (at.naKamere) at.naKamere(); };
  function wRuchu() { if (!ruch) { ruch = 1; scena.classList.add('ruch'); najedz(null); } clearTimeout(stoi); stoi = setTimeout(spocznij, 140); }
  const kMax = () => kF * 9;
  function ustaw(nk, nx, ny, cicho) {
    k = ogr(nk, kF * .85, kMax()); const w = 1000 * k, h = T.h * k, mx = Math.min(80, W * .2) + 0, gd = zasl.d;
    x = w <= W ? (W - w) / 2 : ogr(nx, W - w - mx - zasl.p, mx + zasl.l); y = h <= H - gd ? Math.max(0, (H - gd - h) / 2) : ogr(ny, H - h - mx - gd, mx + zasl.g);
    if (!cicho) wRuchu(); maluj();
  }
  function lec(nk, nx, ny, ms) {
    cancelAnimationFrame(anim); cancelAnimationFrame(bezwl); wToku = null; if (spokojnie()) ms = 0; if (!ms) { ustaw(nk, nx, ny); dobierz(); return; }
    const k0 = k, cx0 = (W / 2 - x) / k, cy0 = (H / 2 - y) / k, cx1 = (W / 2 - nx) / nk, cy1 = (H / 2 - ny) / nk, t0 = performance.now();
    const f = t => { const u = ogr((t - t0) / ms, 0, 1), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, kk = k0 * Math.pow(nk / k0, e), cx = cx0 + (cx1 - cx0) * e, cy = cy0 + (cy1 - cy0) * e;
      ustaw(kk, W / 2 - cx * kk, H / 2 - cy * kk); if (u < 1) anim = requestAnimationFrame(f); else { wToku = null; spocznij(); } }; anim = requestAnimationFrame(f);
  }
  function skok(m, px, py) { px = px ?? W / 2; py = py ?? H / 2; const nk = ogr(k * m, kF * .85, kMax()); lec(nk, px - (px - x) * nk / k, py - (py - y) * nk / k, 220); }
  /* Wąski ekran: przejścia (i ujęcia, gdy nie ma powłoki) stoją w pasku pod ryciną – miejsce na nie jest zarezerwowane, nic nie leży na rysunku. */
  let pasek = true; function paski() { const w = waski(), p = w && pasek && pas.childNodes.length > 0, u = w && !o.powloka && wid.childNodes.length > 0; korzen.classList.toggle('waski', w); pas.classList.toggle('w', p); wid.style.bottom = u && p ? '44px' : ''; zasl.d = (p ? 44 : 0) + (u ? 52 : 0); }
  function wymiar() { W = pole.clientWidth || 1; H = pole.clientHeight || 1; if (T) paski(); const h = Math.max(80, H - zasl.d); kF = Math.min(W / 1000, h / T.h); if (waski() && !T.pola) kF = Math.min(W / 1000, Math.max(kF, 1.6 * h / T.h)); odn.setAttribute('viewBox', `0 0 ${W} ${H}`); }
  function dopasuj(plynnie) { wymiar(); lec(kF, (W - 1000 * kF) / 2, Math.max(0, (H - zasl.d - T.h * kF) / 2), plynnie ? 320 : 0); }
  /* Kadr na prostokąt [x0, y0, x1, y1] w jednostkach tablicy, z pominięciem miejsca pod przyciskami. */
  function przybliz(pud, maxZ, ms) {
    const [a, b, c, d] = pud, m = waski() ? 30 : 64, sw = W - zasl.l - zasl.p, sh = H - zasl.g - zasl.d, nk = ogr(Math.min((sw - 2 * m) / Math.max(1, c - a), (sh - 2 * Math.min(m, sh * .12)) / Math.max(1, d - b)), kF * .85, kF * (maxZ || (waski() ? 3.2 : 2.6)));
    lec(nk, zasl.l + sw / 2 - (a + c) / 2 * nk, zasl.g + sh / 2 - (b + d) / 2 * nk, ms ?? 420);
  }
  function pokazWidok(d, plynnie) { wymiar(); const m = waski() ? 0 : 20, h = H - zasl.d, nk = ogr(Math.min((W - 2 * m) / d.w, waski() ? 9 : (h - 2 * m) / d.h), kF, kMax()); lec(nk, W / 2 - (d.x + d.w / 2) * nk, d.h * nk > h ? -d.y * nk : h / 2 - (d.y + d.h / 2) * nk, plynnie ? 380 : 0); }
  /* telefon: tablica z kilkoma ujęciami otwiera się na pierwszym (podpisy czytelne od razu), ⤢ pokazuje całość */
  function startowy() { if (waski() && T.widoki.length > 1) pokazWidok(T.widoki[0], false); else dopasuj(false); }

  // ---------- palce, mysz, kółko
  const pal = new Map(); let start = null, slad = [], bezwl = 0, ostTap = null;
  const poz = e => { const r = pole.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  pole.addEventListener('pointerdown', e => { pole.classList.remove('klaw'); wToku = null;
    if (e.button > 0 || e.target.closest('.at2-wid,.at2-pas')) return; cancelAnimationFrame(anim); cancelAnimationFrame(bezwl); const b = e.target.closest('.at2-n'); try { pole.setPointerCapture(e.pointerId); } catch (_) { /* palec już puszczony */ }
    pal.set(e.pointerId, poz(e)); nowy(); if (pal.size === 1) { start.tap = true; start.t = performance.now(); start.cel = b && b._q && b._q.go ? b._q : null; }
  });
  function nowy() { const p = [...pal.values()]; start = p.length ? {p: p.map(q => [...q]), k, x, y, tap: false} : null; slad = []; }
  pole.addEventListener('pointermove', e => {
    if (!pal.has(e.pointerId)) { if (e.pointerType === 'mouse' && !ruch) mysz(e); return; }
    pal.set(e.pointerId, poz(e)); const p = [...pal.values()], s = start;
    if (p.length === 1) {
      const dx = p[0][0] - s.p[0][0], dy = p[0][1] - s.p[0][1]; if (s.tap && Math.hypot(dx, dy) < 7) return; if (s.tap) { s.tap = false; s.p[0] = [...p[0]]; pole.classList.add('ciag'); return; }
      slad.push([performance.now(), ...p[0]]); if (slad.length > 6) slad.shift(); ustaw(k, s.x + dx, s.y + dy);
    } else {
      const d0 = Math.hypot(s.p[0][0] - s.p[1][0], s.p[0][1] - s.p[1][1]), d1 = Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]), nk = ogr(s.k * d1 / Math.max(20, d0), kF * .85, kMax()), ax = (s.p[0][0] + s.p[1][0]) / 2, ay = (s.p[0][1] + s.p[1][1]) / 2, bx = (p[0][0] + p[1][0]) / 2, by = (p[0][1] + p[1][1]) / 2;
      ustaw(nk, bx - (ax - s.x) * nk / s.k, by - (ay - s.y) * nk / s.k);
    }
  });
  const koniec = e => {
    if (!pal.has(e.pointerId)) return; const p = pal.get(e.pointerId), s = start; pal.delete(e.pointerId); pole.classList.remove('ciag');
    if (s.tap && !pal.size && e.type === 'pointerup' && performance.now() - s.t < 700) stuk(p, s.cel, e.pointerType);
    else if (!pal.size && slad.length > 2) rzut();
    nowy();
  };
  function rzut() {
    const a = slad[0], b = slad[slad.length - 1], dt = Math.max(1, b[0] - a[0]); if (performance.now() - b[0] > 60 || spokojnie()) return;
    let vx = (b[1] - a[1]) / dt, vy = (b[2] - a[2]) / dt, t0 = performance.now();
    const f = t => { const d = Math.min(40, Math.max(0, t - t0)); t0 = t; ustaw(k, x + vx * d, y + vy * d); const m = Math.pow(.994, d); vx *= m; vy *= m; if (Math.hypot(vx, vy) > .03) bezwl = requestAnimationFrame(f); }; bezwl = requestAnimationFrame(f);
  }
  /* Stuknięcie: napis → jego naczynie; naczynie; pole okolicy; puste miejsce zdejmuje wybór; dwa szybkie stuknięcia przybliżają. */
  function stuk(p, cel, typ) {
    const t = performance.now(), dbl = ostTap && t - ostTap.t < 320 && Math.hypot(p[0] - ostTap.p[0], p[1] - ostTap.p[1]) < 30; ostTap = dbl ? null : {t, p};
    if (dbl && !cel && !(stos && ksz.length && stos.L.length > 1)) return skok(2, ...p);
    if (!cel && (tryb === 'num' || o.zakryj)) { let nd = 20; for (const q of napisy) if (q.wid && q.f) { const d = Math.hypot(q.sx + q.w / 2 - p[0], q.sy - p[1]); if (d < nd) { nd = d; cel = q; } } }
    if (cel) return cel.go();
    const tol = typ === 'mouse' ? 12 : 16, cn = trafN(...p, tol), i = cn ? cn.id : ksz.length ? glebiej(...p, tol) : null; if (cn) stos = null; if (i) return wskaz(i, 'rycina', p);
    const f = poleW(...p); if (f) return otworzPole(f); if (wyb) wybierz(null);
  }
  pole.addEventListener('pointerup', koniec); pole.addEventListener('pointercancel', koniec); pole.addEventListener('contextmenu', e => { if (e.pointerType !== 'mouse') e.preventDefault(); });
  pole.addEventListener('pointerleave', () => najedz(null));
  pole.addEventListener('wheel', e => { e.preventDefault(); wToku = null; cancelAnimationFrame(anim); cancelAnimationFrame(bezwl); const [px, py] = poz(e), m = Math.exp(-ogr(e.deltaY * (e.deltaMode ? 30 : 1), -120, 120) * (e.ctrlKey ? .010 : .0022)), nk = ogr(k * m, kF * .85, kMax()); ustaw(nk, px - (px - x) * nk / k, py - (py - y) * nk / k); }, {passive: false});

  function mysz(e) {
    const b = e.target.closest('.at2-n'), p = poz(e), i = b && b._q ? b._q.id || null : traf(...p), f = !i && !(b && b._q && b._q.go && !b._q.pole) ? (b && b._q && b._q.pole) || poleW(...p) : null;
    pole.classList.toggle('nad', !!(i || f || (b && b._q && b._q.go))); for (const r of svp.children) r.classList.toggle('w', !!f && r._p === f); najedz(i, p);
  }
  /* Najechanie: cienka poświata i nazwa przy wskaźniku (gdy naczynie nie ma podpisu na ekranie). */
  function najedz(id, p, cicho) {
    if (id && !czesci.some(c => c.id === id && !c.bl) && !ksztDla(id).length) id = null;
    if (id !== nad) { nad = id; svh.textContent = ''; if (id) for (const c of ksztDla(id)) svh.append(obrysK(c)); if (id) for (const c of czesci) if (c.id === id && c.L && !c.bl) svh.append(sv('path', {d: kawalek(c.os, 1e9), 'stroke-width': Math.max(c.r[0] * 2 + 5, 7)})); if (!cicho && at.naNajazd) at.naNajazd(id); }
    const opis = id && p && !napisy.some(q => q.id === id && q.wid && !q.f); dym.classList.toggle('w', !!opis);
    if (opis) { dym.textContent = o.zakryj && o.zakryj(id) ? '?' : D[id].n; const w = dym.offsetWidth; dym.style.transform = `translate(${Math.round(ogr(p[0] + 14, 4, W - w - 4))}px,${Math.round(Math.max(4, p[1] - 34))}px)`; }
  }
  const poleW = (px, py) => { const ux = (px - x) / k, uy = (py - y) / k; return (T.pola || []).find(p => prost(p).some(q => ux >= q[0] && ux <= q[0] + q[2] && uy >= q[1] && uy <= q[1] + q[3])) || null; };
  const otworzPole = p => (at.naPole ? at.naPole(p) : otworz(p.t));

  /* Naczynie pod palcem: pole dotyku min. 24 px; wygrywa najbliższe, przy remisie cieńsze, potem bliższe patrzącemu. */
  function traf(px, py, tol) { const c = trafN(px, py, tol); return c ? c.id : ksz.length ? obszarW(px, py, tol) : null; }
  function trafN(px, py, tol) {
    tol = tol || 12; const ux = (px - x) / k, uy = (py - y) / k, t = tol / k, bl = svg.classList.contains('blisko'); let naj = null, nw = 1e9;
    for (const c of czesci) {
      if (c.bl || (c.p > 2 && !bl) || (ukryte && ukryte.has(c.id))) continue; const r = c.r[0]; let d = odl(c.os, ux, uy);
      if (c.pl && d > r && c.pl.some(p => wPolu(p, ux, uy))) d = Math.min(d, r + t * .5);      // splot: całe pole siatki
      if (d > Math.max(t, r)) continue; const w = Math.max(0, d - r) * 10 + r * .6 - c.z * .15 + (c.t ? 6 : 0); if (w < nw) { nw = w; naj = c; }
    }
    return naj;
  }
  function odl(q, ux, uy) { let d = 1e9; for (let i = 0; i + 3 < q.length; i += 2) { const ax = q[i], ay = q[i + 1], bx = q[i + 2] - ax, by = q[i + 3] - ay, u = ogr(((ux - ax) * bx + (uy - ay) * by) / (bx * bx + by * by || 1), 0, 1), e = Math.hypot(ux - ax - bx * u, uy - ay - by * u); if (e < d) d = e; } return d; }
  const wPolu = (p, ux, uy) => { let w = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if ((p[i + 1] > uy) !== (p[j + 1] > uy) && ux < (p[j] - p[i]) * (uy - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) w = !w; return w; };
  /* Obszary, linie i punkty: punkt > linia (najbliższe), potem stos obszarów od zewnętrznego do najgłębszego. Pierwsze dotknięcie – najgłębszy, który na ekranie
     ma co najmniej ok. 70 px; ponowne dotknięcie tego samego miejsca – poziom głębiej, po ostatnim od nowa. */
  const pt2 = el('canvas').getContext('2d'), wSc = (c, ux, uy) => pt2.isPointInPath(c.sc, ux * 10, uy * 10, 'evenodd');
  function stosW(px, py, tol) {
    tol = tol || 12; const ux = (px - x) / k, uy = (py - y) / k, t = tol / k, pr = prog(), S = []; let naj = null, nd = 1e9;
    for (const c of ksz) { if ((c.p || 1) > pr + 1 || (ukryte && ukryte.has(c.id))) continue; if (c.rodz === 'p') { const d = Math.hypot(ux - c.x, uy - c.y) - (c.r || 5); if (d < t * .8 && d < nd) { nd = d; naj = c; } } }
    if (!naj) for (const c of ksz) if (c.rodz === 'l' && !((c.p || 1) > pr + 1 || (ukryte && ukryte.has(c.id)))) { const d = odl(c.os, ux, uy); if (d < t * .7 && d < nd) { nd = d; naj = c; } }
    const O = ksz.filter(c => c.rodz === 'o' && !(ukryte && ukryte.has(c.id)) && ux > c.b[0] - t && ux < c.b[2] + t && uy > c.b[1] - t && uy < c.b[3] + t); let w = O.filter(c => wSc(c, ux, uy));
    if (!w.length && !naj) { pt2.lineWidth = t * 1.1 * 10; w = O.filter(c => pt2.isPointInStroke(c.sc, ux * 10, uy * 10)).sort((a, b) => a.a - b.a).slice(0, 1); }   // tuż obok małej struktury
    const gl = c => { let n = 0; for (let i = c.id; D[i] && D[i].p; i = D[i].p) n++; return n; }, zz = Math.max(...w.map(c => c.z));
    w = w.filter(c => c.z === zz || w.some(q => q.z === zz && przodek(c.id, q.id)) || c.a > 0).sort((a, b) => (przodek(a.id, b.id) ? -1 : przodek(b.id, a.id) ? 1 : 0) || (a.z - b.z) || (b.a - a.a) || gl(a) - gl(b));
    for (const c of w) if (!S.some(q => q.id === c.id)) S.push(c); return {S, naj};
  }
  const przodek = (a, b) => { for (let i = D[b] && D[b].p; i && D[i]; i = D[i].p) if (i === a) return true; return false; };
  function obszarW(px, py, tol) { const {S, naj} = stosW(px, py, tol); if (naj) return naj.id; if (!S.length) return null; let i = S.length - 1; const duzy = c => Math.min(c.b[2] - c.b[0], c.b[3] - c.b[1]) * k; while (i > 0 && (duzy(S[i]) < 38 || Math.max(c2(S[i]), duzy(S[i])) < 70) && !wSam(S, i)) i--; return S[i].id; }
  const c2 = c => Math.max(c.b[2] - c.b[0], c.b[3] - c.b[1]) * k, wSam = (S, i) => !przodek(S[i - 1].id, S[i].id);
  /* Kolejne dotknięcie tego samego miejsca: następny poziom stosu. */
  function glebiej(px, py, tol) {
    const {S, naj} = stosW(px, py, tol), ux = (px - x) / k, uy = (py - y) / k, L = [...S.map(c => c.id)]; if (naj && !L.includes(naj.id)) L.push(naj.id); const pierw = obszarW(px, py, tol); if (!L.length) { stos = null; return null; }
    const j = wyb ? L.indexOf(wyb.id) : -1, tu = stos && Math.hypot(stos.ux - ux, stos.uy - uy) * k < 22 && j >= 0, id = tu ? L[(j + 1) % L.length] : pierw; stos = {ux, uy, L}; return id;
  }

  // ---------- wybór i droga krwi
  /* Wskazanie na rycinie albo w napisie; at.naCel może je przejąć (sprawdzian). */
  function wskaz(id, skad, p) { if (at.naCel && at.naCel(id, skad)) return; wybierz(id, {kadr: 'dosun', punktU: p && [(p[0] - x) / k, (p[1] - y) / k], tu: true}); }
  /* Węzły bez własnego rysunku: grupa → naczynie, od którego odchodzi; komora serca → pierwsza gałąź. */
  function cel(id) { let n = D[id]; if (!n) return null; if (n.grupa) n = n.rp && D[n.rp].nacz ? D[n.rp] : D[n.c[0]]; else if (n.typ === 'serce' && !(T && T.nacz.some(c => c.id === id))) n = D[n.dz[0]]; return n && n.id; }
  /* struktura bez własnego kształtu = suma części wskazanych przez rysownika (zest) albo narysowanych dzieci */
  const skladniki = id => (T && T.zest && T.zest[id]) || (D[id] && D[id].ukl === 'o' ? D[id].c : []);
  function ksztDla(id, gl) { let m = ksz.filter(c => c.id === id); if (!m.length && !czesci.some(c => c.id === id && !c.bl) && (gl || 0) < 7) m = skladniki(id).flatMap(i => ksztDla(i, (gl || 0) + 1)); return m; }
  const czesciDla = (id, gl) => { let m = czesci.filter(c => c.id === id && !c.t && !c.bl); if (!m.length) m = czesci.filter(c => c.id === id && !c.bl); if (!m.length && !ksz.some(c => c.id === id) && (+gl || 0) < 7) m = skladniki(id).flatMap(i => czesciDla(i, (+gl || 0) + 1)); if (!m.length && D[id] && D[id].tworza) m = czesci.filter(c => D[id].tworza.includes(c.id)); return m; };
  const naTablicy = (id, t) => czesci.some(c => c.id === id && !c.bl && (t || !c.t)) || (ksz.length || (D[id] || {}).ukl === 'o' ? !!(ksztDla(id).length || czesciDla(id).length) : false) || !!(D[id] && D[id].tworza && czesci.some(c => D[id].tworza.includes(c.id)));
  function dokad(id) { const g = gdzie(id), ix = (o.indeks && o.indeks[id]) || []; if (T && !(uklad && T.uklad !== uklad) && naTablicy(id) && (T.id === g || !/calosc$/.test(T.id))) return T.id; if (g && (!o.indeks || !Object.keys(o.indeks).length || !D[id].nacz || ix.includes(g))) return g; return ix.find(t => !/calosc$/.test(t)) || (T && naTablicy(id, true) ? T.id : ix[0]) || g; }
  /* op.kadr: 'pokaz' (domyślnie – kadr na naczynie, jeśli go nie widać dobrze), 'zawsze', 'dosun' (tylko tyle, by było widać), 'nic'; op.tu – bez zmiany tablicy */
  async function wybierz(id, op) {
    op = op || {}; if (id) { id = cel(id); if (!id) return false; }
    if (id && !(op.tu && naTablicy(id, true))) { const t = dokad(id); if (t && inna(t) && await otworz(t, null, {id, cicho: true})) op = {...op, kadr: 'zawsze', ms: 520}; }
    zaznacz(id); if (T) dopiszNapisy(id); if (at.naWybor) at.naWybor(id, op); if (!T) return true; tresc(); wymiarZmiana(); dobierz(); if (id) kadruj(op.kadr || 'pokaz', op); return true;
  }
  function zaznacz(id) {
    svw.textContent = ''; svo.textContent = ''; if (id) { const K = ksztDla(id); if (K.length) { const m = sv('mask', {id: 'at2-dz'}), O = K.filter(c => c.rodz === 'o'); m.append(sv('rect', {x: -2000, y: -2000, width: 5000, height: 6000, fill: '#fff'}), ...O.map(c => sv('path', {d: c.d, transform: 'scale(.1)', 'fill-rule': 'evenodd', fill: '#000'}))); svo.append(m, sv('rect', {x: -2000, y: -2000, width: 5000, height: 6000, class: 'mg', mask: 'url(#at2-dz)'}), ...K.map(c => obrysK(c, 'pod')), ...K.map(c => obrysK(c))); } } svg.classList.toggle('wyb', !!id); mgla.classList.toggle('w', !!id && !svo.childNodes.length); svk.classList.toggle('wyb', !!id); if (!id) { wyb = null; return; }
    const doi = new Map();                             // część → do którego miejsca osi płynie nią krew
    const idz = c => { let q = c; const byl = new Set([c.i]); while (q.od) { const [i, s] = q.od, r = czesci[i]; if (byl.has(i)) break; byl.add(i); if (r.id !== id) doi.set(i, Math.max(doi.get(i) || 0, s)); q = r; } };
    const moje = czesciDla(id), mi = new Set(moje.map(c => c.i)); moje.forEach(idz); for (const i of mi) doi.delete(i); const zbior = new Set([id]), galezie = new Set((D[id] || {dz: []}).dz), zywe = new Set(czesci.filter(c => !c.t).map(c => c.id));
    const G = sv('g', {class: 'at2-droga'}), G2 = sv('g', {class: 'at2-droga'}), Gg = sv('g', {class: 'gal'}); svw.append(G);
    for (const [i, s] of doi) { const c = czesci[i]; zbior.add(c.id); G.append(sv('path', {d: kawalek(c.os, s), class: 'blask', 'stroke-width': c.r[0] * 2 + 9})); G2.append(sv('path', {d: kawalek(c.os, s), class: 'nurt'})); }
    for (const c of moje) G.append(sv('path', {d: kawalek(c.os, 1e9), class: 'blask ak', 'stroke-width': c.r[0] * 2 + (c.p > 2 ? 6 : 13)}));
    // kopia wybranego naczynia i jego drogi nad przygaszoną resztą – w tej samej kolejności rysowania; gałęzie lekko widoczne
    const jest = new Set([...mi, ...doi.keys()]); for (const g of svg.children) { const h = sv('g', {transform: 'scale(.1)'}), hg = sv('g', {transform: 'scale(.1)'}); for (const e of g.children) if (jest.has(e._i)) h.append(e.cloneNode(true)); else if (galezie.has(czesci[e._i].id) && (!czesci[e._i].t || !zywe.has(czesci[e._i].id))) hg.append(e.cloneNode(true)); if (hg.childNodes.length) Gg.append(hg); if (h.childNodes.length) svw.append(h); }
    if (Gg.childNodes.length) G.before(Gg); svw.append(G2); wyb = {id, zbior, galezie, czesci: moje};
  }
  /* Obrys obszaru, linii albo punktu do podświetlenia. */
  function obrysK(c, kl) { return c.rodz === 'o' ? sv('path', {d: c.d, transform: 'scale(.1)', 'fill-rule': 'evenodd', class: 'ks ' + (kl || 'na')}) : c.rodz === 'l' ? sv('path', {d: kawalek(c.os, 1e9), class: 'kl ' + (kl || 'na')}) : sv('circle', {cx: c.x, cy: c.y, r: c.r || 6, class: 'kp ' + (kl || 'na')}); }
  /* Wybrane naczynie i jego gałęzie, które na tej tablicy nie mają podpisu od rysownika, dostają go na czas wyboru. */
  function dopiszNapisy(id) {
    for (const q of napisy) if (q.auto) { q.b.remove(); if (q.l) q.l.remove(); } napisy = napisy.filter(q => !q.auto); if (!id) return;
    for (const i of [id, ...(D[id] || {dz: []}).dz]) {
      if (T.podp.some(p => p.id === i)) continue; const m = czesciDla(i).filter(c => c.id === i && c.L > 14); if (!m.length) { const g = ksztDla(i).filter(c => i === id || c.id === i).map(jakos)[0]; if (!g) continue; const p = [g.os[g.os.length - 2], g.os[g.os.length - 1]], pr = p[0] > 500, q = dodaj({x: pr ? Math.min(960, g.os[2] + 30 || p[0] + 40) : Math.max(40, g.os[0] - 30), y: p[1], k: pr ? 'l' : 'p', c: p, w: g.w, p: 1}, 'nn o', D[i].n, true); q.id = i; q.n = D[i].n; q.auto = 1; q.go = () => wskaz(i, 'napis'); continue; } const c = m.reduce((a, b) => (b.L > a.L ? b : a)), j = Math.max(1, Math.floor(c.os.length / 2 * .6)) * 2, p = [c.os[Math.min(j, c.os.length - 2)], c.os[Math.min(j + 1, c.os.length - 1)]];
      const q = dodaj({x: p[0] + (p[0] < 500 ? -40 : 40), y: p[1], k: p[0] < 500 ? 'p' : 'l', c: p, w: c.w, p: 1}, 'nn ' + (c.u || 'a'), D[i].n, true); q.id = i; q.n = D[i].n; q.auto = 1; q.go = () => wskaz(i, 'napis');
    }
  }
  /* Prostokąt wybranego naczynia w tym ujęciu, które teraz widać (a gdy żadnego – w pierwszym). */
  function pudlo(id, jeszcze) {
    let m = [id, ...(jeszcze || [])].flatMap(i => [...czesciDla(i), ...ksztDla(i).map(jakos)]); if (!m.length) return null; const gl = m.filter(c => (c.p || 1) < 3); if (gl.length) m = gl; const uj = [...new Set(m.map(c => c.w))], wsp = c => { let n = 0; for (let i = 0; i < c.os.length; i += 2) { const px = c.os[i] * k + x, py = c.os[i + 1] * k + y; if (px > 0 && px < W && py > 0 && py < H) n++; } return n; };
    let w = uj[0]; if (uj.length > 1 && k > kF * 1.15) { let nn = 0; for (const u of uj) { const n = m.filter(c => c.w === u).reduce((s, c) => s + wsp(c), 0); if (n > nn) { nn = n; w = u; } } }
    let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const q of m) if (q.w === w) for (let i = 0; i < q.os.length; i += 2) { a = Math.min(a, q.os[i] - q.r[0]); c = Math.max(c, q.os[i] + q.r[0]); b = Math.min(b, q.os[i + 1] - q.r[0]); d = Math.max(d, q.os[i + 1] + q.r[0]); }
    return [a, b, c, d];
  }
  const jakos = c => c.rodz === 'o' ? {w: c.w, p: c.p, os: [c.b[0], c.b[1], c.b[2], c.b[1], c.b[2], c.b[3], c.b[0], c.b[3], (c.b[0] + c.b[2]) / 2, (c.b[1] + c.b[3]) / 2], r: [0, 0]} : c.rodz === 'l' ? {w: c.w, p: c.p, os: c.os, r: [3, 3]} : {w: c.w, p: c.p, os: [c.x, c.y], r: [c.r || 6, 0]};
  function kadruj(jak, op) {
    if (jak === 'nic' || !wyb) return; const p = pudlo(wyb.id); if (!p) return; const m = 14, s = [zasl.l + m, zasl.g + m, W - zasl.p - m, H - zasl.d - m], e = [p[0] * k + x, p[1] * k + y, p[2] * k + x, p[3] * k + y], cale = e[0] >= s[0] && e[1] >= s[1] && e[2] <= s[2] && e[3] <= s[3], duze = Math.max((e[2] - e[0]) / (s[2] - s[0]), (e[3] - e[1]) / (s[3] - s[1]));
    if (jak === 'dosun') {                             // stuknięcie w rycinę: nie skacz; przesuń tylko, gdy dotknięte miejsce uciekło pod brzeg
      if (cale) return; const t = op && op.punktU, q = t || najblizszy(s); if (!q) return przybliz(p); const qx = q[0] * k + x, qy = q[1] * k + y, nx = ogr(qx, s[0] + 24, s[2] - 24), ny = ogr(qy, s[1] + 24, s[3] - 24); if (nx !== qx || ny !== qy) lec(k, x + nx - qx, y + ny - qy, 260); return;
    }
    if (jak === 'pokaz' && cale && duze > .3) return;
    const kon = performance.now() + ((op && op.ms) || 420), lot = ms => { przybliz(p, null, ms); wToku = () => lot(Math.max(0, kon - performance.now())); }; lot((op && op.ms) || 420);
  }
  function najblizszy(s) { const mx = (s[0] + s[2]) / 2, my = (s[1] + s[3]) / 2; let n = 1e9, r = null; for (const c of [...wyb.czesci, ...ksztDla(wyb.id).map(jakos)]) for (let i = 0; i < c.os.length; i += 2) { const d = Math.hypot(c.os[i] * k + x - mx, c.os[i + 1] * k + y - my); if (d < n) { n = d; r = [c.os[i], c.os[i + 1]]; } } return r; }
  function kawalek(q, s) { let d = `M${q[0]} ${q[1]}`, l = 0; for (let i = 2; i < q.length; i += 2) { const e = Math.hypot(q[i] - q[i - 2], q[i + 1] - q[i - 1]); if (l + e >= s) { const u = (s - l) / (e || 1); return d + `L${(q[i - 2] + (q[i] - q[i - 2]) * u).toFixed(1)} ${(q[i - 1] + (q[i + 1] - q[i - 1]) * u).toFixed(1)}`; } l += e; d += `L${q[i]} ${q[i + 1]}`; } return d; }

  /* Zmiana rozmiaru pola (opis się otworzył, obrót telefonu): środek widoku zostaje, a wybrane naczynie wraca w kadr. */
  function wymiarZmiana() {
    if (!T) return false; const w0 = W, h0 = H, d0 = kF, zd0 = zasl.d, ca = k <= kF * 1.02, cx = (w0 / 2 - x) / k, cy = (h0 / 2 - y) / k; wymiar(); if (W === w0 && H === h0 && kF === d0 && zasl.d === zd0) return false;
    const leci = wToku; cancelAnimationFrame(anim); if (leci) { leci(); return true; } if (ca) ustaw(kF, 0, 0, true); else ustaw(Math.max(k, kF * .85), W / 2 - cx * k, H / 2 - cy * k, true); return true;
  }
  if (window.ResizeObserver) new ResizeObserver(() => { if (T && pole.clientWidth && pole.clientHeight && (pole.clientWidth !== W || pole.clientHeight !== H) && wymiarZmiana()) { dobierz(); if (wyb) kadruj('dosun'); } }).observe(pole);

  // ---------- klawiatura: chodzenie po drzewie
  const rodzenstwo = id => { const r = D[id] && D[id].rp && D[D[id].rp]; return r && r.dz.includes(id) ? r.dz : [id]; };
  const sasiad = (id, d) => { const r = rodzenstwo(id), i = r.indexOf(id); return i < 0 ? null : r[i + d] || null; };
  pole.addEventListener('keydown', e => { pole.classList.add('klaw');
    const id = wyb && wyb.id, d = id && D[id]; let c = null;
    if (e.key.startsWith('Arrow') && e.shiftKey) { const s = 90, v = {ArrowUp: [0, s], ArrowDown: [0, -s], ArrowLeft: [s, 0], ArrowRight: [-s, 0]}[e.key]; e.preventDefault(); return lec(k, x + v[0], y + v[1], 160); }
    if (e.key === 'ArrowUp') c = d ? d.rp : null; else if (e.key === 'ArrowDown') c = d ? d.dz[0] : (czesci.find(q => !q.t) || {}).id; else if (e.key === 'ArrowLeft') c = id && sasiad(id, -1); else if (e.key === 'ArrowRight') c = id && sasiad(id, 1);
    else if (e.key === 'Escape' && !o.powloka) return wybierz(null); else if (e.key === '+' || e.key === '=') return skok(1.4); else if (e.key === '-' || e.key === '_') return skok(1 / 1.4); else if (e.key === '0') return dopasuj(true); else return;
    e.preventDefault(); if (c && D[c]) wybierz(c);
  });

  // ---------- otwieranie tablic
  const pamiec = new Map();                            // wczytane tablice (dane + mały podkład)
  const klucz = t => t + (uklad ? ':' + uklad : ''), inna = t => !T || T.id !== t || !!(uklad && T.uklad !== uklad);
  function wczytaj(tid) {
    const kl = klucz(tid); if (!pamiec.has(kl)) pamiec.set(kl, Promise.resolve().then(() => o.tablica(tid)).then(j => { if (!j) throw 0; const i = new Image(); i.src = o.obraz(j.tlo[0]); return {j, i, got: i.decode ? i.decode().catch(() => {}) : Promise.resolve()}; }).catch(() => { pamiec.delete(kl); return null; }));
    return pamiec.get(kl);
  }
  let zad = 0;
  async function otworz(tid, id, op) {
    op = op || {}; const z = ++zad; if (inna(tid)) {
      korzen.classList.add('czeka'); const w = await wczytaj(tid); if (w) await Promise.race([w.got, new Promise(r => setTimeout(r, 900))]); if (z !== zad) return false; korzen.classList.remove('czeka');
      if (!w) { if (at.brakTablicy) at.brakTablicy(tid, op.id || id); return false; }
      cancelAnimationFrame(anim); cancelAnimationFrame(bezwl); const byla = !!T, taSama = T && T.id === tid && T.h === w.j.h, kam0 = taSama && op.zostaw ? [k, x, y] : null; T = w.j; nr++; wyb = null; nad = null; ukryte = null; pilne = null; svg.classList.remove('wyb'); mgla.classList.remove('w'); buduj(taSama ? null : w.i.cloneNode()); korzen.dataset.tablica = tid; if (uklad) korzen.dataset.uklad = uklad;
      if (byla && !taSama && !spokojnie()) { scena.classList.remove('nowa'); void scena.offsetWidth; scena.classList.add('nowa'); }
      if (!o.powloka) { const g = korzen.querySelector('.at2-okr'); g.textContent = ''; g.append(el('span', 'at2-tyt', T.n), el('span', 'at2-pod', T.skad || '')); }
      if (at.naTablice) at.naTablice(tid, op); wymiar(); if (kam0) { ustaw(...kam0, true); dobierz(); if (at.naKamere) at.naKamere(); } else startowy(); wyprzedz();
    } else if (!id && !op.cicho) { if (wyb) await wybierz(null); startowy(); }
    if (id) await wybierz(id, {kadr: 'zawsze'}); return true;
  }
  /* Sąsiednie tablice (przejścia) wczytują się z wyprzedzeniem, gdy nic się nie dzieje. */
  let wypT = 0; function wyprzedz() { clearTimeout(wypT); const c = navigator.connection; if (!o.powloka || (c && c.saveData)) return; const L = [...new Set([...T.przej.map(p => p.t)])].slice(0, 4), t = T.id; wypT = setTimeout(() => { if (T.id === t) L.forEach(wczytaj); }, 1200); }

  const at = {
    D, pokazWidok, otworz, wybierz, dopasuj, przybliz, skok, droga, gdzie, dokad, cel, sasiad, rodzenstwo, get uklad() { return uklad; }, set uklad(v) { uklad = v; stos = null; }, set pasek(v) { pasek = v; }, najedz, tresc, dobierz, pole, zasl, naTablicy, wczytaj, kadruj, kadrGalezi: id => { const p = pudlo(id, D[id].dz); if (p) przybliz(p); }, lec: (z, cx, cy, ms) => { const nk = kF * z; lec(nk, W / 2 - cx * nk, H / 2 - cy * nk, ms); },
    get tablica() { return T; }, get wybrane() { return wyb && wyb.id; }, get numery() { return numery; }, get stos() { return stos && stos.L; }, get ksztalty() { return ksz; }, ksztDla, czesciDla, get czesci() { return czesci; }, get kamera() { return {k, x, y, kF, W, H}; },
    get tryb() { return tryb; }, set tryb(v) { tryb = v; if (T) { tresc(); dobierz(); } }, set pilne(id) { pilne = id; }, set szczeg(v) { szczeg = v; if (T) dobierz(); },
    /* zbiór naczyń schowanych („Zwiń”, zwinięte gałęzie) albo null */
    ukryj(z) { ukryte = z && z.size ? z : null; for (const g of svg.children) for (const e of g.children) e.classList.toggle('uk', !!ukryte && ukryte.has(czesci[e._i].id)); if (T) dobierz(); },
    odswiez() { if (T && wymiarZmiana()) { dobierz(); if (wyb) kadruj('dosun'); } }, waski,
    /* czcionki doczytane po otwarciu: zmierz napisy od nowa */
    zmierz() { for (const q of napisy) q.w = 0; if (T) dobierz(); },
    stoj() { cancelAnimationFrame(anim); cancelAnimationFrame(bezwl); pal.clear(); start = null; },
    naWybor: null, naTablice: null, naPrzejscie: null, naPole: null, naNajazd: null, naKamere: null, naCel: null, brakTablicy: null,
    _t: {srodek: c => { if (c.rodz === 'p') return [c.x, c.y]; if (c.rodz === 'l') { const i = Math.floor(c.os.length / 4) * 2; return [c.os[i], c.os[i + 1]]; } let n = null, d0 = -1; for (let i = 0; i < 20; i++) for (let j = 0; j < 20; j++) { const q = [c.b[0] + (c.b[2] - c.b[0]) * (i + .5) / 20, c.b[1] + (c.b[3] - c.b[1]) * (j + .5) / 20]; if (!wSc(c, ...q)) continue; let d = 1e9; for (let a = 0; a < 8; a++) { let r = 1; while (r < 200 && wSc(c, q[0] + Math.cos(a * .785) * r, q[1] + Math.sin(a * .785) * r)) r *= 1.5; d = Math.min(d, r); } if (d > d0) { d0 = d; n = q; } } return n || [c.b[0], c.b[1]]; }, stosMa: id => ksz.filter(c => c.id === id).some(c => { const P = []; if (c.rodz === 'p') P.push([c.x, c.y]); else if (c.rodz === 'l') for (let i = 0; i < c.os.length; i += 2) P.push([c.os[i], c.os[i + 1]]); else for (let i = 0; i < 14; i++) for (let j = 0; j < 14; j++) { const q = [c.b[0] + (c.b[2] - c.b[0]) * (i + .5) / 14, c.b[1] + (c.b[3] - c.b[1]) * (j + .5) / 14]; if (wSc(c, ...q)) P.push(q); }
      return P.some(q => { const px = q[0] * k + x, py = q[1] * k + y; if (trafN(px, py, 12)) return false; const {S, naj} = stosW(px, py, 12); return (naj && naj.id === id) || S.some(s => s.id === id); }); }), stos: (px, py) => stosW(px, py, 12), ostatni: () => stos && [stos.ux, stos.uy], traf, napisy: () => napisy.filter(q => q.wid).map(q => ({id: q.id, t: q.b.textContent, kl: q.kl, x: q.sx, y: q.sy - q.h / 2, w: q.w, h: q.h})), kamera: () => ({k, x, y, kF, W, H}), ustaw: (z, cx, cy) => { cancelAnimationFrame(anim); const nk = kF * z; ustaw(nk, W / 2 - cx * nk, H / 2 - cy * nk); dobierz(); }, pudlo, wRuchu: () => ruch}
  };
  if (o.start) at.gotowe = otworz(o.start.tablica, o.start.id);
  return at;
}
Atlas2.drzewo = drzewoNaczyn; Atlas2.drzewa = drzewa; Atlas2.zloz = zloz; Atlas2.nbsp = nbsp;
window.Atlas2 = Atlas2;
})();
