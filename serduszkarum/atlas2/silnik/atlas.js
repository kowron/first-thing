/* ATLAS 2 – przeglądarka tablic (szkielet). Czysty JS, bez zależności.
   const at = Atlas2(el, {drzewo, spis, tablica: id => Promise<json>, obraz: nazwa => url, start: {tablica, id}});
   at.otworz(tablicaId, naczynieId?), at.wybierz(id), at.zdarzenia (naWybor, naTablice), at._t – testy. Dane: A/KONTRAKT.md */
(function () {
'use strict';
const NS = 'http://www.w3.org/2000/svg', KIER = {g: '↑', d: '↓', l: '←', p: '→'};
const el = (t, k, tx) => { const e = document.createElement(t); if (k) e.className = k; if (tx != null) e.textContent = tx; return e; };
const sv = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
const ogr = (v, a, b) => Math.max(a, Math.min(b, v));

function Atlas2(korzen, o) {
  // ---------- drzewo naczyń
  const D = {}; (function w(n, p) { D[n.id] = {...n, rodzic: p, c: (n.c || []).map(c => c.id)}; (n.c || []).forEach(c => w(c, n.id)); })(o.drzewo, null);
  const droga = id => { const r = []; for (let i = id; i && D[i]; i = D[i].rodzic) r.unshift(i); return r; };
  const gdzie = id => (o.spis && o.spis.id && o.spis.id[id]) || null;

  // ---------- szkielet strony
  korzen.classList.add('at2'); korzen.innerHTML = '';
  const gora = el('div', 'at2-gora'), okr = el('nav', 'at2-okr'), pole = el('div', 'at2-pole'), opis = el('aside', 'at2-opis'), srodek = el('div', 'at2-srodek');
  okr.setAttribute('aria-label', 'Droga krwi'); pole.tabIndex = 0; pole.setAttribute('role', 'application');
  const scena = el('div', 'at2-scena'), img = el('img', 'at2-tlo'), mgla = el('div', 'at2-mgla'), svg = sv('svg', {class: 'at2-nacz'}), svw = sv('svg', {class: 'at2-nacz at2-wyb'}), nap = el('div', 'at2-nap'), odn = sv('svg', {class: 'at2-odn'}), pas = el('div', 'at2-pas');
  img.alt = ''; img.draggable = false;
  scena.append(img, mgla, svg, svw); pole.append(scena, odn, nap, pas); srodek.append(pole, opis); gora.append(okr); korzen.append(gora, srodek);
  for (const [t, n, f] of [['−', 'Oddal', () => skok(1 / 1.5)], ['+', 'Przybliż', () => skok(1.5)], ['⤢', 'Cała tablica', () => dopasuj(true)]]) {
    const b = el('button', 'at2-prz', t); b.type = 'button'; b.title = n; b.setAttribute('aria-label', n); b.onclick = f; pas.append(b);
  }

  const wid = el('div', 'at2-wid'); pole.append(wid);
  let T = null, czesci = [], wyb = null, k = 1, x = 0, y = 0, kF = 1, W = 1, H = 1, napisy = [], nr = 0;
  const waski = () => korzen.clientWidth < 720;

  // ---------- rysowanie tablicy
  function buduj() {
    scena.style.width = '1000px'; scena.style.height = T.h + 'px';
    img.src = o.obraz(T.tlo[0]); const n = ++nr, duzy = new Image(); duzy.src = o.obraz(T.tlo[1]); (duzy.decode ? duzy.decode() : Promise.resolve()).then(() => { if (n === nr) img.src = duzy.src; }, () => {});
    for (const s of [svg, svw]) { s.setAttribute('viewBox', '0 0 1000 ' + T.h); s.textContent = ''; }
    czesci = T.nacz.map((c, i) => ({...c, i, pr2: probki(c.os)}));
    const warstwy = [...new Set(czesci.map(c => c.z))].sort((a, b) => a - b);
    for (const z of warstwy) {
      const cz = czesci.filter(c => c.z === z), g = sv('g', {transform: 'scale(.1)'}); g.dataset.z = z;
      for (const [pole_, kl] of [['c', 'zk'], ['d', 'ci'], ['d', 'ob'], ['d', 'sr0'], ['m', 'sr1'], ['l', 'sw']]) for (const c of cz) {
        const cie = Math.max(...c.r) < 1.7; if (!c[pole_] || (kl === 'ci' && (c.g || cie))) continue;
        const p = sv('path', {d: c[pole_], class: kl + ' ' + (c.u || 'a') + (c.g || 0) + (c.t ? ' tl' : '') + (c.p > 2 ? ' dr3' : '') + (cie ? ' cie' : '')}); p._i = c.i; g.append(p);
      }
      for (const c of cz) for (const [px, py, r, kat, kolo] of c.pr || []) {
        const e = sv('g', {transform: `translate(${px * 10} ${py * 10}) rotate(${kat})`, class: 'pr ' + (c.u || 'a') + (c.g || 0)});
        e.append(sv('ellipse', {rx: r * (kolo ? 9.6 : 5), ry: r * 9.6, class: 'sc'}), sv('ellipse', {rx: r * (kolo ? 6 : 2.8), ry: r * 6, class: 'lu'})); e._i = c.i; g.append(e);
      }
      svg.append(g);
    }
    // napisy
    nap.textContent = ''; odn.textContent = ''; napisy = [];
    const dodaj = (d, kl, tekst, tag) => { const b = el(tag || 'div', 'at2-n ' + kl + ' ' + (d.k || 'l')); if (tag) b.type = 'button'; b.append(el('span', '', nbsp(tekst))); nap.append(b);
      let l = null; if (d.c) { l = sv('g', {class: 'l ' + kl}); l.append(sv('path', {class: 'p0'}), sv('path', {class: 'p1'}), sv('circle', {r: 2.1})); odn.append(l); }
      const q = {d, b, l, p: d.p || 1, kl}; napisy.push(q); return q; };
    for (const d of T.podp) { const q = dodaj(d, 'nn ' + (czesci.find(c => c.id === d.id) || {u: 'a'}).u, d.n || (D[d.id] || {}).n || d.id, 'button'); q.id = d.id; q.b.onclick = () => wybierz(d.id); }
    for (const d of T.przej) { const q = dodaj({...d, k: 's'}, 'pj', KIER[d.k] + ' ' + d.n, 'button'); q.p = 0; q.b.title = 'Dalej na tablicy: ' + d.n; q.b.onclick = () => (at.naPrzejscie ? at.naPrzejscie(d) : otworz(d.t, d.id)); }
    for (const d of T.widoki) if (d.np) { const q = dodaj({x: d.np[0], y: d.np[1], k: d.np[2]}, 'wi', d.n); if (d.o) q.b.append(el('small', '', d.o)); q.p = 0; }
    for (const d of T.tlop) dodaj(d, 'tl', d.n);
    wid.textContent = ''; if (T.widoki.length > 1) for (const d of T.widoki) { const b = el('button', 'at2-cw', d.n); b.type = 'button'; b.onclick = () => pokazWidok(d, true); wid.append(b); }
  }

  const probki = q => { const r = []; let z = 0; for (let i = 2; i < q.length; i += 2) { const dx = q[i] - q[i - 2], dy = q[i + 1] - q[i - 1], l = Math.hypot(dx, dy); for (; z < l; z += 12) r.push(q[i - 2] + dx * z / l, q[i - 1] + dy * z / l); z -= l; } return r; };
  const nbsp = t => t.replace(/(^| )(tt?|gg?|mm?|vv?|nn?|k|z|w|i|I|II)\.? /g, m => m.slice(0, -1) + '\u00a0');

  // ---------- kamera
  let ruch = 0, stoi = 0, anim = 0;
  function maluj(cala) {
    scena.style.transform = `translate(${x}px,${y}px) scale(${k})`;
    for (const q of napisy) { if (!q.wid) continue; /* w ruchu napis trzyma stałą odległość od swojego naczynia */ const f = k / q.k0; if (q.d.c) { q.sx = q.d.c[0] * k + x + (q.dx - q.d.c[0] * q.k0); q.sy = q.d.c[1] * k + y + (q.dy - q.d.c[1] * q.k0); } else { q.sx = q.dx * f + x; q.sy = q.dy * f + y; } stawiaj(q); }
  }
  function stawiaj(q) {
    q.b.style.transform = `translate(${Math.round(q.sx)}px,${Math.round(q.sy - q.h / 2)}px)`;
    if (q.l) { const tx = q.d.c[0] * k + x, ty = q.d.c[1] * k + y, lx = tx < q.sx ? q.sx - 3 : tx > q.sx + q.w ? q.sx + q.w + 3 : null;
      const ax = lx == null ? ogr(tx, q.sx + 6, q.sx + q.w - 6) : lx, ay = lx == null ? (ty < q.sy ? q.sy - q.h / 2 : q.sy + q.h / 2) : q.sy;
      const d = `M${ax.toFixed(1)} ${ay.toFixed(1)}L${tx.toFixed(1)} ${ty.toFixed(1)}`; q.l.children[0].setAttribute('d', d); q.l.children[1].setAttribute('d', d); q.l.children[2].setAttribute('cx', tx); q.l.children[2].setAttribute('cy', ty); }
  }
  /* Dobór napisów: stała wielkość na ekranie, im bliżej tym więcej; ważniejsze pierwsze, nachodzące znikają. */
  function dobierz() {
    if (!T) return; const zb = k / kF, zaj = [], prog = zb >= 2.9 ? 3 : zb >= 1.6 ? 2 : 1; svg.classList.toggle('blisko', prog > 1); svw.classList.toggle('blisko', prog > 1); const dr = wyb ? wyb.zbior : null;
    const waga = q => (q.id && wyb && q.id === wyb.id ? -10 : dr && q.id && dr.has(q.id) ? -5 : 0) + q.p * 2 + (q.kl === 'tl' ? 1 : 0);
    // naczynia, na które napis nie może wejść (grube, wyraźne) – próbki osi
    const os = []; for (const c of czesci) if (!c.t && (c.p || 1) < 3) for (let i = 0; i < c.pr2.length; i += 2) os.push([c.pr2[i] * k + x, c.pr2[i + 1] * k + y]);
    const lad = [...napisy].sort((a, b) => waga(a) - waga(b));
    for (const q of lad) {
      const ak = !!(wyb && q.id === wyb.id); if (ak !== q.ak) { q.ak = ak; q.w = 0; q.b.classList.toggle('akt', ak); }
      if (!q.w || q.fs !== waski()) { q.b.style.width = ''; const cs = getComputedStyle(q.b), sp = [...q.b.children].map(e => e.getBoundingClientRect().width); if (q.kl !== 'pj') q.b.style.width = Math.ceil(Math.max(...sp) + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 1) + 'px'; q.w = q.b.offsetWidth; q.h = q.b.offsetHeight; q.fs = waski(); }
      const wazny = waga(q) < 0; let ok = q.p <= prog || wazny;
      if (wyb && !wazny && q.kl.startsWith('nn') && prog < 3) ok = false;
      const cx = q.d.c && q.d.c[0] * k + x, cy = q.d.c && q.d.c[1] * k + y; if (ok && q.d.c && (cx < 0 || cx > W || cy < 0 || cy > H)) ok = false;   // naczynie poza ekranem – nie podpisuj
      if (ok) {
        const X0 = q.d.x * k + x, Y0 = q.d.y * k + y, zw = q.d.k === 'p' ? -q.w : q.d.k === 's' ? -q.w / 2 : 0, proby = [[X0, Y0, zw]]; ok = false;
        // po przybliżeniu napis podchodzi bliżej naczynia (odnośnik najwyżej ~80 px), a gdy tam ciasno – wraca na swoje miejsce
        if (q.d.c && prog > 1) { const l = Math.hypot(X0 - cx, Y0 - cy); for (const m of [150, 84, 46]) if (l > m) { const u = m / l; proby.unshift([cx + (X0 - cx) * u, cy + (Y0 - cy) * u, X0 < cx ? -q.w : 0]); proby.splice(1, 0, [cx - (X0 - cx) * u, cy + (Y0 - cy) * u, X0 < cx ? 0 : -q.w]); } }
        else if (q.d.c && q.d.k !== 's') proby.push([X0, Y0, zw ? 0 : -q.w]);
        for (const [bx, by, dx0] of proby) {
          let dx = dx0; if (bx > -60 && bx < W + 60) dx = ogr(bx + dx0, 4, Math.max(4, W - q.w - 4)) - bx;
          if (Math.abs(dx - dx0) > (q.kl === 'tl' ? 30 : 140)) continue;
          if (dx0 !== zw && prog < 2 && bx + dx < x + 1000 * k && bx + dx + q.w > x) continue;   // odwrócony napis tylko poza tablicą
          const r = [bx + dx - 3, by - q.h / 2 - 1, bx + dx + q.w + 3, by + q.h / 2 + 1];
          if (r[2] < 0 || r[0] > W || r[3] < 0 || r[1] > H) continue;
          if (zaj.some(z => r[0] < z[2] && r[2] > z[0] && r[1] < z[3] && r[3] > z[1])) continue;
          if (q.p && (prog > 1 || !wazny)) { let n = 0; for (const o_ of os) if (o_[0] > r[0] && o_[0] < r[2] && o_[1] > r[1] && o_[1] < r[3]) n++; if (n > (prog > 1 ? (bx === X0 ? 5 : 1) : 9)) continue; }
          q.dx = bx + dx - x; q.dy = by - y; q.k0 = k; zaj.push(r); ok = true; break;
        }
      }
      q.wid = ok; q.b.classList.toggle('w', ok); if (q.l) q.l.classList.toggle('w', ok);
    }
    maluj(true);
  }
  function wRuchu() { if (!ruch) { ruch = 1; scena.classList.add('ruch'); } clearTimeout(stoi); stoi = setTimeout(() => { ruch = 0; scena.classList.remove('ruch'); dobierz(); }, 140); }
  function ustaw(nk, nx, ny, cicho) {
    k = ogr(nk, kF * .85, kF * 9); const w = 1000 * k, h = T.h * k, mx = Math.min(80, W * .2);
    x = w <= W ? ogr(nx, 0, W - w) : ogr(nx, W - w - mx, mx); y = h <= H ? ogr(ny, 0, H - h) : ogr(ny, H - h - mx, mx);
    if (w <= W) x = (W - w) / 2; if (h <= H) y = (H - h) / 2; if (!cicho) wRuchu(); maluj();
  }
  function lec(nk, nx, ny, ms) {
    cancelAnimationFrame(anim); if (matchMedia('(prefers-reduced-motion: reduce)').matches) ms = 0; if (!ms) { ustaw(nk, nx, ny); dobierz(); return; }
    // interpolacja w skali logarytmicznej wokół środka ekranu – ruch jak w mapach
    const k0 = k, cx0 = (W / 2 - x) / k, cy0 = (H / 2 - y) / k, cx1 = (W / 2 - nx) / nk, cy1 = (H / 2 - ny) / nk, t0 = performance.now();
    const f = t => { const u = ogr((t - t0) / ms, 0, 1), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, kk = k0 * Math.pow(nk / k0, e), cx = cx0 + (cx1 - cx0) * e, cy = cy0 + (cy1 - cy0) * e;
      ustaw(kk, W / 2 - cx * kk, H / 2 - cy * kk); if (u < 1) anim = requestAnimationFrame(f); }; anim = requestAnimationFrame(f);
  }
  function skok(m, px, py) { px = px ?? W / 2; py = py ?? H / 2; const nk = ogr(k * m, kF * .85, kF * 9); lec(nk, px - (px - x) * nk / k, py - (py - y) * nk / k, 220); }
  function wymiar() { W = pole.clientWidth || 1; H = pole.clientHeight || 1; kF = Math.min(W / 1000, H / T.h); if (waski()) kF = Math.min(W / 1000, 1.6 * H / T.h); odn.setAttribute('viewBox', `0 0 ${W} ${H}`); }
  function dopasuj(plynnie) { wymiar(); lec(kF, (W - 1000 * kF) / 2, Math.max(0, (H - T.h * kF) / 2), plynnie ? 320 : 0); }
  function przybliz(pud, maxZ, ms) {
    const [a, b, c, d] = pud, m = waski() ? 26 : 60, nk = ogr(Math.min((W - 2 * m) / Math.max(1, c - a), (H - 2 * m) / Math.max(1, d - b)), kF, kF * (maxZ || 2.6)); lec(nk, W / 2 - (a + c) / 2 * nk, H / 2 - (b + d) / 2 * nk, ms ?? 420);
  }

  function pokazWidok(d, plynnie) { wymiar(); const m = waski() ? 0 : 20, nk = ogr(Math.min((W - 2 * m) / d.w, waski() ? 9 : (H - 2 * m) / d.h), kF, kF * 9); lec(nk, W / 2 - (d.x + d.w / 2) * nk, d.h * nk > H ? -d.y * nk : H / 2 - (d.y + d.h / 2) * nk, plynnie ? 380 : 0); }
  /* telefon: tablica z kilkoma ujęciami otwiera się na pierwszym (podpisy czytelne od razu), ⤢ pokazuje całość */
  function startowy() { if (waski() && T.widoki.length > 1) pokazWidok(T.widoki[0], false); else dopasuj(false); }

  // ---------- palce, mysz, kółko
  const pal = new Map(); let start = null, slad = [], bezwl = 0, ostTap = 0;
  const poz = e => { const r = pole.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  pole.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; cancelAnimationFrame(anim); cancelAnimationFrame(bezwl); pole.setPointerCapture(e.pointerId); pal.set(e.pointerId, poz(e)); nowy(); if (pal.size === 1) { start.tap = true; start.t = performance.now(); } });
  function nowy() { const p = [...pal.values()]; start = p.length ? {p: p.map(q => [...q]), k, x, y, tap: false} : null; slad = []; }
  pole.addEventListener('pointermove', e => {
    if (!pal.has(e.pointerId)) { if (e.pointerType === 'mouse' && !ruch) pole.classList.toggle('nad', !!traf(...poz(e))); return; }
    pal.set(e.pointerId, poz(e)); const p = [...pal.values()], s = start;
    if (p.length === 1) { const dx = p[0][0] - s.p[0][0], dy = p[0][1] - s.p[0][1]; if (s.tap && Math.hypot(dx, dy) < 7) return; if (s.tap) { s.tap = false; s.p[0] = [...p[0]]; return; } slad.push([performance.now(), ...p[0]]); if (slad.length > 6) slad.shift(); ustaw(k, s.x + dx, s.y + dy); }
    else { const d0 = Math.hypot(s.p[0][0] - s.p[1][0], s.p[0][1] - s.p[1][1]), d1 = Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]), nk = ogr(s.k * d1 / Math.max(20, d0), kF * .85, kF * 9), ax = (s.p[0][0] + s.p[1][0]) / 2, ay = (s.p[0][1] + s.p[1][1]) / 2, bx = (p[0][0] + p[1][0]) / 2, by = (p[0][1] + p[1][1]) / 2;
      ustaw(nk, bx - (ax - s.x) * nk / s.k, by - (ay - s.y) * nk / s.k); }
  });
  const koniec = e => {
    if (!pal.has(e.pointerId)) return; const p = pal.get(e.pointerId), s = start; pal.delete(e.pointerId);
    if (s.tap && !pal.size && e.type === 'pointerup' && performance.now() - s.t < 600) { const t = performance.now(), i = traf(...p, e.pointerType === 'mouse' ? 12 : 16);
      if (i) wybierz(i, {przybliz: false}); else if (t - ostTap < 320) skok(2, ...p); else if (wyb) wybierz(null); ostTap = i ? 0 : t; }
    else if (!pal.size && slad.length > 2) { const a = slad[0], b = slad[slad.length - 1], dt = Math.max(1, b[0] - a[0]); if (performance.now() - b[0] < 60) { let vx = (b[1] - a[1]) / dt, vy = (b[2] - a[2]) / dt, t0 = performance.now(); const f = t => { const d = Math.min(40, t - t0); t0 = t; ustaw(k, x + vx * d, y + vy * d); const m = Math.pow(.994, d); vx *= m; vy *= m; if (Math.hypot(vx, vy) > .03) bezwl = requestAnimationFrame(f); }; bezwl = requestAnimationFrame(f); } }
    nowy();
  };
  pole.addEventListener('pointerup', koniec); pole.addEventListener('pointercancel', koniec);
  pole.addEventListener('wheel', e => { e.preventDefault(); cancelAnimationFrame(anim); const [px, py] = poz(e), m = Math.exp(-ogr(e.deltaY * (e.deltaMode ? 30 : 1), -120, 120) * (e.ctrlKey ? .010 : .0022)), nk = ogr(k * m, kF * .85, kF * 9); ustaw(nk, px - (px - x) * nk / k, py - (py - y) * nk / k); }, {passive: false});

  /* Naczynie pod palcem: pole dotyku min. 24 px; wygrywa najbliższe, przy remisie cieńsze, potem bliższe patrzącemu. */
  function traf(px, py, tol) {
    tol = tol || 12; const ux = (px - x) / k, uy = (py - y) / k, t = tol / k; let naj = null, nw = 1e9;
    for (const c of czesci) { const q = c.os; let d = 1e9; for (let i = 0; i + 3 < q.length; i += 2) { const ax = q[i], ay = q[i + 1], bx = q[i + 2] - ax, by = q[i + 3] - ay, u = ogr(((ux - ax) * bx + (uy - ay) * by) / (bx * bx + by * by || 1), 0, 1), e = Math.hypot(ux - ax - bx * u, uy - ay - by * u); if (e < d) d = e; }
      if (c.p > 2 && !svg.classList.contains('blisko')) continue; const r = c.r[0]; if (d > Math.max(t, r)) continue; const w = Math.max(0, d - r) * 10 + r * .6 - c.z * .15 + (c.t ? 6 : 0); if (w < nw) { nw = w; naj = c; } }
    return naj && naj.id;
  }

  // ---------- wybór i droga krwi
  function wybierz(id, op) {
    op = op || {}; const naTej = id && czesci.some(c => c.id === id);
    if (id && !naTej && !op.tu && gdzie(id) && gdzie(id) !== T.id) { otworz(gdzie(id), id).then(ok => { if (!ok) wybierz(id, {tu: true}); }); return; }   // brak tablicy: sam opis
    svw.textContent = '';
    if (!id) { wyb = null; svg.classList.remove('wyb'); mgla.classList.remove('w'); }
    else {
      const doi = new Map(); // część -> do którego miejsca osi płynie nią krew
      const idz = c => { let q = c; const byl = new Set([c.i]); while (q.od) { const [i, s] = q.od, r = czesci[i]; if (byl.has(i)) break; byl.add(i); if (r.id !== id) doi.set(i, Math.max(doi.get(i) || 0, s)); q = r; } };
      const moje = czesci.filter(c => c.id === id); moje.forEach(idz); const zbior = new Set([id]);
      const G = sv('g', {class: 'at2-droga'}), G2 = sv('g', {class: 'at2-droga'}); svw.append(G);
      for (const [i, s] of doi) { const c = czesci[i]; zbior.add(c.id); G.append(sv('path', {d: kawalek(c.os, s), class: 'blask', 'stroke-width': c.r[0] * 2 + 9})); G2.append(sv('path', {d: kawalek(c.os, s), class: 'nurt'})); }
      for (const c of moje) G.append(sv('path', {d: kawalek(c.os, 1e9), class: 'blask ak', 'stroke-width': c.r[0] * 2 + 13}));
      // kopia wybranego naczynia i jego drogi nad przygaszoną resztą – w tej samej kolejności rysowania
      const jest = new Set([...moje.map(c => c.i), ...doi.keys()]); for (const g of svg.children) { const h = sv('g', {transform: 'scale(.1)'}); for (const e of g.children) if (jest.has(e._i)) h.append(e.cloneNode(true)); if (h.childNodes.length) svw.append(h); } svw.append(G2);
      wyb = {id, zbior}; svg.classList.add('wyb'); mgla.classList.add('w');
      if (moje.length && op.przybliz !== false) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; const gl = moje.filter(q => !q.w || q.w === moje[0].w); for (const q of gl) for (let i = 0; i < q.os.length; i += 2) { a = Math.min(a, q.os[i]); c = Math.max(c, q.os[i]); b = Math.min(b, q.os[i + 1]); d = Math.max(d, q.os[i + 1]); } setTimeout(() => { wymiar(); przybliz([a, b, c, d]); }, 0); }
    }
    pokazOpis(); dobierz(); if (at.naWybor) at.naWybor(id);
  }
  function kawalek(q, s) { let d = `M${q[0]} ${q[1]}`, l = 0; for (let i = 2; i < q.length; i += 2) { const e = Math.hypot(q[i] - q[i - 2], q[i + 1] - q[i - 1]); if (l + e >= s) { const u = (s - l) / (e || 1); return d + `L${(q[i - 2] + (q[i] - q[i - 2]) * u).toFixed(1)} ${(q[i - 1] + (q[i + 1] - q[i - 1]) * u).toFixed(1)}`; } l += e; d += `L${q[i]} ${q[i + 1]}`; } return d; }

  // ---------- opis i okruszki
  const lacze = (id, kl) => { const b = el('button', kl || 'at2-lk', D[id] ? D[id].n : id); b.type = 'button'; b.onclick = () => wybierz(id); return b; };
  function sasiad(id, d) { const r = D[id] && D[D[id].rodzic]; if (!r) return null; return r.c[r.c.indexOf(id) + d] || null; }
  function pokazOpis() {
    const byl = opis.classList.contains('w'); okr.textContent = ''; opis.textContent = ''; const id = wyb && wyb.id;
    opis.classList.toggle('w', !!id); if (!id) { okr.append(el('span', 'at2-tyt', T.n), el('span', 'at2-pod', T.skad || '')); if (byl !== !!id) zmiana(); return; }
    droga(id).forEach((i, j, a) => { if (j) okr.append(el('i', '', '›')); const b = lacze(i, 'at2-ok'); if (j === a.length - 1) b.setAttribute('aria-current', 'true'); okr.append(b); }); okr.scrollLeft = 1e6;
    const d = D[id], g = el('div', 'at2-glowa'), x_ = el('button', 'at2-x', '×'); x_.type = 'button'; x_.setAttribute('aria-label', 'Zamknij opis'); x_.onclick = () => wybierz(null);
    g.append(el('h3', '', d.n), x_); opis.append(g); if (d.la) opis.append(el('p', 'at2-la', d.la));
    const nawi = el('div', 'at2-sas'), po = sasiad(id, -1), na = sasiad(id, 1); if (po) { const b = lacze(po); b.prepend('← '); nawi.append(b); } if (na) { const b = lacze(na); b.append(' →'); b.classList.add('na'); nawi.append(b); }
    const tr = el('div', 'at2-tr'), wiersz = (t, ids) => { const w = el('p', 'at2-w'); w.append(el('b', '', t)); ids.forEach(i => w.append(lacze(i))); tr.append(w); };
    if (D[d.rodzic]) wiersz('Odchodzi od', [d.rodzic]); if (d.i) tr.append(el('p', '', d.i)); if (d.c.length) wiersz('Gałęzie', d.c); const zes = [d.zr2, d.do, ...(d.zesp || [])].filter(i => i && D[i]); if (zes.length) wiersz('Zespolenia', zes);
    if (d.s) tr.append(el('p', 'at2-str', 'Bochenek t. V, s. ' + d.s)); opis.append(tr); if (po || na) opis.append(nawi); if (byl !== !!id) zmiana();
  }
  /* zmiana rozmiaru pola (opis się otworzył / zamknął): zostaw środek widoku w miejscu */
  function zmiana() { if (!T) return; const ca = k <= kF * 1.02, cx = (W / 2 - x) / k, cy = (H / 2 - y) / k; wymiar(); if (ca) ustaw(kF, 0, 0, true); else ustaw(k, W / 2 - cx * k, H / 2 - cy * k, true); dobierz(); }
  pole.addEventListener('keydown', e => {
    const id = wyb && wyb.id, d = id && D[id]; let c = null;
    if (e.key === 'ArrowUp') c = d ? d.rodzic : null; else if (e.key === 'ArrowDown') c = d ? d.c[0] : (T.nacz[0] || {}).id; else if (e.key === 'ArrowLeft') c = id && sasiad(id, -1); else if (e.key === 'ArrowRight') c = id && sasiad(id, 1);
    else if (e.key === 'Escape') return wybierz(null); else if (e.key === '+' || e.key === '=') return skok(1.4); else if (e.key === '-') return skok(1 / 1.4); else if (e.key === '0') return dopasuj(true); else return;
    e.preventDefault(); if (c && D[c]) wybierz(c);
  });
  if (window.ResizeObserver) new ResizeObserver(() => { if (T && (pole.clientWidth !== W || pole.clientHeight !== H)) zmiana(); }).observe(pole);

  async function otworz(tid, id) {
    let j; try { j = await o.tablica(tid); } catch (e) { j = null; } if (!j) { if (at.brakTablicy) at.brakTablicy(tid, id); return false; }
    T = j; wyb = null; svg.classList.remove('wyb'); mgla.classList.remove('w'); buduj(); wymiar(); pokazOpis(); startowy(); if (at.naTablice) at.naTablice(tid); if (id) wybierz(id); return true;
  }
  const at = {pokazWidok, otworz, wybierz, dopasuj, przybliz, droga, gdzie, get tablica() { return T; }, get wybrane() { return wyb && wyb.id; }, naWybor: null, naTablice: null, naPrzejscie: null, brakTablicy: null,
    _t: {traf, napisy: () => napisy.filter(q => q.wid).map(q => ({id: q.id, t: q.b.textContent, kl: q.kl, x: q.sx, y: q.sy - q.h / 2, w: q.w, h: q.h})), kamera: () => ({k, x, y, kF, W, H}), ustaw: (z, cx, cy) => { cancelAnimationFrame(anim); const nk = kF * z; ustaw(nk, W / 2 - cx * nk, H / 2 - cy * nk); dobierz(); }}};
  if (o.start) at.gotowe = otworz(o.start.tablica, o.start.id);
  return at;
}
window.Atlas2 = Atlas2;
})();
