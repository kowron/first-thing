"""gardlo-od-tylu: gardło otwarte od tyłu – ściana tylna rozcięta pośrodkowo i odłożona; trzy otwory ściany przedniej, wejście do krtani, zachyłki gruszkowate."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T09_wspolne import *

H = 640
S = Svg('gardlo-od-tylu', H, 'Gardło otwarte od tyłu: nozdrza tylne, cieśń gardła i wejście do krtani w ścianie przedniej, po bokach zachyłki gruszkowate')
X0 = 190
STR = (-1, 1)
_miekki0 = miekki


def miekki(S_, g, kol, op, r_, n=None):
    _miekki0(S_, g, kol, op, r_, min(n or 5, 5), .6)


_ml0 = miekka_linia


def miekka_linia(S_, d, kol, w, r_, op, tr='', n=None):
    _ml0(S_, d, kol, w, r_, op, tr, max(3, (n or 5) - 1))



def M(pts, s=1):
    return [(X0 + s * x, y) for x, y in pts]


def SYM(pol):
    """połowa od osi do osi (z góry na dół) -> cały obwód"""
    return M(pol) + M([q for q in pol[::-1] if abs(q[0]) > .05], -1)


def dz(p):
    return smooth(p, True)


def PG(p, n=8):
    return Polygon(cr_pts(p, n, True)).buffer(0)


def smuga(pts, w, kolor, op, r):
    """miękka smuga (bruzda, grzbiet) zwężona na końcach"""
    pasmo(S, pts, w, kolor, op, r)


# =============================================================== geometria (połowa: odległość od osi, y)
ZEW = [(88, 88), (95, 104), (99, 130), (100.4, 160), (102, 196), (102.6, 232), (100, 268), (95, 302), (88.6, 334), (80, 366), (69, 396), (56, 424), (43, 449), (32, 469), (23, 484), (12, 493), (0, 496)]
ZEW = [(x * .95, y) for x, y in ZEW]
GORA_P = [(0, 68), (20, 67), (44, 69), (64, 74), (76, 79), (83.6, 88)]
BRUZDA = [(63, 78), (67, 110), (70, 150), (73, 190), (74.6, 232), (72, 272), (66.4, 310), (62, 340), (55, 372), (46, 404), (37, 434), (27, 460), (18, 482)]
NOZ = [(3.6, 88), (6, 80.6), (17, 78), (29, 79), (35, 84), (36.8, 100), (36.8, 126), (35, 144), (29, 150.4), (16, 152), (6, 151), (3.6, 145), (2.8, 116)]
WAL = [(39, 104), (43, 98), (49.6, 96), (55.6, 100), (58.4, 109), (58, 121), (55.4, 134), (52.6, 148), (50.6, 164), (50, 182), (48, 182), (47, 164), (46.4, 148), (45.4, 136), (43.6, 126), (41.6, 117)]
PODN_BRZEG = [(0, 254), (3.4, 252), (5.8, 246), (7.4, 237), (10.4, 228), (17, 221.4), (26, 220.6), (35, 225.4), (42, 235), (46.4, 248), (49, 264), (51.6, 282), (54, 299), (56.4, 313)]
JEZYK = [(0, 246), (12, 245), (26, 247), (38, 252), (48, 262), (54, 278), (56, 296), (54, 314), (44, 326), (20, 332), (0, 334)]
NAG = [(0, 290.6), (8, 289.4), (17, 291), (24, 296), (28, 304), (28.4, 314), (25.6, 326), (21, 340), (16.6, 354), (13.4, 366)]
WEJ = [(0, 293.4), (8, 292.4), (16, 294), (22, 299), (25, 307), (25, 316), (22, 329), (17.6, 343), (13.8, 356), (11, 368), (8.8, 377), (5.6, 380.4), (2, 383.6), (0, 386)]

prawa_strona = None
# =============================================================== podstawa czaszki
dolP = [(0, 68), (20, 67), (44, 69), (64, 74), (84, 82), (104, 87), (140, 88)]
gorP = [(140, 54), (96, 53), (64, 50), (30, 47), (0, 46)]


def czaszka():
    mg = S.lingrad('czg', X0 - 126, 0, X0 + 126, 0, [(0, 'cc', 0), (.2, 'cc', 1), (.8, 'cc', 1), (1, 'cc', 0)], 'userSpaceOnUse')
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="60" y="30" width="270" height="70" style="mask-type:alpha"><rect x="60" y="30" width="270" height="70" style="fill:%s"/></mask>' % (S.id('czm'), mg))
    S.g('mask="%s"' % S.ref('czm'))
    dl = M(dolP[::-1], -1) + M(dolP)[1:]
    gr = M(gorP) + M(gorP[::-1], -1)[1:]
    d, P0 = dseg(dl, gr), pg(dl, gr)
    u = uzyj(S, 'cz', d)
    cien_rzucony(S, u, 1, 3, 2.6, .24)
    u(fill='bg')
    u(fill='bone')
    S.add('<g %s>' % u.clip)
    gabka_l(S, P0, 6.4, 1.7, 8, .3, 3.6)
    miekka_linia(S, u.h, 'yel', 7, 3, .28, '-1 -2.4', 4)
    u(stroke='bg', sw=4, sop=.7)
    S.eg()
    u(stroke='cc', sw=1.8)
    S.eg()


# =============================================================== ściana tylna odłożona na boki: pas przekroju i powierzchnia błony śluzowej
sr = M(GORA_P[::-1], -1) + M(GORA_P)[1:]
bokP, bokL = M(ZEW), M(ZEW[::-1], -1)
WNE = dseg(sr, bokP, bokL)
PW = pg(sr, bokP, bokL)

# przełyk (zewnętrzna powierzchnia nierozciętej części)
zg = zanik(S, 'pz', 470, 471, 500, 526)
S.g(zg)
PRZ = [M([(28, 462), (25.6, 490), (25, 545)], -1), M([(9, 480), (8, 500), (8, 545)], -1), M([(9, 480), (8, 500), (8, 545)]), M([(28, 462), (25.6, 490), (25, 545)])]
miesien(S, 'przelyk', PRZ, ton=.62, n=34, seed=3, rzut=None)
S.eg()

# pas mięśniowy przekroju ściany
rnd = random.Random(4)
for s in STR:
    zew = M(ZEW[:-1], s)
    c = resample(cr_pts(zew, 8), 2)
    sg = 1 if s > 0 else 1
    N = normals(c)
    n = len(c)
    out = []
    for i, (p, q) in enumerate(zip(c, N)):
        w = 7.4 * min(1, (i / n) * 9 + .35) * min(1, (n - i) / n * 6 + .2) + .35 * math.sin(i * .21) + .3 * math.sin(i * .083)
        k = -1 if s > 0 else 1
        out.append((p[0] + q[0] * w * k, p[1] + q[1] * w * k))
    dd = smooth(c[::6] + [c[-1]] + out[::-1][::6] + [out[0]], True)
    u = uzyj(S, 'pas%d' % (s + 1), dd)
    cien_rzucony(S, u, 1.6, 2.4, 2, .2)
    u(fill='bg')
    u(fill='musc', fop=.95)
    u(fill='art', fop=.25)
    S.add('<g %s>' % u.clip)
    D = ['', '']
    for i in range(4, n - 4, 3):
        p, q = c[i], out[i]
        a, b = rnd.uniform(.1, .4), rnd.uniform(.6, .95)
        D[i // 2 % 2] += 'M%s %sL%s %s' % (f(p[0] + (q[0] - p[0]) * a), f(p[1] + (q[1] - p[1]) * a), f(p[0] + (q[0] - p[0]) * b), f(p[1] + (q[1] - p[1]) * b + 1.4))
    S.path(D[0], stroke='bg', sw=.9, sop=.35)
    S.path(D[1], stroke='cc', sw=.8, sop=.3)
    S.eg()
    u(stroke='cc', sw=1.6)

wn = uzyj(S, 'wne', WNE)
wn(fill='bg')
wn(fill='soft')
wn(fill='musc', fop=.26)
S.add('<g %s>' % wn.clip)
# skrzydła ściany: miękkie fałdowanie, światło
for s in STR:
    b = M(BRUZDA, s)
    # dno (przestrzeń gardła) ciemniejsze niż odłożone płaty
    miekki(S, Polygon(M([(0, 70)] + BRUZDA + [(0, 486)], s)), 'art', .16, 6, 5)
    miekka_linia(S, smooth(b), 'art', 15, 5, .42, '%s 0' % f(-s * 3), 5)
    miekka_linia(S, smooth(b), 'cc', 7, 2.6, .2, '%s 0' % f(-s * 2), 4)
    miekka_linia(S, smooth(M([(x + 13 - (y > 380) * (y - 380) * .09, y) for x, y in BRUZDA], s)), 'bg', 9, 4, .62 if s < 0 else .45, '', 5)
    for x, y0, y1, o in ((86, 120, 210, .16), (90, 230, 318, .14), (78, 300, 372, .12)):
        smuga(M([(x, y0), (x + 3, (y0 + y1) / 2), (x - 2, y1)], s), 6, 'art', o + .06, 2.4)
# trzy części gardła na odłożonej ścianie (kolory jak w rycinie przekroju)
for s in STR:
    pl = Polygon(M([(x + (8 if y < 370 else max(3, 8 - (y - 370) * .08)), y) for x, y in cr_pts(BRUZDA, 6)] + [(130, 482), (130, 70)], s)).buffer(0)
    for y0, y1, k in ((60, 235, 'ven'), (235, 297, 'mix'), (297, 482, 'grn')):
        g = pl.intersection(box(60, y0, 330, y1))
        S.path(geom_d(g, .5), fill=k, fop=(.2, .24, .2)[('ven', 'mix', 'grn').index(k)])
wn(stroke='bg', sw=5, sop=.75)
wn(stroke='musc', sw=2, sop=.5)
S.eg()
wn(stroke='cc', sw=1.5)

# =============================================================== część nosowa
for s in STR:
    # zachyłek gardłowy: ciemna szczelina za wałem
    miekki(S, PG(M([(57, 92), (63, 96), (65.4, 112), (64, 134), (59, 150), (55.6, 152), (58.6, 130), (60, 110)], s)), 'art', .7, 2.6, 5)
    miekki(S, PG(M([(58.6, 98), (62.6, 102), (63.6, 114), (62, 130), (59, 140), (58.8, 124), (60.4, 110)], s)), 'cc', .55, 2, 4)
# nozdrza tylne
rama = dz(SYM([(0, 78), (18, 76.4), (32, 80), (38, 92), (39, 112), (37, 134), (30, 148), (14, 151), (0, 150)]))
for i, s in enumerate(STR):
    g = PG(M(NOZ, s))
    u = uzyj(S, 'noz%d' % i, dz(M(NOZ, s)))
    u(fill='bg')
    u(fill='musc', fop=.75)
    u(fill='cc', fop=.3)
    S.add('<g %s>' % u.clip)
    S.rect(X0 - 40, 78, 80, 72, fill=S.lingrad('nzg%d' % i, 0, 82, 0, 148, [(0, 'cc', .42), (.55, 'cc', .1), (1, 'soft', .3)], 'userSpaceOnUse'))
    # małżowiny: górna z nich (środkowa) i dolna – wiszą ze ściany bocznej
    for j, p in enumerate(([(42, 88), (31, 87.6), (23, 90), (17, 95.6), (14.4, 103), (16, 109), (21, 108.4), (28, 103), (42, 101)], [(42, 114), (31, 112.4), (20, 115), (12, 122), (9.4, 132.6), (12.6, 141), (20, 141.4), (28, 135), (42, 131)])):
        k = uzyj(S, 'ml%d%d' % (i, j), dz(M(p, s)))
        cien_rzucony(S, k, 1, 2.4, 1.8, .4, 3)
        k(fill='bg')
        k(fill='musc', fop=.5)
        S.add('<g %s>' % k.clip)
        cien_swiatlo(S, k, 'art', .5, .34, .6, .2)
        S.eg()
        k(stroke='cc', sw=1, sop=.75)
    miekka_linia(S, u.h, 'cc', 7, 2.4, .42, '1.4 2.4', 4)
    S.eg()
    u(stroke='cc', sw=1.6)
# przegroda (tylny brzeg lemiesza)
sp = dseg([(X0 - 6, 78), (X0 - 3, 90), (X0 - 2.6, 116), (X0 - 3, 144), (X0 - 6, 151)], [(X0 + 6, 151), (X0 + 3, 144), (X0 + 2.6, 116), (X0 + 3, 90), (X0 + 6, 78)])
S.path(sp, fill='bg')
S.path(sp, fill='musc', fop=.24)
S.path(smooth([(X0 - .6, 88), (X0 - .8, 116), (X0 - .6, 143)]), stroke='bg', sw=1.8, sop=.9)

for i, s in enumerate(STR):
    # ujście trąbki: szczelina przed wałem
    sz = dz(M([(39.6, 106), (42.4, 104.6), (44, 109), (45.6, 118), (47, 128), (45.6, 132), (42.6, 128), (40, 118)], s))
    S.path(sz, fill='musc')
    S.path(sz, fill='cc', fop=.72, stroke='cc', sw=1.1)
    # wał trąbkowy z fałdem trąbkowo-gardłowym
    wa = dz(M([(41, 105), (43, 99), (49, 95.6), (55.4, 98.6), (58.8, 107), (58.8, 119), (56, 132), (53.4, 146), (51.6, 160), (50.6, 166), (49.6, 160), (48.6, 148), (48.4, 136), (47.4, 124), (45.4, 112), (43.6, 107.4)], s))
    u = uzyj(S, 'wal%d' % i, wa)
    cien_rzucony(S, u, 1.6, 2, 2, .26, 3)
    u(fill='bg')
    u(fill='soft')
    u(fill='musc', fop=.3)
    S.add('<g %s>' % u.clip)
    cien_swiatlo(S, u, 'art', .45, .42, .85, .16)
    S.eg()
    d1 = M([(56, 132), (58.8, 119), (58.8, 107), (55.4, 98.6), (49, 95.6), (43, 99), (41, 105), (43.6, 107.4), (45.4, 112), (47.4, 124), (48.2, 134)], s)
    S.path(smooth(d1), stroke='cc', sw=1.2, sop=.8)
    S.path(smooth(M([(56, 132), (53.4, 146), (51.8, 162)], s)), stroke='cc', sw=1, sop=.4)
    smuga(M([(53, 150), (51.6, 176), (51.6, 204), (54, 232)], s), 4.6, 'soft', .9, 1.4)
    smuga(M([(56, 150), (54.6, 176), (54.6, 204), (57, 232)], s), 4, 'art', .45, 1.4)

# =============================================================== cieśń gardła: wnętrze, migdałki, nasada języka
br = M(PODN_BRZEG[::-1], -1) + M(PODN_BRZEG)[1:]
ot = uzyj(S, 'ot', dseg(br, M([(56.4, 313), (44, 309), (28, 311), (0, 330)]) + M([(28, 311), (44, 309), (56.4, 313)], -1)))
ot(fill='musc')
ot(fill='cc', fop=.6)
S.add('<g %s>' % ot.clip)
S.rect(X0 - 60, 210, 120, 60, fill=S.lingrad('otg', 0, 214, 0, 262, [(0, 'cc', .35), (1, 'musc', .35)], 'userSpaceOnUse'))
jz = uzyj(S, 'jz', dz(SYM(JEZYK)))
cien_rzucony(S, jz, 0, -1, 2.4, .4, 4)
jz(fill='bg')
jz(fill='musc', fop=.5)
S.add('<g %s>' % jz.clip)
gz = PG(SYM(JEZYK)).buffer(-5)
rnd = random.Random(8)
PK = []
for _ in range(2500):
    x, y = rnd.uniform(X0 - 54, X0 + 54), rnd.uniform(248, 330)
    if gz.contains(Point(x, y)) and all(math.hypot(x - a, y - b) > 9.4 for a, b in PK):
        PK.append((x, y))
A, B, C_ = '', '', ''
for x, y in PK:
    r = rnd.uniform(3.4, 4.6)
    A += 'M%s %sa%s %s 0 1 0 %s 0a%s %s 0 1 0 -%s 0' % (f(x - r), f(y), f(r), f(r * .86), f(2 * r), f(r), f(r * .86), f(2 * r))
    B += 'M%s %sQ%s %s %s %s' % (f(x - r * .7), f(y - r * .1), f(x - r * .5), f(y - r * .8), f(x + r * .3), f(y - r * .66))
    C_ += 'M%s %sQ%s %s %s %s' % (f(x - r * .4), f(y + r * .8), f(x + r * .8), f(y + r * .8), f(x + r * .92), f(y - r * .1))
S.path(A, fill='soft', fop=.5)
S.path(B, stroke='bg', sw=1.3, sop=.8)
S.path(C_, stroke='art', sw=1.1, sop=.5)
S.path(smooth([(X0, 247), (X0 + .6, 262), (X0, 282)]), stroke='cc', sw=1.4, sop=.2)
miekka_linia(S, jz.h, 'art', 14, 4.4, .5, '-2 -3', 4)
miekka_linia(S, jz.h, 'bg', 6, 2.6, .6, '1.4 4', 4)
S.eg()
jz(stroke='cc', sw=1.4)
# migdałki podniebienne – przed łukiem tylnym
for i, s in enumerate(STR):
    m = uzyj(S, 'mg%d' % i, dz(M([(42, 238), (38, 246), (36.6, 258), (38.4, 270), (43, 280), (50, 284), (56, 270), (54, 248)], s)))
    m(fill='bg')
    m(fill='musc', fop=.42)
    S.add('<g %s>' % m.clip)
    miekka_linia(S, m.h, 'art', 8, 3, .4, '-1.6 -2', 3)
    miekka_linia(S, m.h, 'bg', 5, 2, .6, '2 2.6', 3)
    for x, y, a in ((41.4, 252, 70), (43, 262, 100), (41.6, 271, 60), (46, 276, 40)):
        (x, y), = M([(x, y)], s)
        S.ellipse(x, y, 2.1, .9, fill='cc', op=.6, rot=a if s > 0 else 180 - a)
    S.eg()
    m(stroke='cc', sw=1.2)
miekka_linia(S, smooth(br), 'cc', 9, 3, .26, '1 3', 5)
S.eg()

# =============================================================== podniebienie miękkie z języczkiem i łukami gardłowo-podniebiennymi
pdo = polyline(cr_pts(br, 6) + M([(56.4, 350), (76, 350), (76, 150)]) + M([(76, 150), (76, 350), (56.4, 350)], -1)) + 'Z'
up = S.clip('pod', pdo)
S.add('<g %s>' % up)
miekki(S, PG(SYM([(0, 158), (24, 160), (36, 178), (40, 204), (30, 214), (17, 216), (8, 226), (4, 248), (0, 252)])), 'musc', .5, 7, 7)
for s in STR:
    miekka_linia(S, smooth(M(PODN_BRZEG[3:], s)), 'soft', 10, 4, .8, '%s -2' % f(s * 5), 5)
    miekka_linia(S, smooth(M(PODN_BRZEG[4:], s)), 'bg', 3.4, 1.7, .8 if s < 0 else .55, '%s -2' % f(s * 4), 4)
    miekka_linia(S, smooth(M([(40, 196), (50, 222), (56, 250), (60, 284), (64, 316)], s)), 'art', 7, 3, .4, '', 4)
miekki(S, PG(M([(9, 164), (22, 167), (27, 184), (22, 204), (12, 206), (7, 184)], -1)), 'bg', .55, 5, 6)
miekki(S, PG(M([(11, 170), (20, 173), (23, 187), (16, 201), (10, 196)])), 'bg', .28, 4, 5)
smuga(M([(-44, 154), (-20, 158.6), (0, 158), (20, 158.6), (44, 154)]), 7, 'cc', .3, 2.4)
miekka_linia(S, smooth(M(PODN_BRZEG[:6][::-1], -1) + M(PODN_BRZEG[:6])[1:]), 'art', 6, 2.4, .5, '-1 -3', 4)
miekka_linia(S, smooth([(X0 - 1.8, 214), (X0 - 2.2, 230), (X0 - 1.6, 247)]), 'bg', 3, 1.6, .8, '', 4)
for s in STR:
    smuga(M([(53, 290), (58, 312), (62.6, 332), (64, 352)], s), 5, 'soft', .9, 1.4)
    smuga(M([(53, 296), (56.4, 314), (60, 332), (61, 348)], s), 3.4, 'cc', .3, 1.2)
S.eg()
S.path(smooth(br), stroke='cc', sw=1.8)

# =============================================================== krtań od tyłu
for i, s in enumerate(STR):
    # zachyłek gruszkowaty
    za = M([(30, 316), (40, 313), (52, 314), (60, 320), (61, 336), (56, 356), (48, 380), (39, 404), (30, 424), (25, 430), (23.6, 416), (23, 398), (21, 384), (18, 372), (20, 358), (25, 340), (28, 326)], s)
    gz = PG(za)
    miekki(S, gz, 'art', .8, 4, 6)
    miekki(S, PG(M([(32, 322), (44, 319), (54, 324), (54, 340), (47, 364), (38, 390), (29, 412), (26, 402), (24, 384), (23, 368), (27, 346)], s)), 'cc', .5, 4, 6)
    miekki(S, PG(M([(33, 330), (40, 328), (43, 340), (38, 362), (31, 386), (27.6, 380), (27, 362), (30, 344)], s)), 'cc', .34, 3.4, 5)
    # brzeg tylny płytki chrząstki tarczowatej prześwieca
    tt = M([(64, 318), (65, 336), (61.6, 360), (54, 386), (45, 410), (38, 424)], s)
    smuga(tt, 9, 'soft4', .95, 1.6)
    smuga([(x - 1, y) for x, y in tt], 3.4, 'bg', .8, 1)
    smuga([(x - s * 4.6, y) for x, y in tt], 4, 'cc', .3, 1.4)
    # fałd nerwu krtaniowego
    fn = M([(58, 326), (50, 339), (42, 352), (34, 366), (27, 380), (24, 390)], s)
    smuga([(x + .8, y + 3) for x, y in fn], 6, 'cc', .5, 1.6)
    smuga(fn, 5.6, 'musc', .95, 1)
    smuga(fn, 4.6, 'soft', .85, 1)
    smuga([(x - .5, y - .6) for x, y in fn], 1.8, 'bg', .8, .6)

# nagłośnia, wejście, fałdy nalewkowo-nagłośniowe
FAL = [(0, 293), (9, 291.6), (20, 293.4), (28, 298.4), (33, 307), (34.4, 318), (32.4, 330), (28.6, 343), (25, 356), (23.4, 368), (23.4, 380), (18, 394), (0, 398)]
fl = uzyj(S, 'fl', dz(SYM(FAL)))
cien_rzucony(S, fl, 1, 2, 3, .4, 4)
fl(fill='bg')
fl(fill='soft')
fl(fill='musc', fop=.34)
S.add('<g %s>' % fl.clip)
cien_swiatlo(S, fl, 'art', .5, .5, .8, .2)
S.eg()
WEJ = [(0, 298.6), (9, 297.4), (18, 299), (24.6, 304), (27.8, 312), (27.4, 322), (24.4, 335), (20.6, 348), (17.8, 360), (16.4, 371), (15, 392), (0, 396)]
we = uzyj(S, 'we', dz(SYM(WEJ)))
we(fill='bg')
we(fill='soft4', fop=.6)
we(fill='musc', fop=.3)
S.add('<g %s>' % we.clip)
S.rect(X0 - 32, 290, 64, 106, fill=S.lingrad('weg', 0, 312, 0, 386, [(0, 'cc', 0), (.34, 'cc', .14), (.6, 'cc', .56), (1, 'cc', .8)], 'userSpaceOnUse'))
# guzek nagłośni i fałdy w głębi przedsionka
miekki(S, PG(SYM([(0, 326), (7, 328), (9.6, 336), (6, 344), (0, 346)])), 'soft', .7, 2.6, 4)
for s in STR:
    miekka_linia(S, smooth(M([(9, 344), (10.4, 356), (9, 368), (6, 380)], s)), 'musc', 5, 1.8, .7, '', 3)
miekka_linia(S, smooth(M([(0, 352), (.4, 366), (0, 384)])), 'cc', 7, 2, .8, '', 4)
miekka_linia(S, we.h, 'cc', 7, 2.6, .34, '1.6 2.4', 4)
miekki(S, PG(M([(4, 302), (16, 304), (20, 313), (14, 323), (5, 319)], -1)), 'bg', .75, 3, 4)
S.eg()

# tylna ściana krtani: dwa guzki chrząstek nalewkowatych, niżej błona śluzowa na płytce chrząstki pierścieniowatej
TK = [(0, 389.6), (3.2, 387.4), (6.8, 380.4), (12, 376), (18, 376.4), (22.8, 380.4), (26.4, 389), (29.6, 402), (31, 418), (30, 436), (26.6, 454), (21, 470), (10, 479), (0, 480)]
gm = S.lingrad('tkm', 0, 430, 0, 474, [(0, 'cc', 1), (1, 'cc', 0)], 'userSpaceOnUse')
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="150" y="360" width="100" height="130" style="mask-type:alpha"><rect x="150" y="360" width="100" height="130" style="fill:%s"/></mask>' % (S.id('tkk'), gm))
S.g('mask="%s"' % S.ref('tkk'))
tk = uzyj(S, 'tk', dz(SYM(TK)))
cien_rzucony(S, tk, .6, 2, 2.6, .36, 4)
tk(fill='bg')
tk(fill='soft')
tk(fill='musc', fop=.34)
S.add('<g %s>' % tk.clip)
miekka_linia(S, tk.h, 'art', 13, 4.4, .5, '-3 -2', 5)
miekka_linia(S, tk.h, 'bg', 6, 2.6, .6, '3 2.6', 4)
miekki(S, PG(M([(3, 402), (13, 404), (16, 418), (12, 436), (4, 432)], -1)), 'bg', .75, 4, 6)
miekki(S, PG(M([(4, 406), (11, 408), (13, 420), (9, 432), (4, 428)])), 'bg', .3, 3.4, 5)
miekka_linia(S, smooth(M([(-14, 393), (-6, 396), (0, 397), (6, 396), (14, 393)])), 'art', 4, 2, .34, '', 4)
S.eg()
S.eg()

# fałd gardłowo-nagłośniowy: niski, poprzeczny
for i, s in enumerate(STR):
    fg = M([(24, 314), (33, 311), (43, 310), (53, 311.4), (62, 314), (74, 319)], s)
    smuga([(x, y + 4.4) for x, y in fg], 7, 'cc', .4, 2)
    smuga(fg, 9.6, 'musc', .7, 1.4)
    smuga(fg, 8, 'soft', .6, 1.8)
    smuga([(x - .4, y - 1.2) for x, y in fg], 2.6, 'bg', .5 if s < 0 else .34, 1)
S.path(smooth(M(FAL[:11][::-1], -1) + M(FAL[:11])[1:]), stroke='cc', sw=1.5)
for s in STR:
    S.path(smooth(M(TK[4:9], s)), stroke='cc', sw=1.2, sop=.55)
    smuga(M([(31, 414), (30.4, 430), (27.6, 446), (23, 462)], s), 2.4, 'cc', .4, .7)
# wejście do przełyku: podłużne fałdy
S.add('<g %s>' % wn.clip)
for x, x2, o in ((-13, -8, .5), (-6, -4, .6), (1, 0, .7), (8, 5, .6), (15, 9, .5)):
    smuga([(X0 + x * 1.1, 456), (X0 + x, 470), (X0 + x2, 492)], 4, 'cc', o * .8, 1.2)
    smuga([(X0 + x * 1.1 - 3, 456), (X0 + x - 2.6, 470), (X0 + x2 - 2, 492)], 3.4, 'bg', o, 1.2)
S.eg()

for s in STR:
    for (x0, x1), y in (((82, 96), 235), ((79, 90), 297)):
        S.path('M%s %sL%s %s' % (f(X0 + s * x0), f(y), f(X0 + s * x1), f(y)), stroke='cc', sw=1.3, sop=.75, dash='4 3', cap='butt')
czaszka()

# =============================================================== wyróżnienie: brzeg wejścia do krtani i droga kęsa
miekki = _miekki0
RING = [(0, 295.8), (9, 294.6), (19, 296.4), (26.4, 301.2), (30.4, 309.5), (31, 320), (28.4, 332.5), (24.6, 345.6), (21.4, 358), (19.4, 368), (17, 375.4), (12.4, 377.2), (7, 381.4), (3.2, 388), (0, 390)]
rg = uzyj(S, 'ring', dz(SYM(RING)))
rg(stroke='cc', sw=6.6, sop=.85)
rg(stroke='hi', sw=4.6)
MK = S.marker('kes', 'yel', 1.15)
MKH = S.marker('kesh', 'bg', 1.6)
for s in STR:
    d = smooth(M([(28, 268), (38, 288), (46, 312), (47, 340), (42, 374), (34, 410), (25, 444), (15, 478)], s))
    S.path(d, stroke='bg', sw=6, sop=.92, extra='marker-end:%s' % MKH)
    S.path(d, stroke='yel', sw=3, extra='marker-end:%s' % MK)

podpisy(S)
for n, x, y in ((1, 0, 294), (2, -28, 338), (2, 28, 338), (3, 0, 400)):
    S.num(X0 + x, y, n, r=7.8, fill='hi')
S.text(12, 20, 'Gardło otwarte od tyłu', size=14, weight=700)
S.text(368, 20, 'prawa strona ciała →', size=11.5, weight=500, anchor='end', op=.8)
for t_, x, y, a in (('część nosowa', 85.6, 162, -90), ('część ustna', 87, 267, -91), ('część krtaniowa', 70.6, 355, -75.6)):
    a_ = math.radians(a)
    S.text(X0 + x - math.sin(a_) * 4, y + math.cos(a_) * 4, t_, size=11.5, weight=650, anchor='middle', rot=a, halo=False)
S.text(X0, 38, 'nozdrza tylne', anchor='middle')
for s in STR:
    S.leader([(X0 + s * 6, 45), (X0 + s * 20, 112)] if False else [(X0, 42), (X0 + s * 9, 112)])
odn(S, (9, 98), ['zachyłek', 'gardłowy'], (X0 - 61.6, 116), wiersz=1)
odn(S, (9, 184), ['podniebienie', 'miękkie'], (X0 - 24, 196), wiersz=1)
odn(S, (9, 230), ['cieśń', 'gardła'], (X0 - 24, 236), wiersz=0)
odn(S, (9, 270), ['nasada', 'języka'], (X0 - 24, 279), wiersz=0)
odn(S, (9, 309), 'nagłośnia', (X0 - 12, 314))
odn(S, (9, 335), ['fałd nerwu', 'krtaniowego'], (X0 - 53, 334), wiersz=0)
odn(S, (9, 375), ['wejście', 'do krtani'], (X0 - 7, 360), wiersz=0)
odn(S, (9, 415), ['zachyłek', 'gruszkowaty'], (X0 - 37, 376), wiersz=0)
odn(S, (9, 508), 'przełyk', (X0 - 12, 504))
odn(S, (375, 74), ['wał', 'trąbkowy'], (X0 + 52, 104), strona='right', wiersz=1)
odn(S, (375, 112), ['ujście', 'trąbki'], (X0 + 43.6, 117), strona='right', wiersz=0)
odn(S, (375, 184), 'języczek', (X0 + 2, 244), strona='right')
odn(S, (375, 214), ['łuk', 'gardłowo-', '-podniebienny'], (X0 + 49.4, 258), strona='right', wiersz=1, pkt=[(287, 225)])
odn(S, (375, 290), ['fałd', 'gardłowo-', '-nagłośniowy'], (X0 + 50, 311.6), strona='right', wiersz=1)
odn(S, (375, 408), ['ściana tylna', 'rozcięta'], (X0 + 61.4, 416), strona='right', wiersz=0)

S.path('M12 534H368', stroke='cc', sw=1, sop=.3)
S.path('M13 550H35', stroke='cc', sw=6.6, sop=.85)
S.path('M13 550H35', stroke='hi', sw=4.6)
S.text(44, 554, 'wejście do krtani')
S.text(44 + szer('wejście do krtani', 12.5, 650) * .9 + 6, 554, 'ograniczają:', size=11.5, weight=500, op=.8)
for i, (n, a, b) in enumerate(((1, 'z przodu i od góry', 'brzeg górny nagłośni'), (2, 'z boków', 'fałdy nalewkowo-nagłośniowe'), (3, 'od tyłu', 'fałd między chrząstkami nalewkowatymi'))):
    y = 573 + i * 18.4
    S.num(24, y - 4.2, n, r=7.6, fill='hi')
    S.text(44, y, b)
    S.text(44 + szer(b, 12.5, 650) * .9 + 6, y, a, size=11.5, weight=500, op=.8)
S.path('M11 625H34', stroke='yel', sw=3, extra='marker-end:%s' % MK)
S.text(44, 629, 'droga kęsa')
S.text(44 + szer('droga kęsa', 12.5, 650) * .9 + 6, 629, 'przez zachyłki gruszkowate, obok wejścia', size=11.5, weight=500, op=.8)
zapisz9(S)
