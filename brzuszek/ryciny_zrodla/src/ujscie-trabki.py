"""ujscie-trabki: boczna ściana części nosowej gardła od środka (przekrój pośrodkowy, przód po lewej); 53 jednostki = 1 cm.
Rzeźba ściany liczona z pola wysokości Z (wał, wargi, fałdy, zachyłek, lej ujścia) -> światło z lewej-góry + zacienienie wgłębień."""
from _T16_wspolne import *
from _T16_wspolne import _dec, _al, _res
H = 616
S = Svg('ujscie-trabki', H, 'Boczna ściana części nosowej gardła od środka: ujście gardłowe trąbki słuchowej, warga przednia, wał trąbkowy, fałd dźwigacza i zachyłek gardłowy')

# ------------------------------------------------------------------ geometria
NOS_G = [(14, 92), (50, 88), (78, 93), (97, 105), (112, 117)]
SKL = [(112, 117), (128, 117), (150, 111.4), (182, 110), (208, 117), (233, 131), (256, 150), (275, 173), (289, 199), (298, 228), (303, 260), (304, 295), (303, 330), (301, 370), (299, 410), (297, 458)]
CHO = [(112, 122), (115, 145), (116, 180), (115, 220), (113, 252), (110, 278)]
N_P = [(110, 278), (130, 279), (152, 287), (172, 305), (187, 330), (196, 360), (200, 390), (199.4, 415), (195.6, 432), (190.6, 440.5)]
U_P = [(190.6, 440.5), (185.4, 435), (181, 415), (174.4, 388), (163.6, 362), (148, 339), (130, 322.6), (108, 309)]
WAL = [(160, 193), (168.5, 181), (184, 174.6), (200, 180), (211, 195), (217, 217), (220.4, 245), (224, 276), (228.4, 310), (233, 350), (236.6, 390), (239, 432)]
WP = [(163, 190), (154, 197.6), (148, 211), (145, 228), (141, 246), (136.6, 262), (131, 278)]
DZW = [(171.6, 239), (175, 251), (176, 266), (174, 282), (169, 300)]
UJ = [(172.6, 196.6), (177, 201), (182, 211.6), (186.4, 223.4), (187.6, 229.4), (184.4, 231), (178.4, 227.6), (172, 226), (166, 227.6), (161.4, 230), (159.4, 227), (161.6, 219), (165.6, 207.6), (169, 198.6)]
ZACH = [(212, 126), (229, 144), (241, 169), (248, 199), (252, 232), (255, 264), (258, 300), (261, 340), (262, 384)]
# układ książki -> rysunek: 53 jednostki na 1 cm, nozdrza tylne x = 100, podniebienie y = 292
KS = 1.1
def U(P_):
    return [(100 + (x - 112) * KS, 292 + (y - 278) * (KS if y < 278 else KS * .87)) for x, y in P_]
NOS_G, SKL, CHO, N_P, U_P, WAL, WP, DZW, UJ, ZACH = (U(q) for q in (NOS_G, SKL, CHO, N_P, U_P, WAL, WP, DZW, UJ, ZACH))
NOS_G[0] = (4, NOS_G[0][1])

R = Relief(0, 78, 318, 492, 1.0)
X, Y = R.gx, R.gy
ti = lambda *q: (lambda t: float(np.interp(t, *zip(*q))))
Zw = grzbiet(R, WAL, ti((0, 9), (.1, 18), (.36, 20), (.48, 14), (.62, 8.5), (.8, 4.6), (1, 0)), ti((0, 10), (.1, 16), (.3, 17), (.45, 12.4), (.7, 9), (1, 8)), plaski=2.5)
Zp = grzbiet(R, WP, ti((0, 9), (.25, 8.6), (.45, 6), (.75, 3.2), (1, 0)), ti((0, 8), (.3, 7.6), (.6, 5.6), (1, 4.4)), plaski=2.4)
Zd = grzbiet(R, DZW, ti((0, 10), (.4, 12), (.8, 9), (1, 6)), ti((0, 11.5), (.5, 14), (1, 17)), plaski=3)
Zz = grzbiet(R, ZACH, ti((0, 10), (.16, 24), (.44, 25), (.6, 16), (.78, 6), (1, 0)), ti((0, 10), (.25, 16), (.6, 16), (1, 13)), plaski=2.2)
SC = LineString(cr_pts(SKL, 8))
dl = R.odl(SC)
dp = R.odl(LineString(cr_pts([(-10, 292)] + N_P, 8)))
Zs = 16 * np.exp(-dl / 14) + 9 * np.exp(-dp / 10)
Z = smax([Zw, Zp, Zd, np.zeros(Zw.shape)], 1.6) - Zz + Zs
# migdałek gardłowy: listewki przechodzące na ścianę boczną
_c = resample(cr_pts(SKL, 10), 1)
_i = lambda x=None, y=None: min(range(len(_c)), key=lambda i: (abs(_c[i][0] - x) + (_c[i][1] > 210) * 99) if x else (abs(_c[i][1] - y) + (_c[i][0] < 200) * 99))
I0, I1 = _i(x=212), _i(y=236)
MG = _c[I0:I1]
GR = [0, .115, .25, .365, .50, .62, .76, .875, 1]        # bruzdki (położenie wzdłuż migdałka)
def listewka(t):
    for a, b in zip(GR, GR[1:]):
        if a <= t <= b:
            return math.sin(math.pi * (t - a) / (b - a)) ** .6
    return 0
WYS = lambda t: 20 * math.sin(math.pi * min(1, max(0, t))) ** .5
_LS = LineString(MG)
_s = shapely.line_locate_point(_LS, shapely.points(X, Y)) / _LS.length
_d = R.odl(_LS)
_o = np.interp(_s, np.linspace(0, 1, 400), [listewka(q) * WYS(q) / 20 for q in np.linspace(0, 1, 400)])
MGM = np.clip((58 - _d) / 34, 0, 1) * np.interp(_s, [0, .06, .94, 1], [0, 1, 1, 0])
Z = Z + 5.2 * _o * MGM
uj = Wg(UJ)
wn = np.clip(R.wn(uj.buffer(2)), 0, 9) / 9
R.Z = Z - 26 * wn * wn * (3 - 2 * wn)
Zg = rozmyj(R.Z, 5)
L = oswietl(Zg, R.h)
from _T10_wspolne import rozmyj as gauss
AO = np.clip(gauss(R.Z, 15) - rozmyj(R.Z, 4), -4, 14)
J = gauss(L, 1.3) - .024 * AO                    # jasność: światło + zacienienie wgłębień (płasko = .596)

# ------------------------------------------------------------------ podstawa czaszki
def podstawa():
    dol = NOS_G[:-1] + SKL[:10]
    c = cr_pts(dol, 6)
    sl = offset_poly(c, -8.6)
    kr = cr_pts([(-20, 52), (60, 44), (150, 42), (222, 56), (290, 98), (336, 160), (362, 236)], 8)      # tu kość już zgaszona
    b = Polygon(sl + kr[::-1]).buffer(0)
    zat = Wg([(78, 72), (98, 65), (124, 66), (144, 72), (152, 81), (140, 88), (120, 91), (98, 90), (82, 83)])
    S.path(gl(b, 9), fill='bg')
    S.path(gl(b, 9), fill='bone')
    gabka(S, b.difference(zat.buffer(3)), 8.6, 2.5, 5, .3, 3)
    S.path(polyline(_dec(sl, .15)), stroke='yel', sw=14, sop=.1)
    wneka(S, gl(zat, 8), 'zk', [('musc', .32)], .8, kontur=1.2)
    miekka_linia(S, polyline(_dec(kr, .4)), 'bg', 44, 11, 1, n=7)
    miekka_linia(S, 'M322 250L372 226', 'bg', 24, 8, 1, n=6)


def tylna():
    """błona śluzowa sklepienia i ściany tylnej w przekroju; niżej za nią mięśniówka i luźna tkanka"""
    a = [q for q in cr_pts(SKL[7:], 6)]
    for w, o in ((38, .16), (30, .2), (22, .3)):
        S.path(polyline(_dec(offset_poly(a, -4)[8:], .3)), stroke='soft3', sw=w, sop=o, cap='butt')
    m = offset_poly(a, -8)
    z = [(p[0] + n_[0] * 0 - (q[0] - p[0]) * 0, p[1]) for p, q, n_ in zip(m, m, m)]
    g = [min(1, i / 26) * 7.4 for i in range(len(a))]
    nn = normals(a)
    z = [(p[0] - n_[0] * k, p[1] - n_[1] * k) for p, n_, k in zip(m, nn, g)]
    d = polyline(_dec(m, .1) + _dec(z, .1)[::-1]) + 'Z'
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.86)
    S.path(polyline(_dec(z, .1)), stroke='cc', sw=1, sop=.6)
    c = cr_pts(NOS_G[:-1] + SKL, 6)
    sl = offset_poly(c, -8.6)
    d = polyline(_dec(c, .1) + _dec(sl, .1)[::-1]) + 'Z'
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.55)
    S.path(polyline(_dec(sl, .1)), stroke='cc', sw=1, sop=.6)


def kregi_tlo():
    """łuk przedni kręgu szczytowego i kręg obrotowy z zębem – sam blady zarys"""
    S.g('style="opacity:.5"')
    for P_ in ([(331, 262), (338, 258), (344, 265), (345, 282), (341, 297), (333, 300), (328, 290), (327, 274)],
               [(353, 246), (361, 238), (370, 238), (378, 246), (381, 270), (380, 300), (386, 330), (388, 380), (389, 480), (334, 480), (336, 430), (336, 376), (340, 344), (350, 316), (354, 290), (352, 264)]):
        d = d_c(P_)
        S.path(d, fill='bone', fop=.75)
        S.path(d, stroke='cc', sw=1.2, sop=.45)
    S.eg()


def malzowiny():
    sr = U([(-10, 118), (34, 117), (60, 124), (84, 138), (97, 151), (100, 160), (93, 166), (76, 166), (50, 162), (28, 160), (-10, 160)])
    do = U([(-10, 184), (34, 183), (60, 187), (84, 195), (99, 206), (104.6, 216.6), (102, 228), (90, 236.6), (68, 242), (40, 243), (-10, 242)])
    for pts, nm in ((sr, 'ms'), (do, 'md')):
        d = d_c(pts)
        g = poly(pts)
        miekki(S, affinity.translate(g, 1.5, 7), 'cc', .3, 5, 5, .5)
        bryla(S, d, nm, [('musc', .36)], .62, 1.6, 0, swiatlo=.85)
        S.path(smooth([(p[0], p[1] + 10) for p in pts[1:5]]), stroke='bg', sw=7, sop=.28)
        S.path(smooth([(p[0], p[1] + 10) for p in pts[1:5]]), stroke='bg', sw=2.6, sop=.4)


GRUD = []


def sciana_boczna():
    d = dseg(NOS_G[:-1] + SKL, [SKL[-1], (108, SKL[-1][1]), (96, 326)], [(96, 326), (4, 326)])
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.40)
    w_srodku(S, d, 'sb')
    SW_ = pg(NOS_G[:-1] + SKL, [SKL[-1], (150, 470), (100, 330), (4, 296)]).buffer(1.5)
    M = shapely.contains_xy(SW_, X, Y)
    pas_sw(S, R, np.where(M, J, .6), [(.55, 'musc', .12), (.49, 'musc', .16), (.42, 'musc', .18), (.35, 'cc', .09), (.27, 'cc', .10), (.18, 'cc', .12), (.08, 'cc', .13), (-.04, 'cc', .14)],
           [(.645, 'bg', .13), (.69, 'bg', .15), (.735, 'bg', .17), (.78, 'bg', .2), (.83, 'bg', .24), (.88, 'bg', .3)], tol=.85, minp=20)
    S.path(smooth(NOS_G[:-1] + SKL), stroke='cc', sw=9, sop=.07, attrs='transform="translate(-1 2)"')
    # błona śluzowa nad migdałkiem – ten sam kolor co migdałek w przekroju
    miekki(S, LineString(MG[14:-14]).buffer(27).intersection(poly(SKL + [(110, 480)]).buffer(2)), 'soft4', .5, 9, 7, .5)
    # migdałek trąbkowy: pole na wale, gładkie, z prześwitującymi grudkami
    MT = Wg(U([(188, 168), (204, 169), (219, 181), (227, 203), (230, 229), (225.6, 236), (218.6, 224), (212.6, 204), (203, 188.6), (191, 180)]))
    miekki(S, MT, 'soft4', .95, 3.4, 6, .3)
    miekki(S, MT.buffer(-3), 'mix', .16, 3.4, 5, .3)
    rnd, D = random.Random(4), ''
    for _ in range(300):
        x, y = rnd.uniform(*MT.bounds[::2]), rnd.uniform(*MT.bounds[1::2])
        if MT.buffer(-2.6).contains(Point(x, y)) and all(math.hypot(x - a, y - b) > 6.2 for a, b in GRUD):
            GRUD.append((x, y))
    S.path(''.join('M%.1f %.1fh.01' % q for q in GRUD), stroke='mix', sw=4, sop=.16)
    S.path(''.join('M%.1f %.1fh.01' % (x - .5, y - .6) for x, y in GRUD), stroke='bg', sw=2.6, sop=.5)
    malzowiny()
    S.eg()


def ujscie():
    d = d_c(UJ)
    S.path(d, fill='musc')
    S.path(d, fill='cc', fop=.45)
    w_srodku(S, d, 'uj')
    S.path(d, stroke='bg', sw=5, sop=.22, attrs='transform="translate(-1.4 -1.4)"')
    miekki(S, affinity.translate(affinity.scale(uj, .62, .62), 1.6, -2.4), 'cc', .55, 3, 5)
    S.eg()
    S.path(d, stroke='cc', sw=1.7)


def kontury():
    """linia zakrywania: tylny brzeg wału przechodzący w fałd trąbkowo-gardłowy"""
    tyl = cr_pts(U([(170, 162), (186, 158.6), (206, 163.6), (221.6, 180), (230.6, 206), (233.4, 236), (235, 270), (237.6, 306), (240, 344), (242, 376)]), 8)
    a, b = tyl[0], tyl[-1]
    S.path(smooth(tyl[::4] + [b]), stroke=S.lingrad('kw', a[0], a[1], b[0], b[1], [(0, 'cc', 0), (.12, 'cc', .85), (.45, 'cc', .7), (1, 'cc', 0)], 'userSpaceOnUse'), sw=1.5)


def podniebienie_():
    """podniebienie twarde (kość) i miękkie jako jedna całość w przekroju"""
    g0, d0 = [(-6, 292), (40, 292), (84, 292)], [(84, 327.4), (40, 328.6), (-6, 329)]
    n0, u0 = g0 + N_P, U_P + d0
    d = dseg(n0, u0)
    n, u = _res(N_P, 15), _res(U_P[::-1], 15)
    lin = lambda w: [(a[0] * w + b[0] * (1 - w), a[1] * w + b[1] * (1 - w)) for a, b in zip(n, u)]
    K_ = [(-6, 297), (40, 297), (76, 296.8), (96, 297), (104, 300.4), (107, 306.4), (103, 313), (90, 316.4), (60, 317.4), (-6, 317.6)]

    def tex():
        S.path(smooth(lin(.64)[:-1]), stroke='musc', sw=14, sop=.55)
        S.path(''.join(smooth(lin(w)[:-1]) for w in (.5, .57, .64, .71, .78)), stroke='cc', sw=.8, sop=.3)
        S.path(''.join(smooth(lin(w)[:-1]) for w in (.535, .675, .745)), stroke='bg', sw=1, sop=.4)
        rnd = random.Random(5)
        D = ''
        gg, nn = _res(U_P[::-1], 36), _res(N_P, 36)
        for w in (.13, .25, .36):
            for i in range(0, 32):
                a, b, ww = nn[i], gg[i], w + rnd.uniform(-.03, .03)
                D += 'M%.1f %.1fh.01' % (a[0] * ww + b[0] * (1 - ww) + rnd.uniform(-1, 1), a[1] * ww + b[1] * (1 - ww) + rnd.uniform(-1, 1))
        S.path(D, stroke='yel', sw=4.4, sop=.4)
        S.path(D, stroke='soft3', sw=2.7, sop=.9)
    bryla(S, d, 'pm', [('musc', .5)], .45, 0, .16, tex)
    kosc_(S, d_c(K_), 'pt', poly(K_), 2.2, 3, 1.4)
    S.path(dseg(n0, u0, closed=False), stroke='cc', sw=1.9)


def rys_migdalek():
    n = len(MG)
    N = normals(MG)
    P_ = []
    for j, p in enumerate(MG):
        t = j / (n - 1)
        h = WYS(t) * (.66 + .34 * listewka(t))
        P_.append((p[0] + N[j][0] * h, p[1] + N[j][1] * h))
    g = Polygon(MG + P_[::-1]).buffer(0)
    d = polyline(_dec(MG, .1)) + 'L' + polyline(_dec(P_, .12)[::-1])[1:] + 'Z'

    def tex():
        rnd = random.Random(2)
        D = ''
        gg = g.buffer(-3)
        for _ in range(420):
            x, y = rnd.uniform(*g.bounds[::2]), rnd.uniform(*g.bounds[1::2])
            if gg.contains(Point(x, y)):
                D += 'M%.0f %.0fh.01' % (x, y)
        S.path(D, stroke='mix', sw=2.4, sop=.13)
    bryla(S, d, 'mg', [('soft4', 1), ('mix', .2)], .6, 1.6, .12, tex, cien='mix')
    D = ''
    for t in GR[1:-1]:
        i = int(t * (n - 1))
        p, q, h = MG[i], N[i], WYS(t)
        D += 'M%.1f %.1fL%.1f %.1f' % (p[0] + q[0] * h * .66, p[1] + q[1] * h * .66, p[0] + q[0] * h * .34, p[1] + q[1] * h * .34)
    S.path(D, stroke='cc', sw=1.1, sop=.65)


ma = maska(S, 'ml', 0, 30, 380, 470, 6, 0, 60, 0, [(0, 0), (1, 1)])
mb = maska(S, 'mb', 0, 30, 380, 470, 0, 428, 0, 466, [(0, 1), (1, 0)])
S.add('<g %s>' % mb)
kregi_tlo()
S.add('<g %s>' % ma)
podstawa()
tylna()
sciana_boczna()
S.rect(60, 319, 120, 170, fill=S.lingrad('uo', 110, 0, 176, 0, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
kontury()
ujscie()
S.path(smooth(NOS_G[:-1] + SKL), stroke='cc', sw=2)
rys_migdalek()
podniebienie_()
S.eg()
S.eg()


# ------------------------------------------------------------------ odpowiedź: trzy ograniczenia (łuki przy brzegu ujścia)
def odcinek(ring, a, b):
    """fragment pierścienia między punktami najbliższymi a i b (zgodnie z kierunkiem pierścienia)"""
    L = ring.length
    s0, s1 = ring.project(Point(a)), ring.project(Point(b))
    if s1 < s0:
        s1 += L
    n = max(4, int((s1 - s0) / 3))
    return [ring.interpolate((s0 + (s1 - s0) * i / n) % L).coords[0] for i in range(n + 1)]


KOL = {1: 'ven', 2: 'hi', 3: 'grn'}
rg = uj.buffer(6.4, 12).exterior
if not rg.is_ccw:
    rg = LineString(list(rg.coords)[::-1])
else:
    rg = LineString(rg.coords)
SK = min(uj.exterior.coords, key=lambda q: q[1])
# układ osi y w dół: is_ccw liczone w matematycznym -> pierścień biegnie na ekranie zgodnie z ruchem wskazówek od lewego dolnego rogu przez szczyt
def luk(n, a, b):
    P1_, P2_ = odcinek(rg, a, b), odcinek(rg, b, a)
    c = P1_ if LineString(P1_).length < LineString(P2_).length else P2_
    d = smooth(c)
    S.path(d, stroke='bg', sw=7.6, sop=.55)
    S.path(d, stroke='cc', sw=5.8)
    S.path(d, stroke=KOL[n], sw=3.8)


def miniatura(x0, y0, k):
    """głowa w przekroju pośrodkowym: skąd wzięte jest powiększenie"""
    T_ = lambda P_: [(x0 + x * k, y0 + y * k) for x, y in P_]
    glw = [(64, 2), (78, -34), (112, -66), (168, -84), (232, -80), (288, -50), (318, 0), (322, 56), (310, 104), (300, 140), (302, 190), (312, 240)]
    obr = K1.PROFIL + K1.PROFIL2[1:14]
    d = dseg(T_(glw[::-1]), T_(K1.PROFIL), T_(K1.PROFIL2[:13] + [(148, 345)]), closed=False)
    dz = d + 'L%s %sZ' % (f(x0 + 312 * k), f(y0 + 345 * k))
    m = maska(S, 'mm', x0 - 5, y0 - 40, 110, 140, 0, y0 + 262 * k, 0, y0 + 345 * k, [(0, 1), (.62, 0), (1, 0)])
    S.add('<g %s>' % m)
    S.path(dz, fill='soft3', fop=.55)
    S.path(dseg(T_(K1.NOS_G), T_(K1.STROP), T_([(246, 200), (247, 300), (246, 350)]), T_([(222, 350), (214, 300), (212, 222), (213, 180), (200, 148), (183, 143.6)]), T_(K1.NOS_D[1:])), fill='musc', fop=.5, stroke='cc', sw=.9)
    S.path(dseg(T_([(210, 262), (196, 246), (195, 200), (172, 176), (138, 166), (100, 172), (80, 196), (88, 217)]), T_([(88, 217), (90, 260), (150, 291), (186, 286), (210, 262)])), fill='musc', fop=.75, stroke='cc', sw=.9)
    S.path(d, stroke='cc', sw=1.7)
    S.eg()
    a, b = T_([(152, 66), (268, 226)])
    S.rect(a[0], a[1], b[0] - a[0], b[1] - a[1], 3, stroke='cc', sw=4.2)
    S.rect(a[0], a[1], b[0] - a[0], b[1] - a[1], 3, stroke='hi', sw=2.2)


miniatura(14, 397, .23)
if not BEZ:
    luk(1, (SK[0] - 7, SK[1] + 5), (146, 238))
    luk(2, (SK[0] - 1, SK[1] - 6), (190, 238))
    luk(3, (150, 247), (186, 247))
    # trąbka biegnie w głąb, w górę i ku tyłowi
    mk = S.marker('gr', 'cc', .95)
    st = smooth([(173, 214), (186, 191), (199, 173), (212, 159)])
    S.path(st, stroke='bg', sw=4.4, sop=.75)
    S.path(st, stroke='cc', sw=1.9, dash='5 3.6', extra='marker-end:%s' % mk)
    for n, x, y in ((1, 137, 211), (2, 203, 218), (3, 169, 259)):
        S.num(x, y, n, r=7.8, fill=KOL[n], size=12.5, tcol='cc' if n == 2 else 'bg')
    # nozdrza tylne
    S.path(smooth([(100.6, 124), (102, 170), (101, 230), (99, 289)]), stroke='bg', sw=3.4, sop=.6)
    S.path(smooth([(100.6, 124), (102, 170), (101, 230), (99, 289)]), stroke='cc', sw=1.4, dash='4 3.4')
    # odległość od podniebienia
    S.path('M146.4 249V291M143.4 249H149.4M143.4 291H149.4', stroke='cc', sw=1.2)
    S.text(142.6, 270, 'ok. 1 cm', 11.5, 500, 'middle', rot=-90)

    S.text(8, 18, 'Ujście gardłowe trąbki słuchowej', 14, 700)
    S.text(8, 34, 'ściana boczna gardła widziana od środka', 11.5, 500, op=.8)
    S.text(8, 52, '← przód', 11.5, 500, op=.8)
    S.text(374, 52, 'tył →', 11.5, 500, 'end', op=.8)

    podp(S, 8, 108, ['nozdrza', 'tylne'], (101.4, 141), k=1)
    podp(S, 8, 183, 'warga przednia', (136.6, 236))
    S.text(8, 217, ['małżowina', 'nosowa dolna'])
    podp(S, 8, 268, ['fałd trąbkowo-', '-podniebienny'], (127.6, 271), k=0)
    S.text(161, 131, ['ujście gardłowe', 'trąbki słuchowej'], anchor='middle')
    wsk(S, [(147, 151), (166.6, 226)])
    podp(S, 374, 96, ['migdałek', 'gardłowy'], (255, 167), k=1)
    podp(S, 374, 150, ['zachyłek', 'gardłowy'], (243, 192), k=1)
    podp(S, 374, 200, ['migdałek', 'trąbkowy'], (220, 212), k=0)
    podp(S, 374, 246, ['wał', 'trąbkowy'], (219, 261), sub='(warga tylna)')
    podp(S, 374, 300, ['fałd', 'dźwigacza'], (170, 283), k=0)
    podp(S, 374, 342, ['fałd', 'trąbkowo-', '-gardłowy'], (232, 340), k=0)
    podp(S, 8, 350, ['podniebienie', 'miękkie'], (147, 347), k=0)

    y = 482
    S.path('M8 %sH372' % (y - 12), stroke='cc', sw=.9, sop=.3)
    S.text(8, y + 7, 'Ograniczenia ujścia', 14, 700)
    for i, (n, a, b, c) in enumerate(((1, 'od przodu', 'warga przednia', 'blaszka boczna chrząstki trąbki'), (2, 'od góry i od tyłu', 'wał trąbkowy (warga tylna)', 'blaszka przyśrodkowa chrząstki trąbki'),
                                      (3, 'od dołu', 'fałd dźwigacza', 'włókna dźwigacza podniebienia'))):
        yy = y + 26 + i * 31
        S.num(17, yy - 4.2, n, r=8.4, fill=KOL[n], size=12.5, tcol='cc' if n == 2 else 'bg')
        S.text(32, yy, a, 12.5, 500)
        S.text(134, yy, b, 12.5, 650)
        S.text(134, yy + 13.6, c, 11.5, 500, op=.8)
    yy = y + 26 + 93 + 2
    S.path('M10 %sH24' % f(yy - 4), stroke='cc', sw=1.9, dash='5 3.6', extra='marker-end:%s' % mk)
    S.text(32, yy, 'dalej trąbka biegnie w głąb, do jamy bębenkowej', 11.5, 500)
zapisz16(S)
