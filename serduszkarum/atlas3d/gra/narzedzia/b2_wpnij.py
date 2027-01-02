#!/usr/bin/env python3
# b2_wpnij.py [katalog gry] – wpina miejsca BUDOWY-2 (pod-sluzem, komorka-okladzinowa, komorka-dokrewna, komorka-trzustkowa). Każda zmiana to para „stary tekst → nowy”; gdy starego tekstu nie ma, wypisuje, co wpiąć ręcznie. Drugie uruchomienie niczego nie psuje.
import sys, os
G = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
Z = [
 ('swiat/mikro.js', "import warstwy from './sciana-jelita.js';", "import warstwy from './sciana-jelita.js'; import nowe2 from './nowe-2.js';"),
 ('swiat/mikro.js', "gruczol, sciana", "gruczol, sciana, ...nowe2"),
 # wejścia
 ('swiat/dno-trzon.js', "przycisk: 'Wskocz do dołeczka' }]", "przycisk: 'Wskocz do dołeczka' }, { id: 'pod-sluz', n: 'warstwa śluzu', u: .85, th: .65, cel: 'pod-sluzem', przycisk: 'Zanurkuj pod śluz' }]"),
 ('swiat/gruczol-zoladkowy.js', "przycisk: 'Przeciśnij się w głąb ściany' }]", "przycisk: 'Przeciśnij się w głąb ściany' }, { id: 'do-okladzinowej', n: 'kanalik komórki okładzinowej', s: 31.1, th: -1.06, cel: 'komorka-okladzinowa', przycisk: 'Wejdź do kanalika komórki okładzinowej', zasieg: 2.6 }]"),
 ('swiat/dwunastnica.js', "{ karta: 'k-proba-brodawka', brodawka: true }], wejscia: [],", "{ karta: 'k-proba-brodawka', brodawka: true }], wejscia: [{ id: 'dokrewna', n: 'komórka dokrewna w nabłonku', u: .80, th: -.55, cel: 'komorka-dokrewna', przycisk: 'Wejdź do komórki dokrewnej' }],"),
 # rozdział 16: komórka pęcherzykowa zamiast wejścia do wyspy (pliki wyspy zostają)
 ('swiat/pecherzyk-trzustkowy.js', "rura: 'wyspa', przycisk: 'Przeciśnij się między komórkami ku wyspie'", "rura: 'komorka-t', przycisk: 'Wejdź do komórki pęcherzykowej'"),
 ('swiat/trzustka.js', "import * as WY from './wyspa.js';", "import * as WY from './wyspa.js'; import KT from './komorka-trzustkowa.js'; import { jakoSwiat } from './nowe-2-klocki.js';"),
 ('swiat/trzustka.js', "  zeSzczelina(gl_, [1, .74, .68]);", """  { // BUDOWA-2: komórka pęcherzykowa. Wchodzi się przez szczelinę przy podstawie, wypada przez szczyt do światła tego samego pęcherzyka
    const kt = dod(jakoSwiat(KT, .0002, { jakosc, telefon })), w = pl.wejscia.find(w => w.id == 'miedzy-komorki'), a = przezSciane(pl, w.s, w.th, kt, { sB: 9, gl: .0002, yA: 0, obok: 2 }), c = przezSciane(pl, w.s + 8, .55, kt, { kon: 1, sB: kt.ru.L - 9, gl: .0002, T2: 2.8, obok: 1 }); przejscia['komorka-t'] = a.tam; przejscia['zkomorki-t'] = a.zPowrotem; przejscia['zkomorki-t2'] = c.zPowrotem; a.ustaw(); zeSzczelina(kt, [.62, .46, .92]) } yield;
  zeSzczelina(gl_, [1, .74, .68]);"""),
 # silnik: mikroświat drugiego stopnia o własnej skali (m.wlasna) i koniec, z którego wraca się do rodzica (m.koniecWroc)
 ('gra.js', "skala: m.jedn } } else korzen = rodzic.korzen;", "skala: m.jedn } } else if (m.wlasna) { const r = rodzic.ru, p = r.punkt(w.s, w.th, r.R0(w.s, w.th)), n = r.v3(r.C, w.s).sub(p).applyQuaternion(rodzic.korzen.q).normalize(), T = r.v3(r.T, w.s).applyQuaternion(rodzic.korzen.q), Z = T.addScaledVector(n, -T.dot(n)).normalize(), X = V().crossVectors(n, Z); korzen = { poz: p.applyQuaternion(rodzic.korzen.q).multiplyScalar(rodzic.korzen.skala).add(rodzic.korzen.poz), q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, n, Z)), skala: m.jedn } } else korzen = rodzic.korzen;"),
 # otwór w ścianie rodzica dopasowany do wielkości wejścia dziecka
 ('gra.js', "/ TAU * r.obwod, 1.0, TAU * r.R0(w.s, w.th) / r.obwod)", "/ TAU * r.obwod, w.dr = m.wlasna ? 3.0 * m.jedn / rodzic.korzen.skala : 1, TAU * r.R0(w.s, w.th) / r.obwod)"),
 ('gra.js', "mk1.w.dz.z = lerp(1.0, 1.5, sin(PI * cl(p)) ** .5)", "mk1.w.dz.z = lerp(1.0, 1.5, sin(PI * cl(p)) ** .5) * (mk1.w.dr || 1)"),
 ('gra.js', "przez: [r.punkt(w.s, w.th, R * .62), r.punkt(w.s, w.th, R), d.v3(d.C, 2.2)].map(p => swiatP(m, p))", "przez: [swiatP(m, r.punkt(w.s, w.th, R * .62)), swiatP(m, r.punkt(w.s, w.th, R)), swiatP(q, d.v3(d.C, 2.2))]"),
 ('gra.js', "przez: [...dr, d.v3(d.C, .8), r.punkt(e.s, e.th, R), r.punkt(e.s, e.th, R * .6)].map(p => swiatP(m, p))", "przez: [...[...dr, d.v3(d.C, .8)].map(p => swiatP(M1, p)), ...[r.punkt(e.s, e.th, R), r.punkt(e.s, e.th, R * .6)].map(p => swiatP(m, p))]"),
 ('gra.js', "else if (g.s > r.L - 16) { w = { cel: 'wyplyn' }; t = 'Wypłyń na powierzchnię' }", "else if (g.s > r.L - 16) { w = { cel: mk1.m.koniecWroc ? 'wroc' : 'wyplyn' }; t = mk1.m.koniecWroc ? mk0.m.wroc || 'Wróć' : 'Wypłyń na powierzchnię' }"),
 ('gra.js', "if (!q) return false; q.dokoncz?.(); postaw(q, s ?? 6", "if (!q) for (const sw of J.lista) for (const w of sw.wejscia) { if (q || w.wariant || !MIKRO[w.cel]?.wejscia?.some(z => z.cel == id)) continue; G0 = sw; sw.sKot = w.s; const a = mikro(w); q = mikro(a.wejscia.find(z => z.cel == id), a) } if (!q) return false; q.dokoncz?.(); postaw(q, s ?? 6"),
 # w mikroświecie drugiego stopnia warunek dawał „undefined”, a three.js rysuje wszystko, co nie jest równe false: rodzic wisiał w środku dziecka
 ('gra.js', "if (M.g.visible) M.rysuj?.(g, S, { poz, kw }) }", "if (M.g.visible = !!M.g.visible) M.rysuj?.(g, S, { poz, kw }) }"),
 ('wrogowie/kwas.js', "X.ostrzez('Komórka okładzinowa tryska kwasem. Ujście świeci, zanim ruszy – przejdź po strumieniu.'", "X.ostrzez(p.napis || 'Komórka okładzinowa tryska kwasem. Ujście świeci, zanim ruszy – przejdź po strumieniu.'"),
]
ok = 0
for f, a, b in Z:
    p = os.path.join(G, f); s = open(p, encoding='utf8').read()
    if b in s: ok += 1; continue
    if s.count(a) != 1: print('RĘCZNIE', f, '(' + str(s.count(a)) + ' trafień):', a[:110]); continue
    open(p, 'w', encoding='utf8').write(s.replace(a, b)); ok += 1
print('wpięte', ok, 'z', len(Z))
