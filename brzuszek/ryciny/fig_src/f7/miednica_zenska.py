import math, os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from f7lib import *
from shapely.geometry import Polygon, Point, LineString, box
from shapely.ops import unary_union, substring
from shapely import affinity

FID = 'miednica-zenska'
H = 582
S = Svg(FID, H, 'Przekrój strzałkowy miednicy żeńskiej: pęcherz moczowy, macica w przodopochyleniu i przodozgięciu, '
                'pochwa ze sklepieniem, odbytnica, cewka moczowa, spojenie łonowe, otrzewna z zagłębieniem '
                'pęcherzowo-macicznym i odbytniczo-macicznym')
random.seed(11)
BRZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))


def sm(pts, closed=True, n=14):
    return Polygon(cr_pts(pts, n, closed=closed)).buffer(0)


def ell(cx, cy, rx, ry, rot=0, n=80):
    return affinity.rotate(Polygon([(cx + rx * math.cos(2 * math.pi * i / n), cy + ry * math.sin(2 * math.pi * i / n))
                                    for i in range(n)]), rot, origin=(cx, cy))


def line_d(ls):
    out = []
    for g in (ls.geoms if hasattr(ls, 'geoms') else [ls]):
        if g.geom_type == 'LineString' and len(g.coords) > 1:
            out.append(polyline(list(g.coords)))
    return ''.join(out)


def unit(a):
    r = math.radians(a)
    return (math.cos(r), -math.sin(r))   # kąt matematyczny (y w górę) -> ekran


def add(p, d, k):
    return (p[0] + d[0] * k, p[1] + d[1] * k)


def ring_part(ring, pa, pb, via):
    """fragment pierścienia od pa do pb przechodzący przez okolice punktu via"""
    L = ring.length
    a, b = ring.project(Point(pa)), ring.project(Point(pb))
    def sub(s0, s1):
        if s0 <= s1:
            return list(substring(ring, s0, s1).coords)
        return list(substring(ring, s0, L).coords) + list(substring(ring, 0, s1).coords)
    c1 = sub(a, b)
    c2 = sub(b, a)[::-1]
    d1 = LineString(c1).distance(Point(via))
    d2 = LineString(c2).distance(Point(via))
    return c1 if d1 <= d2 else c2


# ================================================================= geometria
TOP = 92
# ---- macica
O = (232, 270)                 # ujście macicy
A_C, A_B = 125, 172            # kierunek (ku górze) osi szyjki i osi trzonu
LC, LB = 42, 76
cdir, bdir = unit(A_C), unit(A_B)
pdir = (-cdir[1], cdir[0])     # prostopadle do szyjki
if pdir[0] < 0:
    pdir = (-pdir[0], -pdir[1])   # ku tyłowi (w prawo)
ISTH = add(O, cdir, LC)
FUND = add(ISTH, bdir, LB)
UC_ = cr_pts([O, add(O, cdir, 12), add(O, cdir, 25), add(ISTH, cdir, -4), add(ISTH, bdir, 6), add(ISTH, bdir, 22),
              add(ISTH, bdir, 44), FUND], 14)
UCL = resample(UC_, 0.8)
ULEN = arclen(UCL)[-1]


def uw(s, t):
    w = 26.0
    w -= bump(s, LC + 1, 13, 3.6)
    if s > LC:
        k = min(1, (s - LC) / 38.0)
        w += 20.0 * (math.sin(k * math.pi / 2) ** 1.5)
    r = 20.0
    if s > ULEN - r:
        w *= math.sqrt(max(0.0, 1 - ((s - (ULEN - r)) / r) ** 2)) * .98 + .02
    if s < 7:
        w *= math.sqrt(max(0.0, 1 - ((7 - s) / 7.6) ** 2))
    return w


UT, UTL, UTR, UTP, UTS = vtube(UCL, uw, 0.8)
UT = UT.buffer(.8).buffer(-.8)
# przyczep pochwy (skośny: z tyłu wyżej)
A_ANT = add(add(O, pdir, -13), cdir, 9)
A_POST = add(add(O, pdir, 13), cdir, 19)
dx, dy = A_POST[0] - A_ANT[0], A_POST[1] - A_ANT[1]
HALF = Polygon([add(A_ANT, (dx, dy), -3), add(A_ANT, (dx, dy), 4), add(add(A_ANT, (dx, dy), 4), cdir, -60),
                add(add(A_ANT, (dx, dy), -3), cdir, -60)])
PORTIO = UT.intersection(HALF)
# ---- pochwa
VDIR = unit(242.5)                      # ku dołowi i do przodu
FORN = add(add(O, pdir, 11), cdir, -2.5)   # sklepienie tylne (na osi pochwy)
VTOP = add(FORN, VDIR, -3)
VBOT = add(FORN, VDIR, 100)
VAX = resample([VTOP, VBOT], 0.8)
RING = PORTIO.buffer(3.8).difference(UT)
VAGW, _, _, _, _ = vtube(VAX, lambda s, t: 20.0 - 2.5 * t, 0.8)
VAG = VAGW.union(PORTIO.buffer(9.6)).buffer(4).buffer(-4).difference(UT)
VAG = VAG.buffer(-1).buffer(1).difference(UT)
VLUM, _, _, _, _ = vtube(resample([add(FORN, VDIR, 1), VBOT], 0.8),
                         lambda s, t: 2.8 + (1.0 * math.sin(s * 0.8) if s > 30 else 0), 0.8)
LUM = VLUM.union(RING).intersection(VAG.buffer(-3.2).union(RING)).buffer(.5).buffer(-.5)
# ---- pęcherz
BL = sm([(120, 268), (136, 254), (162, 251), (190, 258), (206, 273), (206, 292), (197, 307), (184, 319), (171, 315),
         (150, 305), (131, 293), (121, 281)])
BL = BL.difference(UT.buffer(4.2)).buffer(-2).buffer(2)
BLL = BL.buffer(-5.6)
NECK = (179.5, 313)
UR_C = cr_pts([(183, 312), (181, 325), (177.5, 342), (174.5, 357), (173, 367)], 12)
URP, _, _, _, _ = vtube(UR_C, lambda s, t: 7.4, 0.8)
# ---- spojenie
SYM = ell(108, 288, 10.5, 26, -22)
# ---- przepona moczowo-płciowa
DIA, _, _, _, _ = vtube(cr_pts([(141, 338), (176, 348), (216, 360)], 12), lambda s, t: 9.5, 1.0)
DIA = DIA.buffer(1.5).buffer(-1.5)
# ---- odbytnica
R_C = [(288, TOP - 6), (287, 150), (284, 200), (280, 244), (270, 290), (254, 324), (246, 345), (248, 364), (255, 382),
       (260, 396)]
RCP = cr_pts(R_C, 14)
s_r0 = s_at_y(RCP, 318)


def rw(s, t):
    y = point_at(RCP, s)[1]
    if y < 160:
        return 25 + 5 * (y - 40) / 120
    if s < s_r0:
        return 30 + 4 * math.sin((y - 160) / 158 * math.pi)
    return max(12.0, 30 - (s - s_r0) * .62)


REC, RL, RR, RP_, RS_ = vtube(RCP, rw, 1.0)
REC = REC.buffer(3).buffer(-3)
RECL = REC.buffer(-4.2)
# ---- skóra
SKIN_F = [(84, TOP), (85, 120), (86, 200), (84.5, 240), (80, 264), (75, 288), (77, 312), (88, 334), (106, 351),
          (128, 361), (150, 366), (169, 367.5)]
PERI = [(203, 366), (218, 373), (237, 386), (250, 395.5)]
BACK = [(266, 397), (288, 392), (310, 374), (326, 346), (330, 300)]
WALL_IN = [(106, TOP), (107.5, 120), (109, 200), (111, 240), (114.5, 258), (120, 267)]
LAB = [(90, 336), (98, 360), (116, 377), (142, 384), (170, 384), (194, 378), (206, 370)]

# ---- otrzewna
GU = UT.union(VAG).buffer(1.7)
ANT_REF = add(add(ISTH, pdir, -13), cdir, 3)       # przerzut na pęcherz (wysokość cieśni)
PP = add(add(O, pdir, 26), cdir, 5)                # na tylnym sklepieniu pochwy
uarc = ring_part(GU.exterior, ANT_REF, PP, add(FUND, bdir, 3))
uarc = resample(uarc, 1.5)
BLo = BL.buffer(1.7)
b_ap = (120, 268)
barc = resample(ring_part(BLo.exterior, b_ap, add(uarc[0], (0, 1), 3.5), (160, 252)), 1.5)
# przednia ściana odbytnicy
rfront = [p for p in (RL if RL[30][0] < RR[30][0] else RR)]
rfront = [(x - 1.7, y) for x, y in rfront if y < uarc[-1][1] - 2][::-1]
rfront = resample(rfront, 3)
dgl = (uarc[-1][0] + 5.5, uarc[-1][1] + 8.5)
turn = cr_pts([uarc[-3], uarc[-1], (dgl[0] - 3.2, dgl[1] - 1), (dgl[0] + 1, dgl[1] + .3), rfront[0], rfront[2]], 8)
turn = turn[8:-8]
jn = cr_pts([barc[-3], barc[-1], (uarc[0][0] + 3.4, uarc[0][1] + 2.6), uarc[0], uarc[2]], 8)[8:-8]
PER = cr_pts(WALL_IN[:-1], 8) + barc + jn + uarc[1:-1] + turn + rfront[1:]
PER = [p for p in PER if p[1] >= TOP - 8]
CAV = Polygon(PER + [(PER[-1][0], TOP - 10), (106, TOP - 10)]).buffer(0)
CAVC = CAV.intersection(box(0, TOP, 380, 600))

BODY = Polygon(cr_pts(SKIN_F, 12) + [(173, 367), (190, 366)] + cr_pts(PERI, 10) + [(260, 397)] + cr_pts(BACK, 10) +
               [(330, TOP)]).buffer(0)

# ================================================================= definicje
S.lingrad('gb', 150, 0, 326, 0, [(0, 'soft', .7), (.7, 'soft', .7), (1, 'soft', 0)], units='userSpaceOnUse')
S.radgrad('gbl', .4, .35, .75, [(0, 'bg', .65), (1, 'bg', 0)])
S.lingrad('gut', FUND[0], 0, O[0], 0, [(0, 'bg', .28), (.5, 'bg', .05), (1, 'cc', .06)], units='userSpaceOnUse')
c_body = S.clip('cbody', geom_d(BODY))
c_sym = S.clip('csym', geom_d(SYM))
c_rec = S.clip('crec', geom_d(REC))
c_dia = S.clip('cdia', geom_d(DIA))
c_ut = S.clip('cut', geom_d(UT))
c_blw = S.clip('cblw', geom_d(BL.difference(BLL)))
c_cav = S.clip('ccav', geom_d(CAVC))
c_vag = S.clip('cvag', geom_d(VAG))

# ================================================================= rysunek
S.text(8, 18, 'przekrój strzałkowy pośrodkowy', size=11.5, weight=500, op=.8, halo=False)
S.text(290, 18, '← przód', size=11.5, weight=600, op=.8, halo=False, anchor='end')
S.text(372, 18, 'tył →', size=11.5, weight=600, op=.8, halo=False, anchor='end')

S.g('transform="translate(0 -44)"')
# warga sromowa (tło)
S.path(smooth(LAB), fill='soft', fop=.45, stroke='cc', sw=1.2, sop=.45)
# tło tkanek
S.path(geom_d(BODY), fill='bg')
S.path(geom_d(BODY), fill=S.ref('gb'))
# jama otrzewnej
S.path(geom_d(CAVC), fill='bg')
S.path(geom_d(CAVC), fill='teal', fop=.08)
# pętle jelita (tło)
S.g(c_cav)
LOOPS = [(236, 118, 22, 18, -18), (196, 104, 23, 17, 12), (243, 163, 16, 21, 8), (152, 112, 22, 17, -10),
         (203, 146, 20, 16, 20), (128, 92, 19, 16, 14), (246, 84, 22, 15, 6), (124, 134, 14, 18, 6)]
for (x, y, rx, ry, rot) in LOOPS:
    S.ellipse(x, y, rx, ry, rot=rot, fill='soft3', fop=.42, stroke='cc', sw=1.1, sop=.26)
    S.ellipse(x, y, rx - 5, ry - 5, rot=rot, fill='bg', fop=.55, stroke='cc', sw=.8, sop=.2)
S.eg()

# odbytnica
RB = box(0, TOP, 380, 600)
S.path(geom_d(REC.intersection(RB)), fill='bg')
S.path(geom_d(REC.intersection(RB)), fill='musc', fop=.36)
RLB = box(0, TOP, 380, 388)
S.path(geom_d(RECL.intersection(RLB)), fill='bg')
S.path(geom_d(RECL.intersection(RLB)), fill='soft', fop=.9)
S.g(c_rec)
S.path(geom_d(RECL.intersection(RLB)), stroke='cc', sw=6, sop=.06)
for (x0, y0, x1, y1) in ((276, 150, 290, 156), (294, 200, 278, 207), (270, 250, 284, 258)):
    S.path('M%s %sQ%s %s %s %s' % (x0, y0, (x0 + x1) / 2, y0 - 3, x1, y1), stroke='cc', sw=1.1, sop=.45)
S.eg()
S.path(geom_d(RECL.intersection(RLB)), stroke='cc', sw=1, sop=.55)
S.path(line_d(REC.exterior.intersection(box(0, TOP + .5, 380, 600))), stroke='cc', sw=1.7)

# skóra
S.path(smooth(SKIN_F), stroke='cc', sw=1.8)
S.path(smooth(PERI), stroke='cc', sw=1.6)
S.path(smooth([(260, 397)] + BACK[:3]), stroke='cc', sw=1.4, sop=.6)
S.path(smooth(WALL_IN[:3]), stroke='cc', sw=1, sop=.4)

# spojenie łonowe
S.path(geom_d(SYM), fill='bone')
S.g(c_sym)
for _ in range(70):
    x, y = random.uniform(92, 124), random.uniform(258, 318)
    S.circle(x, y, random.uniform(.5, .9), fill='cc', fop=.22)
S.path(geom_d(SYM), stroke='cc', sw=6, sop=.08)
S.eg()
S.path(geom_d(SYM), stroke='cc', sw=1.8)

# przepona moczowo-płciowa
S.path(geom_d(DIA), fill='bg')
S.path(geom_d(DIA), fill='musc', fop=.78)
S.g(c_dia)
for i in range(40):
    x = 124 + i * 2.6
    S.path('M%s %sL%s %s' % (f(x), 372, f(x + 9), 328), stroke='bg', sw=.7, sop=.55)
S.eg()
S.path(geom_d(DIA), stroke='cc', sw=1.5)

# cewka moczowa
S.path(geom_d(URP), fill='bg')
S.path(geom_d(URP), fill='musc', fop=.3)
S.path(geom_d(URP), stroke='cc', sw=1.3)
S.path(polyline(UR_C[4:]), stroke='yel', sw=2.2)

# pochwa
S.path(geom_d(VAG), fill='bg')
S.path(geom_d(VAG), fill='soft')
S.path(geom_d(VAG), fill='musc', fop=.3)
S.g(c_vag)
S.path(geom_d(VAG), stroke='cc', sw=5, sop=.07)
S.eg()
S.path(geom_d(VAG), stroke='cc', sw=1.7)
S.path(geom_d(LUM), fill='bg')
S.path(geom_d(LUM), stroke='cc', sw=1.1, sop=.8)

# pęcherz
S.path(geom_d(BL), fill='bg')
S.path(geom_d(BL), fill='musc', fop=.6)
S.g(c_blw)
S.path(geom_d(BL), stroke='cc', sw=5, sop=.08)
S.eg()
S.path(geom_d(BLL), fill='bg')
S.path(geom_d(BLL), fill='yel', fop=.2)
S.path(geom_d(BLL), fill=S.ref('gbl'))
S.path(geom_d(BLL), stroke='cc', sw=1.1, sop=.7)
S.path(geom_d(BL), stroke='cc', sw=1.9)

# macica
S.path(geom_d(UT), fill='bg')
S.path(geom_d(UT), fill='musc', fop=.62)
S.path(geom_d(UT), fill=S.ref('gut'))
S.g(c_ut)
S.path(geom_d(UT), stroke='cc', sw=6, sop=.09)
# włókna mięśniówki (delikatnie)
for off in (-13, -9, 9, 13):
    pts_ = [(p[0] + n[0] * off, p[1] + n[1] * off) for p, n in zip(UTP, normals(UTP))][int(LC / .8) + 6:-14]
    S.path(polyline(pts_[::4]), stroke='cc', sw=.8, sop=.13)
S.eg()
# jama macicy i kanał szyjki
cav_pts = [p for p, s in zip(UTP, UTS) if 0 <= s <= ULEN - 13]
CANAL, _, _, _, _ = vtube([p for p, s in zip(UTP, UTS) if s <= LC + 2], lambda s, t: 1.3 + bump(s, 17, 13, 2.6), 0.8)
S.path(polyline(cav_pts[int(LC / .8):]), stroke='soft', sw=6.5)
S.path(polyline(cav_pts[int(LC / .8):]), stroke='cc', sw=1.5)
S.path(geom_d(CANAL), fill='soft', stroke='cc', sw=1.1)
S.path(geom_d(UT), stroke='cc', sw=2)

# otrzewna
S.path(polyline(PER), stroke='bg', sw=4.4)
S.path(polyline(PER), stroke='teal', sw=2.4)

# ---- osie i kąty
def seg_int(p, d, q, e):
    den = d[0] * e[1] - d[1] * e[0]
    t = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / den
    return add(p, d, t)


def arc_d(c, r, a0, a1, n=30):
    pts = []
    for i in range(n + 1):
        a = math.radians(a0 + (a1 - a0) * i / n)
        pts.append((c[0] + r * math.cos(a), c[1] - r * math.sin(a)))
    return pts


chord = (FUND[0] - O[0], FUND[1] - O[1])
cl = math.hypot(*chord)
chd = (chord[0] / cl, chord[1] / cl)
A_CH = math.degrees(math.atan2(-chd[1], chd[0]))
X = seg_int(O, chd, FORN, VDIR)
AX = 'stroke-dasharray:6 3.2'


def axis(p, q, sw=1.4):
    S.path(polyline([p, q]), stroke='bg', sw=sw + 2.2, sop=.7)
    S.path(polyline([p, q]), stroke='cc', sw=sw, dash='6 3.2')


def wedge(c, r, a0, a1):
    pts = arc_d(c, r, a0, a1)
    S.path(polyline([c] + pts) + 'Z', fill='hi', fop=.8)
    S.path(polyline(pts), stroke='cc', sw=1.2)


# a – przodopochylenie
ra = 20
wedge(X, ra, A_CH, 242.5)
axis(add(X, VDIR, -15), add(FORN, VDIR, 108))
axis(X, add(FUND, chd, 13))
# b – przodozgięcie
rb = 15
wedge(ISTH, rb, A_B, A_C + 180)
S.path(polyline([add(ISTH, bdir, 34), ISTH, add(ISTH, cdir, -24)]), stroke='bg', sw=3.2, sop=.6)
S.path(polyline([add(ISTH, bdir, 34), ISTH, add(ISTH, cdir, -24)]), stroke='cc', sw=1.5)
S.circle(ISTH[0], ISTH[1], 2.1, fill='cc')
S.circle(X[0], X[1], 2.1, fill='cc')

bis_a = unit((A_CH + 242.5) / 2)
bis_b = unit((A_B + A_C + 180) / 2)
pa = add(X, bis_a, ra + 11)
pb = (ISTH[0] + 3, ISTH[1] - 23)
S.leader([(pb[0] - 1, pb[1] + 7), add(ISTH, bis_b, 8.5)], r=1.6)
S.num(pa[0], pa[1], 'a', r=7.6, fill='hi')
S.num(pb[0], pb[1], 'b', r=7.6, fill='hi')


# ================================================================= opisy
def lab(x, y, names, target=None, sub=None, anchor='start', knee=None, size=12.5):
    S.label(x, y, names, sub, anchor=anchor, size=size)
    n = len(names)
    yy = y - 4 + (n - 1) * 7.5
    if target:
        x0 = x - 4 if anchor == 'start' else x + 4
        S.leader([(x0, yy)] + ([knee] if knee else []) + [target])


S.text(160, 281, ['pęcherz', 'moczowy'], size=12.5, weight=650, anchor='middle')
S.text(291, 168, 'odbytnica', size=12.5, weight=650, rot=-88)
# w jamie otrzewnej
S.text(124, 150, 'otrzewna', size=12.5, weight=650)
S.leader([(120, 146), (108.6, 157)])
S.text(160, 186, ['trzon macicy'], size=12.5, weight=650, anchor='middle')
S.leader([(160, 191), (163, 214)])
S.text(133, 210, 'dno', size=11.5, weight=500, op=.85, anchor='end')
S.text(247, 205, ['szyjka', 'macicy'], size=12.5, weight=650, anchor='middle')
S.leader([(241, 224), (232, 246)])
# lewa kolumna
lab(78, 222, ['zagłębienie', 'pęcherzowo-', 'maciczne'], (130, 262), anchor='end', knee=(98, 233))
lab(74, 288, ['spojenie', 'łonowe'], (104, 292), anchor='end')
lab(72, 340, ['cewka', 'moczowa'], (175.5, 334), anchor='end', knee=(96, 343.5))
# prawa kolumna
RXL = 304
lab(RXL, 226, ['zagłębienie', 'odbytniczo-', 'maciczne'], (dgl[0] - .5, dgl[1] - 5), knee=(296, 237))
lab(RXL, 292, ['tylne', 'sklepienie', 'pochwy'], (FORN[0] + 1.5, FORN[1] + .5), knee=(296, 303))
# dół
S.text(66, 420, 'przepona moczowo-płciowa', size=12.5, weight=650, anchor='start')
S.leader([(150, 408), (150, 341.5)])
S.text(240, 420, 'pochwa', size=12.5, weight=650, anchor='start')
S.leader([(236, 416), (226, 416), (198, 348)])
S.eg()

# ================================================================= panel
PY = 392
S.rect(8, PY, 364, 182, rx=10, stroke='cc', sw=1, dash='4 3', sop=.5)
S.text(20, PY + 19, [('Prawidłowe położenie macicy', 12.5, 650, None)], halo=False)
S.text(360, PY + 19, 'pośrodkowo i osiowo', size=11.5, weight=500, op=.8, halo=False, anchor='end')
KM = 0.78
CUT, _, _, _, _ = vtube(resample([add(FORN, VDIR, -30), add(FORN, VDIR, 40)], 1), lambda s, t: 80, 1)
VAGM = VAG.intersection(CUT)
_n = (bdir[0] + cdir[0], bdir[1] + cdir[1])
_nl = math.hypot(*_n)
_n = (_n[0] / _nl, _n[1] / _nl)
_t = (-_n[1], _n[0])
BODYP = UT.intersection(Polygon([add(ISTH, _t, -60), add(ISTH, _t, 60), add(add(ISTH, _t, 60), _n, 140),
                                 add(add(ISTH, _t, -60), _n, 140)]))
bx = UT.union(VAGM).bounds
mcx, mcy = (bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2


def mini(cx, cy, mode):
    def g(geom):
        return affinity.translate(affinity.scale(geom, KM, KM, origin=(mcx, mcy)), cx - mcx, cy - mcy)

    def gp(p):
        return (cx + (p[0] - mcx) * KM, cy + (p[1] - mcy) * KM)
    vop = 1 if mode == 'a' else .4
    S.path(geom_d(g(VAGM)), fill='soft', op=vop)
    S.path(geom_d(g(VAGM)), fill='musc', fop=.3, op=vop)
    S.path(line_d(g(VAGM).exterior.difference(g(CUT).exterior.buffer(.6))), stroke='cc', sw=1.3, op=vop)
    S.path(geom_d(g(UT)), fill='bg')
    if mode == 'a':
        S.path(geom_d(g(UT)), fill='musc', fop=.6)
    else:
        S.path(geom_d(g(UT)), fill='soft4')
        S.path(geom_d(g(UT)), fill='mix', fop=.25)
        S.path(geom_d(g(BODYP)), fill='bg')
        S.path(geom_d(g(BODYP)), fill='musc', fop=.6)
    S.path(geom_d(g(UT)), stroke='cc', sw=1.5)
    if mode == 'a':
        c = gp(X)
        pts = arc_d(c, 19, A_CH, 242.5)
        S.path(polyline([c] + pts) + 'Z', fill='hi', fop=.9)
        S.path(polyline(pts), stroke='cc', sw=1.3)
        for p, q in ((gp(add(X, VDIR, -16)), gp(add(FORN, VDIR, 50))), (gp(X), gp(add(FUND, chd, 16)))):
            S.path(polyline([p, q]), stroke='cc', sw=1.4, dash='5 2.8')
        S.circle(c[0], c[1], 1.9, fill='cc')
    else:
        c = gp(ISTH)
        pts = arc_d(c, 16, A_B, A_C + 180)
        S.path(polyline([c] + pts) + 'Z', fill='hi', fop=.9)
        S.path(polyline(pts), stroke='cc', sw=1.3)
        S.path(polyline([gp(add(ISTH, bdir, LB + 14)), c, gp(add(ISTH, cdir, -LC - 16))]), stroke='cc', sw=1.5)
        S.circle(c[0], c[1], 1.9, fill='cc')
    return gp


for cx, mode, ttl, lines in ((99, 'a', 'przodopochylenie', ['długa oś całej macicy', 'tworzy z długą osią pochwy', 'kąt otwarty ku przodowi']),
                             (281, 'b', 'przodozgięcie', ['oś trzonu tworzy z osią szyjki', '(w obrębie cieśni) kąt rozwarty,', 'otwarty ku przodowi i dołowi'])):
    gp = mini(cx + (4 if mode == 'a' else 0), PY + 72, mode)
    tw = 7.0 * len(ttl)
    x0 = cx - (tw + 21) / 2
    S.num(x0 + 7.6, PY + 125, mode, r=7.6, fill='hi')
    S.text(x0 + 21, PY + 129.5, ttl, size=12.5, weight=650, halo=False)
    S.text(cx, PY + 146, [(l, 11.5, 500, .85) for l in lines], size=11.5, anchor='middle', halo=False, lh=13.6)
    if mode == 'a':
        p = gp(FUND); S.text(p[0] - 14, p[1] + 34, 'macica', size=11.5, weight=600, halo=False)
        p = gp(add(FORN, VDIR, 30)); S.text(p[0] + 14, p[1] + 6, 'pochwa', size=11.5, weight=600, halo=False)
    else:
        p = gp(FUND); S.text(p[0] - 10, p[1] + 34, 'trzon', size=11.5, weight=600, halo=False)
        p = gp(O); S.text(p[0] + 14, p[1] - 14, 'szyjka', size=11.5, weight=600, halo=False)
S.path(polyline([(190, PY + 32), (190, PY + 172)]), stroke='cc', sw=.8, sop=.25)

S.save(os.path.join(BRZ, 'data/notatka/fig', FID + '.svg'))
print('ok', X, ISTH, FUND, FORN, dgl, pa, pb)
