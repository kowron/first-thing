import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T07_wspolne import *

H = 670
S = Rys('nerka-tetnice', H, 'Tętnice nerki: od tętnicy nerkowej przez międzypłatowe, łukowate i międzyzrazikowe do kłębka, sieci włosowatej kory i tętniczek prostych rdzenia')
OY = 0
AX = 246                                                    # oś piramidy
rn = random.Random(7)
OX = 4                                                      # cały wycinek przesunięty o 4 w lewo
S.g('transform="translate(-%d 0)"' % OX)


def lam(P_, tol=.15):
    return ring_d(list(LineString(P_).simplify(tol).coords), False)


# ---------------------------------------------------------------- wycinek: torebka, kora ze słupami, piramida
def lus(pts):
    """uzupełnia lewą połowę obrysu odbiciem względem osi piramidy"""
    return pts + [(2 * AX - x, y) for x, y in pts[::-1]]


GORA = [(114, 80), (156, 70.5), (202, 65.5), (246, 64), (290, 65.5), (336, 70.5), (378, 80)]
BLOK_L = [(114, 80), (113.5, 180), (113.5, 300), (114, 392), (119, 424), (136, 446), (164, 456), (194, 454), (212, 448)]
g_blok = Polygon(cr_pts(GORA, 8) + cr_pts([(2 * AX - x, y) for x, y in BLOK_L], 8) + cr_pts(BLOK_L, 8)[::-1]).buffer(0)
WL = [(147, 327), (148, 311), (163, 297), (190, 283), (218, 275)]
BOK = [(149, 336), (162, 366), (186, 412), (207, 446), (217, 464), (229, 482), (246, 488)]
PIRP = cr_pts([(147, 327), (149, 311), (164, 297), (190, 283), (218, 275), (246, 272.5), (274, 275), (302, 283), (328, 297), (343, 311), (345, 327)], 8) + cr_pts([(2 * AX - x, y) for x, y in [(147, 327)] + BOK[1:]], 8)[1:] + cr_pts([(147, 327)] + BOK[1:], 8)[::-1][1:]
g_pir = Polygon(PIRP).buffer(0)


def M(u, t, y0=290, y1=486):
    """układ piramidy: u −1…1 w poprzek, t 0…1 od podstawy ku brodawce"""
    y = y0 + (y1 - y0) * t
    xs = LineString([(0, y), (400, y)]).intersection(g_pir)
    hw = xs.length / 2 if not xs.is_empty else 2
    return (AX + u * hw, y)


# kora
d_bl = gd(g_blok)
S.path(d_bl, fill='cc', fop=.09, attrs='transform="translate(2.4 3.4)"')
S.ks('bl', d_bl)
S.uz('bl', fill='bg')
S.uz('bl', fill=lin(S, 'ko', 110, 60, 380, 460, [(0, 'soft', .75), (1, 'soft', 1)]))
S.uz('bl', fill=lin(S, 'kq', 110, 60, 380, 460, [(0, 'musc', .16), (.6, 'musc', .27), (1, 'musc', .4)]))
kropki(S, g_blok.difference(g_pir.buffer(4)).buffer(-8), 170, .9, 'art', .32, 3)
S.wyt('bl')
S.uz('bl', stroke='cc', sw=16, sop=.05, tr=(-3, -4))
S.uz('bl', stroke='cc', sw=8, sop=.06, tr=(-2, -2.6))
S.uz('bl', stroke='bg', sw=5, sop=.4, tr=(2.4, 2))
S.eg()
S.uz('bl', stroke='cc', sw=1.8)
# piramida
S.ks('pi', gd(g_pir))
S.uz('pi', fill='cc', tr=(1.6, 2.4), fop=.1)
S.uz('pi', fill='bg')
S.uz('pi', fill=lin(S, 'pg', 0, 272, 0, 488, [(0, 'mix', .5), (.35, 'mix', .3), (1, 'mix', .14)]))
D = ''
for k in range(-11, 12):
    u = k / 12 + .02
    a, b = M(u, .0 + .02 * (k % 2) + max(0, abs(u) - .7) * .4), M(u, .9)
    D += lam([a, M(u, .3), M(u, .6), b], .3)
S.path(D, stroke='mix', sw=.8, sop=.3)
# promienie rdzeniowe
RAY = {'r1': (163, 15, 104), 'r2': (253, 28, 86)}


def promien(xc, w, top):
    g = Polygon(cr_pts([(xc - w / 2, 292), (xc - w / 2, 240), (xc - w * .47, 170), (xc - w * .34, top + 16), (xc, top), (xc + w * .34, top + 16), (xc + w * .47, 170), (xc + w / 2, 240), (xc + w / 2, 292)], 8)).buffer(0)
    return g.difference(g_pir.buffer(-1))


for k, (xc, w, top) in RAY.items():
    g = promien(xc, w, top)
    S.path(gd(g), fill='bg', fop=.8)
    S.path(gd(g), fill='mix', fop=.24)
    D = ''
    n = int(w / 3.2)
    for i in range(n):
        q = (i + .5) / n - .5
        D += 'M%s %sL%s %s' % (f(xc + q * w * .86), f(top + 18 + abs(q) * 40), f(xc + q * w * .86), 284 - round(6 * (1 - abs(xc + q * w - AX) / 100)))
    S.path(D, stroke='mix', sw=.8, sop=.35)
S.uz('pi', stroke='cc', sw=1.3, sop=.7)
# torebka włóknista: gruby pas, żeby zmieściła się w nim sieć torebkowa
g_tor = vtube(offset_poly(cr_pts(GORA, 10), 0), lambda s, u: 11)[0]
S.path(gd(g_tor), fill='bg', stroke='cc', sw=3.2)
S.path(gd(g_tor), fill='bg')
S.path(gd(g_tor), fill='oth', fop=.42)

# ---------------------------------------------------------------- żyły (blado): arkada przez całą podstawę
VEN_L = [(196, 446), (175, 410), (154, 366), (145.5, 334), (147, 312), (163, 297), (190, 284), (218, 276), (246, 273.5)]
VEN = VEN_L + [(2 * AX - x, y) for x, y in VEN_L[:-1][::-1]]
cv = cr_pts(VEN, 12)


def zyla(S, c, w, op=.62):
    d = lam(c)
    S.path(d, stroke='cc', sw=w + 2.4, sop=.8, cap='butt')
    S.path(d, stroke='bg', sw=w, cap='butt')
    S.path(d, stroke='ven', sw=w, sop=op, cap='butt')
    S.path(lam(offset_poly(c, w * .2)), stroke='bg', sw=w * .18, sop=.6, cap='butt')


def przeciety(S, c, w, kol, op=1):
    (x, y), (x1, y1) = c[0], c[3]
    k = math.degrees(math.atan2(y1 - y, x1 - x))
    S.ellipse(x, y, w * .28, w / 2 + 1, fill='bg', stroke='cc', sw=1.1, rot=k)
    S.ellipse(x, y, w * .28, w / 2 + 1, fill=kol, fop=op, rot=k)
    S.ellipse(x, y, w * .12, w * .24, fill='cc', fop=.55, rot=k)


# sieć włosowata rdzenia
def siec(uv, nu, nv, seed, dmin=.62):
    """sieć włosowata: krawędzie komórek Woronoja w układzie (u −1…1, t 0…1), wydłużone przez odwzorowanie uv()"""
    r = random.Random(seed)
    P_ = []
    for _ in range(6000):
        a, b = r.uniform(-.3, nu + .3), r.uniform(-.3, nv + .3)
        if all((a - x) ** 2 + (b - y) ** 2 > dmin * dmin for x, y in P_):
            P_.append((a, b))
    E = voronoi_diagram(MultiPoint(P_), edges=True)
    E = E.intersection(box(0, 0, nu, nv))
    D = ''
    for g in (E.geoms if hasattr(E, 'geoms') else [E]):
        for q in (g.geoms if hasattr(g, 'geoms') else [g]):
            if q.geom_type != 'LineString' or q.length < .04:
                continue
            c = list(q.coords)
            for a, b in zip(c, c[1:]):
                a2, b2 = uv(2 * a[0] / nu - 1, a[1] / nv), uv(2 * b[0] / nu - 1, b[1] / nv)
                l = math.dist(a2, b2)
                k = r.uniform(-.12, .12)
                m = ((a2[0] + b2[0]) / 2 - (b2[1] - a2[1]) * k, (a2[1] + b2[1]) / 2 + (b2[0] - a2[0]) * k)
                D += 'M%s %s' % (f(a2[0]), f(a2[1])) + ('Q%s %s %s %s' % (f(m[0]), f(m[1]), f(b2[0]), f(b2[1])) if l > 5 else 'L%s %s' % (f(b2[0]), f(b2[1])))
    return D


D = siec(lambda u, t: M(u * .88, .36 + .1 * abs(u) + (.61 - .1 * abs(u)) * t), 9, 5.4, 3)
S.path(D, stroke='bg', sw=2.6, sop=.5)
S.path(D, stroke='mix', sw=1.35, sop=.9)

zyla(S, cv, 9.5)
przeciety(S, cv, 9.5, 'ven', .62)
przeciety(S, cv[::-1], 9.5, 'ven', .62)

# żyłki proste
def cienkie(S, L, kol, w, halo=None, hop=.95, w1=None):
    """cienkie naczynka (zwężają się ku końcowi), opcjonalnie z barwną obwódką; jedna bryła bez szwów w rozwidleniach"""
    if halo:
        d = ''.join(lam(cr_pts(p, 8)) for p in L)
        S.path(d, stroke='bg', sw=w + 6.8)
        S.path(d, stroke=halo, sw=w + 6.4, sop=hop)
    U = unary_union([pas(p, w, w1 or w * .62, 10) for p in L])
    if not halo:
        S.path(gd(U, .12), stroke='bg', sw=4, sop=.5)
    S.path(gd(U, .12), fill=kol, stroke='cc', sw=1.7, extra='paint-order:stroke')


yv = lambda x: min(cv[60:-60], key=lambda p: abs(p[0] - x))[1]
ZP = []
for u, x in ((-.52, 200), (.2, 262), (.66, 314)):
    ZP.append([M(u * .9, .42), M(u * .97, .26), (M(u, .12)[0] * .5 + x * .5, M(u, .12)[1]), (x, yv(x) + 4)])
cienkie(S, [p[::-1] for p in ZP], 'ven', 2.8)

# ---------------------------------------------------------------- tętnice
X1, X2, X3 = 143, 181, 276
MP = [(180, 454), (158, 414), (138, 370), (128.5, 334), (131, 306), (148, 288), (172, 276.5), (200, 268), (228, 263.5), (252, 262), (266, 259), (273.5, 250), (X3, 236)]
cm = cr_pts(MP, 12)
sm = arclen(resample(cm, 1.0))
wm = lambda s, u: 12.5 - 2.5 * min(1, u / .42) if u < .42 else 10 - 5.4 * (u - .42) / .58


def tetnica(S, c, wf, przec=False):
    g, l, r, p, s = vtube(c, wf)
    g = gladz(g.buffer(.01), .3)
    return g, p


def art_drzewo(S, G, obrys=1.25):
    U = unary_union(G)
    S.path(gd(U, .12), fill='art', stroke='cc', sw=obrys * 2, extra='paint-order:stroke')
    return U


# C: tętniczki proste rzekome (biegną za tętnicą łukowatą)
J1, J2 = (207, 236), (304, 234)
RZ = [[(J1[0] + 6, J1[1] - 7), (J1[0] + 15, J1[1] - 7), (J1[0] + 18, J1[1] + 8), (227, 264), (224, 286), M(-.24, .14), M(-.3, .3), M(-.28, .46)],
      [(227, 264), (229, 288), M(-.1, .16), M(-.07, .3), M(-.1, .44)],
      [(J2[0] + 6, J2[1] - 7), (J2[0] + 14, J2[1] - 6), (J2[0] + 16, J2[1] + 8), (320, 262), (318, 280), M(.52, .12), M(.45, .28), M(.42, .44)],
      [(320, 262), (323, 284), M(.76, .13), M(.76, .28), M(.7, .44)],
      [(319.6, 254), (312, 272), M(.37, .1), M(.28, .26), M(.25, .42)]]
cienkie(S, RZ, 'art', 2.6)
# B: tętniczki proste właściwe – od tętnicy łukowatej
WL_ = [[(171, 277), (173, 292), M(-.72, .12), M(-.72, .26), M(-.66, .42)], [(243, 262), (243, 280), M(.03, .1), M(.05, .26), M(.04, .42)]]
cienkie(S, WL_, 'art', 3, 'grn', .5)

# A: tętniczki Ludwiga i naczynie odprowadzające (pod pniami, żeby odejścia były czyste)
LU = [[(193, 174), (190, 156), (193, 134), (205, 121), (222, 119), (240, 116)], [(X2 + 1, 104), (190, 95), (205, 89), (222, 89), (242, 98)]]
cienkie(S, LU, 'art', 3, halo='hi')
ODP = [[(217, 166), (222, 158), (227, 152), (234, 149), (242, 151)]]
cienkie(S, ODP, 'art', 2.8, w1=2)
G = [tetnica(S, cm, wm)[0]]
# międzyzrazikowe
MZ = [([(X1 + 2, 292), (X1, 276), (X1 - 1, 200), (X1, 130), (X1 + 1, 82), (X1 + 1, 71)], 5, 2), ([(X2 + 2, 275), (X2, 258), (X2 - .5, 190), (X2, 120), (X2 + 1, 80), (X2 + 1, 67)], 7, 2.6),
      ([(X3, 238), (X3 + .5, 200), (X3, 130), (X3 - 1, 82), (X3 - 1, 66)], 5, 2)]
for p, a, b in MZ:
    G.append(pas(p, a, b, 12))
# naczynie doprowadzające do opisywanego kłębka
KL, RK = (217, 177), 16
DOP = [(X2, 196), (188, 186), (195, 171), (203, 163), (209, 163.5), (214, 169)]
G.append(pas(DOP, 5.2, 4.2, 12))
# drobne kłębki: (środek, r, początek na tętnicy)
MK = [((127, 112), 6, (X1, 124)), ((127, 162), 6, (X1, 176)), ((126, 216), 6, (X1, 230)), ((291, 108), 6, (X3, 120)), ((291, 158), 6, (X3, 172)),
      (J1, 9.5, (X2, 246)), (J2, 9.5, (X3, 243))]
for (x, y), r, (xa, ya) in MK:
    z = 1 if x > xa else -1
    G.append(pas([(xa, ya), (xa + z * 4, ya - 6), (x - z * r * .75, y - r * 1.0), (x - z * r * .1, y - r * .8)], 2.6 if r < 8 else 3.6, 2 if r < 8 else 3, 8))
# gałęzie torebkowe
TK = [([(X1 + 1, 74), (X1 - 6, 71), (X1 - 18, 74.5)], 1.7, .9), ([(X1 + 1, 74), (X1 + 9, 68.5), (X1 + 20, 68)], 1.7, .9), ([(X2 + 1, 70), (X2 + 10, 65), (X2 + 26, 64), (X2 + 40, 62.5)], 2.1, 1), ([(X2 + 1, 70), (X2 - 4, 66.5), (X2 - 13, 67)], 1.8, 1),
      ([(X2 + 22, 64), (X2 + 30, 67.5), (X2 + 40, 67.5)], 1.2, .8), ([(X3 - 1, 69), (X3 - 10, 65), (X3 - 24, 66), (X3 - 34, 63)], 1.9, .9), ([(X3 - 1, 69), (X3 + 10, 66), (X3 + 26, 69.5), (X3 + 40, 69)], 1.9, .9), ([(X3 + 22, 69), (X3 + 30, 66), (X3 + 38, 66)], 1.2, .8)]
for p, a, b in TK:
    G.append(pas(p, a, b, 8))
# naczynia odprowadzające drobnych kłębków kory
OD = []
for (x, y), r, (xa, ya) in MK[:5]:
    z = 1 if x > xa else -1
    OD.append([(x + z * 1, y - r * .8), (x + z * 6, y - r * 1.5), (x + z * 10, y - r * .6)])
cienkie(S, OD, 'art', 1.3)
U = art_drzewo(S, G)
S.path(gd(unary_union([LineString(cr_pts(p, 10)[:12]).buffer(1.4, cap_style=2) for p in LU]), .1), fill='art')
S.path(lam(offset_poly(cm, -2.4)[6:-12]), stroke='bg', sw=1.8, sop=.45)
for p, a, b in MZ:
    S.path(lam(offset_poly(cr_pts(p, 12), .22 * a)[14:-14]), stroke='bg', sw=round(a * .2, 1), sop=.5)
przeciety(S, cm, 12.5, 'art')


# ---------------------------------------------------------------- sieć włosowata kory wokół promienia rdzeniowego
def R2(u, t):
    xc, w, top = RAY['r2']
    y = 92 + (258 - 92) * t
    hw = (w / 2 + 3.5) * (.72 + .28 * min(1, t * 5)) * (1 if t < .9 else 1 - (t - .9) * 3)
    return (xc + u * hw, y)


D = siec(R2, 3.2, 8, 5)
S.path(D, stroke='bg', sw=2.8, sop=.55)
S.path(D, stroke='mix', sw=1.5)


def klebek(S, x, y, r, pole=-95, seed=3):
    """kłębek: splot pętelek"""
    S.circle(x + 1.2, y + 2, r, fill='cc', fop=.16)
    S.circle(x, y, r, fill='bg', stroke='cc', sw=1.3 if r > 8 else 1)
    a0 = math.radians(pole)
    px, py = x + r * .8 * math.cos(a0), y + r * .8 * math.sin(a0)
    S.circle(x, y, r * .86, fill='art', fop=.25)
    if r > 12:
        L_, w = [(-72, .74), (66, .72), (-34, .8), (36, .8), (2, .6)], r * .19
    elif r > 8:
        L_, w = [(-58, .72), (58, .72), (0, .74)], r * .24
    else:
        L_, w = [(-40, .66), (40, .66)], r * .3
    for k, (da, rr) in enumerate(L_):
        a = a0 + math.pi + math.radians(da)
        ex, ey = x + r * rr * math.cos(a), y + r * rr * math.sin(a)
        dx, dy = ex - px, ey - py
        L = math.hypot(dx, dy) or 1
        nx, ny = -dy / L, dx / L
        h, z = r * .2, 1 if k % 2 == 0 else -1
        q = lambda t, o: (px + dx * t + nx * h * o, py + dy * t + ny * h * o)
        if r > 8:
            pts = [(px, py), q(.24, .3 + .5 * z), q(.42, 1.1), q(.6, .4 + .25 * z), q(.8, 1.0), q(1, .4), q(1, -.4), q(.8, -1.0), q(.62, -.4 - .3 * z), q(.44, -1.1), q(.24, -.4 + .25 * z), (px, py)]
        else:
            pts = [(px, py), q(.5, 1), q(1, 0), q(.5, -1), (px, py)]
        d = smooth(pts)
        S.path(d, stroke='cc', sw=w)
        S.path(d, stroke='art', sw=w - (1.1 if r > 8 else .8))
        if r > 12:
            S.path(d, stroke='bg', sw=.5, sop=.5, attrs='transform="translate(-.4 -.5)"')


for (x, y), r, _q in MK:
    klebek(S, x, y, r)
klebek(S, KL[0], KL[1], RK)

S.eg()
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T07_tetnice_nerka.py'), encoding='utf-8').read())
if not BEZ:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T07_tetnice_napisy.py'), encoding='utf-8').read())
zapisz7(S)
