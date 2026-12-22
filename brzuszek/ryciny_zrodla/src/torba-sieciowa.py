import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T08_wspolne import *

H = 640
S = R8('torba-sieciowa', H, 'Torba sieciowa na przekroju poprzecznym górnej części brzucha: wejście od strony prawej przez otwór sieciowy, między żyłą wrotną a żyłą główną dolną')
OY = 12                                   # przesunięcie rysunku w dół
q = lambda L: [(x, y + OY) for x, y in L]
c1 = lambda x, y: (x, y + OY)
W_ = lambda L, n=8: Polygon(cr_pts(q(L), n, True)).buffer(0)


def elips(cx, cy, rx, ry, n=2.25, ile=120):
    P_ = []
    for i in range(ile):
        a = 2 * math.pi * i / ile
        c, s = math.cos(a), math.sin(a)
        x = cx + rx * abs(c) ** (2 / n) * (1 if c >= 0 else -1)
        y = cy + ry * abs(s) ** (2 / n) * (1 if s >= 0 else -1)
        if s > 0:                          # grzbiet: bruzda pośrodkowa
            y -= 5 * math.exp(-((x - cx) / 13) ** 2)
        P_.append((x, y))
    return Polygon(P_).buffer(0)


# ================================================================ kształty (przód u góry, strona prawa ciała po lewej)
ZEW = elips(190, 176 + OY, 172, 132)
MIE = ZEW.buffer(-5.5)
WEW = ZEW.buffer(-14)
WAT = W_([(42, 178), (44, 148), (55, 118), (76, 93), (104, 77), (136, 70), (164, 68), (185, 70), (201, 76), (212, 84), (215, 91), (207, 95.5), (193, 99), (176, 107), (156, 117), (136, 126), (122, 139), (116, 156), (115, 176), (110, 194), (97, 206),
          (80, 216), (62, 221), (50, 211), (44, 196)])
ZOL = W_([(207, 142), (209, 126), (220, 111), (240, 98), (264, 90), (288, 94), (305, 108), (311, 127), (306, 145), (291, 157), (266, 164), (240, 164), (219, 157)])
SLE = W_([(327, 148), (336, 152), (341, 168), (342, 188), (339, 208), (331, 226), (323, 233), (318, 226), (320, 212), (316, 202), (318, 192), (315, 182), (320, 166), (322, 154)])
TRZ = W_([(180, 205), (184, 195), (196, 189), (212, 187), (230, 188), (250, 193), (272, 199), (290, 203), (304, 204), (311, 207), (306, 213), (290, 217), (268, 216), (246, 212), (226, 208), (208, 207), (192, 210)])
GO = [(10, 208), (28, 230), (42, 242), (60, 243), (80, 235), (100, 228), (120, 221), (136, 212), (149, 204), (163, 201), (176, 201), (186, 192), (200, 186), (224, 185), (250, 190), (274, 197), (292, 200), (306, 199.5), (318, 197)]
DO = [(320, 210), (309, 214), (302, 221), (303, 233), (312, 245), (325, 250), (339, 240), (356, 220)]
TYL = Polygon(cr_pts(q(GO), 8) + cr_pts(q(DO), 8) + [(400, 400), (-20, 400)]).buffer(0)
WWD = P2.nieregularna(155, 163 + OY, 19.5, 17.5, 0, .03, 4, 3)                    # więzadło wątrobno-dwunastnicze
SMN = P2.pas(q([(168, 159), (186, 155), (210, 145)]), 9, 6)                        # sieć mniejsza -> żołądek
WZS = P2.pas(q([(304, 136), (312, 149), (317, 165), (319.5, 185)]), 9, 6)            # więzadło żołądkowo-śledzionowe
WSI = P2.pas(q([(182, 74), (184, 64), (186, 50)]), 3.4, 3.4).intersection(WEW)                       # więzadło sierpowate
OT = unary_union([ZOL, WAT, SLE, TYL, WWD, SMN, WZS, WSI]).buffer(3).buffer(-3).buffer(2.4)
JAMA = WEW.difference(OT)
TS_ = Polygon(q([(140, 181), (140, 215), (190, 215), (330, 215), (330, 186), (306, 120), (206, 130), (170, 160)])).difference(OT)
TS_ = next(g for g in (TS_.geoms if hasattr(TS_, 'geoms') else [TS_]) if g.contains(Point(*c1(250, 176))))

# ================================================================ ściana tułowia
d = gd(ZEW, .15)
S.path(d, fill='cc', fop=.1, attrs='transform="translate(2 3.4)"')
S.path(d, fill='bg')
S.path(d, fill='soft3', fop=.8)
S.path(gd(MIE, .15), fill='bg')
S.path(gd(MIE, .15), fill='soft', fop=.9)
S.ks('mm', gd(MIE, .15))
S.uz('mm', fill='musc', fop=.62)
S.wyt('mm')
D = ''
for w, a in ((2.4, '26 5 12 4'), (5, '14 4 22 6')):
    S.path(gd(MIE.buffer(-w).exterior, .2), stroke='bg', sw=1, sop=.5, dash=a)
S.eg()
S.uz('mm', stroke='cc', sw=1, sop=.55)
S.ks('we', gd(WEW, .15))
S.uz('we', fill='bg')
S.wyt('we')
S.uz('we', fill='teal', fop=.17)
# torba sieciowa
S.path(gd(TS_.buffer(1.2), .12), fill=S.lingrad('ts', 146, 0, 164, 0, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse'))
S.path(gd(TS_.buffer(1.2), .12), fill=S.lingrad('tt', 146, 0, 164, 0, [(0, 'hi', 0), (1, 'hi', .88)], 'userSpaceOnUse'))
S.eg()

# ================================================================ przestrzeń zaotrzewnowa, kręg, mięśnie grzbietu
TYLW = TYL.intersection(WEW)
S.ks('ty', gd(TYLW, .15))
S.uz('ty', fill='bg')
S.uz('ty', fill='soft3', fop=.62)
S.wyt('ty')
P2.tluszcz(S, TYLW.buffer(-2), 6.5, 'yel', .3, .7, seed=4)
S.eg()
S.uz('we', stroke='cc', sw=1, sop=.4)
S.wyt('mm')


def miesien(nm, g, k, sd):
    P2.bryla(S, nm, gd(g, .15), baza='soft', ton='musc', t0=.55, t1=.85, glebia=5, kontur=1.1, rzut=None, blask=.3, lekka=True)
    S.wyt(nm)
    R.kreski(S, g, k, 3.6, .8, 'bg', .5, .5, sd)
    S.eg()


GRZ = MIE.buffer(-1.5)
for z in (-1, 1):
    X = lambda L: [(190 + z * x, y) for x, y in L]
    miesien('eg%d' % (z + 1), W_(X([(7, 297), (8, 284), (20, 279), (38, 281), (60, 279), (84, 270), (96, 272), (88, 284), (66, 295), (36, 303), (14, 306)])).intersection(GRZ), 12 * z, 3 + z)
    miesien('ld%d' % (z + 1), W_(X([(27, 246), (36, 243), (43, 252), (42, 266), (33, 273), (25, 266)])), 70 * z, 5 + z)
    miesien('cl%d' % (z + 1), W_(X([(54, 262), (76, 262), (100, 254), (112, 256), (104, 266), (80, 274), (58, 274)])), -8 * z, 8 + z)
# kręg: łuk z wyrostkami, trzon
LUK = W_([(172, 262), (164, 268), (148, 270), (138, 274), (142, 281), (158, 281), (172, 282), (180, 287), (185, 294), (187, 304), (193, 304), (195, 294), (200, 287), (208, 282), (222, 281), (238, 281), (242, 274), (232, 270), (216, 268), (208, 262)])
TRZON = W_([(163, 250), (165, 241), (176, 237), (190, 236), (204, 237), (215, 241), (217, 250), (214, 261), (204, 267), (190, 265), (176, 267), (166, 261)])
KAN = P2.elipsa(190, 273.5 + OY, 11, 7.6)
for nm, g in (('lu', LUK), ('tz', TRZON)):
    bryla4(S, nm, gd(g.difference(KAN), .12), baza='bg', ton='bone', t0=.75, t1=1, glebia=6, kontur=1.4, rzut=(1, 1.6), n=4, cien=.2)
    P2.R.kropki(S, g.difference(KAN.buffer(2)).buffer(-3.2), 60 if nm == 'tz' else 50, .8, 'yel', .45, 7)
S.path(gd(KAN), fill='soft4', stroke='cc', sw=1.2)
S.path(gd(P2.elipsa(190, 273.5 + OY, 5.2, 4)), fill='hi', fop=.55, stroke='cc', sw=.8, sop=.6)


# nerki z miedniczką, nadnercze lewe
def nerka(nm, cx, cy, rot, z, gorna=False):
    """gorna – przekrój bliżej bieguna górnego (prawa nerka leży niżej): bez otwartej wnęki"""
    T = lambda g: affinity.translate(affinity.rotate(affinity.scale(g, z, 1, origin=(0, 0)), rot * z, origin=(0, 0)), cx, cy + OY)
    G_ = lambda L: T(Polygon(cr_pts(L, 8, True)).buffer(0))
    g = G_([(-15, -7), (-10, -17), (3, -20.5), (17, -15), (24, -2), (23, 10), (12, 18.5), (-3, 18.5), (-13, 11), (-16.5, 4), (-10, 0)]) if not gorna else G_([(-19, -4), (-12, -14), (2, -17), (15, -13), (21, -1), (17, 11), (4, 16), (-10, 13.5), (-18, 6)])
    bryla4(S, nm, gd(g, .12), baza='soft', ton='musc', t0=.5, t1=.9, glebia=8, kontur=0, rzut=(1.2, 2), n=5, zostaw=True)
    for a in ((-104, -58, -12, 34, 80) if not gorna else (-150, -84, -28, 40, 104)):
        r = math.radians(a)
        c, s = math.cos(r), math.sin(r)
        u_ = lambda x, y: (2 + x * c - y * s, x * s + y * c)
        if gorna:
            u_ = lambda x, y, c=c, s=s: (1 + (x * c - y * s) * (.98 + .1 * c), -.4 + (x * s + y * c) * (.72 + .08 * s))
        S.path(gd(G_([u_(5, 0), u_(10, -4.6), u_(14.5, -4.2), u_(15.6, 0), u_(14.5, 4.2), u_(10, 4.6)]), .1), fill='art', fop=.42)
    S.eg()
    w = G_([(-14, -3.4), (-6, -7), (4, -8), (9, -2), (8, 5), (1, 8.4), (-7, 6), (-14.6, 2.6)]).intersection(g)
    if not gorna:
        S.path(gd(w, .12), fill='bg')
        S.path(gd(w, .12), fill='soft3', stroke='cc', sw=.9, sop=.55)
    if not gorna:
        S.path(gd(G_([(-13, -1.6), (-5, -3), (3, -3.6), (4, 2), (-3, 3), (-13, 1)]).intersection(g), .1), fill='yel', fop=.5, stroke='cc', sw=.7, sop=.6)
    S.uz(nm, stroke='cc', sw=1.6)
    return g


NP = nerka('np', 97, 249, 38, -1, True)
NL = nerka('nl', 281, 247, -26 + 52, 1)
NAD = W_([(240, 226), (249, 224), (257, 228), (261, 236), (259, 241), (254, 236), (248, 234), (244, 240), (240, 244), (237, 240), (238, 232)])
bryla4(S, 'nd', gd(NAD, .1), baza='soft3', ton='yel', t0=.35, t1=.7, glebia=4, kontur=1.2, rzut=(.8, 1.4), n=4)
# trzustka
K.gruczol(S, 'tr', TRZ, seed=6, k=.7, kontur=1.6, r=(7, 11), platy=(17, 27), co=1.3, rzut=False)
S.eg()


# ================================================================ więzadła (tkanka między blaszkami) i narządy
for g in (WWD, SMN, WZS, WSI):
    e = gd(g.buffer(1.4), .12)
    S.path(e, fill='bg')
    S.path(e, fill='soft3', fop=.95)
P2.tluszcz(S, WWD.buffer(-.5), 3.4, 'yel', .45, .7, seed=2)


def miazsz(nm, g, baza, ton, t0, t1, gl, n, sd):
    bryla4(S, nm, gd(g, .15), baza=baza, ton=ton, t0=t0, t1=t1, glebia=gl, kontur=1.8, rzut=None, n=n, blask=.3, cien=.28)
    P2.R.kropki(S, g.buffer(-5), int(g.area / 110), .7, 'cc', .16, sd)


miazsz('wa', WAT, 'soft', 'musc', .55, .9, 20, 8, 3)
for x, y, r, k in ((84, 118, 5, 'ven'), (150, 92, 3.6, 'ven'), (70, 164, 3.4, 'mix'), (98, 172, 4, 'mix'), (116, 106, 2.8, 'mix'), (186, 88, 2.4, 'mix'), (66, 196, 2.4, 'ven')):
    R.przekroj_naczynia(S, *c1(x, y), r, k)
miazsz('sl', SLE, 'soft4', 'mix', .35, .75, 9, 6, 4)
# żołądek: ściana, fałdy, światło
bryla4(S, 'zo', gd(ZOL, .12), baza='soft', ton='musc', t0=.4, t1=.8, glebia=9, kontur=1.8, rzut=None, n=5)
wn = ZOL.buffer(-7)
Lw = wn.exterior.length
FA = [(.03, 9, 7), (.105, 6, 5), (.17, 11, 7), (.262, 8, 6), (.335, 12, 8), (.43, 7, 6), (.5, 10, 6), (.575, 12, 8), (.665, 7, 5), (.735, 11, 7), (.83, 8, 6), (.915, 11, 7)]
fal, rg = [], list(wn.exterior.coords)
sg = 1 if wn.exterior.is_ccw else -1
for i in range(120):
    t_ = i / 120
    a, b = point_at(rg, max(1e-6, Lw * t_)), point_at(rg, Lw * min(1, t_ + .004))
    l_ = math.dist(a, b) or 1
    h_ = sum(dl * math.exp(-((((t_ - tt + .5) % 1) - .5) * Lw / sz * 1.9) ** 2) for tt, dl, sz in FA) * .85
    fal.append((a[0] - (b[1] - a[1]) / l_ * h_ * sg, a[1] + (b[0] - a[0]) / l_ * h_ * sg))
P2.wkleslosc(S, 'zs', smooth(fal, True), dno='musc', op=.12, glebia=6, ciemny=.07, kontur=1.1)
# naczynia: w więzadle, za otrzewną, w więzadłach śledziony
S.g('')
R.przekroj_naczynia(S, *c1(156, 169.5), 7.6, 'mix')
R.przekroj_naczynia(S, *c1(145, 157), 4.4, 'grn')
R.przekroj_naczynia(S, *c1(164.5, 156), 4.2, 'art')
S.eg()


def zyla(x, y, rx, ry, k, rot=0, sc=.7):
    S.ellipse(x, y, rx, ry, fill=k, stroke='cc', sw=1.5, rot=rot)
    S.ellipse(x, y, rx * sc, ry * sc, fill='bg', fop=.55, rot=rot)
    S.ellipse(x - rx * .3, y - ry * .35, rx * .2, ry * .14, fill='bg', fop=.9, rot=rot)


zyla(161, 216 + OY, 12.4, 9.6, 'ven', -8, .74)
zyla(203, 223 + OY, 10.4, 10.2, 'art', 0, .62)
R.przekroj_naczynia(S, *c1(313.5, 203), 2.4, 'art')
R.przekroj_naczynia(S, *c1(309, 151), 1.9, 'art')
R.przekroj_naczynia(S, *c1(312.6, 158), 2.3, 'ven')

# ================================================================ otrzewna: jedna turkusowa linia
LIN = []
for g in (OT.geoms if hasattr(OT, 'geoms') else [OT]):
    LIN += [g.exterior] + [r for r in g.interiors if Polygon(r).area > 40]
LIN = unary_union([LineString(r.coords) for r in LIN]).intersection(WEW.buffer(-.5))
SC = WEW.exterior.difference(TYL.buffer(1)).difference(WSI.buffer(1.6))
for g in (LIN, SC):
    d = gd(g, .1)
    S.path(d, stroke='bg', sw=4.4, sop=.55)
for g in (LIN, SC):
    S.path(gd(g, .1), stroke='teal', sw=2.4)
S.path(gd(ZEW, .15), stroke='cc', sw=2)
if not BEZ:
    exec(open(os.path.join(TU, '_T08_torba_napisy.py'), encoding='utf-8').read())
S.zap()
