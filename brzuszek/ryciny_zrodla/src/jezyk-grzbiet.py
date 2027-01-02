# Grzbiet języka z góry: relief całości liczony z mapy wysokości, brodawki i mieszki jako szczegół wektorowy
from _K6_wspolne import *
from _K6_wspolne import _dec, _al
import random
FINAL, NAP = 'final' in sys.argv, 'bez' not in sys.argv
S = Svg('jezyk-grzbiet', 474, 'Język widziany z góry: trzon z brodawkami, bruzda graniczna z otworem ślepym, nasada z migdałkiem językowym, dołki nagłośniowe i nagłośnia')
CX = 178
rnd = random.Random(7)


def lus(p):
    return (2 * CX - p[0], p[1])


def sym(L_, dz=None):
    """pełny obrys z lewej połowy (od góry do dołu), prawa minimalnie inna (dz – lista odchyłek)"""
    r = [lus(p) for p in L_]
    if dz:
        r = [(x + a, y + b) for (x, y), (a, b) in zip(r, dz)]
    return L_, r


# ================= KSZTAŁTY =================
# trzon: od końca ramienia bruzdy granicznej do wierzchołka
TL = [(113, 219), (108.5, 232), (107, 250), (109, 272), (110, 295), (113, 320), (117.5, 345), (124, 369), (134, 392), (148, 411), (164, 421)]
TR = [(243.5, 219), (247.5, 233), (249, 251), (247.5, 273), (246, 296), (243.5, 321), (238.5, 346), (231.5, 370), (221.5, 393), (207.5, 411), (192, 421)]
WAPEX = (178, 187)
BR = [(109.5, 224), (124, 215), (141, 206), (158, 197.5), (171, 190.5), WAPEX, (185, 190.5), (198, 197.5), (215, 206), (232, 215), (246.5, 224)]
_r = random.Random(21)
TL = [TL[0]] + [(x + _r.uniform(-.9, .9), y) for x, y in TL[1:-1]] + [TL[-1]]
TR = [TR[0]] + [(x + _r.uniform(-.9, .9), y) for x, y in TR[1:-1]] + [TR[-1]]
KR = lambda P_: [(x, y if y < 232 else 232 + (y - 232) * .935) for x, y in P_]
TL, TR = KR(TL), KR(TR)
TRZ = Polygon(cr_pts(TL + [(178, 411.5)] + TR[::-1] + BR[::-1][1:-1], 8, True)).buffer(0)
# nasada (z tyłu opada w głąb, bocznie przechodzi w ścianę)
NL = [(111, 218), (114, 200), (118, 182), (122, 162), (126, 144), (134, 130)]
NAS = Polygon(cr_pts(NL + [(147, 122.5), (162, 119.5), (178, 119), (194, 119.5), (209, 122.5)] + [lus(p) for p in NL[::-1]] + [(232, 212), (178, 185), (124, 212)], 8, True)).buffer(0)
# okolica nagłośni i ściana boczna – tło bez obrysu, wygaszane ku zewnątrz
SCI = Polygon(cr_pts([(112, 238), (101, 225), (88, 208), (77, 186), (72, 160), (74, 126), (70, 88), (78, 56), (120, 42), (178, 41), (236, 42), (278, 56), (286, 88), (286, 126), (284, 160), (279, 186), (268, 208), (255, 225), (244, 236), (178, 215)], 8, True)).buffer(0)
# nagłośnia: brzeg wolny (wygięty półksiężyc) i opadająca ku dołkom powierzchnia językowa
RIM = cr_pts([(125, 101), (128, 86), (136, 73), (148, 65), (161, 63.5), (171, 67), (178, 70), (185, 67), (195, 63.5), (208, 65), (220, 73), (228, 86), (231, 101)], 8)
EPI = Polygon(RIM + cr_pts([(231, 101), (222, 97), (210, 98.5), (196, 101.5), (178, 101), (160, 101.5), (146, 98.5), (134, 97), (125, 101)], 6)[1:-1]).buffer(0)
# migdałki podniebienne – za łukiem językowo-podniebiennym, wciśnięte między niego a nasadę
MIG = [Polygon(cr_pts([(94, 139), (104, 143), (111.5, 155), (115, 172), (114, 188), (109, 201), (101, 194), (93, 180), (88, 164), (87, 149)], 8, True)).buffer(0)]
MIG.append(Polygon([lus((x - .5, y - 2)) for x, y in MIG[0].exterior.coords]).buffer(0))
LUK = [(112, 231), (102, 217), (92.5, 199), (85.5, 180), (81, 160), (79, 138), (80, 116)]
LUT = [(119.5, 186), (120, 168), (114, 148), (103, 132), (92, 122)]

VAL = [(CX, 200.5, 6.6)]
for z in (-1, 1):
    for i, (d, r) in enumerate(((17.3, 6.2), (33, 6.0), (47.6, 5.5), (60.3, 4.9))):
        VAL.append((CX + z * (.872 * d + rnd.uniform(-.6, .6)), 200.5 + .5 * d + rnd.uniform(-.8, .8), r))

# mieszki językowe – ciasno, nieregularnie, płaskie
MIESZ = []
t = 0
strefa = NAS.buffer(-2.5).difference(LineString(BR).buffer(6)).difference(Point(178, 118).buffer(7))
while len(MIESZ) < 60 and t < 9000:
    t += 1
    x, y = rnd.uniform(112, 244), rnd.uniform(108, 215)
    r = rnd.uniform(4.6, 7.4) if t < 2500 else rnd.uniform(3.3, 4.8)
    if strefa.contains(Point(x, y)) and all(math.hypot(x - a, y - b) > (r + c) * .98 for a, b, c in MIESZ):
        MIESZ.append((x, y, r))

# ================= MAPA WYSOKOŚCI =================
hp = 1.1
gx, gy = np.meshgrid(np.arange(62, 295, hp), np.arange(36, 432, hp))


def rozmyj(A, n):
    for _ in range(n):
        A = (A + np.roll(A, 1, 0) + np.roll(A, -1, 0) + np.roll(A, 1, 1) + np.roll(A, -1, 1)) / 5
    return A


def wn(g):
    return odl(gx, gy, g.boundary) * np.where(shapely.contains_xy(g, gx, gy), 1, -1)


def kopula(D, R_, H):
    return H * np.sqrt(np.clip(1 - (1 - np.clip(D / R_, 0, 1)) ** 2, 0, 1))


Dj = wn(TRZ.union(NAS).buffer(.5))
Z = np.zeros(gx.shape)
ax = np.abs(gx - CX - 1.3 * np.sin(gy / 17) - .7 * np.sin(gy / 6.3 + 1))
# bruzda pośrodkowa: wyraźna rynienka, zanika przed wierzchołkiem
sm = np.clip((gy - 211) / 14, 0, 1) * np.clip((408 - gy) / 26, 0, 1)
Z -= 1.9 * np.exp(-(ax / 2.3) ** 2) * sm + 1.5 * np.exp(-(ax / 8) ** 2) * sm
# bruzda graniczna i otwór ślepy
db = odl(gx, gy, LineString(BR))
Z -= 3.4 * np.exp(-(db / 2.5) ** 2) * np.clip(Dj / 5, 0, 1)
Z -= 7 * np.exp(-((gx - 178) ** 2 / 9 + (gy - 187.5) ** 2 / 6.5))
for x, y, r in VAL:
    q = np.hypot(gx - x, gy - y)
    Z += np.where(q < r + 4, 1.7 * np.exp(-((q - r) / 1.7) ** 2) - 3.4 * np.exp(-((q - r * .66) / .95) ** 2) + 1.3 * np.clip(1 - (q / (r * .6)) ** 2, 0, 1), 0)
for x, y, r in MIESZ:
    q = np.hypot((gx - x), (gy - y) * 1.08)
    Z += np.where(q < r, 2.1 * np.sqrt(np.clip(1 - (q / r) ** 2.6, 0, 1)), 0) - 1.6 * np.exp(-(q / 1.1) ** 2)
# brodawki liściaste: karby na brzegach w tylnej części trzonu
LIS = []
for z in (0, 1):
    e = cr_pts(TR if z else TL, 10)
    for i in range(6):
        x, y = point_at(e, 11 + i * 6.3)
        LIS.append((x, y, -1 if z else 1))
G1 = rozmyj(Z, 2)
L1 = oswietl(G1, hp)
L1t = np.where(shapely.contains_xy(TRZ.buffer(.3), gx, gy), L1, .72)
L1n = np.where(shapely.contains_xy(NAS.buffer(1.5).difference(TRZ), gx, gy), L1, .72)
# ściana boczna: łuki, dół migdałka, migdałek
Zs = np.zeros(gx.shape)
KRY = []
for z in (0, 1):
    m = (lambda P_: [lus(p) for p in P_]) if z else (lambda P_: P_)
    dm = wn(MIG[z])
    Zs -= 7 * np.exp(-(np.clip(-dm, 0, 99) / 4.5) ** 2)
    Zs += kopula(dm, 8, 8.5)
    r2 = random.Random(5 + z)
    K_ = []
    KRY.append(K_)
    for _ in range(4000):
        x, y = r2.uniform(MIG[z].bounds[0], MIG[z].bounds[2]), r2.uniform(MIG[z].bounds[1], MIG[z].bounds[3])
        if len(K_) < 11 and MIG[z].buffer(-3).contains(Point(x, y)) and all(math.hypot(x - a, y - b) > 6.2 for a, b in K_):
            K_.append((x, y))
            q = np.hypot(gx - x, gy - y)
            Zs += .9 * np.exp(-((q - 3.0) / 1.5) ** 2) - 3.0 * np.exp(-(q / 1.2) ** 2)
    dl = odl(gx, gy, LineString(cr_pts(m(LUK), 8)))
    Zs = np.maximum(Zs, 9.5 - .10 * dl ** 2)                # łuk językowo-podniebienny zasłania brzeg migdałka
    dt = odl(gx, gy, LineString(cr_pts(m(LUT), 8)))
    Zs += 3.6 * np.exp(-(dt / 3.6) ** 2)
# dołki nagłośniowe między trzema fałdami
DOLKI = [(133, 101), (142, 100), (153, 101), (165, 101), (172, 103.5), (172.5, 112), (170, 121), (163, 124), (151, 122.5), (140, 119), (132, 112)]
for z in (0, 1):
    dq = wn(Polygon(cr_pts([lus(p) for p in DOLKI] if z else DOLKI, 8, True)).buffer(0))
    Zs -= 8.5 * (1 / (1 + np.exp(-(dq - 1) / 2.2)))
Zs += 7 * np.exp(-((gx - CX - .8 * np.sin(gy / 6)) / 3.4) ** 2) * np.clip((gy - 95) / 7, 0, 1) * np.clip((128 - gy) / 9, 0, 1)
FB = [(128, 98), (123, 108), (120, 120), (118, 134)]
for z in (0, 1):
    dl = odl(gx, gy, LineString(cr_pts([lus(p) for p in FB] if z else FB, 8)))
    Zs += 6 * np.exp(-(dl / 3.6) ** 2)
de = wn(EPI)
dr = odl(gx, gy, LineString(RIM))
Ze = 7 - .36 * np.clip(dr, 0, 60) + 2.4 * np.exp(-(dr / 2.6) ** 2) + 1.2 * np.exp(-((gx - CX) / 9) ** 2) * np.clip((gy - 70) / 14, 0, 1)
Zs = np.where(de > 0, Ze * (1 - np.clip((gy - 82) / 20, 0, 1)) + np.maximum(Ze, Zs) * np.clip((gy - 82) / 20, 0, 1), Zs)
G2 = rozmyj(Zs, 4)
L2 = oswietl(G2, hp)
L2 = np.where(shapely.contains_xy(SCI.buffer(.4), gx, gy), L2, .72)

# ================= RYSUNEK =================
DX = 4
S.g('transform="translate(%d 0)"' % DX)
def W_(pts):
    return Polygon(cr_pts(pts, 8, True)).buffer(0)


def dd_(g, tol=.15):
    return polyline(_dec(list(g.exterior.coords), tol)) + 'Z'


def pas_(LL, lista, tol=.5, minp=6):
    for p, kol, op in lista:
        jasny = kol == 'bg'
        A = warstwica(LL if jasny else -LL, p if jasny else -p, gx[0, 0], gy[0, 0], hp)
        out = []
        for r in A:
            if abs(Polygon(r).area) < minp:
                continue
            c = list(LineString(r + [r[0]]).simplify(tol).coords)[:-1]
            if len(c) > 3:
                out.append(polyline(c) + 'Z')
        if out:
            S.path(''.join(out), fill=kol, fop=_al(op), attrs='fill-rule="evenodd"')


CIE = [(.645, 'musc', .15), (.57, 'musc', .17), (.48, 'musc', .19), (.37, 'musc', .2), (.24, 'cc', .13), (.08, 'cc', .13)]
JAS = [(.79, 'bg', .22), (.86, 'bg', .28), (.93, 'bg', .4)]
# --- okolica nagłośni i ściana ---
KL = [(111.5, 236.5), (101, 225), (88, 208), (77, 186), (72.6, 168)]
_kl = cr_pts(KL, 8)
_out = Polygon(_kl + [(50, 168), (50, 280), (111.5, 280)]).buffer(0)
_sc = SCI.union(box(100, 150, 256, 236)).difference(_out).difference(Polygon([lus(p) for p in _out.exterior.coords]))
S.add('<g %s>' % S.clip('sci', dd_(_sc.buffer(0) if _sc.geom_type == 'Polygon' else max(_sc.geoms, key=lambda q: q.area))))
S.path(dd_(SCI), fill='soft')
S.path(dd_(SCI), fill='musc', fop=.42)
miekki(S, affinity.translate(EPI.buffer(2), 1.5, -3), 'musc', .62, 5)
miekki(S, affinity.translate(EPI, 1.5, -1), 'cc', .2, 3.5)
S.path(dd_(EPI), fill='bg')
S.path(dd_(EPI), fill=S.lingrad('ep', 0, 62, 0, 104, [(0, 'bone', 1), (.6, 'bone', .9), (1, 'bone', .35)], 'userSpaceOnUse'))
S.path(dd_(EPI), fill=S.lingrad('ep2', 0, 70, 0, 104, [(0, 'musc', .06), (1, 'musc', .5)], 'userSpaceOnUse'))
for m in MIG:
    S.path(dd_(m), fill='bg', fop=.4)
    S.path(dd_(m), fill='musc', fop=.1)
# nasada bez ostrej granicy z boku i u góry
miekki(S, NAS, 'musc', .5, 3.2)
pas_(L2, CIE + JAS)
# głębia dołków nagłośniowych
for z in (0, 1):
    q = W_([lus(p) for p in DOLKI] if z else DOLKI)
    miekki(S, q.buffer(-1), 'musc', .5, 3)
    miekki(S, q.intersection(box(0, 0, 400, 114)).buffer(-1.5), 'cc', .2, 3.4)
for z in (0, 1):
    for x, y in KRY[z]:
        S.circle(x, y, 1.05, fill='cc', fop=.55)
S.eg()
# wygaszenie ku zewnątrz (z prawej strony rysunku wcześniej – podpisany jest lewy łuk i migdałek)
S.path('M60 130h62v110h-62z', fill=S.lingrad('fl', 73, 0, 97, 0, [(0, 'bg', 1), (.5, 'bg', .45), (1, 'bg', 0)], 'userSpaceOnUse'), attrs='shape-rendering="crispEdges"')
S.path('M230 130h66v110h-66z', fill=S.lingrad('fp', 282, 0, 248, 0, [(0, 'bg', 1), (.3, 'bg', .92), (.6, 'bg', .4), (1, 'bg', 0)], 'userSpaceOnUse'), attrs='shape-rendering="crispEdges"')
S.path('M60 30H178V130H60Z', fill=S.radgrad('frl', CX, 130, 105, [(0, 'bg', 0), (.77, 'bg', 0), (.885, 'bg', .45), (1, 'bg', 1)], units='userSpaceOnUse'), attrs='shape-rendering="crispEdges"')
S.path('M178 30H296V130H178Z', fill=S.radgrad('frp', CX, 130, 104, [(0, 'bg', 0), (.67, 'bg', 0), (.804, 'bg', .4), (.902, 'bg', .92), (1, 'bg', 1)], units='userSpaceOnUse'), attrs='shape-rendering="crispEdges"')
S.rect(60, 34, 236, 40, fill=S.lingrad('fg', 0, 44, 0, 68, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
# przestrzeń za nagłośnią i jej wolny brzeg
S.path(smooth(_dec(offset_poly(RIM, 1.7), .2)), stroke=S.lingrad('kb', 0, 80, 0, 100, [(0, 'bg', .95), (1, 'bg', 0)], 'userSpaceOnUse'), sw=3.2)
S.path(smooth(_dec(offset_poly(RIM, 1.7), .2)), stroke=S.lingrad('kc', 0, 80, 0, 100, [(0, 'bone', .7), (1, 'bone', 0)], 'userSpaceOnUse'), sw=3.2)
S.path(smooth(_dec(RIM, .2)), stroke=S.lingrad('kn', 0, 80, 0, 102, [(0, 'cc', 1), (1, 'cc', 0)], 'userSpaceOnUse'), sw=1.7)
S.path(smooth(_dec(offset_poly(RIM, 3.7)[8:-8], .2)), stroke='cc', sw=.9, sop=.3)
# przednia krawędź łuku językowo-podniebiennego
gk = S.lingrad('gk', 0, 238, 0, 176, [(0, 'cc', 1), (.5, 'cc', .8), (1, 'cc', 0)], 'userSpaceOnUse')
S.path(smooth(KL), stroke=gk, sw=1.7)
S.path(smooth([lus(p) for p in KL[:4]]), stroke=S.lingrad('gk2', 0, 238, 0, 198, [(0, 'cc', 1), (.4, 'cc', .7), (1, 'cc', 0)], 'userSpaceOnUse'), sw=1.7)
# --- nasada: ciemniejsza w głębi, mieszki ---
pas_(L1n, CIE + JAS)
miekki(S, NAS.intersection(box(0, 124, 400, 144)), 'cc', .13, 7)
S.path(''.join('M%s %sh0' % (f(x), f(y)) for x, y, r in MIESZ), stroke='cc', sw=1.7, sop=.55)
# --- trzon ---
ut = uzyj(S, 'trz', dd_(TRZ, .1))
cien_rzucony(S, ut, 2.6, 4.2, 2.6, .2)
ut(fill='bg')
ut(fill='soft', fop=.95)
ut(fill='musc', fop=.05)
S.add('<g %s>' % ut.clip)
miekka_linia(S, ut.h, 'musc', 36, 10, .56, '-7 -8')
miekka_linia(S, ut.h, 'bg', 22, 8, .7, '8 10')
miekka_linia(S, ut.h, 'cc', 9, 5.5, .3, '-2.5 -3')
pasmo(S, [(143, 256), (138, 300), (143, 340), (155, 380)], 15, 'bg', .4, 5)
pasmo(S, [(206, 246), (212, 290), (206, 332), (196, 368)], 13, 'bg', .28, 5)
S.eg()
pas_(L1t, CIE + JAS)
# bruzda graniczna i otwór ślepy
for i in (0, 1):
    q = BR[:6] if i == 0 else BR[5:]
    pasmo(S, q, 5, 'cc', .3, 1.2)
S.ellipse(178, 187.3, 4.4, 3.3, fill='cc', fop=.25)
S.ellipse(178, 187.3, 3.1, 2.2, fill='cc', fop=.85)
# brodawki nitkowate: gęste i długie przy brodawkach okolonych, ku przodowi drobniejsze
pole_n = TRZ.buffer(-3).difference(unary_union([Point(x, y).buffer(r + 3.4) for x, y, r in VAL])).difference(LineString(BR).buffer(4))
SI = {}
DN, DJ = [], []
yy = 200
while yy < 422:
    q = min(1, max(0, (yy - 215) / 190))
    kx, ky = 4.3 + 1.6 * q, 4.4 + 2.1 * q
    xx = 108 + rnd.uniform(0, kx)
    while xx < 250:
        x, y = xx + rnd.uniform(-1.3, 1.3), yy + rnd.uniform(-1.5, 1.5)
        if pole_n.contains(Point(x, y)) and abs(x - CX) > 2.6:
            dv = max(0, 1 - (y - 214 - .57 * abs(x - CX)) / 45)
            l = (1.7 + 2.1 * min(1, dv)) * rnd.uniform(.8, 1.2)
            sk = (x - CX) * .010 * l
            DN.append('M%s %sl%s %s' % (f(x), f(y), f(sk), f(l)))
            if rnd.random() < .5:
                DJ.append('M%s %sl%s %s' % (f(x + 1.1), f(y - .2), f(sk), f(l)))
        xx += kx
    yy += ky
S.path(''.join(DJ), stroke='bg', sw=1.2, sop=.8)
S.path(''.join(DN), stroke='musc', sw=.9, sop=.75)
S.path(''.join(DN[::3]), stroke='cc', sw=.8, sop=.3)
# brodawki liściaste
S.add('<g %s>' % ut.clip)
for x, y, z in LIS:
    e = [(x - z * .6, y - 2.6), (x + z * 4, y - 2.4), (x + z * 8.5, y - .7), (x + z * 9.3, y + .4), (x + z * 4.6, y + .9), (x - z * .6, y + 1.8)]
    S.path(smooth(e, True), fill='bg')
    S.path(smooth(e, True), fill='musc', fop=.75)
    S.path(smooth([(x + z * .4, y - 1.7), (x + z * 4, y - 1.5), (x + z * 7.4, y - .4)]), stroke='bg', sw=1.1, sop=.6)
    S.path(smooth([(x - z * .6, y + 2.2), (x + z * 4.6, y + 1.7), (x + z * 9.8, y + .9)]), stroke='cc', sw=1, sop=.5)
S.eg()
KT = cr_pts(TL + [(178, 411.5)] + TR[::-1], 8)[2:-2]
S.path(polyline(_dec(KT, .1)), stroke='cc', sw=1.9)
# brodawki grzybowate: głównie koniec i brzegi
GRZ = []
br_ = TRZ.buffer(-5.5).difference(TRZ.buffer(-17)).intersection(box(100, 282, 260, 430)).union(TRZ.buffer(-5.5).intersection(box(100, 374, 260, 430)))
sr_ = TRZ.buffer(-24).intersection(box(100, 262, 260, 374))
for pole_, n, od in ((br_, 27, 11), (sr_, 6, 26)):
    k = 0
    for _ in range(9000):
        x, y = rnd.uniform(105, 250), rnd.uniform(255, 420)
        if k < n and pole_.contains(Point(x, y)) and abs(x - CX) > 6 and all(math.hypot(x - a, y - b) > od for a, b, c in GRZ):
            GRZ.append((x, y, rnd.uniform(1.9, 2.6)))
            k += 1
_od = LineString([(316, 376), (178.6, 364)])
GRZ = [q for q in GRZ if _od.distance(Point(q[0], q[1])) > 4.5]
for x, y, r in GRZ:
    S.circle(x + .7, y + 1.1, r + .3, fill='cc', fop=.28)
S.path(''.join('M%s %sh0' % (f(x), f(y)) for x, y, r in GRZ), stroke='cc', sw=5.2, sop=.6)
S.path(''.join('M%s %sh0' % (f(x), f(y)) for x, y, r in GRZ), stroke='art', sw=4.2)
S.path(''.join('M%s %sh0' % (f(x - .7), f(y - .7)) for x, y, r in GRZ), stroke='bg', sw=1.3, sop=.85)
S.eg()
print('mieszki', len(MIESZ), 'grzybowate', len(GRZ), 'nitkowate', len(DN))

if not NAP:
    zapis(S)
    sys.exit()


# ================= PODPISY =================
def L_(x, y, linie, cel, anchor='start', sub=None, k=0, size=12.5, z=None, r=2):
    """k – od którego wiersza odchodzi odnośnik; z – punkt pośredni"""
    S.label(x, y, linie, sub, anchor=anchor, size=size)
    w = szer(linie[k], size, 650) * .89
    x0 = x + w + 4 if anchor == 'start' else x - w - 4
    S.leader([(x0, y + k * size * 1.2 - 4.2)] + ([z] if z else []) + [(cel[0] + DX, cel[1])], r=r, dot=r > 0)


S.text(8, 18, 'Język widziany z góry', 14, 700)
S.text(372, 17, 'tył u góry, wierzchołek u dołu', 11.5, 500, 'end', .8)
L_(8, 49, ['nagłośnia'], (139, 72.5))
L_(8, 76, ['fałd językowo-', '-nagłośniowy', 'boczny'], (122.6, 109), k=1)
L_(8, 127, ['dołek', 'nagłośniowy'], (152, 113), k=0)
L_(8, 166, ['migdałek', 'podniebienny'], (102, 172))
L_(8, 213, ['łuk językowo-', '-podniebienny'], (91, 205))
L_(8, 254, ['brodawki', 'liściaste'], (LIS[2][0] + 4, LIS[2][1]))
L_(8, 306, ['brodawki', 'nitkowate'], (145, 316))
L_(8, 384, ['wierzchołek', '(koniec)'], (150, 399.5))
XR = 349
L_(XR, 49, ['fałd językowo-', '-nagłośniowy', 'pośrodkowy'], (179.5, 111), 'end', k=1)
L_(XR, 106, ['migdałek', 'językowy'], (223, 157), 'end', sub=['mieszki'])
L_(XR, 170, ['otwór ślepy'], (179.5, 187), 'end', z=(262, 176))
L_(XR, 196, ['bruzda', 'graniczna'], (222, 209.5), 'end')
L_(XR, 236, ['brodawki', 'okolone'], (VAL[7][0], VAL[7][1]), 'end', sub=['7–12'])
L_(XR, 290, ['brzeg', 'boczny'], (246.5, 292), 'end')
G_ = min((q for q in GRZ if q[0] > 215), key=lambda q: abs(q[1] - 346))
L_(XR, 334, ['brodawki', 'grzybowate'], (G_[0] + 1.2, G_[1] - .2), 'end', r=0)
S.circle(G_[0] + DX, G_[1], 1.25, fill='cc')
L_(XR, 380, ['bruzda', 'pośrodkowa'], (178.6, 364), 'end')
# klamry: nasada i trzon
for y0, y1 in ((112, 203), (208, 411)):
    S.path(bracket_v(360, y0, y1, 'right', 6), stroke='cc', sw=1.4, sop=.8)
S.text(375, 157.5, 'nasada ok. 1/3', 11.5, 650, 'middle', rot=-90)
S.text(375, 309.5, 'trzon ok. 2/3', 11.5, 650, 'middle', rot=-90)
S.h = 424
zapis(S, FINAL)
