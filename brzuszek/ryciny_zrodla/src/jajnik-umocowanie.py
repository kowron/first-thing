# Jajnik na bocznej ścianie miednicy (prawa połowa od środka): umocowanie i dołek jajnikowy. python3 jajnik-umocowanie.py [bryla]
from _T01_wspolne import *
from _T01_wspolne import _dec
NAP = 'bryla' not in sys.argv
FIG = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), 'data/notatka/fig/')
S = Ryc2('jajnik-umocowanie', 886, 'Prawy jajnik na bocznej ścianie miednicy widziany od środka: więzadła i krezka oraz dołek jajnikowy z ograniczeniami')
UA = Uk(1.4, -80, 44)
UB = Uk(.95, 22, 484)

# 19 j. = 1 cm; przód po lewej; patrzymy od środka na prawą ścianę miednicy
KRZ_P = [(262, 62), (274, 88), (293, 118), (310, 150), (318, 186), (314, 220), (301, 246)]
KRZ_T = [(306, 50), (322, 82), (340, 118), (349, 156), (347, 196), (333, 232), (311, 256)]
MIEDN = [(262, 62), (246, 84), (222, 116), (186, 152), (146, 188), (112, 214), (86, 230), (92, 250), (118, 288), (150, 306), (200, 312), (250, 300), (268, 270), (264, 240), (262, 222), (268, 196), (282, 160), (290, 132), (278, 96)]
ZASL = [(120, 246), (136, 226), (164, 210), (200, 188), (236, 160), (258, 158), (266, 186), (261, 214), (258, 230), (262, 250), (258, 266), (236, 282), (196, 296), (154, 294), (128, 276)]
AIC = [(236, -30), (240, 0), (241, 26), (240, 48)]
AIE = [(240, 48), (222, 82), (190, 120), (148, 160), (104, 194), (62, 214)]
VIE = [(250, 58), (234, 96), (202, 135), (160, 176), (116, 209), (74, 230)]
VIC = [(247, -30), (252, 5), (253, 34), (250, 58)]
AII = [(240, 48), (253, 78), (261, 108), (264, 140)]
VII = [(250, 58), (266, 84), (276, 114), (279, 150), (280, 188)]
POST = [(262, 116), (276, 132), (288, 150), (295, 172)]
PRZE = [(264, 140), (267, 168), (273, 196), (272, 222)]
NZ = [(256, 84), (238, 112), (212, 150), (176, 190), (142, 222), (127, 237)]
TP = [(263, 132), (240, 156), (204, 191), (168, 214), (132, 222), (98, 210), (72, 178), (56, 132), (50, 90)]
TZ = [(265, 148), (243, 178), (204, 213), (164, 235), (128, 243)]
VZ = [(279, 168), (246, 194), (207, 226), (166, 246), (129, 249)]
MOCZ = [(222, -30), (230, 5), (237, 40), (242, 78), (248, 114), (250, 148), (246, 182), (233, 209), (211, 229), (190, 240)]
JAJ_C, JAJ_A, JAJ_B, JAJ_K = (212, 165), 37, 18.5, 62


def jajnik_pts(s=1.0):
    """migdał: górny koniec szerszy, dolny (maciczny) węższy; brzeg przedni prostszy, tylny wypukły"""
    a = math.radians(-JAJ_K)
    ux, uy = math.cos(a), math.sin(a)          # ku górze i do tyłu
    nx, ny = -uy, ux                            # ku tyłowi (brzeg wolny)
    out = []
    for i in range(28):
        t = 2 * math.pi * i / 28
        c, q = math.cos(t), math.sin(t)
        w = JAJ_B * (1 + .14 * c) * (1.06 if q > 0 else .84)
        x, y = JAJ_A * c * s, w * q * s
        out.append((JAJ_C[0] + ux * x + nx * y, JAJ_C[1] + uy * x + ny * y))
    return out


def grad_mask(name, x0, y0, x1, y1, stops):
    S.lingrad(name + 'g', x0, y0, x1, y1, [(o, 'bg', a) for o, a in stops], 'userSpaceOnUse')
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="%s"><rect x="0" y="0" width="380" height="%s" style="fill:%s"/></mask>' % (S.id(name), f(S.h), f(S.h), S.ref(name + 'g')))
    return 'mask="%s"' % S.ref(name)


def ksz(name, d):
    S.ksztalt(name, d)
    S.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id(name + '-c'), S.id(name)))


def wlokna(pary, kolor='musc', sw=1.1, op=.4):
    d = ''.join(smooth(p) for p in pary)
    S.path(d, stroke=kolor, sw=sw, sop=op)


def kosc(u, blade=1.0):
    """tło: lędźwiowy, kość miedniczna, zasłaniacz wewnętrzny, gruszkowaty, kość krzyżowa i spojenie w przekroju"""
    L = u.L
    m1 = grad_mask('ma', 0, u(0, -40)[1], 0, u(0, 312)[1], [(0, 0), (.13, 1), (.84, 1), (.96, 0)])
    m2 = grad_mask('mb', 30, 0, 120, 0, [(0, 0), (1, 1)])
    S.add('<g %s><g %s style="opacity:%s">' % (m1, m2, blade))
    # talerz biodrowy z mięśniem lędźwiowym i biodrowym nad kresą graniczną
    ksz('ta', smooth(L([(262, 62), (252, 20), (246, -44), (120, -60), (30, 40), (20, 220), (66, 236), (112, 216), (186, 152), (222, 116)]), True))
    S.use('ta', fill='musc', fop=.16)
    S.add('<g clip-path="url(#%s)">' % S.id('ta-c'))
    wlokna([L([(238 - 13 * i, -40), (232 - 15 * i, 30 - 2 * i), (190 - 15 * i, 100 - 6 * i), (120 - 10 * i, 178 - 6 * i), (60 - 4 * i, 212)]) for i in range(8)], sw=1.3, op=.22)
    S.eg()
    # ściana miednicy małej
    ksz('mi', smooth(L(MIEDN), True))
    S.use('mi', fill='bg')
    S.use('mi', fill='bone')
    # gruszkowaty w otworze kulszowym większym
    ksz('gr', smooth(L([(300, 134), (314, 170), (314, 206), (296, 214), (272, 214), (264, 206), (270, 182), (284, 154)]), True))
    S.use('gr', fill='bg')
    S.use('gr', fill='musc', fop=.42)
    S.add('<g clip-path="url(#%s)">' % S.id('gr-c'))
    wlokna([L([(300 + 3 * i, 134 + 13 * i), (284, 172 + 6 * i), (262, 204 + 2 * i)]) for i in range(7)], op=.5)
    K.miekko(S, 'gr', 9, 4, .5, 'cc', (-3, -3), 5)
    S.eg()
    S.use('gr', stroke='cc', sw=1, sop=.4)
    # więzadło krzyżowo-kolcowe
    ksz('kk', smooth(L([(316, 208), (308, 238), (284, 238), (262, 236), (258, 228), (266, 222), (288, 218)]), True))
    S.use('kk', fill='bg')
    S.use('kk', fill='bone', stroke='cc', sw=1, sop=.5)
    wlokna([L([(312, 214 + 5 * i), (288, 222 + 3.4 * i), (264, 226 + 2 * i)]) for i in range(4)], 'cc', .8, .25)
    # zasłaniacz wewnętrzny
    ksz('za', smooth(L(ZASL), True))
    S.use('za', fill='bg')
    S.use('za', fill='musc', fop=.5)
    S.add('<g clip-path="url(#%s)">' % S.id('za-c'))
    R_ = [(118 + 5 * i, 262 - 9 * i) if i < 5 else (138 + 22 * (i - 4), 226 - 13 * (i - 4)) for i in range(10)]
    D_ = []
    for i, (x, y) in enumerate(R_):
        e = (262, 244 + 1.6 * (4 - i))
        D_.append(L([(x, y), ((x * .55 + e[0] * .45), (y * .55 + e[1] * .45) + 4 - i), e]))
    for i in range(4):
        D_.append(L([(124 + 14 * i, 270 + 8 * i), (196, 272 + 6 * i), (260, 250 + 3 * i)]))
    wlokna(D_, op=.55, sw=1.3)
    wlokna([[(x + 1, y + 4) for x, y in q] for q in D_[::2]], 'bg', 1.6, .35)
    K.miekko(S, 'za', 12, 5, .35, 'cc', (-4, -4), 5)
    S.eg()
    S.use('za', stroke='cc', sw=1, sop=.4)
    # kresa graniczna
    S.path(smooth(L([(262, 62), (246, 84), (222, 116), (186, 152), (146, 188), (112, 214), (88, 229)])), stroke='cc', sw=1.4, sop=.45)
    S.eg()
    S.eg()
    # przekrój kości krzyżowej i L5
    m3 = grad_mask('mc', 0, u(0, -26)[1], 0, u(0, 20)[1], [(0, 0), (1, 1)])
    S.add('<g %s>' % m3)
    blok(u, 'l5', [(264, 54), (262, 32), (264, 8), (269, -24), (318, -34), (312, -4), (306, 22), (304, 44), (280, 52)])
    S.eg()
    P_, T_ = resample(cr_pts(KRZ_P, 10), 1), resample(cr_pts(KRZ_T, 10), 1)
    def pt(q, t):
        return point_at(q, max(1e-6, arclen(q)[-1] * t))
    cz = [(0, .29), (.315, .53), (.555, .72), (.745, .87), (.89, 1)]
    for i, (a, b) in enumerate(cz):
        blok(u, 'k%d' % i, [pt(P_, a), pt(P_, (a + b) / 2), pt(P_, b), pt(T_, b), pt(T_, (a + b) / 2), pt(T_, a)], ostro=True)
    # spojenie łonowe
    x, y = u(103, 256)
    S.ellipse(x + 2, y + 3, 33, 14, fill='cc', fop=.09, rot=56)
    S.ellipse(x, y, 33, 14, fill='bg', rot=56)
    S.ellipse(x, y, 33, 14, fill='soft4', stroke='cc', sw=1.7, rot=56)
    S.ellipse(x, y, 22, 7, stroke='mix', sw=1, sop=.4, rot=56)
    S.ellipse(x, y, 11, 2.6, stroke='mix', sw=1, sop=.4, rot=56)


def kropy(pg, n, seed):
    """istota gąbczasta: krótkie kropki jako zaokrąglone kreski (lekki plik)"""
    rnd = random.Random(seed)
    x0, y0, x1, y1 = pg.bounds
    D = ['', '']
    k = 0
    while k < n:
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
        if pg.contains(Point(x, y)):
            D[k % 2] += 'M%s %sh.1' % (f(x), f(y))
            k += 1
    for d, w in zip(D, (1.6, 2.4)):
        S.path(d, stroke='yel', sw=w, sop=.45)


def blok(u, nm, pts, ostro=False):
    """trzon kości w przekroju: istota gąbczasta z kropkami"""
    pg = Polygon(u.L(pts)).buffer(-3.2).buffer(3.2) if ostro else Polygon(cr_pts(u.L(pts), 6, True)).buffer(0)
    if ostro:
        pg = pg.buffer(-.6)
    d = geom_g(pg, 5)
    S.path(d, fill='cc', fop=.08, attrs='transform="translate(1.8 2.4)"')
    S.path(d, fill='bg')
    S.path(d, fill='bone', stroke='cc', sw=1.6)
    kr = pg.buffer(-4)
    if not kr.is_empty:
        kropy(kr, max(5, int(kr.area / 60)), len(nm) + int(pg.centroid.y))


import ryclib as R


def drz(u, rury, kolor):
    P.drzewo(S, [(q, a * u.k, b * u.k) for q, a, b in rury], kolor, gesto=8)


def naczynia(u, zwoj=True):
    """naczynia i nerw na ścianie miednicy, od głębszych do płytszych"""
    L = u.L
    m = grad_mask('mn', 0, u(0, -38)[1], 0, u(0, 2)[1], [(0, 0), (1, 1)])
    m2 = grad_mask('mw', 52, 0, 96, 0, [(0, 0), (1, 1)])
    S.add('<g %s><g %s>' % (m, m2))
    # splot żył i odnogi za tętnicą
    drz(u, [(L([(279, 118), (292, 138), (301, 160)]), 6, 5), (L(VII), 11, 8), (L(VIC), 14, 14), (L(VIE), 12, 12), (L(VZ), 4.6, 4)], 'ven')
    # nerw zasłonowy – przyśrodkowo od lędźwiowego, pod żyłą zewnętrzną
    K.rurka(S, L(NZ), 4.4 * u.k, 4 * u.k, 'hi', obrys=1.4, sw=.6, co=14)
    drz(u, [(L(POST), 6.4, 5.4), (L(PRZE), 6.4, 4.6), (L(TZ), 4.2, 3.6), (L(AII), 10, 7.4), (L(AIC), 13.5, 12.5), (L(AIE), 11.4, 11)], 'art')
    # t. pępkowa: początek drożny, dalej więzadło
    c = resample(cr_pts(L(TP), 12), 1.5)
    n = len(c)
    k = int(n * .27)
    S.add('<g %s>' % grad_mask('ml', 0, u(0, 92)[1], 0, u(0, 150)[1], [(0, 0), (1, 1)]))
    K.rurka(S, c[k - 3::9] + [c[-1]], 5.2 * u.k, 4.2 * u.k, 'bone', obrys=1.4, sw=.6, co=12)
    S.eg()
    drz(u, [(c[:k:6] + [c[k]], 5, 4.8)], 'art')
    S.eg()
    S.eg()


def moczowod(u, op=1, os_=None):
    m = grad_mask('mu', 0, u(0, -38)[1], 0, u(0, 2)[1], [(0, 0), (1, 1)])
    S.add('<g %s style="opacity:%s">' % (m, op))
    d, _, _ = tube(cr_pts(u.L(os_ or MOCZ), 6), 7 * u.k, 6.6 * u.k)
    S.path(d, fill='cc', fop=.15, attrs='transform="translate(2.2 2.4)"')
    K.rurka(S, u.L(os_ or MOCZ), 7 * u.k, 6.6 * u.k, 'yel', co=13)
    S.eg()
    kikut(S, *u(*(os_ or MOCZ)[-1]), 3.6 * u.k, 'yel', kat=60)


def panel_dolek(u):
    S.pref = 'b'
    L = u.L
    kosc(u)
    x, y = u(208, 162)
    poswiata(S, x, y, 66)
    poswiata(S, x, y, 46)
    naczynia(u)
    moczowod(u)
    d = smooth(L(jajnik_pts()), True)
    S.path(d, fill='bg', fop=.2)
    S.path(d, fill='mix', fop=.16)
    S.path(d, stroke='bg', sw=3.4, sop=.8)
    S.path(d, stroke='cc', sw=1.7, dash='5 3.6')


def strzepki(cx, cy, kat, n, dl, seed=4, rozw=120):
    """palczaste strzępki lejka"""
    rnd = random.Random(seed)
    out = []
    for i in range(n):
        a = math.radians(kat - rozw / 2 + rozw * (i + .5) / n)
        l = dl * rnd.uniform(.75, 1.15)
        g = rnd.uniform(-.35, .35)
        out.append([(cx + math.cos(a) * 3, cy + math.sin(a) * 3), (cx + math.cos(a + g * .4) * l * .55, cy + math.sin(a + g * .4) * l * .55), (cx + math.cos(a + g) * l, cy + math.sin(a + g) * l)])
    return out


MOCZ_A = MOCZ[:-3] + [(234, 209), (214, 232), (194, 246), (172, 253)]
TA = [(197, -30), (212, 10), (221, 50), (226, 90), (229, 122)]
VA = [(187, -30), (203, 12), (213, 52), (219, 92), (223, 122)]
LUK = [(229, 122), (219, 126), (205, 136), (193.5, 152), (186.5, 172), (185.5, 190)]
TRAB = [(159, 210), (165, 199), (168, 184), (171, 168), (180, 153), (184, 139), (196, 128), (206, 115), (221, 109), (236, 106), (249, 113), (254, 127), (253, 141)]
RAMIE = [(228, 118), (206, 125), (188, 145), (177, 171), (175, 194), (185, 207)]


def szer_trab(u):
    prof = [(0, 7), (.2, 7.4), (.33, 11), (.45, 13.5), (.55, 12.5), (.7, 14.5), (.84, 15), (.92, 20), (.97, 27), (1, 31)]
    return lambda s, t: interp(prof)(t) * u.k


def panel_umoc(u):
    S.pref = 'a'
    L, k = u.L, u.k
    kosc(u)
    S.add('<g style="opacity:.5">')
    naczynia(u)
    S.eg()
    moczowod(u, .85, MOCZ_A)
    # otrzewna ścienna: cienka zasłona na całej ścianie
    m1 = grad_mask('mo', 0, u(0, -40)[1], 0, u(0, 306)[1], [(0, 0), (.14, 1), (.86, 1), (1, 0)])
    m2 = grad_mask('mp', 10, 0, 90, 0, [(0, 0), (1, 1)])
    S.add('<g %s><g %s>' % (m1, m2))
    ksz('ot', smooth(L([(257, -40), (253, 20), (260, 62), (274, 90), (292, 120), (308, 152), (315, 190), (312, 226), (302, 256), (286, 300), (200, 330), (110, 330), (96, 290), (86, 236), (30, 226), (0, 180), (0, -50), (140, -60)]), True))
    S.use('ot', fill='bg', fop=.36)
    S.use('ot', fill='teal', fop=.15)
    S.eg()
    S.eg()
    # dołek
    x, y = u(216, 170)
    g = S.radgrad('do', .5, .5, .5, [(0, 'teal', .62), (.6, 'teal', .4), (1, 'teal', 0)])
    S.ellipse(x, y, 56 * k, 36 * k, fill=g, rot=-JAJ_K)
    # naczynia jajnikowe nad wejściem miednicy – pod otrzewną
    m = grad_mask('mv', 0, u(0, -38)[1], 0, u(0, 40)[1], [(0, 0), (.4, .6), (1, 1)])
    S.add('<g %s>' % m)
    P.drzewo(S, [(L(VA), 6 * k, 5 * k)], 'ven', gesto=8)
    P.drzewo(S, [(L(TA), 4.2 * k, 3.8 * k)], 'art', gesto=8)
    S.eg()
    # więzadło wieszadłowe: fałd otrzewnej
    S.add('<g %s>' % grad_mask('mf', 0, u(0, 32)[1], 0, u(0, 62)[1], [(0, 0), (1, 1)]))
    ksz('ww', K.tasma_d(cr_pts(L([(196, 34), (205, 62), (211, 92), (216, 116), (221, 134)]), 8), cr_pts(L([(238, 42), (239, 72), (238, 100), (237, 120), (234, 138)]), 8), 9))
    S.use('ww', fill='bg', fop=.18)
    S.use('ww', fill='teal', fop=.3)
    S.path(smooth(L([(196, 34), (205, 62), (211, 92), (216, 116), (221, 134)])), stroke='teal', sw=2.2)
    S.path(smooth(L([(238, 42), (239, 72), (238, 100), (237, 120), (234, 138)])), stroke='teal', sw=2.2)
    S.path(smooth(L([(217, 40), (231, 70), (232, 100), (232, 126)])), stroke='bg', sw=1.4, sop=.5)
    S.eg()
    # krezka jajowodu i krezka jajnika
    ksz('kj', smooth(L(TRAB[:10]) + L([(240, 122), (232, 134), (214, 150), (198, 180), (190, 206), (172, 214)]), True))
    S.use('kj', fill='bg', fop=.55)
    S.use('kj', fill='teal', fop=.26)
    ksz('kr', smooth(L(RAMIE) + L([(200, 196), (206, 170), (220, 146), (234, 134)]), True))
    S.use('kr', fill='bg', fop=.5)
    S.use('kr', fill='teal', fop=.46)
    S.path(smooth(L(RAMIE)), stroke='teal', sw=2.2)
    # łuk jajnikowy w krezce, gałązki do wnęki
    P.drzewo(S, [(L([(x - 4.4, y - .6) for x, y in LUK]), 3.4 * k, 2.6 * k)], 'ven', gesto=8)
    D, V = '', ''
    ax = math.radians(-JAJ_K)
    for i in range(6):
        q = point_at(cr_pts(LUK, 8), (13, 24, 40, 51, 66, 76)[i])
        D += smooth(L([q, (q[0] + 7, q[1] + 3), (q[0] + 14, q[1] + 7)]))
        V += smooth(L([(q[0] - 3, q[1] + 5), (q[0] + 6, q[1] + 8), (q[0] + 14, q[1] + 12)]))
    for q, c in ((V, 'ven'), (D, 'art')):
        S.path(q, stroke='cc', sw=2.1, sop=.6)
        S.path(q, stroke=c, sw=1.3)
    P.drzewo(S, [(L(LUK), 3 * k, 2.4 * k)], 'art', gesto=8)
    # więzadło właściwe: okrągły powrózek od końca macicznego ku macicy (przecięty)
    ww = L([(200, 194), (190, 206), (183, 215), (177, 225)])
    K.rurka(S, ww, 10 * k, 8 * k, 'soft', obrys=1.8, sw=.5, co=9)
    c = cr_pts(ww, 8)
    for o in (-2.4, 0, 2.4):
        S.path(smooth(offset_poly(c, o * k)[::5]), stroke='musc', sw=1, sop=.55)
    # jajnik
    jp = jajnik_pts()
    K.narzad(S, 'ja', smooth(L(jp), True), baza=(('soft', 1), ('mix', .34)), cien='mix', w=16, r=5, moc=.75, jasno=.7, k=k, blysk=L([(204, 170), (211, 152), (221, 139)]))
    S.add('<g clip-path="url(#%s)">' % S.id('ja-c'))
    rnd = random.Random(8)
    D = ''
    pj = Polygon(jp).buffer(-5)
    for _ in range(26):
        x, y = rnd.uniform(185, 240), rnd.uniform(128, 202)
        if pj.contains(Point(x, y)):
            a = math.radians(-JAJ_K + rnd.uniform(-35, 35))
            l = rnd.uniform(4, 8)
            D += smooth(L([(x - math.cos(a) * l, y - math.sin(a) * l), (x + rnd.uniform(1, 2.4), y + rnd.uniform(.5, 1.8)), (x + math.cos(a) * l, y + math.sin(a) * l)]))
    S.path(D, stroke='mix', sw=1.2, sop=.5)
    S.eg()
    # biała linia na brzegu krezkowym
    S.path(smooth(L([p for p in jp if (p[0] - 212) * .88 + (p[1] - 165) * .47 < -5][::1])), stroke='bg', sw=1.6, sop=0)
    trabka(u)
    przekroj_szer(u)


def strzepek(base, kier, L, w, gn=0, seed=1, ton=.42, klapki=5, cofnij=5, os_=None):
    """postrzępiony, rozgałęziony listek błony śluzowej: smukła oś z rowkiem i drobnymi klapkami na przemian po obu stronach"""
    r_ = random.Random(seed)
    if os_ is None:
        a = math.radians(kier)
        n = 14
        os_ = []
        x, y = base[0] - math.cos(a) * cofnij, base[1] - math.sin(a) * cofnij
        for k in range(n + 1):
            os_.append((x, y))
            q = a + math.radians(gn) * (k / n - .3) + .13 * math.sin(k * .8 + seed * 1.7)
            x += math.cos(q) * (L + cofnij) / n
            y += math.sin(q) * (L + cofnij) / n
    os_ = resample(os_, 1.4)
    A = arclen(os_)
    T = A[-1]
    nn = normals(os_)
    G_ = [vtube(os_, lambda s_, u: w * (1 - .62 * u))[0]]
    zyl_ = [os_[2:-2:3]]
    z = r_.choice((-1, 1))
    for k in range(klapki):
        u = .26 + .62 * k / max(1, klapki - 1) + r_.uniform(-.03, .03)
        i = min(len(os_) - 2, int(u * len(os_)))
        p, m = os_[i], nn[i]
        t_ = (os_[i + 1][0] - os_[i][0], os_[i + 1][1] - os_[i][1])
        l = math.hypot(*t_)
        t_ = (t_[0] / l, t_[1] / l)
        z = -z
        dl = w * r_.uniform(.95, 1.35) * (1 - .35 * u)
        ka = r_.uniform(.55, .8)
        e = (p[0] + (t_[0] * math.cos(ka) + z * m[0] * math.sin(ka)) * dl, p[1] + (t_[1] * math.cos(ka) + z * m[1] * math.sin(ka)) * dl)
        sr = ((p[0] + e[0]) / 2 + t_[0] * -.5, (p[1] + e[1]) / 2 + t_[1] * -.5)
        g = LineString([p, sr, e]).buffer(w * .23 * (1 - .25 * u))
        G_.append(g)
        zyl_.append([p, sr, e])
    e, m = os_[-1], nn[-1]
    G_.append(Point(e).buffer(w * .24))
    g = unary_union(G_).buffer(.9).buffer(-1.6).buffer(.9)
    if hasattr(g, 'geoms'):
        g = max(g.geoms, key=lambda q: q.area)
    c = resample(list(g.exterior.coords), 3.4)[:-1]
    d = smooth(c, True)
    S.path(d, fill='cc', fop=.13, attrs='transform="translate(1.2 1.8)"')
    S.path(d, fill='bg')
    S.path(d, fill='soft')
    S.path(d, fill='musc', fop=ton)
    S.path(''.join(smooth(q, False) for q in zyl_), stroke='bg', sw=1.7, sop=.5, attrs='transform="translate(.7 .5)"')
    S.path(''.join(smooth(q, False) for q in zyl_), stroke='musc', sw=1, sop=.85)
    S.path(d, stroke='cc', sw=1.1)


def trabka(u):
    L, k = u.L, u.k
    cx, cy = u(252, 139)
    def E(fi, q=1.0):
        a = math.radians(fi)
        return (cx + 21 * q * math.cos(a), cy + 8 * q * math.sin(a))
    # strzępki tylne (ciemniejsze), lejek, strzępki przednie – okrywają górną część brzegu wolnego i powierzchni przyśrodkowej
    for i, (fi, kier, l, w, gn) in enumerate([(-10, 52, 26, 8, 22), (18, 66, 33, 8.4, 10), (45, 80, 36, 8.6, -6), (80, 92, 38, 8.6, 6), (115, 106, 37, 8.6, -8), (150, 122, 34, 8.4, 8), (178, 138, 28, 8, -12)]):
        strzepek(E(fi, .8), kier, l, w, gn, 20 + i, .66, 5, 7)
    G = K.jelito(S, 'tb', L(TRAB), szer_trab(u), 14 * k, fill='soft', ton='musc', ton_op=.55, wl=3, k=k, kontur=1.9)
    for i, (fi, kier, l, w, gn) in enumerate([(-22, 30, 17, 7.4, 36), (4, 58, 27, 8, 20), (32, 74, 30, 8.2, -12), (62, 86, 31, 8.4, 10), (95, 98, 32, 8.4, -8), (126, 114, 31, 8.2, 12), (158, 130, 27, 8, -14)]):
        strzepek(E(fi, .92), kier, l, w, gn, 60 + i, .4, 5, 10)
    # strzępek jajnikowy – najdłuższy, do końca jajowodowego
    strzepek(None, 0, 0, 8.6, 0, 7, .4, 6, 5, cr_pts([E(190, .7)] + L([(238, 138), (231, 140), (224, 146)]), 8))
    return G


def przekroj_szer(u):
    """cięcie więzadła szerokiego (strzałkowe): blaszka przednia i tylna, tkanka między nimi"""
    L, k = u.L, u.k
    A = [(153, 210), (152, 224), (149, 240), (138, 258), (116, 274)]
    B = [(164, 212), (166, 224), (170, 238), (181, 254), (206, 270)]
    ksz('sz', K.tasma_d(cr_pts(L(A), 8), cr_pts(L(B), 8), 8))
    m = grad_mask('ms', 0, u(0, 252)[1], 0, u(0, 276)[1], [(0, 1), (1, 0)])
    S.add('<g %s>' % m)
    S.use('sz', fill='bg')
    S.use('sz', fill='soft3')
    S.add('<g clip-path="url(#%s)">' % S.id('sz-c'))
    pg = Polygon(L(A) + L(B)[::-1]).buffer(0)
    R.zraziki(S, pg, 20, 6, 'yel', .5, 3)
    S.eg()
    for q in (A, B):
        S.path(smooth(L(q)), stroke='bg', sw=5)
        S.path(smooth(L(q)), stroke='teal', sw=3)
    S.eg()
    R.przekroj_naczynia(S, *u(158, 238), 4 * k, 'art')
    R.przekroj_naczynia(S, *u(150, 249), 3.4 * k, 'ven')
    x, y = u(171, 253)
    S.ellipse(x, y, 4.6 * k, 4.6 * k, fill='yel', stroke='cc', sw=1.4)
    S.ellipse(x, y, 2 * k, 2 * k, fill='cc', fop=.55)
    # przecięty jajowód
    x, y = u(158.5, 211)
    S.ellipse(x, y, 5.6 * k, 5 * k, fill='bg', rot=-20)
    S.ellipse(x, y, 5.6 * k, 5 * k, fill='musc', fop=.6, stroke='cc', sw=1.6, rot=-20)
    S.ellipse(x, y, 1.6 * k, 1.4 * k, fill='cc', fop=.8)
    S.path(smooth([(x - 8 * k, y + 4 * k), (x - 7.4 * k, y - 3 * k), (x - 1 * k, y - 7.6 * k), (x + 6.5 * k, y - 4 * k), (x + 7.4 * k, y + 3 * k)]), stroke='teal', sw=2.6)
    # przecięte więzadło właściwe, uwypukla blaszkę tylną
    x, y = u(176.5, 226.5)
    S.ellipse(x, y, 5 * k, 4.4 * k, fill='bg', rot=20)
    S.ellipse(x, y, 5 * k, 4.4 * k, fill='soft', stroke='cc', sw=1.6, rot=20)
    S.ellipse(x, y, 5 * k, 4.4 * k, fill='musc', fop=.3, rot=20)
    S.path(''.join('M%s %sh.1' % (f(x + a), f(y + b)) for a, b in ((-3, -2), (1, -3), (3, 1), (-1, 1.4), (-3, 3), (2, 4), (4, -1.5))), stroke='musc', sw=1.8)
    S.path(smooth([(x - 8.6 * k, y - 5 * k), (x - 2 * k, y - 6.6 * k), (x + 4.4 * k, y - 5.4 * k), (x + 6.8 * k, y), (x + 4 * k, y + 5.6 * k), (x - 1 * k, y + 7 * k), (x - 4.6 * k, y + 9.6 * k)]), stroke='teal', sw=2.6)


S.pref = 'z'
mz = grad_mask('mz', 0, 0, 380, 0, [(.87, 1), (.985, 0)])
my = grad_mask('my', 0, UA(0, -10)[1], 0, UA(0, 292)[1], [(0, 0), (.09, 1), (.9, 1), (1, 0)])
S.add('<g %s><g %s>' % (mz, my))
panel_umoc(UA)
S.eg()
S.eg()
panel_dolek(UB)
if NAP and os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_jajnik-umocowanie_napisy.py')):
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_jajnik-umocowanie_napisy.py'), encoding='utf-8').read())
S.save(FIG + S.fid + '.svg')
