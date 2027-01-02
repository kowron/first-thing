import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T08_wspolne import *

H = 546
S = R8('przyczepy-krezek', H, 'Tylna ściana brzucha od przodu po usunięciu wątroby, żołądka i jelit: nasady trzech krezek i pola po przyrośniętej okrężnicy')
u = Uk(190, 44, 1.32, 1.2)
p = u.p

# ================================================================ jama brzucha (prawa połowa -> lustro)
JAM = [(-36, 272), (-41, 256), (-52, 240), (-66, 222), (-79, 200), (-87, 178), (-89, 156), (-87, 136), (-88, 116), (-88, 84), (-85, 52), (-76, 24), (-60, 6), (-40, 0), (-18, 4), (0, 8.5), (18, 8), (38, 5), (58, 10), (74, 28),
       (84, 55), (88, 86), (88, 116), (87, 136), (89, 156), (87, 178), (79, 200), (66, 222), (52, 240), (41, 256), (36, 272)]
JAMA = Polygon(cr_pts(u(JAM), 8)).buffer(0)
DOL = u.y0 + 262 * u.s
SCI = JAMA.buffer(5.4).difference(JAMA).intersection(box(0, 0, 380, DOL))
# zarys tułowia (talia i biodra) – dopiero poniżej podpisów górnych
TU_ = [(-97, 40), (-96.5, 90), (-95.5, 116), (-97, 150), (-100, 185), (-102, 215), (-101, 262)]
S.g(maska(S, 'tum', 0, 120, 0, 190, (50, 60, 280, 340)))
S.path(gd(Polygon(cr_pts(u(TU_), 8) + cr_pts(u(TU_, -1), 8)[::-1]), .2), fill='soft', fop=.6)
S.path(otw(u(TU_)) + otw(u(TU_, -1)), stroke='cc', sw=1.6, sop=.45)
S.eg()
# przecięta ściana brzucha
S.path(gd(JAMA.buffer(5.4), .15), fill='cc', fop=.08, attrs='transform="translate(1.6 2.6)"')
S.path(gd(JAMA, .2), fill='bg')
S.path(gd(JAMA, .2), fill='soft', fop=.75)
S.ks('ja', gd(JAMA, .15))
S.wyt('ja')
kosci(S, u, op=.62, od=0, kon=.45)
# mięśnie biodrowe – cichy ton dołu biodrowego
ledzwiowe(S, u, op=.85, t0=.2, t1=.5)
S.g('style="opacity:.92"')
wielkie_naczynia(S, u, op=1, obrys=1.2, swiatlo=.4)
S.eg()
for z in (-1, 1):
    c = cr_pts(u(MOCZ[z], z), 10)
    g = vtube(c, lambda s, t: 4.2)[0]
    S.path(gd(g, .1), fill='bg', stroke='cc', sw=2.2, extra='paint-order:stroke')
    S.path(gd(g, .1), fill='yel', fop=.72)
    S.path(gd(LineString(offset_poly(c, .8)), .1), stroke='bg', sw=1, sop=.55)
for z, nm in ((-1, 'np'), (1, 'nl')):
    bryla4(S, 'a' + nm, zam(u(NADN[z], z), .1), baza='soft3', ton='yel', t0=.2, t1=.5, glebia=4, kontur=1.2, rzut=(1, 1.6), n=4)
    bryla4(S, nm, zam(nerka_pg(u, z), .12), baza='soft', ton='musc', t0=.45, t1=.9, glebia=12, kontur=1.6, rzut=(1.4, 2.4), n=6)


# dwunastnica z częścią górną (odcięta za odźwiernikiem) i trzustka
class UkD(K.Uk):
    def __init__(v):
        v.kx, v.ky, v.k = DW_K * u.sx, DW_K * u.s, DW_K * (u.s + u.sx) / 2

    def __call__(v, x, y=None):
        if y is None:
            x, y = x
        return (u.cx + (x - 190) * v.kx, u.y0 + 31 * u.s + y * v.ky)

    def pg(v, g):
        return affinity.affine_transform(g, [v.kx, 0, 0, v.ky, u.cx - 190 * v.kx, u.y0 + 31 * u.s])


v = UkD()
wd = K.szer_dw2(v.k)
OSD = v.L(K.OS_DW2 + [(247, 158)])
G = K.jelito(S, 'dw', OSD, lambda s, t: wd(s, t), 40 * v.k, wl=0, kontur=1.6, k=v.k * 1.1)
a, b = G['L'][0], G['R'][0]
K.rog2(S, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 2.8, math.dist(a, b) / 2, math.degrees(math.atan2(b[1] - a[1], b[0] - a[0])) - 90, 1.4, .55)
TR = v.pg(Polygon(cr_pts(K.TRZ_P, 8, True)).buffer(0))
K.gruczol(S, 'tr', TR, seed=5, k=.72, kontur=1.6, r=(7, 10.5), platy=(16, 25), cichy=.9, co=1.3)
# odbytnica
OB = P2.pas(u([(0, 203), (1, 214), (3, 228), (2, 246), (0, 266)]), 24, 27)
bryla4(S, 'ob', OB, baza='soft', ton='musc', t0=.2, t1=.55, glebia=9, kontur=1.7, rzut=(1.6, 2.4), n=6)

# ================================================================ obszary bez otrzewnej
r_ = lambda pts, w0, w1=None: P2.pas(u(pts), w0, w1)
N1 = v.L([(92, 156), (108, 153), (125, 151), (145, 147), (165, 140), (185, 134), (205, 130), (222, 128.5), (242, 126.5), (262, 121), (282, 112), (302, 101), (322, 88), (338, 76)])
N1 = N1 + u([(68, 66), (74, 74)])
N2 = [(20, 103), (15, 111), (5, 122), (-8, 134), (-18, 149), (-25, 165), (-30, 181)]
N3 = [(74, 146), (72, 160), (66, 176), (57, 189), (50, 194), (45, 189), (36, 180), (27, 172), (21, 179), (13, 191), (4, 201), (0, 204)]
PA = Polygon(cr_pts(u([(-46, 92), (-58, 96), (-70, 101), (-78, 110), (-80, 126), (-80, 144), (-79, 160), (-74, 171), (-64, 174), (-57, 170), (-57, 158), (-59, 142), (-60, 126), (-56, 113), (-45, 106), (-37, 103)]), 8, True)).buffer(0)
PB = Polygon(cr_pts(u([(71, 71), (77, 74), (81, 84), (82.5, 102), (82, 122), (80, 140), (77, 152), (71, 152), (69, 140), (69.5, 122), (69, 104), (67, 88), (66, 77)]), 8, True)).buffer(0)
B1 = P2.pas(N1, 8.6, 8)
B2 = r_(N2, 8.6, 7.6)
B2b = r_([(-30, 178), (-37, 187), (-50, 185), (-62, 172)], 7, 9)
B3 = r_(N3, 9, 7.4)
CJ = P2.nieregularna(*p(23.5, 101), 9.2, 11, 18, .04, 4, 2)          # przecięty początek jelita czczego
OR = P2.elipsa(*p(0, 204), 12.6, 6.4)
zm = lambda *g: unary_union(g).buffer(6).buffer(-6)                 # łagodne przejścia pól w nasady
BEZO = unary_union([zm(PA, B1), zm(PB, B1), zm(PA, B2b), zm(B2, B2b), zm(PB, B3), CJ.buffer(3.6), OR.buffer(2.6)])
BEZO = P2.gladz(BEZO.buffer(2.2).buffer(-2.2), .8)
# mgiełka otrzewnej
MG = JAMA.difference(BEZO)
S.path(gd(MG, .15), fill='bg', fop=.3)
S.path(gd(MG, .15), fill='teal', fop=.11)
# wtórna otrzewna ścienna: delikatne kreskowanie
TP = Polygon(cr_pts(u([(-37, 108), (-20, 126), (-6, 128)]), 6) + cr_pts(u([(-8, 134), (-18, 149), (-25, 165), (-32, 180)]), 6) + cr_pts(u([(-50, 185), (-57, 170), (-57, 158), (-59, 142), (-60, 126), (-56, 113)]), 6)).buffer(0)
TL = Polygon(cr_pts(u([(3, 126), (14, 118), (26, 104), (46, 96), (66, 82)]), 6) + cr_pts(u([(69, 104), (69.5, 122), (69, 146), (66, 172), (52, 190), (27, 170), (10, 190), (3, 198), (2, 160)]), 6)).buffer(0)
for g, k, sd in ((TP, 58, 3), (TL, -58, 4)):
    g = g.difference(BEZO.buffer(2)).buffer(-1.5)
    R.kreski(S, g if g.geom_type == 'Polygon' else max(g.geoms, key=lambda q: q.area), k, 5.6, .8, 'teal', .34, 0, sd)
# dno pól i nasad
S.ks('bo', gd(BEZO, .12))
S.wyt('bo')
S.uz('bo', fill='soft3', fop=.62)
for q, sd in ((PA, 1), (PB, 2)):
    S.path(gd(q, .2), fill='soft', fop=.55)
    S.path(gd(q, .2), fill='musc', fop=.12)
    rnd = random.Random(sd)
    x0, y0, x1, y1 = q.bounds
    D = ''
    for _ in range(110):
        x, y, w = rnd.uniform(x0, x1), rnd.uniform(y0, y1), rnd.uniform(4, 9)
        k = math.radians(rnd.choice((35, 145, 62, 118)) + rnd.uniform(-14, 14))
        dx, dy = math.cos(k) * w, math.sin(k) * w
        D += 'M%s %sq%s %s %s %s' % (f(x), f(y), f(dx / 2 + 1.2), f(dy / 2 - 1), f(dx), f(dy))
    S.path(D, stroke='musc', sw=.8, sop=.5)
P2.tluszcz(S, unary_union([B1, B2, B2b, B3]).difference(unary_union([PA, PB]).buffer(1)), 2.6, 'yel', .55, .7, seed=5)
S.uz('bo', stroke='cc', sw=6, sop=.12, tr=(1.2, 1.8))
S.eg()
# przecięty początek jelita czczego i odbytnicy
for g, nm, sc in ((CJ, 'cj', 2.4), (OR, 'or', 2)):
    P2.jelito(S, nm, g, sciana=sc, amp=1.5, lam=4.4, seed=3, kontur=1.4, rzut=None)
# brzegi przeciętych blaszek
S.path(gd(BEZO, .1), stroke='cc', sw=3.6, sop=.8)
S.path(gd(BEZO, .1), stroke='teal', sw=2.5)
S.path(gd(BEZO, .1), stroke='bg', sw=.8, sop=.75)
# naczynia w przeciętych krezkach
def nacz(x, y, r, k):
    S.circle(x, y, r, fill=k, stroke='cc', sw=.9)
    S.circle(x - r * .15, y - r * .15, r * .42, fill='bg', fop=.7)


c1, c2, c3 = cr_pts(N1, 8), cr_pts(u(N2), 8), cr_pts(u(N3), 8)
for c, T_ in ((c1, ((.3, 2.2), (.5, 1.8), (.68, 1.7), (.84, 1.5))), (c2, ((.36, 2.7), (.6, 1.9), (.8, 1.6))), (c3, ((.42, 1.5), (.62, 1.5), (.86, 1.9)))):
    L = arclen(c)[-1]
    for t, r in T_:
        a, b = point_at(c, L * t - r * 1.15), point_at(c, L * t + r * 1.15)
        a, b = (b, a) if c is c2 else (a, b)      # żyła krezkowa górna na prawo od tętnicy
        nacz(*a, r * 1.12, 'ven')
        nacz(*b, r * .92, 'art')
# więzadło przeponowo-okrężnicze
blaszka(S, 'pk', u([(74, 65), (79, 72), (83, 81)]), u([(83, 46), (88, 60), (89.6, 77)]), n=8, op=.46, brzeg0=False, brzeg1=True, brzegB=False, podklad=.75, zwis=.12, sw=1.5, prazki=.4)
S.eg()
# ściana brzucha w przekroju
S.path(gd(SCI, .15), fill='bg')
S.path(gd(SCI, .15), fill='musc', fop=.72)
D = ''
for w in (1.7, 3.5):
    D += gd(JAMA.buffer(w).exterior.intersection(box(0, 0, 380, DOL)), .2)
S.path(D, stroke='bg', sw=.8, sop=.5, dash='16 3 9 4')
S.path(gd(JAMA.exterior, .15), stroke='cc', sw=3, sop=.8)
S.path(gd(JAMA.exterior, .15), stroke='teal', sw=1.9)
S.path(gd(JAMA.buffer(5.4).exterior, .15), stroke='cc', sw=1.6)
wyg(S, 'wd', 0, DOL, 0, DOL - 30, 50, DOL - 34, 280, 60, .12)
if not BEZ:
    exec(open(os.path.join(TU, '_T08_przyczepy_napisy.py'), encoding='utf-8').read())
S.zap()
