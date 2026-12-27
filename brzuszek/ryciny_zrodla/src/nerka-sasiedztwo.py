# Pola przylegania na przednich powierzchniach obu nerek (ryc15). python3 nerka-sasiedztwo.py [bez]
# sylwetka nerki ta sama co w „nerka-przekroj” (KID_D)
from _K3_wspolne import *

NAP = 'bez' not in sys.argv
S = Ryc('nerka-sasiedztwo', 600, 'Przednie powierzchnie obu nerek od przodu: pola przylegania narządów sąsiednich, pokryte otrzewną i bez otrzewnej')

KID_D = [(185, 42), (228, 52), (258, 84), (267, 120), (259, 151), (248, 177), (243, 205), (248, 233), (259, 259),
         (265, 292), (253, 332), (222, 360), (185, 368), (140, 358), (108, 326), (93, 275), (88, 205), (93, 135),
         (110, 84), (142, 52)]
KID = Polygon(cr_pts(KID_D, 14, closed=True)).buffer(0)
K = .86
# środki, nachylenie (osie długie zbiegają się ku górze), strona
PR = dict(cx=101, cy=246, rot=9, m=1)     # nerka prawa – po lewej stronie rysunku, niżej
LE = dict(cx=279, cy=228, rot=-9, m=-1)   # nerka lewa – po prawej, lustrzana (przyśrodek w lewo)


def T(p, n):
    x, y = (p[0] - 178) * K * n['m'], (p[1] - 205) * K
    a = math.radians(n['rot'])
    return (n['cx'] + x * math.cos(a) - y * math.sin(a), n['cy'] + x * math.sin(a) + y * math.cos(a))


def TP(g, n):
    return Polygon([T(p, n) for p in g.exterior.coords]).buffer(0)


def obszar(pts):
    return Polygon(pts).buffer(0)


def kr(pts, m=10):
    return cr_pts(pts, m)


def D(g, tol=.2):
    return geom_d(g, tol)


# ---------------------------------------------------------------- pola (układ własny: +x = przyśrodkowo)
# NERKA PRAWA
g_nad = kr([(96, 78), (135, 68), (172, 72), (205, 87), (236, 104), (290, 110)])
P_NAD = obszar([(40, 0), (320, 0), (320, 110)] + g_nad[::-1] + [(40, 78)]).intersection(KID)
g_dw = kr([(220, 93), (223, 130), (221, 180), (221, 228), (229, 268), (246, 295), (290, 305)])
P_DW = obszar(g_dw + [(320, 302), (320, 90)]).intersection(KID).difference(P_NAD)
g_okr = kr([(60, 288), (110, 286), (150, 297), (190, 301), (225, 286), (250, 272)])
P_OKR = obszar(g_okr + [(330, 272), (330, 420), (40, 420), (40, 288)]).intersection(KID).difference(P_DW)
P_JEL = obszar(kr([(160, 385), (168, 345), (192, 327), (220, 332), (240, 350), (262, 385)])).intersection(KID)
P_OKR = P_OKR.difference(P_JEL)
P_WAT = KID.difference(unary_union([P_NAD, P_DW, P_OKR, P_JEL]))
PRAWA = [('nad', P_NAD, False), ('wat', P_WAT, True), ('dw', P_DW, False), ('okr', P_OKR, False), ('jel', P_JEL, True)]

# NERKA LEWA
l_nad = kr([(166, 30), (170, 66), (188, 90), (216, 107), (244, 118), (290, 124)])
L_NAD = obszar(l_nad + [(320, 124), (320, 0), (166, 0)]).intersection(KID)
# nasada więzadła przeponowo-śledzionowego: między żołądkowym i śledzionowym, w dół do pola okrężniczego
l_wps = kr([(158, 28), (153, 75), (149, 120), (150, 165), (143, 200), (134, 235), (133, 266)])
L_SL = obszar(l_wps + [(60, 275), (40, 270), (40, 0), (150, 0)]).intersection(KID)
g_tg = kr([(110, 186), (141, 180), (175, 185), (210, 180), (250, 174), (300, 172)])     # górny brzeg pola trzustkowego
g_td = kr([(105, 262), (135, 258), (170, 248), (210, 250), (250, 244), (300, 244)])     # dolny brzeg
L_TRZ = obszar(g_tg + g_td[::-1]).intersection(KID).difference(L_SL)
L_ZOL = obszar([(0, 0), (320, 0), (320, 172)] + g_tg[::-1] + [(0, 186)]).intersection(KID).difference(unary_union([L_SL, L_NAD]))
L_DOL = KID.difference(unary_union([L_SL, L_TRZ, L_ZOL, L_NAD]))
g_jo = kr([(186, 236), (176, 275), (172, 310), (190, 345), (196, 400)])                 # granica jelitowe | okrężnicze
L_JEL = obszar(g_jo + [(330, 400), (330, 236)]).intersection(L_DOL)
L_OKR = L_DOL.difference(L_JEL)
LEWA = [('nad', L_NAD, False), ('zol', L_ZOL, True), ('sl', L_SL, True), ('trz', L_TRZ, False), ('okr', L_OKR, False), ('jel', L_JEL, True)]


def duzy(g):
    if hasattr(g, 'geoms'):
        g = max(g.geoms, key=lambda q: q.area)
    return g


# ---------------------------------------------------------------- korzeń nerki: krótkie kikuty naczyń i moczowód
def moczowod(n):
    m = n['m']
    x = T((258, 300), n)[0]
    ur = [T((228, 222), n), T((250, 244), n), T((258, 270), n), (x, T((258, 300), n)[1]), (x + 1.5 * m, 408)]
    rurka(S, ur, 10, 6.4, 'soft3')


def wneka(n):
    m = n['m']
    # szczelina wnęki: ciemne wcięcie z wargą przednią
    sz = [T(p, n) for p in ((245, 182), (237, 192), (232, 209), (237, 228), (248, 238), (244, 224), (241, 209), (244, 194))]
    d = smooth(sz, True)
    S.path(d, fill='cc', fop=.62, stroke='cc', sw=1.2)
    S.path(smooth([T(p, n) for p in ((239, 183), (229, 196), (225, 210), (229, 228), (242, 241))]), stroke='bg', sw=1.8, sop=.55)
    # tętnica z tyłu i wyżej, żyła z przodu
    b = T((237, 200), n)
    rurka(S, [b, (b[0] + 18 * m, b[1] - 3), (b[0] + 36 * m, b[1] - 6)], 7.5, 7.5, 'art')
    c = T((235, 219), n)
    rurka(S, [c, (c[0] + 19 * m, c[1] - 1), (c[0] + 38 * m, c[1] - 3)], 11, 11, 'ven')
    for p, w, kol in (((b[0] + 36 * m, b[1] - 6), 7.5, 'art'), ((c[0] + 38 * m, c[1] - 3), 11, 'ven')):
        S.ellipse(p[0], p[1], w * .24, w / 2 + .4, fill=kol, stroke='cc', sw=1.3, rot=-7 * m)
        S.ellipse(p[0], p[1], w * .11, w * .28, fill='cc', fop=.45, rot=-7 * m)


# ---------------------------------------------------------------- bryła nerki z polami
def nerka(n, pola, nm):
    g = TP(KID, n)
    d = geom_g(g, 5)
    S.ksztalt(nm, d)
    S.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id(nm + '-c'), S.id(nm)))
    for q, o in ((6, .04), (3.8, .06), (2, .08)):
        S.use(nm, tr=(q * .7, q), fill='cc', fop=o)
    S.use(nm, fill='bg')
    S.add('<g clip-path="url(#%s)">' % S.id(nm + '-c'))
    granice = []
    for kod, p, surowicze in pola:
        q = TP(duzy(p), n)
        dd = D(q.buffer(.3), .15)
        if surowicze:                      # otrzewna: gładka, lśniąca
            S.path(dd, fill='teal', fop=.34)
        else:                              # bez otrzewnej: odsłonięta torebka i tkanka łączna
            S.path(dd, fill='soft')
            S.path(dd, fill='musc', fop=.5)
            kreski(S, q.buffer(-1.5), 38, 5.2, 1.3, 'bg', .8, 1.4, seed=len(kod) + n['m'] + 3)
            kreski(S, q.buffer(-1.5), -32, 8.5, .8, 'cc', .2, 1.4, seed=len(kod) + 7)
        granice.append(TP(duzy(p), n))
    # światło z lewej-góry (to samo dla obu nerek)
    S.ksztalt(nm + '-w', smooth([(n['cx'] - 40, n['cy'] - 96), (n['cx'] - 53, n['cy'] - 50), (n['cx'] - 55, n['cy'] + 6)]))
    for typ, kol in ((True, 'teal'), (False, 'musc')):          # cień w barwie pola, żeby nie szarzał
        u_ = unary_union([TP(duzy(p), n) for _, p, s_ in pola if s_ == typ]).buffer(.2)
        S.add('<g %s>' % S.clip('%s-%d' % (nm, typ), D(u_, .3)))
        miekko(S, nm, 44, 14, .42, kol, (SW[0] * 14, SW[1] * 14), 6)
        S.eg()
    miekko(S, nm, 18, 8, .13, 'cc', (SW[0] * 6, SW[1] * 6), 5)
    miekko(S, nm, 24, 9, .7, 'bg', (-SW[0] * 14, -SW[1] * 14), 6)
    miekko(S, nm + '-w', 16, 8, .75, 'bg', (0, 0), 6)
    # granice pól
    lin = ''.join(gladka(list(q.exterior.coords), 5) for q in granice)
    S.path(lin, stroke='bg', sw=4.2, sop=.9)
    S.path(lin, stroke='cc', sw=1.5, sop=.85)
    S.eg()
    S.use(nm, stroke='cc', sw=2.2)
    return g


moczowod(PR)
moczowod(LE)
gp = nerka(PR, PRAWA, 'np')
gl = nerka(LE, LEWA, 'nl')


# nasady otrzewnej na nerce lewej
def linia_l(pts, dash=None):
    c = [T(p, LE) for p in pts]
    ln = LineString(c).intersection(TP(KID, LE).buffer(-.5))
    for q in (ln.geoms if hasattr(ln, 'geoms') else [ln]):
        d = gladka(list(q.coords), 6, False)
        S.path(d, stroke='cc', sw=5.6, cap='butt')
        S.path(d, stroke='teal', sw=3.6, cap='butt')
        S.path(d, stroke='bg', sw=1.5, dash=dash or '5 3.5', cap='butt')


linia_l(l_wps)
linia_l(g_td)
wneka(PR)
wneka(LE)

def nap(x, y, ln, sub=None, rot=None, size=12.5, anchor='middle'):
    lines = [(t, size, 650, None) for t in ([ln] if isinstance(ln, str) else ln)]
    lines += [(t, 11.5, 500, .85) for t in (sub or [])]
    S.text(x, y, lines, size=size, anchor=anchor, rot=rot)


def pkt(n, x, y):
    return T((x, y), n)


if NAP:
    S.text(PR['cx'], 20, 'nerka prawa', 14, 700, 'middle')
    S.text(LE['cx'], 20, 'nerka lewa', 14, 700, 'middle')
    S.text(190, 20, ['widok', 'od przodu'], 11.5, 500, 'middle', .8)
    # ---- nerka prawa ----
    nap(*pkt(PR, 145, 165), 'wątrobne', ['wątroba', '(płat prawy),', 'ok. 2/3 powierzchni'])
    nap(*pkt(PR, 172, 323), 'okrężnicze', ['zgięcie prawe'])
    x, y = pkt(PR, 245, 136)
    nap(x, y, 'dwunastnicze', rot=-83)
    x, y = pkt(PR, 184, 64)
    nap(x, y + 1, 'nadnerczowe', rot=21, size=12)
    nap(30, 416, 'jelitowe', ['jelito czcze'], anchor='start')
    S.leader([(30 + szer('jelitowe') + 5, 412), pkt(PR, 193, 350)])
    # ---- nerka lewa (układ lustrzany) ----
    nap(*pkt(LE, 196, 138), 'żołądkowe')
    x, y = pkt(LE, 119, 165)
    nap(x, y, 'śledzionowe', rot=81)
    nap(*pkt(LE, 188, 218), 'trzustkowe')
    x, y = pkt(LE, 217, 72)
    nap(x, y + 2, 'nadnerczowe', rot=-31, size=11.5)
    x, y = pkt(LE, 140, 312)
    nap(x, y, 'okrężnicze', ['zgięcie lewe'], rot=-57)
    nap(*pkt(LE, 214, 303), 'jelitowe', ['jelito', 'czcze'])
    # numery nasad otrzewnej
    q = LineString([T(p_, LE) for p_ in cr_pts(l_wps, 4)]).intersection(TP(KID, LE))
    q = min((c_ for g_ in (q.geoms if hasattr(q, 'geoms') else [q]) for c_ in g_.coords), key=lambda c_: c_[1])
    S.num(q[0] - 1.5, q[1] - 11, 1, r=8, fill='bg', stroke='teal')
    S.num(365, T(g_td[-1], LE)[1] - 4, 2, r=8, fill='bg', stroke='teal')
    # legenda
    S.path('M8 447H372', stroke='cc', sw=1, sop=.3)
    y = 462
    S.rect(12, y, 30, 22, 5, fill='teal', fop=.34, stroke='cc', sw=1.4)
    S.path('M16 %sq3 -7 12 -8' % (y + 13), stroke='bg', sw=2.4, sop=.9)
    S.label(52, y + 9, 'pole surowicze – z otrzewną', ['sąsiad leży wewnątrzotrzewnowo'])
    y = 497
    S.rect(12, y, 30, 22, 5, fill='soft')
    S.rect(12, y, 30, 22, 5, fill='musc', fop=.5)
    kreski(S, box(13.5, y + 1.5, 40.5, y + 20.5), 38, 5.2, 1.3, 'bg', .8, 1.2, seed=4)
    kreski(S, box(13.5, y + 1.5, 40.5, y + 20.5), -32, 8, .8, 'cc', .22, 1.2, seed=9)
    S.rect(12, y, 30, 22, 5, stroke='cc', sw=1.4)
    S.label(52, y + 9, 'pole włókniste – bez otrzewnej', ['sąsiad zewnątrzotrzewnowy, zlepiony', 'z nerką tkanką łączną'])
    for n, y, nm in ((1, 551, 'nasada więzadła przeponowo-śledzionowego'), (2, 576, 'nasada krezki okrężnicy poprzecznej')):
        S.num(27, y - 4, n, r=8, fill='bg', stroke='teal')
        S.label(52, y, nm, size=12.5)
S.save(OUT + '/' + S.fid + '.svg')
