import sys, os, ast
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T07_wspolne import *

H = 700
S = Rys('moczowod-przebieg', H, 'Przebieg moczowodów na tylnej ścianie brzucha i w miednicy od przodu: za naczyniami jądrowymi, przed biodrowymi; niżej skrzyżowanie z nasieniowodem i z tętnicą maciczną')
CX = 190
_T = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_K7_wspolne.py'), encoding='utf-8').read()


def dane(n):
    i = _T.index('\n' + n + ' = [') + len(n) + 4
    g = 0
    for j in range(i, len(_T)):
        g += (_T[j] == '[') - (_T[j] == ']')
        if g == 0:
            return ast.literal_eval(_T[i:j + 1])


BIODRO, KRESA, KRZYZ, OTWOR, KOLEC, OTW_KRZ = (dane(n) for n in ('BIODRO', 'KRESA', 'KRZYZ', 'OTWOR', 'KOLEC', 'OTW_KRZ'))
K = lambda pts, s=1: [(CX + s * 1.2 * x, 246 + 1.13 * (y - 283)) for x, y in pts]
O = lambda pts, s=1: [(CX + s * d, y + 20) for d, y in pts]            # odległość od osi, y ze szkicu


def zam(pts, tol=.3):
    return gd(Polygon(cr_pts(pts, 8, True)).buffer(0), tol)


DOL = 440                                                               # dolna krawędź głównego rysunku
# ================================================================ kości (blade tło)
S.g('style="opacity:.78"')
for s in (-1, 1):
    S.path(zam(K([(50, 304), (62, 314), (76, 332), (82, 356), (77, 384), (62, 408), (56, 412), (50, 404), (52, 372), (44, 340)], s)), fill='bone', fop=.6)
for s in (-1, 1):                                                       # kolec kulszowy wystaje z bocznej ściany poniżej kresy
    k = d_z(O([(104, 318), (92, 334), (78, 345), (65, 350), (61, 354), (65, 358), (78, 360), (88, 366), (104, 366)], s))
    S.path(k, fill='bg')
    S.path(k, fill='bone', stroke='cc', sw=1.6)
kos = lin(S, 'ko', 20, 160, 340, 440, [(0, 'bone', .55), (.5, 'bone', .8), (1, 'bone', .95)])
for s in (-1, 1):
    q = Polygon(cr_pts(K(BIODRO, s), 8, True)).buffer(0).difference(Polygon(cr_pts(K(OTWOR, s), 8, True)).buffer(0)).intersection(box(-20, 100, 400, DOL + 10))
    S.path(gd(q, .3), fill='bg')
    S.path(gd(q, .3), fill=kos, stroke='cc', sw=1.1, sop=.4)
    S.path(d_o(K([(66, 256), (88, 236), (112, 226), (134, 232)], s)), stroke='bg', sw=5, sop=.6)
kr = K(KRZYZ, 1) + K(KRZYZ, -1)[::-1][1:-1]
S.path(zam(kr), fill='bg')
S.path(zam(kr), fill='bone', fop=.85, stroke='cc', sw=1.1, sop=.45)
for x, y, rx, ry in OTW_KRZ:
    for s in (-1, 1):
        (a, b), = K([(x, y)], s)
        S.ellipse(a, b, rx * 1.2, ry * 1.2, fill='cc', fop=.12, stroke='cc', sw=.8, sop=.25, rot=s * 18)
# kręgi L3–L5 z wyrostkami żebrowymi
for i, (y, w, t) in enumerate(((44, 34, 84), (95, 35, 86), (147, 36.5, 85), (199, 38, 80))):
    if i:
        for s in (-1, 1):
            S.path(d_z(O([(w - 8, y - 9), (w + 14, y - 8), (t - 12, y - 9 - (i == 3) * 4), (t, y - 6 - (i == 3) * 4), (t - 1, y + 2), (t - 14, y + 3), (w + 12, y + 6), (w - 8, y + 9)], s)), fill='bone', stroke='cc', sw=1.1, sop=.55)
    if i == 0:
        continue
    S.path(d_z([(CX - w, y + 2), (CX - w * .5, y + .5), (CX + w * .5, y + .5), (CX + w, y + 2), (CX + w - 4, y + 20), (CX + w, y + 38), (CX + w * .5, y + 39.5), (CX - w * .5, y + 39.5), (CX - w, y + 38), (CX - w + 4, y + 20)]), fill='bone', stroke='cc', sw=1.1, sop=.5)
    S.path(d_z([(CX - w - 1, y + 41), (CX, y + 40), (CX + w + 1, y + 41), (CX + w + 2, y + 46), (CX + w, y + 50), (CX, y + 51), (CX - w, y + 50), (CX - w - 2, y + 46)]), fill='soft4', stroke='cc', sw=1, sop=.4)
S.path(d_z([(CX - 34, 63), (CX, 61), (CX + 34, 63), (CX + 30, 82), (CX + 34, 101), (CX, 103), (CX - 34, 101), (CX - 30, 82)]), fill='bone', stroke='cc', sw=1.1, sop=.5)
S.eg()
# kresa graniczna
for s in (-1, 1):
    S.path(d_o(K(KRESA[:-1], s)), stroke='bg', sw=5, sop=.7)
    S.path(d_o(K(KRESA[:-1], s)), stroke='oth', sw=2.6, sop=.95)
S.path(d_o(K([(52, 303), (36, 297), (20, 289), (0, 287)], -1) + K([(20, 289), (36, 297), (52, 303)])), stroke='oth', sw=2.6, sop=.95)

# ================================================================ mięśnie lędźwiowo-udowe
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="460"><rect x="0" y="0" width="380" height="460" style="fill:%s"/></mask>' % (S.id('mk'), lin(S, 'mkg', 0, 336, 0, 376, [(0, 'bg', 1), (1, 'bg', 0)])))
MASKA = 'mask="%s"' % S.ref('mk')
S.g(MASKA)
PSM = [(30, 24), (33, 100), (38, 150), (47, 200), (62, 245), (80, 290), (98, 335), (106, 360)]
PSL = [(46, 24), (62, 90), (72, 147), (86, 199), (106, 245), (124, 290), (136, 330), (142, 360)]
for s in (-1, 1):
    g = Polygon(O(cr_pts(PSM, 8), s) + O(cr_pts(PSL, 8), s)[::-1]).buffer(0)
    nm = 'ps%d' % (s + 1)
    bryla(S, nm, gd(g, .2), baza='soft', ton='musc', t0=.3, t1=.72, glebia=9, kontur=0, rzut=(1.4, 2.2), blask=.4)
    S.wyt(nm)
    D = ''
    for k in (.14, .3, .46, .62, .78, .9):
        D += d_o(O([(a + (b - a) * k, y) for (a, y), (b, _) in zip(PSM, PSL)], s))
    S.path(D, stroke='art', sw=1, sop=.4, dash='30 5 16 7')
    S.eg()
    S.uz(nm, stroke='cc', sw=1.4, sop=.75)
S.eg()

# ================================================================ żyły, potem tętnice
def cien(S, pts, w, sw=3.4):
    """przerwa i cień pod naczyniem, które leży na wierzchu"""
    d = d_o(pts)
    S.path(d, stroke='cc', sw=w + 3, sop=.17, cap='butt', attrs='transform="translate(1.6 2.6)"')
    S.path(d, stroke='bg', sw=w + sw, cap='butt')


VCI = [(167, 40), (167, 120), (166.5, 176), (164, 206)]
ZBP = [(165, 196), (159, 220), (148, 246), (134, 276), (114, 318), (92, 380)]
ZBL = [(166, 204), (192, 224), (222, 246), (243, 272), (264, 316), (288, 380)]
ZWP = [(149, 246), (146, 270), (134, 296), (122, 318), (118, 334)]
ZWL = [(238, 266), (248, 286), (260, 306), (270, 326)]
AO = [(199, 40), (199, 120), (198, 180)]
BWS_P = [(197, 172), (180, 206), (156, 238)]                             # biodrowa wspólna prawa
BWS_L = [(199, 172), (216, 206), (246, 252)]
BZ_P = [(156, 238), (130, 270), (102, 318), (80, 380)]
BZ_L = [(246, 252), (264, 280), (286, 322), (304, 380)]
BW_P = [(156, 238), (154, 262), (145, 287), (132, 312), (124, 334), (127, 352)]
BW_L = [(246, 252), (246, 274), (254, 298), (264, 320), (269, 340), (264, 356)]
S.g(MASKA)
Uv = rysuj_rurki(S, [(VCI, 27, 23), (ZBP, 20, 10), (ZBL, 15, 11), (ZWP, 9, 5), (ZWL, 9, 5)], 'ven', obrys=1.6, swiatlo=None)
S.path(gd(Uv, .12), fill='bg', fop=.24)
S.path(d_o([(160, 42), (160, 120), (159, 190)]) + d_o([(152, 240), (132, 268), (111, 310)]) + d_o([(200, 226), (222, 241), (240, 262), (258, 300)]), stroke='bg', sw=3, sop=.35)
rysuj_rurki(S, [(BW_P, 9, 5), (BW_L, 9, 5), (AO, 23, 21), (BWS_P, 14.5, 13), (BWS_L, 14.5, 13), (BZ_P, 12, 10), (BZ_L, 12, 10)], 'art', obrys=1.7, swiatlo=.4)
S.eg()

# ================================================================ moczowody
MP = [(124, 56), (127, 84), (129, 120), (131, 168), (138, 214), (146, 250), (138, 280), (124, 312), (116, 334), (120, 352), (137, 371), (164, 386)]
ML = [(255, 50), (253, 84), (251, 120), (248, 168), (241, 214), (234, 238), (236, 264), (246, 294), (258, 318), (264, 336), (260, 353), (243, 371), (216, 386)]


def moczowod(S, pts, w=7.6):
    c = cr_pts(pts, 12)
    cien(S, c[::4], w)
    g = vtube(c, lambda s, u: w)[0].union(Point(c[-1]).buffer(w / 2))
    d = gd(g, .12)
    S.path(d, fill='bg', stroke='cc', sw=3, extra='paint-order:stroke')
    S.path(d, fill='yel', fop=.88)
    S.path(lam7(offset_poly(c, w * .18)), stroke='bg', sw=1.7, sop=.6)
    return c


def lam7(P_, tol=.15):
    return ring_d(list(LineString(P_).simplify(tol).coords), False)


cP, cL = moczowod(S, MP), moczowod(S, ML)


# ================================================================ naczynia leżące przed moczowodem
def para(S, pts, wa=3.2, wv=4.2, odst=5.2, strona=1):
    """tętnica i żyła biegnące razem, na wierzchu"""
    c = cr_pts(pts, 10)
    v = offset_poly(c, odst * strona)
    for q, w, k in ((v, wv, 'ven'), (c, wa, 'art')):
        cien(S, q[::5], w, 3.2)
    for q, w, k in ((v, wv, 'ven'), (c, wa, 'art')):
        rysuj_rurki(S, [(q[::5], w, w * .85)], k, obrys=1.3, swiatlo=.45)
    return c


GA_P = [(197, 56), (177, 92), (156, 130), (137, 164), (121, 200), (110, 240), (100, 290), (84, 380)]
GV_P = [(172, 88), (158, 112), (145, 136), (131, 163), (115.5, 199), (104.5, 240), (94.5, 290), (78, 380)]
GA_L = [(203, 56), (214, 92), (228, 130), (244, 164), (259, 200), (271, 240), (282, 290), (296, 380)]
GV_L = [(238, 40), (238, 90), (241, 130), (251, 163), (265, 199), (277, 240), (288, 290), (302, 380)]
S.g(MASKA)
for P_, w in ((GV_P, 4.2), (GV_L, 4.2), (GA_P, 3.2), (GA_L, 3.2)):
    cien(S, cr_pts(P_, 10)[::5], w, 3.2)
for P_, w, k in ((GV_P, 4.2, 'ven'), (GV_L, 4.2, 'ven'), (GA_P, 3.2, 'art'), (GA_L, 3.2, 'art')):
    U = rysuj_rurki(S, [(P_, w, w * .9)], k, obrys=1.3, swiatlo=.45)
    if k == 'ven':
        S.path(gd(U, .12), fill='bg', fop=.2)
S.path(d_z([(166, 90), (171, 82), (175, 88), (170, 95)]), fill='ven')
S.path(d_z([(166, 90), (171, 82), (175, 88), (170, 95)]), fill='bg', fop=.24)
S.eg()
# tętnica krezkowa dolna (kikut) i naczynia okrężnicze lewe
KD = [(204, 108), (211, 126), (216, 150), (219, 178), (221, 196)]
OK_ = [(213, 134), (232, 133), (254, 128), (280, 117), (306, 107), (330, 101)]
cien(S, KD, 5)
cien(S, OK_, 4)
cOZ = [(224, 42), (224, 84), (228, 112), (240, 124), (256, 121.5), (281, 110.5), (307, 100.5), (331, 94.5)]
cien(S, cOZ, 4)
U = rysuj_rurki(S, [(cOZ, 4.4, 3.6)], 'ven', obrys=1.3)
S.path(gd(U, .12), fill='bg', fop=.2)
rysuj_rurki(S, [(KD, 5.4, 3.6), (OK_, 4, 3)], 'art', obrys=1.4)
S.circle(204.5, 109, 2.9, fill='art')

# nerki (dolne połowy) i pęcherz
S.rect(0, DOL - 26, 380, 40, fill=lin(S, 'wd', 0, DOL, 0, DOL - 26, [(0, 'bg', 1), (1, 'bg', 0)]))
NE = [(-41, -60), (0, -66), (34, -58), (40, -30), (34, 2), (20, 30), (2, 40), (-16, 32), (-28, 12), (-30, -10), (-24, -30), (-32, -48)]
for s, x0, y0, nm in ((-1, 100, 78, 'nP'), (1, 281, 54, 'nL')):
    a = math.radians(9)
    P_ = [(x0 + s * (x * math.cos(a) + y * math.sin(a)), y0 - x * math.sin(a) + y * math.cos(a)) for x, y in NE]
    bryla(S, nm, zam(P_, .15), baza='soft', ton='musc', t0=.4, t1=.85, glebia=11, kontur=1.8, rzut=(1.6, 2.6))
PEC = [(148, 388), (152, 368), (168, 356), (190, 352), (212, 356), (228, 368), (232, 388), (224, 408), (208, 422), (190, 428), (172, 422), (156, 408)]
bryla(S, 'pe', zam(PEC, .15), baza='soft', ton='musc', t0=.22, t1=.62, glebia=11, kontur=1.9, rzut=(1.8, 2.8))
S.path(d_o([(162, 372), (176, 365), (192, 363)]) + d_o([(160, 384), (174, 377), (190, 375)]), stroke='art', sw=1, sop=.3)
for c in (cP, cL):
    q = [p for p in c if abs(p[0] - 190) < 40 and p[1] > 370]
    for o in (-3.8, 3.8):
        S.path(lam7(offset_poly(q, o)), stroke='cc', sw=1.3, sop=.75, dash='3 2.6', cap='butt')
# wygaszenia
S.rect(0, 0, 380, 72, fill=lin(S, 'wg', 0, 52, 0, 72, [(0, 'bg', 1), (1, 'bg', 0)]))
wyg(S, 'wl', 2, 0, 20, 0, 0, 150, 20, 300)
wyg(S, 'wp', 378, 0, 360, 0, 360, 150, 20, 300)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T07_moczowod_kadry.py'), encoding='utf-8').read())
if not BEZ:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T07_moczowod_napisy.py'), encoding='utf-8').read())
zapisz7(S)
