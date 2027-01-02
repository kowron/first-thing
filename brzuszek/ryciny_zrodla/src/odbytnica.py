from _P2_wspolne import *
FINAL = 'final' in sys.argv
NAP = 'bez' not in sys.argv
S = Rys('odbytnica', 598, 'Odbytnica w przekroju czołowym, widok od przodu: bańka z trzema fałdami poprzecznymi, część kroczowa, zwieracze i dźwigacz odbytu')
C0, CM = 498, 27.0
yy = lambda c: C0 - CM * c
K = lambda P_: [(x, yy(c)) for x, c in P_]

# ================= ZARYS ZEWNĘTRZNY (x, cm nad odbytem) =================
LEW = cr_pts(K([(157, 18.6), (152, 17.2), (147, 16), (136, 14.4), (121, 12.6), (108, 10.8), (103, 9.4), (107, 8.2), (117, 7.15), (106, 6.2), (98, 5.25), (103, 4.4), (119, 3.72), (133, 3.12), (140, 2.5), (142, 1.8), (142.5, 1.1), (143, .35)]), 14)
PRA = cr_pts(K([(238, 18.6), (238, 17.2), (240, 16), (247, 14.4), (258, 12.6), (265, 11), (261, 10.1), (251, 9.45), (262, 8.6), (278, 7.3), (285, 6.1), (281, 5.3), (270, 4.68), (264, 4.1), (253, 3.58), (245, 3.08), (239.5, 2.5), (238, 1.8), (237.5, 1.1), (237, .35)]), 14)
LEW, PRA = resample(LEW, 1.2), resample(PRA, 1.2)


def cm(y):
    return (C0 - y) / CM


def tab(t, T):
    if t <= T[0][0]:
        return T[0][1]
    for (a, x), (b, y) in zip(T, T[1:]):
        if t <= b:
            u = (t - a) / (b - a)
            u = u * u * (3 - 2 * u)
            return x + (y - x) * u
    return T[-1][1]


D_POD = 4.4                                        # warstwa podłużna
okr_g = [(.35, 1.5), (.52, 8.5), (.8, 13), (1.3, 13.4), (2, 11), (2.8, 7.4), (3.7, 5.2), (5, 4.8)]     # warstwa okrężna: grubieje w zwieracz wewnętrzny


FALDY = {0: [(7.05, 34, 21, .38)], 1: [(9.45, 25, 14, .32), (4.62, 24, 13, .34)]}      # strona: (cm, wysokość fałdu, wysokość pasma mięśniowego, półszerokość)


def okrezna(bok):
    return lambda c: tab(c, okr_g)


def garb(L__, bok, k):
    """wpuklenie fałdu do światła (k=1 błona śluzowa, k=2 pasmo mięśniówki okrężnej)"""
    zn = -1 if bok else 1
    out = []
    for x, y in L__:
        c = cm(y)
        d = 0
        for f_ in FALDY[bok]:
            u = abs(c - f_[0]) / (f_[3] * (1.25 if k == 1 else 1.05))
            if u < 1.5:
                d += f_[k] * (1 - min(1, u / 1.5) ** 2) ** 2.2
        out.append((x + zn * d, y + d * .22))
    return out


def przes(L__, d, znak):
    """przesunięcie zarysu do wewnątrz o d(cm)"""
    N = normals(L__)
    return [(x + znak * nx * d(cm(y)), y + znak * ny * d(cm(y))) for (x, y), (nx, ny) in zip(L__, N)]


ZL, ZP = -1, 1          # normalne: w dół -> lewy zarys do środka
if przes(LEW, lambda c: 5, 1)[60][0] > LEW[60][0]:
    ZL = 1
if przes(PRA, lambda c: 5, 1)[60][0] < PRA[60][0]:
    ZP = 1
else:
    ZP = -1
gl = lambda L__: list(LineString(L__).simplify(.3).coords)
L1, P1 = przes(LEW, lambda c: D_POD, ZL), przes(PRA, lambda c: D_POD, ZP)
L20, P20 = przes(LEW, lambda c: D_POD + okrezna(0)(c), ZL), przes(PRA, lambda c: D_POD + okrezna(1)(c), ZP)
L2, P2 = garb(L20, 0, 2), garb(P20, 1, 2)
SLU = lambda c: tab(c, [(.2, 2.6), (1, 3.4), (3, 4.4), (5, 4.6)])
L30, P30 = przes(LEW, lambda c: D_POD + okrezna(0)(c) + SLU(c), ZL), przes(PRA, lambda c: D_POD + okrezna(1)(c) + SLU(c), ZP)
L3, P3 = garb(L30, 0, 1), garb(P30, 1, 1)

OBRYS = Polygon(LEW + PRA[::-1]).buffer(0)
SW = Polygon(L3 + P3[::-1]).buffer(0)              # światło


def xl(c):
    return min(L30, key=lambda q: abs(q[1] - yy(c)))[0]


def xp(c):
    return min(P30, key=lambda q: abs(q[1] - yy(c)))[0]


# ================= TŁO: tkanki miednicy i krocza =================
XB0, XB1 = 82, 298
SKO = cr_pts(K([(40, -1.95), (74, -1.78), (102, -1.36), (122, -.82), (137, -.4), (147, -.08), (151.5, .2), (153, .4)]), 10)
SKP = [(380 - x, y) for x, y in SKO]
DOL = Polygon([(40, yy(17.2)), (340, yy(17.2))] + SKP + SKO[::-1]).buffer(0)
S.ks('tlo', gd(DOL))
S.wyt('tlo')
S.path('M%s %sH%sV%sH%sZ' % (40, f(yy(17.2)), 340, 580, 40), fill='soft')
S.path('M%s %sH%sV%sH%sZ' % (40, f(yy(17.2)), 340, 580, 40), fill='soft3', fop=.6)
S.eg()


def lustro(P_):
    return [(380 - x, c) for x, c in P_]


# --- zachyłki przyodbytnicze (jama otrzewnej) i otrzewna ---
G0 = 11.15
def zachylek(bok):
    zar = LEW if bok == 0 else PRA
    zn = -1 if bok == 0 else 1
    w_ = [(x + zn * 1.6, y) for x, y in zar if 17.1 > cm(y) > G0 + .25]
    xd = w_[-1][0]
    b = K([(xd + zn * 7, G0 - .05), (xd + zn * 15, G0 + .28)])
    zewn = [(xd + zn * 21, yy(G0 + 1.1)), (xd + zn * 24, yy(13.4)), (xd + zn * 25, yy(15.2)), (xd + zn * 25, yy(17.1))]
    lin = w_[::8] + [w_[-1]] + b + zewn
    return cr_pts(lin, 6)


for bok in (0, 1):
    z = zachylek(bok)
    g = Polygon(z).buffer(0)
    n = 'za%d' % bok
    S.ks(n, gd(g))
    S.uz(n, fill='bg')
    S.uz(n, fill='teal', fop=.17)
    S.wyt(n)
    S.path(ring_d(z, False), stroke='cc', sw=8, sop=.06, attrs='transform="translate(1.6 2.2)"')
    S.eg()

# --- dół kulszowo-odbytniczy: tłuszcz ---
DZW_L = K([(56, 5.1), (82, 4.35), (103, 3.55), (118.5, 2.95), (130, 2.5), (136.6, 2.0), (139.6, 1.5), (140.8, .95)])
dzw = lambda P_, w0=11.5, w1=3.4: vtube(cr_pts(P_, 12), lambda s, t: w0 if t < .45 else w0 + (w1 - w0) * ((t - .45) / .55) ** .8)[0]
DL = dzw(DZW_L)
DP = affinity.scale(DL, -1, 1, origin=(190, 0))
DP = affinity.translate(DP, 0, 0)
ZEW = [W(K([(108, 2.12), (115, 2.38), (124.5, 2.2), (132.5, 1.88), (136, 1.58), (128, 1.43), (113, 1.43), (105.5, 1.7)])),
       W(K([(105, 1.36), (118, 1.37), (135, 1.43), (139, 1.05), (138.5, .7), (126, .63), (109, .64), (100.5, .84), (99.5, 1.14)])),
       W(K([(115, .57), (128, .56), (140, .58), (146, .4), (144, .1), (133, -.1), (120, -.06), (111, .14), (109, .4)]))]
ZEWP = [affinity.scale(q, -1, 1, origin=(190, 0)) for q in ZEW]
for zn, D_, Z_, s_ in ((0, DL, ZEW, 4), (1, DP, ZEWP, 7)):
    pas_ = box(44, yy(5.2), 142, yy(-1.95)) if zn == 0 else box(238, yy(5.2), 336, yy(-1.95))
    pod = Polygon((cr_pts(DZW_L, 10) if not zn else [(380 - x, y) for x, y in cr_pts(DZW_L, 10)]) + [((142, yy(-3)) if not zn else (238, yy(-3))), ((44, yy(-3)) if not zn else (336, yy(-3)))]).buffer(0)
    t_ = pod.intersection(pas_).intersection(DOL.buffer(-5)).difference(unary_union([D_] + Z_).buffer(2.6))
    S.path(gd(t_.buffer(1)), fill='soft3', fop=.8)
    tluszcz(S, t_, 4.6, op=.5, sw=.8, seed=s_, fill='bg', fop=.35)

# ================= ŚCIANA =================
S.path(gd(OBRYS), fill='cc', fop=.1, attrs='transform="translate(2 3)"')
S.ks('obr', gd(OBRYS))
S.uz('obr', fill='bg')
S.uz('obr', fill='musc', fop=.95)
S.wyt('obr')
# podłużna: prążki wzdłuż, okrężna: przekroje pęczków
for A_, B_, bok in ((LEW, L1, 0), (PRA, P1, 1)):
    for q in (.33, .7):
        m = [(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q) for a, b in zip(A_, B_)]
        S.path(ring_d(gl(m), False), stroke='bg', sw=.8, sop=.55)
for A_, B_, bok in ((L1, L2, 0), (P1, P2, 1)):
    g = Polygon(A_ + B_[::-1]).buffer(0)
    S.path(gd(g), fill='bg', fop=.36)
    S.path(gd(g), fill='musc', fop=.25)
    rnd = random.Random(3 + bok)
    D1 = []
    s = 0
    for i in range(0, len(A_), 1):
        a, b = A_[i], B_[i]
        w_ = math.hypot(b[0] - a[0], b[1] - a[1])
        n_ = max(1, round(w_ / 3.6))
        if i % 3:
            continue
        for j in range(n_):
            q = (j + .5 + rnd.uniform(-.12, .12)) / n_
            D1.append('M%s %sh0' % (f(round(a[0] + (b[0] - a[0]) * q, 1)), f(round(a[1] + (b[1] - a[1]) * q + rnd.uniform(-.5, .5) + (1.6 if j % 2 else 0), 1))))
    S.path(''.join(D1), stroke='musc', sw=2.2, sop=.95)
for B_ in (L1, P1):
    S.path(ring_d(gl(B_), False), stroke='cc', sw=1, sop=.6)
g = Polygon(L2 + P2[::-1]).buffer(0)
S.path(gd(g), fill='bg')
S.path(gd(g), fill='musc', fop=.34, stroke='cc', sw=1, sop=.7)
S.eg()

# ================= ŚWIATŁO: tylna ściana =================
wkleslosc(S, 'sw', SW.buffer(.01), dno='musc', op=.26, glebia=15, kontur=0, ciemny=.045, blask=.35)
S.wyt('sw')
osw = S.lingrad('osw', 0, 0, 1, 0, [(0, 'cc', .16), (.2, 'cc', .05), (.45, 'bg', .28), (.7, 'bg', .05), (1, 'cc', .06)])
S.uz('sw', fill=osw)
S.eg()
if not NAP:
    pass

# ================= FAŁDY POPRZECZNE =================
def fald(name, c, bok, ile, gr):
    """wolny brzeg fałdu biegnący sierpem po tylnej ścianie (przekrój przy ścianie bocznej jest częścią zarysu światła)"""
    x0 = xp(c) if bok else xl(c)
    w_ = xp(c) - xl(c)
    zn = -1 if bok else 1
    H_ = [q[1] for q in FALDY[bok] if q[0] == c][0]
    y = yy(c)
    ut = H_ / w_
    q = lambda u, dy: (x0 + zn * w_ * u, y + dy)
    yt = H_ * .22
    brzeg = [q(ut * .9, yt + gr * .1), q(ut * 1.08, yt + gr * .62), q(ut + (ile - ut) * .3, yt + gr * .95), q(ut + (ile - ut) * .62, yt + gr * .35), q(ut + (ile - ut) * .87, yt - gr * .9), q(ile, yt - gr * 2.3)]
    nas = [q(ile, yt - gr * 2.3), q(ut + (ile - ut) * .78, yt - gr * 1.35), q(ut + (ile - ut) * .5, yt - gr * .85), q(ut + (ile - ut) * .2, yt - gr * .75), q(ut * .8, yt - gr * .8)]
    F = Polygon(cr_pts(brzeg, 10) + cr_pts(nas, 10)[1:]).buffer(0)
    S.wyt('sw')
    for dy, o in ((11, .05), (7, .07), (3.5, .09)):
        S.path(gd(F), fill='cc', fop=o, attrs='transform="translate(1.5 %s)"' % dy)
    S.ks(name, gd(F))
    S.uz(name, fill='bg')
    S.uz(name, fill='musc', fop=.32)
    g = S.lingrad(name + 'g', 0, 0, 0, 1, [(0, 'cc', .2), (.45, 'cc', .03), (.8, 'bg', .5), (1, 'bg', .15)])
    S.uz(name, fill=g)
    B_ = cr_pts(brzeg, 10)
    k = int(len(B_) * .72)
    S.path(ring_d(gl(B_[:k + 1]), False), stroke='cc', sw=1.6)
    S.path(ring_d(gl(B_[k:]), False), stroke='cc', sw=1.1, sop=.6)
    S.path(linia(nas), stroke='cc', sw=.8, sop=.3)
    S.eg()


fald('fg', 9.45, 1, .8, 7)
fald('fs', 7.05, 0, .82, 9)
fald('fd', 4.62, 1, .76, 6.5)

# ================= CZĘŚĆ KROCZOWA =================
CK0, CK1 = 3.15, 1.25       # słupy: od linii zazębionej do zatok
NK = 6
S.wyt('sw')
# jaśniejszy pas od linii zazębionej w dół
zab = []
xa, xb = xl(CK0) - 6, xp(CK0) + 6
nz = NK * 2
for i in range(nz + 1):
    zab.append((xa + (xb - xa) * i / nz, yy(CK0) + (-4.5 if i % 2 else 4.5)))
pas_k = Polygon(cr_pts(zab, 5) + [(xb + 10, yy(-.3)), (xa - 10, yy(-.3))]).buffer(0)
S.path(gd(pas_k), fill='bg', fop=.38)
S.path(ring_d(gl(cr_pts(zab, 5)), False), stroke='cc', sw=1, sop=.6)


def sx(i, c):
    """x środka słupa i na wysokości c"""
    a, b = xl(c) - 1, xp(c) + 1
    u = (i + .5) / NK
    u = .5 - .5 * math.cos(math.pi * (u * .82 + .09)) if False else u
    return a + (b - a) * u


odst = (xp(1.6) - xl(1.6)) / NK
hw = lambda t: odst * (.12 + .15 * t ** 1.3)
LUK, GAP = [], []
for i in range(-1, NK):
    A1, A2 = [], []
    for j in range(8):
        t = j / 7
        c = CK0 - .3 + (CK1 + .12 - CK0 + .3) * t
        xl_ = sx(i, c) + hw(t)
        xp_ = sx(i + 1, c) - hw(t)
        A1.append((xl_, yy(c)))
        A2.append((xp_, yy(c)))
    m = (A1[-1][0] + A2[-1][0]) / 2
    gw = A2[-1][0] - A1[-1][0]
    dol = [(A1[-1][0] + gw * .03, A1[-1][1] + 2.4), (A1[-1][0] + gw * .2, A1[-1][1] + 4.5), (m, A1[-1][1] + 5.5), (A2[-1][0] - gw * .2, A1[-1][1] + 4.5), (A2[-1][0] - gw * .03, A1[-1][1] + 2.4)]
    lin = A1 + dol + A2[::-1]
    LUK.append(lin)
    GAP.append(cr_pts(lin, 4))
kg = S.lingrad('kg', 0, yy(CK0 - .3), 0, yy(CK1), [(0, 'cc', 0), (.45, 'cc', .12), (.78, 'cc', .3), (1, 'cc', .62)], 'userSpaceOnUse')
kr = S.lingrad('kr', 0, yy(CK0 - .2), 0, yy(CK1), [(0, 'cc', .15), (.35, 'cc', .8), (1, 'cc', 1)], 'userSpaceOnUse')
sl = S.lingrad('sl', 0, yy(CK0), 0, yy(CK1) + 8, [(0, 'musc', 0), (.35, 'musc', .3), (1, 'musc', .42)], 'userSpaceOnUse')
S.path('M130 %sH250V%sH130Z' % (f(yy(CK0 - .25)), f(yy(CK1) + 8)), fill=sl)
S.path(''.join(ring_d(gl(g_)) for g_ in GAP), fill='bg', fop=.35)
S.path(''.join(ring_d(gl(g_)) for g_ in GAP), fill=kg)
S.path(''.join(ring_d(gl([(x + 1.3, y) for x, y in g_[len(g_) * 7 // 12:]]), False) for g_ in GAP), stroke='cc', sw=1.6, sop=.12)
S.path(''.join(ring_d(list(LineString(g_).simplify(.12).coords), False) for g_ in GAP), stroke=kr, sw=1.05)
S.path(''.join('M%s %sL%s %s' % (f(sx(i, 2.7) - .2), f(yy(2.65)), f(sx(i, 1.5) - .9), f(yy(1.4))) for i in range(NK)), stroke='bg', sw=1.5, sop=.8)
S.path(''.join(ring_d(gl([(x, y + 1.7) for x, y in g_[len(g_) * 5 // 12:len(g_) * 7 // 12 + 1]]), False) for g_ in GAP), stroke='bg', sw=1.4, sop=.85)
# pierścień odbytniczy: gładki, lekko wypuklony pas
ya, yb = yy(CK1) + 5, yy(.3)
pr = S.lingrad('pr', 0, ya, 0, yb, [(0, 'cc', .0), (.45, 'bg', .6), (.8, 'bg', .1), (1, 'cc', .1)], 'userSpaceOnUse')
S.path('M130 %sH250V%sH130Z' % (f(ya), f(yb)), fill=pr)
S.eg()
if not NAP:
    pass

# --- lejek skórny ---
DOLK = cr_pts(K([(137, -.4), (160, -.62), (190, -.68), (220, -.62), (243, -.4)]), 8)
LEJ = Polygon([q for q in SKO if q[0] >= 137] + K([(xl(.5), .5), (176, .36), (190, .33), (204, .36), (xp(.5), .5)]) + [q for q in SKP if q[0] <= 243][::-1] + DOLK[::-1]).buffer(0)
S.ks('lej', gd(LEJ))
S.uz('lej', fill='bg')
S.uz('lej', fill='soft3', fop=.9)
S.uz('lej', fill='musc', fop=.2)
S.wyt('lej')
lj = S.lingrad('lj', 0, yy(.5), 0, yy(-.68), [(0, 'cc', .22), (.45, 'cc', .04), (1, 'bg', .35)], 'userSpaceOnUse')
S.uz('lej', fill=lj)
S.path(''.join('M%s %sQ%s %s %s %s' % (f(190 + 25 * u), f(yy(.28)), f(190 + 30 * u), f(yy(-.1)), f(190 + 47 * u), f(yy(-.48 + .12 * abs(u)))) for u in (-.95, -.68, -.42, -.15, .13, .38, .64, .93)), stroke='cc', sw=1, sop=.38)
S.path(''.join('M%s %sQ%s %s %s %s' % (f(191.6 + 25 * u), f(yy(.26)), f(191.6 + 30 * u), f(yy(-.1)), f(191.6 + 47 * u), f(yy(-.46 + .12 * abs(u)))) for u in (-.95, -.68, -.42, -.15, .13, .38, .64, .93)), stroke='bg', sw=1.1, sop=.55)
S.eg()
S.path(linia(K([(xl(.5) + .5, .5), (176, .36), (190, .33), (204, .36), (xp(.5) - .5, .5)])), stroke='cc', sw=1, sop=.5)

for A_ in (LEW, PRA):
    S.path(ring_d(gl(A_), False), stroke='cc', sw=1.9)
# --- dźwigacz odbytu ---
for nm, D_, zn in (('dzl', DL, 0), ('dzp', DP, 1)):
    bryla(S, nm, D_, baza='musc', ton='art', t0=.05, t1=.4, glebia=6, kontur=1.4, rzut=(1.2, 2), blask=.3, lekka=True)
    os_ = cr_pts(DZW_L, 10)
    S.wyt(nm)
    for d_ in (-3.6, -1.2, 1.2, 3.6):
        m = offset_poly(os_, d_ * .9)
        m = [(a[0] + (b[0] - a[0]) * min(1, max(0, (i / len(os_) - .4) / .5)) * .75, a[1] + (b[1] - a[1]) * min(1, max(0, (i / len(os_) - .4) / .5)) * .75) for i, (a, b) in enumerate(zip(m, os_))]
        if zn:
            m = [(380 - x, y) for x, y in m]
        S.path(ring_d(gl(m), False), stroke='bg', sw=.8, sop=.55)
    S.eg()
# --- zwieracz zewnętrzny ---
for zn, Z_ in ((0, ZEW), (1, ZEWP)):
    U_ = unary_union(Z_).buffer(3).buffer(-3)
    nm = 'zz%d' % zn
    bryla(S, nm, U_, baza='musc', ton='art', t0=.12, t1=.5, glebia=7, kontur=0, rzut=(1, 1.8), blask=.35)
    S.wyt(nm)
    rnd = random.Random(40 + zn)
    kom = []
    for q in Z_:
        x0, y0, x1, y1 = q.bounds
        P_ = []
        yk = y0
        while yk < y1 + 6:
            xk = x0 + rnd.uniform(0, 3)
            while xk < x1 + 6:
                P_.append((xk + rnd.uniform(-1.2, 1.2), yk + rnd.uniform(-1, 1)))
                xk += 6.6
            yk += 5.2
        for c_ in voronoi_diagram(MultiPoint(P_)).geoms:
            c_ = c_.intersection(q.buffer(-1.2)).buffer(-1).buffer(.6)
            if not c_.is_empty and c_.geom_type == 'Polygon' and c_.area > 4:
                kom.append(gd(c_, .3))
    S.path(''.join(kom), fill='bg', fop=.2, stroke='bg', sw=.7, sop=.55)
    prz = unary_union([q.boundary for q in Z_]).intersection(U_.buffer(-1.6))
    S.path(gd(prz), stroke='cc', sw=1, sop=.55)
    S.eg()
    S.uz(nm, stroke='cc', sw=1.6)
S.uz('obr', stroke='cc', sw=0)

# --- otrzewna i kontury ---
for A_ in (L3, P3):
    S.path(ring_d(gl(A_), False), stroke='cc', sw=1.6)
for bok in (0, 1):
    d = ring_d(gl(zachylek(bok)), False)
    S.path(d, stroke='bg', sw=4, sop=.6)
    S.path(d, stroke='teal', sw=2.6)
# skóra
for A_ in (SKO, SKP):
    S.path(ring_d(gl([(x, y - 2.4) for x, y in A_[:-4]]), False), stroke='musc', sw=4.5, sop=.35)
    S.path(ring_d(gl(A_), False), stroke='cc', sw=1.8)
S.path(ring_d(gl(DOLK), False), stroke='cc', sw=1.8)
# wygaszenie boków i góry
zl = S.lingrad('zl', 60, 0, 86, 0, [(0, 'bg', 1), (.35, 'bg', .85), (1, 'bg', 0)], 'userSpaceOnUse')
zp = S.lingrad('zp', 320, 0, 294, 0, [(0, 'bg', 1), (.35, 'bg', .85), (1, 'bg', 0)], 'userSpaceOnUse')
zg = S.lingrad('zg', 0, yy(17.2), 0, yy(15.9), [(0, 'bg', 1), (.3, 'bg', .8), (1, 'bg', 0)], 'userSpaceOnUse')
S.path('M34 %sH88V585H34Z' % f(yy(17.4)), fill=zl)
S.path('M346 %sH292V585H346Z' % f(yy(17.4)), fill=zp)
S.path('M34 0H346V%sH34Z' % f(yy(15.9)), fill=zg)
if not NAP:
    S.zap(FINAL)
    sys.exit()

# ================= PODPISY =================
def kol(bok, y, nazwa, dopisek, cel, przez=None, size=12.5):
    x = 6 if not bok else 374
    nl = [nazwa] if isinstance(nazwa, str) else nazwa
    S.label(x, y, nl, dopisek, anchor='end' if bok else 'start', size=size)
    w = szer(nl[-1] if przez == 'dol' else nl[0], size, 650)
    ly = y - size * .34 + ((len(nl) - 1) * size * 1.2 if przez == 'dol' else 0)
    S.leader([(x + (w + 4) * (-1 if bok else 1), ly), cel])


S.text(190, 14, 'przekrój czołowy, widok od przodu', 11.5, 500, 'middle', .8)
S.text(6, 32, 'strona prawa', 11.5, 500, op=.8)
S.text(374, 32, 'strona lewa', 11.5, 500, 'end', .8)
# skala
S.text(190, 30, 'skala: cm nad odbytem', 11.5, 500, 'middle', .8)
sk = 'M190 %sV%s' % (f(yy(3)), f(yy(15.6)))
S.path(sk, stroke='bg', sw=3, sop=.5)
S.path(sk, stroke='cc', sw=1, sop=.55, dash='1.5 3')
for c in range(3, 16):
    d = 5 if c in (0, 3, 5, 10, 15) else 2.4
    S.path('M%s %sh%s' % (f(190 - d), f(yy(c)), f(2 * d)), stroke='cc', sw=1.3 if d > 3 else 1, sop=.8)
for c, t in ((15, '15 cm'), (10, '10 cm'), (5, '5 cm'), (3, '3 cm')):
    S.text(198, yy(c) + 4, t, 11.5, 500, op=.9)
S.text(157, yy(12.35), ['bańka', 'odbytnicy'], 14, 700, 'middle', lh=16)

kol(0, yy(14.55), 'zachyłek', ['przyodbytniczy'], (100, yy(13.6)))
kol(0, yy(11.6), 'otrzewna', ['pokrywa górną', '1/3 powierzchni', 'bocznych'], (105.5, yy(11.12)))
kol(0, yy(7.85), 'fałd środkowy', ['(Kohlrauscha)', '6–8 cm'], (131, yy(6.9)))
kol(0, yy(4.95), ['dźwigacz', 'odbytu'], None, (96, yy(3.85)))
kol(0, yy(2.55), ['zwieracz', 'odbytu', 'zewnętrzny'], ['głęboka,', 'środkowa,', 'podskórna'], (112, yy(1.05)), 'dol')
kol(1, yy(14.55), ['warstwa', 'podłużna'], None, (245.5, yy(14.0)))
kol(1, yy(12.3), ['warstwa', 'okrężna'], None, (252, yy(12.1)))
kol(1, yy(10.0), 'fałd górny', ['9–10 cm'], (232, yy(9.45) + 4))
kol(1, yy(5.75), 'fałd dolny', ['4–5 cm'], (253, yy(4.62) + 3))
kol(1, yy(2.55), ['zwieracz', 'odbytu', 'wewnętrzny'], ['gładki'], (225, yy(1.45)), 'dol')
kol(1, yy(-1.0), ['dół', 'kulszowo-', 'odbytniczy'], None, (292, yy(-.3)))
yb_ = 566
S.label(126, yb_, ['słupy', 'odbytnicze'], anchor='middle')
S.label(200, yb_, ['zatoki', 'odbytnicze'], anchor='middle')
S.label(273, yb_, ['pierścień', 'odbytniczy'], anchor='middle')
S.leader([(148, yb_ - 12), (sx(1, 1.9), yy(1.9))])
S.leader([(200, yb_ - 13), ((sx(3, 1.4) + sx(4, 1.4)) / 2 + .3, yy(1.36) + 1.5)])
S.leader([(258, yb_ - 12), (209, yy(.72))])
S.h = 588
S.zap(FINAL)
