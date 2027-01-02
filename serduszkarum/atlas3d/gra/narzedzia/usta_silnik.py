"""SWIAT-USTA: z zapisanej kopii gra.js (podglad/usta_gra_wzor.js) robi podglad/usta_gra.js – silnik uogólniony na kilka światów. Każda zmiana poniżej = prośba do silnika (opis w USTALENIA.md, dział GRA)."""
import os, sys, re; G = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); s = open(G+'/podglad/usta_gra_wzor.js').read(); nr = 0
def z(a, b, ile=1):
    global s, nr; nr += 1
    if s.count(a) < 1: print('BRAK', nr, a[:140]); sys.exit(1)
    s = s.replace(a, b) if ile == 0 else s.replace(a, b, ile)
def od_do(a, b, n):
    global s, nr; nr += 1; i = s.index(a); j = s.index(b, i); s = s[:i]+n+s[j:]
z("from './", "from '../", 0); z("import { glowna } from '../swiat/glowna.js';", "import { gora } from '../swiat/gora.js';"); od_do("import dnoTrzon", "import { maskotka as", "import MIKRO from '../swiat/usta-mikro.js'; ")
z(", KRAINY = { 'dno-trzon': dnoTrzon, odzwiernik, dwunastnica }", "")
# 1. świat główny z fabryki; start w (s, x) i spadanie z góry
od_do("const G0 = glowna(", "const tK =", "const G0 = gora({ tor: o.tor, przelykTor: o.przelyk, jakosc: jak }); sc.add(G0.g); const zb = { gora: G0 }, ustaw = c => G0.buduj(c); let mk0 = null; // mk0 = otwarty mikroświat\n  ")
z("start = o.start != null ? o.start : .05", "start = o.start != null ? o.start : G0.start.s / G0.ru.L")
# 2. mikroświaty z rejestru: każdy moduł {jedn, nastroj, zbuduj(jak, w) → {ru, g, karty, wejscia, kraina, rysuj}}; ramkę wejścia (punkt, normalna, „góra”) daje świat główny
od_do("  // — mikroświat", "  // — znaczniki kart", """  function mikro(w) {
    const id = w.cel + '|' + w.id; if (mk0 && mk0.klucz == id) return mk0; if (mk0) { sc.remove(mk0.g); delete zb[mk0.id]; mk0.g.traverse(x => { x.geometry?.dispose?.() }) } const m = MIKRO[w.cel], f = G0.ramka(w), n = f.n.clone().normalize(), Z = f.przod.clone().addScaledVector(n, -f.przod.dot(n)).normalize(), X = V().crossVectors(n, Z), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, n, Z)), b = m.zbuduj(jak, w);
    w.pw = f.p.clone(); mk0 = zb[m.id] = { id: m.id, klucz: id, ...b, w, m, korzen: { poz: f.p.clone(), q, skala: m.jedn } }; mk0.karty = b.karty.map(x => ({ ...x })); sc.add(b.g); b.g.visible = false; G0.otworz?.(w, m, true); znaki(mk0); return mk0;
  }
""")
# 3. karty: miejsce na podłodze (s, x) obok dotychczasowego (s, th)
z("p = sw.ru.punkt(k.s, k.th, R - 1.25 * kk);", "p = k.naPodlodze ? sw.ru.xy(k.s, k.x, min(sw.ru.y(k.s, k.x) + (k.h || 1.25) * kk, sw.ru.y(k.s, k.x, true) - .3 * kk)) : sw.ru.punkt(k.s, k.th, R - 1.25 * kk);"); z("const R = sw.ru.R0(k.s, k.th), kk", "const R = k.naPodlodze ? 0 : sw.ru.R0(k.s, k.th), kk")
od_do("  // porcje żółci", "  // — ustawienie na trasie", "")
z("c.wst = 0; if (wejD.mat && sw == G0) wejD.mat.uniforms.uZbl.value = wejD.mat.uniforms.uZblM.value = 0; if (sw.id == 'sciana') sw.gS.visible = true }", "c.wst = 0; c.lift = 0 }")
z("G0.K.map(q => ({ n: q.n, s: q.s0 + (q.kraina == 'dno-trzon' ? 28 : 7) }))", "G0.K.map(q => ({ n: q.n, s: q.s0 + (q.id == 'jama-ustna' ? 41 : q.id == 'przelyk' ? 22 : 12) }))")
z("const cel = () =>", "const cel = () =>") if False else None
# 4. przejścia: jedno wejście „w” i jedno wyjście „z” dla każdego mikroświata
od_do("  const osM = sg =>", "  const Q1 = new THREE.Quaternion(), poz", """  const osM = sg => { const r = mk0.ru; return sg < 0 ? r.v3(r.C, 0).addScaledVector(r.v3(r.T, 0), sg) : r.v3(r.C, min(sg, r.L)) };
  function wejdz(w) {
    if (w.cel == 'wyplyn') { const e = mk0.w, r = G0.ru, sB = cl(e.s + (e.ds ?? 3), 1, r.L - 1); S.przej = { typ: 'z', t: 0, T: 6.0, s0: g.s, p0: g.ru.xy(g.s, g.x, g.y), qA: klatkaRury(r, sB), qM: klatkaRury(g.ru, g.s), yA: c.yaw, sB, xB: (e.x ?? r.promien(e.s) * sin(e.th) * .8) * (e.kx ?? .8), w: e } }
    else { mikro(w); S.przej = { typ: 'w', t: 0, T: 6.0, A: swiatP(g.sw, g.ru.xy(g.s, g.x, g.y)), kA: g.k, qA: klatkaRury(g.ru, g.s), yA: c.yaw, w }; mk0.g.visible = true; g.radosc = 1 }
    P.akcja(null); P.karta(null); g.plywa = false }
""")
z("M = zb.gruczol, kB = M ? M.korzen.skala : 1; g.przeciska = 0;", "M = mk0, k0 = M.ru.skala(0), kB = M.korzen.skala * k0; g.przeciska = 0;"); z("poz.copy(swiatP(M, osM(sg)))", "poz.copy(swiatP(M, osM(sg * k0)))"); z("B0 = swiatP(M, osM(-9))", "B0 = swiatP(M, osM(-9 * k0))"); z("lerp(z.s0, -9, gl(0, .4, p))", "lerp(z.s0 / k0, -9, gl(0, .4, p))"); z("cl(sg, 0, M.ru.L)", "cl(sg * k0, 0, M.ru.L)", 0); od_do("    if (z.typ == 'p') {", "    const we = z.typ == 'w'", "")
z("(z.kA ||= G0.ru.skala(wejD.s + 5))", "(z.kA ||= G0.ru.skala(z.sB))"); z("if (!z.A) z.A = swiatP(G0, G0.ru.xy(wejD.s + 5, G0.ru.promien(wejD.s) * sin(wejD.th) * .82, G0.ru.y(wejD.s + 5, G0.ru.promien(wejD.s) * sin(wejD.th) * .82)));", "if (!z.A) z.A = swiatP(G0, G0.ru.xy(z.sB, z.xB, G0.ru.y(z.sB, z.xB)));")
z("wejD.mat.uniforms.uZblM.value = gl(.15, .62, zo); ", "G0.zblizenie?.(z.w, M.m, zo); "); z("we ? (zo > .4 ? gruczol.nastroj : dnoTrzon.nastroj) : zo > .5 ? gruczol.nastroj : dnoTrzon.nastroj);", "zo > (we ? .4 : .5) ? (M.m.nastroj || M.m.nastroje[0][1]) : G0.kraina(z.w.s).k.nastroj);")
z("if (we) { postaw(zb.gruczol, 6, 0, 0); g.y = 0 } else { postaw(G0, wejD.s + 5, G0.ru.promien(wejD.s) * sin(wejD.th) * .82, 0); wejD.mat.uniforms.uZbl.value = wejD.mat.uniforms.uZblM.value = 0; g.radosc = 1 }", "if (we) { postaw(M, 6 * k0, 0, 0); g.y = 0 } else { G0.zblizenie?.(z.w, M.m, 0); postaw(G0, z.sB, z.xB, c.yaw); g.radosc = 1 }")
# 5. pęd z narządu (połykanie, fala, kaszel) liczy świat; zwieracz jak dotąd z fale[2]
z("if (g.sw == G0) { const f = r.fale[0], Z = r.fale[2]; for (const q of [f, r.fale[1]]) if (q.z > .1) { const d = g.s - q.x; if (d > -.4 / q.y && d < 1.8 / q.y && d > 0) pw = max(pw, q.z * 7 * exp(-((d * q.y - .7) ** 2) * 2)) } const dz = g.s - Z.x; if (abs(dz) < 13 && Z.z < .45) pw += 4.2;", "if (g.sw == G0) { const Z = r.fale[2], dz = g.s - Z.x; pw = G0.pchnij(g, S, dt); if (abs(dz) < 13 && Z.z < .45) pw += 4.2;")
z("yc = r.y(s2, x2, true) } }\n", "yc = r.y(s2, x2, true) } }\n")
z('function ruch(dt) { const w = P.we, r = g.ru, k = g.k = r.skala(g.s)', 'function ruch(dt) { g.ru.ratuj?.(g, dt); const w = P.we, r = g.ru, k = g.k = r.skala(g.s)')
z('if (wol < .95 && !(S.wyrzut > 0))', 'if (wol < (r.sala && s2 < r.sP ? 1.3 : .95) && !(S.wyrzut > 0))')
# 6. ściana zęba: zamiast stawać w miejscu ślizga się wzdłuż niej; na stok wolny tylko wtedy, gdy da się go pokonać
z("if (roz > .75) { s2 = g.s; x2 = g.x; y1 = y0 } }", "if (roz > .75) { const ya = r.y(s2, g.x), yb = r.y(g.s, x2), oa = (ya - g.y) / k < .6 && r.y(s2, g.x, true) - ya > .95 * k, ob_ = (yb - g.y) / k < .6 && r.y(g.s, x2, true) - yb > .95 * k; if (oa && (!ob_ || abs(ds) > abs(dx))) { x2 = g.x; y1 = ya } else if (ob_) { s2 = g.s; y1 = yb } else { s2 = g.s; x2 = g.x; y1 = y0 } yc = r.y(s2, x2, true) } } else if (!g.plywa && y1 > g.y + .25 * k) { const ya = r.y(s2, g.x), yb = r.y(g.s, x2); if (ya <= g.y + .1 * k) { x2 = g.x; y1 = ya } else if (yb <= g.y + .1 * k) { s2 = g.s; y1 = yb } else if (y1 > g.y + .5 * k) { s2 = g.s; x2 = g.x; y1 = min(y0, g.y) } yc = r.y(s2, x2, true) }")
# 7. kamera: sala ma własne dosuwanie (mapy podłogi i sklepienia zamiast promienia)
z("const wR = {}; function dosun(p, q) { const r = g.ru;", "const wR = {}; function dosun(p, q) { const r = g.ru; if (r.dosun) { const d = r.dosun(p, q, wR, g.s); if (d != null) return d }")
z('if (!ok) g.ru.xy(g.s, 0, 0, po);', 'if (!ok) g.ru.srodek ? g.ru.srodek(g, po) : g.ru.xy(g.s, 0, 0, po);'); z('} else { g.ru.xy(g.s, 0, 0, p).sub(o0)', '} else { (g.ru.srodek ? g.ru.srodek(g, p) : g.ru.xy(g.s, 0, 0, p)).sub(o0)')
z("dzw = g.sw == G0 ? abs(g.s - G0.wsp.zwieracz - 4) : 99", "dzw = g.sw == G0 ? min(abs(g.s - G0.sZ - 3), abs(g.s - G0.sW)) / g.k * 1.3 : 99"); z("{ let zas = 0; const gl_", "if (!(g.ru.sala && g.s < g.ru.sP)) { let zas = 0; const gl_")
od_do("  // — rytm żołądka", "  // — klatka", "  function rytm(dt) { G0.rytm(S, g, dt); mk0?.rytm?.(S, g, dt) }\n")
# 8. rysowanie: widoczność i poziomy szczegółu liczy świat (rysuj)
z("const M = zb.gruczol; if (!S.przej)", "const M = mk0; if (!S.przej)"); od_do("if (M) { M.g.visible = g.sw != G0", "\n    kamera(dt)", "if (M) { M.g.visible = g.sw != G0 || !!S.przej; if (M.g.visible) M.rysuj?.(g, S, { poz, kw }) }")
od_do("    if (G0.g.visible) { const zas", "\n    // pod powierzchnią", "    if (G0.g.visible) G0.rysuj({ poz, kw, kam: kX, zas: 3.0 / max(W.uGest.value, .01) * .62, mik, g })")
z("nurk = wR.y < g.ru.plyn(wR.s) && g.sw == G0 ? 1 : 0", "nurk = wR.y < g.ru.plyn(wR.s) ? 1 : 0")
# 9. wejścia: punkt i blask z listy świata
od_do("const p = g.ru.punkt(q.s, q.th, g.ru.R0(q.s, q.th)), d = p.sub", "P.akcja(t);", "const p = G0 == g.sw ? G0.ramka(q).p.clone() : g.ru.punkt(q.s, q.th, g.ru.R0(q.s, q.th)), d = p.sub(g.ru.xy(g.s, g.x, g.y)).length() / g.k; if (d < (q.zasieg || 2.7)) { w = q; t = q.przycisk } } if (!w && g.sw == mk0 && (g.s < 12 * g.ru.skala(0) || g.s > g.ru.L - (mk0.m.koniec || 14))) { w = { cel: 'wyplyn' }; t = mk0.m.powrot || 'Wypłyń na powierzchnię' } ")
od_do("    if (g.sw == G0) { bl.visible", "    if (g.sw == G0) { const p = poz; mapka", "    { let e = null, bd = 26; for (const q of G0.wejscia) { const d = vA.copy(G0.ramka(q).p).sub(poz).length() / g.k; if (d < bd) { bd = d; e = q } } bl.visible = !!e && g.sw == G0 && !mik; if (bl.visible) { const f = G0.ramka(e), kH = G0.ru.skala(e.s), q = 2.2 * (e.blask || 1) * kH / kw; bl.position.copy(f.p).sub(poz).divideScalar(kw).addScaledVector(f.n, .16 * q); bl.quaternion.setFromUnitVectors(V(0, 0, 1), f.n); bl.scale.setScalar(q); bl.material.uniforms.uA.value = gl(.45, .95, kw / kH) } }\n")
z("mapka([p.x, -p.z]); zolc() }", "mapka([p.x, -p.z]) }"); z("'maskotka ma teraz wielkość krwinki'", "g.sw.m.podpis || ''")
z("S.t += dt; rytm();", "S.t += dt; rytm(dt);"); z("else if (!zb.gruczol && g.sw == G0 && S.t > .8 && abs(g.s - wejD.s) < 60) mikro(); rysunek(dt)", "rysunek(dt)")
z("postaw(G0, start * G0.ru.L, 0, 0, .5); rytm();", "postaw(G0, start * G0.ru.L, o.start != null ? 0 : G0.start.x, 0, o.start != null ? .5 : 3.4); rytm(1);")
od_do("wejdz: id => {", "zamknij, stan:", "wejdz: id => wejdz(id == 'wyplyn' ? { cel: id } : G0.wejscia.find(w => w.id == id)), mikro: id => mikro(G0.wejscia.find(w => w.id == id)), postaw: (id, s, x = 0, k = 0) => { if (id != 'gora') mikro(G0.wejscia.find(w => w.cel == id || w.id == id)); if (id == 'gora') G0 = GO; if (id == 'gora') for (const q of G0.kawalki) if (abs(q.a - s) < 70) ustaw(q); postaw(id == 'gora' ? G0 : mk0, s, x, k); rytm(1); ustawNastroj(1); pierwszy = true }, ")
z('k.m.visible = d < 34;', 'k.m.visible = d < (sw.zasiegKart || 34);')
od_do('mikro(); for (const q of G0.K)', 'S.kolej = S.kolej.filter', '')
# 10. drugi świat główny (żołądek i dalej, glowna.js) i ciągły lot przez wpust
z("import MIKRO from", "import { glowna } from '../swiat/glowna.js'; import { polacz } from '../swiat/wpust.js'; import dnoTrzon from '../swiat/dno-trzon.js'; import odzwiernik from '../swiat/odzwiernik.js'; import dwunastnica from '../swiat/dwunastnica.js'; import MIKRO from")
z("const G0 = gora({", "let G0 = gora({"); z("let mk0 = null;", "const GO = G0; let GZ = null, wp = null; let mk0 = null;")
z("  // — znaczniki kart", '''  function zoladek() { if (GZ || !o.trasa) return; const dt2 = { ...dnoTrzon, barwa(s, th, i, k, m, w) { dnoTrzon.barwa(s, th, i, k, m, { ...w, wpust: null }) } }; GZ = glowna({ trasa: o.trasa, tory: o.toryZ, krainy: { 'dno-trzon': dt2, odzwiernik, dwunastnica }, jakosc: jak, telefon: P.dot, rozmieszczenie: [] }); GZ.karty.length = 0; GZ.sZ = GZ.sW = -1e4; GZ.start = {}; GZ.rytm = () => { }; GZ.pchnij = () => 0; GZ.rysuj = e => { for (const k of GZ.kawalki) if (k.m) { k.m.visible = vA.copy(k.c).sub(e.poz).divideScalar(e.kw).sub(e.kam).length() - k.m.geometry.boundingSphere.radius / e.kw < e.zas; for (const r of k.roz) r.me.visible = false } }; wp = polacz(GO, GZ); GZ.wejscia = [{ ...wp.wejscie, cel: 'do-przelyku', przycisk: 'Wskocz do przełyku', zasieg: 11 }]; GZ.ramka = w => ({ p: w.p, n: w.n, przod: w.n }); sc.add(GZ.g); zb.zoladek = GZ; const w = GZ.wsp.wpust; for (const k of [...GZ.kawalki].sort((a, b) => abs(a.a - w.s) - abs(b.a - w.s))) S.kolej.push(() => GZ.buduj(k)) }
  function most(dol) { const r = g.ru; S.przej = { typ: 'm', t: 0, T: 2.8, dol, P: wp.droga(swiatP(g.sw, r.xy(g.s, g.x, g.y)), dol), kA: g.k, kB: dol ? wp.kB : GO.ru.skala(GO.L - 24), qA: klatkaRury(r, g.s), qB: dol ? klatkaRury(GZ.ru, wp.sB) : klatkaRury(GO.ru, GO.L - 24), yA: c.yaw, yB: dol ? 0 : PI }; g.radosc = 1; P.akcja(null); P.karta(null) }
  // — znaczniki kart''')
z("if (S.kolej.length) ustaw(S.kolej.shift());", "if (S.kolej.length) { const q = S.kolej.shift(); typeof q == 'function' ? q() : ustaw(q) } if (g.sw == GO && g.s > GO.sW - 70) zoladek(); if (!S.przej && wp && g.sw == GO && g.s > wp.sA) most(true);")
z("else rysunek(dt)", "rysunek(dt)") if 'else rysunek(dt)' in s else None
z("M = mk0, k0 = M.ru.skala(0)", "mm = z.typ == 'm'; if (mm) { const e = p * p * (3 - 2 * p); poz.copy(z.P.getPoint(e)); kw = exp(lerp(log(z.kA), log(z.kB), gl(.1, .85, p))); qR.copy(z.qA).slerp(z.qB, gl(.2, .9, p)); c.yaw = z.yA + kat(z.yB - z.yA) * e; g.kier = c.yaw; g.leci = 1; const cel_ = z.dol ? GZ : GO; ustawNastroj(min(1, dt * 1.6), cel_.kraina(z.dol ? wp.sB : GO.L - 20).k.nastroj); if (p >= 1) { g.leci = 0; G0 = cel_; if (z.dol) { postaw(GZ, wp.sB, wp.xB, z.yB); g.y = wp.yB; g.vy = -5 } else { postaw(GO, GO.L - 24, 0, PI); g.y = 0 } } return } const M = mk0, k0 = M.ru.skala(0)")
z("for (const sw of M ? [G0, M] : [G0]) {", "for (const sw of [GO, GZ, M]) if (sw) {"); z("G0.g.visible = !(g.sw != G0 && !S.przej);", "GO.g.visible = !(g.sw == mk0 && !S.przej) && (g.sw != GZ || !!S.przej || g.s < GZ.wsp.wpust.s + 60); if (GZ) GZ.g.visible = g.sw == GZ || (g.sw == GO && g.s > GO.sW - 45);")
z("    if (G0.g.visible) G0.rysuj({ poz, kw, kam: kX, zas: 3.0 / max(W.uGest.value, .01) * .62, mik, g })", "    { const e = { poz, kw, kam: kX, zas: 3.0 / max(W.uGest.value, .01) * .62, mik, g, t: S.t }; if (GO.g.visible) GO.rysuj(e); if (GZ?.g.visible) GZ.rysuj(e) }")
z("G0.rytm(S, g, dt);", "GO.rytm(S, g, dt);"); z("if (w.cel == 'wyplyn') { const e", "if (w.cel == 'do-przelyku') return most(false); if (w.cel == 'wyplyn') { const e")
z("rytm(1); ustawNastroj(1); pierwszy = true },", "rytm(1); ustawNastroj(1); pierwszy = true }, zoladek: () => { zoladek(); while (S.kolej.length) { const q = S.kolej.shift(); typeof q == 'function' ? q() : ustaw(q) } return GZ },")
open(G+'/podglad/usta_gra.js', 'w').write(s); print('zmian', nr, len(s))
