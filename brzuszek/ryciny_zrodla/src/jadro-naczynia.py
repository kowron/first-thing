import sys, os, ast
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T03_wspolne import *

H = 648
S = Rys('jadro-naczynia', H, 'Naczynia jądra od przodu: trzy tętnice po stronie prawej, splot wiciowaty i odmienne ujścia żył jądrowych po obu stronach')
CX = 190
rnd = random.Random(4)
# kształty kości i nerki z ryciny drogi-moczowe-schemat (same dane)
_T = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_K7_wspolne.py'), encoding='utf-8').read()


def dane(n):
    i = _T.index('\n' + n + ' = [') + len(n) + 4
    g = 0
    for j in range(i, len(_T)):
        g += (_T[j] == '[') - (_T[j] == ']')
        if g == 0:
            return ast.literal_eval(_T[i:j + 1])


BIODRO, KRESA, KRZYZ, NERKA, OTWOR = (dane(n) for n in ('BIODRO', 'KRESA', 'KRZYZ', 'NERKA', 'OTWOR'))
L = lambda pts: [(2 * CX - x, y) for x, y in pts]          # odbicie na stronę lewą ciała


def K(pts, s=1):
    return [(CX + s * .98 * x, 250 + 1.1 * (y - 283)) for x, y in pts]


# ================================================================ tło
S.g('style="opacity:.5"')
for s in (-1, 1):
    d = gs(Polygon(cr_pts(K(BIODRO, s), 6, True)).buffer(0).difference(Polygon(cr_pts(K(OTWOR, s), 6, True)).buffer(0)), 14)
    q = Polygon(cr_pts(K(BIODRO, s), 6, True)).buffer(0).difference(Polygon(cr_pts(K(OTWOR, s), 6, True)).buffer(0))
    d = gd(q, .5)
    S.path(d, fill='bone', fop=.75, stroke='cc', sw=1, sop=.4)
kr = K(KRZYZ, 1) + K(KRZYZ, -1)[::-1][1:-1]
S.path(gs(Polygon(cr_pts(kr, 6, True)).buffer(0), 14), fill='bone', stroke='cc', sw=1, sop=.4)
for i, y in enumerate((62, 98, 134, 170, 206)):          # trzony kręgów lędźwiowych
    w = 25 + i * 1.2
    S.path(d_z([(CX - w, y), (CX, y - 1.5), (CX + w, y), (CX + w - 3, y + 15), (CX + w, y + 30), (CX, y + 31), (CX - w, y + 30), (CX - w + 3, y + 15)]), fill='bone', stroke='cc', sw=.9, sop=.4)
S.eg()
# mięśnie lędźwiowo-udowe
PS = [(163, 60), (150, 84), (136, 130), (118, 185), (98, 240), (82, 290), (78, 326), (96, 344), (112, 330), (128, 296), (146, 256), (158, 210), (165, 150), (168, 90)]
for s, P_ in ((0, PS), (1, L(PS))):
    pol = Polygon(cr_pts(P_, 6, True)).buffer(0)
    d = gs(pol, 14)
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.2)
    c = [(158, 74), (146, 140), (128, 200), (108, 262), (92, 326)]
    c = L(c) if s else c
    S.path(''.join(d_o([(x + k * (4 + i * 2.4), y) for i, (x, y) in enumerate(c)]) for k in (-1.6, -.6, .5, 1.5)), stroke='musc', sw=1, sop=.35, dash='26 5 14 6')
    S.path(d, stroke='musc', sw=1.1, sop=.5)
# więzadła pachwinowe
WP = [(34, 256), (70, 292), (104, 334), (138, 374), (166, 406)]
for P_ in (WP, L(WP)):
    S.path(d_o(P_), stroke='bg', sw=5)
    S.path(d_o(P_), stroke='cc', sw=3.6, sop=.45)
    S.path(d_o(P_), stroke='bone', sw=2.4)

# moszna: u góry bez granicy, dwa worki, lewy niżej
MO = [(136, 408), (120, 436), (105, 470), (99, 506), (107, 536), (132, 551), (162, 552), (187, 551), (208, 562), (240, 572), (268, 563), (283, 536), (281, 500), (266, 462), (252, 432), (240, 408)]
mo = Polygon(cr_pts(MO, 8)).buffer(0)
S.path(gd(mo, .3), fill=S.lingrad('moszb', 0, 408, 0, 452, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse'))
S.path(gd(mo, .3), fill=S.lingrad('mosz', 0, 406, 0, 470, [(0, 'musc', 0), (1, 'musc', .2)], 'userSpaceOnUse'))
S.path(d_o(MO), stroke='bg', sw=3)
S.path(d_o(MO), stroke='cc', sw=1.3, sop=.4)
S.path(d_o([(190, 440), (191, 476), (188, 516), (187.5, 551)]), stroke='cc', sw=1.3, sop=.35)

# nerki
TN = lambda x0, y0, a, odb: (lambda pts: [(x0 + (-1 if odb else 1) * .78 * (x * math.cos(a) - y * math.sin(a)), y0 + .78 * (x * math.sin(a) + y * math.cos(a))) for x, y in pts])
NP_, NL = TN(99, 72, math.radians(-10), True), TN(284, 57, math.radians(-10), False)

# ================================================================ osie naczyń
zyl0, tet0 = 'ven', 'art'
# tętnice nerkowe (za żyłami)
rysuj_rurki(S, [([(198, 72), (170, 74), (104, 80)], 5, 4), ([(202, 70), (230, 70), (284, 71)], 5, 4)], 'art')
# moczowody
MP = [(121, 92), (127, 104), (127, 126), (131, 158), (140, 192), (148, 226), (151, 256), (149, 288), (149, 318), (154, 346), (165, 368), (176, 382)]
ML = [(258, 84), (254, 96), (253, 122), (249, 154), (240, 190), (232, 226), (229, 256), (231, 288), (231, 318), (226, 346), (215, 368), (204, 382)]
# żyły biodrowe i żyła główna dolna
rysuj_rurki(S, [([(173, 40), (173, 120), (173, 190), (175, 238)], 21, 20), ([(175, 230), (166, 250), (152, 270), (140, 292), (126, 314), (118, 332)], 13, 9), ([(176, 230), (200, 247), (226, 264), (240, 292), (254, 314), (262, 332)], 13, 9)], 'ven', obrys=1.6, swiatlo=None)
# tętnica główna i biodrowe
BZP = [(197, 222), (176, 246), (150, 264), (137, 283), (123, 304), (109, 335)]
BZL = L(BZP)[1:]
BWP = [(151, 263), (160, 284), (165, 304), (162, 324)]
rysuj_rurki(S, [([(201, 40), (200, 120), (199, 226)], 17, 15.5), (BZP, 11, 8), ([(201, 222), (212, 242)] + BZL[1:], 11, 8), (BWP, 7.5, 5), (L(BWP), 7.5, 5)], 'art', obrys=1.6, swiatlo=.4)
rysuj_rurki(S, [(MP, 5, 4.4), (ML, 5, 4.4)], 'yel', obrys=1.2, swiatlo=.55)
# żyły nerkowe (przed tętnicą główną i miedniczką), złącza z żyłą główną bez szwu
ZN = [([(178, 86), (201, 80), (232, 82), (286, 79)], 10.5, 9), ([(168, 92), (146, 91), (100, 86)], 10, 9)]
rysuj_rurki(S, ZN, 'ven', obrys=1.5, swiatlo=.4)
S.path('M163.4 74L182.6 74L182.6 104L163.4 104Z', fill='ven')
S.path('M169.5 42L169.5 190Q169.6 214 171 236', stroke='bg', sw=4, sop=.35)
for i, (T_, nm) in enumerate(((NP_, 'np'), (NL, 'nl'))):
    bryla(S, nm, gs(Polygon(cr_pts(T_(NERKA), 6, True)).buffer(0), 11), baza='soft', ton='musc', t0=.45, t1=.85, glebia=9, kontur=1.6, rzut=(1.5, 2.5))
S.rect(60, 0, 262, 66, fill=S.lingrad('gora', 0, 42, 0, 66, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))

# ================================================================ jądra
JPR, JLE = Jadro(139, 500, 12.6, 8, zwrot=-1), Jadro(243, 518, 12.6, 8, zwrot=1)
PIER = (109, 319)
OPR = [PIER, (125, 343), (140, 365), (149, 387), (150, 412), (146, 440), (142, 466)]
OLE = [(271, 319), (255, 343), (240, 365), (231, 387), (229, 414), (233, 446), (239, 484)]
cp, cl = resample(cr_pts(OPR, 10), 1.2), resample(cr_pts(OLE, 10), 1.2)


def oslona(J, c, w):
    """powięź nasienna wewnętrzna: rękaw powrózka i worek na jądrze"""
    r = vtube(c, lambda s, t: w, 2)[0]
    q = Polygon([J.E(a, .62 + (.35 if a < 60 or a > 330 else 0)) for a in range(0, 360, 12)]).buffer(0)
    return unary_union([r, q]).buffer(9).buffer(-9)


def odsun(c, tab):
    """linia równoległa do osi: tab [(ułamek drogi, odsunięcie; + = w lewo rysunku, gdy oś biegnie w dół)]"""
    Lc = arclen(c)
    n = normals(c)
    out = []
    for i in range(0, len(c), 6):
        o = interp([(a, b) for a, b in tab], Lc[i] / Lc[-1])
        out.append((c[i][0] + n[i][0] * o, c[i][1] + n[i][1] * o))
    return out


# ---------------------------------------------------------------- tętnica nabrzuszna dolna (przyśrodkowo od pierścienia)
NAB = [(116, 319), (127, 322), (136, 308), (140, 282), (139, 252), (139, 236)]
rysuj_rurki(S, [(NAB, 5, 3.4)], 'art', obrys=1.4)

# ---------------------------------------------------------------- nasieniowód
def nasien(pts, op=1, w=6.6, bez=None):
    g = vtube(cr_pts(pts, 8), lambda s, t: w, 1.6)[0]
    if bez is not None:
        g = g.difference(bez)
        g = max(g.geoms, key=lambda q: q.area) if hasattr(g, 'geoms') else g
    d = gd(g, .15)
    if op < 1:
        S.g('style="opacity:%s"' % op)
    S.path(d, fill='bg', stroke='cc', sw=2.6, extra='paint-order:stroke')
    S.path(d, fill='oth', fop=.55)
    S.path(smooth(offset_poly(cr_pts(pts, 8), w * .2)[(20 if bez is not None else 0)::4], False), stroke='bg', sw=1.4, sop=.65)
    if op < 1:
        S.eg()


MIED = [(184, 372), (175, 365), (165, 358), (156.5, 348), (149, 335), (141, 321), (132, 311), (122.5, 306), (114.5, 310.5)]
NASP = MIED + [(114.5, 319)] + odsun(cp, [(.0, -4), (.16, -7.4), (1, -7.4)])[2:] + [(145, 484), (142, 500)]
NASL = L(MIED) + odsun(cl, [(.04, 3), (.2, 6), (1, 6.5)])[1:-1] + [JLE.E(-40, .5), JLE.E(300, .1), JLE.E(250, -.4)]
nasien(L(MIED), .4)
# pęcherz
PE = [(190, 353), (210, 357), (222, 372), (222, 390), (209, 407), (190, 415), (171, 407), (158, 390), (158, 372), (170, 357)]
POL_PE = Polygon(cr_pts(PE, 6, True)).buffer(0)
bryla(S, 'pe', gs(POL_PE, 11), baza='soft', ton='musc', t0=.12, t1=.4, glebia=8, kontur=1.4, rzut=None)

OSP, OSL_ = oslona(JPR, cp, 26), oslona(JLE, cl, 26)
for g in (OSP, OSL_):
    d = gs(g, 9)
    S.path(d, fill='bg', fop=.85)
    S.path(d, fill='mix', fop=.13)
    S.path(d, stroke='mix', sw=1.5, sop=.85)


# pierścienie pachwinowe głębokie
for x, r in ((PIER[0], 48), (2 * CX - PIER[0], -48)):
    S.ellipse(x, PIER[1], 16, 12, fill='bg', stroke='cc', sw=1.5, rot=r)
    S.ellipse(x, PIER[1], 16, 12, fill='mix', fop=.45, rot=r)
    S.ellipse(x, PIER[1], 12, 8.4, fill='cc', fop=.62, rot=r)


nasien(odsun(cl, [(.0, 3), (.2, 6), (1, 6.5)]) + [(239, 500), (242, 516)], .4)
# splot po stronie prawej tylko prześwituje
SPLR = True

# ================================================================ żyły i tętnice jądrowe
TP = [(196, 108), (187, 132), (172, 156), (156, 177), (141, 195), (130, 222), (121, 256), (113, 290), (108, 314)]
TL_ = [(204, 110), (213, 135), (225, 160), (238, 184), (250, 220), (259, 256), (267, 290), (272, 314)]


def splot(c, amp, n, w, kolor_op=1, om=.15, A=None, wA=3.4):
    """splot wiciowaty: n żył oplata tętnicę A; części leżące z tyłu rysowane przed tętnicą"""
    Lc = arclen(c)
    tot = Lc[-1]
    nn = normals(c)
    tyl, prz = [], []
    for j in range(n):
        cur, stan = [], None
        for p, s_, m in zip(c, Lc, nn):
            a = s_ * om * (1 if j % 2 else -1) + 6.283 * j / n
            z = math.cos(a) > 0
            q = (p[0] + m[0] * amp(s_ / tot) * math.sin(a), p[1] + m[1] * amp(s_ / tot) * math.sin(a))
            if stan is not None and z != stan:
                cur.append(q)
                (prz if stan else tyl).append(cur)
                cur = []
            cur.append(q)
            stan = z
        (prz if stan else tyl).append(cur)
    dl = lambda X: ''.join(smooth(q[::4] + [q[-1]], False) for q in X if len(q) > 2)
    for X in (tyl, prz):
        d = dl(X)
        S.path(d, stroke='cc', sw=round(w + 1.9, 1))
        S.path(d, stroke='ven', sw=w)
        S.path(d, stroke='bg', sw=.9, sop=.4, attrs='transform="translate(-.5 -.4)"')
        if X is tyl and A:
            rysuj_rurki(S, [(A, wA, wA * .8)], 'art', obrys=1.3)


def zyla_jadrowa(pien, boczna, przys, mostki):
    R_ = [(pien, 5.6, 5.4), (boczna, 4.6, 4.2), (przys, 4.6, 4.2)]
    cb, cc_ = cr_pts(boczna, 10), cr_pts(przys, 10)
    for t, u in mostki:
        a, b = point_at(cb, arclen(cb)[-1] * t), point_at(cc_, arclen(cc_)[-1] * u)
        R_.append(([a, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 2), b], 2.8, 2.8))
    rysuj_rurki(S, R_, 'ven', obrys=1.4)


zyla_jadrowa([(172, 122), (161, 140), (151, 162)], [(152, 160), (137, 185), (125, 214), (114, 250), (105, 284), (103, 316)], [(152, 160), (150, 180), (140, 206), (130, 238), (121, 272), (116, 316)], [(.42, .42), (.62, .6), (.8, .8)])
zyla_jadrowa([(231, 82), (231, 122), (232, 158)], [(232, 156), (244, 180), (255, 210), (265, 246), (274, 284), (277, 316)], [(232, 156), (230, 178), (239, 206), (250, 238), (259, 272), (264, 316)], [(.42, .42), (.62, .6), (.8, .8)])
# ujścia bez szwu
S.path('M228.4 76.5L233.6 76.5L233.6 89L228.4 89Z', fill='ven')
S.path(d_z([(176, 116), (170, 117), (166.5, 124), (164.6, 130), (167.5, 132.5), (172, 127), (176, 121)]), fill='ven')

# splot wiciowaty: po prawej tylko prześwituje, po lewej pełny i gęsty
AMP = lambda a: (lambda t: a * min(1, .55 + t * 2.4) * min(1, .45 + (1 - t) * 5))
Lc_ = arclen(cp)
nc_ = normals(cp)
for j in range(3):
    S.path(smooth([(p[0] + m[0] * 8.5 * math.sin(u * .16 + 2.09 * j), p[1] + m[1] * 8.5 * math.sin(u * .16 + 2.09 * j)) for p, u, m in zip(cp, Lc_, nc_)][4:-6:4], False), stroke='ven', sw=2.6, sop=.32)
ATL = odsun(cl, [(0, 0), (1, -1)])
splot(cl, AMP(9), 6, 3, om=.13, A=ATL, wA=3.4)

# początek nasieniowodu przy ogonie najądrza i jądra
for J in (JPR, JLE):
    nasien([J.E(170, .02), J.E(178, .2), J.E(188, .16), J.E(200, -.3)], w=4.6)
# 3: tętnica dźwigacza jądra (odchodzi od początku nabrzusznej dolnej, za nasieniowodem)
A3 = [(121, 321), (112, 328)] + odsun(cp, [(0, 5), (.16, 9.4), (.8, 10.4), (1, 10.5)])[3:]
rysuj_rurki(S, [(A3 + [JPR.E(q, .62 + (.35 if q < 60 else .12 if q < 75 else 0)) for q in (34, 50, 66, 82, 98, 114, 130, 146, 160)], 2.8, 1.6)], 'art', obrys=1.1)
nasien(NASP, bez=POL_PE.buffer(-.3).intersection(box(161, 340, 230, 374)))
# tętnice po stronie prawej: 1 jądrowa, 2 nasieniowodu, 3 dźwigacza
A1 = TP[:-1] + [(107.5, 308), (106.5, 320)] + odsun(cp, [(0, 1.5), (.2, 2.8), (1, 2.6)])[2:]
A2 = [(153, 332.5), (145, 318.5), (135, 307.5), (123, 301.3), (114, 303.5), (109.7, 311), (111, 321)] + odsun(cp, [(0, -1.6), (.14, -2.5), (1, -2.4)])[2:]
rysuj_rurki(S, [(A2 + [(143, 470)], 2.8, 2.2), ([(164.6, 306), (162.5, 318), (158.5, 327), (153, 332.5)], 3.4, 2.8), ([(153, 332), (160, 344.5), (167.5, 353)], 2.6, 2)], 'art', obrys=1.1)
S.circle(164.6, 306, 2.2, fill='art')
rysuj_rurki(S, [(A1, 4.4, 3.2)], 'art', obrys=1.4)
rysuj_rurki(S, [(TL_, 4.4, 3.6)], 'art', obrys=1.4)
for x, y in ((196.4, 107), (203.6, 109)):
    S.circle(x, y, 3.1, fill='art')

# ---------------------------------------------------------------- jądra z najądrzem
def jadro(J, n):
    S.ks(n, d_z(J.obrys()))
    S.uz(n, fill='cc', tr=(1.2, 2), fop=.14)
    bryla(S, n + 'b', d_z(J.obrys()), baza='soft4', ton='ven', t0=.02, t1=.34, glebia=6, kontur=1.6, rzut=None, blask=.5)
    bryla(S, n + 'n', d_z(J.obrys_naj(.02)[::1]), baza='soft2', ton='oth', t0=.12, t1=.55, glebia=4, kontur=1.5, rzut=(0, 1.4), blask=.4)


jadro(JPR, 'jp')
jadro(JLE, 'jl')
# tętnica jądrowa za głową najądrza do brzegu tylnego jądra (prześwituje), gałązka do głowy
q = d_o([A1[-1], JPR.E(20, .4), JPR.E(48, .0), JPR.E(80, -.1)])
S.path(q, stroke='art', sw=2.6, dash='3.2 2.6')
S.circle(*JPR.E(82, -.12), 2.2, fill='art', stroke='cc', sw=.9)
S.circle(137, 469.5, 9.5, fill='bg', fop=.45)
S.circle(137, 469.5, 9.5, fill='hi', fop=.35)
# zespolenia: gałązki trzech tętnic schodzą się przy głowie najądrza
rysuj_rurki(S, [([(131.6, 461), (133.5, 466.5), (137, 470)], 1.9, 1.7), ([(144.4, 463), (142.5, 467.5), (137, 470)], 1.9, 1.7), ([(139.5, 463), (137, 470), (134, 475.5)], 1.9, 1.5)], 'art', obrys=1)

if BEZ:
    zapiszT(S)
    sys.exit()

# ================================================================ wyróżnienia
for x, y in ((170, 122), (231, 87)):
    S.circle(x, y, 14, stroke='cc', sw=4.4)
    S.circle(x, y, 14, stroke='hi', sw=2.8)
S.path('M234.6 94L240 94L240 87.5', stroke='bg', sw=3.4)
S.path('M234.6 94L240 94L240 87.5', stroke='cc', sw=1.6)
S.circle(137, 469.5, 9.5, stroke='cc', sw=1.6, dash='3 2.2')
# kierunek krwi
for nm, c in (('ga', 'art'), ('gv', 'ven')):
    S.marker(nm, c, .95)
for pts, c, nm in (([(104, 232), (98, 252), (94, 272)], 'art', 'ga'), ([(289, 282), (284, 258), (277, 236)], 'ven', 'gv')):
    S.path(d_o(pts), stroke='bg', sw=5.5)
    S.path(d_o(pts), stroke=c, sw=2.8, attrs='marker-end="%s"' % S.ref(nm))

# ================================================================ podpisy
S.text(8, 18, 'Naczynia jądra', 14, 700)
S.text(8, 33, 'od przodu', 11.5, 500, op=.8)
S.text(8, 60, 'strona', 11.5, 500, op=.8)
S.text(8, 74, 'prawa', 11.5, 650)
S.text(372, 60, 'strona', 11.5, 500, 'end', .8)
S.text(372, 74, 'lewa', 11.5, 650, 'end')
pod(S, 182, 18, ['żyła główna', 'dolna'], [(173, 37), (173, 60)], anchor='end')
pod(S, 194, 18, ['aorta', 'brzuszna'], [(203, 37), (203, 60)])
pod(S, 372, 18, ['żyła nerkowa', 'lewa'], [(286, 14), (252, 14), (247, 24), (247, 80)], anchor='end')
# lewa kolumna
pod(S, 8, 136, 'moczowód', [(69, 132), (127.6, 134)])
pod(S, 8, 162, ['żyła jądrowa', 'prawa'], [(84, 158), (96, 158), (155, 153.5)], ['skośnie do żyły', 'głównej dolnej'])
pod(S, 8, 262, ['tętnica', 'nabrzuszna', 'dolna'], [(53, 258), (62, 258), (139.5, 270)])
pod(S, 8, 316, ['pierścień', 'pachwinowy', 'głęboki'], [(63, 312), (74, 312), (97, 316)])
pod(S, 8, 441, 'nasieniowód', [(81, 437), (153.6, 437)])
pod(S, 8, 478, ['zespolenia', 'trzech tętnic'], [(70, 474), (84, 474), (127.6, 470.5)])
# prawa kolumna
pod(S, 372, 142, ['żyła jądrowa', 'lewa'], [(296, 138), (284, 138), (232, 128)], ['pod kątem', 'prostym do żyły', 'nerkowej'], anchor='end')
pod(S, 372, 300, ['tętnica', 'biodrowa', 'wewnętrzna'], [(328, 296), (318, 296), L([(165, 300)])[0]], anchor='end')
pod(S, 372, 412, ['splot', 'wiciowaty'], [(340, 408), (330, 408), (239, 404)], ['bez zastawek'], anchor='end')
pod(S, 372, 516, ['jądro lewe'], [(311, 512), (301, 512), (250, 520)], ['zwykle niżej'], anchor='end')


def nr(x, y, n, c):
    S.leader([(x, y), c], r=1.7)
    S.num(x, y, n, r=7.8, fill='hi')


nr(84, 226, 1, (128.5, 226))
nr(188, 326, 2, (161, 322))
nr(88, 356, 3, (118, 345))
nr(88, 384, 3, (135.5, 384))
nr(88, 401, 1, (145.5, 398))
nr(88, 418, 2, (150, 414))

# ================================================================ legenda
Y = 590
S.path('M10 578L370 578', stroke='cc', sw=1, sop=.22)
for i, (n_, z, d_) in enumerate((('tętnica jądrowa', 'z aorty', ''), ('tętnica nasieniowodu', 'z biodrowej wewnętrznej lub jej gałęzi', ''), ('tętnica dźwigacza jądra', 'z nabrzusznej dolnej, do osłonek', ''))):
    y = Y + 3 + 20 * i
    S.num(16, y, i + 1, r=7.8, fill='hi')
    S.text(30, y + 4.3, n_, 12.5, 650)
    S.text(164, y + 4.3, z, 11.5, 500, op=.85)
zapiszT(S)
