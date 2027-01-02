# Rycina zab-budowa: ząb trzonowy dolny w przekroju podłużnym, w zębodole.
import math, random, sys, os
H_ = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H_, '../stare_src'))
from shapely.ops import voronoi_diagram, nearest_points
from shapely.geometry import MultiPoint
import o2lib as L
from o2lib import affinity, V, P, Polygon, LineString, Point, box, unary_union, geom_d, path, circle, text, leader, NAME, NOTE

FID = 'zab-budowa'
GORA = 24          # o tyle rysunek przesunięto ku górze (pusty pas)
H = 446 - GORA
random.seed(7)

# ---------- obrys zęba (powierzchnia szkliwa / kostniwa) ----------
OUT = [(144, 152), (136, 137), (129, 118), (127, 100), (131, 84), (140, 73), (151, 66), (162, 66), (172, 72), (182, 81),
       (189, 84), (196, 81), (206, 72), (216, 66), (227, 66), (238, 73), (247, 84), (251, 100), (249, 118), (242, 137),
       (234, 152), (231, 166), (232.5, 190), (234, 216), (233.5, 246), (231, 278), (227, 308), (222.5, 330), (217.5, 340.5),
       (211.5, 337.5), (208.5, 314), (206.5, 284), (204, 254), (200.5, 228), (194, 210.5), (188.5, 207.5), (183, 210.5),
       (176.5, 228), (173.5, 254), (172, 284), (170, 314), (167, 336), (161.5, 340.5), (156, 331), (151.5, 308),
       (147, 278), (143.5, 246), (143, 216), (144, 190), (145, 166)]
tooth_pts = L.smooth(OUT, n=12)
T = P(tooth_pts)

# granica szkliwa i zębiny
DEJ = [(144, 152), (141.5, 140), (139, 122), (139.5, 104), (144, 92), (152, 84.5), (160, 83), (170, 89), (181, 97),
       (189, 99.5), (197, 97), (208, 89), (218, 83), (226, 84.5), (234, 92), (238.5, 104), (239, 122), (236.5, 140),
       (234, 152)]
dej_pts = L.smooth(DEJ, closed=False, n=12)
below_dej = P(dej_pts + [(300, 152), (300, 420), (80, 420), (80, 152)])
ENAMEL = T.difference(below_dej)

# jama zęba: komora + kanały
CH = [(161, 112), (168, 119), (178, 123.5), (189, 125), (200, 123.5), (210, 119), (217, 112), (221.5, 124), (222, 150),
      (220.4, 170), (218.6, 186), (212, 197), (200, 198.4), (189, 197.4), (178, 198.4), (166, 197), (159.4, 186), (157.6, 170), (156, 150), (156.5, 124)]
chamber = P(L.smooth(CH, n=12))


def root_center(y, side):
    """środek korzenia (lewego/prawego) na wysokości y."""
    ln = LineString([(100, y), (280, y)]).intersection(T)
    segs = [ln] if ln.geom_type == 'LineString' else list(ln.geoms)
    segs = [s for s in segs if s.length > 2]
    xs = sorted(segs, key=lambda s: s.bounds[0])
    s = xs[0] if side == 'L' else xs[-1]
    return ((s.bounds[0] + s.bounds[2]) / 2, s.bounds[2] - s.bounds[0])


def canal(side, apex):
    left, right = [], []
    ys = [190 + i * 4 for i in range(int((apex[1] - 190) / 4))]
    cl = []
    for y in ys:
        if y < 226:
            # w pniu korzenia: od komory do rozwidlenia
            c0, _ = root_center(226, side)
            u_ = (y - 190) / 36.0
            u_ = u_ * u_ * (3 - 2 * u_)
            p0_ = 164.6 if side == 'L' else 213.4
            cx = p0_ + (c0 - p0_) * u_
        else:
            cx, _ = root_center(y, side)
        cl.append((cx, y))
    cl.append(apex)
    cl = L.smooth(cl, closed=False, n=4)
    n = len(cl)
    for i, (x, y) in enumerate(cl):
        t = i / (n - 1)
        w = 9.5 * (1 - t) + 3.2 * t
        x0, y0 = cl[max(i - 1, 0)]
        x1, y1 = cl[min(i + 1, n - 1)]
        dx, dy = x1 - x0, y1 - y0
        m = math.hypot(dx, dy) or 1
        nx, ny = -dy / m, dx / m
        left.append((x + nx * w / 2, y + ny * w / 2))
        right.append((x - nx * w / 2, y - ny * w / 2))
    # wyjście poza wierzchołek, by kanał przebił kostniwo (otwór szczytowy)
    ex = (apex[0] + (cl[-1][0] - cl[-4][0]) * 1.2, apex[1] + 6)
    return P(left + [(ex[0] + 1.6, ex[1]), (ex[0] - 1.6, ex[1])] + right[::-1]), cl


APEX_L, APEX_R = (161.3, 340.6), (217.4, 340.6)
cL, clL = canal('L', APEX_L)
cR, clR = canal('R', APEX_R)
PULP = unary_union([chamber, cL, cR]).buffer(2.4).buffer(-4.2).buffer(1.8).union(unary_union([cL, cR]).intersection(box(0, 215, 380, 400))).intersection(T)
PULP = PULP.buffer(1.5).buffer(-1.5).intersection(T)

# kostniwo: cienka warstwa na szyjce i korzeniu
CEM_W = 3.9  # grubość kostniwa (cienka warstwa, wyraźnie cieńsza od zębiny)
inner = T.buffer(-CEM_W, quad_segs=12)
CEM = T.difference(inner).difference(ENAMEL.buffer(0.3)).intersection(box(0, 150.5, 380, 400)).difference(PULP)
# granica kostniwa i zębiny (od szyjki do wierzchołków)
CDJ = LineString(list(inner.exterior.coords)).intersection(box(0, 151.2, 380, 400)).difference(PULP.buffer(0.6))
DENT = T.difference(ENAMEL).difference(CEM).difference(PULP)

# ---------- kość i dziąsło ----------
XL, XR = 98, 282
BONE_TOP = [(XL, 188.4), (110, 187.6), (125, 186.6), (141, 187.4), (189, 187), (237, 187.4), (253, 186.6), (268, 187.6), (XR, 188.4)]
# krawędzie zębów sąsiednich (przedniego i tylnego): korona styka się z naszą, szyjka, początek korzenia
SAS = [(XL - 30, 70), (XL - 8, 68), (106, 71), (116, 79), (123, 90), (125.6, 101), (124, 118), (117.5, 137), (109.5, 152), (108, 166), (108.6, 190), (108, 220), (106.5, 250), (103, 280), (97, 306), (80, 330), (XL - 30, 330)]
SL_ = P(L.smooth(SAS, closed=False, n=10))
SP_ = affinity.scale(SL_, -1, 1, origin=(189.6, 0))
SASIAD = unary_union([SL_, SP_]).intersection(box(XL, 0, XR, 400))
SKOS = [(XL, 146), (108, 151.5)]


def wavy_v(x, y0, y1, amp=1.6, per=14, ph=0):
    pts = []
    n = int(abs(y1 - y0) / 2)
    for i in range(n + 1):
        y = y0 + (y1 - y0) * i / n
        pts.append((x + amp * math.sin((y + ph) / per * 2 * math.pi), y))
    return pts


def wavy_h(y, x0, x1, amp=1.6, per=16, ph=0):
    pts = []
    n = int(abs(x1 - x0) / 2)
    for i in range(n + 1):
        x = x0 + (x1 - x0) * i / n
        pts.append((x, y + amp * math.sin((x + ph) / per * 2 * math.pi)))
    return pts


YB = 372
bone_top_pts = L.smooth(BONE_TOP, closed=False, n=10)
B0 = P(bone_top_pts + wavy_v(XR, 188.4, YB, ph=3) + wavy_h(YB, XR, XL, ph=5) + wavy_v(XL, YB, 188.4, ph=1))
TB = T.buffer(6.2, quad_segs=12)
SB = SASIAD.buffer(4.6, quad_segs=10).intersection(box(XL, 0, XR, 400))
BONE = B0.difference(TB).difference(SB)
PDL = TB.difference(T).intersection(B0)
PDL_S = SB.difference(SASIAD).intersection(B0).difference(TB)
SOCKET = TB.intersection(B0)  # obrys zębodołu

GUM_TOP = [(XL, 152), (104, 151), (110.5, 146.5), (116, 139), (121, 133.6), (126.4, 131.6), (131.6, 133.8), (136.2, 139), (141, 146.4), (150, 146), (189, 146),
           (228, 146), (237, 146.4), (241.8, 139), (246.8, 133.8), (252.4, 131.6), (258, 133.6), (263, 139), (268.5, 146.5), (275, 151), (XR, 152)]
gum_top_pts = L.smooth(GUM_TOP, closed=False, n=10)
G0 = P(gum_top_pts + wavy_v(XR, 152, 228, ph=3) + [(XR, 228), (XL, 228)] + wavy_v(XL, 228, 152, ph=1))
GUM = G0.difference(B0).difference(T).difference(unary_union([SL_, SP_]).buffer(.3))

# ---------- rysowanie ----------
defs = ''
defs += L.lin_grad(FID + '-shade', [(0, 'cc', 0), (.55, 'cc', 0), (1, 'cc', .13)])
defs += L.lin_grad(FID + '-dent', [(0, 'soft3', 1), (1, 'soft3', 1)])
defs += L.rad_grad(FID + '-pulp', [(0, 'art', .42), (1, 'art', .22)], cx=.5, cy=.35, r=.7)
defs += L.lin_grad(FID + '-gum', [(0, 'musc', .55), (1, 'musc', .3)], x1=0, y1=0, x2=0, y2=1)
defs += L.lin_grad(FID + '-bone', [(0, 'bone', 1), (1, 'bone', .75)], x1=0, y1=0, x2=0, y2=1)
defs += L.lin_grad(FID + '-enam', [(0, 'ven', .05), (1, 'ven', .2)], x1=.2, y1=0, x2=.8, y2=1)

b = []
# cień pod blokiem tkanek
sh = affinity.translate(B0, 3, 4).difference(B0.union(G0))
b.append(path(geom_d(sh), fill='cc', fop=.07))
# kość
b.append(path(geom_d(BONE), fill='url(#%s-bone)' % FID))
# kość gąbczasta: sieć beleczek (komórki Woronoja pomniejszone i zaokrąglone)
seeds = []
tries = 0
while tries < 14000:
    tries += 1
    x, y = random.uniform(XL - 6, XR + 6), random.uniform(180, YB + 8)
    dmin = random.choice((4.6, 6, 8, 11, 13.5)) + (y - 190) / 60.0
    if any((x - a_) ** 2 + (y - c_) ** 2 < (min(dmin, e_) + .28 * abs(dmin - e_)) ** 2 for a_, c_, e_ in seeds):
        continue
    seeds.append((x, y, dmin))
cells = list(voronoi_diagram(MultiPoint([q[:2] for q in seeds]), envelope=box(XL - 20, 170, XR + 20, YB + 20)).geoms)
random.shuffle(cells)
# część jamek szpikowych zlewa się z sąsiednią: kształty wydłużone, nieregularne
zl, uzyte = [], set()
for i_, c in enumerate(cells):
    if i_ in uzyte:
        continue
    uzyte.add(i_)
    if random.random() < .42:
        for k_, e in enumerate(cells):
            if k_ not in uzyte and c.buffer(.1).intersection(e).area > .5:
                uzyte.add(k_)
                c = c.union(e)
                break
    zl.append(c)
SCIANY = unary_union([TB, SB])
zone = B0.buffer(-0.6).difference(SCIANY.buffer(4.0)).difference(LineString(bone_top_pts).buffer(3.6))
holes = []
for c in zl:
    k = random.uniform(.9, 1.9)
    h = c.intersection(zone).buffer(-k - 1.7, join_style=1).buffer(1.7, quad_segs=5)
    for h in (h.geoms if hasattr(h, 'geoms') else [h]):
        if h.is_empty or h.area < 3:
            continue
        holes.append(geom_d(h, .25))
b.append(path(''.join(holes), fill='bg', stroke='cc', sw=.7, fop=.62, sop=.22))
# blaszka zbita wzdłuż zębodołu: cienka i gęstsza
BZ = SCIANY.buffer(2.6).difference(SCIANY).union(LineString(bone_top_pts).buffer(2.2)).intersection(BONE)
b.append(path(geom_d(BZ), fill='yel', fop=.2))
# blaszka zbita wyściełająca zębodół
b.append(path(geom_d(LineString(list(SOCKET.exterior.coords)).intersection(B0.buffer(-0.6))), stroke='cc', sw=1.3, op=.6))
# ozębna
b.append(path(geom_d(PDL), fill='soft2'))
# włókna ozębnej: przy szyjce skośnie ku górze, dalej poziomo, głębiej skośnie ku dołowi (od ściany do korzenia)
fib = []
ob = [p for p in LineString(list(T.exterior.coords)).segmentize(.5).coords]
if not T.exterior.is_ccw:
    ob = ob[::-1]
KROK, droga = 4.0, 0.0
for i_ in range(2, len(ob) - 2):
    droga += math.hypot(ob[i_][0] - ob[i_ - 1][0], ob[i_][1] - ob[i_ - 1][1])
    if droga < KROK:
        continue
    droga = 0.0
    x, y = ob[i_]
    if y < 190 or y > 333:
        continue
    dx, dy = ob[i_ + 2][0] - ob[i_ - 2][0], ob[i_ + 2][1] - ob[i_ - 2][1]
    m = math.hypot(dx, dy) or 1
    nx, ny = dy / m, -dx / m                 # na zewnątrz korzenia
    if T.contains(Point(x + nx, y + ny)):
        nx, ny = -nx, -ny
    wewn = 172 < x < 206                     # strona zwrócona ku przegrodzie międzykorzeniowej
    t = (y - (206 if wewn else 192)) / (120.0 if wewn else 135.0)
    d_ = -2.6 if t < .18 else (0 if t < .4 else 2.4 + 1.2 * (t - .4))      # od ściany do korzenia: ku górze, poziomo, ku dołowi
    d_ *= abs(nx)
    fib.append('M%s %sL%s %s' % (L.f(x + nx * 5.9), L.f(y + ny * 5.9 - d_ / 2), L.f(x + nx * .3), L.f(y + ny * .3 + d_ / 2)))
b.append(path(''.join(fib), stroke='oth', sw=.8, op=.75))
# zęby sąsiednie: bardzo blado, tylko krawędzie
defs += L.lin_grad(FID + '-sl', [(0, 'soft3', 0), (1, 'soft3', .6)], x1=XL, x2=112, units='userSpaceOnUse')
defs += L.lin_grad(FID + '-sp', [(0, 'soft3', .6), (1, 'soft3', 0)], x1=268, x2=XR, units='userSpaceOnUse')
defs += L.lin_grad(FID + '-kl', [(0, 'cc', 0), (1, 'cc', .42)], x1=XL, x2=110, units='userSpaceOnUse')
defs += L.lin_grad(FID + '-kp', [(0, 'cc', .42), (1, 'cc', 0)], x1=270, x2=XR, units='userSpaceOnUse')
b.append(path(geom_d(PDL_S), fill='soft2', fop=.7))
for g_, n_ in ((SL_.intersection(box(XL, 0, 200, 312)), 'l'), (SP_.intersection(box(200, 0, XR, 312)), 'p')):
    b.append(path(geom_d(g_), fill='bg'))
    b.append(path(geom_d(g_), fill='url(#%s-s%s)' % (FID, n_)))
    b.append(path(geom_d(LineString(list((SL_ if n_ == 'l' else SP_).exterior.coords)).intersection(box(XL, 60, XR, 312))), stroke='url(#%s-k%s)' % (FID, n_), sw=1.3))
b.append(path(geom_d(SB.boundary.intersection(B0.buffer(-.8)).intersection(box(XL + .6, 0, XR - .6, 400))), stroke='cc', sw=.9, op=.35))
# dziąsło
b.append(path(geom_d(GUM), fill='url(#%s-gum)' % FID))
# zarys powierzchni dziąsła
b.append(path(geom_d(LineString(gum_top_pts).difference(T.buffer(.4)).difference(SASIAD.buffer(.4))), stroke='cc', sw=1.6, op=.85))
# zarys kości (górna powierzchnia nad grzbietem i cięcia)
bt = LineString(bone_top_pts).difference(TB).difference(SB)
b.append(path(geom_d(bt), stroke='cc', sw=1.2, op=.5))
# linie cięcia (krawędzie bloku)
for pts_ in (wavy_v(XL, 188, YB, ph=1), wavy_v(XR, 188, YB, ph=3), wavy_h(YB, XL, XR, ph=5)):
    b.append(path(L.poly_d(pts_, closed=False), stroke='cc', sw=1, op=.45, extra='stroke-dasharray:3 3'))

# naczynia dochodzące od dołu do otworów szczytowych
VES = []
for apex, cl in ((APEX_L, clL), (APEX_R, clR)):
    ax, ay = apex
    base = [(ax + (-6 if apex is APEX_L else 6), YB - 1), (ax + (-3 if apex is APEX_L else 3), 356), (ax, ay + 4)]
    VES.append((base, cl))

# ząb: zębina, szkliwo, kostniwo, miazga
b.append(path(geom_d(DENT), fill='soft3'))
# kanaliki zębiny – delikatne linie od miazgi ku obwodowi
tub = []
dent_in = DENT.buffer(-1.2)
outer_c = list(T.exterior.coords)
for i in range(0, len(outer_c), 3):
    x, y = outer_c[i]
    if y > 326 or (y < 232 and 170 < x < 208 and y > 200):
        continue
    q = PULP.exterior.interpolate(PULP.exterior.project(Point(x, y)))
    seg = LineString([(x, y), (q.x, q.y)])
    if seg.length < 10:
        continue
    mx, my = (x + q.x) / 2, (y + q.y) / 2
    dx, dy = q.x - x, q.y - y
    m = math.hypot(dx, dy)
    nx, ny = -dy / m, dx / m
    cpts = L.smooth([(x, y), (mx + nx * 2.2 + (x - mx) * .5, my + ny * 2.2 + (y - my) * .5),
                     (mx - nx * 2.2 + (q.x - mx) * .5, my - ny * 2.2 + (q.y - my) * .5), (q.x, q.y)], closed=False, n=6)
    c = LineString(cpts).intersection(dent_in)
    if not c.is_empty:
        tub.append(geom_d(c))
b.append(path(''.join(tub), stroke='yel', sw=.6, op=.32))
# szkliwo
b.append(path(geom_d(ENAMEL), fill='bg'))
b.append(path(geom_d(ENAMEL), fill='url(#%s-enam)' % FID))
# pryzmaty szkliwa
rods = []
crown_line = [p for p in L.smooth(OUT[1:20], closed=False, n=12)]
for i in range(0, len(crown_line) - 2, 2):
    x0, y0 = crown_line[i]
    x1, y1 = crown_line[i + 2]
    dx, dy = x1 - x0, y1 - y0
    m = math.hypot(dx, dy) or 1
    nx, ny = dy / m, -dx / m
    x, y = (x0 + x1) / 2, (y0 + y1) / 2
    if not T.contains(Point(x + nx * 2, y + ny * 2)):
        nx, ny = -nx, -ny  # do wewnątrz
    seg = LineString([(x - nx * 1.5, y - ny * 1.5), (x + nx * 30, y + ny * 30)]).intersection(ENAMEL.buffer(-.9))
    if not seg.is_empty:
        rods.append(geom_d(seg))
b.append(path(''.join(rods), stroke='ven', sw=.55, op=.22))
# kostniwo: osobna, cienka, żółtawa warstwa na szyjce i korzeniu (na zębinie, pod ozębną)
b.append(path(geom_d(CEM), fill='soft3'))
b.append(path(geom_d(CEM), fill='yel', fop=.46))
b.append(path(geom_d(CDJ), stroke='cc', sw=.8, op=.5))
# miazga
b.append(path(geom_d(PULP), fill='url(#%s-pulp)' % FID))
# naczynia w miazdze: w każdym kanale tętniczka (czerwona, od zewnątrz) i żyłka (niebieska); w komorze pętle
vs_art, vs_ven, vs_cap = [], [], []
for (base, cl), sgn in zip(VES, (-1, 1)):
    up = cl[::-1]  # od wierzchołka ku komorze
    for off, store in ((1.2 * sgn, vs_art), (-1.2 * sgn, vs_ven)):
        line = [(base[0][0] + off * 1.4, base[0][1]), (base[1][0] + off * 1.3, base[1][1])] + [(x + off, y) for x, y in up[::3]] + [(up[-1][0] + off, up[-1][1])]
        store.append(L.cr_d(line, closed=False))
def br(pts_):
    return L.cr_d(pts_, closed=False)
la, ra = clL[0][0], clR[0][0]
y0 = clL[0][1]
vs_art += [br([(la - 1.2, y0), (163.1, 172), (161.2, 150), (161.8, 130), (164.5, 119)]),
           br([(213.5, 119), (216.2, 130), (216.8, 150), (214.9, 172), (ra + 1.2, y0)])]
vs_ven += [br([(173, 124), (173.5, 142), (170.6, 162), (166.6, 180), (la + 1.2, y0)]),
           br([(ra - 1.2, y0), (211.4, 180), (207.4, 162), (204.5, 142), (205, 124)])]
# pętle w rogach komory: tętniczka przechodzi w żyłkę (połowa czerwona, połowa niebieska)
for loop in ([(164.5, 119), (167.5, 115.5), (171, 118), (173, 124)], [(213.5, 119), (210.5, 115.5), (207, 118), (205, 124)]):
    lp = L.smooth(loop, closed=False, n=10)
    h = len(lp) // 2
    vs_art.append(L.poly_d(lp[:h + 1], closed=False))
    vs_ven.append(L.poly_d(lp[h:], closed=False))
b.append(path(''.join(vs_ven), stroke='ven', sw=1.2))
b.append(path(''.join(vs_art), stroke='art', sw=1.2))
# cieniowanie bryły zęba (prawa strona ciemniejsza)
b.append(path(geom_d(T), fill='url(#%s-shade)' % FID))
# połysk na szkliwie
b.append(path(L.cr_d([(136, 104), (139, 86), (149, 74), (146, 82), (141, 94), (139, 108)]), fill='bg', op=.85))
# granice
b.append(path(L.poly_d(dej_pts, closed=False), stroke='cc', sw=.9, op=.45))
b.append(path(geom_d(PULP), stroke='art', sw=1.1, op=.6))
b.append(path(geom_d(T), stroke='cc', sw=1.8))

# ---------- napisy ----------
lab = []
COLX = 90  # prawa krawędź kolumny lewej


def lbl(y, name, note, target, mid=None):
    lines = [name] if not note else [name] + [(n, NOTE) for n in (note if isinstance(note, list) else [note])]
    lab.append(text(COLX, y, lines, anchor='end'))
    pts_ = [(COLX + 4, y - 4)]
    if mid:
        pts_.append(mid)
    pts_.append(target)
    lab.append(leader(pts_))


def xs_at(geom, y):
    """lista odcinków (x0, x1) przecięcia figury z poziomą prostą y."""
    ln = LineString([(0, y), (380, y)]).intersection(geom)
    segs = [ln] if ln.geom_type == 'LineString' else [g for g in getattr(ln, 'geoms', []) if g.geom_type == 'LineString']
    return sorted((g.bounds[0], g.bounds[2]) for g in segs if g.length > .5)


# komora: kropka na ścianie jamy; miazga: kropka w środku komory (linia przez koronę, ponad dziąsłem)
ych = 121
xch = xs_at(chamber, ych)[0][0]
yce = 236
xce = xs_at(T, yce)[0][0] + 2.4          # środek widocznego pasa kostniwa
ypd = 290
xpd = xs_at(T, ypd)[0][0] - 3.1          # środek szczeliny ozębnej
ycn = 312
xcn = sum(xs_at(PULP, ycn)[0]) / 2       # środek kanału lewego korzenia

lbl(72, 'szkliwo', None, (135, 88))
lbl(98, 'zębina', None, (149, 106))
lbl(124, 'komora zęba', 'cała jama zęba', (xch, ych))
lbl(162, 'miazga zęba', 'wypełnia jamę', (188, 142), mid=(120, 143.5))
lbl(202, 'dziąsło', None, (126, 168))
lbl(230, 'kostniwo', ['pokrywa szyjkę', 'i korzeń'], (xce, yce))
lbl(286, 'ozębna', None, (xpd, ypd))
lbl(314, 'kanał korzenia', None, (xcn, ycn))
xzb = xs_at(TB, 318)[0][0] - 1.4
lbl(342, 'zębodół', 'ściana kostna', (xzb, 318))

# klamry: korona / szyjka / korzeń
BX = 291
for y0, y1, nm, nt in ((65, 146, 'korona', ['ponad', 'dziąsłem']), (149, 185, 'szyjka', ['objęta', 'dziąsłem']),
                       (188, 338, 'korzeń', ['w zębodole'])):
    lab.append(path(L.bracket_v(BX, y0, y1, 'right', 7), stroke='cc', sw=1.3))
    ym = (y0 + y1) / 2
    lab.append(text(BX + 9, ym - (6 if len(nt) > 1 else 0), [nm] + [(n, NOTE) for n in nt]))
# linie poziomów
for y in (146, 187):
    lab.append(path('M%s %sL%s %s' % (L.f(250), L.f(y), L.f(BX - 4), L.f(y)), stroke='cc', sw=.9, op=.35,
                    extra='stroke-dasharray:2 3'))

# na dole: otwór szczytowy i wierzchołek
lab.append(text(96, 408, ['otwór szczytowy', ('tędy wchodzą naczynia i nerwy', NOTE)], anchor='middle'))
lab.append(leader([(122, 396), (150, 364), (161.3, 342.5)]))
lab.append(text(300, 408, ['wierzchołek', 'korzenia'], anchor='middle'))
lab.append(leader([(288, 397), (238, 358), (219.5, 341.5)]))

tyt = (text(10, 18, [('przekrój podłużny zęba trzonowego dolnego, od przodu ku tyłowi', NOTE)]))

body = tyt + '\n<g transform="translate(0 -%d)">\n' % GORA + '\n'.join(b) + '\n' + '\n'.join(lab) + '\n</g>'
L.FIGDIR = os.path.join(H_, '../../data/notatka/fig') if 'final' in sys.argv else '/tmp/claude-0/s/560123589124/scratchpad/k8work'
L.write(FID, L.svg(FID, H, 'Budowa zęba – przekrój podłużny zęba trzonowego dolnego w zębodole', body, defs))
print('ok')
