import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T02_wspolne import *
S = Rys('odbytnica-zyly', 600, 'Żyły odbytnicy w przekroju czołowym, tylna połowa widziana od przodu: splot wewnętrzny i zewnętrzny, odpływ w górę do żyły wrotnej i na boki do żyły głównej dolnej')
C0, CM = 356, 30.0
yy = lambda c: C0 - CM * c
cm = lambda y: (C0 - y) / CM
XX = lambda x: 190 - (190 - x) * .95
KK = lambda P_: [(XX(x), yy(c)) for x, c in P_]
GO = 8.7                                      # górne cięcie (cm nad odbytem)
LEW = resample(cr_pts(KK([(131, 11.5), (129, 10), (125.5, 8.6), (123, 7.9), (127.5, 7.05), (120, 6.3), (114, 5.4), (116, 4.55), (125, 3.8), (133.5, 3.2), (138, 2.6), (140, 1.9), (140.5, 1.1), (141.5, .3)]), 14), 1.2)
PRA = resample(cr_pts(KK([(243, 11.5), (247, 10), (253, 8.6), (259.5, 7.6), (266, 6.7), (268, 5.9), (263, 5.1), (256.5, 4.55), (257, 4.1), (250, 3.5), (244.5, 3.0), (241, 2.5), (240, 1.8), (239.5, 1.1), (238.5, .3)]), 14), 1.2)


def tab(t, T):
    if t <= T[0][0]:
        return T[0][1]
    for (a, x), (b, y) in zip(T, T[1:]):
        if t <= b:
            u = (t - a) / (b - a)
            u = u * u * (3 - 2 * u)
            return x + (y - x) * u
    return T[-1][1]


POD = 3.4
OKR = lambda c: tab(c, [(.3, 1.5), (.5, 7), (.8, 10.5), (1.3, 11), (2, 9.5), (2.8, 6.6), (3.7, 5), (5, 4.6)])
SUB = lambda c: tab(c, [(.25, 2.5), (.55, 6), (.85, 11), (1.2, 13), (1.6, 10.5), (2.2, 8.6), (3, 9), (4, 11), (5, 11.5)])
MUC = lambda c: tab(c, [(.2, 2.2), (1, 3), (3, 3.6), (5, 3.8)])
FA = {0: [(7.05, 14, .62)], 1: [(4.6, 12, .55)]}


def przes(L__, d, znak):
    N = normals(L__)
    return [(x + znak * nx * d(cm(y)), y + znak * ny * d(cm(y))) for (x, y), (nx, ny) in zip(L__, N)]


def gladka_l(L__, n=5):
    m = len(L__)
    return [(sum(L__[j][0] for j in range(max(0, i - n), min(m, i + n + 1))) / (min(m, i + n + 1) - max(0, i - n)), sum(L__[j][1] for j in range(max(0, i - n), min(m, i + n + 1))) / (min(m, i + n + 1) - max(0, i - n))) for i in range(m)]


def garb(L__, bok):
    zn = -1 if bok else 1
    out = []
    for x, y in L__:
        d = sum(h * (1 - min(1, abs(cm(y) - c) / s) ** 2) ** 2 for c, h, s in FA[bok])
        out.append((x + zn * d, y))
    return gladka_l(out)


ZN = {0: 1 if przes(LEW, lambda c: 5, 1)[60][0] > LEW[60][0] else -1, 1: 1 if przes(PRA, lambda c: 5, 1)[60][0] < PRA[60][0] else -1}
gl = lambda L__, t=.25: list(LineString(L__).simplify(t).coords)
O_ = {0: LEW, 1: PRA}
L1 = {b: przes(O_[b], lambda c: POD, ZN[b]) for b in (0, 1)}                                           # podłużna / okrężna
L2 = {b: przes(O_[b], lambda c: POD + OKR(c), ZN[b]) for b in (0, 1)}                                  # mięśniówka / podśluzowa
L3 = {b: garb(przes(O_[b], lambda c: POD + OKR(c) + SUB(c), ZN[b]), b) for b in (0, 1)}                # podśluzowa / śluzowa
L4 = {b: garb(przes(O_[b], lambda c: POD + OKR(c) + SUB(c) + MUC(c), ZN[b]), b) for b in (0, 1)}       # światło
OBRYS = Polygon(LEW + PRA[::-1]).buffer(0)
SW = Polygon(L4[0] + L4[1][::-1]).buffer(0)
xl = lambda c: min(L4[0], key=lambda q: abs(q[1] - yy(c)))[0]
xp = lambda c: min(L4[1], key=lambda q: abs(q[1] - yy(c)))[0]
xo = lambda c, b: min(O_[b], key=lambda q: abs(q[1] - yy(c)))[0]
GORA = yy(GO)

# ================= TŁO =================
SKO = cr_pts([(x, yy(c)) for x, c in [(48, -1.72), (74, -1.62), (100, -1.28), (122, -.8), (137, -.4), (147, -.08), (151.5, .15), (152.5, .32)]], 10)
SKP = [(380 - x, y) for x, y in SKO]
lus = lambda P_: [(380 - x, y) for x, y in P_]
DZW = [(83, yy(5.35)), (90, yy(4.75)), (100, yy(4.08)), (112, yy(3.42)), (123, yy(2.92)), (131.5, yy(2.45)), (136, yy(1.98)), (138, yy(1.5))]
dw = lambda t: interp([(0, 5.5), (.12, 8), (.45, 10.5), (.75, 8), (1, 3)])(t)
SCI = [(76, yy(9.3)), (77, yy(8)), (79, yy(6.6)), (82.5, yy(5.35)), (87, yy(4)), (91, yy(2.9)), (94, yy(1.9))]          # powięź na ścianie bocznej
nad = Polygon(cr_pts(SCI[:4], 8) + cr_pts(DZW, 10) + lus(cr_pts(DZW, 10))[::-1] + lus(cr_pts(SCI[:4], 8))[::-1]).buffer(0)
S.ks('nad', gd(nad))
S.uz('nad', fill=S.lingrad('ng', 0, GORA - 8, 0, GORA + 52, [(0, 'soft2', 0), (1, 'soft2', 1)], 'userSpaceOnUse'))
cialo = Polygon(SKO + SKP[::-1] + [(332, yy(2)), (48, yy(2))]).buffer(0)
S.ks('cia', gd(cialo))
S.uz('cia', fill=S.lingrad('cg', 0, yy(2), 0, yy(1), [(0, 'soft3', 0), (1, 'soft3', .75)], 'userSpaceOnUse'))
S.wyt('cia')
S.path(lam(SKO) + lam(SKP), stroke='musc', sw=8, sop=.32)
S.eg()
ZEW = [W([(x, yy(c)) for x, c in q]) for q in (
    [(109, 1.98), (115, 2.22), (124, 2.08), (132, 1.8), (135.5, 1.52), (128, 1.38), (114, 1.38), (107, 1.62)],
    [(106, 1.31), (118, 1.32), (134, 1.38), (138, 1.02), (137.5, .7), (126, .62), (110, .63), (102, .82), (101, 1.1)],
    [(116, .55), (128, .54), (140, .56), (146, .38), (144, .08), (133, -.12), (120, -.08), (112, .12), (110, .38)])]
for b in (0, 1):
    m = (lambda P_: P_) if b == 0 else lus
    g_ = lambda g: g if b == 0 else affinity.scale(g, -1, 1, origin=(190, 0))
    D_, _ = pas_zm(DZW, dw)
    dol = Polygon([q for q in cr_pts(SCI, 8) if q[1] >= yy(5.4)] + [(84, yy(1.2)), (62, yy(1.0)), (50, yy(.9)), (48, yy(-2.5)), (150, yy(-1)), (153, yy(.2))] + cr_pts(DZW, 10)[::-1]).buffer(0).intersection(cialo.buffer(-5).union(box(0, 0, 380, yy(1.5))))
    dol = dol.difference(D_.buffer(1.2)).difference(unary_union(ZEW).buffer(2.6))
    S.path(gd(g_(dol)), fill='bg')
    S.path(gd(g_(dol)), fill='soft3')
    tluszcz(S, g_(dol).buffer(-1.4), 5.8, op=.36, sw=.8, seed=13 + b, fill='bg', fop=.3)
    # zasłaniacz wewnętrzny i powięź
    oi = Polygon(cr_pts(SCI, 8) + [(90, yy(1.5)), (80, yy(1.7)), (74, yy(3)), (68, yy(5)), (64, yy(7)), (62, yy(9.3))]).buffer(0)
    S.path(gd(g_(oi)), fill=S.lingrad('og', 0, GORA, 0, yy(6), [(0, 'musc', 0), (1, 'musc', .32)], 'userSpaceOnUse'))
    S.path(''.join(linia(m([(72 - 3.4 * i, yy(9)), (74.5 - 3.4 * i, yy(6.6)), (80 - 3 * i, yy(4)), (89 - 2.4 * i, yy(1.9))])) for i in range(3)), stroke='bg', sw=1, sop=.5)
    S.path(linia(m(SCI)), stroke=S.lingrad('sg', 0, GORA - 4, 0, yy(7), [(0, 'oth', 0), (1, 'oth', 1)], 'userSpaceOnUse'), sw=2.4)

# ================= ŚCIANA ODBYTNICY =================
S.add('<g %s>' % S.clip('gora', 'M40 %sH340V420H40Z' % f(GORA)))
S.path(gd(OBRYS), fill='cc', fop=.09, attrs='transform="translate(2 3)"')
S.ks('obr', gd(OBRYS))
S.uz('obr', fill='bg')
S.uz('obr', fill='musc', fop=.95)
S.wyt('obr')
for b in (0, 1):
    m = [((a[0] + c[0]) / 2, (a[1] + c[1]) / 2) for a, c in zip(O_[b], L1[b])]
    S.path(lam(m), stroke='bg', sw=.8, sop=.55)
    g = Polygon(L1[b] + L2[b][::-1]).buffer(0)
    S.path(gd(g), fill='bg', fop=.36)
    S.path(gd(g), fill='musc', fop=.25)
    rnd = random.Random(3 + b)
    D1 = ''
    for i in range(0, len(L1[b]), 3):
        p, q = L1[b][i], L2[b][i]
        n_ = max(1, round(math.hypot(q[0] - p[0], q[1] - p[1]) / 3.6))
        for j in range(n_):
            u = (j + .5 + rnd.uniform(-.12, .12)) / n_
            D1 += 'M%s %sh0' % (f(p[0] + (q[0] - p[0]) * u), f(p[1] + (q[1] - p[1]) * u + rnd.uniform(-.5, .5) + (1.6 if j % 2 else 0)))
    S.path(D1, stroke='musc', sw=2.2, sop=.95)
    S.path(lam([q for q in L1[b] if q[1] > GORA - 3]), stroke='cc', sw=1, sop=.55)
# tkanka podśluzowa i błona śluzowa
g = Polygon(L2[0] + L2[1][::-1]).buffer(0)
S.path(gd(g), fill='bg')
S.path(gd(g), fill='soft3', fop=.55, stroke='cc', sw=1, sop=.7)
g = Polygon(L3[0] + L3[1][::-1]).buffer(0)
S.path(gd(g), fill='bg')
S.path(gd(g), fill='musc', fop=.5, stroke='cc', sw=.8, sop=.55)
S.eg()
wkleslosc(S, 'sw', SW.buffer(.01), dno='musc', op=.26, glebia=13, kontur=0, ciemny=.045, blask=.35)
S.uz('sw', fill=S.lingrad('osw', 0, 0, 1, 0, [(0, 'cc', .14), (.22, 'cc', .04), (.45, 'bg', .28), (.7, 'bg', .05), (1, 'cc', .05)]))

S.eg()
S.path('M%s %sH%s' % (f(xo(GO, 0)), f(GORA), f(xo(GO, 1))), stroke='cc', sw=1.6)
# ================= OKNO: błona śluzowa tylnej ściany zdjęta =================
OKN = [(xl(6.1) + 9, yy(6.05)), (166, yy(6.32)), (180, yy(6.12)), (197, yy(6.3)), (214, yy(6.08)), (xp(6) - 8, yy(5.9)), (xp(5.4) - 7, yy(5.2)), (xp(4.6) - 6, yy(4.4)), (xp(3.8) - 8, yy(3.7)), (xp(3.35) - 5, yy(3.32)),
       (206, yy(3.42)), (194, yy(3.28)), (182, yy(3.44)), (xl(3.35) + 5, yy(3.3)), (xl(3.9) + 6, yy(3.85)), (xl(4.8) + 7, yy(4.7)), (xl(5.5) + 7, yy(5.4))]
okno = W(OKN)
S.path(gd(okno.buffer(3)), fill='musc', fop=.45, stroke='cc', sw=1, sop=.55)
S.ks('ok', gd(okno))
S.uz('ok', fill='bg')
S.uz('ok', fill='soft3', fop=.6)
S.wyt('ok')
S.uz('ok', stroke='cc', sw=6, sop=.09, tr=(1.6, 2.2))
S.eg()

# ================= CZĘŚĆ KROCZOWA =================
CK0, CK1, NK = 3.1, 1.32, 5
S.wyt('sw')
zab = []
xa, xb = xl(CK0) - 6, xp(CK0) + 6
for i in range(NK * 2 + 1):
    zab.append((xa + (xb - xa) * i / (NK * 2), yy(CK0) + (-3.6 if i % 2 else 3.6)))
S.path(gd(Polygon(cr_pts(zab, 5) + [(xb + 10, yy(-.3)), (xa - 10, yy(-.3))]).buffer(0)), fill='bg', fop=.38)
S.path(lam(cr_pts(zab, 5)), stroke='cc', sw=1, sop=.6)


def sx(i, c):
    a, b = xl(c) - 1, xp(c) + 1
    return a + (b - a) * (i + .5) / NK


odst = (xp(1.6) - xl(1.6)) / NK
hw = lambda t: odst * (.14 + .17 * t ** 1.3)
GAP = []
for i in range(-1, NK):
    A1, A2 = [], []
    for j in range(8):
        t = j / 7
        c = CK0 - .3 + (CK1 + .12 - CK0 + .3) * t
        A1.append((sx(i, c) + hw(t), yy(c)))
        A2.append((sx(i + 1, c) - hw(t), yy(c)))
    gw, y_ = A2[-1][0] - A1[-1][0], A1[-1][1]
    dn = [(A1[-1][0] + gw * .05, y_ + 2.2), (A1[-1][0] + gw * .25, y_ + 4.2), ((A1[-1][0] + A2[-1][0]) / 2, y_ + 5), (A2[-1][0] - gw * .25, y_ + 4.2), (A2[-1][0] - gw * .05, y_ + 2.2)]
    GAP.append(cr_pts(A1 + dn + A2[::-1], 4))
kg = S.lingrad('kg', 0, yy(CK0 - .3), 0, yy(CK1), [(0, 'cc', 0), (.45, 'cc', .1), (.78, 'cc', .26), (1, 'cc', .55)], 'userSpaceOnUse')
kr = S.lingrad('kr', 0, yy(CK0 - .2), 0, yy(CK1), [(0, 'cc', .15), (.35, 'cc', .8), (1, 'cc', 1)], 'userSpaceOnUse')
S.path('M140 %sH240V%sH140Z' % (f(yy(CK0 - .25)), f(yy(CK1) + 8)), fill=S.lingrad('sl', 0, yy(CK0), 0, yy(CK1) + 8, [(0, 'musc', 0), (.35, 'musc', .28), (1, 'musc', .38)], 'userSpaceOnUse'))
S.path(''.join(ring_d(gl(g_)) for g_ in GAP), fill=kg)
S.path(''.join(lam(g_, .12) for g_ in GAP), stroke=kr, sw=1.05)
S.path(''.join('M%s %sL%s %s' % (f(sx(i, 2.7) - .2), f(yy(2.65)), f(sx(i, 1.5) - .9), f(yy(1.45))) for i in range(NK)), stroke='bg', sw=1.5, sop=.8)
ya, yb = yy(CK1) + 5, yy(.3)
S.path('M140 %sH240V%sH140Z' % (f(ya), f(yb)), fill=S.lingrad('pr', 0, ya, 0, yb, [(0, 'cc', 0), (.45, 'bg', .6), (.8, 'bg', .1), (1, 'cc', .1)], 'userSpaceOnUse'))
S.eg()
# lejek skórny
DOLK = cr_pts([(137, yy(-.4)), (160, yy(-.6)), (190, yy(-.66)), (220, yy(-.6)), (243, yy(-.4))], 8)
x0_, x1_ = xl(.42), xp(.42)
LEJ = Polygon([q for q in SKO if q[0] >= 137] + [(x0_, yy(.42)), (180, yy(.34)), (190, yy(.32)), (200, yy(.34)), (x1_, yy(.42))] + [q for q in SKP if q[0] <= 243][::-1] + DOLK[::-1]).buffer(0)
S.ks('lej', gd(LEJ))
S.uz('lej', fill='bg')
S.uz('lej', fill='soft3', fop=.9)
S.uz('lej', fill='musc', fop=.2)
S.wyt('lej')
S.uz('lej', fill=S.lingrad('lj', 0, yy(.4), 0, yy(-.66), [(0, 'cc', .22), (.45, 'cc', .04), (1, 'bg', .35)], 'userSpaceOnUse'))
S.path(''.join('M%s %sQ%s %s %s %s' % (f(190 + 21 * u), f(yy(.26)), f(190 + 27 * u), f(yy(-.1)), f(190 + 46 * u), f(yy(-.46 + .12 * abs(u)))) for u in (-.95, -.68, -.42, -.15, .13, .38, .64, .93)), stroke='cc', sw=1, sop=.38)
S.eg()
S.path(linia([(x0_ + .5, yy(.42)), (180, yy(.34)), (190, yy(.32)), (200, yy(.34)), (x1_ - .5, yy(.42))]), stroke='cc', sw=1, sop=.5)
for b in (0, 1):
    S.path(lam(gl([q for q in O_[b] if q[1] >= GORA])), stroke='cc', sw=1.8)
    S.path(lam(gl([q for q in L4[b] if q[1] >= GORA])), stroke='cc', sw=1.5)
# dźwigacz odbytu, zwieracz zewnętrzny, skóra
for b in (0, 1):
    m = (lambda P_: P_) if b == 0 else lus
    lg, lp = pas_zm(m(DZW), dw)
    miesien(S, 'le%d' % b, lg.union(Point(lp[-1]).buffer(1.4)), rownolegle(lp, dw, (-.32, -.11, .11, .32)), kontur=1.6, t0=.42, t1=.85, op=.55, rzut=(1.2, 2))
    zwieracz_zewn(S, 'zz%d' % b, [q if b == 0 else affinity.scale(q, -1, 1, origin=(190, 0)) for q in ZEW], 40 + b)
    (x, y), = m([(82.5, yy(5.42))])
    S.ellipse(x, y, 3.8, 5.8, fill='bg', stroke='oth', sw=2.2, rot=14 if b == 0 else -14)
    S.ellipse(x, y, 4.9, 6.9, stroke='cc', sw=1, rot=14 if b == 0 else -14, sop=.8)
    S.path(lam(gl(m(SKO))), stroke='cc', sw=1.8)
S.path(lam(gl(DOLK)), stroke='cc', sw=1.8)
for n_, a, c in (('wl', 44, 84), ('wp', 336, 296)):
    S.path('M%s %sH%sV430H%sZ' % (f(min(a, c)), f(yy(2.4)), f(max(a, c)), f(min(a, c))), fill=S.lingrad(n_, a + (5 if a < c else -5), 0, c, 0, [(0, 'bg', 1), (.25, 'bg', .8), (1, 'bg', 0)], 'userSpaceOnUse'))

# ================= POLE ZESPOLENIA =================
S.add('<g %s>' % S.clip('pz', gd(OBRYS.buffer(9))))
poswiata(S, 190, yy(3.75), 104, 60, op=.72)
S.eg()
# ================= ŻYŁY =================
GZ = S.lingrad('gz', 0, yy(6.5), 0, yy(3.2), [(0, 'mix', 1), (.2, 'mix', 1), (1, 'ven', 1)], 'userSpaceOnUse')


def splot(L__, c0, c1, skok, wyp, seed=1, chw=1.0, boki=(1, -1)):
    """sieć żylna wzdłuż linii L__ między poziomami c0 > c1: lekko kręty pień i nieregularne pętelki po bokach; zwraca (pień, pętle)"""
    rnd = random.Random(seed)
    P_ = resample([q for q in L__ if c1 <= cm(q[1]) <= c0], 1.0)
    N_ = normals(P_)
    f1_, f2_ = rnd.uniform(0, 6), rnd.uniform(0, 6)
    pn = [(x + nx * chw * (math.sin(i / 6.1 + f1_) + .7 * math.sin(i / 3.7 + f2_)), y + ny * chw * (math.sin(i / 6.1 + f1_) + .7 * math.sin(i / 3.7 + f2_))) for i, ((x, y), (nx, ny)) in enumerate(zip(P_, N_))]
    pet = []
    for z in boki:
        a = rnd.randint(0, int(skok * .6))
        while a < len(P_) - 5:
            l = int(skok * rnd.uniform(.7, 1.45))
            b = min(len(P_) - 1, a + l)
            w = wyp * rnd.uniform(.7, 1.15) * z * min(1, (b - a) / skok + .25)
            m1, m2 = a + (b - a) * rnd.uniform(.18, .3), a + (b - a) * rnd.uniform(.68, .82)
            q = [pn[a]] + [(P_[int(k)][0] + N_[int(k)][0] * w * u, P_[int(k)][1] + N_[int(k)][1] * w * u) for k, u in ((m1, .85), ((a + b) / 2, 1.05), (m2, .9))] + [pn[b]]
            pet.append(cr_pts(q, 5))
            a += int(skok * rnd.uniform(.45, 1.0))
    return pn, pet


def grono(S, KUL, kol='ven'):
    """kłębek żylny: zlane bańkowate poszerzenia"""
    g = unary_union([Point(x, y).buffer(r, 8) for x, y, r in KUL])
    d = gd(gladz(g, .5), .12)
    S.path(d, fill='cc', fop=.16, attrs='transform="translate(.9 1.4)"')
    S.path(d, fill=kol, stroke='cc', sw=2.2, extra='paint-order:stroke')
    S.path(''.join('M%s %sA%s %s 0 0 0 %s %s' % (f(x + r * .8), f(y - r * .25), f(r * .85), f(r * .85), f(x - r * .25), f(y + r * .8)) for x, y, r in KUL), stroke='cc', sw=.9, sop=.4)
    S.path(''.join('M%s %sh.1' % (f(x - r * .32), f(y - r * .34)) for x, y, r in KUL), stroke='bg', sw=1.7, sop=.75)


def rys_splot(L_, sw, co=2):
    d = ''.join(lam(q[::co], .3) for q in L_)
    S.path(d, stroke='cc', sw=round(sw + 1, 1), sop=.6)
    S.path(d, stroke=GZ, sw=sw)


S.add('<g %s>' % S.clip('gor2', 'M40 %sH340V420H40Z' % f(GORA + .8)))
for b in (0, 1):
    zn = -1 if b else 1
    pre = przes(O_[b], lambda c: POD + OKR(c) + SUB(c), ZN[b])
    SR = [((p[0] + q[0]) / 2, (p[1] + q[1]) / 2) for p, q in zip(L2[b], pre)]
    ZE = gladka_l(przes(O_[b], lambda c: -tab(c, [(.6, 2.6), (2.5, 3), (3.2, 5.5), (4, 7)]), ZN[b]), 4)
    pkt = lambda L__, c: min(L__, key=lambda q: abs(q[1] - yy(c)))
    # gałązki przebijające: szczelina w mięśniówce i żyłka na wylot
    for c in ((7.95, 6.6, 5.65, 4.7, 3.85, 3.0, 2.2) if b == 0 else (8.1, 7.2, 6.25, 5.35, 4.35, 3.45, 2.6)):
        p0, p1 = pkt(SR, c), pkt(ZE, c + .12)
        m_ = ((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 + 1.4)
        q0, q1 = pkt(L2[b], c), pkt(O_[b], c + .1)
        S.path(linia([q0, m_, q1]), stroke='bg', sw=5, cap='butt')
        S.path(linia([p0, m_, p1]), stroke='cc', sw=3.4, sop=.75)
        S.path(linia([p0, m_, p1]), stroke=GZ, sw=2.4)
    pn, pet = splot(SR, 9, 1.6, 12.5, 4.5, seed=3 + b, chw=.9)
    rys_splot(pet, 1.1, 1)
    rys_splot([pn], 1.7)
    pn, pet = splot(ZE, 8.45, 2.6, 24, 4.6, seed=21 + b, chw=1.1)
    rys_splot(pet, 1.3, 1)
    rys_splot([pn, splot(ZE, 2.65, .75, 30, 1, seed=8 + b, chw=.3)[0]], 2.2)
    # kłębki żylne w przekroju
    kl = [(1.52, -.5, 3), (1.33, 2.4, 3.6), (1.27, -3.2, 2.9), (1.08, .6, 4.1), (1.0, 4.6, 2.5), (.86, -2.8, 2.8), (.8, 2.2, 2.6)]
    grono(S, [(pkt(SR, c)[0] + zn * o, pkt(SR, c)[1], r) for c, o, r in kl])

S.eg()
# --- żyły tylnej ściany w oknie (splot w tkance podśluzowej)
bot = lambda i, c: (sx(i, c), yy(c))
PNIE = [([bot(0, 3.0), (167, yy(3.5)), (163, yy(4.0)), (160, yy(4.7)), (164, yy(5.3)), (173, yy(5.8)), (178, yy(6.5))], 1.5, 3.8),
        ([bot(1, 3.0), (180, yy(3.6)), (182.5, yy(4.1)), (177, yy(4.7)), (180, yy(5.25)), (176.5, yy(5.8)), (178.5, yy(6.5))], 1.5, 3.4),
        ([bot(2, 3.0), (189, yy(3.55)), (194, yy(4.2)), (191, yy(4.75)), (185, yy(5.0)), (180, yy(5.3))], 1.3, 2.4),
        ([bot(3, 3.0), (200, yy(3.6)), (205.5, yy(4.3)), (203, yy(4.9)), (199, yy(5.4)), (203, yy(5.95)), (202, yy(6.5))], 1.5, 3.8),
        ([bot(4, 3.0), (213, yy(3.6)), (214, yy(4.1)), (218.5, yy(4.7)), (215, yy(5.3)), (207, yy(5.7)), (202.5, yy(6.1))], 1.5, 3)]
MALE = [[(166, yy(3.8)), (172, yy(4.05)), (180, yy(3.95))], [(161, yy(4.6)), (168, yy(4.4)), (177, yy(4.65))], [(163, yy(5.3)), (171, yy(5.15)), (180, yy(5.35))], [(189, yy(3.7)), (195, yy(3.75)), (200, yy(3.95))],
        [(193, yy(4.4)), (199, yy(4.5)), (205, yy(4.6))], [(189, yy(5)), (195, yy(5.2)), (201, yy(5.3))], [(205, yy(4.6)), (211, yy(4.35)), (215.5, yy(4.35))], [(201, yy(5.3)), (208, yy(5.2)), (214, yy(5.3))],
        [(181, yy(3.9)), (186, yy(4.2)), (192.5, yy(4.3))], [(168, yy(4.4)), (171, yy(4.7)), (171, yy(5.15))], [(195, yy(3.75)), (196, yy(4.1)), (199, yy(4.5))], [(181, yy(5.3)), (186, yy(5.75)), (194, yy(5.7)), (202, yy(5.55))],
        [(163, yy(5.2)), (157, yy(5.35)), (152, yy(5.2))], [(161, yy(4.6)), (156, yy(4.45)), (153, yy(4.5))], [(170, yy(5.8)), (164, yy(5.95)), (158, yy(5.8))], [(208, yy(5.7)), (215, yy(5.85)), (222, yy(5.7))],
        [(216.5, yy(4.7)), (220, yy(4.9)), (222, yy(5.2))], [(172, yy(4.05)), (174, yy(3.75)), (173, yy(3.45))], [(211, yy(4.35)), (209, yy(3.95)), (207, yy(3.6))]]
S.wyt('sw')
# żyła odbytnicza górna za tylną ścianą – prześwituje
d = linia([(178, yy(6.2)), (180, yy(6.9)), (186, yy(7.7)), (190, yy(GO))]) + linia([(202, yy(6.2)), (201, yy(6.9)), (195, yy(7.7)), (190, yy(GO))])
S.path(d, stroke='cc', sw=5.4, sop=.45, dash='6 7')
S.path(d, stroke='mix', sw=4.2, dash='6 7')
S.wyt('ok')
rys_splot([cr_pts(q, 6) for q in MALE], 1.15, 1)
drzewo3(S, [(q, a, c) for q, a, c in PNIE], GZ, cien=.1)
S.eg()
S.uz('ok', stroke='cc', sw=1.1, sop=.6)
# żyły w słupach prześwitują przez błonę śluzową, u ich podstaw kłębki
S.path(''.join(linia([bot(i, 3.32), (sx(i, 2.1) + (.8 if i % 2 else -.8), yy(2.1)), bot(i, 1.6)]) for i in range(NK)), stroke='ven', sw=2, sop=.55)
S.g('style="opacity:.86"')
KLB = [0, 1, 2, 3]
for KUL in ([(-2.5, 1.52, 2), (.4, 1.36, 2.6), (-2.6, 1.17, 2.2)], [(1.6, 1.2, 1.9), (-.8, 1.06, 1.7)], [(-3, 1.28, 2.3), (.6, 1.42, 2.8), (2.6, 1.14, 2.4), (-1, .98, 2.3)], [(2.6, 1.4, 2.2), (1.2, 1.18, 2.4)]):
    x0 = sx((0, 1, 3, 4)[KLB.pop(0)], 1.3)
    grono(S, [(x0 + a, yy(c), r) for a, c, r in KUL])
S.eg()
S.eg()
# --- żyły odprowadzające
OBR = 1.4
gorna = [(190, yy(GO) + .5), (191, 82), (189.5, 68), (190, 53)]
drzewo3(S, [(gorna, 8.6, 9)], 'mix', obrys=OBR)


def grot_zyly(x, y, kol, r=8.5):
    d = 'M%s %sL%s %sL%s %sL%s %sZ' % (f(x), f(y - r * 1.35), f(x + r), f(y + r * .35), f(x), f(y - r * .05), f(x - r), f(y + r * .35))
    S.path(d, fill=kol, stroke='cc', sw=1.3)


grot_zyly(190, 52, 'mix', 9)
for b in (0, 1):
    m = (lambda P_: P_) if b == 0 else lus
    bio = m([(89, yy(6.3)), (87, yy(7.2)), (86, yy(8.2)), (86, yy(9.3)), (87, yy(10))])
    poza = m([(92, yy(3.45)), (84, yy(4.2)), (76.5, yy(5)), (77, yy(5.75)), (83, yy(6.3))])
    d = linia(poza)
    S.path(d, stroke='cc', sw=6, sop=.5, dash='6 7')
    S.path(d, stroke='ven', sw=4.6, dash='6 7')
    ZE = gladka_l(przes(O_[b], lambda c: -tab(c, [(.6, 2.6), (2.5, 3), (3.2, 5.5), (4, 7)]), ZN[b]), 4)
    z_ = lambda c: (lambda q: q if b == 0 else (380 - q[0], q[1]))(min(ZE, key=lambda q: abs(q[1] - yy(c))))
    sr = m([z_(4.35), (105, yy(4.75)), (97, yy(5.45)), (92, yy(6)), (88, yy(6.75))])
    sr2 = m([z_(5.9), (105, yy(5.45)), (98, yy(5.32))])
    drzewo3(S, [(sr, 2.2, 5), (sr2, 2, 3.2), (m([(82, yy(6.25)), (85, yy(6.6)), (87, yy(7))]), 5, 5.4), (bio, 8, 9)], 'ven', obrys=OBR)
    grot_zyly(bio[-1][0], bio[-1][1] - 1, 'ven')
    sro = m([(97, yy(.8)), (98.5, yy(1.45)), (98, yy(2.2)), (95.5, yy(2.9)), (92, yy(3.5))])
    dA = m([(141.5, yy(.95)), (134, yy(1.33)), (121, yy(1.34)), (110, yy(1.55)), (99, yy(2.15))])
    dB = m([(146, yy(.2)), (134, yy(-.26)), (121, yy(-.24)), (110, yy(.05)), (103, yy(.75)), (99, yy(1.5))])
    dC = m([(133, yy(2.0)), (122, yy(2.35)), (110, yy(2.42)), (97.5, yy(2.5))])
    N = Nitki(S, 'ven')
    N.n(1.2, *[m(q) for q in ([(122, yy(1.34)), (117, yy(1.75)), (120, yy(2.0))], [(126, yy(1.33)), (121, yy(1)), (113, yy(.9))], [(122, yy(-.22)), (120, yy(.15)), (125, yy(.35))], [(127, yy(-.3)), (124, yy(-.5)), (116, yy(-.62))],
                              [(138, yy(-.12)), (141, yy(.12)), (138, yy(.3))], [(141, yy(.95)), (144, yy(1.2))])])
    N.rys()
    drzewo3(S, [(sro, 5, 5.6), (dA, 1.8, 3.6), (dB, 1.5, 3.4), (dC, 1.6, 2.8)], 'ven', obrys=OBR)
    x, y = sro[0]
    S.ellipse(x, y + .5, 3.2, 1.8, fill='ven', stroke='cc', sw=1.1)
    S.ellipse(x, y + .5, 1.5, .8, fill='bg', fop=.6)
    zn = 1 if b == 0 else -1
    for (x, y), k in ((m([(107, yy(1.62))])[0], 200), (m([(110, yy(.05))])[0], 222), (m([(100.5, yy(5.12))])[0], 225)):
        grot(S, x, y, k if b == 0 else 180 - k, 2.6)
if not NAP:
    zap3(S)
    sys.exit()

# ================= PODPISY =================
S.text(190, 14, 'przekrój czołowy, tylna połowa widziana od przodu', 11.5, 500, 'middle', .8)
S.text(190, 31, 'linia przerywana: odcinek zakryty', 11.5, 500, 'middle', .8)
S.text(6, 31, 'strona prawa', 11.5, 500, op=.8)
S.text(374, 31, 'strona lewa', 11.5, 500, 'end', .8)
S.text(6, 56, ['do ż. głównej', 'dolnej'], 11.5, 600, fill='ven')
S.text(374, 56, ['do ż. głównej', 'dolnej'], 11.5, 600, 'end', fill='ven')
S.text(177, 56, ['do żyły', 'wrotnej'], 11.5, 600, 'end', fill='mix')
S.label(205, 62, ['ż. odbytnicza', 'górna'], ['bez zastawek'])
S.leader([(202, 58), (191, 71)])
podpis(S, 0, 106, ['żyła', 'biodrowa', 'wewnętrzna'], None, (86.5, 116))
podpis(S, 1, 166, ['żyły', 'odbytnicze', 'środkowe'], None, (276, yy(4.9)), 2)
podpis(S, 1, 236, ['dźwigacz', 'odbytu'], None, (274, yy(3.75)))
podpis(S, 0, 252, ['żyła', 'sromowa', 'wewnętrzna'], None, (96, yy(2.8)))
podpis(S, 1, 300, ['żyły', 'odbytnicze', 'dolne'], None, (269, yy(1.52)))
podpis(S, 0, 322, ['zwieracz', 'odbytu', 'zewnętrzny'], None, (116, yy(.92)), 0)
yb_ = 424
S.label(122, yb_, ['kłębki', 'żylne'], anchor='middle')
S.label(190, yb_, ['słup', 'odbytniczy'], anchor='middle')
S.label(272, yb_, ['pierścień', 'odbytniczy'], anchor='middle')
odnosnik(S, [(134, yb_ - 12), (164, yy(1.12))])
odnosnik(S, [(190, yb_ - 12), (190, yy(2.3))])
odnosnik(S, [(258, yb_ - 12), (208, yy(.66))])
PT = lambda L__, c: min(L__, key=lambda q: abs(q[1] - yy(c)))
pre0 = przes(O_[0], lambda c: POD + OKR(c) + SUB(c) / 2, ZN[0])
odnosnik(S, [(162, yy(7.95)), PT(pre0, 8.0)])
S.num(167, yy(7.95), 1, fill='hi')
ZE1 = gladka_l(przes(O_[1], lambda c: -7, ZN[1]), 4)
odnosnik(S, [(276, yy(8.15)), (PT(ZE1, 7.75)[0] + 1, yy(7.75))])
S.num(277, yy(8.15), 2, fill='hi')
odnosnik(S, [(280, yy(6.85)), (PT(O_[1], 6.33)[0] - 3, yy(6.33))])
S.num(281, yy(6.9), 3, fill='hi')
y = 466
S.path('M14 %sH366' % (y - 14), stroke='cc', sw=1, sop=.3)
y += 5
for x, n, nm, d in ((14, 1, 'splot wewnętrzny', 'w tkance podśluzowej'), (196, 2, 'splot zewnętrzny', 'na błonie mięśniowej')):
    S.num(x + 7.6, y, n, fill='hi', r=8)
    S.text(x + 23, y + 4.4, [(nm, 12.5, 700), (d, 11.5, 500, .85)], size=12.5)
y += 34
S.num(21.6, y, 3, fill='hi', r=8)
S.text(37, y + 4.4, [('gałązki przebijające', 12.5, 700), ('łączą oba sploty', 11.5, 500, .85)], size=12.5)
poswiata(S, 204, y + 2, 13, 13, op=1)
S.text(219, y + 4.4, [('zespolenie odbytnicze', 12.5, 700), ('fiolet przechodzi w błękit', 11.5, 500, .85)], size=12.5)
y += 30
S.path('M14 %sH366' % y, stroke='cc', sw=1, sop=.3)
y += 17
for k, nm, d in (('mix', 'w górę, do żyły wrotnej', 'ż. odbytnicza górna → ż. krezkowa dolna → ż. wrotna → wątroba'), ('ven', 'na boki, do żyły głównej dolnej', 'żż. środkowe i dolne → ż. biodrowa wewn. → ż. główna dolna')):
    if k == 'mix':
        S.path('M21 %sV%s' % (f(y + 14), f(y + 2)), stroke=k, sw=4)
        S.path('M21 %sl7 9h-14Z' % f(y - 8), fill=k)
    else:
        S.path('M14 %sH24' % f(y + 3), stroke=k, sw=4)
        S.path('M32 %sl-9 7v-14Z' % f(y + 3), fill=k)
    S.text(38, y + 2, [(nm, 12.5, 700), (d, 11.5, 500, .85)], size=12.5)
    y += 34
S.text(14, y + 4, ['Przy zastoju w żyle wrotnej krew odpływa na boki', 'i omija wątrobę.'], 11.5, 600)
S.h = y + 28
zap3(S)
