import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K8_wspolne import *
FINAL = 'final' in sys.argv
NAP = 'bez' not in sys.argv
S = Rys('dno-miednicy', 560, 'Przepona miedniczna widziana od góry w wejściu do miednicy małej: lejek z dźwigaczy odbytu i mięśni guzicznych')
CX = 190


def X(P_, zn=1):
    """(odległość od linii pośrodkowej, y) -> rysunek; lewa strona minimalnie inna"""
    return [(CX + zn * d * (1 if zn > 0 else .992), y + (0 if zn > 0 else .8 * math.sin(y / 23 + d / 40))) for d, y in P_]


C = lambda P_, n=8: cr_pts(P_, n)
rd = lambda P_, close=True, tol=.22: ring_d(list(LineString(P_).simplify(tol).coords), close)

# ------------------------------------------------------------------ kształty (prawa połowa: d, y)
KRESA = [(0, 74), (14, 73.5), (34, 73), (62, 77), (92, 92), (114, 118), (126, 152), (128, 188), (122, 224), (110, 258), (96, 288), (84, 314), (76, 340), (72, 372)]       # kresa graniczna (brzeg wejścia)
ZEWN = [(0, 44), (10, 41), (24, 38.5), (38, 38), (47, 41.5), (55, 48), (68, 52.5), (86, 56), (103, 59), (119, 65), (133, 77), (144, 95), (151, 118), (155.5, 146), (156.5, 176), (154, 208), (147, 243), (135, 278), (120, 309), (108, 334), (99, 358), (95, 374)]
LUK = [(19, 76), (30, 85), (45, 92), (64, 107), (82, 131), (93, 160), (96.5, 190), (92, 215), (86, 233)]          # łuk ścięgnisty dźwigacza odbytu
PR_W = [(15, 84), (18.8, 102), (22, 126), (22.6, 148), (20.4, 168), (16.6, 186), (8.5, 194), (0, 195.5)]                 # łonowo-odbytniczy: brzeg przyśrodkowy (ramię)
PR_Z = [(28, 86), (35, 106), (40, 130), (42, 155), (40, 178), (31, 201), (15, 214), (0, 217)]
PG_Z = [(74, 119), (79, 146), (75, 172), (62, 197), (44, 219), (26, 235), (10, 245)]             # łonowo-guziczny właściwy: brzeg boczny
OGON = [(0, 243), (5, 244), (8.5, 250), (10, 258), (14, 263), (16.5, 270), (14.5, 275), (20, 279), (27, 284), (33, 292), (36, 300), (37, 309), (45, 317), (51, 328), (54, 340), (60, 372), (0, 372)]
KOLEC = (88, 236)
BG_T = [(86, 236.5), (66, 241), (44, 248), (26, 254), (11, 257)]                               # wolny tylny brzeg dźwigacza
GU_P = [(89, 239.5), (70, 246), (48, 254), (30, 260.5), (6, 262)]
GU_T = [(91, 242.5), (74, 256), (56, 273), (44, 288), (36, 303)]

pol = lambda P_: Polygon(P_).buffer(0)
wej = pol(X(C(KRESA)) + [(CX, 372)] + X(C(KRESA), -1)[::-1])

def miedzy(A_, B_, n, t0=.1, t1=.9, m=26):
    A2 = [point_at(A_, arclen(A_)[-1] * i / m) for i in range(m + 1)]
    B2 = [point_at(B_, arclen(B_)[-1] * i / m) for i in range(m + 1)]
    out = []
    for j in range(n):
        t = t0 + (t1 - t0) * j / max(1, n - 1)
        out.append([(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) for a, b in zip(A2, B2)])
    return out


# ------------------------------------------------------------------ jama miednicy: dno cienia, ściany schodzące w głąb
S.ks('wej', gd(wej))
S.uz('wej', fill='bg')
S.uz('wej', fill='bone')
S.uz('wej', fill=S.radgrad('sc', CX, 196, 132, [(0, 'cc', .6), (.66, 'cc', .5), (.8, 'cc', .36), (.92, 'cc', .16), (1, 'yel', .16)], units='userSpaceOnUse'))
S.wyt('wej')
for zn in (1, -1):
    # mięsień gruszkowaty (tło) w otworze kulszowym większym
    gr = pol(X(C([(37, 303), (45, 316), (52, 330), (56, 372), (80, 372), (90, 320), (104, 290), (117, 262), (112, 250), (101, 246), (90, 252), (72, 267), (54, 285)], 6), zn))
    S.path(gd(gr), fill='bg')
    S.path(gd(gr), fill='musc', fop=.42)
    D = ''
    for i in range(9):
        t = i / 8
        a = (38 + 17 * t, 305 + 40 * t)
        b = (99 + 14 * t, 250 + 12 * t)
        m = ((a[0] + b[0]) / 2 + 6, (a[1] + b[1]) / 2 + 5)
        D += linia(X([a, m, b], zn))
    S.path(D, stroke='cc', sw=.9, sop=.2)
    S.path(gd(gr), fill=S.lingrad('gr%d' % (zn + 1), CX + zn * 40, 0, CX + zn * 118, 0, [(0, 'cc', .16), (1, 'cc', .5)], 'userSpaceOnUse'))
    # powięź zasłonowa na zasłaniaczu wewnętrznym
    pz = pol(X(C(LUK) + C([(98, 226), (110, 205), (115.5, 180), (112, 150), (101, 124), (84, 104), (62, 91), (44, 86)])[0:], zn))
    nm = 'pz%d' % (zn + 1)
    S.ks(nm, gd(pz))
    S.uz(nm, fill='bg')
    S.uz(nm, fill='soft2')
    S.uz(nm, fill='musc', fop=.3)
    S.wyt(nm)
    zew = [(44, 86), (62, 91), (84, 104), (101, 124), (112, 150), (115.5, 180), (110, 205), (98, 226)]
    D = ''.join(rd(X(l, zn), False) for l in miedzy(C(LUK)[10:], C(zew), 6, .16, .9))
    S.path(D, stroke='bg', sw=1.6, sop=.6, attrs='transform="translate(-1 -1)"')
    S.path(D, stroke='musc', sw=1, sop=.75)
    S.uz(nm, fill='bg', fop=.42)
    S.path(rd(X(C(LUK), zn), False), stroke='cc', sw=20, sop=.12)
    S.path(rd(X(C(LUK), zn), False), stroke='cc', sw=8, sop=.13)
    S.eg()
    S.uz(nm, stroke='cc', sw=1, sop=.45)
S.eg()

# ------------------------------------------------------------------ wrota: przepona moczowo-płciowa w głębi
wr = pol(X(C(PR_W)) + X(C(PR_W), -1)[::-1]).union(box(CX - 17, 78, CX + 17, 90))
S.ks('wr', gd(wr.buffer(1)))
S.uz('wr', fill='bg')
S.uz('wr', fill='musc', fop=.34)
S.wyt('wr')
rnd = random.Random(6)
D = ''
y = 88
while y < 176:
    x = CX - 27 + rnd.uniform(0, 4)
    while x < CX + 24:
        l = rnd.uniform(12, 26)
        D += 'M%s %sq%s %s %s 0' % (f(x), f(y), f(l / 2), f(rnd.uniform(-1, 1)), f(l))
        x += l + rnd.uniform(2, 5)
    y += 3.6
S.path(D, stroke='cc', sw=.9, sop=.26)
S.uz('wr', fill='hi', fop=.32)
S.uz('wr', stroke='cc', sw=15, sop=.12, tr=(1.5, 2))
S.uz('wr', stroke='cc', sw=8, sop=.14, tr=(1.5, 2))
S.eg()

# ------------------------------------------------------------------ cewka i pochwa (przekrój)
def pierscien(name, g, w, dno=.5, fald=(1.2, 4), seed=1):
    bryla(S, name, g, baza='soft', ton='musc', t0=.3, t1=.75, glebia=5, kontur=1.6, rzut=(1.6, 2.6), rzut_op=.22, lekka=True)
    return wkleslosc(S, name + 'w', faldy(g.buffer(-w), *fald, seed), dno='musc', op=dno, glebia=3, kontur=1, ciemny=.12)


pierscien('ce', nieregularna(CX, 108, 8.6, 7.8, 0, .03, 4, 3), 4.6, .75, (1.5, 3.4), 2)
po = W([(CX - 18.5, 134), (CX - 14, 128), (CX - 5, 127.6), (CX + 5, 127.4), (CX + 14, 128), (CX + 18.5, 134.4), (CX + 14.5, 141), (CX + 5, 143), (CX - 5, 143.2), (CX - 14.5, 141)])
bryla(S, 'po', po, baza='soft', ton='musc', t0=.3, t1=.75, glebia=5, kontur=1.6, rzut=(1.6, 2.6), rzut_op=.22, lekka=True)
sl = 'M%s 131.2q2.4 2.2 1.8 7.4M%s 131.2q-2.4 2.2-1.8 7.4M%s 134.6q5.6 1.8 11.6 .9t11.4 .4' % (f(CX - 12.8), f(CX + 12.8), f(CX - 11.4))
S.path(sl, stroke='cc', sw=4, sop=.18)
S.path(sl, stroke='cc', sw=1.7)

# ------------------------------------------------------------------ mięśnie
def smugi(name, linie, kol='cc', sw=1, op=.32, jasne=.45):
    """włókna: ciemna szparka i jasny grzbiet obok"""
    d = ''.join(rd(l, False) for l in linie)
    S.path(d, stroke='bg', sw=sw * 1.5, sop=jasne, attrs='transform="translate(-1 -1.1)"')
    S.path(d, stroke=kol, sw=sw, sop=op)


def wach(P0, P1, k, n, t0=.03, t1=.97):
    """włókna zbieżne od krzywej P0 do krzywej P1, ugięte w dół lejka o k (ułamek długości, w stronę środka)"""
    out = []
    for i in range(n):
        t = t0 + (t1 - t0) * i / (n - 1)
        a, b = point_at(P0, arclen(P0)[-1] * t), point_at(P1, arclen(P1)[-1] * t)
        mx, my = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
        dx, dy = b[0] - a[0], b[1] - a[1]
        out.append(cr_pts([a, (mx - dy * k(t), my + dx * k(t)), b], 8))
    return out


KOL = {'pr': ('musc', 'art', .25, .75), 'pg': ('musc', 'musc', 0, .1), 'bg': ('yel', 'yel', 0, .2), 'gu': ('mix', 'mix', 0, .2)}


def mies(name, g, kol, krycie, ciemn, lin, kontur=1.6, rzut=(1.4, 2.4), jasne=.45, op=.32):
    S.ks(name, gd(g))
    S.uz(name, fill='cc', tr=rzut, fop=.2)
    S.uz(name, fill='bg')
    S.uz(name, fill=kol, fop=krycie)
    S.wyt(name)
    smugi(name, lin, jasne=jasne, op=op)
    # lejek: im głębiej, tym ciemniej
    S.uz(name, fill=LEJ)
    S.uz(name, fill=ciemn)
    S.eg()
    S.uz(name, stroke='cc', sw=kontur)


LEJ = S.radgrad('lej', CX, 184, 112, [(0, 'cc', .5), (.2, 'cc', .46), (.36, 'cc', .34), (.56, 'cc', .15), (.74, 'cc', .02), (.76, 'bg', 0), (1, 'bg', .34)], units='userSpaceOnUse')
for zn in (1, -1):
    s = 'p' if zn > 0 else 'l'
    bok = S.lingrad('bok' + s, CX + zn * 20, 0, CX + zn * 100, 0, [(0, 'cc', 0), (1, 'cc', 0 if zn > 0 else .1)], 'userSpaceOnUse')
    q = lambda P_: X(P_, zn)
    # mięsień guziczny na więzadle krzyżowo-kolcowym
    wz = pol(q(C([(90, 240), (76, 256), (60, 273), (49, 288), (41, 303), (36, 303), (44, 285), (56, 269), (72, 253)], 6)))
    S.path(gd(wz), fill='bg', stroke='cc', sw=1.2, sop=.6)
    S.path(gd(wz), fill='bone', fop=.9)
    gu = pol(q(C(GU_P) + C([(6, 262), (10, 272), (18, 283), (28, 293), (36, 303)], 5)[1:] + C(GU_T)[::-1]))
    mies('gu' + s, gu, 'mix', .5, bok, [q(l) for l in wach([(88.5, 240), (90.5, 242)], C([(14, 264), (20, 275), (27, 285), (34, 294), (36, 302)]), lambda t: -.05 + .06 * t, 9)])
    # biodrowo-guziczny
    lu = C(LUK)
    tyl = [p for p in lu if p[1] >= 112]
    bg = pol(q(tyl + C(BG_T) + [(0, 246), (0, 226), (50, 180)]))
    mies('bg' + s, bg, 'yel', .46, bok, [q(l) for l in wach(tyl, C([(0, 214), (4, 232), (8, 244), (11, 256)]), lambda t: .2 - .14 * t, 17)])
    # łonowo-guziczny właściwy
    prz = [p for p in lu if p[1] <= 119]
    pg = pol(q([(25, 85)] + prz + C(PG_Z) + [(0, 247), (0, 205)] + C(PR_W)[::-1]))
    mies('pg' + s, pg, 'musc', .5, bok, [q(l) for l in miedzy(C(PR_Z), prz[len(prz) // 2:] + C(PG_Z), 9, .08, .93)])
# więzadło odbytowo-guziczne
wo = pol(X(C([(3.6, 214), (4, 230), (6.4, 247)], 4)) + X(C([(3.6, 214), (4, 230), (6.4, 247)], 4), -1)[::-1])
S.path(gd(wo), fill='cc', fop=.25, attrs='transform="translate(1.4 1.6)"')
S.path(gd(wo), fill='bg', stroke='cc', sw=1.3)
S.path(gd(wo), fill='bone', fop=.7)
S.path('M%s 217v26M%s 217v27' % (f(CX - 1.4), f(CX + 1.6)), stroke='cc', sw=.8, sop=.35)
# łonowo-odbytniczy: jedna pętla
prp, prl = X(C(PR_W)), X(C(PR_W), -1)
pzp, pzl = X(C(PR_Z)), X(C(PR_Z), -1)
pr = pol(prl + prp[::-1] + pzp + pzl[::-1])
mies('pr', pr, 'art', .82, S.radgrad('prc', CX, 178, 60, [(0, 'cc', .14), (.5, 'cc', .05), (1, 'cc', 0)], units='userSpaceOnUse'), [a + b[::-1][1:] for a, b in zip([X(l) for l in miedzy(C(PR_W), C(PR_Z), 5, .2, .86)], [X(l, -1) for l in miedzy(C(PR_W), C(PR_Z), 5, .2, .86)])], kontur=1.8, rzut=(1.6, 3), jasne=.4, op=.4)
# grubość wolnego brzegu (ramię dźwigacza)
S.wyt('pr')
S.path(rd(prp, False) + rd(prl, False), stroke='bg', sw=6.4, sop=.42)
S.path(rd(offset_poly(prp, 3.4), False) + rd(offset_poly(prl, -3.4), False), stroke='cc', sw=.9, sop=.45)
S.eg()
S.uz('pr', stroke='cc', sw=1.8)
# kanał odbytowy
od = nieregularna(CX, 176, 19.5, 18.6, 0, .015, 4, 5)
bryla(S, 'od', od, baza='soft', ton='musc', t0=.35, t1=.85, glebia=6, kontur=1.8, rzut=(2, 3.4), rzut_op=.28, lekka=True)
bl = od.buffer(-6.6)
S.path(gd(bl), fill='bg'); S.path(gd(bl), fill='soft', stroke='cc', sw=1)
S.path(gd(bl), fill=S.radgrad('odg', CX, 176.5, 12.5, [(0, 'cc', .62), (.4, 'cc', .3), (1, 'musc', .12)], units='userSpaceOnUse'))
rnd = random.Random(12)
D = ''
for i in range(9):
    a = 2 * math.pi * i / 9 + rnd.uniform(-.14, .14)
    r0, r1 = rnd.uniform(1.8, 3.4), rnd.uniform(7.6, 10.4)
    D += 'M%s %sQ%s %s %s %s' % (f(CX + r0 * math.cos(a)), f(176.4 + r0 * math.sin(a)), f(CX + 5.6 * math.cos(a + .16)), f(176.4 + 5.6 * math.sin(a + .16)), f(CX + r1 * math.cos(a)), f(176.4 + r1 * math.sin(a)))
S.path(D, stroke='cc', sw=1.2, sop=.6)
S.path(gd(nieregularna(CX, 176.4, 3.6, 2.6, 10, .16, 6, 4)), fill='cc', fop=.8)

# łuk ścięgnisty
for zn in (1, -1):
    d = rd(X(C(LUK), zn), False)
    S.path(d, stroke='cc', sw=7.4)
    S.path(d, stroke='bg', sw=4.8)
    S.path(d, stroke='oth', sw=4.8, sop=.28)
    S.path(d, stroke='bg', sw=1.4, sop=.9, attrs='transform="translate(-.8 -.8)"')

# ------------------------------------------------------------------ kości
# kość krzyżowa i guziczna
kk = pol(X(C(OGON[:-1], 6)) + [(CX, 372)] + X(C(OGON[:-1], 6), -1)[::-1])
bryla(S, 'kk', kk, baza='bone', ton='yel', t0=.02, t1=.3, glebia=9, kontur=0, rzut=(1.5, -2.5), rzut_op=.2)
S.wyt('kk')
S.rect(120, 236, 140, 140, fill=S.lingrad('kkw', CX - 50, 0, CX + 50, 0, [(0, 'cc', 0), (.3, 'cc', .02), (.55, 'cc', .13), (.8, 'cc', .02), (1, 'cc', 0)], 'userSpaceOnUse'))
D = ''
for y, w, k in ((262, 12, 1.4), (274.5, 13, 1.6), (292, 25, 3), (311, 30, 4), (333, 40, 5)):
    D += linia([(CX - w, y), (CX - w * .5, y + k * .7), (CX, y + k), (CX + w * .5, y + k * .7), (CX + w, y)])
S.path(D, stroke='cc', sw=1.1, sop=.34)
S.path(D, stroke='bg', sw=1.4, sop=.5, attrs='transform="translate(0 1.4)"')
for y0_, x_, L_ in ((297, 21.5, 7), (316, 27.5, 9), (337, 34, 11)):       # otwory krzyżowe miedniczne: skośne bruzdy, bez obwódek
    for zn in (1, -1):
        g_ = pol(X(C([(x_ - 4, y0_ - .6), (x_, y0_ - 2.4), (x_ + L_, y0_ + 2.2), (x_ + 1, y0_ + 2.4), (x_ - 3.6, y0_ + 1.4)], 5), zn))
        S.path(gd(g_), fill='cc', fop=.42)
S.eg()
S.uz('kk', stroke='cc', sw=1.8)
# kolce kulszowe
for zn in (1, -1):
    ko = pol(X(C([(138, 205), (113, 221), (98, 230.5), (87, 235.5), (85, 238.5), (89, 241.5), (99, 242.5), (113, 247), (138, 262)], 6), zn))
    nm = 'ko%d' % (zn + 1)
    bryla(S, nm, ko, baza='bone', ton='yel', t0=.02, t1=.3, glebia=5, kontur=0, rzut=(1.4, 2.4), rzut_op=.22)
    S.path(rd(X(C([(138, 205), (113, 221), (98, 230.5), (87, 235.5), (85, 238.5), (89, 241.5), (99, 242.5), (113, 247), (138, 262)], 6), zn), False), stroke='cc', sw=1.6)
lk = pas_zm([(CX - 27, 68), (CX - 14, 79), (CX, 82.5), (CX + 14, 79), (CX + 27, 68)], lambda t: 5 + 2.4 * math.sin(math.pi * t))[0]
S.path(gd(lk), fill='cc', fop=.25, attrs='transform="translate(1 2.2)"')
S.path(gd(lk), fill='bg', stroke='cc', sw=1.4)
S.path(gd(lk), fill='bone', fop=.6)
for zn in (1, -1):
    s = 'p' if zn > 0 else 'l'
    kr, ze = C(KRESA), C(ZEWN)
    km = pol(X([(3.4, 74)] + [p for p in kr if p[0] > 3.4 or p[1] > 100] + [(98, 352)][:0] + ze[::-1][:-1] + [(3.4, 42.6)], zn))
    nm = 'km' + s
    S.ks(nm, gd(km))
    S.uz(nm, fill='cc', tr=(1.6, 3.4), fop=.2)
    bryla(S, nm + 'x', km, baza='bone', ton='yel', t0=.02, t1=.34, glebia=11, kontur=0, rzut=None)
    S.wyt(nm)
    # kresa graniczna: ostry grzebień
    S.path(rd(X(kr, zn), False), stroke='bg', sw=7, sop=.8)
    S.path(rd(X([(d * 1.055 + 1.5, y - 2.4) for d, y in kr[14:]], zn), False), stroke='cc', sw=1, sop=.3)
    S.eg()
    wew = [(118, 71), (128, 84), (135.5, 102), (140, 124), (142.5, 150), (142.5, 177), (139.5, 206), (132.5, 238), (121, 271), (107, 301), (95, 328), (86, 354), (82, 374)]
    pc = pol(X([p for p in ze if p[1] > 64 and p[0] > 90] + C(wew)[::-1], zn))
    S.path(gd(pc), fill='bg')
    S.path(gd(pc), fill='bone', fop=.65)
    S.path(gd(pc.buffer(-2.2)), fill='yel', fop=.14)
    gabczasta(S, pc.buffer(-2.4), r=1.7, op=.42, seed=31 + zn, gest=.8)
    S.path(rd(X(C(wew), zn), False), stroke='cc', sw=1.2, sop=.75)
    S.uz(nm, stroke='cc', sw=2)
# spojenie i więzadło łonowe łukowate
sp = W([(CX - 4.6, 41), (CX, 43.5), (CX + 4.6, 41), (CX + 4.2, 58), (CX + 4.8, 74), (CX, 77), (CX - 4.8, 74), (CX - 4.2, 58)])
S.path(gd(sp), fill='bg'); S.path(gd(sp), fill='soft4', stroke='cc', sw=1.6)
S.path('M%s 47v24M%s 48v24' % (f(CX - 1.4), f(CX + 1.4)), stroke='mix', sw=.9, sop=.5)
# wygaszenie tyłu
S.rect(76, 316, 228, 62, fill=S.lingrad('wyg', 0, 318, 0, 354, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse'))
if not NAP:
    zapisz8(S, FINAL)
    sys.exit()


# ================================================================== PODPISY
def podpis(bok, y, nazwa, dop, cel, wiersz=0):
    dl = dop or []
    S.label(6 if not bok else 374, y, nazwa, dl or None, anchor='end' if bok else 'start')
    w = [szer(q, 12.5, 650) for q in nazwa]
    S.leader([(6 + w[wiersz] + 4 if not bok else 374 - w[wiersz] - 4, y - 4.2 + wiersz * 15), cel])


S.text(6, 15, 'widok od góry, miednica żeńska', 11.5, 500, op=.8)
S.text(374, 15, '↑ przód', 11.5, 500, 'end', .8)
S.text(CX, 31, 'spojenie łonowe', 12.5, 650, 'middle')
S.leader([(CX, 35.5), (CX, 52)])
p = lambda d, y, zn=1: X([(d, y)], zn)[0]
podpis(0, 45, ['łuk ścięgnisty', 'dźwigacza', 'odbytu'], None, p(91.5, 155, -1), 2)
podpis(1, 45, ['powięź', 'zasłonowa'], None, p(97, 135), 1)
S.text(6, 350, 'strona lewa', 11.5, 500, op=.8)
S.text(374, 350, 'strona prawa', 11.5, 500, 'end', .8)
podpis(0, 312, ['kolec', 'kulszowy'], None, p(91, 237.5, -1), 0)
podpis(1, 312, ['mięsień', 'guziczny'], None, p(58, 262), 0)
S.text(CX, 330, ['kość', 'krzyżowa'], 12.5, 650, 'middle')
NR = [(1, (-61, 116), (-11, 119)), (3, (-63, 140), (-15.8, 137)), (5, (-61, 168), (-15, 174)),
      (2, (59, 108), (6, 108)), (4, (64, 133), (24.2, 137)), (6, (56, 190), (2.2, 224)), (7, (-52, 268), (-5, 257)), (8, (34, 56), (9, 81))]
for n, a, b in NR:
    S.leader([(CX + a[0], a[1]), (CX + b[0], b[1])])
for n, a, b in NR:
    S.num(CX + a[0], a[1], n, r=8, fill='hi')

Y = 372
S.path('M12 %sH368' % (Y - 10), stroke='cc', sw=1, sop=.25)
yk = max(legenda(S, Y + 8, [(1, 'wrota dźwigacza', 'w głębi przepona moczowo-płciowa', 'hi'), (2, 'cewka moczowa', None, 'hi'), (3, 'pochwa', None, 'hi'), (4, 'ramię dźwigacza', None, 'hi')], 1, 8, 150, 18),
         legenda(S, Y + 8, [(5, 'kanał odbytowy', None, 'hi'), (6, 'więzadło odbytowo-guziczne', None, 'hi'), (7, 'kość guziczna', None, 'hi'), (8, 'więzadło łonowe łukowate', None, 'hi')], 1, 172, 204, 21.5)) - 4
S.path('M12 %sH368' % yk, stroke='cc', sw=1, sop=.25)
S.text(8, yk + 20, 'Dźwigacz odbytu', 14, 700)
S.text(374, yk + 20, 'trzy części, od środka ku bokowi', 11.5, 500, 'end', .8)
y = yk + 34
for kol, kr, t, t2 in (('art', .82, 'mięsień łonowo-odbytniczy', 'pętla za kanałem odbytowym, tworzy ramiona'),
                       ('musc', .5, 'mięsień łonowo-guziczny właściwy', 'do więzadła odbytowo-guzicznego i kości guzicznej'),
                       ('yel', .46, 'mięsień biodrowo-guziczny', 'od tylnej części łuku ścięgnistego')):
    S.rect(8, y, 24, 15, 4, fill=kol, fop=kr, stroke='cc', sw=1.2)
    S.label(40, y + 11, t, [t2])
    y += 34
S.h = y - 2
zapisz8(S, FINAL)
