import ast
from _T10_wspolne import *
from _T10_wspolne import _f

H = 580
S = Rys('okreznica-przebieg', H, 'Przebieg okrężnicy na tle tylnej ściany brzucha od przodu: odcinki przyrośnięte i ruchome oraz sąsiedzi każdego zgięcia')
CX, Y0 = 190, 152                          # linia pośrodkowa; górny brzeg L1
q = lambda x, y: (CX + x, Y0 + y)
Q = lambda P_: [q(x, y) for x, y in P_]
LU = lambda P_, s: [q(s * x, y) for x, y in P_]
_T = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_K7_wspolne.py'), encoding='utf-8').read()


def dane(n):
    i = _T.index('\n' + n + ' = [') + len(n) + 4
    g = 0
    for j in range(i, len(_T)):
        g += (_T[j] == '[') - (_T[j] == ']')
        if g == 0:
            return ast.literal_eval(_T[i:j + 1])


BIODRO, KRESA, KRZYZ, OTWOR, OTW_KRZ, NERKA = (dane(n) for n in ('BIODRO', 'KRESA', 'KRZYZ', 'OTWOR', 'OTW_KRZ', 'NERKA'))
SK = .57
K = lambda pts, s=1: [q(s * SK * x, 85 + SK * (y - 216)) for x, y in pts]


def ip(t, tab):
    for (a, x), (b, y) in zip(tab, tab[1:]):
        if t <= b:
            u = (t - a) / (b - a)
            u = max(0, u)
            return x + (y - x) * u * u * (3 - 2 * u)
    return tab[-1][1]


zw = lambda P_, tol=.25: gd(W(P_), tol)
lin = lambda n, x1, y1, x2, y2, st: S.lingrad(n, x1, y1, x2, y2, st, 'userSpaceOnUse')

# ================= TUŁÓW, KOŚCI =================
TUL = [(112, -128), (117, -90), (117, -40), (111, 20), (109, 60), (114, 100), (122, 145), (126, 190), (128, 262)]
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="460"><rect width="380" height="460" style="fill:%s"/></mask>' % (S.id('mk'), lin('mkg', 0, 26, 0, 412, [(0, 'bg', 0), (.06, 'bg', 1), (.9, 'bg', 1), (1, 'bg', 0)])))
S.g('mask="%s"' % S.ref('mk'))
S.path(gd(Polygon(cr_pts(Q([(-x, y) for x, y in TUL]), 8) + cr_pts(Q(TUL)[::-1], 8)), .2), fill='soft', fop=.5)
S.path(d_o(LU(TUL, -1)) + d_o(LU(TUL, 1)), stroke='cc', sw=1.3, sop=.35)
# łuk żebrowy
LZ = [(1, -98), (12, -84), (28, -60), (50, -34), (76, -12), (96, 0), (105, 3)]
S.path(d_o(LU(LZ, -1)) + d_o(LU(LZ, 1)), stroke='cc', sw=1.2, sop=.32)
S.eg()
S.g('style="opacity:.8"')
for s in (-1, 1):                          # wnętrze miednicy małej
    S.path(zw(K([(50, 304), (62, 314), (76, 332), (82, 356), (77, 384), (62, 408), (56, 412), (50, 404), (52, 372), (44, 340)], s)), fill='bone', fop=.7)
kos = lin('ko', 60, Y0 + 80, 320, Y0 + 250, [(0, 'bone', .7), (.5, 'bone', .9), (1, 'bone', 1)])
for s in (-1, 1):
    g = W(K(BIODRO, s)).difference(W(K(OTWOR, s)))
    S.path(gd(g, .2), fill='bg')
    S.path(gd(g, .2), fill=kos, stroke='cc', sw=1.1, sop=.45)
    S.path(d_o(K([(58, 246), (72, 233), (90, 226), (112, 222), (134, 226), (150, 238)], s)), stroke='cc', sw=.9, sop=.35)
kr = K(KRZYZ, 1) + K(KRZYZ, -1)[::-1][1:-1]
S.path(zw(kr), fill='bg')
S.path(zw(kr), fill='bone', fop=.95, stroke='cc', sw=1.1, sop=.5)
for x, y, rx, ry in OTW_KRZ:
    for s in (-1, 1):
        (a, b), = K([(x, y)], s)
        S.ellipse(a, b, rx * .62, ry * .62, fill='cc', fop=.2)
S.path(''.join(d_o(K([(-w, y - 1), (0, y + 1.4), (w, y - 1)])) for y, w in ((321, 14), (340, 13), (357, 11), (373, 9))), stroke='cc', sw=.9, sop=.35)
for s in (-1, 1):
    S.path(zw(K([(3.5, 426), (14, 420), (30, 417), (38, 428), (34, 444), (28, 458), (26, 473), (10, 474), (3.5, 470)], s)), fill='bone', stroke='cc', sw=.8, sop=.3)
S.path(zw(K([(-4, 426), (4, 426), (4.5, 450), (4, 471), (-4, 471), (-4.5, 450)])), fill='soft4', stroke='cc', sw=.8, sop=.4)
# kręgi (Th12) L1–L5
for i in range(-1, 5):
    y, w = i * 25.6, 15.5 + i * .75
    for s in (-1, 1):
        S.path(d_z(LU([(w - 3, y + 7), (w + 9, y + 7), (w + 19, y + 7.5), (w + 21, y + 10.5), (w + 17, y + 12.5), (w + 7, y + 13), (w - 3, y + 14)], s)), fill='bone', stroke='cc', sw=.8, sop=.45)
    S.path(d_z(Q([(-w, y + 1), (0, y + .4), (w, y + 1), (w - 2, y + 10), (w, y + 20), (0, y + 21), (-w, y + 20), (-w + 2, y + 10)])), fill='bone', stroke='cc', sw=1, sop=.5)
    S.path(d_z(Q([(-w, y + 21), (0, y + 20.6), (w, y + 21), (w + .8, y + 23.5), (w, y + 25.6), (0, y + 25.8), (-w, y + 25.6), (-w - .8, y + 23.5)])), fill='soft4', stroke='cc', sw=.8, sop=.4)
S.eg()

# ================= MIĘŚNIE =================


def miesien(name, g, kier, op=.5, sw=.9, n=8, wok=None):
    S.ks(name, gd(g, .2))
    S.uz(name, fill='bg')
    S.uz(name, fill='soft')
    S.uz(name, fill=S.lingrad(name + 'G', .1, 0, .9, .3, [(0, 'musc', .35), (.6, 'musc', .55), (1, 'musc', .75)]))
    S.wyt(name)
    S.path(kier, stroke='art', sw=sw, sop=.3)
    S.eg()
    S.uz(name, stroke='cc', sw=1.1, sop=.6)


S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="460"><rect width="380" height="460" style="fill:%s"/></mask>' % (S.id('mm'), lin('mmg', 0, Y0 - 34, 0, Y0 + 212, [(0, 'bg', 0), (.16, 'bg', .8), (.9, 'bg', .8), (1, 'bg', 0)])))
S.g('mask="%s"' % S.ref('mm'))
CZW = [[(24, -30), (28, 6), (32, 44), (35, 88)], [(50, -16), (60, 20), (69, 54), (77, 90)]]        # czworoboczny: brzeg przyśrodkowy i boczny
BIO = [(52, 121), (60, 104), (74, 94), (88, 96), (88, 112), (82, 130), (74, 150), (70, 172), (72, 192), (60, 194), (56, 172), (50, 148)]
LED = [[(13, -20), (15, 20), (19, 58), (26, 96), (36, 130), (47, 165), (56, 194), (62, 214)], [(24, -20), (34, 20), (43, 58), (51, 96), (60, 130), (68, 165), (74, 194), (79, 214)]]
for s in (-1, 1):
    a, b = (cr_pts(LU(c, s), 8) for c in CZW)
    miesien('cz%d' % (s + 1), Polygon(a + b[::-1]).buffer(0), ''.join(d_o([(p[0] + (r[0] - p[0]) * k, p[1] + (r[1] - p[1]) * k) for p, r in zip(LU(CZW[0], s), LU(CZW[1], s))]) for k in (.15, .32, .5, .67, .84)))
    miesien('bi%d' % (s + 1), W(LU(BIO, s)), ''.join(d_o(LU([(x0, y0), ((x0 + 66) / 2 + 3, (y0 + 190) / 2 - 8), (66, 196)], s)) for x0, y0 in ((56, 112), (63, 103), (70, 98), (77, 96), (84, 98), (88, 106))))
    a, b = (cr_pts(LU(c, s), 8) for c in LED)
    miesien('le%d' % (s + 1), Polygon(a + b[::-1]).buffer(0), ''.join(d_o([(p[0] + (r[0] - p[0]) * k, p[1] + (r[1] - p[1]) * k) for p, r in zip(LU(LED[0], s), LU(LED[1], s))]) for k in (.16, .33, .5, .67, .84)))
S.eg()

for s in (-1, 1):                          # grzebień biodrowy wyraźnie, przed przyczepem mięśnia czworobocznego
    c = d_o(K([(91, 227), (112, 222), (134, 226), (150, 238), (159, 256)], s))
    S.path(c, stroke='cc', sw=4.6, sop=.45)
    S.path(c, stroke='bg', sw=3.2)
    S.path(c, stroke='bone', sw=3.2, sop=.95)

# ================= NERKI, DWUNASTNICA, TRZUSTKA =================
for nm, s, x0, y0 in (('nP', -1, -62, 18), ('nL', 1, 63, 3)):
    a = math.radians(9)
    P_ = [q(x0 + s * .575 * (x * math.cos(a) + y * math.sin(a)), y0 + .575 * (-x * math.sin(a) + y * math.cos(a))) for x, y in NERKA]
    bryla(S, nm, zw(P_, .15), baza='soft', ton='musc', t0=.35, t1=.8, glebia=8, kontur=1.4, konturop=.7, rzut=(1.2, 2))
DW = pas(Q([(-10, 4), (-24, 0), (-34, 8), (-37, 24), (-36, 42), (-28, 57), (-10, 62), (10, 57), (22, 42), (26, 27)]), 17, 15)
TRZ = W(Q([(-26, 14), (-12, 10), (4, 12), (24, 2), (48, -12), (70, -24), (75, -18), (68, -6), (44, 8), (22, 20), (4, 27), (6, 38), (2, 46), (-10, 50), (-22, 48), (-28, 34)]))
bryla(S, 'tr', TRZ, baza='soft3', ton='yel', t0=.02, t1=.3, glebia=6, kontur=1.1, konturop=.7, rzut=None, lekka=True)
S.wyt('tr')
zraziki(S, TRZ, 46, 4.6, 'yel', .5, 4, .8)
S.eg()
bryla(S, 'dw', DW, ton='musc', t0=.12, t1=.5, glebia=7, kontur=1.4, rzut=(1, 1.8))

# ================= OKRĘŻNICA =================
OS = [(-70, 150), (-78, 130), (-82, 106), (-82, 80), (-79, 57), (-66, 41), (-48, 39), (-30, 48), (-10, 66), (14, 77), (38, 72), (58, 55), (72, 32), (81, 9), (87, -8), (92, -14.5), (96, -6), (95.5, 14), (96, 36), (94.5, 58), (91.5, 78), (88, 97), (82, 115),
      (69, 126), (53, 123), (39, 128), (28, 142), (14, 160), (-6, 173), (-28, 174), (-44, 163), (-45, 147), (-32, 137), (-15, 138.5), (-1, 148), (2.5, 162), (1, 180), (0, 198), (0, 222)]
C0 = resample(cr_pts(Q(OS), 14), 1.0)


def gdzie(x, y, od=0, do=9999):
    """położenie (s) na osi najbliższe punktowi (x, y)"""
    X_ = q(x, y)
    return min(range(int(od), int(min(do, len(C0)))), key=lambda i: math.dist(C0[i], X_))


LC = arclen(C0)[-1]
sZP, sFX, sZL, sGB, sK10, sES, sOP = gdzie(-79, 57), gdzie(-30, 48), gdzie(92, -14.5), gdzie(91, 84), 0, gdzie(2, 154, 500), gdzie(6, 177, 400)
sK10 = sGB + 10 * 6.3                       # pierwsze ok. 10 cm esicy bez krezki
wsp = lambda *t: [(a / LC, b) for a, b in t]
KI = Kiszka(Q(OS), lambda t: ip(t, wsp((0, 32), (24, 36), (sZP, 32), (sFX, 28), (sZL - 40, 25), (sZL, 21.5), (sZL + 30, 20.5), (sGB, 18.5), (sK10, 19), (sES, 20), (LC, 25))),
            lambda t: ip(t, wsp((0, 1), (sZL, .95), (sZL + 40, .85), (sGB - 20, .7), (sGB + 20, .25), (sK10, .1), (sES, .04), (LC, 0))),
            tF=lambda t: ip(t, wsp((0, -.12), (sZP - 20, -.05), (sFX - 6, .6), (sZL - 25, .62), (sZL + 26, .02), (LC, 0))),
            tO=lambda t: ip(t, wsp((0, -9), (sZP - 40, -2), (sZP - 10, -1.05), (sFX - 6, -.6), (sZL - 25, -.6), (sZL + 6, -1.1), (sZL + 30, -4), (LC, -9))), seed=11, lam=.74, amp=.25, krok=1.25)
print('długość', round(KI.L), 'zp', sZP, 'fix', sFX, 'zl', sZL, 'gb', sGB, 'k10', round(sK10), 'es', sES)
sPET = gdzie(-45, 150, 560)
warstwy = [('ok3', sPET, sES, (False, False)), ('ok2', sZL, sPET, (False, False)), ('ok1', 0, sZL, (True, False))]


def szeroki(a, b, z=9):
    """pas wzdłuż osi od s=a do s=b, szerszy od jelita – do przydzielania obwódki"""
    I = range(int(round(a)), int(round(b)) + 1)
    e = [(KI.p[i][0] + KI.n[i][0] * (KI.H[i] + z) * k, KI.p[i][1] + KI.n[i][1] * (KI.H[i] + z) * k) for k in (1, -1) for i in I]
    n = len(e) // 2
    return unary_union([MultiPoint([e[j], e[j + 1], e[n + j + 1], e[n + j]]).convex_hull.buffer(.02) for j in range(n - 1)])


sKR = gdzie(-79, 128)                       # ujście jelita krętego = początek okrężnicy wstępującej
OBW = [(sKR, sFX, 'hi'), (sFX, sZL - 26, 'teal'), (sZL - 26, sK10, 'hi'), (sK10, sES, 'teal')]


def obwodka(w_, a, b, sz=4.4):
    for k in ('teal', 'hi'):
        for x, y, kol in OBW:
            if kol != k or min(y, b) - max(x, a) < 3:
                continue
            g = w_['g'].buffer(sz).intersection(szeroki(max(x, a), min(y, b)))
            g = max(g.geoms, key=lambda z: z.area) if hasattr(g, 'geoms') else g
            g = Polygon(g.exterior)
            d = gd(g, .2)
            S.path(d, fill='bg')
            S.path(d, fill=kol, fop=.95 if k == 'hi' else .7)
            br = g.boundary
            for z in (max(x, a), min(y, b)):                       # bez kreski w miejscu cięcia na warstwy
                if z in (a, b) and 0 < z < sES - 1:
                    i = min(len(KI.p) - 1, int(round(z)))
                    e = [(KI.p[i][0] + KI.n[i][0] * 24 * m, KI.p[i][1] + KI.n[i][1] * 24 * m) for m in (1, -1)]
                    br = br.difference(LineString(e).buffer(1.2))
            S.path(gd(br, .2), stroke='cc', sw=.8, sop=.55)


# ================= NARZĄDY ZA OKRĘŻNICĄ: żołądek, śledziona =================
ZOL = Q([(2, -78), (15, -78), (20, -92), (36, -110), (56, -112), (70, -98), (75, -72), (72, -40), (62, -10), (46, 16), (26, 30), (6, 28), (-6, 17), (-15, 13), (-14, -3), (-2, 0), (12, -6), (18, -24), (14, -48), (6, -66)])
SLE = [(CX + 94 + (x - 333) * .64, Y0 - 58 + (y - 110) * .53) for x, y in [(322, 46), (337, 56), (351, 80), (357, 110), (353, 140), (340, 163), (326, 174), (316, 169), (314, 152), (319, 134), (318, 114), (311, 94), (307, 72), (311, 54)]]


def zarys(name, d, kol, op, sw=1.5, sop=.62, blask=None):
    """półprzezroczysty narząd"""
    S.path(d, fill='bg', fop=.28)
    S.path(d, fill=S.lingrad(name, .1, 0, .9, 1, [(0, kol, op * .55), (1, kol, op * 1.3)]))
    S.path(d, stroke='cc', sw=sw, sop=sop)
    if blask:
        S.path(d_o(Q(blask)), stroke='bg', sw=4, sop=.5)


bryla(S, 'sl', zw(SLE, .12), baza='soft4', ton='mix', t0=.2, t1=.62, glebia=6, kontur=1.4, rzut=(1, 1.6), konturop=.8)
zarys('zo', zw(ZOL, .12), 'musc', .26, blask=[(30, -98), (24, -76), (27, -48)])
# odbytnica (blado) i spojenie przed nią
S.g('style="opacity:.62"')
w_ = KI.warstwa(sES, LC)
KI.bryla(S, 'odb', w_)
S.eg()
KI.kontur(S, w_, 1.4)
S.eg()
SPO = W(K([(-38, 428), (-30, 417), (-14, 420), (14, 420), (30, 417), (38, 428), (34, 444), (28, 458), (26, 473), (10, 474), (-10, 474), (-26, 473), (-28, 458), (-34, 444)]))
S.path(gd(SPO, .2), fill='bg')
S.path(gd(SPO, .2), fill='bone', fop=.9)
for s in (-1, 1):
    S.path(d_o(K([(3.5, 422), (14, 420), (30, 417), (38, 428)], s)), stroke='cc', sw=1, sop=.4)
S.path(zw(K([(-4, 426), (4, 426), (4.5, 450), (4, 471), (-4, 471), (-4.5, 450)])), fill='soft4', stroke='cc', sw=.8, sop=.45)

# jelito kręte (koniec) i wyrostek
JK = pas(Q([(-68, 128), (-56, 129), (-47, 134), (-40, 142)]), 13, 11.5)
bryla(S, 'jk', JK, ton='musc', t0=.15, t1=.5, glebia=6, kontur=1.3, rzut=(1, 1.6), lekka=True)
k0 = q(-40.5, 142.5)
S.ellipse(k0[0], k0[1], 6, 2.8, fill='bg', rot=-41)
S.ellipse(k0[0], k0[1], 6, 2.8, fill='musc', fop=.75, stroke='cc', sw=1.1, rot=-41)
S.ellipse(k0[0], k0[1], 3.4, 1.3, fill='cc', fop=.45, rot=-41)
WY = pas(Q([(-68, 158), (-61, 168), (-52, 172), (-46, 180)]), 6, 5, cap=True)
bryla(S, 'wy', WY, ton='musc', t0=.2, t1=.5, glebia=4, kontur=1.2, rzut=(.8, 1.2), lekka=True)
for n, a, b, k in warstwy:
    w_ = KI.warstwa(a, b, k)
    obwodka(w_, a, b)
    KI.bryla(S, n, w_)
    KI.wciecia(S, a, b)
    KI.tasma(S, 'to' + n, 'O', s0=max(a, sZP - 8), s1=min(b, sZL + 4)) if a < sZL else None
    KI.tasma(S, 'tf' + n, 'F', s0=max(a - 3, 8), s1=min(b + 3, sES), zwez=(26 if a == 0 else 0, 46 if b >= sES else 0))
    S.eg()
    KI.kontur(S, w_)

# więzadło przeponowo-okrężnicze: od zgięcia do przepony, na nim opiera się śledziona
GR = cr_pts(Q([(90, -21), (98, -24), (106, -29), (114.5, -40)]), 8)
DO = cr_pts(Q([(114.2, -11), (110, -14), (105, -9), (101.5, 2)]), 8)
WP = Polygon(GR + DO).buffer(0)
S.path(gd(WP, .1), fill='bg', fop=.9)
S.path(gd(WP, .1), fill='teal', fop=.45)
S.path(d_o(Q([(96, -16), (105, -20), (114, -31)])) + d_o(Q([(100, -9), (106, -15), (114, -21)])), stroke='bg', sw=1.1, sop=.8)
S.path(d_o(Q([(90, -21), (98, -24), (106, -29), (114.5, -40)])) + d_o(Q([(114.2, -11), (110, -14), (105, -9), (101.5, 2)])), stroke='teal', sw=1.8)

# ================= WĄTROBA I PĘCHERZYK (przed zgięciem prawym) =================
PZ = zw(Q([(-49, 0), (-42, 4), (-43, 18), (-48, 29), (-56, 31), (-59, 24), (-56, 12)]), .12)
bryla(S, 'pz', PZ, baza='bg', ton='grn', t0=.45, t1=.85, glebia=5, kontur=1.3, rzut=(1, 1.4), lekka=True)
WAT = Q([(-101, 22), (-105, -14), (-104, -56), (-92, -88), (-68, -106), (-40, -112), (-12, -104), (14, -100), (38, -99), (50, -92), (40, -74), (20, -52), (0, -30), (-22, -8), (-40, 6), (-49, 7), (-60, 16), (-76, 27), (-91, 31)])
zarys('wa', zw(WAT, .12), 'musc', .5, 1.6, .75, blask=[(-86, -72), (-70, -90), (-46, -98)])
if BEZ:
    zapisz10(S)
    sys.exit()

# ================= NUMERY I PODPISY =================


def nr(n, x, y, r=8.4):
    x, y = q(x, y)
    S.circle(x, y, r, fill='hi', stroke='cc', sw=1.6)
    S.add('<text x="%s" y="%s" style="font-size:12.5px;font-weight:750;fill:currentColor;text-anchor:middle">%s</text>' % (_f(x), _f(y + 4.5), n))


for n, x, y in ((1, -82, 95), (2, -72, 45), (3, 26, 76), (4, 91, -5), (5, 95.5, 47), (6, 60, 124)):
    nr(n, x, y)
S.text(8, 16, 'Przebieg okrężnicy', 14, 700)
S.text(372, 16, 'od przodu, bez jelita cienkiego i sieci', 11.5, 500, 'end', op=.8)
S.text(8, 34, 'strona prawa', 11.5, 500, op=.8)
S.text(372, 34, 'strona lewa', 11.5, 500, 'end', op=.8)
x, y = q(-58, -58)
S.text(x, y, 'wątroba', 12.5, 650, 'middle')
x, y = q(50, -44)
S.text(x, y, 'żołądek', 12.5, 650, 'middle')
L = lambda y, nm, cel, sub=None, **k: podp(S, 8, Y0 + y, nm, q(*cel), sub, 'l', size=12, **k)
P = lambda y, nm, cel, sub=None, **k: podp(S, 372, Y0 + y, nm, q(*cel), sub, 'p', size=12, **k)
L(-34, ['głowa', 'trzustki'], (-13, 19))
L(2, 'dwunastnica', (-37, 12), ['część', 'zstępująca'])
L(47, ['pęcherzyk', 'żółciowy'], (-52, 22), w=0)
L(82, ['nerka', 'prawa'], (-74, 21), w=0)
L(136, ['jelito', 'ślepe'], (-74, 146))
L(176, ['mięsień', 'lędźwiowo-', '-udowy'], (-61, 179))
P(-70, 'śledziona', (100, -62))
P(-38, ['więzadło', 'przeponowo-', '-okrężnicze'], (107, -22), w=0)
P(18, ['nerka', 'lewa'], (62, 7), w=0)
P(70, ['mięsień', 'czworoboczny', 'lędźwi'], (64, 79), w=0)
P(123, ['grzebień', 'biodrowy'], (70, 88.8), w=0)
P(164, ['granica', 'S2/S3'], (2.5, 154.4), ['początek', 'odbytnicy'], w=0)
# pępek
x, y = q(0, 85)
S.circle(x, y, 4.4, stroke='bg', sw=3.4)
S.circle(x, y, 4.4, stroke='cc', sw=1.5, dash='2.4 1.8')
S.text(x, Y0 + 112, 'pępek', 12, 650, 'middle')
S.leader([(x, Y0 + 101), (x, y + 5)], dot=False)

yl = 420
S.rect(8, yl - 9, 22, 11, 5.5, fill='hi', stroke='cc', sw=1)
S.text(35, yl, 'przyrośnięte do tylnej ściany (zwykle)', 11.5, 500)
S.rect(8, yl + 9, 22, 11, 5.5, fill='bg')
S.rect(8, yl + 9, 22, 11, 5.5, fill='teal', fop=.7, stroke='cc', sw=1)
S.text(35, yl + 18, 'na krezce – ruchome', 11.5, 500)
LEG = [[(1, 'wstępująca', ['15–20 cm']), (2, 'zgięcie prawe', ['8. żebro (linia pachowa)', 'kąt prosty lub rozwarty']), (3, 'poprzeczna', ['50–60 cm, łukiem', 'najniżej przy pępku'])],
       [(4, 'zgięcie lewe', ['7. żebro, bardziej z tyłu', 'kąt ostry']), (5, 'zstępująca', ['nieco dłuższa od', 'wstępującej, węższa']), (6, 'esowata', ['ok. 40 cm; pierwsze 10 cm', 'zwykle bez krezki'])]]
for x0, kolm in zip((8, 198), LEG):
    yy = yl + 42
    for n, nm, sub in kolm:
        S.circle(x0 + 8.4, yy, 8.4, fill='hi', stroke='cc', sw=1.6)
        S.add('<text x="%s" y="%s" style="font-size:12.5px;font-weight:750;fill:currentColor;text-anchor:middle">%s</text>' % (_f(x0 + 8.4), _f(yy + 4.5), n))
        S.label(x0 + 23, yy + 4.4, nm, sub)
        yy += 24 + 13.8 * len(sub)
S.h = 604
zapisz10(S)
