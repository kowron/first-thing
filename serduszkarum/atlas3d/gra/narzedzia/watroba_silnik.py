"""watroba_silnik.py: podglad/watroba_gra_wzor.js (= gra.js, SCALENIE, 23.12 16:06) + podmiany SWIAT-WATROBA → podglad/watroba_gra.js. KAŻDA podmiana = prośba do silnika."""
import os; D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/podglad/'; s = open(D+'watroba_gra_wzor.js').read()
def z(a, b, co='', n=1):
    global s
    if a not in s: print('BRAK', co or a[:90]); return
    s = s.replace(a, b) if n == 0 else s.replace(a, b, n)
# — tylko strona próbna: ścieżki i świat
for a in ('silnik/', 'panel.js', 'panel/', 'wyzwania.js', 'swiat/mikro.js'): z(f"'./{a}", f"'../{a}", n=0)
z("'./swiat/calosc.js'", "'./watroba_przed.js'")
# (1) światy o własnej skali: punkty wejść z układu świata do milimetrów
z("const d = vA.copy(G0.ramka(q).p).sub(poz).length() / g.k; if (d < bd)", "const d = vA.copy(swiatP(G0, G0.ramka(q).p)).sub(poz).length() / kw; if (d < bd)", '1a blask')
z("bl.position.copy(f.p).sub(poz).divideScalar(kw).addScaledVector(f.n, .16 * q); bl.quaternion.setFromUnitVectors(V(0, 0, 1), f.n);", "const fn = f.n.clone().applyQuaternion(G0.korzen.q); bl.position.copy(swiatP(G0, f.p)).sub(poz).divideScalar(kw).addScaledVector(fn, .16 * q); bl.quaternion.setFromUnitVectors(V(0, 0, 1), fn);", '1b blask')
z("const f = G0.ramka(e), kH = G0.ru.skala(e.s), q", "const f = G0.ramka(e), kH = G0.ru.skala(e.s) * G0.korzen.skala, q", '1c')
z("abs(q.s - g.s) > 60) continue;", "abs(q.s - g.s) > 60 * g.k && G0 == g.sw) continue;", '1d')
z("g.ru.gdzie(vA.copy(kX).multiplyScalar(kw).add(poz), g.s, wR); nurk", "g.ru.gdzie(vA.copy(kX).multiplyScalar(kw).add(poz).sub(g.sw.korzen.poz).applyQuaternion(Q1.copy(g.sw.korzen.q).invert()).divideScalar(g.sw.korzen.skala), g.s, wR); nurk", '1e')
# (2) własny napis przy zamkniętym wejściu i przy „fali”
z("P.dymek?.('Zastawka puszcza", "P.dymek?.(w.dymek || 'Zastawka puszcza", '2a'); z("t = 'Złap falę robaczkową'", "t = g.sw.naFali || 'Złap falę robaczkową'", '2b'); z("t = q.zamkniete && J.otwarte(q) ? 'Wślizgnij się, póki otwarta' : q.przycisk", "t = q.przycisk", '2c')
# (3) podpis (skala) także w dużym świecie
z("g.sw.glowny ? '' : g.sw.m.podpis || ''", "g.sw.glowny ? g.sw.podpis?.(g.s) || '' : g.sw.m.podpis || ''", '3')
# (5) świat może poprosić o krótki dymek: S.dymek = 'tekst'
z("function krok(dt) { S.t += dt;", "function krok(dt) { S.t += dt; if (S.dymek) { P.dymek?.(S.dymek); S.dymek = null }", '5')
# (6) kamera: świat, który nie jest rurą ani salą (sieć zatok), sam rozstrzyga ostatnie słowo ściany: ru.trzymaj({s,x,y}) → czy ruszone
z("if (r.sala && wR.s < r.sP - 2) { const lo_ =", "if (r.trzymaj) ruszone = r.trzymaj(wR); else if (r.sala && wR.s < r.sP - 2) { const lo_ =", '6a'); z("if (r.sala && g.s < r.sP) { /* w sali krawędź", "if (r.sala && !r.trzymaj && g.s < r.sP) { /* w sali krawędź", '6b')
# (4) skok z mapy i postaw() nie mogą zakładać długiej rury (światy mikro mają L od 60 jednostek)
open(D+'watroba_gra.js', 'w').write(s)
open(D+'watroba_calosc_gra.js', 'w').write(s.replace("'./watroba_przed.js'", "'../swiat/calosc-watroba.js'")) # ta sama podmiana dla całej gry
