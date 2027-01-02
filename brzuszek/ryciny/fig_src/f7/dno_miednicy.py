import math, os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from f7lib import *
from shapely.geometry import Polygon, Point, LineString, box
from shapely.ops import unary_union, substring
from shapely import affinity

FID = 'dno-miednicy'
H = 564
S = Svg(FID, H, 'Przepona miedniczna widziana od góry: dźwigacz odbytu z częściami, mięsień guziczny, wrota dźwigacza '
                'z cewką moczową i pochwą, odbytnica, łuk ścięgnisty, kość guziczna i spojenie łonowe')
random.seed(7)
BRZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
CX = 190


def mir(g):
    if isinstance(g, (list, tuple)) and g and isinstance(g[0], (list, tuple)):
        return [(2 * CX - x, y) for x, y in g]
    return affinity.scale(g, -1, 1, origin=(CX, 0))


def line_d(ls):
    out = []
    for g in (ls.geoms if hasattr(ls, 'geoms') else [ls]):
        if g.geom_type == 'LineString' and len(g.coords) > 1:
            out.append(polyline(list(g.coords)))
    return ''.join(out)


def rs(pts, n):
    """n punktów równomiernie wzdłuż wygładzonej krzywej"""
    d = cr_pts(pts, 12)
    L = arclen(d)[-1]
    return [point_at(d, L * i / (n - 1)) for i in range(n)]


def interp(a, b, t):
    return [(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t) for p, q in zip(a, b)]


# ================================================================= geometria (prawa połowa rysunku, x >= 190)
OUT_R = [(190, 44), (236, 47), (280, 66), (314, 102), (336, 150), (343, 206), (335, 258), (313, 300), (277, 332),
         (236, 352), (190, 358)]
IN_R = [(190, 76), (214, 73), (240, 76), (268, 92), (294, 124), (309, 170), (313, 214), (309, 238), (303, 246),
        (295.5, 249.5), (303, 255), (309, 268), (306, 286), (292, 304), (270, 318), (250, 324), (236, 325), (224, 318),
        (212, 305), (205, 292), (201, 280), (198, 270), (194, 264.5), (190, 263.5)]
OUTER = Polygon(cr_pts(OUT_R + mir(OUT_R)[::-1][1:-1], 12, closed=True)).buffer(0)
HOLE = Polygon(cr_pts(IN_R + mir(IN_R)[::-1][1:-1], 10, closed=True)).buffer(0)
BONE = OUTER.difference(HOLE)
SPINE = (296, 249.5)
ARC = rs([(226, 79.5), (256, 102), (279, 138), (292, 186), (296.5, 244)], 60)
NA = 17                                   # indeks punktu podziału łuku (przednia / tylna część)
A = ARC[NA]
N = 48
c0 = rs([(201, 80), (207, 102), (212, 128), (214, 154), (214.5, 178), (212, 196), (204, 208), (190, 213.5)], N)
c1 = rs([(213, 79), (221, 102), (227, 130), (230, 158), (230, 182), (225, 204), (212, 221), (190, 229)], N)
c2 = rs([A, (264, 138), (260, 172), (246, 208), (223, 240), (194.5, 264)], N)
c3 = rs([(296, 247.5), (270, 261), (240, 270), (214, 274), (198.5, 273.5)], N)
PR = Polygon(c0 + c1[::-1]).buffer(0)
PC = Polygon(c1 + [(190, 262)] + c2[::-1] + ARC[:NA + 1][::-1] + [(213, 79)]).buffer(0)
IC = Polygon(c2 + [(196, 268)] + c3[::-1] + ARC[NA:][::-1]).buffer(0)
CG = Polygon(cr_pts([(297, 249), (262, 268), (226, 277), (199.5, 276)], 8) + [(204, 290), (210, 303), (217, 313)] +
             cr_pts([(217, 313), (244, 292), (272, 270), (297, 251.5)], 8)).buffer(0)
HIAT = Polygon(c0[:34] + mir(c0[:34])[::-1]).buffer(0)

REC = Point(190, 189).buffer(21.5, 32)
VAG = affinity.scale(Point(190, 139).buffer(1, 32), 17.5, 8.6)
URE = Point(190, 112.5).buffer(6.6, 24)
ANO = Polygon([(187, 211), (193, 211), (192.6, 265), (187.4, 265)])

# ================================================================= definicje
S.radgrad('gdeep', 190, 190, 150, [(0, 'cc', .2), (.35, 'cc', .09), (1, 'cc', 0)], units='userSpaceOnUse')
S.radgrad('gwall', 190, 190, 140, [(0, 'cc', .14), (.75, 'cc', .06), (1, 'cc', 0)], units='userSpaceOnUse')
S.radgrad('grec', .4, .35, .7, [(0, 'bg', .6), (1, 'bg', 0)])
c_bone = S.clip('cbone', geom_d(BONE))
c_hole = S.clip('chole', geom_d(HOLE))
c_hiat = S.clip('chiat', geom_d(HIAT))

# ================================================================= rysunek
S.text(8, 18, 'widok od góry · miednica żeńska', size=11.5, weight=500, op=.8, halo=False)
S.text(372, 18, '↑ przód', size=11.5, weight=600, op=.8, halo=False, anchor='end')

# kość
S.path(geom_d(BONE), fill='bone')
S.g(c_bone)
for _ in range(520):
    x, y = random.uniform(30, 350), random.uniform(40, 362)
    S.circle(x, y, random.uniform(.5, 1.0), fill='cc', fop=.16)
S.path(geom_d(BONE), stroke='cc', sw=7, sop=.08)
S.eg()
# ściana miednicy / powięź (tło otworu)
S.path(geom_d(HOLE), fill='bg')
S.path(geom_d(HOLE), fill='soft')
S.path(geom_d(HOLE), fill=S.ref('gwall'))
S.path(geom_d(BONE), stroke='cc', sw=1.9)
# segmenty kości guzicznej
for y, w in ((276, 10.5), (288, 14)):
    S.path('M%s %sQ%s %s %s %s' % (CX - w, y, CX, y + 2.5, CX + w, y), stroke='cc', sw=1, sop=.45)
# spojenie łonowe
S.rect(186.6, 43, 6.8, 33.5, rx=2, fill='bg', stroke='cc', sw=1.2)
S.rect(186.6, 43, 6.8, 33.5, rx=2, fill='ven', fop=.14)

MUS = {'pr': ('musc', 1.0, None), 'pc': ('musc', .5, None), 'ic': ('yel', .42, 'soft3'), 'cg': ('mix', .42, 'soft4')}


def muscle(poly, key, fibres):
    col_, fop, base = MUS[key]
    for g in (poly, mir(poly)):
        S.path(geom_d(g), fill='bg')
        if base:
            S.path(geom_d(g), fill=base)
        S.path(geom_d(g), fill=col_, fop=fop)
    cid = S.clip('c' + key, geom_d(poly) + geom_d(mir(poly)))
    S.g(cid)
    for fb in fibres:
        for q in (fb, mir(fb)):
            S.path(polyline(q), stroke='cc', sw=.9, sop=.26)
    for g in (poly, mir(poly)):
        S.path(geom_d(g), stroke='cc', sw=5, sop=.07)
    S.eg()
    for g in (poly, mir(poly)):
        S.path(geom_d(g), stroke='cc', sw=1.4)


# mięsień guziczny – wachlarz od kolca kulszowego
cg_f = []
for k in range(1, 9):
    t = k / 9
    end = (199.5 + (217 - 199.5) * t, 276 + (313 - 276) * t)
    cg_f.append(rs([(297, 250), ((297 + end[0]) / 2, (250 + end[1]) / 2 + 4 - 8 * t), end], 14))
muscle(CG, 'cg', cg_f)
# biodrowo-guziczny
ic_f = []
for k in range(1, 12):
    t = k / 12
    base_ = interp(c2, c3, t)
    a_pt = ARC[NA + int(round((len(ARC) - 1 - NA) * t))]
    lin = (A[0] + (c3[0][0] - A[0]) * t, A[1] + (c3[0][1] - A[1]) * t)
    off = (a_pt[0] - lin[0], a_pt[1] - lin[1])
    ic_f.append([(p[0] + off[0] * (1 - i / (N - 1)) ** 2, p[1] + off[1] * (1 - i / (N - 1)) ** 2) for i, p in enumerate(base_)])
muscle(IC, 'ic', ic_f)
# łonowo-guziczny właściwy
pc_f = [interp(c1, c2, k / 9) for k in range(1, 9)]
muscle(PC, 'pc', pc_f)
# łonowo-odbytniczy (pętla za kanałem odbytowym)
pr_f = [interp(c0, c1, k / 5) for k in range(1, 5)]
muscle(PR, 'pr', pr_f)

# wrota dźwigacza
S.path(geom_d(HIAT), fill='bg')
S.path(geom_d(HIAT), fill='soft2')
S.path(geom_d(HIAT), fill='cc', fop=.1)
S.g(c_hiat)
for y in range(84, 176, 6):
    S.path(polyline([(160, y), (220, y)]), stroke='cc', sw=.8, sop=.13)
S.path(geom_d(HIAT), stroke='cc', sw=7, sop=.1)
S.eg()
S.path(polyline(c0[:34]), stroke='cc', sw=1.8)
S.path(polyline(mir(c0[:34])), stroke='cc', sw=1.8)
# więzadło łonowe łukowate
S.path('M177.5 80.5Q190 87.5 202.5 80.5', stroke='cc', sw=5.4)
S.path('M177.5 80.5Q190 87.5 202.5 80.5', stroke='bg', sw=3.2)

# głębia lejka
S.g(c_hole)
S.circle(190, 190, 150, fill=S.ref('gdeep'))
S.eg()

# łuk ścięgnisty
for q in (ARC, mir(ARC)):
    S.path(polyline(q), stroke='cc', sw=5.6)
    S.path(polyline(q), stroke='bg', sw=3.4)
# więzadło odbytowo-guziczne
S.path(geom_d(ANO), fill='bg', stroke='cc', sw=1.2)
for y in range(216, 264, 5):
    S.path(polyline([(188.3, y), (191.7, y + 1.5)]), stroke='cc', sw=.7, sop=.35)

# odbytnica
S.path(geom_d(REC), fill='bg')
S.path(geom_d(REC), fill='musc', fop=.42)
S.path(geom_d(REC), stroke='cc', sw=1.9)
RI = Point(190, 189).buffer(15.2, 32)
S.path(geom_d(RI), fill='bg')
S.path(geom_d(RI), fill='soft')
S.path(geom_d(RI), fill=S.ref('grec'))
S.path(geom_d(RI), stroke='cc', sw=1, sop=.6)
star = []
for i in range(12):
    a = math.pi * 2 * i / 12
    r = 8.5 if i % 2 == 0 else 2.6
    star.append((190 + r * math.cos(a), 189 + r * math.sin(a)))
S.path(smooth(star, closed=True, t=.8), fill='cc', fop=.75)
# pochwa
S.path(geom_d(VAG), fill='bg')
S.path(geom_d(VAG), fill='soft')
S.path(geom_d(VAG), fill='musc', fop=.34)
S.path(geom_d(VAG), stroke='cc', sw=1.8)
S.path('M179 135.2Q180.6 139 179 142.8M201 135.2Q199.4 139 201 142.8M180 139Q190 141.2 200 139', stroke='cc', sw=1.5)
# cewka moczowa
S.path(geom_d(URE), fill='bg')
S.path(geom_d(URE), fill='musc', fop=.34)
S.path(geom_d(URE), stroke='cc', sw=1.7)
S.circle(190, 112.5, 2.1, fill='yel')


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


S.text(190, 36, 'spojenie łonowe', size=12.5, weight=650, anchor='middle')
ax_, ay_ = 2 * CX - ARC[13][0], ARC[13][1]
S.label(8, 48, ['łuk ścięgnisty', 'dźwigacza', 'odbytu'])
S.leader([(54, 74), (ax_, ay_)])
S.label(372, 48, ['powięź', 'zasłonowa'], anchor='end')
S.leader([(322, 69), (290, 111)])
S.label(8, 326, ['kolec', 'kulszowy'])
S.leader([(40, 313), (2 * CX - 297.5, 251)])
S.label(372, 326, ['mięsień', 'guziczny'], anchor='end')
S.leader([(338, 313), (264, 279)])
S.text(190, 378, 'kość guziczna', size=12.5, weight=650, anchor='middle')
S.leader([(190, 366), (190, 282)])

mark(150, 100, 1, (181, 97))
mark(232, 106, 2, (194.5, 111.5))
mark(150, 139, 3, (174.5, 139))
mark(232, 150, 4, (214.2, 152))
mark(150, 189, 5, (170.5, 189))
mark(160, 244, 6, (188.5, 240))
mark(228, 62, 7, (199, 82.5))

# ================================================================= legenda
LY = 392
S.rect(8, LY, 364, 164, rx=10, stroke='cc', sw=1, dash='4 3', sop=.5)
items = [(1, 'wrota dźwigacza', 20, 0), (2, 'cewka moczowa', 20, 1), (3, 'pochwa', 20, 2), (4, 'ramię dźwigacza', 20, 3),
         (5, 'odbytnica', 184, 0), (6, 'więzadło odbytowo-guziczne', 184, 1), (7, 'więzadło łonowe łukowate', 184, 2)]
for n, t, x, r in items:
    y = LY + 21 + r * 17
    S.num(x + 7.4, y - 4, n, r=7.4)
    S.text(x + 20, y, t, size=12, weight=600, halo=False)
S.path(polyline([(20, LY + 83), (360, LY + 83)]), stroke='cc', sw=.8, sop=.25)
S.text(20, LY + 101, [('Dźwigacz odbytu', 12.5, 650, None)], halo=False)
S.text(130, LY + 101, 'i jego części', size=11.5, weight=500, op=.8, halo=False)
sw_ = [('pr', 'mięsień łonowo-odbytniczy', '– tworzy ramiona dźwigacza'), ('pc', 'mięsień łonowo-guziczny właściwy', '– odcinek boczny'),
       ('ic', 'mięsień biodrowo-guziczny', '– część tylna')]
for i, (k, t, sub) in enumerate(sw_):
    y = LY + 119 + i * 17
    col_, fop, base = MUS[k]
    S.rect(20, y - 9.5, 18, 11, rx=3, fill=base or 'bg')
    S.rect(20, y - 9.5, 18, 11, rx=3, fill=col_, fop=fop, stroke='cc', sw=1)
    S.add('<text x="44" y="%s" style="font-size:12px;font-weight:600;fill:currentColor">%s<tspan dx="5" '
          'style="font-size:11.5px;font-weight:500;opacity:.8">%s</tspan></text>' % (f(y), t, sub))

S.save(os.path.join(BRZ, 'data/notatka/fig', FID + '.svg'))
print('ok')
