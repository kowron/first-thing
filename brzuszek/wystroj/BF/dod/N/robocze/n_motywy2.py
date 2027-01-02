"""motywy dodatku N, część 2: narządy do nagłówków i miniatur (rysunek spokojniejszy, nacięcia większe – czytelne od 60 px)"""
from n_wspolne import *
from n_motywy import jagody

def podniebienie(id='podniebienie'):
    """podniebienie i cieśń gardła jak brama z zasłoną: łuk zębowy, podniebienie twarde z fałdami poprzecznymi, podniebienie miękkie jak zasłona z języczkiem-chwostem, dwa łuki, między nimi migdałki, niżej nasada języka"""
    P = Piece(id, symm=True, tol=.32)
    arch = Path(curve('0,-103 16,-101 36,-91 53,-74 63,-52 69,-26 71,2 70,28'))
    gum = ribbon(arch.sub(0, arch.L, 90), lambda t: 23 + 6 * t, cap=False); gum = U(gum, mir(gum), sym('0,-114.6 12,-114 12,-90 0,-91'))
    F = sym('0,-20! 70,-20! 84,14 92,52 94,92 90,116! 0,122'); O1 = sym('0,44 26,48 48,60 58,80 60,122! 0,124!')
    O2 = sym('0,44 18,47 34,58 41,78 42,122! 0,124!')
    spod(P, U(gum, F, sym('0,-90! 60,-60! 66,20! 0,20!')), True, 14, sm=2)
    # tylna ściana gardła w głębi bramy: grudki chłonne jak gwiazdki
    P.add(2, cut(O2.buffer(1), both(*[T(star(5, 1.2, 3.8, -90), x, y) for x, y in ((13, 88), (28, 80), (25, 99))]), T(star(5, 1.2, 3.8, -90), 0, 99)), soft=0)
    # łuk podniebienno-gardłowy, migdałek, łuk podniebienno-językowy
    P.add(3, cut(O1.buffer(1), O2, both(*wzdluz(curve('30,56 47,70 51,92 51,116'), 4, 11, 3.6, 0, .1, .96))), soft=.3)
    ton = T(shape('0,-24! 9,-12 11,3 8,16 0,25! -8,14 -10,1 -8,-13'), 57, 88, -3)
    P.add(4, both(cut(ton, *[T(star(5, 1.0, 3.2, -90), 52.6 + x, 88 + y) for x, y in ((1, -11), (-1.6, 1), (1, 13))])), soft=.1)
    P.add(2, cut(F, O1, both(*wzdluz(curve('66,18 77,44 80,76 78,110'), 6, 13, 4.2, 0, .02, .98, 5.4), *wzdluz(curve('66,18 77,44 80,76 78,110'), 5, 13, 4.2, 0, .10, .90, -4.6))), soft=.3)
    # nasada języka
    J = sym('0,104 26,102 52,106 72,113 80,122! 0,128'); P.add(3, cut(J.intersection(F.buffer(2)), both(*[al(9, 3.4, x, y, a) for x, y, a in ((14, 113, 4), (32, 112, 8), (50, 115.4, 14))]), al(9, 3.4, 0, 113, 0)), soft=.3)
    P.add(2, gum, soft=.3)
    hard = sym('0,-91 16,-89 34,-79 48,-63 56,-42 60,-18 60,4! 30,10 0,8'); H = [ribbon([(0, -76), (0, 4)], lambda t: 3.6 * math.sin(PI * (.1 + .8 * t)))]
    for y, L in ((-68, 26), (-51, 36), (-34, 42), (-17, 44)):
        H.append(both(ribbon(curve('6,%f %f,%f %f,%f %f,%f' % (y, 6 + L * .33, y - 5.6, 6 + L * .66, y - 1.4, 6 + L, y - 6)), lambda t: 5.2 * math.sin(PI * (.06 + .9 * t)) ** .7, cap=False)))
    P.add(4, cut(hard, *H), soft=.25)
    # podniebienie miękkie: zasłona z fałdami, języczek
    V = sym('0,2! 30,4 62,-2! 74,16 78,38 74,54! 62,50 44,42 28,42 14,49 0,51')
    P.add(3, cut(V, both(*[dr(L, 6, x, y, a) for x, y, a, L in ((8, 12, 88, 26), (22, 12, 82, 24), (36, 11, 74, 25), (50, 9, 66, 31))])), soft=.3)
    P.add(5, cut(U(sym('0,34! 9,40 11,52 7.4,68 0,75'), circ(0, 40, 9.4)), dr(22, 5.4, 0, 45, 90)), soft=.4)
    P.add(6, both(*luk(arch, (16, 13, 14, 13.2, 13.2, 19.4, 18.6, 16), (7.4, 14))), soft=.2)
    return P

def gardlo(id='gardlo'):
    """gardło od tyłu jak kwiat lilii: zwieracze górny, środkowy i dolny zachodzą na siebie jak płatki, pośrodku szew gardła, u dołu trójkąt Killiana i przełyk jako łodyga"""
    P = Piece(id, symm=True, tol=.32)
    base = sym('0,-134! 30,-134! 62,-128 80,-116! 74,-96 62,-80! 0,-78!')
    sup = sym('0,-108! 28,-97 52,-95 70,-102! 72,-72 64,-40 54,-14! 0,-4!')
    mid = sym('0,-70! 14,-53 36,-37 58,-32 78,-38! 76,-16 64,12 46,40! 0,42!')
    inf = sym('0,-28! 10,-10 30,8 52,15 71,10! 70,34 58,66 40,92 25,106! 0,108!')
    oes = sym('0,70! 21,70! 20,100 17.4,124 19,152! 0,152!')
    spod(P, U(base, sup, mid, inf, oes), True, 14, sm=1)
    P.add(4, cut(base, T(drop0(26, 7, 1), 0, -128, 90), both(*[dr(17, 5, x, y, 92 - x * .1) for x, y in ((17, -122), (33, -121), (49, -118))])), soft=.3)
    P.add(5, cut(oes, both(d0(30, 4.6, 7, 112, 88)), d0(34, 4.8, 0, 112, 90)), soft=.3)
    def fib(g, rows, w=4.8):
        H = []
        for (x0, y0), (cx, cy), (x1, y1), n in rows:
            p = Path(curve('%f,%f %f,%f %f,%f' % (x0, y0, cx, cy, x1, y1)))
            for i in range(n): H.append(ribbon(p.sub(p.L * i / n + 1.8, p.L * (i + 1) / n - 1.8, 16), lambda t: .3 + w * math.sin(PI * t) ** .8, cap=False, n=16))
        return cut(g, both(*H).intersection(g.buffer(-2)), ribbon([(0, g.bounds[1] + 10), (0, g.bounds[3] - 4)], lambda t: 2.4 * math.sin(PI * (.08 + .84 * t))))
    P.add(2, fib(sup, [((5, -90), (30, -80), (68, -86), 2), ((5, -74), (32, -64), (68, -70), 2), ((5, -58), (32, -48), (64, -53), 2)]), soft=.3)
    P.add(3, fib(mid, [((5, -51), (30, -31), (70, -28), 2), ((5, -35), (30, -17), (68, -18), 2), ((5, -19), (30, -3), (62, -7), 2)]), soft=.3)
    P.add(2, fib(inf, [((5, -8), (28, 17), (64, 22), 2), ((5, 9), (28, 33), (63, 35), 2), ((5, 26), (26, 49), (57, 49), 2), ((5, 43), (24, 64), (50, 63), 2), ((5, 60), (20, 76), (42, 77), 1)]), soft=.3)
    P.add(4, cut(inf.intersection(sym('0,88! 60,80! 60,130! 0,130!')).buffer(-1), both(al(18, 4, 13, 97, -8))), soft=.3)
    P.add(5, sym('0,66! 12,80 18,87! 0,89!'), soft=.4)
    return P

def cienkie(id='cienkie'):
    """jelito cienkie jak falbana na wachlarzu krezki: tętnica krezkowa górna wchodzi od góry i dzieli się na gałęzie, dalej arkady i tętnice proste, na brzegu pętle jelita"""
    from m_cienkie import meander_fan
    P = Piece(id, symm=True, tol=.34); cx, cy = 0, -62; n = 9; a0, a1 = -26, 206
    mid = meander_fan(122, 23, n, a0, a1, 14, cx, cy, .62); half = box(0, -400, 400, 400)
    gut = ribbon(mid, 17, cap=True); gut = U(gut.intersection(half).buffer(.05), mir(gut.intersection(half).buffer(.05)))
    fan = Polygon([(cx - 9, cy - 34), (cx + 9, cy - 34)] + [(cx + 112 * math.cos(a * D), cy + 112 * math.sin(a * D)) for a in np.linspace(a0 - 2, a1 + 2, 90)]).buffer(0)
    spod(P, U(gut, fan), True, 14, sm=3)
    H = []; st = 232 / 26
    for i in range(26):       # tętnice proste
        a = a0 + st * (i + .5); H.append(T(drop(17, 7.4, 1), cx + 74 * math.cos(a * D), cy + 74 * math.sin(a * D), a))
    def okno(a, r0, r1, st, m=4.4):
        h0, h1 = 2 * PI * r0 * st / 720 - m / 2, 2 * PI * r1 * st / 720 - m / 2
        return T(shape('%f,%f! %f,0 %f,%f! %f,%f %f,0 %f,%f' % (r0, h0, r0 + 1, r0, -h0, r0 + (r1 - r0) * .62, -h1 * .98, r1, r0 + (r1 - r0) * .62, h1 * .98), .6), cx, cy, a)
    for i in range(13): H.append(okno(a0 + 232 / 13 * (i + .5), 51, 69, 232 / 13))
    for i in range(8): H.append(okno(a0 + 232 / 8 * (i + .5), 29, 46, 232 / 8))
    P.add(4, cut(fan.buffer(-1.5), *H), soft=.3)
    tr = [ribbon(np.array([(0, cy - 34), (0, cy), (0, cy + 47)]), lambda t: 13 - 7.6 * t, n=16)]
    for y0, a, L in ((-14, 8, 47), (-2, 34, 48), (10, 62, 43)):
        e = (L * math.cos(a * D), cy + 2 + L * math.sin(a * D)); tr.append(both(ribbon(curve([(0, cy + y0), (e[0] * .55, cy + y0 + (e[1] - cy - y0) * .28), e]), lambda t: 7.4 - 4 * t, n=16)))
    P.add(5, cut(U(tr), T(drop0(22, 4.6, 1), 0, cy - 28, 90)), soft=.7)
    p = Path(mid); K = []; m = int(p.L / 11.4)
    for i in range(m):
        x, y, a = p.at(p.L * (i + .5) / m); s = 1 if i % 2 else -1
        if x > 1.5: K.append(dr(10.4, 4, x + math.cos((a + 90 * s) * D) * 8, y + math.sin((a + 90 * s) * D) * 8, a - 90 * s))
    P.add(2, cut(gut, both(*K)), soft=.3)
    return P

def pecherzyk(id='pecherzyk'):
    """pęcherzyk żółciowy jak gruszka na gałązce: przewody wątrobowe prawy i lewy, przewód wątrobowy wspólny, przewód pęcherzykowy z fałdem spiralnym, przewód żółciowy wspólny; (0,0) = górny koniec gałązki"""
    P = Piece(id, tol=.34)
    gb = shape('-28,60 -18,74 -13,96 -12,124 -22,150 -47,164 -72,155 -84,130 -79,104 -64,84 -51,66 -40,57')
    tc = curve('16,30 13,56 11,84 14,116 24,148 38,172'); cc = curve('11,80 0,66 -12,58 -24,58 -36,64')
    rc, lc = curve('16,34 0,20 -20,8 -36,-14'), curve('16,34 32,18 52,6 68,-16')
    cp, tp = Path(cc), Path(tc)
    ducts = [ribbon(tc, lambda t: 13 + 2 * math.sin(PI * t) - 3 * t), ribbon(cc, lambda t: 10 + 2.2 * math.sin(t * PI * 6)), ribbon(rc, lambda t: 11 - 3 * t), ribbon(lc, lambda t: 11 - 3 * t),
             ribbon(curve('-8,15 -30,18 -50,10'), lambda t: 6.6 - 2.4 * t), ribbon(curve('40,12 60,18 80,12'), lambda t: 6.6 - 2.4 * t)]
    LI = [(-49, 10, 172, 34, 17), (-36, -12, -128, 30, 15), (79, 12, 6, 34, 17), (67, -14, -52, 30, 15), (14, 108, -20, 44, 21), (15, 122, 152, 0, 0), (22, 142, 14, 36, 17)]; LI = [l for l in LI if l[3]]
    lv = [T(leaf(l, w, .5), x, y, a) for x, y, a, l, w in LI]
    spod(P, U(gb, *[d.buffer(1.6) for d in ducts], *[l.buffer(1.5) for l in lv]), False, 14, start=(16, -20), sm=2.4)
    P.add(3, U(*[cut(g, d0(l * .52, 4.4, x + l * .27 * math.cos(a * D), y + l * .27 * math.sin(a * D), a)) for g, (x, y, a, l, w) in zip(lv, LI)]), soft=.3)
    P.add(3, cut(U(*ducts), *wzdluz(tc, 8, 12, 4, 0, .06, .97), *wzdluz(rc, 3, 10, 3.4, 0, .2, .98), *wzdluz(lc, 3, 10, 3.4, 0, .2, .98), *[al(7, 2.8, *cp.at(cp.L * t)[:2], cp.at(cp.L * t)[2] + 62) for t in (.24, .40, .56, .72)]), soft=.4)
    # pęcherzyk: siateczka fałdów śluzówki układa się w łuski
    H = [channel(gb, 7, 4.4, 7, 7, start=(-34, 60))]; inn = gb.buffer(-15)
    for r in range(8):
        for c_ in range(5):
            x, y = -78 + c_ * 15 + (7.5 if r % 2 else 0), 84 + r * 9.6; g = Polygon([(x - 5.4, y), (x, y - 7), (x + 5.4, y), (x, y + 7)])
            if inn.intersection(g).area > g.area * .86: H.append(g)
    P.add(5, cut(gb, *H), soft=.4)
    return P

def zolc(id='zolc'):
    """drzewo żółciowe (jak w prototypie), poprawiony przebieg: przewód żółciowy wspólny schodzi za częścią górną dwunastnicy i uchodzi na brodawce w jej części zstępującej od wewnątrz podkowy"""
    P = Piece(id, tol=.28)
    crown = sym('0,-104 30,-116 62,-108 86,-86 98,-54 88,-26 58,-18 30,-26 14,-14 0,-10')
    gb = shape('-34,18 -22,24 -22,40 -34,64 -46,92 -66,104 -84,94 -88,72 -78,50 -58,32')
    trunk = curve('0,-40 1,-14 3,8 10,32 26,52 46,64 58,74 57,88 44,95'); cys = curve('2,10 -10,7 -18,15 -28,18 -34,24')
    duo = curve('100,42 78,34 52,34 32,46 27,70 31,96 47,113 72,117 98,110')
    dg = ribbon(duo, lambda t: 26 - 2 * t)
    spod(P, U(crown, gb, ribbon(trunk, 13), ribbon(cys, 12), dg, shape('30,40! 90,40! 90,112! 40,112!')), False, 12.4, start=(0, -110), sm=1.5)
    B = [('0,-44 14,-56 30,-66 46,-84 52,-100', 7.4, 2), ('30,-66 52,-66 72,-56 84,-42', 4.6, 1.8), ('16,-58 18,-78 14,-96', 4, 1.8), ('50,-66 66,-78 80,-82', 3.2, 1.6), ('22,-61 42,-48 54,-32', 3.6, 1.6)]
    tree = both(*[ribbon(curve(c), lambda t, a=a, b=b: a + (b - a) * t) for c, a, b in B])
    ls = [(52, -100, -80), (84, -42, 40), (14, -98, -95), (80, -82, -10), (54, -32, 55)]
    lv = both(*[T(leaf(11, 6, .5), x, y, a) for x, y, a in ls], *[T(leaf(9.6, 5, .5), x, y, a) for x, y, a in ((38, -75, -5), (39, -75, -105), (64, -61.5, -60), (17.5, -77, -45), (17.5, -77, 215), (45, -45, 110))])
    lob = [U(*around(6, lambda i: d0(4.6, 3.2, 0, 0, 0), 1.8, -90, sx * x, y)) for x, y in ((31, -97), (66, -96), (88, -62), (66, -44), (31, -38)) for sx in (1, -1)] + [U(*around(6, lambda i: d0(4.6, 3.2, 0, 0, 0), 1.8, -90, 0, -80))]
    P.add(2, cut(crown, *lob, tree.buffer(1.5), lv.buffer(1.3)), soft=.25)
    # przewód żółciowy wspólny pod dwunastnicą
    tp = Path(trunk); tk = ribbon(trunk, lambda t: 9.6 - .8 * t + 1.6 * math.sin(PI * t))
    P.add(5, cut(U(tree, lv, tk, ribbon(cys, lambda t: 6.8 + 1.2 * math.sin(t * PI * 7))), *[al(10, 3, *tp.at(16 + i * 15.4)) for i in range(11)], circ(0, -45, 2)), soft=.35)
    dp = Path(duo); K = []
    for i in range(int((dp.L - 8) / 12)):
        x, y, a = dp.at(8 + i * 12)
        for sd in (1, -1): K.append(dr(9.6, 3.6, x + math.cos((a + 90 * sd) * D) * 12, y + math.sin((a + 90 * sd) * D) * 12, a - 90 * sd))
    P.add(3, cut(dg, *K), soft=.25)
    inn = gb.buffer(-4.6); H = []
    for r in range(8):
        for c in range(6):
            g = ell(-92 + c * 13 + (6.5 if r % 2 else 0), 29 + r * 11, 4.7, 4).intersection(inn)
            if g.area > 32: H.append(g)
    P.add(4, cut(gb, *H), soft=.4)
    P.add(6, cut(circ(41.4, 96, 5.6, 12), circ(41.4, 96, 2)), soft=0)
    return P

def jadro_s(id='jadro_s'):
    """powrózek nasienny z nasieniowodem: łodyga, na której wisi jądro (motyw pisanka_j doklejany w tym samym układzie, środek jaja w (0,150)); splot wiciowaty jak wić z listkami; (0,0) = górny koniec"""
    P = Piece(id, tol=.34)
    vd = curve('-4,213 -24,222 -46,214 -62,190 -66,156 -62,120 -46,88 -26,62 -12,34 -6,0'); vp = Path(vd)
    wi = curve('14,96 2,78 8,58 -4,40 8,22 4,0'); wp = Path(wi)
    LI = [(*wp.at(wp.L * t)[:2], a, l, w) for t, a, l, w in ((.10, -18, 40, 19), (.36, 4, 40, 19), (.62, -20, 36, 17), (.86, 6, 30, 14))] + [(-46, 86, -158, 38, 18), (-16, 40, -166, 32, 15), (-66, 150, 172, 30, 14)]
    lv = [T(leaf(l, w, .5), x, y, a) for x, y, a, l, w in LI]
    spod(P, U(ribbon(vd, 14), ribbon(wi, 9), *lv, shape('-46,96! -8,20! 20,20! 26,100! 0,120!')), False, 14, start=(0, -8), sm=5)
    P.add(3, U(*[cut(g, d0(l * .52, 4.4, x + l * .27 * math.cos(a * D), y + l * .27 * math.sin(a * D), a)) for g, (x, y, a, l, w) in zip(lv, LI)]), soft=.3)
    P.add(4, cut(ribbon(wi, lambda t: 9 - 1.6 * t), *wzdluz(wi, 6, 10, 3, 0, .06, .96)), soft=.3)
    P.add(5, cut(ribbon(vd, lambda t: 13 - 2 * t), *wzdluz(vd, 16, 11.4, 3.8, 0, .03, .98)), soft=.3)
    return P

def srom(id='srom'):
    """srom niewieści jak pąk lelii: wzgórek z gałązką, wargi większe i mniejsze jak płatki, łechtaczka z napletkiem, ujście cewki i pochwy w przedsionku"""
    P = Piece(id, symm=True, tol=.32)
    O = sym('0,-116 28,-115 56,-104 70,-80 71,-42 69,0 61,42 46,78 25,104 8,117 0,120')
    spod(P, O, True, 14)
    inn = sym('0,-72 12,-65 29,-38 37,0 33,42 20,77 7,95 0,99'); H = []; p1 = Path(curve('36,-70 51,-48 55,-8 50,36 37,72 17,101'))
    for i in range(9):
        x, y, a = p1.at(9 + i * 20.4); H.append(T(drop0(20 - abs(i - 4) * 1.3, 7.4, 1.05), x - 8 * math.cos((a - 78) * D), y - 8 * math.sin((a - 78) * D), a - 78))
    tw = both(twig(curve('3,-74 8,-88 20,-98 38,-98'), 3, 14, 7.4, 4, (1, -1), 48, .22, .86, .5, .3))
    P.add(2, cut(O, inn, both(*H), tw, T(drop0(22, 8, 1.1), 0, -82, -90)), soft=.3)
    P.add(3, inn.buffer(3.6), soft=0); P.add(1, inn.buffer(-1), soft=0)
    lm = shape('0,-68! 11,-61 26,-36 33,0 29,42 16,74 0,88! 5,62 12,36 14,6 10,-20 0,-42!'); K = []; p2 = Path(curve('10,-48 21,-28 25,2 22.4,34 12,62'))
    for i in range(7):
        x, y, a = p2.at(6 + i * 16.4); K.append(T(drop0(14.4 - abs(i - 3.2) * 1.3, 5.2, 1), x - 5.4 * math.cos((a - 70) * D), y - 5.4 * math.sin((a - 70) * D), a - 70))
    P.add(3, sym('0,-42 9,-24 14.4,4 12.6,36 6,62 0,80'), soft=.1); P.add(4, both(cut(lm, *K)), soft=.25)
    P.add(3, sym('0,-68 9,-60 11,-49 7,-40 0,-37.5'), soft=.2); P.add(5, sym('0,-59 6,-52 6,-46 3,-42 0,-41.4'), soft=.1)
    P.add(5, cut(U(circ(0, -11, 5, 12), *around(6, lambda i: circ(0, 0, 2.6, 6), 4.8, -90, 0, -11)), circ(0, -11, 2)), soft=0)
    va = sym('0,10 6.4,16 8.2,30 5,46 0,54'); hv = halfring(va.buffer(1)); P.add(5, U(va.buffer(1.4), both(*[circ(*hv.at(hv.L * (i + .5) / 6)[:2], 3.6, 8) for i in range(6)])), soft=.2); P.add(1, va, soft=0)
    return P

def dno(id='dno'):
    """dno miednicy od dołu jak romb: kości (spojenie, guzy kulszowe, guziczna) z białego papieru, z przodu trójkąt moczowo-płciowy, z tyłu wachlarz dźwigacza odbytu; zwieracz odbytu jak pąk"""
    P = Piece(id, symm=True, tol=.32)
    R = sym('0,-114! 14,-110 54,-62 96,-14 110,2! 100,18 60,70 22,110 0,120!'); spod(P, R, True, 14, buf=4.2)
    inn = sym('0,-88! 8,-84 42,-46 76,-4! 44,44 14,84 0,92!')
    e1, e2 = curve('11,-99 46,-57 84,-10'), curve('85,19 51,61 13,103')
    P.add(2, cut(R, inn, both(*wzdluz(e1, 8, 12, 4.4), *wzdluz(e2, 8, 12, 4.4))), soft=.3)
    P.add(6, U(sym('0,-110 11,-105 14,-95 8,-86 0,-83'), sym('0,84 9,89 11,99 6,111 0,115')), soft=.2)
    P.add(3, both(cut(T(shape('0,-19! 11,-10 14,3 10,16 0,21! -9,13 -12,1 -9,-11'), 92.5, 3, 38), *[al(15, 4, 92.5 + q * math.cos(38 * D), 3 + q * math.sin(38 * D), 128) for q in (-4.6, 4.6)])), soft=.2)
    P.add(1, U(al(14, 3.4, 0, -96, 90), al(16, 3.4, 0, 99, 90)), soft=0)
    # dźwigacz odbytu: wachlarz włókien
    lev = shape('3,4! 34,-2 72,0! 44,40 14,82 3,88!'); F = []; q = Path(curve('67,2 45,36 18,76 7,86'))
    for i in range(6):
        t = i / 5; x, y, a = q.at(q.L * (.04 + .90 * t)); d = math.hypot(x, y - 38); b = math.degrees(math.atan2(y - 38, x)); r0 = 24 + 6 * t
        if d - r0 > 9: F.append(T(drop(d - r0 - 3, 6 + 2.6 * math.sin(PI * t), 1), r0 * math.cos(b * D), 38 + r0 * math.sin(b * D), b))
    P.add(3, both(cut(lev, *F)), soft=.3)
    # trójkąt moczowo-płciowy: mięsień kulszowo-jamisty wzdłuż ramy, opuszkowo-gąbczasty pośrodku
    P.add(4, sym('0,-84! 8,-80 40,-44 72,-3! 40,-5 0,-3!'), soft=.2)
    ic = curve('11,-71 34,-45 60,-11'); P.add(3, both(cut(ribbon(ic, lambda t: 6 + 8 * math.sin(PI * t * .92)), *wzdluz(ic, 5, 12, 4, 0, .1, .98))), soft=.3)
    P.add(2, both(cut(shape('2.4,-62! 10,-52 18,-34 17,-14 9,0 2.4,2!'), *[dr(11, 4.2, 5, -46 + i * 13, 22) for i in range(4)])), soft=.3)
    P.add(5, both(cut(shape('0,-3! 30,-8 66,-8! 68,5! 30,6 0,8.4!'), *[al(13, 4, 18 + i * 16, .2 - i * .5, -2) for i in range(3)])), soft=.3)
    # zwieracz odbytu: pąk zwężony ku kości guzicznej, w środku gwiaździste światło
    bud = sym('0,8! 11,15 18,32 15,52 7,66 0,76!'); P.add(1, bud.buffer(2.4), soft=0)
    P.add(5, cut(bud, both(dr(13, 5, 6, 26, -52), dr(13, 5.4, 9.4, 37, -4), dr(12, 5, 6, 47, 48)), dr(12, 4.6, 0, 52, 90), T(star(6, 3.2, 8, -90, .7), 0, 37)), soft=.2)
    return P

def sciana(id='sciana'):
    """ściana przewodu pokarmowego na przekroju jak gwiozda: mięśniówka podłużna (włókna cięte w poprzek), splot, mięśniówka okrężna, podśluzówka z naczyniami, kosmki wokół światła"""
    P = Piece(id, symm=True, tol=.3); N = 12; st = 360 / N
    P.add(1, cut(U(circ(0, 0, 104, 40), *around(36, lambda i: circ(0, 0, 9.6, 8), 104, -85)), *around(36, lambda i: circ(0, 0, 2.2, 6), 106.4, -85)), soft=0)
    P.add(2, cut(circ(0, 0, 101, 40), *around(48, lambda i: circ(0, 0, 2.3, 6), 93, -90 + 3.75)), soft=0)
    P.add(1, circ(0, 0, 86, 40), soft=0)
    P.add(5, U(*around(24, lambda i: Polygon([(-3, 0), (0, -3.6), (3, 0), (0, 3.6)]), 82.4, -82.5)), soft=0)
    P.add(3, cut(circ(0, 0, 79, 40), *[T(cres(70, 4.4, 360 / 12 - 9, .7), 0, 0, -90 + 30 * i) for i in range(12)]), soft=.2)
    tul = U(d0(11, 5, 0, 0, 0), d0(8, 3.8, -.6, -2, -42), d0(8, 3.8, -.6, 2, 42))
    P.add(4, cut(circ(0, 0, 61, 36), *around(N, lambda i: tul, 48.4, -90 + st / 2)), soft=.2)
    P.add(1, circ(0, 0, 45, 32), soft=0)
    vil = shape('0,-9! 5,-6 14,-5.4 22,-4.4 25,0 22,4.4 14,5.4 5,6 0,9!', .5); mu = U(circ(0, 0, 43, 32).difference(circ(0, 0, 38, 32)), *around(N, lambda i: T(vil, 0, 0, 180), 39.6, -90))
    P.add(5, cut(mu, *around(N, lambda i: al(13, 3.6, -11, 0, 0), 38, -90)), soft=.3)
    return P

def zab_s(id='zab_s'):
    """siekacz górny od strony wargowej: korona o prostym brzegu z trzema guzkami, szyjka, pojedynczy korzeń z kanałem"""
    P = Piece(id, symm=True, tol=.32)
    k = sym('0,-78! 9,-79.5 20,-77 25,-70 24,-50 18,-28 14,-14! 7,-19 0,-20.5'); r = sym('0,-24! 15,-18! 15,4 12,34 7,66 0,78')
    spod(P, U(k, r), True, 14, sm=1); P.add(4, cut(r, dr(66, 7, 0, 60, -90)), soft=.3); P.add(6, cut(k, both(al(26, 3.8, 11, -58, 86)), al(28, 3.8, 0, -58, 90)), soft=.2); return P

def zab_k(id='zab_k'):
    """kieł górny: korona z jednym guzkiem, najdłuższy korzeń"""
    P = Piece(id, symm=True, tol=.32)
    k = sym('0,-88! 8,-80 20,-62 24,-46 19,-26 15,-14! 7,-20 0,-22'); r = sym('0,-26! 16,-18! 16.4,8 13,46 7.4,80 0,94')
    spod(P, U(k, r), True, 14, sm=1); P.add(4, cut(r, dr(82, 7.6, 0, 74, -90)), soft=.3); P.add(6, cut(k, both(al(26, 3.8, 11, -48, 78)), al(34, 4, 0, -56, 90)), soft=.2); return P

def siec(id='siec'):
    """otrzewna: sieć większa jak koronkowa zapaska zwisająca z okrężnicy poprzecznej; oczka sieci, naczynia, falbanka u dołu"""
    from m_grube import haustra
    P = Piece(id, symm=True, tol=.34)
    top = curve('-84,-60 -56,-48 -28,-41 0,-39 28,-41 56,-48 84,-60')
    A = sym('0,-42! 40,-44 76,-56! 82,-14 91,34 100,82 104,104! 0,112!'); A = U(A.intersection(box(-200, -100, 200, 96)), *[circ(x, 96 + (1 - abs(x) / 90) * 5, 17.4, 12) for x in (-86, -51.6, -17.2, 17.2, 51.6, 86)])
    spod(P, U(A, ribbon(top, 34)), True, 14, sm=1)
    H = []; dx, dy = 23, 28; inn = A.buffer(-5).intersection(box(-200, -100, 200, 82)); ves = both(ribbon(curve('46,-36 50,0 56,34 62,66'), 11), ribbon([(0, -30), (0, 72)], 9))
    for r in range(-3, 12):
        for c in range(-6, 7):
            x = c * dx + (dx / 2 if r % 2 else 0); y = -26 + r * dy / 2; g = Polygon([(x - dx * .37, y), (x, y - dy * .37), (x + dx * .37, y), (x, y + dy * .37)])
            q = g.intersection(inn).difference(ves)
            if x > -1 and q.area > g.area * .55: H.append(max(q.geoms, key=lambda z: z.area) if hasattr(q, 'geoms') else q)
    P.add(4, cut(A.buffer(-.6), both(*H)), soft=.3)
    P.add(3, cut(A.difference(sym('0,-90! 140,-90! 140,83! 0,88!')), both(*[g for x in (17.2, 51.6, 86) for y in (95 + (1 - x / 90) * 5,) for g in (T(drop0(16, 8, 1.1), x, y - 5, 90), d0(11, 4.8, x - 7, y - 1, 120), d0(11, 4.8, x + 7, y - 1, 60))])), soft=.4)
    P.add(2, U(twig(curve('0,-30 0,0 0,34 0,72'), 5, 16, 8, 4.4, (1, -1), 42, .14, .88, .5, .3), both(twig(curve('46,-36 50,0 56,34 62,66'), 4, 15, 7.6, 4, (1, -1), 42, .18, .84, .5, .3))), soft=.3)
    g, p, n, s = haustra(top, 19.5, 33); P.add(2, cut(g, *[d0(12, 5, *(lambda q: (q[0] + math.cos((q[2] + 90 * sd) * D) * 4, q[1] + math.sin((q[2] + 90 * sd) * D) * 4, q[2] + 90 * sd))(p.at(s * i, 5))) for i in range(1, n) for sd in (1, -1)]), soft=.3)
    P.add(5, cut(ribbon(top, 9), *wzdluz(top, 9, 12, 3.8)), soft=.3)
    return P

def trzustka(id='trzustka'):
    """trzustka w podkowie dwunastnicy: głowa z lewej (prawa strona ciała), ogon przy śledzionie; przewód trzustkowy jak gałązka, uchodzi na brodawce od wewnątrz podkowy; naczynia krezkowe za szyjką"""
    P = Piece(id, tol=.34)
    duo = curve('-30,-62 -58,-72 -84,-64 -96,-40 -97,-4 -92,32 -74,54 -44,58 -14,54 14,46'); dg = ribbon(duo, lambda t: 30 - 3 * t)
    pan = shape('-76,-36 -56,-50 -32,-46 -12,-36 18,-36 52,-44 84,-60 112,-72 125,-61 118,-42 96,-23 62,-6 26,6 2,12 -6,23 -10,38 -28,46 -54,42 -74,26 -82,-6')
    spl = shape('112,-106 130,-108 146,-92 150,-64 142,-38 126,-26 116,-36 124,-52 122,-66 114,-74 114,-90'); v1, v2 = curve('-2,-28 2,0 2,30 -4,62 -10,86'), curve('16,-30 19,0 20,30 18,60 16,84')
    spod(P, U(dg, pan.buffer(3), spl, ribbon(v1, 10), ribbon(v2, 8.4)), False, 14, start=(-60, -80), sm=1.6)
    P.add(2, cut(ribbon(v1, 10), *wzdluz(v1, 3, 10, 3.4, 0, .60, .98)), soft=.3); P.add(3, cut(ribbon(v2, 8.4), *wzdluz(v2, 3, 10, 3.2, 0, .55, .97)), soft=.3)
    P.add(3, cut(spl, *grzebien(Path(curve('124,-102 139,-90 143,-66 136,-42')), 6, 10, 4.4, 90)), soft=.3)
    P.add(2, cut(dg, *[g for sd in (1, -1) for g in grzebien(duo, 14, 10, 4, 90 * sd, .02, 1, 3.4)]), soft=.3)
    lobd = lace(pan, 15, 8.6, 0, start=(-56, -50)); duct = curve('-84,14 -66,12 -48,4 -26,-10 4,-15 40,-21 76,-37 106,-56'); acc = curve('-86,-18 -68,-24 -48,-22 -34,-8')
    dd = Path(duct); T_ = [ribbon(duct, lambda t: 7.4 - 4.4 * t), ribbon(acc, lambda t: 5 - 1.8 * t)]
    for i in range(9):
        x, y, a = dd.at(dd.L * (.20 + .088 * i)); k = math.sin(PI * (.16 + .70 * i / 8))
        for sd in (1, -1):
            r = min(19 * k + 4, ray(pan.buffer(-3), x, y, a + 52 * sd, 60) - 1)
            if r > 6: T_.append(dr(r, 6, x, y, a + 52 * sd))
    P.add(5, cut(lobd, U(T_)), soft=.35)
    P.add(6, U(cut(circ(-86, 14, 5.8, 12), circ(-86, 14, 2)), cut(circ(-87, -18, 4.4, 12), circ(-87, -18, 1.6))), soft=0)
    return P

ALL = dict(podniebienie=podniebienie, gardlo=gardlo, cienkie=cienkie, pecherzyk=pecherzyk, zolc=zolc, jadro_s=jadro_s, srom=srom, dno=dno, sciana=sciana, zab_s=zab_s, zab_k=zab_k, siec=siec, trzustka=trzustka)
