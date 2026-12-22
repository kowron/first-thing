"""motywy dodatku N. python3 n_motywy.py [nazwa,nazwa] [plik.json]"""
from n_wspolne import *

def usta(id='usta'):
    """jama ustna w przekroju poziomym na wysokości zwarcia (przód u góry): wargi i policzki z mięśniem policzkowym, przedsionek (szczelina), wędzidełko wargi,
    dziąsła z łukiem zębowym, język; ujście przewodu ślinianki przyusznej naprzeciw drugiego trzonowca"""
    P = Piece(id, symm=True, tol=.3)
    O = sym('0,-104 13,-109 32,-106 56,-93 78,-66 91,-30 97,8 98,44 91,74 80,88! 0,96')
    I = sym('0,-80 13,-83 27,-80 45,-68 60,-45 71,-13 77,20 78,52 72,78 66,88! 0,100')
    J = sym('0,-34 14,-31.5 28,-18 36,5 39,34 38,62 31,88 15,103 0,106')
    hull = fill(U(O, J)); spod(P, hull, True, 14)
    ring_ = cut(O, I)
    lip = ring_.intersection(shape('-70,-140! 70,-140! 47,-60! -47,-60!')); chk = ring_.difference(lip.buffer(1.8))
    m = Path(curve('3,-93 14,-96 30,-93 50,-81')); K = grzebien(Path(curve('0,-103 13,-108 32,-105 56,-92')), 6, 13, 3.6, 90, 0, 1, 1.6)
    P.add(3, cut(lip, both(*K)), soft=.3)
    c1, c2 = Path(curve('70,-66 82,-32 87,4 88,40 83,70')), Path(curve('62,-58 74,-26 80,6 82,40 78,70'))
    mid = Path(curve('64,-64 77,-34 84,0 87,38 82,74')); Q = []
    for off, n, ph in ((4.6, 7, 0), (-4.6, 7, .5)):
        for i in range(n):
            t = (i + .5 + ph) / (n + .5)
            if t > .97: continue
            x, y, a = mid.at(mid.L * t); b = (a + 90) * D; Q.append(al(17, 3.6, x + math.cos(b) * off, y + math.sin(b) * off, a))
    P.add(2, cut(chk, both(*Q)), soft=.3)
    # wędzidełko wargi górnej
    P.add(3, sym('0,-83! 5,-82! 2.2,-77 2.2,-71! 0,-71!'), soft=.1)
    arch = Path(curve('0,-60 15,-59 32,-51 45,-34 53,-11 57.5,15 59,42 57,64'))
    gum = ribbon(arch.sub(0, arch.L, 90), lambda t: 25 + 5.5 * t, cap=False); gum = U(gum, mir(gum), sym('0,-72.5 12,-72 12,-47 0,-47.5'))
    P.add(4, soft(gum.intersection(I.buffer(-3.4)), 1.2), soft=.3)
    P.add(6, both(*luk(arch, (17, 14, 14.6, 13.6, 13.6, 19.6, 19, 16.6))), soft=.2)
    # brodawka przyuszna: przewód przebija policzek na wysokości drugiego zęba trzonowego
    P.add(5, both(dr(17, 7, 87, 25, 158)), soft=.2)
    # język
    H = [ribbon([(0, -18), (0, 88)], lambda t: 4.6 * math.sin(PI * (.06 + .88 * t)) ** .8)]
    H += [both(d0(L, 4.6, 6, y + 9, -34)) for y, L in ((-10, 17), (8, 25), (26, 28), (44, 28), (62, 25))] + [both(circ(x, y, 1.7)) for x, y in ((20, -14), (30, 8), (33, 27), (32, 46), (29, 66), (20, 84), (10, 92))]
    P.add(5, cut(J, *H), soft=.25)
    return P

def przekroj(id='przekroj'):
    """przekrój poprzeczny prącia: ciała jamiste jak jedna palmeta (beleczki rozchodzą się od bruzdy cewkowej, pośrodku przegroda grzebieniasta), osłonka biaława, ciało gąbczaste jak kwiat z gwiaździstą cewką, pęczek grzbietowy"""
    P = Piece(id, symm=True, tol=.3)
    S = sym('0,-96 34,-95 68,-78 90,-46 97,-6 92,34 74,68 44,92 18,101 0,102')
    spod(P, S, True, 14)
    r1 = halfring(S.buffer(-4.2)); P.add(2, cut(S, both(*grzebien(r1, 25, 8, 3.6, 90, 0, 1))), soft=.25)
    P.add(4, S.buffer(-14.5), soft=.3)
    # ciała jamiste: jedna palmeta
    C0 = sym('0,-57 10,-60 30,-61.5 52,-54 70,-36 77,-10 72,12 56,25 40,25 26,18 12,15 0,14')
    P.add(6, C0.buffer(4.4), soft=.5)
    q0 = (0, 30); C = C0.buffer(-3.6); V = []
    for a in (-78, -64, -50.5, -37.5, -25, -12.5):
        L = ray(C, *q0, a, 200); r0 = 25 if a < -30 else 31
        V.append(dr(L - r0 - 1.2, 9.2, q0[0] + r0 * math.cos(a * D), q0[1] + r0 * math.sin(a * D), a))
    for a in (-71, -57, -44, -31): L = ray(C, *q0, a, 200); V.append(circ(q0[0] + (L - 3.4) * math.cos(a * D), q0[1] + (L - 3.4) * math.sin(a * D), 2.0))
    P.add(3, cut(C0, both(*V), *[al(8, 2.6, 0, y, 0) for y in np.arange(-51, 6, 7)]), soft=.3)
    # ciało gąbczaste: kwiat; w środku cewka w kształcie gwiazdki
    sx, sy = 0, 50; pet = U(circ(sx, sy, 24, 22), *around(11, lambda i: circ(0, 0, 7.6, 8), 23, -90, sx, sy))
    P.add(6, pet.buffer(3.2), soft=.8)
    P.add(5, cut(pet, *around(11, lambda i: d0(12.6, 6, 0, 0, 180), 26.4, -90, sx, sy)), soft=.3)
    P.add(1, T(star(5, 4.0, 9.6, -90, .8), sx, sy), soft=0)
    # pęczek grzbietowy: żyła pośrodku, tętnice i nerwy po bokach
    P.add(1, U(ell(0, -73.5, 8, 4.6), both(ell(17, -73.5, 4.2, 3.2, 6), ell(29, -70.6, 3.2, 2.5, 16), ell(39.5, -65.4, 2.4, 1.9, 28))), soft=0)
    P.add(5, ell(0, -73.5, 5, 2.3), soft=0)
    return P

def kielich(L=17, w=14, s=3.4):
    """kielich mniejszy jak tulipan: szypułka i dwa płatki obejmujące brodawkę; rośnie wzdłuż +x"""
    return shape('0,%f! %f,%f %f,%f %f,%f! %f,%f %f,0 %f,%f %f,%f! %f,%f %f,%f 0,%f!' % (-s / 2, L * .28, -s * .60, L * .58, -w * .40, L * 1.04, -w * .55, L * .78, -w * .20, L * .64, L * .78, w * .20, L * 1.04, w * .55, L * .58, w * .40, L * .28, s * .60, s / 2), .5)

def moczowody(id='moczowody'):
    """drogi moczowe jako jeden kwiat na łodydze: osiem piramid prawej nerki siedzi w kielichach jak płatki, z miedniczki spływa moczowód (zwężenia: pod miedniczką, w połowie drogi, w ścianie pęcherza), niżej pęcherz na przekroju z trójkątem i początek cewki; lewy moczowód odcięty"""
    P = Piece(id, tol=.3); bx = 36
    B0 = sym('0,20 26,22 49,34 61,55 60,80 47,102 27,117 13,126 9.4,137 9,152! 0,153'); B = AF.translate(B0, bx, 0)
    lum = AF.translate(sym('0,34.5 21,36 38,45 46.6,59 45.6,77 35,92.5 18.6,105 6.6,115 3.8,128 3.8,152.6! 0,153'), bx, 0)
    sx, sy = -50, 44
    N = AF.translate(shape('-46,-160 -74,-163 -101,-149 -120,-118 -125,-78 -117,-42 -98,-16 -72,-6 -49,-13 -39,-33 -40,-52 -44,-68 -45,-86 -41,-104 -33,-122 -31,-145'), sx, sy)
    c0 = (-72 + sx, -84 + sy)
    uc = curve('-120,-40 -98,-39 -80,-31 -68,-13 -63,11 -56,36 -44,58 -26,76 -2,88 12,92'); up = Path(uc)
    ur = ribbon(uc, lambda t: np.interp(t, [0, .10, .17, .23, .29, .42, .53, .61, .69, .85, .93, 1], [15, 20, 15, 8, 7.4, 11.4, 10.8, 7.2, 11, 10.6, 6.8, 6]))
    AN = (-66, -97, -128, -160, 168, 137, 106, 74); R0 = (28, 25, 23, 22, 22, 23, 25, 28); pet, cal = [], []
    for a, r in zip(AN, R0):
        x, y = c0[0] + r * math.cos(a * D), c0[1] + r * 1.18 * math.sin(a * D); L = min(38, ray(N.buffer(-5.4), x, y, a, 90)); w = 21 if abs(a) > 70 else 19
        pet.append(cut(T(drop(L, w, 1.2), x, y, a), dr(L * .50, 4, x + L * .34 * math.cos(a * D), y + L * .34 * math.sin(a * D), a)))
        q = (x - 6 * math.cos(a * D), y - 6 * math.sin(a * D)); cal.append(T(kielich(17, 16, 4.6), *q, a)); cal.append(ribbon(np.array([(c0[0] + 2, c0[1]), ((c0[0] + q[0]) / 2 + 1, (c0[1] + q[1]) / 2), q]), lambda t: 8.4 - 3.8 * t, n=8))
    pel = U(ur, *cal)
    lc = curve('%f,90 74,72 90,50 100,26 103,4' % (bx + 28)); lc = lc + np.array([4, 0]) * np.linspace(0, 1, len(lc))[:, None]; lu = ribbon(lc, lambda t: np.interp(t, [0, .12, .3, 1], [5.6, 6.6, 10.4, 10]), cap=False)      # lewy moczowód, odcięty
    LV = ((.34, -54, 40, 19), (.47, 50, 36, 17), (.64, -58, 36, 17)); lv = [T(leaf(l, w, .46), *up.at(up.L * t)[:2], up.at(up.L * t)[2] + s) for t, s, l, w in LV]
    spod(P, U(B, N, pel, lu, *lv), False, 14, start=(-122, -122), sm=3)
    P.add(3, U(*[cut(g, d0(l * .5, 4, *T(Point(l * .30, 0), *up.at(up.L * t)[:2], up.at(up.L * t)[2] + s).coords[0], up.at(up.L * t)[2] + s)) for g, (t, s, l, w) in zip(lv, LV)]), soft=.3)
    P.add(2, cut(N, U(*pet).buffer(1.7)), soft=.6); P.add(3, U(*pet), soft=.2)
    # pęcherz: wypieracz z falą włókien
    r1 = halfring(B0.buffer(-6.6)); M = []
    for i in range(10):
        x, y, a = r1.at(6.4 + i * 14)
        if y < 114: M.append(al(12, 4, x, y, a + (15 if i % 2 else -15)))
    P.add(2, cut(B, lum, AF.translate(both(*M), bx, 0)), soft=.3)
    P.add(4, lum, soft=0)
    wave = Polygon([(-70, 54)] + [(x, 54 + 3.0 * math.cos(x / 52 * PI * 5)) for x in np.linspace(-60, 60, 70)] + [(70, 190), (-70, 190)])
    P.add(5, lum.buffer(-1.4).intersection(AF.translate(wave, bx, 0)), soft=.3)
    # trójkąt pęcherza jak kielich liścia: górne rogi = ujścia moczowodów, ogonek = ujście cewki
    tj = AF.translate(sym('0,86 13,84.5 30,81! 25,94 12,105 4.6,117 0,131!'), bx, 0)
    P.add(3, cut(tj, dr(29, 5.4, bx, 120, -90), AF.translate(both(dr(18, 4.2, 5, 107.6, -50)), bx, 0)), soft=.3)
    P.add(5, cut(U(pel, lu).difference(B.buffer(-6)), *wzdluz(up, 7, 10.4, 3.6, 0, .30, .88), *wzdluz(lc, 4, 9.4, 3.2, 0, .22, .98)), soft=.35)
    return P

from m_slinianki import grona
def jagody(A, k=.17, q=.50, a=-90):
    """zraziki gruczołu jak jagody jarzębiny: kółka z wyciętą gwiazdką (nie nachodzą na siebie, więc zapis to samo kółko i dziesięć odcinków)"""
    return U(*[cut(circ(x, y, r * .90, 10), T(star(5, r * k, r * q, a), x, y)) for x, y, r in A])
def obrys(A, k=2, sm=3): return soft(fill(U(*[circ(x, y, r + k, 10) for x, y, r in A])), sm)

def slinianki(id='slinianki'):
    """ślinianka jak kiść jarzębiny: przewód wyprowadzający dzieli się na przewody międzyzrazikowe, na końcach siedzą zraziki; (0,0) = ujście przewodu, kiść zwisa w dół. Trzy różnej wielkości = trzy duże ślinianki"""
    P = Piece(id, tol=.34); r = 13.6
    A = [(x, y + 3.4 * abs(x) / 40, q) for x, y, q in grona(0, 116, r, (4, 5, 4, 3, 2), 6, .04)]
    st_ = curve('0,0 3,16 2,32 0,46'); node = (0, 44)
    br = U(ribbon(st_, lambda t: 10 - 2 * t), *[ribbon(curve([node, ((x * .42) + k, 58 + abs(x) * .06), (x, y)]), lambda t: 6.4 - 2 * t, n=20) for x, y, k in ((-38, 78, -4), (-14, 80, -1), (13, 80, 1), (38, 78, 4), (-58, 100, -9), (57, 100, 9))])
    LI = [(2, 14, 158, 46, 22), (3, 22, 22, 50, 23)]; lv = [T(leaf(l, w, .5), x, y, a) for x, y, a, l, w in LI]
    spod(P, U(obrys(A, 1.8, 5), br, *lv), False, 14, start=(0, -4), sm=5)
    P.add(3, U(*[cut(g, d0(l * .52, 4.8, x + l * .27 * math.cos(a * D), y + l * .27 * math.sin(a * D), a)) for g, (x, y, a, l, w) in zip(lv, LI)]), soft=.3)
    P.add(5, br, soft=.5)
    P.add(3, jagody([q for i, q in enumerate(A) if i % 3 != 1]), soft=0); P.add(4, jagody([q for i, q in enumerate(A) if i % 3 == 1]), soft=0)
    return P

def zgiety(g, c, y0=0):
    """przenosi kształt z układu prostego (x w bok, y wzdłuż) na krzywą c"""
    p = Path(c)
    def f(x, y, z=None):
        X, Y = [], []
        for a_, b_ in zip(np.atleast_1d(x), np.atleast_1d(y)):
            u = b_ - y0; q = p.at(min(max(u, 0), p.L), 3); e = u - min(max(u, 0), p.L); t = q[2] * D
            X.append(q[0] + a_ * math.sin(t) + e * math.cos(t)); Y.append(q[1] - a_ * math.cos(t) + e * math.sin(t))
        return X, Y
    from shapely.ops import transform
    return transform(f, g.segmentize(2.5)).buffer(0)

def przelyk(id='przelyk'):
    """przełyk jak zwisający dzwonek: ściana rozebrana na warstwy – błona mięśniowa podłużna, okrężna, podśluzówka z gruczołami, błona śluzowa z fałdami i gwiaździstym światłem; (0,0) = górny koniec"""
    P = Piece(id, tol=.34)
    ax = curve('0,0 5,40 6,80 1,124 -4,168 -2,214 6,262'); Z = lambda g: zgiety(g, ax)
    def tuleja(y0, y1, h0, h1, n, L):
        """rurka od y0 do y1 z brzegiem wyciętym w n płatków"""
        t = np.linspace(0, 1, 30); f = lambda t: h0 + (h1 - h0) * t ** 2.4
        E = [(f(1) * x_, y1 + L * abs(math.sin(PI * n * (x_ + 1) / 2)) ** .62 + 5.4 * (1 - x_ * x_)) for x_ in np.linspace(1, -1, n * 14 + 1)]
        return Polygon([(f(q), y0 + (y1 - y0) * q) for q in t] + E + [(-f(q), y0 + (y1 - y0) * q) for q in t[::-1]]).buffer(0)
    a1, a2, a3 = tuleja(0, 88, 38, 46, 5, 16), tuleja(50, 140, 31, 38, 5, 15), tuleja(110, 187, 25, 31.5, 5, 13)
    muc = U(Polygon([(-20.5, 160), (20.5, 160), (22, 206), (28.4, 243), (-28.4, 243), (-22, 206)]), ell(0, 243, 28.8, 15.4))
    spod(P, U(*[Z(g) for g in (a1, a2, a3, muc)]), False, 14, start=(0, -4), sm=3)
    # błona śluzowa z fałdami; na końcu światło w kształcie gwiazdki
    H = [al(24, 5, x_, y_, a) for x_, y_, a in ((-14, 211, 95), (14, 211, 85), (0, 214, 90))]
    P.add(5, Z(cut(muc, *H)), soft=.3)
    st = AF.scale(star(7, 10.6, 25.4, -90, 2.6), 1, .54, origin=(0, 0)); P.add(1, Z(AF.translate(st, 0, 243.4)), soft=0)
    # podśluzówka: gruczoły przełykowe jak kwiatki z listkami
    gl = [T(U(*around(5, lambda i: d0(5.6, 4, 0, 0, 0), 1.6, -90)), x_, y_) for x_, y_ in ((-15, 176), (15, 176), (0, 183), (-8, 196) , (9, 196))]
    P.add(4, Z(cut(a3, *gl)), soft=.2)
    # mięśniówka okrężna: łuki w poprzek
    R = []
    for i in range(5):
        y_ = 113 + i * 9.4; k = 27.5 + i * .9
        for s0, s1 in (((-.92, -.1), (.1, .92)) if i % 2 else ((-.97, -.56), (-.40, .40), (.56, .97))):
            R.append(ribbon(np.array([(k * q, y_ + 6.4 * (1 - q * q)) for q in np.linspace(s0, s1, 12)]), lambda t: .5 + 3.8 * math.sin(PI * t) ** .7, cap=False, n=12))
    P.add(3, Z(cut(a2, *R)), soft=.25)
    # mięśniówka podłużna: długie włókna
    V = [al(L, 5, x_, y_, 90) for x_, ys in ((-26, (14, 46, 78)), (-13, (30, 62, 93)), (0, (14, 46, 78)), (13, (30, 62, 93)), (26, (14, 46, 78))) for y_ in ys for L in (27,)]
    P.add(2, Z(cut(a1, *V)), soft=.25)
    return P

def jajnik(id='jajnik'):
    """jajnik jak owoc z pestkami na gałązce jajowodu: pęcherzyki od najmniejszych do dojrzałego, ciałko żółte jak kwiatek, rdzeń z naczyniami; strzępki jajowodu jak kwiat, krezka jak koronka"""
    P = Piece(id, tol=.34)
    tc = curve('-128,-26 -98,-42 -66,-66 -26,-86 18,-92 60,-84 90,-62 104,-34'); tp = Path(tc); tw = lambda t: 15 + 20 * max(0, (t - .2) / .8) ** 1.3
    tube = ribbon(tc, tw, cap=False)
    ov = shape('-72,34 -60,8 -28,-6 12,-8 46,4 64,28 60,56 32,78 -8,84 -44,74 -66,56')
    lc = curve('-130,10 -108,20 -86,29 -64,34'); lig = ribbon(lc, lambda t: 14 - 2 * t, cap=False)
    fx, fy = 106, -26; fim, sl = [], []
    for a, L in ((-18, 28), (10, 37), (38, 45), (66, 50), (94, 51), (122, 52), (150, 44)):
        fim.append(T(leaf(L, 20, .62), fx, fy, a)); sl.append(dr(L * .50, 5.4, fx + L * .34 * math.cos(a * D), fy + L * .34 * math.sin(a * D), a))
    fim = U(fim, circ(fx, fy, 19))
    low = curve('84,6 40,-4 0,-14 -40,-8 -74,12 -112,8')
    meso = Polygon(np.vstack([tp.sub(tp.L * .04, tp.L * .92, 60), low])).buffer(0)
    spod(P, U(tube, ov, lig, fim, meso), False, 14, start=(18, -112), sm=3)
    core = meso.buffer(-2).difference(U(tube.buffer(4), ov.buffer(6), fim.buffer(4))); H = []
    for u in np.arange(.13, .84, .089):
        x, y, a = tp.at(tp.L * u); k = tw(u) / 2 + 5; X, Y = x + k * math.cos((a + 90) * D), y + k * math.sin((a + 90) * D); L = min(44, ray(core, X, Y, a + 90, 60) - 1)
        if L > 9: H.append(d0(L, 11, X, Y, a + 90).intersection(core.buffer(-.4)))
    P.add(4, cut(U(meso, lig), *H, *wzdluz(lc, 3, 12, 4, 0, .06, .9)), soft=.3)
    P.add(3, cut(tube, *[al(np.interp(t, [0, 1], [11, 21]), 5, *tp.at(tp.L * t)[:2], tp.at(tp.L * t)[2] + (24 if i % 2 else -24)) for i, t in enumerate(np.linspace(.06, .90, 11))]), soft=.3)
    P.add(5, cut(fim, *sl, *around(5, lambda i: d0(7, 5, 0, 0, 0), 2.8, -90, fx, fy)), soft=.3)
    # jajnik: ciemny miąższ z jaśniejszą osłonką, pestki-pęcherzyki po obwodzie
    P.add(3, ov, soft=.2); P.add(2, ov.buffer(-4.8), soft=.2)
    md = shape('-60,37! -40,24 -10,22 14,32 23,42! 8,54 -18,58 -42,52!')
    P.add(3, cut(md, twig(curve('-58,38 -36,40 -14,41 10,42'), 3, 18, 8.4, 4.6, (1, -1), 46, .18, .78, .5, .3)), soft=.3)
    op = ring(ov.buffer(-15), (-56, 40)); S5, u = [], 3
    for r in (2.8, 3.4, 4.2, 5.2, 6.4, 7.8, 9.6, 12.4):
        x, y, a = op.at(u + r); g = circ(x, y, r, 12); S5.append(cut(g, *around(5 if r < 12 else 7, lambda i: d0(r * .52, r * (.40 if r < 12 else .32), 0, 0, 0), r * .26, -90, x, y)) if r > 5 else g); u += 2 * r + 5.4
    lx, ly = 10, 66; S5.append(cut(U(circ(lx, ly, 9, 14), *around(8, lambda i: circ(0, 0, 4.4, 8), 8.6, -90, lx, ly)), T(star(8, 2.4, 7, -90), lx, ly)))   # ciałko żółte
    for x, y, r in ((-38, 66, 3), (-24, 70, 2.8), (-10, 72, 3), (32, 63, 3), (-49, 58, 2.6)): S5.append(circ(x, y, r, 8))
    P.add(5, U(S5), soft=.15)
    return P

def pisanka_o(id='pisanka_o'):
    """jajnik-pisanka: pestki pęcherzyków po obwodzie, w środku gałązka naczyń rdzenia (bez pierścieni)"""
    from m_dodatki import egg
    P = Piece(id, symm=True, tol=.3); E = egg(42, 56)
    P.add(1, slace(E.buffer(3.4), 11.4, 6.4, 1.5, 1.6)); P.add(3, E, soft=.2); P.add(2, E.buffer(-4.6), soft=.2)
    hr = halfring(E.buffer(-13)); K = []
    for i in range(8):
        x, y, a = hr.at(hr.L * (i + .5) / 8); L = 13.4 - 1.0 * abs(i - 3.5) * .8; K.append(T(AF.translate(drop(L, 8.2 - abs(i - 3.5) * .5, 1.2), -L / 2, 0), x, y, a - 90))
    P.add(5, both(*K), soft=.2)
    P.add(3, U(twig(curve('0,31 0,16 0,0 0,-20'), 4, 15, 7.4, 4.4, (1, -1), 44, .22, .84, .5, .3)), soft=.3)
    return P

ALL = dict(usta=usta, przekroj=przekroj, moczowody=moczowody, slinianki=slinianki, przelyk=przelyk, jajnik=jajnik, pisanka_o=pisanka_o)
