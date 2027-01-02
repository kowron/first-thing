"""przestrzen-zaotrzewnowa: przekrój poprzeczny brzucha na wysokości 2. kręgu lędźwiowego (schemat, widok od dołu, przód u góry); bohater – żółty pas między otrzewną ścienną a kręgosłupem i mięśniami.
Uruchamianie: --rob -> scratchpad/t10rob, bez flagi -> ryc/seria3; --bez = bez napisów."""
from _T10_wspolne import *
from _T10_wspolne import _f
from shapely.ops import linemerge
H = 660
S = Rys('przestrzen-zaotrzewnowa', H, 'Przekrój poprzeczny brzucha na wysokości drugiego kręgu lędźwiowego, widok od dołu: przestrzeń zaotrzewnowa między otrzewną ścienną a kręgosłupem i mięśniami, z naczyniami, nerkami, dwunastnicą, trzustką i okrężnicą')
L = lambda P_: [(380 - x, y) for x, y in P_]                       # odbicie: prawa strona ciała (lewa rysunku) -> lewa strona ciała
WW = lambda P_, n=8: Polygon(cr_pts(P_, n, True)).buffer(0)

# ------------------------------------------------------------------ geometria (lewa strona rysunku = prawa strona ciała)
PSO = [(158, 268), (150, 258.6), (136, 257.6), (122, 267), (115.6, 284), (117, 302), (125, 318), (139, 327), (152, 321), (158.6, 307), (159, 286)]
CZW = [(124, 325), (112, 316), (96, 312), (80, 311), (68, 316), (63, 324), (72, 331.6), (92, 334.6), (110, 335.6), (124, 334)]
KRG = [(190, 266), (206, 266.4), (217.6, 271.6), (222, 284), (219, 298), (213.6, 308), (217, 318), (230, 326), (246, 333), (258, 339), (260.4, 344.6), (252, 347.6), (234, 344), (220, 341.6), (210.4, 347), (204, 357), (198.6, 369), (196.4, 384), (193.6, 391.6), (190, 393)]
KRG = KRG + [(380 - x, y) for x, y in KRG[-2:0:-1]]
GRZ = [(182, 356), (180, 372), (184, 396), (156, 402), (124, 398), (102, 384), (92, 364), (96, 344), (110, 341), (128, 344), (146, 350), (166, 349)]
SCI = [(130, 340.6), (92, 341.6), (64, 337), (41, 323.6), (22.6, 297), (12.8, 262), (9.4, 220), (8.4, 170), (9, 110), (11, 60), (12, 24)]      # oś mięśni bocznej ściany
PER = [(18, 20), (17.4, 44), (16.4, 110), (16.6, 165), (18, 200), (20.4, 219), (23.6, 223), (26, 214), (26.6, 200), (31, 187), (41, 178.4), (54, 175.6), (67, 178.6), (77, 187), (83, 199), (89, 207), (96, 207), (104, 202.6), (116, 200.6), (130, 201.4),
       (144, 201), (158, 196.8), (174, 193.6), (187, 192)]
PER2 = [(212, 191.6), (228, 194), (246, 200), (262, 209.4), (274, 220), (286, 228), (298, 230.6), (307, 227), (313, 215), (320, 206), (330, 202), (341, 203), (350.6, 210.4), (355.6, 222), (358, 232), (361, 234), (363, 222), (363.8, 190), (363.6, 110), (362.6, 44), (362, 20)]
KRE = ([(187, 192), (192.4, 187.6), (194, 180), (193.6, 168)], [(205.6, 168), (205.8, 180), (207, 187.6), (212, 191.6)])
OTR = cr_pts(PER, 8) + cr_pts(KRE[0], 6)[1:]
OTR2 = cr_pts(KRE[1], 6) + cr_pts(PER2, 8)[1:]
GRAN = [(29, 296), (40, 308), (52, 314), (64, 315.6), (78, 309.4), (96, 309.8), (110, 312), (114, 303), (113.6, 284), (120, 266), (135, 255.4), (151, 256.6), (162, 264), (176, 264.2), (190, 264)]
GRAN = GRAN + L(GRAN[:-1])[::-1]

ZEW = [(-2.2, -.46), (-2.62, -.8), (-2.52, -1.4), (-1.75, -1.94), (-.7, -2.18), (.5, -2.12), (1.62, -1.74), (2.5, -1.02), (2.88, -.1), (2.7, .84), (1.92, 1.46), (.8, 1.72), (-.5, 1.8), (-1.7, 1.78), (-2.5, 1.58), (-2.86, 1.14), (-2.42, .6)]
ZAT = [(-1.86, .42), (-1.3, .6), (-.7, .62), (-.2, .66), (.2, .42), (.3, .08), (.2, -.3), (-.2, -.52), (-.7, -.52), (-1.3, -.5), (-1.74, -.32)]
SK, TH = 11.8, math.radians(27)


def Kn(u, v, s):
    """układ nerki (cm): u od wnęki do brzegu bocznego, v ku tyłowi; s = 1 nerka lewa (prawa strona rysunku), -1 prawa"""
    x = 302.4 + SK * (math.cos(TH) * u - math.sin(TH) * v)
    y = 271 + SK * (math.sin(TH) * u + math.cos(TH) * v)
    return (x, y) if s > 0 else (380 - x, y + 1)


ner = {s: WW([Kn(u, v, s) for u, v in ZEW + ZAT]) for s in (1, -1)}
AO, ZG = Point(205, 244.6).buffer(13), nieregularna(166, 247, 15.4, 11.4, -8, .035, 3, 2)
OW, OZ, DW = nieregularna(54, 206, 26.4, 26, 10, .04, 5, 3), nieregularna(334, 226, 20, 20.4, 30, .045, 5, 6), nieregularna(118, 221.6, 17.4, 17, 0, .035, 4, 9)
TRZ_O = [(146, 220), (160, 213.4), (176, 208.6), (194, 206), (212, 206.6), (230, 210), (246, 216), (262, 224.6)]
g_tr = vtube(cr_pts(TRZ_O, 10), lambda s, t: float(np.interp(t, [0, .06, .2, .5, .8, .95, 1], [17, 28, 27, 23.4, 22, 16, 9])))[0]

# ------------------------------------------------------------------ jama otrzewnej
sol = Polygon(OTR + OTR2 + [(420, 20), (420, 420), (-40, 420), (-40, 20)]).buffer(0)
jam = box(6, 44, 374, 300).difference(sol).buffer(-.4).buffer(.4)
jam = max(jam.geoms, key=lambda q: q.area) if hasattr(jam, 'geoms') else jam
S.path(gd(jam, .1), fill=S.lingrad('ja', 0, 50, 0, 190, [(0, 'teal', 0), (.3, 'teal', .13), (1, 'teal', .24)], 'userSpaceOnUse'))
w_srodku(S, gd(jam, .2), 'jc')
# narządy w jamie – samo ledwie widoczne tło
S.g('style="opacity:.3"')
wt = Polygon(cr_pts([(17, 40), (60, 36), (92, 40), (94, 74), (84, 106), (66, 132), (46, 150), (28, 158), (19, 150), (16, 110)], 8, True)).buffer(0)
bryla(S, 'wt', wt, baza='soft', ton='musc', t0=.4, t1=.7, glebia=10, kontur=1.4, rzut=None, blask=.4)
for i, (x, y, rx, ry, r_) in enumerate(((137, 166, 16.5, 15, 20), (236, 164, 17, 15.6, -20), (268, 188, 14, 13, 40), (104, 176, 13, 12, 0))):
    jelito(S, 'jj%d' % i, nieregularna(x, y, rx, ry, r_, .05, 4, i + 2), sciana=2.6, amp=3, lam=7, seed=i, kontur=1.4, ton='musc', t0=.2, t1=.5, dno=.16, rzut=None)
S.eg()
S.eg()

# ------------------------------------------------------------------ mięśnie grzbietu i kręgosłup
tyl_ = Polygon(cr_pts([(12, 262)] + GRAN + [(368, 262)], 8) + cr_pts(L(SCI)[:6], 8)[::-1] + cr_pts(SCI[:6], 8)).buffer(0)
S.path(gd(tyl_, .2), fill='bone', fop=.55)
S.add('<g>')
for s, P_ in ((1, GRZ), (-1, L(GRZ))):
    g = WW(P_)
    nm = 'gz%d' % (s + 1)
    S.path(gd(g, .15), fill=S.lingrad(nm, 0, 338, 0, 404, [(0, 'musc', .5), (.5, 'musc', .34), (1, 'musc', 0)], 'userSpaceOnUse'))
    peczki4(S, g.buffer(-5), lambda x, y, s=s: 1.57 + s * .3, n=70, L=7, w=1.3, kolor=S.lingrad(nm + 'p', 0, 338, 0, 398, [(0, 'cc', .24), (1, 'cc', 0)], 'userSpaceOnUse'), op=1, seed=4, odst=7.4)
S.eg()

# przestrzeń zaotrzewnowa: pas tkanki łącznej między otrzewną a tylną ścianą
prz = Polygon(OTR + OTR2 + [(368, 262)] + cr_pts(GRAN, 8)[::-1] + [(12, 262)]).buffer(0)
prz = prz.union(Polygon([(16, 200), (12, 262), (29, 296), (60, 290), (30, 225)])).union(Polygon(L([(16, 200), (12, 262), (29, 296), (60, 290), (30, 225)]))).difference(jam)
prz = max(prz.geoms, key=lambda q: q.area) if hasattr(prz, 'geoms') else prz
S.path(gd(prz, .15), fill='soft3')
S.path(gd(prz, .15), fill='hi', fop=.34)

# boczna ściana brzucha: trzy cienkie warstwy
for s, P_ in ((0, SCI), (1, L(SCI))):
    c = cr_pts(P_, 10)
    g = vtube(c, lambda s_, t: float(np.interp(t, [0, .07, .16, .3, 1], [1.6, 3, 9, 14, 13])))[0]
    d = gd(g, .12)
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.72)
    for o_ in (-2.4, 2.4):
        S.path(smooth(offset_poly(c, o_)[22::6]), stroke='bg', sw=1.1, sop=.75)
        S.path(smooth(offset_poly(c, o_ + .5)[22::6]), stroke='cc', sw=.7, sop=.4)
    S.path(d, stroke='cc', sw=1.4)
for s, P_ in ((0, PSO), (1, L(PSO))):
    g = WW(P_)
    n = 'ps%d' % s
    bryla(S, n, g, baza='musc', ton='musc', t0=.05, t1=.6, glebia=9, kontur=0, rzut=(1.4, 2), blask=.42)
    peczki4(S, g.buffer(-3.2), lambda x, y, s=s: 1.3 + s * .5, n=60, L=7.4, w=1.5, op=.24, seed=6 + s, odst=6)
    S.uz(n, stroke='cc', sw=1.8)
for s, P_ in ((0, CZW), (1, L(CZW))):
    g = WW(P_)
    n = 'cz%d' % s
    bryla(S, n, g, baza='musc', ton='musc', t0=.05, t1=.6, glebia=7, kontur=0, rzut=(1.4, 2), blask=.42)
    peczki4(S, g.buffer(-2.4), lambda x, y, s=s: .12 * (-1 if s else 1), n=46, L=9, w=1.5, op=.24, seed=8 + s, odst=5.6)
    S.uz(n, stroke='cc', sw=1.7)
g = WW(KRG)
kan = nieregularna(190, 325, 14.6, 10.6, 0, .03, 3, 1)
bryla(S, 'kr', g, baza='bone', ton='yel', t0=.02, t1=.22, glebia=9, kontur=0, rzut=(1.2, 1.6), blask=.4)
jamki(S, g.buffer(-4).difference(kan.buffer(3)), n=230, L=2.4, w=2.2, op=.34, seed=3, odst=5)
S.uz('kr', stroke='cc', sw=1.9)
S.path(gd(kan), fill='bg', stroke='cc', sw=1.3)
S.path(gd(kan), fill='soft4', fop=.6)
S.ellipse(190, 326, 8.6, 6.4, fill='soft3', stroke='cc', sw=.9, sop=.55)

# ------------------------------------------------------------------ luźna tkanka łączna: płatki tłuszczu i włókienka
nar = unary_union([ner[1].buffer(1.6), ner[-1].buffer(1.6), AO.buffer(2), ZG.buffer(2), OW.buffer(2), OZ.buffer(2), DW.buffer(2), g_tr.buffer(2)])
mie = unary_union([WW(P_).buffer(1.6) for P_ in (PSO, L(PSO), CZW, L(CZW), KRG)] + [vtube(cr_pts(P_, 10), lambda a, b: 16)[0] for P_ in (SCI, L(SCI))])
lz = prz.buffer(-3).difference(nar).difference(mie)
tluszcz4(S, lz, r=5, seed=5, op=.5, fop=.3)

# granica tylna
dg = smooth(GRAN)
S.path(dg, stroke='bg', sw=5.2, sop=.7)
S.path(dg, stroke='oth', sw=3)

# ------------------------------------------------------------------ narządy pierwotnie zaotrzewnowe: nerki i moczowody (fiolet)
PIR = [((-1.12, -.8), (-1.95, -1.54), (-.62, -1.7)), ((.24, -.62), (.08, -1.68), (1.46, -1.34)), ((.62, .04), (2.24, -.64), (2.26, .44)), ((.02, .74), (1.6, 1.08), (.32, 1.34)), ((-.98, .84), (-.48, 1.4), (-1.8, 1.4))]


def nerka(s):
    n = 'ne%d' % (s + 1)
    K = lambda u, v: Kn(u, v, s)
    bryla(S, n, ner[s], baza='soft4', ton='mix', t0=.22, t1=.55, glebia=8, kontur=0, rzut=(1.4, 2.4), blask=.4)
    D = ''
    for (wx, wy), (ax, ay), (bx, by) in PIR:
        mx, my = (ax + bx) / 2, (ay + by) / 2
        P_ = [K(wx, wy), K(ax * .86 + wx * .14, ay * .86 + wy * .14), K(ax * .72 + mx * .28 + (mx - wx) * .1, ay * .72 + my * .28 + (my - wy) * .1), K(mx + (mx - wx) * .16, my + (my - wy) * .16),
              K(bx * .72 + mx * .28 + (mx - wx) * .1, by * .72 + my * .28 + (my - wy) * .1), K(bx * .86 + wx * .14, by * .86 + wy * .14)]
        D += smooth(P_, True)
    S.path(D, fill='bg', fop=.5)
    S.path(D, fill='mix', fop=.55, stroke='cc', sw=.9, sop=.6)
    # wnęka: naczynia i miedniczka
    z = WW([K(u, v) for u, v in [(-2.2, -.5), (-1.7, -.36), (-1.3, -.52), (-.7, -.56), (-.2, -.54), (.24, -.3), (.34, .08), (.22, .44), (-.2, .7), (-.7, .66), (-1.3, .64), (-1.8, .46), (-2.4, .62), (-2.5, 0)]])
    S.path(gd(z, .1), fill='soft3', stroke='cc', sw=.9, sop=.6)
    S.uz(n, stroke='cc', sw=1.8)
    c = cr_pts([K(-3.5, .56), K(-3.0, .34), K(-2.3, .2), K(-1.4, .12), K(-.56, .06)], 10)
    g = vtube(c, lambda s_, u: float(np.interp(u, [0, .4, .75, 1], [2.6, 3.2, 6, 9.6])))[0].union(Point(K(-3.5, .56)).buffer(1.3)).buffer(-1).buffer(1.4)
    S.path(gd(g, .1), fill='bg')
    S.path(gd(g, .1), fill='soft4')
    S.path(gd(g, .1), fill='mix', fop=.28, stroke='cc', sw=1.2)
    naczynie(S, [K(-1.0, -.3), K(-1.7, -.2), K(-2.4, -.3), K(-3.3, -.66)], 2.6, 3.4, 'ven', swiatlo=False)


nerka(-1)
nerka(1)
for x in (134, 246):
    S.circle(x, 249.6, 4.6, fill='bg')
    S.circle(x, 249.6, 4.6, fill='soft4')
    S.circle(x, 249.6, 4.6, fill='mix', fop=.45, stroke='cc', sw=1.4)
    S.circle(x, 249.6, 1.7, fill='cc', fop=.75)

# ------------------------------------------------------------------ wielkie naczynia
for n, g, k, w in (('zg', ZG, 'ven', 2.6), ('ao', AO, 'art', 3.6)):
    bryla(S, n, g, baza=k, ton='cc', t0=0, t1=.1, glebia=5, kontur=1.7, rzut=(1.2, 1.8), blask=.35)
    wkleslosc(S, n + 'w', g.buffer(-w), dno=k, op=.34, glebia=3.4, kontur=.9)

# ------------------------------------------------------------------ narządy przyrośnięte wtórnie (beż z żółtą obwódką)
rn = random.Random(11)
rdz = g_tr.buffer(-3.2)
c, q, L_ = [], 0, rdz.exterior.length
while q < L_:
    e = rn.uniform(3, 4.2)
    c.append(rdz.exterior.interpolate(q + e).buffer(e))
    q += e * 1.72
g_tr = unary_union([rdz] + c).buffer(.7).buffer(-1).buffer(.3)


def obwodka(g):
    d = gd(g, .15)
    S.path(d, stroke='cc', sw=7.4, sop=.55)
    S.path(d, stroke='hi', sw=6)


obwodka(DW)
obwodka(g_tr)
bryla(S, 'tr', gd(g_tr, .12), baza='soft', ton='musc', t0=.14, t1=.42, glebia=7, kontur=0, rzut=None, blask=.4)
zraziki(S, g_tr.buffer(-1.2), n=70, r=4.2, kolor='cc', op=.34, sw=1, seed=5)
S.uz('tr', stroke='cc', sw=1.8)
jelito(S, 'dw', DW, sciana=3.4, amp=4, lam=8, seed=3, kontur=1.8, t0=.14, t1=.45, dno=.26, rzut=None)
for n, g, sd in (('ow', OW, 4), ('oz', OZ, 7)):
    obwodka(g)
    jelito(S, n, g, sciana=3.8, amp=5, lam=15, seed=sd, kontur=1.8, t0=.14, t1=.45, dno=.26, rzut=None)

# ------------------------------------------------------------------ krezka jelita cienkiego (ucięty początek) i otrzewna
kr = Polygon(cr_pts(KRE[0], 6) + cr_pts(KRE[1], 6)).buffer(0)
S.path(gd(kr, .1), fill='bg')
S.path(gd(kr, .1), fill='soft3')
rysuj_rurki(S, [([(197.6, 194), (197.4, 182), (197.4, 168.4)], 2.6, 2.6)], 'art', obrys=1)
rysuj_rurki(S, [([(202.4, 194), (202.4, 182), (202.2, 168.4)], 2.8, 2.8)], 'ven', obrys=1)
for P_ in (OTR, OTR2):
    d = polyline(LineString(P_).simplify(.08).coords)
    S.path(d, stroke='bg', sw=6.4, sop=.8)
    S.path(d, stroke='teal', sw=4)
    S.path(d, stroke='bg', sw=1, sop=.35)
S.path('M192 168L207.4 168', stroke='cc', sw=1.2, sop=.6)
S.rect(0, 0, 380, 45, fill='bg')
S.rect(0, 44, 380, 28, fill=S.lingrad('wg', 0, 44, 0, 72, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
if not BEZ:
    S.text(8, 18, 'Przestrzeń zaotrzewnowa', 14, 700)
    S.text(8, 34, 'przekrój na wysokości 2. kręgu lędźwiowego, widok od dołu', 11.5, 500, op=.8)
    S.text(190, 54, 'przód', 11.5, 500, 'middle', op=.8)
    S.text(24, 54, '← prawa', 11.5, 500, op=.8)
    S.text(356, 54, 'lewa →', 11.5, 500, 'end', op=.8)
    S.text(190, 76, 'jama otrzewnej', 13, 650, 'middle', fill='teal')

    podp(S, 24, 130, ['okrężnica', 'wstępująca'])
    S.leader([(54, 150), (54, 200)])
    S.text(112, 104, 'dwunastnica', anchor='middle')
    S.leader([(114, 109), (118, 218)])
    S.text(196, 104, ['żyła główna', 'dolna'], anchor='middle')
    S.leader([(177, 124), (158, 246)])
    S.text(250, 104, 'aorta', anchor='middle')
    S.leader([(251, 109), (212, 243)])
    S.text(356, 104, ['otrzewna', 'ścienna'], anchor='end', fill='teal')
    S.leader([(309, 124), (270, 216.6)])
    podp(S, 356, 158, ['okrężnica', 'zstępująca'], strona='p')
    S.leader([(330, 178), (333, 222)])
    S.text(192.6, 210.6, 'trzustka', anchor='middle')

    podp(S, 5, 364, ['przestrzeń', 'zaotrzewnowa'], size=13)
    S.leader([(38, 351), (37, 262)])
    S.text(5, 414, 'nerka prawa')
    S.leader([(73, 409.6), (92, 396), (80, 287)])
    S.text(100, 414, ['mięsień', 'lędźwiowo-', '-udowy'])
    S.leader([(121, 401), (137, 304)])
    S.text(191, 414, 'kręgosłup', anchor='middle')
    S.leader([(190, 401), (190, 372)])
    S.text(191, 432, 'tył', 11.5, 500, 'middle', op=.8)
    S.text(256, 414, 'moczowód', anchor='middle')
    S.leader([(255, 401), (246.4, 250)])
    S.text(374, 414, ['mięsień', 'czworoboczny', 'lędźwi'], anchor='end')
    S.leader([(322, 403), (290, 324)])
    S.text(374, 366, ['nerka', 'lewa'], anchor='end')
    S.leader([(338, 354), (319, 286)])
    for n, x, y, k in ((1, 290, 230, 'teal'), (2, 190, 265, 'oth')):
        S.num(x, y, n, r=7.8, fill=k, size=12.5, tcol='bg')
if not BEZ:
    y = 456
    S.path('M8 %sL372 %s' % (y, y), stroke='cc', sw=.9, sop=.3)
    S.text(8, y + 18, 'Ograniczenia', 14, 700)
    for i, (n, k, a, b) in enumerate(((1, 'teal', 'przód', 'otrzewna ścienna'), (2, 'oth', 'tył', 'kręgosłup i mięśnie tylnej ściany'), ('↑', 'bg', 'góra', 'sięga pod przeponę'), ('↓', 'bg', 'dół', 'przechodzi w tkankę łączną miednicy'))):
        q = y + 36 + i * 18
        S.num(16, q - 4.2, n, r=7.6, fill=k, size=12, tcol='bg' if k != 'bg' else 'cc')
        S.text(30, q, a, 12.5, 650)
        S.text(68, q, b, 12.5, 500)
    y += 98
    S.text(8, y + 18, 'Narządy', 14, 700)
    q = y + 36
    S.rect(8, q - 10, 17, 12, 3.4, fill='soft4')
    S.rect(8, q - 10, 17, 12, 3.4, fill='mix', fop=.35, stroke='cc', sw=1.3)
    S.text(30, q, 'pierwotnie zaotrzewnowe', 12.5, 650)
    S.text(30, q + 14, 'nerki, moczowody; nadnercza leżą wyżej', 11.5, 500, op=.8)
    q += 34
    S.rect(9, q - 9, 15, 10, 2.6, fill='soft', stroke='cc', sw=5)
    S.rect(9, q - 9, 15, 10, 2.6, fill='soft', stroke='hi', sw=2.8)
    S.text(30, q, 'przyrośnięte wtórnie', 12.5, 650)
    S.text(30, q + 14, ['dwunastnica (bez części górnej), trzustka,', 'okrężnica wstępująca i zstępująca'], 11.5, 500, op=.8)
zapisz10(S)
