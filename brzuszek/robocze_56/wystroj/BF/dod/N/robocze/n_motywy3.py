"""motywy dodatku N, część 3: wersje ostateczne tych, które w małym rozmiarze albo po zmrużeniu oczu przypominały stworka (nadpisują części 1 i 2)"""
from n_wspolne import *

def usta(id='usta'):
    """jama ustna w przekroju poziomym na wysokości zwarcia (przód u góry): wargi i policzki z mięśniem policzkowym, przedsionek (szczelina), wędzidełko wargi,
    dziąsła z łukiem zębowym, język wypełniający jamę ustną właściwą – jak liść z jasnym unerwieniem; ujście przewodu ślinianki przyusznej naprzeciw drugiego trzonowca"""
    P = Piece(id, symm=True, tol=.3)
    O = sym('0,-104 13,-109 32,-106 56,-93 78,-66 91,-30 97,8 98,44 91,74 80,88! 0,96')
    I = sym('0,-80 13,-83 27,-80 45,-68 60,-45 71,-13 77,20 78,52 72,78 66,88! 0,100')
    J = sym('0,-42 15,-39.5 29,-28 38.5,-7 43,18 44.5,44 43,68 36,91 20,104 0,107')
    spod(P, fill(U(O, J)), True, 14)
    ring_ = cut(O, I)
    lip = ring_.intersection(shape('-70,-140! 70,-140! 47,-60! -47,-60!')); chk = ring_.difference(lip.buffer(1.8))
    K = grzebien(Path(curve('0,-103 13,-108 32,-105 56,-92')), 6, 13, 3.6, 90, 0, 1, 1.6)
    P.add(3, cut(lip, both(*K)), soft=.3)
    mid = Path(curve('64,-64 77,-34 84,0 87,38 82,74')); Q = []
    for off, n, ph in ((4.6, 7, 0), (-4.6, 7, .5)):
        for i in range(n):
            t = (i + .5 + ph) / (n + .5)
            if t > .97: continue
            x, y, a = mid.at(mid.L * t); b = (a + 90) * D; Q.append(al(17, 3.6, x + math.cos(b) * off, y + math.sin(b) * off, a))
    P.add(2, cut(chk, both(*Q)), soft=.3)
    P.add(3, sym('0,-83! 5,-82! 2.2,-77 2.2,-71! 0,-71!'), soft=.1)
    arch = Path(curve('0,-60 15,-59 32,-51 45,-34 53,-11 57.5,15 59,42 57,64'))
    gum = ribbon(arch.sub(0, arch.L, 90), lambda t: 25 + 5.5 * t, cap=False); gum = U(gum, mir(gum), sym('0,-72.5 12,-72 12,-47 0,-47.5'))
    P.add(4, soft(gum.intersection(I.buffer(-3.4)), 1.2), soft=.3)
    P.add(6, both(*luk(arch, (17, 14, 14.6, 13.6, 13.6, 19.6, 19, 16.6))), soft=.2)
    # język: liść; nerwy wycięte do jasnego papieru pod spodem
    P.add(1, J.buffer(2.6), soft=0); P.add(5, J.buffer(-3), soft=0)
    H = [ribbon([(0, -30), (0, 96)], lambda t: 5 * math.sin(PI * (.05 + .90 * t)) ** .8)]
    H += [both(d0(L, 5, 6, y + 9, -36)) for y, L in ((-14, 19), (4, 28), (22, 33), (40, 35), (58, 34), (76, 27))]
    P.add(3, cut(J, *H), soft=.25)
    return P

def podniebienie(id='podniebienie'):
    """podniebienie i cieśń gardła jak brama z zasłoną: łuk zębowy, podniebienie twarde z fałdami poprzecznymi, podniebienie miękkie jak kotara z języczkiem-chwostem,
    łuki podniebienne (między nimi migdałek zaznaczony tylko kryptami), w głębi ciemne gardło, z dołu wchodzi nasada języka jak liść"""
    P = Piece(id, symm=True, tol=.32)
    arch = Path(curve('0,-103 16,-101 36,-91 53,-74 63,-52 69,-26 71,2 70,28'))
    gum = ribbon(arch.sub(0, arch.L, 90), lambda t: 23 + 6 * t, cap=False); gum = U(gum, mir(gum), sym('0,-114.6 12,-114 12,-90 0,-91'))
    F = sym('0,-20! 70,-20! 84,14 92,52 94,92 90,116! 0,122'); O1 = sym('0,40 26,44 50,58 62,80 64,122! 0,124!')
    O2 = sym('0,40 17,44 34,57 41,78 42,122! 0,124!')
    spod(P, U(gum, F, sym('0,-90! 60,-60! 66,20! 0,20!')), True, 14, sm=2)
    P.add(2, cut(F, O1, both(*wzdluz(curve('68,18 80,44 84,76 81,110'), 7, 13, 4.4, 0, .02, .98))), soft=.3)
    # łuk podniebienno-gardłowy: jeden pas z dwoma rzędami drobnych nacięć (krypty migdałka)
    lk = curve('32,50 47,64 52.6,84 53,116'); P.add(3, cut(O1.buffer(-1.6), O2, both(*wzdluz(lk, 5, 12, 3.8, 0, .10, .98))), soft=.3)
    P.add(2, cut(O2.buffer(-2.2), both(*[al(9, 3, x, y, 90) for x, y in ((14, 58), (26, 66), (20, 78), (32, 82), (28, 96))])), soft=.2)
    # nasada języka: liść wchodzący z dołu
    J = sym('0,80 13,83 28,93 42,108 51,122! 0,128'); H = [ribbon([(0, 88), (0, 124)], lambda t: 4.6 * math.sin(PI * (.05 + .80 * t)) ** .8, n=14)]
    H += [both(d0(L, 4.4, 5, y, a)) for y, L, a in ((100, 11, -48), (109, 18, -44), (118, 25, -38))]
    P.add(3, cut(J.intersection(F.buffer(1.5)), *H), soft=.25)
    P.add(2, gum, soft=.3)
    hard = sym('0,-91 16,-89 34,-79 48,-63 56,-42 60,-18 60,4! 30,10 0,8'); H = [ribbon([(0, -76), (0, 4)], lambda t: 3.6 * math.sin(PI * (.1 + .8 * t)))]
    for y, L in ((-68, 26), (-51, 36), (-34, 42), (-17, 44)):
        H.append(both(ribbon(curve('6,%f %f,%f %f,%f %f,%f' % (y, 6 + L * .33, y - 5.6, 6 + L * .66, y - 1.4, 6 + L, y - 6)), lambda t: 5.2 * math.sin(PI * (.06 + .9 * t)) ** .7, cap=False)))
    P.add(4, cut(hard, *H), soft=.25)
    # podniebienie miękkie: kotara z fałdami
    V = sym('0,2! 30,4 62,-2! 74,16 79,38 76,56! 63,49 45,41 28,41 13,48 0,50')
    P.add(3, cut(V, both(*[dr(L, 6, x, y, a) for x, y, a, L in ((8, 11, 88, 27), (22, 11, 82, 25), (36, 10, 74, 26), (50, 8, 66, 32))])), soft=.3)
    # języczek jak chwost: gałka i frędzle
    ch = sym('0,41! 6.4,43 9,53 10.4,68! 5.6,73.4! 0,70!'); P.add(5, U(cut(ch, both(al(17, 2.8, 4.6, 60, 82)), al(17, 2.8, 0, 58, 90)), sym('0,31 6.6,33 8.4,38.4 6,43.4 0,45')), soft=.25)
    P.add(6, both(*luk(arch, (16, 13, 14, 13.2, 13.2, 19.4, 18.6, 16), (7.4, 14))), soft=.2)
    return P

def przekroj(id='przekroj'):
    """przekrój poprzeczny prącia jak palmeta wyrastająca z kwiatu: beleczki ciał jamistych rozchodzą się promieniście od cewki, pośrodku przegroda grzebieniasta; ciało gąbczaste = kwiat z gwiaździstą cewką;
    u góry pęczek grzbietowy. Bez białych obwódek i bez dwóch jasnych plam – wtedy układało się to w twarz"""
    P = Piece(id, symm=True, tol=.3)
    S = sym('0,-96 34,-95 68,-78 90,-46 97,-6 92,34 74,68 44,92 18,101 0,102')
    spod(P, S, True, 14)
    r1 = halfring(S.buffer(-4.2)); P.add(2, cut(S, both(*grzebien(r1, 25, 8, 3.6, 90, 0, 1))), soft=.25)
    P.add(1, S.buffer(-15.5), soft=0); P.add(3, S.buffer(-17.5), soft=.3)
    q0 = (0, 44); C = sym('0,-66 26,-66.5 50,-56 67,-34 73,-6 68,20 54,40 38,46! 24,28 12,20 0,18')
    P.add(5, C, soft=.5); inn = C.buffer(-3.2); V = []
    for a in (-83, -70.6, -58.6, -46.8, -35, -22.8, -10):
        L = ray(inn, *q0, a, 220); r0 = 33 if a < -30 else 34.5 if a < -16 else 37
        V.append(T(drop(L - r0, 11.4 - abs(-46 - a) * .034, 1), q0[0] + r0 * math.cos(a * D), q0[1] + r0 * math.sin(a * D), a))
    P.add(2, both(*V), soft=.2)
    P.add(4, both(*[dr((ray(inn, *q0, a, 220) - 34) * .52, 4, q0[0] + (34 + (ray(inn, *q0, a, 220) - 34) * .34) * math.cos(a * D), q0[1] + (34 + (ray(inn, *q0, a, 220) - 34) * .34) * math.sin(a * D), a) for a in (-83, -70.6, -58.6, -46.8, -35, -22.8, -10)]), soft=0)
    P.add(1, U(*[al(7.4, 2.2, 0, y, 0) for y in np.arange(-57, 14, 7.6)]), soft=0)
    pet = U(circ(0, 0, 22, 22), *around(11, lambda i: circ(0, 0, 7.2, 8), 21.6, -90)); sx, sy = 0, 50
    P.add(1, T(pet, sx, sy).buffer(3), soft=.8)
    P.add(5, cut(T(pet, sx, sy), *around(11, lambda i: d0(12, 5.6, 0, 0, 180), 25, -90, sx, sy)), soft=.3)
    P.add(1, T(star(5, 3.8, 9, -90, .8), sx, sy), soft=0)
    P.add(1, U(ell(0, -76.6, 8, 3.8), both(ell(17, -76, 4.2, 2.8, 5), ell(29, -73.4, 3.2, 2.3, 14), ell(39.5, -68.8, 2.4, 1.8, 26))), soft=0)
    return P

def jajnik(id='jajnik'):
    """jajnik jak pisanka pod pochylonym kwiatem: jajowód wychodzi z rogu macicy (u dołu), wstępuje wzdłuż brzegu krezkowego jajnika, zagina się nad jego biegunem górnym i strzępkami obejmuje go z góry (tak leży w miednicy);
    od rogu macicy idzie też więzadło właściwe jajnika; w korze pęcherzyki od najmniejszych do dojrzałego, w rdzeniu gałązka naczyń"""
    P = Piece(id, tol=.34)
    tc = curve('-62,116 -84,84 -90,38 -80,-10 -56,-52 -16,-78 28,-78 58,-58 70,-34'); tp = Path(tc); tw = lambda t: 13 + 18 * max(0, (t - .22) / .78) ** .95
    tube = ribbon(tc, tw, cap=False)
    ov = T(sym('0,-60 24,-55 42,-37 49.5,-6 46.6,27 32,53 13,66 0,68'), 8, 34, 5)
    lc = curve('-58,120 -40,122 -20,116 0,94'); lig = ribbon(lc, lambda t: 11 + 4 * t, cap=False)
    horn = shape('-98,108! -80,101 -58,100 -36,106! -26,118 -28,132! -44,141 -70,145 -100,142! -104,126')
    fx, fy = 72, -28; fim, sl = [], []
    for a, L in ((-30, 34), (-4, 42), (21, 48), (46, 53), (71, 56), (96, 57), (121, 54), (146, 46)):
        fim.append(T(leaf(L, 21, .60), fx, fy, a)); sl.append(dr(L * .48, 5.6, fx + L * .36 * math.cos(a * D), fy + L * .36 * math.sin(a * D), a))
    fim = U(fim, circ(fx, fy, 20))
    spod(P, U(tube, ov, lig, horn, fim), False, 14, start=(0, -100), sm=3)
    # krezka jajowodu: łuk naczyń macicznych i jajnikowych jak wianek wokół jajnika
    vc = np.array([(x + (tw(t) / 2 + 13.6) * math.cos((a + 90) * D), y + (tw(t) / 2 + 13.6) * math.sin((a + 90) * D)) for t in np.linspace(.07, .84, 40) for x, y, a in (tp.at(tp.L * t),)])
    P.add(4, twig(vc, 9, 15.4, 8, 3.8, (1, -1), 44, .05, .95, .5, .12).intersection(U(tube.buffer(24), ov.buffer(24)).difference(U(tube.buffer(2), ov.buffer(2.4)))), soft=.25)
    P.add(2, cut(horn, *[al(13, 3.8, x, y, a) for x, y, a in ((-86, 121, -4), (-68, 120, 0), (-50, 121, 4), (-78, 132, 0), (-60, 132, 2), (-42, 131, 6))]), soft=.3)
    P.add(4, cut(lig, *wzdluz(lc, 4, 12, 4, 0, .12, .80)), soft=.3)
    P.add(3, cut(tube, *[al(np.interp(t, [0, 1], [12, 20]), 5, *tp.at(tp.L * t)[:2], tp.at(tp.L * t)[2] + (24 if i % 2 else -24)) for i, t in enumerate(np.linspace(.05, .90, 13))]), soft=.3)
    P.add(4, ov, soft=.2); P.add(2, ov.buffer(-5), soft=.2)
    P.add(3, twig(curve('-8,66 -3,48 2,28 5,6'), 4, 21, 10.6, 5.2, (1, -1), 46, .22, .84, .5, .3), soft=.3)
    pz = ring(ov.buffer(-15.4), (-20, -4), True); S5, u = [], 8; R_ = (3.0, 3.6, 4.4, 5.4, 6.8, 8.4, 10.2)       # od brzegu krezkowego dołem do coraz dojrzalszych przy strzępkach
    tot = sum(2 * r for r in R_); gap = (pz.L * .69 - tot) / (len(R_) - 1)
    for i, r in enumerate(R_):
        x, y, a = pz.at(u + r); u += 2 * r + gap; g = circ(x, y, r, 12)
        S5.append(cut(g, *around(5, lambda i: d0(r * .52, r * .40, 0, 0, 0), r * .26, -90, x, y)) if r > 5 else g)
    P.add(5, U(S5), soft=.15)
    P.add(1, fim.buffer(2.2), soft=.4)
    P.add(5, cut(fim, *sl, *around(5, lambda i: d0(7, 5, 0, 0, 0), 2.8, -90, fx, fy)), soft=.3)
    return P

def cienkie(id='cienkie'):
    """jelito cienkie jak falbana na wachlarzu krezki: żebra wachlarza to gałęzie tętnicy krezkowej górnej, łuki przy ich końcach – arkady, krople – tętnice proste, na brzegu pętle jelita"""
    from m_cienkie import meander_fan
    P = Piece(id, symm=True, tol=.34); cx, cy = 0, -66; n = 7; a0, a1 = -24, 204
    mid = meander_fan(122, 26, n, a0, a1, 14, cx, cy, .70); half = box(0, -400, 400, 400)
    gut = ribbon(mid, 21, cap=True); gut = U(gut.intersection(half).buffer(.05), mir(gut.intersection(half).buffer(.05)))
    fan = Polygon([(cx - 8, cy - 30), (cx + 8, cy - 30)] + [(cx + 106 * math.cos(a * D), cy + 106 * math.sin(a * D)) for a in np.linspace(a0 - 1, a1 + 1, 90)]).buffer(0)
    spod(P, U(gut, fan), True, 14, sm=3)
    H = []; m = 21; st = (a1 - a0) / m
    for i in range(m): a = a0 + st * (i + .5); H.append(T(drop(19, 8, 1), cx + 73 * math.cos(a * D), cy + 73 * math.sin(a * D), a))
    P.add(2, cut(fan.buffer(-1.5), *H), soft=.3)
    # tętnica krezkowa górna: żebra i arkady
    ang = np.linspace(0, 180, 9); tr = [ribbon(np.array([(0, cy - 28), (0, cy - 10), (0, cy)]), lambda t: 13 - 2 * t, n=8), circ(cx, cy, 8.4, 12)]
    for a in ang: tr.append(ribbon(np.array([(cx, cy), (cx + 30 * math.cos(a * D), cy + 30 * math.sin(a * D)), (cx + 57 * math.cos(a * D), cy + 57 * math.sin(a * D))]), lambda t: 6.4 - 2.6 * t, n=8))
    d = ang[1] - ang[0]
    for a in ang[:-1]:
        q = [(a, 56), (a + d * .22, 63), (a + d * .5, 66.4), (a + d * .78, 63), (a + d, 56)]
        tr.append(ribbon(curve([(cx + r * math.cos(b * D), cy + r * math.sin(b * D)) for b, r in q]), 4.0, n=14))
    P.add(5, cut(U(tr), T(drop0(20, 4.6, 1), 0, cy - 24, 90)), soft=.6)
    p = Path(mid); K = []; m = int(p.L / 13)
    for i in range(m):
        x, y, a = p.at(p.L * (i + .5) / m); s = 1 if i % 2 else -1
        if x > 1.5: K.append(dr(12.6, 4.6, x + math.cos((a + 90 * s) * D) * 9.6, y + math.sin((a + 90 * s) * D) * 9.6, a - 90 * s))
    P.add(4, cut(gut, both(*K)), soft=.3)
    return P

def trzustka(id='trzustka'):
    """trzustka w podkowie dwunastnicy; brodawka dwunastnicza większa to kropla u ujścia przewodu trzustkowego (dawne dwa kółka patrzyły)"""
    from n_motywy2 import trzustka as t0
    P = t0(id); P.L.pop(); P.add(6, dr(17, 8.4, -78.6, 13.4, 176), soft=0)
    return P

def _zab1(id, T0, S0, M0):
    """ząb jednokorzeniowy w przekroju: T0 – obrys, S0 – wnętrze pod szkliwem, M0 – komora i kanał miazgi"""
    P = Piece(id, symm=True, tol=.32); g = sym(T0); spod(P, g, True, 14, sm=1)
    P.add(4, g, soft=.2); P.add(6, soft(g.intersection(sym('0,-140! 60,-140! 60,-26! 20,-19! 0,-30!')).difference(sym(S0)), .5), soft=.2)
    m = sym(M0); P.add(1, m.buffer(2.6), soft=.3); P.add(5, m, soft=.2); return P

def zab_s(id='zab_s'):
    """siekacz przyśrodkowy górny w przekroju: korona z prostym brzegiem siecznym, dwa rogi komory, jeden korzeń"""
    return _zab1(id, '0,-82! 15,-82.6 26,-79 30,-71 28.6,-52 23,-32 19.6,-20 18.6,12 14.6,48 8,78 0,88', '0,-67 11,-68 18.4,-61 19,-46 15.4,-28 14,-14! 0,-6', '0,-46! 5.4,-52 8.4,-45 7,-26 6,0 4.8,26 3.2,52 1.6,72 0,77!')

def zab_k(id='zab_k'):
    """kieł górny w przekroju: korona z jednym guzkiem, najdłuższy korzeń"""
    return _zab1(id, '0,-96! 9,-85 24,-66 29,-50 24,-30 20,-18 19.4,14 15.6,54 8.6,90 0,102', '0,-78! 6,-71 16,-58 19,-46 15.6,-28 14,-14! 0,-6', '0,-62 5,-52 7.6,-34 7,-6 5.6,28 3.8,58 1.8,82 0,89!')

def jadro_s(id='jadro_s'):
    """powrózek nasienny, na którym wisi jądro (motyw pisanka_j doklejany w tym samym układzie, środek jaja w (0,150)): nasieniowód wstępuje od ogona najądrza, obok niego tętnica jądrowa opleciona splotem wiciowatym jak warkocz,
    coraz szerszym ku jądru; (0,0) = górny koniec"""
    P = Piece(id, tol=.34)
    vd = curve('-4,213 -24,222 -46,214 -62,190 -66,156 -62,120 -46,88 -28,62 -16,34 -12,0'); vp = Path(vd)
    t = np.linspace(0, 1, 90); cx = 6 + 13 * t; A = 4.6 + 8.6 * t; ph = 2 * PI * 2.5 * t ** .92
    sa = np.column_stack([cx + A * np.sin(ph), 2 + 98 * t]); sb = np.column_stack([cx - A * np.sin(ph), 2 + 98 * t]); w = lambda u: 6.4 + 1.8 * u
    LI = [(-52, 92, -160, 38, 18), (-24, 48, -166, 34, 16), (-67, 152, 174, 32, 15), (22, 34, -20, 36, 17), (30, 70, -4, 40, 19)]
    lv = [T(leaf(l, w_, .5), x, y, a) for x, y, a, l, w_ in LI]; core = Polygon(np.vstack([np.column_stack([cx - A - 2, 2 + 98 * t]), np.column_stack([cx + A + 2, 2 + 98 * t])[::-1]])).buffer(0)
    spod(P, U(ribbon(vd, 14), core, *lv, shape('-50,98! -18,20! 16,20! 34,102! 0,122!')), False, 14, start=(0, -8), sm=4)
    P.add(3, U(*[cut(g, d0(l * .52, 4.4, x + l * .27 * math.cos(a * D), y + l * .27 * math.sin(a * D), a)) for g, (x, y, a, l, w_) in zip(lv, LI)]), soft=.3)
    P.add(3, ribbon(sa, w, n=60), soft=.2); g = ribbon(sb, w, n=60); P.add(1, g.buffer(1.7), soft=0); P.add(4, cut(g, *wzdluz(sb, 9, 8.6, 2.6, 0, .03, .98)), soft=.2)
    P.add(5, cut(ribbon(vd, lambda t: 13 - 2 * t), *wzdluz(vd, 16, 11.4, 3.8, 0, .03, .98)), soft=.3)
    return P

ALL = dict(jadro_s=jadro_s, zab_s=zab_s, zab_k=zab_k, usta=usta, podniebienie=podniebienie, przekroj=przekroj, jajnik=jajnik, cienkie=cienkie, trzustka=trzustka)
