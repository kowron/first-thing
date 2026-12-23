# Szlif dotyku i kadr po wyborze. Uruchom PO latka_dotyk.py: python3 latka_dotyk2.py t3dz   (albo t3d). Wielokrotne uruchomienie nieszkodliwe.
# kamera.js jest podmieniana w całości (z pliku latka_dotyk2_kamera.js obok); reszta to dokładne fragmenty.
import sys, os, re
TU = os.path.dirname(os.path.abspath(__file__)); B = os.path.join(os.path.dirname(os.path.dirname(TU)), '')
def zm(p, L):
    s = open(p).read()
    for a, b in L:
        if b and b in s: continue
        if not b and a not in s: continue
        assert s.count(a) == 1, (p, s.count(a), a[:130]); s = s.replace(a, b)
    open(p, 'w').write(s)
KADRUJ = r'''  /** kadr po wyborze: samo naczynie z początkami gałęzi, w wolnej części ekranu (nad kartą).
      m = {n, p, r}: dotknięte miejsce – kąt zostaje, a skala nigdy nie maleje: widoczne naczynie najwyżej lekko się przesuwa, drobne przybliża się, aż będzie wyraźne.
      Bez m (wyszukiwarka, schemat, strzałki): widoczne naczynie też zostaje, a do niewidocznego kamera leci z najlepszej strony i wolno jej oddalić tylko tyle, ile trzeba. */
  kadruj(nry, gal, m) {
    const K = this.K, E = this.A.E, q = [0, 0, 0, 0], o = [0, 0, 0], P = [], wl = m && !E[m.n].splot ? [m.n] : nry; K.licz(); K.kotP = null;
    const dod = (n, dl) => { const e = E[n], k = Math.max(2, Math.min(40, Math.ceil(dl / 6))); for (let i = 0; i <= k; i++) { punkt(e, dl * i / k, q); P.push([q[0], q[1], q[2], 1]); } }; let dl = 0; for (const n of wl) { dod(n, E[n].dl); dl = Math.max(dl, E[n].dl); } const wlasne = P.length; for (const n of gal) if (wl.includes(E[n].rod) || !m) dod(n, Math.min(E[n].dl, ogr(dl * .12, 4, 22)));
    if (m) return this.kadrDotyk(P, m); const [fw, fh] = K.wolne(), kr = Math.min(fw, fh), M = K.marC, cx = (M.lewy + K.W - M.prawy) / 2, cy = (M.gora + K.H - M.dol) / 2, hi = Math.exp(K.granice()[1]), srodek = [0, 0, 0]; for (let i = 0; i < wlasne; i++) for (let k = 0; k < 3; k++) srodek[k] += P[i][k] / wlasne;
    K.rzut(srodek[0], srodek[1], srodek[2], o); const sa = K.f / Math.max(1, o[2]), tx = o[0] - cx, ty = o[1] - cy, [x0, x1, y0, y1] = pudlo(P, K.R, K.U, srodek), roz = Math.max(4, x1 - x0, y1 - y0), gr = 2 * Math.max(.12, ...nry.map(n => E[n].r[E[n].r.length >> 1]));
    const [az, el] = this.C.widokSc || najlepszyWidok(this.A, nry, P, E[nry[0]], K.az), kier = (a, e) => [-Math.sin(a) * Math.cos(e), Math.cos(a) * Math.cos(e), -Math.sin(e)], rad = Math.PI / 180, f = kier(az * rad, el * rad), zg = f[0] * K.F[0] + f[1] * K.F[1] + f[2] * K.F[2]; let w = 0; for (let i = 0; i < wlasne; i++) { K.rzut(P[i][0], P[i][1], P[i][2], o); if (Math.abs(o[0] - cx) < fw * .5 && Math.abs(o[1] - cy) < fh * .5) w++; }
    if (!K.lot && w >= wlasne * .85 && zg > .4 && roz * sa <= .98 * Math.max(fw, fh) && (roz * sa >= .4 * kr || gr * sa >= 7.5) && gr * sa >= 2) { return this.posun(najm(tx, x0, x1, fw, sa, .3) - tx, najm(ty, y0, y1, fh, sa, .3) - ty, sa); }
    const a = az * rad, e = el * rad, R = [Math.cos(a), Math.sin(a), 0], U = [-Math.sin(a) * Math.sin(e), Math.cos(a) * Math.sin(e), Math.cos(e)], [u0, u1, v0, v1] = pudlo(P, R, U, srodek), s = ogr(Math.min(.74 * fw / Math.max(6, u1 - u0), .74 * fh / Math.max(6, v1 - v0), 46 / gr), Math.min(K.calosc(), K.calosc(M)), hi), X = (u0 + u1) / 2, Y = (v0 + v1) / 2; this.skalaCel = s;
    return K.lec({ az, el, cel: [0, 1, 2].map(i => srodek[i] + R[i] * X - U[i] * Y), skala: s });
  }
  /** przesunięcie obrazu o (dx,dy) px bez zmiany skali i kąta */
  posun(dx, dy, sa) { const { R, U, cel, skala } = this.K, d = Math.hypot(dx, dy); this.skalaCel = skala; if (d < 2) return Promise.resolve(true); return this.K.lec({ cel: cel.map((c, i) => c - (R[i] * dx - U[i] * dy) / sa), skala }, ogr(260 + d * 1.1, 300, 620)); }
  /** kadr po dotknięciu: P – punkty tego, co wybrano, m = {p, r} – dotknięte miejsce (r = 0: bryła). Kąt zostaje, skala nie maleje */
  kadrDotyk(P, m) {
    const K = this.K, [fw, fh] = K.wolne(), kr = Math.min(fw, fh), M = K.marC, c = m.p, o = [0, 0, 0]; K.licz(); K.kotP = null; K.rzut(c[0], c[1], c[2], o); const tx = o[0] - (M.lewy + K.W - M.prawy) / 2, ty = o[1] - (M.gora + K.H - M.dol) / 2, sa = K.f / Math.max(1, o[2]), { R, U } = K, [x0, x1, y0, y1] = pudlo(P, R, U, c), roz = Math.max(4, x1 - x0, y1 - y0), gr = m.r ? 2 * Math.max(.12, m.r) : 0;
    if (gr ? (roz * sa >= .45 * kr || gr * sa >= 7.5) && gr * sa >= 2.2 : roz * sa >= .32 * kr) return this.posun(najm(tx, x0, x1, fw, sa, .25) - tx, najm(ty, y0, y1, fh, sa, .25) - ty, sa);
    const s = this.skalaCel = Math.min(Math.max(K.skala, sa, gr ? Math.min(.64 * kr / roz, ogr(10 + gr, 12, 26) / gr) : .64 * kr / roz, gr ? 3.2 / gr : 0), Math.max(Math.exp(K.granice()[1]), K.skala)), sr = (a, b, w) => { const l = (b - a) * s <= .9 * w ? .3 : .2; return ogr(-(a + b) / 2 * s, -l * w, l * w); }, x = sr(x0, x1, fw), y = sr(y0, y1, fh);
    return K.lec({ cel: c.map((v, i) => v - R[i] * x / s + U[i] * y / s), skala: s });
  }
'''
POMOC = r'''/** rozpiętość punktów na ekranie w mm względem c: [lewo, prawo, góra, dół] */
const pudlo = (P, R, U, c) => { let a = 1e9, b = -1e9, d = 1e9, e = -1e9; for (const p of P) { const X = p[0] - c[0], Y = p[1] - c[1], Z = p[2] - c[2], x = X * R[0] + Y * R[1] + Z * R[2], y = -(X * U[0] + Y * U[1] + Z * U[2]); if (x < a) a = x; if (x > b) b = x; if (y < d) d = y; if (y > e) e = y; } return [a, b, d, e]; };
/** najmniejsze przesunięcie w jednej osi: punkt t (px od środka) w środkowej części ±sr·w, całość (a…b mm przy skali s) w kadrze, jeśli się mieści */
const najm = (t, a, b, w, s, sr) => { let v = ogr(t, -sr * w, sr * w); const l = v + a * s, p = v + b * s, z = .45 * w; if (p - l <= 2 * z) { if (p > z) v -= p - z; else if (l < -z) v -= l + z; } return ogr(v, -.36 * w, .36 * w); };
'''
for T in sys.argv[1:]:
    Z = B + T + '/silnik/'; open(Z + 'atlas3d_src/kamera.js', 'w').write(open(TU + '/latka_dotyk2_kamera.js').read())
    M = Z + 'atlas3d_src/main.js'
    zm(M, [
      ("export { rozkodujDane };", POMOC + "export { rozkodujDane };"),
      ("klik: (p, typ, dwa, cel) => this.klik(p, typ, dwa, cel),", "klik: (p, typ, dwa, cel, lot) => this.klik(p, typ, dwa, cel, lot),"),
      ("  klik(p, typ, dwa, cel) {\n", "  /** lot: palec dotknął ekranu w trakcie lotu kamery – takie dotknięcie tła tylko zatrzymuje */\n  klik(p, typ, dwa, cel, lot) {\n"),
      ("    else this.tKlik = setTimeout(() => { if (this.koniec) return;", "    else if (typ === 'touch' && this.wyb && !this.rozkl && (lot || this.traf(p[0], p[1], 38))) return;       // palec tuż obok naczynia to nie „dotknięcie tła”: karta zostaje\n    else this.tKlik = setTimeout(() => { if (this.koniec) return;"),
      # znacznik dotkniętego miejsca
      ("nap ? 'podpis' : 'cialo') === false) return; this.wybierz(id, { str }); }", "nap ? 'podpis' : 'cialo') === false) return; this.wybierz(id, { str, miejsce: this.miejsce(t, id, str) }); }"),
      ("this.na.wybor(e.id, e.str, 'lupa') === false) return; this.wybierz(e.id, { str: e.str }); } return; }", "this.na.wybor(e.id, e.str, 'lupa') === false) return; this.wybierz(e.id, { str: e.str, miejsce: this.miejsce(l.t, e.id, e.str) }); } return; }"),
      ("const t = this.traf(p[0], p[1], 13), n = t ? t.n : -1; if (n !== l.n", "const t = l.t = this.traf(p[0], p[1], 13), n = t ? t.n : -1; if (n !== l.n"),
      ("  /** lupa pod przytrzymanym palcem:", "  /** dotknięte miejsce naczynia {n, p: [x,y,z], r}: z trafienia albo z kropki podpisu */\n  miejsce(t, id, str) { let n = t && t.n, s = t && t.s; if (!t) { const l = this.napisy.m.get(id + '|' + str); if (!l || l.n == null) return null; n = l.n; s = l.s; } const e = this.A.E[n]; if (!e || e.pusta) return null; if (e.br) { const i = 3 * ogr(Math.round(s || 0), 0, e.n - 1); return { n, p: t && t.pt ? t.pt.slice() : [e.P[i], e.P[i + 1], e.P[i + 2]], r: 0 }; } if (!e.r || !(e.dl > 0)) return null; const p = [0, 0, 0, 0]; punkt(e, ogr(s || 0, 0, e.dl), p); return { n, p: p.slice(0, 3), r: p[3] }; }\n  /** lupa pod przytrzymanym palcem:"),
      ("  wybierz(id, { str, lot = true } = {}) {\n", KADRUJ + "  wybierz(id, { str, lot = true, miejsce } = {}) {\n"),
      ("clearTimeout(this.tKlik); this.okol = null; if (id == null) {", "clearTimeout(this.tKlik); this.okol = null; if (id == null) { this.wzS = null;"),
      ("this.wyb.str === p.str) { this.zadanie(); return true; }", "this.wyb.str === p.str) { if (lot) this.kadruj(p.nry, this.wyb.gal, miejsce); this.zadanie(); return true; }"),
      ("    this.oczy(id, p.str); this.rola.fill(0);", "    if (!this.wzS) { this.wzS = this.wzC.slice(); this.lmS = Math.log(Math.max(.01, this.K.m)); }       // to, co było widać przed wyborem, zostaje\n    this.oczy(id, p.str); this.rola.fill(0);"),
      ("srodek: q.slice(0, 3) };\n", "srodek: miejsce ? miejsce.p : q.slice(0, 3) };\n"),
      ("if (lot) { const k = KOLA[id]; if (k) {", "if (lot) { const k = !miejsce && KOLA[id]; if (k) {"),
      ("skala: this.skalaCel }); } else this.lotDo(p.nry, pietra, D); }", "skala: this.skalaCel }); } else this.kadruj(p.nry, pietra, miejsce); }"),
      ("&& bezOk.includes(e.okol)) g = 0; if (g > 0", "&& bezOk.includes(e.okol)) g = 0; if (wzS && g < wzS[n]) g = Math.max(g, Math.min(wzS[n], lm >= this.lmS - .03 ? 1 : ogr((lm - ods[n] - e.l0) * e.lk, 0, 1))); if (g > 0"),
      ("this.C.bezOk : null, ods = this.odsun(this.A, this.ukl);", "this.C.bezOk : null, ods = this.odsun(this.A, this.ukl), wzS = this.wyb && this.wzS;"),
      ("A, c = K.cel, [fw, fh] = K.wolne(), sk = K.skala", "A, c = K.cel, [fw, fh] = K.wolne(K.marB), sk = K.skala"),
      ("this.najK = '';\n  }\n", "this.najK = ''; this.wzS = null; if (this.lup) this.lupa(null);\n  }\n"),
      ("  margines(m, stoj) { this.K.margines(m, false, stoj);", "  /** stoj: obraz się nie rusza, zmienia się tylko wolny obszar; baz: marginesy bez karty naczynia */\n  margines(m, stoj, baz) { this.K.margines(m, false, stoj, baz);"),
      ("  /** jeden palec w pionie: true = jazda wzdłuż ciała po przybliżeniu, false = zawsze przechył */\n  jazda(t) { if (t != null) this.K.jazda = !!t; return this.K.jazda; }\n", ""),
    ])
    if os.path.exists(Z + 'atlas3d_src/odd.js'):       # układ oddechowy: te same zasady; kąt zmienia się tylko wtedy, gdy z obecnej strony widać tył przekroju
        zm(M, [("return this.wybierzO(id, { str, lot });", "return this.wybierzO(id, { str, lot, miejsce });")])
        zm(Z + 'atlas3d_src/odd.js', [
          ("  wybierzO(id, { str, lot = true } = {}) {", "  wybierzO(id, { str, lot = true, miejsce } = {}) {"),
          ("this.wyb.str === p.str && !this.czekaO) { this.zadanie(); return true; }", "this.wyb.str === p.str && !this.czekaO) { if (lot) this.lotDoO(this.wyb.nry, this.wyb.gal, undefined, miejsce); this.zadanie(); return true; }"),
          ("this.czekaO = [id, { str, lot }];", "this.czekaO = [id, { str, lot, miejsce }];"),
          ("if (lot) this.lotDoO(nry, gal); this.korytarz();", "if (lot) this.lotDoO(nry, gal, undefined, miejsce); this.korytarz();"),
          ("  lotDoO(nry, gal, czas) {", "  lotDoO(nry, gal, czas, m) {"),
          ("for (const n of nry) dod(n, 1); if (!P.length) return;", "if (m) { const t = this.scT, f = K.F; if (!t || -(f[0] * t[0] + f[1] * t[1] + f[2] * t[2]) > -.12) { dod(m.n, 1); if (P.length) return this.kadrDotyk(P, m); } } for (const n of nry) dod(n, 1); if (!P.length) return;"),
        ])
    s = open(M).read()       # punkt obrotu: wybrane naczynie tam, gdzie na nie patrzę
    a = s.index("    if (this.wyb) { const q = this.wyb.srodek;") if "    if (this.wyb) { const q = this.wyb.srodek;" in s else -1
    if a >= 0:
        b = s.index("\n", a); s = s[:a] + "    if (this.wyb) { const kr = Math.min(...K.wolne()); let nb = kr * .38; for (const n of this.wyb.nry) { const e = this.A.E[n]; for (let i = 0; i < e.n; i += 2) { K.rzut(e.P[3 * i], e.P[3 * i + 1], e.P[3 * i + 2], o); const d = Math.hypot(o[0] - cx, o[1] - cy); if (d < nb) { nb = d; p = [e.P[3 * i], e.P[3 * i + 1], e.P[3 * i + 2]]; } } } }       // to miejsce wybranego naczynia, które jest najbliżej środka kadru" + s[b:]; open(M, 'w').write(s)
    A = Z + 'app3d.js'
    zm(A, [
      ("mapa-tetnic:gesty2', KJ = 'naczyniarum:mapa-tetnic:jazda';", "mapa-tetnic:gesty2';"),
      (" if (a.jazda) a.jazda(wczyt(KJ) !== 0);", ""),
      (" f.append(el('span', 'a3-k', 'Jeden palec w górę i w dół')); f.append(seg([['1', 'Jedzie po ciele'], ['0', 'Przechyla']], wczyt(KJ) === 0 ? '0' : '1', k => { oknoZamknij(); zapisz(KJ, +k); if (a && a.jazda) a.jazda(k === '1'); }, 'Jeden palec w górę i w dół'));", ""),
      ("'w bok – obracasz; w górę i w dół – po przybliżeniu jedziesz wzdłuż ciała'", "'obracasz w każdą stronę'"),
      # marginesy: osobno wolny ekran (z kartą) i baza (bez karty)
      ("const k = JSON.stringify(m); if (k !== ostM) { ostM = k; a.margines(m, stoj);", "/* baza: ten sam ekran bez karty naczynia – od niej liczy się powiększenie, więc wysunięcie karty niczego nie oddala */ if (uk === 'tel' || uk === 'tab') { if (!s && m.gora > 0) goraB[uk] = m.gora; } const b = Q ? m : uk === 'pc' ? {lewy: 0, prawy: 0, gora: C.gora.offsetHeight, dol: m.dol} : uk === 'poz' ? {lewy: 0, prawy: 0, gora: 54, dol: 8} : {lewy: 0, prawy: 0, gora: goraB[uk] || C.gora.offsetHeight + 52, dol: H < 620 ? 92 : 122}; const k = JSON.stringify([m, b]); if (k !== ostM) { ostM = k; a.margines(m, stoj, b);"),
      ("  let ostM = '', zwin = false;", "  let ostM = '', zwin = false; const goraB = {};"),
      ("karty(); okruszki(); marginesy(); if (a && op.skad !== 'cialo') a.wybierz(null);", "karty(); okruszki(); marginesy(true); if (a && op.skad !== 'cialo') a.wybierz(null);"),
      ("okruszki(); karty(false, ten); marginesy(); if (wK", "okruszki(); karty(false, ten); marginesy(true); if (wK"),
      # figurka: bez skoku na początku ciągnięcia i po przerwaniu gestu
      ("if (!p.go && Math.hypot(dx, dy) < 5) return; p.go = 1;", "if (!p.go) { if (Math.hypot(dx, dy) < 5) return; p.go = 1; p.x = e.clientX; p.y = e.clientY; return; }"),
      ("setTimeout(() => { f._ciag = 0; }, 0); } p = null; }); f.addEventListener('click'", "setTimeout(() => { f._ciag = 0; }, 0); } p = null; }); f.addEventListener('pointercancel', () => { if (p && p.go && a && a.pusc) a.pusc(); p = null; }); f.addEventListener('click'"),
      # karta: treść przewinięta do góry i ciągnięta w dół zwija kartę, jak w mapach
      ("k.addEventListener('pointerup', kon); k.addEventListener('pointercancel', kon);", "k.addEventListener('pointerup', kon); k.addEventListener('pointercancel', kon); { let t = null; const kto = e => (uk === 'tel' || uk === 'tab') && !Q && e.touches.length === 1 && C.tr.scrollTop <= 0; C.tr.addEventListener('touchstart', e => { const q = e.touches[0]; t = kto(e) ? {x: q.clientX, y: q.clientY, go: 0} : null; }, {passive: true}); C.tr.addEventListener('touchmove', e => { if (!t) return; const q = e.touches[0], dx = q.clientX - t.x, dy = q.clientY - t.y; if (!t.go) { if (!dx && !dy) return; if (dy <= Math.abs(dx) || !e.cancelable) { t = null; return; } t.go = 1; cg = {id: -1, x: q.clientX, y: q.clientY, h: k.offsetHeight, go: 1, S: []}; k.classList.add('ciag'); } e.preventDefault(); if (!cg) return; cg.S.push([performance.now(), q.clientY]); if (cg.S.length > 5) cg.S.shift(); k.style.height = ogr(cg.h - (q.clientY - cg.y), 70, root.clientHeight * .9) + 'px'; }, {passive: false}); const kn = () => { if (t && t.go && cg) kon({pointerId: -1, type: 'pointerup'}); t = null; }; C.tr.addEventListener('touchend', kn); C.tr.addEventListener('touchcancel', kn); }"),
      # karta: bez skoku o próg ruchu
      ("else { cg.go = 1; try { k.setPointerCapture", "else { cg.go = 1; cg.y = e.clientY; try { k.setPointerCapture"),
    ])
