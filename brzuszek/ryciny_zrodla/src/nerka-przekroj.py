import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K8_wspolne import *
from _P2_wspolne import gd, gladz, tluszcz
FINAL = 'final' in sys.argv
NAP = 'bez' not in sys.argv

FID = 'nerka-przekroj'
H = 520
S = Rys(FID, H, 'Nerka prawa w przekroju czołowym: kora, słupy nerkowe, piramidy z brodawkami, zatoka nerkowa, '
                'kielichy, miedniczka, moczowód i naczynia we wnęce; powiększenie kory')
random.seed(11)
geom_d = lambda g: gd(g, .2)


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

PYR = [  # (t parametru, kierunek, półkąt) – na końcach nerki szersze, w środku smuklejsze; 3 i 4 mają wspólną brodawkę
    (-52, -44, 24), (-88, -87, 30), (-124, -131, 28), (180, -153.5, 22.5),
    (180, 154.5, 21.5), (125, 132, 27), (90, 91, 31), (53, 45, 24)]
pyrs, tips, dirs, apexes, Vs = [], [], [], [], []
for t, dd, al in PYR:
    a = (C0[0] + RX * math.cos(math.radians(t)), C0[1] + RY * math.sin(math.radians(t)))
    d = (math.cos(math.radians(dd)), math.sin(math.radians(dd)))
    wsp = t == 180
    d0 = (-1, 0) if wsp else d
    tip = (a[0] - d0[0] * 8, a[1] - d0[1] * 8)
    V = (tip[0] - d0[0] * 9, tip[1] - d0[1] * 9)
    P_ = []
    for q in range(-20, 21):
        ph = al * q / 20
        e = rot(d, ph)
        ln = LineString([V, (V[0] + e[0] * 200, V[1] + e[1] * 200)]).intersection(CI)
        R0 = max(math.hypot(x - V[0], y - V[1]) for g_ in (ln.geoms if hasattr(ln, 'geoms') else [ln]) for x, y in g_.coords)
        u = abs(q) / 20
        R0 += 3.4 * math.cos(u * math.pi / 2) - 6.5 * u ** 5          # podstawa wypukła, rogi cofnięte
        P_.append((V[0] + e[0] * R0, V[1] + e[1] * R0))
    # boki lekko wklęsłe, zbiegają się ku brodawce
    g = Polygon([V] + P_).buffer(0)
    nrm = (-d0[1], d0[0])
    half = Polygon([(tip[0] + nrm[0] * 200, tip[1] + nrm[1] * 200), (tip[0] - nrm[0] * 200, tip[1] - nrm[1] * 200),
                    (tip[0] - nrm[0] * 200 + d0[0] * 300, tip[1] - nrm[1] * 200 + d0[1] * 300),
                    (tip[0] + nrm[0] * 200 + d0[0] * 300, tip[1] + nrm[1] * 200 + d0[1] * 300)])
    g = g.intersection(half)
    pyrs.append(g); tips.append(tip); dirs.append(d); apexes.append(a); Vs.append(V)

for i in range(len(pyrs)):
    if i in (3, 4):
        oth_ = unary_union([pyrs[j] for j in range(len(pyrs)) if j not in (3, 4)]).buffer(6)
    else:
        oth_ = unary_union([pyrs[j] for j in range(len(pyrs)) if j != i]).buffer(6)
    pyrs[i] = pyrs[i].difference(oth_)
for i in range(len(pyrs)):
    if i not in (3, 4):
        pyrs[i] = pyrs[i].buffer(-5).buffer(5).union(pyrs[i].intersection(Point(tips[i]).buffer(20))).buffer(-2).buffer(2)
# para: dwie piramidy zlane przy brodawce, słup między nimi kończy się przed nią
Vp = Vs[3]
kl = Polygon([(Vp[0] + 1, Vp[1])] + [(Vp[0] + 27 * math.cos(math.radians(180 + q)), Vp[1] + 27 * math.sin(math.radians(180 + q))) for q in (-14, -5, 0, 5, 14)])
para = unary_union([pyrs[3], pyrs[4], kl]).buffer(1).buffer(-1).intersection(box(0, 0, tips[3][0], 600))
para = para.buffer(-4).buffer(4).union(para.intersection(Point(tips[3]).buffer(19))).buffer(-1.6).buffer(1.6)
RYS = [pyrs[0], pyrs[1], pyrs[2], para, pyrs[5], pyrs[6], pyrs[7]]                       # kształty do rysowania
RTIP = [tips[k] for k in (0, 1, 2, 3, 5, 6, 7)]
RDIR = [dirs[0], dirs[1], dirs[2], (-1, 0), dirs[5], dirs[6], dirs[7]]
# zatoka
pock = [Point(t_[0] + d[0] * 4, t_[1] + d[1] * 4).buffer(13.5 if k_ == 3 else 11.5) for k_, (t_, d) in enumerate(zip(RTIP, RDIR))]
chan = Polygon(TT([(196, 166), (240, 170), (290, 164), (290, 248), (240, 240), (196, 246)]))
SIN = unary_union([ell(C0[0], C0[1], RX - 9, RY - 7)] + pock + [chan])
SIN = SIN.buffer(5).buffer(-9).buffer(4)
PAR = rnd(KID.difference(SIN), 2.5)
PYRU = unary_union(RYS)
# tłuszcz zatoki: przy wnęce wychodzi nieregularnymi płatkami ok. 8 jednostek poza nerkę
XW = T((250, 0))[0]
SINF = SIN.intersection(KID.convex_hull).intersection(box(0, 0, XW, 600))
_r = random.Random(4)
PLAT = [(XW + 2, 150, 7), (XW + 5, 161, 7.5), (XW + 3, 173, 6.5), (XW + 6.5, 184, 7.5), (XW + 3.5, 195, 6), (XW + 6, 205, 7), (XW + 3, 216, 7), (XW + .5, 226, 6)]
SINF = unary_union([SINF] + [Point(x, y).buffer(r) for x, y, r in PLAT] + [box(XW - 12, 150, XW + 1, 226)]).buffer(1.2).buffer(-1.2)

# układ kielichowo-miedniczkowy
NU, NM, NL = T((211, 150)), T((193, 206)), T((211, 262))
PC = T((224, 208))
grp = [NU, NU, NU, NM, NL, NL, NL]
parts = []
for tip, d, node in zip(RTIP, RDIR, grp):
    st = (tip[0] + d[0] * 3, tip[1] + d[1] * 3)
    parts.append(LineString([st, node]).buffer(5))
    parts.append(Point(tip[0] + d[0] * 2.5, tip[1] + d[1] * 2.5).buffer(10.5 if d == (-1, 0) else 8.8))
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
S.path(geom_d(SINF), fill='bg')
S.path(geom_d(SINF), fill='soft3', stroke='yel', sw=1, sop=.55)
tluszcz(S, SINF.difference(COL.buffer(1)).buffer(-1.2), 4.3, op=.45, sw=.8, seed=5, fill='bg', fop=.3)
S.g(cl_sin)
S.path(geom_d(PAR), stroke='cc', sw=8, sop=.08)
S.eg()

# miąższ: kora
S.path(geom_d(PAR), fill='soft')
S.path(geom_d(PAR), fill='musc', fop=.42)
# ciałka nerkowe (punkciki) w korze
KORA = PAR.difference(PYRU.buffer(2)).buffer(-1.5)
_kr = random.Random(9)
pk = {0: '', 1: ''}
bx = KORA.bounds
n_ = 0
while n_ < 420:
    x, y = _kr.uniform(bx[0], bx[2]), _kr.uniform(bx[1], bx[3])
    if KORA.contains(Point(x, y)):
        pk[n_ % 2] += 'M%s %sh0' % (f(round(x, 1)), f(round(y, 1)))
        n_ += 1
S.path(pk[0], stroke='art', sw=1.2, sop=.5)
S.path(pk[1], stroke='art', sw=1.7, sop=.5)

# piramidy: pas przy podstawie ciemniejszy od kory, brodawka jaśniejsza
for k_, (g, tip) in enumerate(zip(RYS, RTIP)):
    far = max(math.hypot(x - tip[0], y - tip[1]) for x, y in g.exterior.coords)
    nm = 'py%d' % k_
    S.ks(nm, geom_d(g))
    S.uz(nm, fill='cc', tr=(1, 1.6), fop=.14)
    S.uz(nm, fill='bg')
    S.uz(nm, fill=S.radgrad('pg%d' % k_, tip[0], tip[1], far, [(0, 'mix', .2), (.2, 'mix', .36), (.62, 'mix', .6), (1, 'mix', .92)], units='userSpaceOnUse'))
    S.uz(nm, fill=S.radgrad('ph%d' % k_, tip[0], tip[1], far, [(0, 'cc', 0), (.68, 'cc', 0), (1, 'cc', .2)], units='userSpaceOnUse'))
# prążkowanie piramid + promienie rdzeniowe
JA, CI_, PR1 = '', '', ''
for k_, (V, d, (t_, dd_, al)) in enumerate(zip(Vs, dirs, PYR)):
    g = para if k_ in (3, 4) else pyrs[k_]
    n_ = int(al * 2 / 3.6)
    for k in range(n_ + 1):
        ang = -al + 1.6 + (2 * al - 3.2) * k / n_
        dv = rot(d, ang)
        seg = LineString([V, (V[0] + dv[0] * 170, V[1] + dv[1] * 170)]).intersection(g.buffer(-1.4))
        if seg.is_empty:
            continue
        if seg.geom_type != 'LineString':
            seg = max(seg.geoms, key=lambda z: z.length)
        if seg.length < 14:
            continue
        c = list(seg.coords)
        q0 = .2 + .13 * (k % 2) + .05 * (k % 3)
        a0 = (c[0][0] + (c[-1][0] - c[0][0]) * q0, c[0][1] + (c[-1][1] - c[0][1]) * q0)
        L_ = 'M%s %sL%s %s' % (f(a0[0]), f(a0[1]), f(c[-1][0]), f(c[-1][1]))
        JA += L_
        CI_ += L_
        if k % 2 == 1:                              # promień rdzeniowy: przedłużenie w korę, nie dochodzi do powierzchni
            e = c[-1]
            L = 9 + (k % 3) * .9
            PR1 += 'M%s %sL%s %s' % (f(e[0] + dv[0] * 1.8), f(e[1] + dv[1] * 1.8), f(e[0] + dv[0] * L), f(e[1] + dv[1] * L))
S.path(JA, stroke='bg', sw=1, sop=.5)
S.path(CI_, stroke='mix', sw=.7, sop=.8, attrs='transform="translate(1 .3)"')
S.g(cl_par)
S.path(PR1, stroke='bg', sw=2, sop=.8)
S.path(PR1, stroke='mix', sw=.8, sop=.55)
S.eg()
# światłocień miąższu
S.path(geom_d(PAR), fill=S.ref('gk'))
S.g(cl_par)
S.path(geom_d(PAR), stroke='cc', sw=9, sop=.09)
S.eg()
for k_ in range(len(RYS)):
    S.uz('py%d' % k_, stroke='cc', sw=1.2, sop=.8)

# kielichy, miedniczka, moczowód
COLV = COL.difference(PYRU)
S.path(geom_d(COL), fill='bg')
S.path(geom_d(COL), fill='yel', fop=.3)
S.path(geom_d(COL), stroke='cc', sw=1.5)
# brodawki na wierzchu, jaśniejsze; pole sitowe
for k_, (g, tip, d) in enumerate(zip(RYS, RTIP, RDIR)):
    duza = k_ == 3
    kol_ = Point(tip[0] + d[0] * 4, tip[1] + d[1] * 4).buffer(14 if duza else 12.5)
    cap = g.intersection(kol_)
    S.path(geom_d(cap), fill='bg')
    S.path(geom_d(cap), fill=S.radgrad('pb%d' % k_, tip[0], tip[1], 19, [(0, 'mix', .16), (.55, 'mix', .3), (1, 'mix', .44)], units='userSpaceOnUse'))
    part = g.exterior.intersection(kol_)
    S.path(geom_d(part), stroke='cc', sw=1.3, sop=.85)
    nrm = (-d[1], d[0])
    D = ''
    for rz, (od, n_) in enumerate(((1.5, 4 if duza else 3), (3.6, 3 if duza else 2))):
        for q in range(n_):
            w_ = (q - (n_ - 1) / 2) * 2.2
            D += 'M%s %sh0' % (f(tip[0] + d[0] * od + nrm[0] * w_), f(tip[1] + d[1] * od + nrm[1] * w_))
    S.path(D, stroke='cc', sw=1.3, sop=.75)
# przekrój końca moczowodu
ue = URP[-1]
uy = T((0, 388))[1]
S.ellipse(point_at(URP, s_at_y(URP, uy - .5))[0], uy, 4.6, 1.9, fill='bg', stroke='cc', sw=1.3)
S.ellipse(point_at(URP, s_at_y(URP, uy - .5))[0], uy, 2.2, .8, fill='yel', fop=.6)

# strzałki drogi moczu
def flow(pts):
    S.path(smooth(pts), stroke='yel', sw=1.8, attrs='marker-end="%s"' % ARR)


for tip, d, node in ((tips[1], dirs[1], NU), (tips[6], dirs[6], NL), (tips[3], (-1, 0), NM)):
    a = (tip[0] - d[0] * 4, tip[1] - d[1] * 4)
    b = (a[0] + (node[0] - a[0]) * .75, a[1] + (node[1] - a[1]) * .75)
    flow([a, b])
flow([(NU[0] + 3, NU[1] + 10), (PC[0] - 3, PC[1] - 12)])
flow([(NL[0] + 1, NL[1] - 9), (PC[0] - 9, PC[1] + 27)])
flow([point_at(URP, 37), point_at(URP, 48), point_at(URP, 62)])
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


def slup(i, j, gl):
    """punkt w słupie między piramidami i oraz j, w głębokości gl od zatoki"""
    m = ((Vs[i][0] + Vs[j][0]) / 2, (Vs[i][1] + Vs[j][1]) / 2)
    e = (dirs[i][0] + dirs[j][0], dirs[i][1] + dirs[j][1])
    l_ = math.hypot(*e)
    return (m[0] + e[0] / l_ * gl, m[1] + e[1] / l_ * gl)


NACZ = True
A_tr = [(XR, T((0, 181))[1]), (262, 173.5), (249, 171)]
V_tr = [(XR, T((0, 208))[1]), (264, 199), (250, 199.5)]
A_br = [[(252, 171.3), (240, 161), (226.5, 144), (216, 127), (213.6, 114), (218, 102), (225, 90)],
        [(252, 171.3), (230, 168), (205, 157), (186, 148.5), slup(2, 3, 26), slup(2, 3, 42), slup(2, 3, 58)]]
V_br = [[(254, 199.3), (241, 208), (229, 225), (217, 246), (212.6, 262), (214.6, 279), (221.5, 296)],
        [(254, 199.3), (232, 202), (206, 216), (186, 228), slup(4, 5, 26), slup(4, 5, 42), slup(4, 5, 58)]]
# cień rzucony na miedniczkę i kielichy
for br, w in [(b_, 5.4) for b_ in A_br] + [(b_, 6.4) for b_ in V_br]:
    S.path(geom_d(vessel(br[:-2], w, w * .5, 'cc')), fill='cc', fop=.16, attrs='transform="translate(1.4 2.6)"')


def drzewo(trunk, branches, color, w):
    U = unary_union([vessel(trunk, w, w * .85, color)] + [vessel(b_, w * .72, 2, color) for b_ in branches]).buffer(1).buffer(-1)
    S.path(geom_d(U), fill=color, stroke='cc', sw=1)
    for b_ in branches:
        c = cr_pts(b_, 6)
        S.path(rdn(offset_poly(c, w * .14)[4:int(len(c) * .72)]), stroke='bg', sw=.9, sop=.5)
    c = cr_pts(trunk, 8)
    S.path(rdn(offset_poly(c, w * .22)[1:-3]), stroke='bg', sw=1.3, sop=.5)
    e = trunk[0]
    S.ellipse(e[0], e[1], 2.4, w / 2, fill=color, stroke='cc', sw=1.1)
    S.ellipse(e[0], e[1], 1.1, w / 2 - 1.8, fill='cc', fop=.45)


rdn = lambda P_: ring_d(list(LineString(P_).simplify(.2).coords), False)
drzewo(A_tr, A_br, 'art', 8)
drzewo(V_tr, V_br, 'ven', 9.6)

# torebka włóknista – zewnętrzny kontur
cap_line = KID.exterior.difference(SIN.buffer(1))
PARo = PAR.exterior
S.path(geom_d(PAR), stroke='cc', sw=1.2, sop=.55)
S.path(geom_d(cap_line), stroke='oth', sw=3.4)
S.path(geom_d(cap_line), stroke='cc', sw=.9, sop=.9)
if not NAP:
    zapisz8(S, FINAL)
    sys.exit()

# ------------------------------------------------------------------ opisy
def lab_l(y, names, target, sub=None, knee=None, x=84):
    S.label(x, y, names, sub, anchor='end')
    n = len(names) if not isinstance(names, str) else 1
    yy = y - 4 + (n - 1) * 7.5
    S.leader([(x + 4, yy)] + ([knee] if knee else []) + [target])


def lab_r(y, names, target, sub=None, knee=None, x=294):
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
colpt = slup(4, 5, 72)
lab_l(306, ['słup', 'nerkowy'], colpt, knee=(96, 309.5))
bp = base_pt(5, 1.2, 6)
S.label(84, 350, ['podstawa', 'piramidy'], anchor='end')
S.leader([(88, 353.5), (bp[0] - 14, 353.5), bp])

# prawa kolumna
t0 = tips[0]
lab_r(24, ['kielich', 'mniejszy'], (tips[1][0] + 9.4, tips[1][1] - 1), knee=(284, 27.5))
lab_r(58, ['brodawka', 'nerkowa'], (t0[0] + dirs[0][0] * 7.4, t0[1] + dirs[0][1] * 7.4), sub=['z polem sitowym'], knee=(284, 61.5))
lab_r(106, ['kielich', 'większy'], (213.6, 146.5), knee=(284, 109.5))
hl = T((249, 171))
lab_r(139, ['wnęka', 'nerkowa'], (251.4, 157.6), knee=(284, 142.5))
S.label(298, A_tr[0][1] + 2, ['tętnica', 'nerkowa'])
S.label(298, V_tr[0][1] + 9, ['żyła', 'nerkowa'])
pelp = point_at(URP, 30)
lab_r(246, ['miedniczka', 'nerkowa'], (248, 212.6), knee=(286, 249.5))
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

zapisz8(S, FINAL)
