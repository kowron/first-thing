import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K8_wspolne import *
FINAL = 'final' in sys.argv
NAP = 'bez' not in sys.argv
S = Rys('przepony-miednicy', 640, 'Dwa przekroje czołowe dna miednicy żeńskiej, widok od przodu: przez pochwę z dwiema płytami mięśniowymi i przez odbyt z jedną płytą')


class Uk:
    """odległość od linii pośrodkowej i y -> rysunek; druga strona minimalnie inna, żeby nie było lustra"""
    def __init__(s, cx, k=1, y0=0, dy=0):
        s.cx, s.k, s.y0, s.dy = cx, k, y0, dy

    def __call__(s, P_, zn=1):
        return [(s.cx + zn * d * s.k * (1 if zn > 0 else .99), s.dy + (y - s.y0 + (0 if zn > 0 else .7 * math.sin(y / 19))) * s.k) for d, y in P_]


def wklej(name, g, seed, r, op=.42, fill=True):
    if fill:
        S.path(gd(g), fill='bg')
        S.path(gd(g), fill='soft3')
    tluszcz(S, g.buffer(-1.4), r, op=op, sw=.8, seed=seed, fill='bg', fop=.3)


OI = [(88.5, 60), (87.6, 74), (85.5, 95), (83, 112), (80, 135), (77, 162), (73.5, 190), (70, 214), (67, 230), (75, 225), (83, 226), (87, 212), (90.5, 185), (94, 155), (96.5, 125), (96.5, 107), (91.5, 98), (90, 80)]
OIW = [[(88, 92), (86.5, 120), (83.5, 150), (80, 180), (75.5, 210), (73, 224)], [(91, 104), (90.5, 125), (87.5, 155), (84, 185), (80, 208), (77.5, 223)], [(94.5, 112), (93.7, 130), (91, 158), (87.5, 185), (84, 206), (81, 222)]]
BL = [(97, 106), (96.5, 125), (94, 155), (90.5, 185), (86.5, 212), (83.5, 228)]
KG = [(90, 40), (91, 62), (90, 82), (91.5, 98), (97, 107), (104, 106), (109.5, 96), (112, 80), (113, 60), (113, 40)]
KGB = [(90, 77), (90, 84), (91.5, 98), (97, 107), (104, 106), (109.5, 96), (112, 84), (112.5, 77)]
OE = [(98, 105), (107, 112), (115, 130), (119, 165), (117, 200), (108, 228), (92, 236), (88, 224), (91, 200), (95, 160), (97, 128)]


def sciana(u, zn, s, kosc_d, fas, seed, oi=OI, kg=KG):
    """boczna ściana miednicy: zasłaniacze, błona zasłonowa, kości, powięź zasłonowa"""
    k = u.k
    oe = Polygon(u(cr_pts(OE, 6, True), zn)).buffer(0)
    y0_, y1_ = u([(0, 150), (0, 236)])[0][1], u([(0, 150), (0, 236)])[1][1]
    S.path(gd(oe), fill=S.lingrad('oe' + s, 0, y0_, 0, y1_, [(0, 'musc', .34), (1, 'musc', .04)], 'userSpaceOnUse'))
    S.path(''.join(linia(u([(100 + 5 * i, 112 + 5 * i), (103 + 4.6 * i, 150), (101 + 4 * i, 190), (95 + 3 * i, 226 - 2 * i)], zn)) for i in range(4)), stroke='bg', sw=1, sop=.45)
    g = Polygon(u(cr_pts(oi, 6), zn)).buffer(0)
    miesien(S, 'oi' + s, g, [u(cr_pts(P_, 8), zn) for P_ in OIW], kontur=1, t0=0, t1=.25, rzut=None, op=.4)
    S.path(gd(g), fill='bg', fop=.34)
    d = linia(u(BL, zn))
    S.path(d, stroke='bone', sw=2.6 * k)
    S.path(d, stroke='cc', sw=1, sop=.5)
    kosc(S, 'kg' + s, Polygon(u(cr_pts(kg, 8), zn)).buffer(0).difference(box(0, u([(0, 0)])[0][1] if u is A else 0, 380, u([(0, 42 if u is A else 79)])[0][1])), seed=seed, gest=.8)
    kosc(S, 'ra' + s, W(u(kosc_d, zn)), seed=seed + 4, gest=.9)
    d = linia(u(fas, zn))
    S.path(d, stroke='bg', sw=4.6 * k)
    S.path(d, stroke='oth', sw=2.6 * k)


def luk(u, zn):
    x, y = u([(80.6, 120.5)], zn)[0]
    S.ellipse(x, y, 4.2 * u.k, 6.6 * u.k, fill='bg', stroke='oth', sw=2.4 * u.k, rot=-14 * zn)
    S.ellipse(x, y, 5.3 * u.k, 7.7 * u.k, stroke='cc', sw=1, rot=-14 * zn, sop=.85)


# =====================================================================  PANEL A: przekrój przez pochwę
CA, TOP = 190, 46
A = Uk(CA)
FAS = [(88, TOP - 4), (87, 62), (85, 86), (82.5, 110), (79.5, 135), (76.5, 162), (73, 190), (69.5, 214), (66.5, 232)]
SKORA = [(4.5, 303), (6, 312), (13, 320), (24, 324), (38, 321.5), (49, 314), (57, 305), (62, 300.5), (68, 301), (78, 306), (92, 313.5), (106, 319), (120, 323)]
RAM = [(64, 236), (68, 228), (75, 224.5), (82, 229), (85.5, 240), (84, 252), (78, 261), (70, 263.5), (64.5, 258), (62.5, 247)]
LEV = [(81.4, 121), (74.5, 130), (64.5, 143), (54, 160), (44.5, 179), (36.5, 198), (30.5, 216), (27, 232)]
lev_w = interp([(0, 5), (.12, 7), (.4, 9), (.8, 9.6), (1, 8.6)])
POCH_Z = [(33.5, 93), (35, 106), (34, 124), (31, 146), (27.5, 168), (24, 190), (20.5, 211), (17.8, 230), (15.8, 248), (14.2, 264), (12, 280), (9.5, 290)]
POCH_W = [(28, 95), (29.3, 106), (28.6, 124), (26, 146), (22.6, 168), (19, 190), (15.6, 211), (12.8, 230), (10.8, 248), (9, 264), (6.8, 280), (4.6, 291)]

# ---- część nadprzeponowa
fP, fL = A(cr_pts(FAS, 8)), A(cr_pts(FAS, 8), -1)
lP, lL = A(cr_pts(LEV, 8)), A(cr_pts(LEV, 8), -1)
nad = Polygon([q for q in fL if q[1] <= 122] + lL + lP[::-1] + [q for q in fP if q[1] <= 122][::-1]).buffer(0)
S.ks('nad', gd(nad))
S.uz('nad', fill='bg')
S.uz('nad', fill='soft2')
S.uz('nad', fill=S.radgrad('nadg', .5, .3, .62, [(0, 'bg', .3), (.6, 'oth', .02), (1, 'oth', .2)]))
S.wyt('nad')
# wiotka tkanka łączna wokół szyjki i pochwy, drobne naczynia (tło)
D = ''
for zn in (1, -1):
    for P_ in ([(24, 64), (44, 60), (66, 66), (86, 62)], [(30, 84), (48, 88), (64, 84), (82, 92)], [(36, 112), (50, 106), (63, 112), (76, 110)], [(34, 134), (44, 130), (54, 136), (62, 134)], [(30, 160), (38, 156), (46, 160)], [(26, 186), (33, 183), (37, 186)]):
        D += linia(A(P_, zn))
S.path(D, stroke='oth', sw=1, sop=.3)
D = ''
for zn in (1, -1):
    for x, y, r, rr in ((44, 76, 4.2, 0), (55, 72, 3, 1), (45, 98, 3, 1), (56, 94, 4.4, 0), (45.5, 121, 3.2, 0)):
        x, y = A([(x, y)], zn)[0]
        c = 'art' if rr else 'ven'
        S.g('style="opacity:.6"')
        S.ellipse(x, y, r * 1.15, r * .9, fill=c, fop=.35, stroke=c, sw=1.3, rot=20 * zn)
        S.eg()
S.eg()
# ---- ciało poniżej przepon: udo, podściółka
skP, skL = A(cr_pts(SKORA, 8)), A(cr_pts(SKORA, 8), -1)
cialo = Polygon(skL[::-1] + skP + [(CA + 122, 232), (CA - 122, 232)]).buffer(0)
S.ks('pod', gd(cialo))
S.uz('pod', fill=S.lingrad('podg', 0, 232, 0, 268, [(0, 'soft3', 0), (1, 'soft3', .7)], 'userSpaceOnUse'))
S.wyt('pod')
S.path(gd(LineString(skL[::-1] + skP).buffer(4)), fill='musc', fop=.3)
S.eg()
for zn in (1, -1):
    s = 'p' if zn > 0 else 'l'
    # dół kulszowo-odbytniczy (część przednia między przeponami)
    lg, _ = pas_zm(A(LEV, zn), lev_w)
    dol = Polygon([p for p in A(cr_pts(FAS, 8), zn) if p[1] > 119] + A([(66, 241), (17, 241), (18.5, 230)], zn) + A(cr_pts(LEV, 8), zn)[::-1]).buffer(0)
    S.path(gd(dol), fill='bg')
    S.path(gd(dol), fill='soft3')
    wklej('dol' + s, dol.difference(lg.buffer(1.2)), 11 + zn, 5.4, fill=False)
    # tłuszcz podskórny
    opu = W(A([(17, 258), (30, 256), (39, 266), (39, 286), (30, 297), (17, 298), (11, 284), (13, 268)], zn))
    nog = W(A([(56, 262), (70, 258), (85, 264), (86, 280), (72, 290), (58, 284)], zn))
    pt = Polygon(A([(17, 262), (62, 262), (70, 268), (88, 262), (100, 262), (122, 270), (122, 330), (2, 330)], zn)).intersection(cialo.buffer(-5))
    wklej('pt' + s, pt.difference(unary_union([opu, nog])).difference(box(CA - 14, 250, CA + 14, 330)), 21 + zn, 6.8, .3, False)
    sciana(A, zn, s, RAM, FAS, 3 + zn)
# ---- przepona moczowo-płciowa
UGD = Polygon([(CA - 64, 241), (CA + 64, 241), (CA + 62.6, 249), (CA + 64.5, 258), (CA - 64.5, 258), (CA - 62.6, 249)]).buffer(0)
rnd = random.Random(3)
WL = []
for i, y in enumerate((243.7, 246.5, 249.3, 252.1, 254.9)):
    x = CA - 62 + rnd.uniform(0, 6)
    while x < CA + 56:
        l = rnd.uniform(18, 40)
        x1 = min(CA + 62, x + l)
        WL.append([(x, y + rnd.uniform(-.3, .3)), ((x + x1) / 2, y + rnd.uniform(-.8, .8)), (x1, y + rnd.uniform(-.3, .3))])
        x += l + rnd.uniform(2, 5)
miesien(S, 'ugd', UGD, WL, kontur=0, t0=.3, t1=.7, op=.5, rzut=(0, 3))
for y in (241, 258):
    S.path('M%s %sH%s' % (f(CA - 64), y, f(CA + 64)), stroke='cc', sw=2.6)
    S.path('M%s %sH%s' % (f(CA - 64), y, f(CA + 64)), stroke='oth', sw=1.2)
# ---- pochwa i szyjka
zP, zL = A(cr_pts(POCH_Z, 8)), A(cr_pts(POCH_Z, 8), -1)
wP, wL = A(cr_pts(POCH_W, 8)), A(cr_pts(POCH_W, 8), -1)
swiatlo = Polygon(wL[::-1] + [(CA - 24, 90), (CA - 18, 91), (CA - 10, 100), (CA + 10, 100), (CA + 18, 91), (CA + 24, 90)] + wP).buffer(0)
S.ks('sw', gd(swiatlo))
S.uz('sw', fill='bg')
S.uz('sw', fill='soft')
S.uz('sw', fill=S.lingrad('swg', CA - 30, 0, CA + 30, 0, [(0, 'musc', .55), (.28, 'musc', .22), (.6, 'musc', .14), (1, 'musc', .42)], 'userSpaceOnUse'))
S.wyt('sw')
D = D2 = ''
rnd = random.Random(8)
y = 139
while y < 286:
    w = [a for a in wP if a[1] >= y][0][0] - CA - 1
    # zmarszczki: krótkie wałeczki schodzące się ku słupowi pośrodkowemu
    for z in () if 157 < y < 174 else (1, -1):
        a, b = w * rnd.uniform(.9, 1), w * rnd.uniform(.12, .3)
        dy = rnd.uniform(-1, 1)
        q = linia([(CA + z * a, y + dy - 1.6), (CA + z * (a * .6 + b * .4), y + dy + rnd.uniform(-.6, 1)), (CA + z * b, y + dy + 1.8)])
        D += q
    if w > 9 and not 155 < y < 174:
        D2 += linia([(CA - w * .16, y + 3.4), (CA + rnd.uniform(-1, 1), y + 4.4), (CA + w * .16, y + 3.2)])
    y += 5.4 + w * .06
S.path(D + D2, stroke='bg', sw=2.6, sop=.6, attrs='transform="translate(0 -1.7)"')
S.path(D, stroke='cc', sw=1, sop=.34)
S.path(D2, stroke='cc', sw=.9, sop=.22)
S.uz('sw', fill=S.lingrad('swg2', 0, 100, 0, 158, [(0, 'cc', .34), (.45, 'cc', .22), (1, 'cc', 0)], 'userSpaceOnUse'))
S.eg()
for s, z, w, sk in (('p', zP, wP, 1), ('l', zL, wL, -1)):
    luk_ = [(CA + sk * a, b) for a, b in cr_pts([(28, 95), (26, 91.5), (22.5, 91), (19.5, 93), (18.8, 86), (22.5, 82), (28.5, 82.5), (32, 87), (33.5, 93)], 6)]
    sc = Polygon(z + w[::-1] + luk_).buffer(0).buffer(.6).buffer(-.6)
    os1 = [[((a[0] + (b[0] - a[0]) * u), a[1]) for a, b in zip(z, w)] for u in (.36, .7)]
    miesien(S, 'pw' + s, sc, os1, kontur=1.6, t0=0, t1=.32, op=.4, rzut=None)
SZ = [(0, 36), (17, 36), (17.6, 55), (18.6, 72), (19.6, 90), (20.4, 106), (19.5, 119), (13.5, 127), (6, 129.4), (1.8, 129)]
KAN = [(1.8, 132), (2.3, 126), (5, 116), (6.6, 104), (6.2, 92), (4, 80), (2.4, 68), (2, 55), (2.4, 36)]
SZY = Polygon(A(cr_pts(SZ, 8)) + A(cr_pts(SZ, 8), -1)[::-1]).buffer(0)
KANG = Polygon(A(cr_pts(KAN, 8)) + A(cr_pts(KAN, 8), -1)[::-1]).buffer(0)
SZG = SZY.difference(KANG)
S.path(gd(SZY), fill='cc', fop=.12, attrs='transform="translate(1.6 3)"')
bryla(S, 'szy', SZG, baza='musc', ton='art', t0=0, t1=.3, glebia=8, kontur=0, rzut=None, blask=.35)
peczki(S, SZG.difference(KANG.buffer(5)).buffer(-1.6).intersection(box(0, 50, 380, 140)), lambda x, y: 0, n=46, L=7, w=.9, op=.24, seed=9, odst=5)
S.wyt('szy')
S.path(gd(KANG.buffer(4.2)), fill='bg')
S.path(gd(KANG.buffer(4.2)), fill='soft', stroke='cc', sw=.8, sop=.35)
S.eg()
kn = KANG.intersection(SZY)
S.ks('kan', gd(kn))
S.uz('kan', fill='bg')
S.uz('kan', fill='musc', fop=.32)
FP = ''.join(linia([(CA + z * 1, y + 5), (CA + z * 3.6, y + 1.2), (CA + z * 6.5, y - 2.4)]) for y in range(66, 122, 5) for z in (1, -1))
S.wyt('kan')
S.path(FP, stroke='bg', sw=1.8, sop=.8)
S.path(FP, stroke='musc', sw=.8, sop=.8)
S.eg()
S.uz('szy', stroke='cc', sw=1.8)
# ---- wrota dźwigacza: poświata między wolnymi brzegami
gl = S.radgrad('hi', .5, .5, .5, [(0, 'hi', 1), (.45, 'hi', .75), (1, 'hi', 0)])
for zn in (1, -1):
    x, y = A([(22.6, 229)], zn)[0]
    S.ellipse(x, y, 11, 15, fill=gl)
# ---- dźwigacz, łuk ścięgnisty, części płciowe zewnętrzne
for zn in (1, -1):
    q = lambda P_: A(P_, zn)
    s = 'p' if zn > 0 else 'l'
    lg, lp = pas_zm(q(LEV), lev_w)
    lg = lg.union(Point(lp[-1]).buffer(4.25)).buffer(0)
    miesien(S, 'le' + s, lg, rownolegle(lp, lev_w, (-.3, -.1, .1, .3)), kontur=2, t0=.42, t1=.85, op=.5, rzut=(1.6, 3))
    luk(A, zn)
    # odnoga łechtaczki z mięśniem kulszowo-jamistym, spłaszczona przy gałęzi kości
    km = W(q([(58.5, 262), (56, 268), (58, 275), (65, 280.5), (74, 281), (81.5, 276), (84.5, 268.5), (83, 262), (77, 265), (69, 266.5), (63, 264)]))
    miesien(S, 'kj' + s, km, [q(cr_pts([(60, 270), (66, 276.5), (74, 277.5), (80.5, 273)], 6))], kontur=1.3, rzut=(.8, 1.6), t0=.05, t1=.35)
    od = W(q([(61, 264.5), (68, 266.5), (76, 266), (81, 264.5), (79.5, 270), (73, 274.4), (66, 273.6), (61.5, 269.6)]))
    S.path(gd(od), fill='bg'); S.path(gd(od), fill='soft4'); S.path(gd(od), fill='mix', fop=.18)
    gabczasta(S, od.buffer(-1), r=1.2, kolor='mix', op=.45, seed=5 + zn, gest=.8)
    S.path(gd(od), stroke='cc', sw=1, sop=.8)
    # opuszka przedsionka z mięśniem opuszkowo-gąbczastym: wzdłuż ujścia pochwy
    og = W(q([(18, 261.5), (27, 260.5), (33, 266), (35.5, 277), (33, 289), (25.5, 297), (17.5, 299), (13.4, 293), (13.4, 280), (15, 269)]))
    miesien(S, 'og' + s, og, [q(cr_pts([(27, 263.5), (31, 270), (32, 279), (29.5, 288), (23, 295)], 6))], kontur=1.3, rzut=(1, 1.8), t0=.05, t1=.35)
    op_ = W(q([(18.6, 264.5), (23.5, 264.2), (27.5, 269.5), (28.6, 278), (26, 287), (20.5, 293), (16, 293), (14.2, 287), (14.6, 277), (16.2, 269.5)]))
    S.path(gd(op_), fill='bg'); S.path(gd(op_), fill='soft4'); S.path(gd(op_), fill='mix', fop=.18)
    gabczasta(S, op_.buffer(-1), r=1.3, kolor='mix', op=.45, seed=15 + zn, gest=.8)
    S.path(gd(op_), stroke='cc', sw=1, sop=.8)
    # warga mniejsza
    wm = W(q([(9.3, 289), (12.2, 296), (11.4, 306), (7, 313), (4.2, 308), (4.4, 297)]))
    S.path(gd(wm), fill='bg'); S.path(gd(wm), fill='musc', fop=.42, stroke='cc', sw=1.2)
for A_ in (skP, skL):
    S.path(ring_d(list(LineString(A_[7:]).simplify(.25).coords), False), stroke='cc', sw=1.9)
# wygaszenia
S.rect(66, TOP - 14, 248, 36, fill=S.lingrad('wyg', 0, TOP, 0, TOP + 20, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
S.rect(62, 109, 36, 227, fill=S.lingrad('wbl', 73, 0, 92, 0, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
S.rect(282, 109, 36, 227, fill=S.lingrad('wbp', 307, 0, 288, 0, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))

# =====================================================================  PANEL B: przekrój przez odbyt
KB, YB, CB = .84, 402, 190
B = Uk(CB, KB, 82, YB)
FASB = [(88.5, 60), (86.5, 82), (84.5, 104), (81.5, 126), (78, 150), (74.5, 174), (71, 198), (69.5, 214)]
TUB = [(68, 226), (71, 214), (79, 206), (90, 203.5), (102, 208), (109, 221), (108.5, 240), (101, 256), (89, 263), (77, 260), (69, 249), (66.5, 237)]
LEVB = [(81.4, 121), (73.5, 131.5), (62, 146), (50, 162), (40, 178), (33, 194), (29, 210), (27.2, 226), (26.4, 244)]
levb_w = interp([(0, 5), (.12, 7), (.4, 9), (.75, 8.4), (1, 4.2)])
SKB = [(9, 291), (15, 296), (24, 304.5), (37, 315), (54, 323), (73, 326.5), (93, 325), (110, 319), (124, 312)]
OZ = [(36, 60), (38.5, 84), (40, 106), (39, 130), (35, 152), (29, 172), (24.4, 190), (22.4, 206), (22, 226), (21.8, 250), (21, 272), (18.5, 287)]
OW = [(30, 60), (32.2, 84), (33.6, 106), (32.6, 130), (28.4, 152), (22, 172), (16.4, 190), (12.8, 206), (11.4, 226), (10.8, 250), (10.4, 272), (11, 288)]
fP, fL = B(cr_pts(FASB, 8)), B(cr_pts(FASB, 8), -1)
lP, lL = B(cr_pts(LEVB, 8)), B(cr_pts(LEVB, 8), -1)
ya = B([(0, 122)])[0][1]
nad = Polygon([q for q in fL if q[1] <= ya] + lL + lP[::-1] + [q for q in fP if q[1] <= ya][::-1]).buffer(0)
S.ks('nab', gd(nad))
S.uz('nab', fill='bg')
S.uz('nab', fill='soft2')
S.uz('nab', fill=S.radgrad('nabg', .5, .3, .62, [(0, 'bg', .3), (.6, 'oth', .02), (1, 'oth', .2)]))
D = ''
for zn in (1, -1):
    for P_ in ([(42, 92), (56, 88), (70, 94), (84, 92)], [(42, 112), (54, 108), (66, 114), (78, 112)], [(41, 130), (50, 128), (59, 133), (67, 131)], [(37, 150), (44, 147), (51, 151)], [(32, 170), (38, 168)]):
        D += linia(B(P_, zn))
S.wyt('nab')
S.path(D, stroke='oth', sw=1, sop=.3)
S.eg()
sbP, sbL = B(cr_pts(SKB, 8)), B(cr_pts(SKB, 8), -1)
yb = B([(0, 200)])[0][1]
cialb = Polygon(sbL[::-1] + sbP + [(CB + 124 * KB, yb), (CB - 124 * KB, yb)]).buffer(0)
S.ks('pob', gd(cialb))
S.uz('pob', fill=S.lingrad('pobg', 0, yb, 0, yb + 30, [(0, 'soft3', 0), (1, 'soft3', .7)], 'userSpaceOnUse'))
S.wyt('pob')
S.path(gd(LineString(sbL[::-1] + sbP).buffer(3.6)), fill='musc', fop=.3)
S.eg()
ZW = [[(27, 221), (32, 215), (38.5, 218), (42, 227), (40, 236), (32, 239), (27, 236)], [(27, 238), (34, 240), (42, 238), (45.5, 247), (43.5, 258), (35, 262), (26, 259)], [(26, 262), (34, 264.5), (41, 262), (42, 271), (36.5, 282), (27, 287.5), (22, 284), (23.4, 272)]]
for zn in (1, -1):
    s = 'pb' if zn > 0 else 'lb'
    lg, _ = pas_zm(B(LEVB, zn), lambda t: levb_w(t) * KB)
    dol = Polygon([p for p in B(cr_pts(FASB, 8), zn) if p[1] > ya - 2] + B([(68, 226), (69, 249), (77, 262), (90, 265), (103, 258), (111, 240), (124, 240), (124, 330), (20, 330), (18, 288), (26, 262)], zn) + B(cr_pts(LEVB, 8), zn)[::-1]).buffer(0).intersection(cialb.buffer(-4).union(box(0, YB, 380, yb + 12)))
    S.path(gd(dol), fill='bg')
    S.path(gd(dol), fill='soft3')
    zw = unary_union([W(B(q, zn)) for q in ZW]).buffer(2).buffer(-2)
    wklej('dob' + s, dol.difference(lg.buffer(1.2)).difference(zw.buffer(1.5)), 31 + zn, 5.6, fill=False)
    sciana(B, zn, s, TUB, FASB, 6 + zn, kg=KGB)
# odbytnica i kanał odbytowy
zP, zL = B(cr_pts(OZ, 8)), B(cr_pts(OZ, 8), -1)
wP, wL = B(cr_pts(OW, 8)), B(cr_pts(OW, 8), -1)
sc = Polygon(zL[::-1] + zP).buffer(0) if False else Polygon(zL + zP[::-1]).buffer(0)
sw = Polygon(wL + wP[::-1]).buffer(0)
S.path(gd(sc), fill='cc', fop=.1, attrs='transform="translate(1.4 2.4)"')
bryla(S, 'odb', sc.difference(sw), baza='musc', ton='art', t0=0, t1=.25, glebia=5, kontur=0, rzut=None, blask=.3, lekka=True)
S.path(gd(sc.difference(sw)), fill='bg', fop=.2)
rnd = random.Random(2)
D = ''
for z, w in ((zP, wP), (zL, wL)):
    for i in range(6, len(z) - 3, 3):
        a, b = z[i], w[i]
        n = 1 if a[1] < B([(0, 200)])[0][1] else 2
        for j in range(n):
            t = (j + .5) / n
            D += 'M%s %sh0' % (f(a[0] + (b[0] - a[0]) * t), f(a[1] + rnd.uniform(-.5, .5) + 1.3 * j))
S.path(D, stroke='musc', sw=2.2, sop=.9)
wkleslosc(S, 'swb', sw, dno='musc', op=.26, glebia=9, kontur=0, ciemny=.06, blask=.3)
S.wyt('swb')
y1, y2 = B([(0, 206), (0, 262)])[0][1], B([(0, 206), (0, 262)])[1][1]
D = ''
for u in (-.72, -.36, 0, .36, .72):
    D += linia([(CB + u * 15 * KB, y1 - 6), (CB + u * 11 * KB, (y1 + y2) / 2), (CB + u * 10 * KB, y2)])
S.path(D, stroke='cc', sw=1.1, sop=.4)
S.path(D, stroke='bg', sw=1.2, sop=.7, attrs='transform="translate(1.3 0)"')
S.path('M%s %sh30v24h-30z' % (f(CB - 15), f(y2 + 1)), fill='bg', fop=.45)
S.eg()
for A_ in (zP, zL, wP, wL):
    S.path(ring_d(list(LineString(A_).simplify(.25).coords), False), stroke='cc', sw=1.5)
xo, yo = B([(11, 288)])[0]
S.ellipse(CB, yo + .4, xo - CB, 3, fill='cc', fop=.55, stroke='cc', sw=1)
for zn in (1, -1):
    s = 'pb' if zn > 0 else 'lb'
    lw = lambda t: levb_w(t) * KB
    lg, lp = pas_zm(B(LEVB, zn), lw)
    Z_ = [W(B(q, zn)) for q in ZW]
    zw = unary_union(Z_).buffer(2).buffer(-2)
    miesien(S, 'le' + s, lg.union(Point(lp[-1]).buffer(1.7)), rownolegle(lp, lw, (-.3, -.1, .1, .3)), kontur=1.8, t0=.42, t1=.85, op=.5, rzut=(1.4, 2.6))
    bryla(S, 'zz' + s, zw, baza='musc', ton='art', t0=.1, t1=.45, glebia=5, kontur=0, rzut=(.8, 1.6), blask=.35)
    rnd = random.Random(40 + zn)
    kom = []
    for g in Z_:
        x0, y0, x1, y1 = g.bounds
        P_ = [(x + rnd.uniform(-1, 1), y + rnd.uniform(-.9, .9)) for x in [x0 + 5.4 * i for i in range(6)] for y in [y0 + 4.6 * j for j in range(8)]]
        for c_ in voronoi_diagram(MultiPoint(P_)).geoms:
            c_ = c_.intersection(g.buffer(-1)).buffer(-.9).buffer(.5)
            if c_.geom_type == 'Polygon' and c_.area > 3:
                kom.append(gd(c_, .3))
    S.wyt('zz' + s)
    S.path(''.join(kom), fill='bg', fop=.2, stroke='bg', sw=.7, sop=.55)
    S.path(gd(unary_union([g.boundary for g in Z_]).intersection(zw.buffer(-1.3))), stroke='cc', sw=.9, sop=.5)
    S.eg()
    S.uz('zz' + s, stroke='cc', sw=1.5)
    luk(B, zn)
for A_ in (sbP, sbL):
    S.path(ring_d(list(LineString(A_).simplify(.25).coords), False), stroke='cc', sw=1.8)
x0, x1 = CB - 110, CB + 110
S.rect(x0, 370, 220, YB - 371, fill='bg')
S.rect(x0, YB - 4, 220, 20, fill=S.lingrad('wbg', 0, YB - 1, 0, YB + 15, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
S.rect(x0 - 6, YB + 20, 30, 206, fill=S.lingrad('wcl', x0 + 6, 0, x0 + 22, 0, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
S.rect(x1 - 24, YB + 20, 30, 206, fill=S.lingrad('wcp', x1 - 6, 0, x1 - 22, 0, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))


for zn in (1, -1):      # brzeg skóry przy odbycie
    S.path(linia(B([(18.5, 287), (14.5, 289.5), (11.4, 289)], zn)), stroke='cc', sw=1.4)
if not NAP:
    S.h = 640
    zapisz8(S, FINAL)
    sys.exit()


# =====================================================================  PODPISY
def podpis(bok, y, nazwa, dop, cel, wiersz=0, zal=None, kol='cc'):
    """podpis przy krawędzi (bok 0 = lewa, 1 = prawa); wiersz – od którego wiersza wychodzi odnośnik"""
    nl = [nazwa] if isinstance(nazwa, str) else nazwa
    dl = [] if not dop else ([dop] if isinstance(dop, str) else dop)
    S.label(6 if not bok else 374, y, nl, dl or None, anchor='end' if bok else 'start')
    w = [szer(q, 12.5, 650) for q in nl] + [szer(q, 11.5, 500) for q in dl]
    ly = y - 4.2 + (wiersz * 15 if wiersz < len(nl) else (len(nl) - 1) * 15 + (wiersz - len(nl) + 1) * 13.8)
    x = 6 + w[wiersz] + 4 if not bok else 374 - w[wiersz] - 4
    S.leader([(x, ly)] + ([zal] if zal else []) + [cel])


znak(S, 15, 15, 'A')
S.text(30, 20, 'Z przodu: dwie płyty', 14, 700)
S.text(374, 19.5, 'przekrój czołowy przez pochwę', 11.5, 500, 'end', .8)
S.text(6, 44, 'strona prawa', 11.5, 500, op=.8)
S.text(374, 44, 'strona lewa', 11.5, 500, 'end', .8)
S.text(CA, 43, 'szyjka macicy', 12.5, 650, 'middle')
S.leader([(CA + 13, 48), (CA + 13, 74)])
S.text(CA, 171, 'pochwa', 12.5, 650, 'middle')
a = lambda d, y, zn=1: A([(d, y)], zn)[0]
podpis(0, 100, ['łuk', 'ścięgnisty', 'dźwigacza', 'odbytu'], None, a(80.6, 120.5, -1), 1)
podpis(0, 172, ['powięź', 'zasłonowa'], None, a(75.4, 171, -1), 0)
podpis(0, 214, ['dół', 'kulszowo-', '-odbytniczy'], None, a(58, 205, -1), 0)
podpis(0, 270, ['gałąź kości', 'kulszowej'], None, a(76, 246, -1), 0)
podpis(1, 118, ['dźwigacz', 'odbytu'], ['przepona', 'miedniczna'], a(54.5, 160), 0)
podpis(1, 192, ['wrota', 'dźwigacza'], None, a(22.2, 229), 0)
podpis(1, 240, ['przepona', 'moczowo-', '-płciowa'], None, a(46, 249.5), 0)
podpis(0, 336, 'odnoga łechtaczki', ['i mięsień kulszowo-jamisty'], a(70, 271, -1), 0)
podpis(1, 336, 'opuszka przedsionka', ['i mięsień opuszkowo-gąbczasty'], a(21, 280), 0)

S.path('M10 362H370', stroke='cc', sw=1, sop=.25)
znak(S, 15, 379, 'B')
S.text(30, 384, 'Z tyłu: jedna płyta', 14, 700)
S.text(374, 383.5, 'przekrój czołowy przez odbyt', 11.5, 500, 'end', .8)
b = lambda d, y, zn=1: B([(d, y)], zn)[0]
podpis(0, 432, ['łuk', 'ścięgnisty'], None, b(80.6, 120.5, -1), 0)
podpis(0, 506, ['guz', 'kulszowy'], None, b(92, 228, -1), 0)
podpis(0, 562, ['dół', 'kulszowo-', '-odbytniczy'], None, b(56, 284, -1), 0)
podpis(1, 424, ['dźwigacz', 'odbytu'], ['pełny lejek'], b(51, 161), 0)
podpis(1, 482, ['kanał', 'odbytowy'], None, b(3, 226), 0)
podpis(1, 556, ['zwieracz', 'zewnętrzny', 'odbytu'], None, b(35, 274), 0)

# =====================================================================  SCHEMAT STRZAŁKOWY I KLUCZ BARW
Y0 = 618
S.path('M10 %sH370' % Y0, stroke='cc', sw=1, sop=.25)
M = P3.Uklad(36, Y0 + 40, 5.7)
ds = lambda P_: smooth(M(P_), True)
do = lambda P_: smooth(M(P_), False)
S.path(do([(-4.2, -3.6), (-4.0, -.6), (-3.5, 2.2), (-1.8, 3.8), (.3, 4.0), (2.2, 5.1), (4.4, 6.35), (6.3, 6.1), (7.5, 5.4), (9.4, 4.6), (11.3, 2), (12, -2), (12, -4.6)]), stroke='cc', sw=1.3, sop=.5)
KZ = [(8.55, -6.1), (9.33, -4.35), (9.75, -2.85), (9.75, -1.5), (9.6, -.6), (9.3, .1), (8.9, .75), (9.35, 1.05), (9.95, .3), (10.35, -.5), (10.75, -1.5), (11.1, -3.05), (10.95, -4.7), (10.5, -6.1)]
OSO = [(6.5, -6.1), (7.4, -4.3), (8.0, -2.6), (7.9, -.8), (7.3, 1.0), (6.7, 2.6), (6.9, 3.9), (7.5, 5.3)]
rg, _ = pas_zm(M(OSO), interp([(0, 8), (.45, 10), (.7, 9), (.85, 6), (1, 5)]))
S.path(gd(rg), fill='bg'); S.path(gd(rg), fill='musc', fop=.35, stroke='cc', sw=1.1)
vg, _ = pas_zm(M([(5.7, -1.4), (4.9, .6), (3.9, 2.6), (2.7, 5.1)]), interp([(0, 8), (1, 5.5)]))
mc = W(M([(1.0, -3.6), (1.6, -4.9), (3.0, -5.2), (4.4, -4.4), (5.6, -2.8), (6.4, -1.4), (5.9, -.6), (5.0, -.9), (4.0, -2.0), (2.6, -2.4), (1.4, -2.6)]))
S.path(gd(vg), fill='bg'); S.path(gd(vg), fill='musc', fop=.35, stroke='cc', sw=1.1)
S.path(gd(mc), fill='bg'); S.path(gd(mc), fill='musc', fop=.55, stroke='cc', sw=1.1)
S.path(ds(KZ), fill='bg'); S.path(ds(KZ), fill='bone', stroke='cc', sw=1.1)
sp_ = smooth(M(P3.spojenie_pts()), True)
S.path(sp_, fill='bg'); S.path(sp_, fill='bone', stroke='cc', sw=1.1)
for P_, w in (([(1.3, 1.5), (3.6, 2.5), (5.6, 3.35), (6.8, 3.5), (8.0, 2.8), (9.2, 1.0)], 3), ([(1.6, 3.0), (3.0, 3.85), (4.6, 4.75)], 4)):
    S.path(do(P_), stroke='cc', sw=w + 1.6)
    S.path(do(P_), stroke='musc', sw=w)
for P_, t in (([(6.6, -4.6), (2.05, 6.6)], 'A'), ([(8.05, -4.6), (7.35, 6.9)], 'B')):
    p0, p1 = M(P_)
    S.path('M%s %sL%s %s' % (f(p0[0]), f(p0[1]), f(p1[0]), f(p1[1])), stroke='bg', sw=4, sop=.7)
    S.path('M%s %sL%s %s' % (f(p0[0]), f(p0[1]), f(p1[0]), f(p1[1])), stroke='art', sw=1.7, dash='5 2.6')
    znak(S, p1[0], p1[1] + 5, t, 7.4)
xk = 118
S.text(xk, Y0 + 18, 'gdzie przebiegają przekroje (przód po lewej)', 11.5, 500, op=.8)
for i, (kol, t, t2) in enumerate((('soft2', 'część nadprzeponowa', 'z narządami miednicy małej'), ('soft3', 'część podprzeponowa', 'tkanka łączna i tłuszczowa'))):
    y = Y0 + 32 + 33 * i
    S.rect(xk, y, 20, 14, 4, fill=kol, stroke='cc', sw=1.1)
    S.label(xk + 27, y + 11, t, [t2])
S.h = Y0 + 94
zapisz8(S, FINAL)
