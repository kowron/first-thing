import math, os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from f7lib import *
from shapely.geometry import Polygon, Point, LineString, box
from shapely.ops import unary_union, substring
from shapely import affinity

FID = 'jajnik-jajowod'
H = 486
S = Svg(FID, H, 'Macica, jajowód i jajnik widziane od tyłu: części jajowodu w przekroju, jajnik i jego umocowanie, '
                'krezka jajowodu, więzadło szerokie macicy oraz droga jaja z jajnika do jamy macicy')
random.seed(4)
BRZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))


def sm(pts, closed=True, n=14):
    return Polygon(cr_pts(pts, n, closed=closed)).buffer(0)


def ell(cx, cy, rx, ry, rot=0, n=90):
    return affinity.rotate(Polygon([(cx + rx * math.cos(2 * math.pi * i / n), cy + ry * math.sin(2 * math.pi * i / n))
                                    for i in range(n)]), rot, origin=(cx, cy))


def line_d(ls):
    out = []
    for g in (ls.geoms if hasattr(ls, 'geoms') else [ls]):
        if g.geom_type == 'LineString' and len(g.coords) > 1:
            out.append(polyline(list(g.coords)))
    return ''.join(out)


def add(p, d, k):
    return (p[0] + d[0] * k, p[1] + d[1] * k)


# ================================================================= geometria
DY = 0
# ---- macica (połowa, przekrój czołowy)
UT = Polygon(cr_pts([(-8, 122), (4, 110), (22, 104), (40, 102.5), (58, 104), (74, 111), (84, 122), (87, 134), (86, 152), (83, 190),
                     (77, 230), (70, 262), (66.5, 284)], 12) + cr_pts([(66.5, 284), (58, 288), (49, 284.5), (40, 289), (30, 285), (21, 289), (13, 286)], 8) + [(10, 262), (3, 230), (-3, 190)]).buffer(0)
CAVU = Polygon(cr_pts([(14, 134), (28, 136.5), (40, 137), (52, 136.5), (66, 134), (59, 150), (52, 180), (46, 215), (42.5, 250),
                       (42, 310)], 10) + cr_pts([(38, 310), (37.5, 250), (34, 215), (28, 180), (21, 150), (14, 134)], 10)).buffer(0)
# ---- jajowód
TC = [(65, 134.3), (86, 133), (110, 131), (135, 129), (160, 128), (178, 127), (198, 120), (216, 111), (236, 113),
      (254, 101), (272, 93), (292, 95), (308, 106), (316, 124), (314, 144), (306, 160), (297, 174)]
TCL = resample(cr_pts(TC, 14), 0.8)
TS = arclen(TCL)
TLEN = TS[-1]


def s_near(pt):
    best, bi = 1e9, 0
    for i, p in enumerate(TCL):
        d = math.hypot(p[0] - pt[0], p[1] - pt[1])
        if d < best:
            best, bi = d, i
    return TS[bi]


S_WALL = s_near((87, 133))      # koniec części macicznej
S_IST = s_near((178, 127))          # koniec cieśni
S_INF = TLEN - 32                   # początek lejka (ujście brzuszne)


def smoothstep(a, b, x):
    t = max(0.0, min(1.0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


def wout(s, t):
    w = 9.4 + 10.6 * smoothstep(S_IST - 4, S_IST + 34, s)
    if s > S_IST + 20:
        w += 1.5 * math.sin((s - S_IST) * .11)
    w += 24 * smoothstep(S_INF - 2, TLEN, s) ** 1.3
    return w


def wlum(s, t):
    w = 2.0 + 10.2 * smoothstep(S_IST - 2, S_IST + 38, s)
    if s > S_IST + 20:
        w += 1.2 * math.sin((s - S_IST) * .11)
    w += 24.5 * smoothstep(S_INF - 2, TLEN, s) ** 1.3
    return w


TO, TOL, TOR, TP, TPS = vtube(TCL, wout, 0.8)
TL, TLL, TLR, _, _ = vtube(TCL, wlum, 0.8)
TO = TO.buffer(.6).buffer(-.6)
TUBE = TO.difference(UT.buffer(-.5))
RIM_C = TCL[-1]
dxr, dyr = TCL[-1][0] - TCL[-12][0], TCL[-1][1] - TCL[-12][1]
ll = math.hypot(dxr, dyr)
AXD = (dxr / ll, dyr / ll)
TAN = (-AXD[1], AXD[0])
if TAN[0] < 0:
    TAN = (-TAN[0], -TAN[1])       # ku bokowi (w prawo)
RW = 18.2
LUM = TL.union(Polygon([add(RIM_C, TAN, -RW), add(RIM_C, TAN, RW), add(add(RIM_C, TAN, RW), AXD, 3),
                        add(add(RIM_C, TAN, -RW), AXD, 3)]))

# ---- jajnik
OV_C = (212, 254)
OV_R = -9
OV = Polygon([(OV_C[0] + 46 * math.cos(2 * math.pi * i / 120),
               OV_C[1] + 27 * (1 + .13 * math.cos(2 * math.pi * i / 120)) * math.sin(2 * math.pi * i / 120) *
               (1 + .05 * math.sin(4 * math.pi * i / 120))) for i in range(120)])
OV = affinity.rotate(OV, OV_R, origin=OV_C)
P_UT = (OV_C[0] - 46 * math.cos(math.radians(9)), OV_C[1] + 46 * math.sin(math.radians(9)))      # koniec maciczny
P_TU = (OV_C[0] + 46 * math.cos(math.radians(9)), OV_C[1] - 46 * math.sin(math.radians(9)))      # koniec jajowodowy


def rot(v, a):
    r = math.radians(a)
    return (v[0] * math.cos(r) - v[1] * math.sin(r), v[0] * math.sin(r) + v[1] * math.cos(r))


# ---- strzępki
def blob(pts, r0, r1, pw=1.0):
    n = len(pts)
    return unary_union([Point(p).buffer(r0 + (r1 - r0) * (i / (n - 1)) ** pw, 12) for i, p in enumerate(pts)])


def finger(base, d, L, curl=0.0, w0=6.8, w1=3.6):
    pts = [base]
    n = 22
    for i in range(n):
        t = i / (n - 1)
        dd = rot(d, curl * t ** 1.5)
        pts.append(add(pts[-1], dd, L / n))
    return blob(pts, w0 / 2, w1 / 2).buffer(.6).buffer(-.6)


FIMS = []
spec = [(-12, -42, 15, -22), (-4, -14, 18, 14), (4, 10, 18, -12), (12, 34, 16, 20),
        (-17, -62, 15, -30), (-8.5, -30, 20, -16), (-.5, -4, 23, 10), (8, 20, 21, 18), (15, 44, 19, 26), (19.5, 68, 15, 34)]
for u, a, L, cu in spec:
    FIMS.append((u, finger(add(add(RIM_C, TAN, u), AXD, -2.5), rot(AXD, -a), L, curl=cu)))
# strzępek jajnikowy – do końca jajowodowego jajnika
fo_base = add(add(RIM_C, TAN, -19.5), AXD, -3)
FO_C = cr_pts([fo_base, (269, 190), (262, 206), (257, 222), (255, 236), (P_TU[0] - 2, P_TU[1] - 3)], 10)
FO = blob(resample(FO_C, 1.0), 3.9, 2.5, .8).buffer(.6).buffer(-.6)

# ---- więzadło właściwe jajnika
LP_C = cr_pts([(84, 158), (104, 176), (130, 208), (150, 238), (P_UT[0] + 1.5, P_UT[1] - .5)], 12)
LP, LPL, LPR, _, _ = vtube(LP_C, lambda s, t: 7.6, 1.0)
# ---- więzadło wieszadłowe jajnika
LS_C = cr_pts([(250, 243), (270, 255), (296, 260), (324, 253), (348, 239), (366, 224), (382, 210)], 12)
LS, LSL, LSR, LSP, _ = vtube(LS_C, lambda s, t: 11 + 7 * smoothstep(0, .35, t), 1.0)
# ---- krezka jajnika (rąbek wzdłuż brzegu krezkowego)
ovr = OV.exterior
a0, a1 = ovr.project(Point(P_UT)), ovr.project(Point(P_TU))


def ring_part(ring, sa, sb, via):
    L = ring.length
    def sub(s0, s1):
        if s0 <= s1:
            return list(substring(ring, s0, s1).coords)
        return list(substring(ring, s0, L).coords) + list(substring(ring, 0, s1).coords)
    c1 = sub(sa, sb)
    c2 = sub(sb, sa)[::-1]
    return c1 if LineString(c1).distance(Point(via)) <= LineString(c2).distance(Point(via)) else c2


OV_TOP = resample(ring_part(ovr, a0, a1, (212, 226)), 1.2)
MESOV = LineString(OV_TOP).buffer(7.5).difference(OV.buffer(-.2))
MESOV = MESOV.intersection(Polygon(OV_TOP + [(262, 180), (160, 180)]).buffer(1))

# ---- więzadło szerokie (blaszka tylna)
tube_low = [p for p, s in zip(TOR if TOR[40][1] > TOL[40][1] else TOL, TPS) if S_WALL <= s <= TLEN - 2]
SHEET = Polygon([(85, 134)] + tube_low + [fo_base] + list(FO_C) +
                [p for p in (LSL if LSL[20][1] < LSR[20][1] else LSR)] + [(382, 352), (60, 352), (72, 280), (80, 200)]).buffer(0)
SHEET = SHEET.union(TO.buffer(0)).union(LS).intersection(box(0, 60, 374, 350)).difference(UT)
MSALP = Polygon([(86, 135)] + tube_low + [fo_base] + list(FO_C) + OV_TOP[::-1] + list(LP_C)[::-1]).buffer(0)

# ================================================================= definicje
S.lingrad('gsh', 0, 150, 0, 350, [(0, 'teal', .16), (.6, 'teal', .11), (1, 'teal', 0)], units='userSpaceOnUse')
S.lingrad('gsr', 346, 0, 376, 0, [(0, 'bg', 0), (1, 'bg', 1)], units='userSpaceOnUse')
S.radgrad('gov', .42, .32, .8, [(0, 'bg', .7), (.6, 'bg', .15), (1, 'cc', .10)])
S.radgrad('gfol', .4, .35, .7, [(0, 'bg', .9), (1, 'soft3', 1)])
S.lingrad('gut', 8, 0, 88, 0, [(0, 'bg', 1), (.16, 'bg', 0), (.6, 'bg', 0), (1, 'cc', .08)], units='userSpaceOnUse')
S.lingrad('gutb', 0, 258, 0, 300, [(0, 'bg', 0), (1, 'bg', 1)], units='userSpaceOnUse')
S.lingrad('gbot', 0, 322, 0, 352, [(0, 'bg', 0), (1, 'bg', 1)], units='userSpaceOnUse')
ARR = S.marker('arr', 'mix', 1.05)
c_sheet = S.clip('csheet', geom_d(SHEET))
c_ut = S.clip('cut', geom_d(UT.intersection(box(8, 0, 400, 400))))
c_ov = S.clip('cov', geom_d(OV))
c_lum = S.clip('clum', geom_d(LUM))
c_tube = S.clip('ctube', geom_d(TUBE))

# ================================================================= rysunek
S.text(8, 18, 'widok od tyłu · jajowód i macica w przekroju', size=11.5, weight=500, op=.8, halo=False)

# więzadło szerokie
S.path(geom_d(SHEET), fill='bg')
S.path(geom_d(SHEET), fill=S.ref('gsh'))
S.g(c_sheet)
# delikatne fałdy blaszki
for pts_ in ([(96, 262), (150, 300), (230, 318), (340, 296)], [(300, 282), (336, 270), (372, 248)]):
    S.path(smooth(pts_), stroke='teal', sw=1.1, sop=.22)
S.eg()
# krezka jajowodu – nieco jaśniejsza, przeświecające naczynia
S.path(geom_d(MSALP), fill='bg', fop=.35)

# więzadło wieszadłowe
S.path(geom_d(LS.intersection(box(0, 0, 372, 400))), fill='bg')
S.path(geom_d(LS.intersection(box(0, 0, 372, 400))), fill='teal', fop=.2)
S.path(polyline([p for p in LSL if p[0] < 372]), stroke='teal', sw=1.8)
S.path(polyline([p for p in LSR if p[0] < 372]), stroke='teal', sw=1.2, sop=.6)
va = [(x, y) for x, y in offset_poly(LSP, 2.2) if x < 372]
vv = [(x, y) for x, y in offset_poly(LSP, -2.6) if x < 372]
S.path(polyline(vv[6:]), stroke='ven', sw=3.6)
S.path(polyline(va[6:]), stroke='art', sw=2.6)

# więzadło właściwe
S.path(geom_d(LP), fill='bg')
S.path(geom_d(LP), fill='oth', fop=.38)
S.path(polyline(LPL), stroke='cc', sw=1.3, sop=.8)
S.path(polyline(LPR), stroke='cc', sw=1.3, sop=.8)
for i in range(6, len(LP_C) - 6, 9):
    pass
# gałąź jajnikowa t. macicznej (wzdłuż więzadła właściwego) i zespolenie w krezce jajnika
ro = offset_poly(list(LP_C), 6.4)
mv = [(x, y) for x, y in offset_poly(OV_TOP, 4.0)]
if mv[len(mv) // 2][1] > OV_TOP[len(mv) // 2][1]:
    mv = offset_poly(OV_TOP, -4.0)
anast = cr_pts([ro[-1]] + mv[6:-6:8] + [va[6]], 8)
S.path(polyline(ro[4:] + anast[1:]), stroke='bg', sw=3.6, sop=.7)
# tętnica maciczna przy brzegu macicy
um = [(70 + 2.8 * math.sin(i * .9) + (290 - y) * .12, y) for i, y in enumerate(range(296, 170, -5))]
def fade_line(pts, y0, y1, stroke, sw, steps=6):
    dense = resample(cr_pts(pts, 8), 1.0)
    S.path(polyline([q for q in dense if q[1] <= y0 + .6]), stroke=stroke, sw=sw)
    for k in range(steps):
        a, b = y0 + (y1 - y0) * k / steps, y0 + (y1 - y0) * (k + 1) / steps
        seg = [q for q in dense if a - .6 <= q[1] <= b + .6]
        if len(seg) > 1:
            S.path(polyline(seg), stroke=stroke, sw=sw, sop=round(1 - (k + .5) / steps, 2), cap='butt')


fade_line(um[::-1][::-1] + [(88.5, 164), ro[4]], 270, 297, 'art', 2.3)
S.path(polyline(ro[4:] + anast[1:]), stroke='art', sw=1.9)
# gałąź jajowodowa (w krezce jajowodu), zespolenie z gałązkami t. jajnikowej
tb = cr_pts([(89, 160), (112, 150), (150, 146), (185, 144), (215, 138), (245, 130), (272, 126), (288, 138), (286, 164),
             (274, 196), (262, 228), va[6]], 8)
S.path(polyline(tb), stroke='art', sw=1.3, sop=.5)
for (x, y, x2, y2) in ((130, 148, 132, 136), (170, 144.5, 172, 134), (205, 140, 207, 127), (240, 131.5, 241, 118),
                       (270, 126, 274, 106)):
    S.path(polyline([(x, y), (x2, y2)]), stroke='art', sw=1, sop=.45)

# krezka jajnika
S.path(geom_d(MESOV), fill='bg')
S.path(geom_d(MESOV), fill='teal', fop=.3)
S.path(geom_d(MESOV), stroke='teal', sw=1.3)
S.path(polyline(anast[2:-2]), stroke='art', sw=1.9)

# jajnik
S.path(geom_d(OV), fill='bg')
S.path(geom_d(OV), fill='soft4')
S.path(geom_d(OV), fill='mix', fop=.14)
S.path(geom_d(OV), fill=S.ref('gov'))
S.g(c_ov)
S.path(geom_d(OV), stroke='cc', sw=7, sop=.09)
# blizny i pęcherzyki
for (x, y, r) in ((186, 262, 6.5), (200, 246, 5), (226, 268, 5.6), (181, 250, 3.6), (243, 262, 4)):
    S.circle(x, y, r, fill='bg', fop=.45, stroke='cc', sw=.9, sop=.35)
for (x, y) in ((206, 270), (176, 262), (214, 240), (236, 252)):
    S.path('M%s %sq3 -2.5 6 0M%s %sq2 2 4.5 .5' % (x, y, x + 1, y + 2.5), stroke='cc', sw=.9, sop=.35)
# pęknięty pęcherzyk – miejsce jajeczkowania
S.circle(239, 240, 10, fill=S.ref('gfol'), stroke='cc', sw=1.1, sop=.7)
S.eg()
S.path(geom_d(OV), stroke='cc', sw=2)

# macica
UTV = UT.intersection(box(8, 0, 400, 400))
S.path(geom_d(UTV), fill='bg')
S.path(geom_d(UTV), fill='musc', fop=.6)
S.path(geom_d(UTV), fill=S.ref('gut'))
S.g(c_ut)
S.path(geom_d(CAVU.buffer(3.2)), fill='soft')
S.path(geom_d(CAVU.buffer(3.2)), stroke='cc', sw=.9, sop=.45)
S.path(geom_d(CAVU), fill='bg')
S.path(geom_d(CAVU), stroke='cc', sw=1.3)
S.path(polyline([p for p, s in zip(TCL, TS) if s <= S_WALL + 1]), stroke='soft', sw=4.4)
S.path(polyline([p for p, s in zip(TCL, TS) if s <= S_WALL + 1]), stroke='bg', sw=1.9)
S.path(geom_d(UT), stroke='cc', sw=6, sop=.08)
S.eg()
ut_line = LineString(list(UT.exterior.coords)).difference(box(-20, 0, 12, 400))
S.path(line_d(ut_line.difference(box(-20, 283.2, 400, 400))), stroke='cc', sw=2)
S.path(line_d(ut_line.intersection(box(-20, 283.2, 400, 400))), stroke='cc', sw=1.2, sop=.7)

# jajowód (przekrój)
S.path(geom_d(TUBE), fill='bg')
S.path(geom_d(TUBE), fill='soft')
S.path(geom_d(TUBE), fill='musc', fop=.42)
lum_out = LUM.difference(UT.buffer(-.5))
S.path(geom_d(lum_out), fill='bg')
S.path(geom_d(lum_out), fill='soft', fop=.5)
S.g(c_lum)
# fałdy błony śluzowej bańki
for off in (-3.6, -1.2, 1.2, 3.6):
    pts_ = [(p[0] + n[0] * (off + .7 * math.sin(i * .45 + off)), p[1] + n[1] * (off + .7 * math.sin(i * .45 + off)))
            for i, (p, n, s) in enumerate(zip(TP, normals(TP), TPS)) if S_IST + 16 < s < TLEN - 3]
    S.path(polyline(pts_[::3]), stroke='musc', sw=1.1, sop=.55)
S.eg()
lum_edge = LineString(TLL), LineString(TLR)
for le in lum_edge:
    S.path(line_d(le.difference(UT.buffer(-.5))), stroke='cc', sw=1.0, sop=.75)
tube_edge = TUBE.exterior.difference(UT.buffer(1.2)).difference(LineString([add(RIM_C, TAN, -RW + .4), add(RIM_C, TAN, RW - .4)]).buffer(1.2))
S.path(line_d(tube_edge), stroke='cc', sw=1.9)

# strzępki
for k, (u, fp) in enumerate(FIMS):
    back = k < 4
    S.path(geom_d(fp), fill='bg')
    S.path(geom_d(fp), fill='soft')
    S.path(geom_d(fp), fill='musc', fop=.55 if back else .36)
    S.path(geom_d(fp), stroke='cc', sw=1.1 if back else 1.3, sop=.7 if back else 1)
S.path(geom_d(FO), fill='bg')
S.path(geom_d(FO), fill='soft')
S.path(geom_d(FO), fill='musc', fop=.36)
S.path(geom_d(FO), stroke='cc', sw=1.3)

# wygaszenie brzegów
S.rect(340, 150, 40, 204, fill=S.ref('gsr'))
S.rect(0, 322, 380, 34, fill=S.ref('gbot'))

# ---- droga jaja
def arrow(pts, sw=2.3):
    S.path(smooth(pts), stroke='bg', sw=sw + 2.4, sop=.75)
    S.path(smooth(pts), stroke='mix', sw=sw, attrs='marker-end="%s"' % ARR)


# jajo
arrow([(249, 230), (264, 221), (279, 206), (290, 190), (295, 179)])
S.circle(251, 229, 3.6, fill='hi', stroke='cc', sw=1.1)


def lum_seg(s0, s1):
    return [p for p, s in zip(TCL, TS) if s1 <= s <= s0][::-1][::6]


for s0, s1 in ((TLEN - 40, TLEN - 68), (TLEN - 104, TLEN - 134), (TLEN - 160, TLEN - 188), (S_IST - 14, S_IST - 42),
               (S_WALL + 26, S_WALL + 3)):
    arrow(lum_seg(s0, s1))
arrow([(60, 140), (53, 153), (48.5, 172)])
# miejsce zapłodnienia
fz = point_at(TCL, TLEN - 87)
S.circle(fz[0], fz[1], 5.2, fill='hi', stroke='cc', sw=1.1)
S.circle(fz[0], fz[1], 1.9, fill='cc')


# ================================================================= opisy
def lab(x, y, names, target=None, sub=None, anchor='start', knee=None, size=12.5):
    S.label(x, y, names, sub, anchor=anchor, size=size)
    n = len(names)
    yy = y - 4 + (n - 1) * 7.5
    if target:
        x0 = x - 4 if anchor == 'start' else x + 4
        S.leader([(x0, yy)] + ([knee] if knee else []) + [target])


def mark(x, y, txt, target, knee=None):
    S.leader([(x, y)] + ([knee] if knee else []) + [target], r=1.6)
    S.num(x, y, txt, r=7.4)


# części jajowodu
def bracket_h(x0, x1, y, h=5):
    return 'M%s %sL%s %sL%s %sL%s %s' % (f(x0), f(y + h), f(x0), f(y), f(x1), f(y), f(x1), f(y + h))


S.label(10, 42, ['część maciczna'], ['ok. 1,5 cm,', 'w ścianie macicy'])
S.leader([(58, 76), (76, 131.5)])
S.path(bracket_h(92, 176, 113), stroke='cc', sw=1.2)
S.label(134, 91, ['cieśń'], ['3–6 cm'], anchor='middle')
S.path(polyline([(134, 109), (134, 113)]), stroke='cc', sw=1.2)
S.path(bracket_h(182, 322, 74), stroke='cc', sw=1.2)
S.label(252, 50, ['bańka'], ['ok. 2/3 długości'], anchor='middle')
S.path(polyline([(252, 69), (252, 74)]), stroke='cc', sw=1.2)
lab(342, 163, ['lejek'], (317.5, 160), knee=None)

# w rysunku
S.text(206, 259, 'jajnik', size=12.5, weight=650, anchor='middle')
S.text(146, 176, ['krezka', 'jajowodu'], size=12.5, weight=650, anchor='middle')
S.text(172, 340, 'więzadło szerokie macicy', size=12.5, weight=650, anchor='middle')
lab(94, 290, ['więzadło właściwe', 'jajnika'], (137.5, 219), knee=None)
S.label(372, 300, ['więzadło wieszadłowe', 'jajnika'], ['(do wejścia miednicy)'], anchor='end')
S.leader([(344, 288), (340, 246)])
S.text(40, 186, ['jama', 'macicy'], size=11.5, weight=600, anchor='middle')

# numery
mark(28, 118.5, 1, (63.5, 134.5), knee=None)
p2 = point_at(TCL, S_INF)
mark(348, 130, 2, (p2[0] + 1, p2[1]), knee=None)
mark(350, 196, 3, (326, 194))
mark(236, 205, 4, (259.5, 213))
mark(196, 204, 5, (200, 222.5))
mark(310, 284, 6, (313, 258))
mark(104, 222, 7, (118.5, 204))

# ================================================================= legenda
LY = 366
S.rect(8, LY, 364, 110, rx=10, stroke='cc', sw=1, dash='4 3', sop=.5)
items = [(1, 'ujście maciczne jajowodu'), (2, 'ujście brzuszne jajowodu'), (3, 'strzępki jajowodu'),
         (4, 'strzępek jajnikowy'), (5, 'krezka jajnika'), (6, 'tętnica i żyła jajnikowa'),
         (7, 'gałąź jajnikowa tętnicy macicznej')]
pos = [(20, 0), (20, 1), (20, 2), (20, 3), (196, 0), (196, 1), (196, 2)]
for (n, t), (x, r) in zip(items, pos):
    y = LY + 20 + r * 17
    S.num(x + 7.4, y - 4, n, r=7.4)
    if n == 7:
        S.text(x + 20, y, ['gałąź jajnikowa', 'tętnicy macicznej'], size=12, weight=600, halo=False, lh=14)
    else:
        S.text(x + 20, y, t, size=12, weight=600, halo=False)
S.path(polyline([(20, LY + 79), (360, LY + 79)]), stroke='cc', sw=.8, sop=.25)
S.path(polyline([(20, LY + 92), (40, LY + 92)]), stroke='mix', sw=2.3, attrs='marker-end="%s"' % ARR)
S.text(52, LY + 96, [('droga jaja', 12, 650, None)], halo=False)
S.circle(138, LY + 92, 3.3, fill='hi', stroke='cc', sw=1.1)
S.text(146, LY + 96, 'jajo', size=11.5, weight=500, op=.85, halo=False)
S.circle(196, LY + 92, 5.2, fill='hi', stroke='cc', sw=1.1)
S.circle(196, LY + 92, 1.9, fill='cc')
S.text(206, LY + 96, 'zapłodnienie – w bańce', size=11.5, weight=500, op=.85, halo=False)

S.save(os.path.join(BRZ, 'data/notatka/fig', FID + '.svg'))
print('ok', TLEN, S_WALL, S_IST, S_INF, RIM_C, AXD)
