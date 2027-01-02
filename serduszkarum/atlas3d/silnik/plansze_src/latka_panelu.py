# Podpięcie plansz w panelu „na pełno” (dla SKŁADANIA): python3 silnik/plansze_src/latka_panelu.py [plik app3d.js] – można puścić wiele razy; nic nie robi, gdy miejsca się zmieniły (wypisuje, czego nie znalazł).
# 1) oba schematy w karcie na planszy, 2) płynne przejście plansza → człowiek w tym samym ujęciu, 3) „wstecz” najpierw zamyka to, co otwarte na planszy.
import sys, os
f = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'app3d.js'); s = open(f, encoding='utf8').read(); z = 0
L = [("function zeSchematu(id, s) {", "function zeSchematu(id, s) { if (plaO && plaO.x) { plaO.x.wybierz(id); return; }", "plaO.x.wybierz(id); return"),
 ("if (plaO) return plaO.kon();", "if (plaO) { if (!(plaO.x && plaO.x.cofnij && plaO.x.cofnij())) plaO.kon(); return; }", "plaO.x.cofnij()"),
 ("naCzlowieku: (i, s) => { kon(); if (i && D[i]) wybierz(i, s || null); }", "naCzlowieku: (i, s, kadr) => { const dalej = () => { kon(); if (i && D[i]) wybierz(i, s || null); }; let k = null; try { const r = C.scena.getBoundingClientRect(), [cx, cy] = a.K.srodekEkranu(); k = kadr && kadr(r.left + cx, r.top + cy); if (k) a.ustaw({kamera: {az: k.az, el: k.el, srodek: k.srodek, powiekszenie: k.skala / a.K.calosc()}}); } catch (_) { k = null; } if (!k || spokojnie()) return dalej(); w.style.cssText += ';transition:opacity .42s ease-in;opacity:0;pointer-events:none'; setTimeout(dalej, 400); }", "naCzlowieku: (i, s, kadr)"),
 ("motywZmiana: m => motyw(m)});", "motywZmiana: m => motyw(m), schematy: (hg, hl, i, s) => { const w3 = {...wspolne, klik: j => plaO && plaO.x && plaO.x.wybierz(j), najazd: j => plaO && plaO.x && plaO.x.podswietl(j)}, op = {maxH: 330, minH: 200, maly: uk !== 'pc', bezRuchu: true}, md = (p, q) => ({...model(p, q), str: s || ST.bok}); if (maSchemat(i)) Schemat3(hg, w3).pokaz(md(i), op); const Y = rodzic(i, s); if (Y) Schemat3(hl, w3).pokaz(md(Y, i), op); }}); if (plaO) plaO.x = x;", "schematy: (hg, hl, i, s)")]
for a, b, znak in L:
    if znak in s: print('jest już:', znak); continue
    if a not in s: print('NIE ZNALAZŁEM:', a[:70]); continue
    s = s.replace(a, b, 1); z += 1
if z: open(f, 'w', encoding='utf8').write(s)
print('wstawione:', z)
