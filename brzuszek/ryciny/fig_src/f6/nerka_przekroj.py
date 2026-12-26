import math, os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from f6lib import *
from shapely.geometry import Polygon, Point, LineString, box
from shapely.ops import unary_union

FID = 'nerka-przekroj'
H = 520
S = Svg(FID, H, 'Nerka prawa w przekroju czołowym: kora, słupy nerkowe, piramidy z brodawkami, zatoka nerkowa, '
                'kielichy, miedniczka, moczowód i naczynia we wnęce; powiększenie kory')
random.seed(11)
BRZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))


def T(p):
    return (95 + (p[0] - 88) * 0.93, 44 + (p[1] - 42) * 0.93)


def TT(pts):
    return [T(p) for p in pts]


def rot(v, deg):
    c, s = math.cos(math.radians(deg)), math.sin(math.radians(deg))
    return (v[0] * c - v[1] * s, v[0] * s + v[1] * c)


def ell(cx, cy, rx, ry, n=90):
    return Polygon([(cx + rx * math.cos(2 * math.pi * i / n), cy + ry * math.sin(2 * math.pi * i / n)) for i in range(n)])


def rnd(g, r):
    return g.buffer(r).buffer(-2 * r).buffer(r)


# ------------------------------------------------------------------ geometria
KID_D = [(185, 42), (228, 52), (258, 84), (267, 120), (259, 151), (248, 177), (243, 205), (248, 233), (259, 259),
         (265, 292), (253, 332), (222, 360), (185, 368), (140, 358), (108, 326), (93, 275), (88, 205), (93, 135),
         (110, 84), (142, 52)]
KID = Polygon(cr_pts(TT(KID_D), 14, closed=True)).buffer(0)
CI = KID.buffer(-15.5)          # wewnętrzna granica kory (podstawy piramid)
C0 = T((200, 205))
RX, RY = 43 * .93, 93 * .93

PYR = [  # (t parametru, kierunek, półkąt)
    (-55, -47, 27), (-90, -90, 27), (-125, -134, 27), (-157, -170, 25),
    (157, 170, 25), (125, 134, 27), (90, 90, 27), (55, 47, 27)]
pyrs, tips, dirs, apexes = [], [], [], []
for t, dd, al in PYR:
    a = (C0[0] + RX * math.cos(math.radians(t)), C0[1] + RY * math.sin(math.radians(t)))
    d = (math.cos(math.radians(dd)), math.sin(math.radians(dd)))
    tip = (a[0] - d[0] * 8, a[1] - d[1] * 8)
    V = (tip[0] - d[0] * 9, tip[1] - d[1] * 9)
    l, r = rot(d, -al), rot(d, al)
    wedge = Polygon([V, (V[0] + l[0] * 200, V[1] + l[1] * 200), (V[0] + r[0] * 200, V[1] + r[1] * 200)])
    nrm = (-d[1], d[0])
    half = Polygon([(tip[0] + nrm[0] * 200, tip[1] + nrm[1] * 200), (tip[0] - nrm[0] * 200, tip[1] - nrm[1] * 200),
                    (tip[0] - nrm[0] * 200 + d[0] * 300, tip[1] - nrm[1] * 200 + d[1] * 300),
                    (tip[0] + nrm[0] * 200 + d[0] * 300, tip[1] + nrm[1] * 200 + d[1] * 300)])
    g = wedge.intersection(CI).intersection(half)
    g = g.buffer(-3).buffer(3)
    pyrs.append(g); tips.append(tip); dirs.append(d); apexes.append(a)

for i in range(len(pyrs)):
    oth_ = unary_union([pyrs[j] for j in range(len(pyrs)) if j != i]).buffer(6)
    pyrs[i] = pyrs[i].difference(oth_).buffer(-2).buffer(2)
# zatoka
pock = [Point(a[0] - d[0] * 4, a[1] - d[1] * 4).buffer(11.5) for a, d in zip(apexes, dirs)]
chan = Polygon(TT([(196, 166), (240, 170), (290, 164), (290, 248), (240, 240), (196, 246)]))
SIN = unary_union([ell(C0[0], C0[1], RX - 9, RY - 7)] + pock + [chan])
SIN = SIN.buffer(5).buffer(-9).buffer(4)
PAR = rnd(KID.difference(SIN), 2.5)
SINF = SIN.intersection(KID.convex_hull).intersection(box(0, 0, T((252, 0))[0], 600))
PYRU = unary_union(pyrs)

# układ kielichowo-miedniczkowy
NU, NM, NL = T((211, 150)), T((193, 206)), T((211, 262))
PC = T((224, 208))
grp = [NU, NU, NU, NM, NM, NL, NL, NL]
parts = []
for tip, d, node in zip(tips, dirs, grp):
    st = (tip[0] + d[0] * 3, tip[1] + d[1] * 3)
    parts.append(LineString([st, node]).buffer(5))
    parts.append(Point(tip[0] + d[0] * 2.5, tip[1] + d[1] * 2.5).buffer(8.8))
for node, w, dy in ((NU, 8, -7), (NM, 7, 0), (NL, 8, 7)):
    parts.append(LineString([node, (PC[0], PC[1] + dy)]).buffer(w))
URC = cr_pts(TT([(212, 208), (236, 213), (256, 221), (270, 236), (278, 262), (281, 305), (279, 352), (275, 392)]), 14)


def wpel(s, t):
    return 37 - 28 * min(1, t / 0.3) ** 0.75 if t < 0.3 else 9 + 0.6 * math.sin(t * 9)


pel, _, _, URP, URS = vtube(URC, wpel)
COL = unary_union(parts + [pel]).buffer(4).buffer(-6.5).buffer(2.5)
COL = COL.intersection(box(0, 0, 380, T((0, 388))[1]))

# ------------------------------------------------------------------ definicje
S.radgrad('gk', 0.36, 0.3, 0.8, [(0, 'bg', .55), (.55, 'bg', .0), (1, 'cc', .10)])
S.lingrad('gp', 0, 0, 1, 0, [(0, 'cc', .0), (1, 'cc', .12)])
ARR = S.marker('ay', 'yel', .8)
cl_par = S.clip('cpar', geom_d(PAR))
cl_sin = S.clip('csin', geom_d(SINF))
cl_pyr = S.clip('cpyr', geom_d(PYRU))
cl_cor = S.clip('ccor', geom_d(PAR.difference(PYRU.buffer(1))))

# ------------------------------------------------------------------ rysunek
S.text(8, 20, ['nerka prawa – przekrój czołowy,', 'widok od przodu'], size=11.5, weight=500, op=.8, halo=False)

# cień
S.path(geom_d(KID.buffer(1)), fill='cc', fop=.07, attrs='transform="translate(4 6)"')
# tłuszcz zatoki
S.path(geom_d(SINF), fill='soft3')
S.g(cl_sin)
for _ in range(130):
    x, y = random.uniform(150, 260), random.uniform(90, 330)
    if SINF.contains(Point(x, y)):
        S.circle(x, y, random.uniform(2.2, 4.6), stroke='yel', sw=.7, sop=.45, fill='bg', fop=.35)
S.path(geom_d(SINF), stroke='cc', sw=7, sop=.07)
S.eg()

# miąższ: kora
S.path(geom_d(PAR), fill='soft')
S.path(geom_d(PAR), fill='musc', fop=.42)
# ciałka nerkowe (punkciki) w korze
S.g(cl_cor)
bx = PAR.bounds
for _ in range(1500):
    x, y = random.uniform(bx[0], bx[2]), random.uniform(bx[1], bx[3])
    S.circle(x, y, random.uniform(.55, .85), fill='art', fop=.5)
S.eg()

# piramidy
for g in pyrs:
    S.path(geom_d(g), fill='bg')
    S.path(geom_d(g), fill='mix', fop=.55)
# prążkowanie piramid + promienie rdzeniowe
S.g(cl_par)
for g, tip, d in zip(pyrs, tips, dirs):
    nrm = (-d[1], d[0])
    V = (tip[0] - d[0] * 14, tip[1] - d[1] * 14)
    for k in range(-7, 8):
        ang = k * 2.9
        dv = rot(d, ang)
        ray = LineString([V, (V[0] + dv[0] * 160, V[1] + dv[1] * 160)])
        seg = ray.intersection(g.buffer(-1.2))
        if seg.is_empty or seg.geom_type != 'LineString':
            continue
        c = list(seg.coords)
        a0 = (c[0][0] + (c[-1][0] - c[0][0]) * (.18 + .1 * (abs(k) % 2)), c[0][1] + (c[-1][1] - c[0][1]) * (.18 + .1 * (abs(k) % 2)))
        S.path(polyline([a0, c[-1]]), stroke='bg', sw=.9, sop=.6)
        S.path(polyline([a0, c[-1]]), stroke='mix', sw=.45, sop=.9, extra='transform:translate(.9px,0)')
        # promień rdzeniowy: przedłużenie w korę, nie dochodzi do powierzchni
        if k % 2 == 0:
            e = c[-1]
            L = 8.5 + (abs(k) % 4) * .6
            S.path(polyline([(e[0] + dv[0] * 1.5, e[1] + dv[1] * 1.5), (e[0] + dv[0] * L, e[1] + dv[1] * L)]),
                   stroke='bg', sw=1.7, sop=.8)
            S.path(polyline([(e[0] + dv[0] * 1.5, e[1] + dv[1] * 1.5), (e[0] + dv[0] * L, e[1] + dv[1] * L)]),
                   stroke='mix', sw=.6, sop=.55)
S.eg()
# światłocień miąższu
S.path(geom_d(PAR), fill=S.ref('gk'))
S.g(cl_par)
S.path(geom_d(PAR), stroke='cc', sw=9, sop=.09)
S.eg()
for g in pyrs:
    S.path(geom_d(g), stroke='cc', sw=1.1, sop=.75)

# kielichy, miedniczka, moczowód
COLV = COL.difference(PYRU)
S.path(geom_d(COL), fill='bg')
S.path(geom_d(COL), fill='yel', fop=.3)
S.path(geom_d(COL), stroke='cc', sw=1.5)
# brodawki na wierzchu
for g, tip, d in zip(pyrs, tips, dirs):
    cap = g.intersection(Point(tip[0] + d[0] * 4, tip[1] + d[1] * 4).buffer(13))
    S.path(geom_d(cap), fill='bg')
    S.path(geom_d(cap), fill='mix', fop=.42)
    part = g.exterior.intersection(Point(tip[0] + d[0] * 4, tip[1] + d[1] * 4).buffer(13))
    for ls in (part.geoms if hasattr(part, 'geoms') else [part]):
        if ls.geom_type == 'LineString':
            S.path(polyline(list(ls.coords)), stroke='cc', sw=1.1, sop=.8)
    # pole sitowe – kropki
    nrm = (-d[1], d[0])
    for q in (-2, 0, 2):
        S.circle(tip[0] + d[0] * 1.6 + nrm[0] * q, tip[1] + d[1] * 1.6 + nrm[1] * q, .55, fill='cc', fop=.7)
# przekrój końca moczowodu
ue = URP[-1]
uy = T((0, 388))[1]
S.ellipse(point_at(URP, s_at_y(URP, uy - .5))[0], uy, 4.6, 1.9, fill='bg', stroke='cc', sw=1.3)
S.ellipse(point_at(URP, s_at_y(URP, uy - .5))[0], uy, 2.2, .8, fill='yel', fop=.6)

# strzałki drogi moczu
def flow(pts):
    S.path(smooth(pts), stroke='yel', sw=1.8, attrs='marker-end="%s"' % ARR)


for tip, d, node in ((tips[1], dirs[1], NU), (tips[6], dirs[6], NL), (tips[4], dirs[4], NM)):
    a = (tip[0] - d[0] * 4, tip[1] - d[1] * 4)
    b = (a[0] + (node[0] - a[0]) * .75, a[1] + (node[1] - a[1]) * .75)
    flow([a, b])
flow([(NU[0] + 3, NU[1] + 10), (PC[0] - 3, PC[1] - 12)])
flow([(NL[0] + 3, NL[1] - 10), (PC[0] - 3, PC[1] + 10)])
flow([point_at(URP, 26), point_at(URP, 40), point_at(URP, 56)])
flow([point_at(URP, 110), point_at(URP, 125), point_at(URP, 142)])

# naczynia (leżą do przodu od miedniczki)
def vessel(pts, w0, w1, color, cut=False):
    c = cr_pts(pts, 12)
    poly, L, R, P_, _ = vtube(c, lambda s, t: w0 + (w1 - w0) * t)
    return poly


def draw_tree(trunk, branches, color, w):
    polys = [vessel(trunk, w, w * .82, color)]
    for br in branches:
        polys.append(vessel(br, w * .66, w * .2, color))
    u = unary_union(polys).buffer(.8).buffer(-.8)
    S.path(geom_d(u), fill=color)
    S.path(geom_d(u), stroke='cc', sw=1.0, sop=.8)
    # światło
    c = cr_pts(trunk, 12)
    S.path(polyline(offset_poly(c, w * .22)[2:-6]), stroke='bg', sw=1.1, sop=.5)
    e = trunk[0]
    S.ellipse(e[0], e[1], 2.2, w / 2, fill=color, stroke='cc', sw=1.0)
    S.ellipse(e[0], e[1], 1.0, w / 2 - 1.6, fill='cc', fop=.35)


XR = 292
A_tr = TT([(302, 181), (268, 182), (254, 183)])
A_tr[0] = (XR, A_tr[0][1])
A_br = [TT([(256, 183), (243, 173), (235, 159), (231, 145)]),
        TT([(256, 183), (242, 181), (230, 176), (219, 174)])]
V_tr = TT([(302, 208), (270, 208), (258, 207)])
V_tr[0] = (XR, V_tr[0][1])
V_br = [TT([(260, 207), (245, 203), (232, 201), (220, 204)]),
        TT([(260, 207), (250, 219), (243, 234), (238, 251)])]
draw_tree(A_tr, A_br, 'art', 8)
draw_tree(V_tr, V_br, 'ven', 10)

# torebka włóknista – zewnętrzny kontur
cap_line = KID.exterior.difference(SIN.buffer(1))
PARo = PAR.exterior
S.path(geom_d(PAR), stroke='cc', sw=1.2, sop=.55)
for ls in (cap_line.geoms if hasattr(cap_line, 'geoms') else [cap_line]):
    c = list(ls.coords)
    S.path(polyline(c), stroke='oth', sw=3.4)
    S.path(polyline(c), stroke='cc', sw=.9, sop=.9, extra='transform:translate(0,0)')

# ------------------------------------------------------------------ opisy
def lab_l(y, names, target, sub=None, knee=None, x=84):
    S.label(x, y, names, sub, anchor='end')
    n = len(names) if not isinstance(names, str) else 1
    yy = y - 4 + (n - 1) * 7.5
    S.leader([(x + 4, yy)] + ([knee] if knee else []) + [target])


def lab_r(y, names, target, sub=None, knee=None, x=298):
    S.label(x, y, names, sub)
    n = len(names) if not isinstance(names, str) else 1
    yy = y - 4 + (n - 1) * 7.5
    S.leader([(x - 4, yy)] + ([knee] if knee else []) + [target])


def cen(g):
    c = g.representative_point()
    return (c.x, c.y)


def base_pt(i, back=1.5, side=0):
    d = rot(dirs[i], side)
    seg = LineString([tips[i], (tips[i][0] + d[0] * 200, tips[i][1] + d[1] * 200)]).intersection(pyrs[i])
    e = list(seg.coords)[-1]
    return (e[0] - d[0] * back, e[1] - d[1] * back)


def on_cap(y, left=True):
    ln = LineString([(0, y), (380, y)]).intersection(KID.exterior)
    xs = sorted(p.x for p in ln.geoms)
    return (xs[0] if left else xs[-1], y)


# lewa kolumna
cp = on_cap(92)
lab_l(66, ['torebka', 'włóknista'], (cp[0] + .5, cp[1]), knee=(98, 69.5))
lab_l(122, ['kora nerki'], (on_cap(146)[0] + 8, 146), sub=['5–7 mm'], knee=(92, 125))
fatp = (NM[0] - 2, NM[1] + 16)
lab_l(184, ['zatoka', 'nerkowa'], fatp, sub=['z tkanką', 'tłuszczową'])
c4 = cen(pyrs[4])
lab_l(252, ['piramida', 'nerkowa'], (c4[0] - 8, c4[1] + 3), sub=['(rdzeń nerki)'])
b4, b5 = base_pt(4, 14, 24), base_pt(5, 14, -25)
colpt = ((b4[0] + b5[0]) / 2, (b4[1] + b5[1]) / 2)
lab_l(306, ['słup', 'nerkowy'], colpt, knee=(96, 309.5))
bp = base_pt(5, 1.2, 6)
S.label(84, 350, ['podstawa', 'piramidy'], anchor='end')
S.leader([(88, 353.5), (bp[0] - 14, 353.5), bp])

# prawa kolumna
t0 = tips[0]
lab_r(40, ['kielich', 'mniejszy'], (tips[1][0] + 9, tips[1][1] + 1), knee=(288, 43.5))
lab_r(73, ['brodawka', 'nerkowa'], (t0[0] + dirs[0][0] * 6, t0[1] + dirs[0][1] * 6), knee=(288, 76.5))
lab_r(106, ['kielich', 'większy'], ((NU[0] + PC[0]) / 2 + 1, (NU[1] + PC[1]) / 2 - 12), knee=(288, 109.5))
hl = T((249, 171))
lab_r(139, ['wnęka', 'nerkowa'], hl, knee=(288, 142.5))
S.label(300, A_tr[0][1] + 2, ['tętnica', 'nerkowa'])
S.label(300, V_tr[0][1] + 9, ['żyła', 'nerkowa'])
pelp = point_at(URP, 30)
lab_r(246, ['miedniczka', 'nerkowa'], (pelp[0] + 1, pelp[1] + 3), knee=(290, 249.5))
up = point_at(URP, s_at_y(URP, 318))
lab_r(322, ['moczowód'], (up[0] + 3, up[1]), x=300)

# ------------------------------------------------------------------ powiększenie
mk = base_pt(6, -6, 14)
S.circle(mk[0], mk[1], 12, stroke='cc', sw=1.1, dash='3 2.5', sop=.85)
S.num(mk[0] - 16, mk[1] + 12, 1, fill='hi')

PY0 = 392
S.rect(8, PY0, 364, 120, rx=10, stroke='cc', sw=1, dash='4 3', sop=.5)
S.num(24, PY0 + 16, 1, fill='hi')
S.text(38, PY0 + 20.5, 'Powiększenie: kora i podstawa piramidy', size=12.5, weight=650, halo=False)
X0, X1, Y0, Y1 = 20, 168, PY0 + 34, PY0 + 110
YB = Y0 + 52   # granica kory i piramidy
slab = box(X0, Y0, X1, Y1)
cl_in = S.clip('cin', geom_d(slab))
basepts = [(X0 - 2, YB + 3)] + [(X0 + (X1 - X0) * i / 8, YB + (2.5 if i % 2 else -2.5)) for i in range(9)] + [(X1 + 2, YB + 3)]
pyrg = Polygon(cr_pts(basepts, 8) + [(X1 + 2, Y1 + 2), (X0 - 2, Y1 + 2)])
S.g(cl_in)
S.rect(X0, Y0, X1 - X0, Y1 - Y0, fill='soft')
S.rect(X0, Y0, X1 - X0, Y1 - Y0, fill='musc', fop=.42)
# promienie rdzeniowe
rays = [X0 + 18 + i * 28.5 for i in range(5)]
for i, rx in enumerate(rays):
    top = Y0 + 10 + (i % 2) * 3
    d = 'M%s %sC%s %s %s %s %s %sC%s %s %s %s %s %sZ' % (
        f(rx - 6.5), f(YB + 4), f(rx - 5.5), f(YB - 20), f(rx - 3), f(top + 6), f(rx), f(top),
        f(rx + 3), f(top + 6), f(rx + 5.5), f(YB - 20), f(rx + 6.5), f(YB + 4))
    S.path(d, fill='bg', fop=.85)
    S.path(d, fill='mix', fop=.3)
    for q in (-3.4, -1.2, 1.2, 3.4):
        S.path('M%s %sL%s %s' % (f(rx + q), f(YB + 4), f(rx + q * .45), f(top + 9 + abs(q))), stroke='mix', sw=.7, sop=.75)
# część skłębiona: ciałka nerkowe i kręte kanaliki
for gx in [X0 + 4 + i * 28.5 for i in range(6)]:
    for k, yy in enumerate((Y0 + 12, Y0 + 26, Y0 + 40)):
        cx_ = gx + (1.6 if k % 2 else -1.6) + random.uniform(-1, 1)
        S.path(smooth([(cx_ + 4, yy - 5), (cx_ + 6.5, yy - 1), (cx_ + 3.5, yy + 2.5), (cx_ + 6, yy + 5.5), (cx_ + 2, yy + 7)]),
               stroke='art', sw=1.1, sop=.5)
        S.path(smooth([(cx_ - 4, yy - 4), (cx_ - 6, yy), (cx_ - 3, yy + 3), (cx_ - 5.5, yy + 6)]), stroke='art', sw=1.1, sop=.5)
        S.circle(cx_, yy, 2.5, fill='art', fop=.85, stroke='cc', sw=.8)
        S.circle(cx_ - .7, yy - .7, .8, fill='bg', fop=.7)
# piramida
S.path(geom_d(pyrg), fill='bg')
S.path(geom_d(pyrg), fill='mix', fop=.55)
for i in range(60):
    x = X0 + 1.2 + i * 2.5
    S.path('M%s %sL%s %s' % (f(x), f(YB - 2), f(x), f(Y1)), stroke='bg', sw=.8, sop=.55)
S.path(geom_d(pyrg), fill='mix', fop=.001, stroke='cc', sw=1.1, sop=.75)
S.path(polyline([(X0, Y0 + 1.7), (X1, Y0 + 1.7)]), stroke='oth', sw=3.4, cap='butt')
S.eg()
S.rect(X0, Y0, X1 - X0, Y1 - Y0, stroke='cc', sw=1.2, sop=.8)
LX = 184
def lab_i(y, name, sub, target):
    S.label(LX, y, [name], [sub] if sub else None)
    S.leader([(LX - 4, y - 4), target])
lab_i(Y0 + 6, 'torebka włóknista', None, (X1 - 10, Y0 + 2))
lab_i(Y0 + 26, 'część skłębiona kory', 'z ciałkami nerkowymi', (X0 + 4 + 5 * 28.5 - 1.6, Y0 + 26))
lab_i(Y0 + 54, 'promień rdzeniowy', '= część promienista kory', (rays[4], Y0 + 40))
lab_i(Y0 + 82, 'piramida nerkowa', None, (X1 - 14, YB + 14))

S.save(os.path.join(BRZ, 'data/notatka/fig', FID + '.svg'))
print('ok')
