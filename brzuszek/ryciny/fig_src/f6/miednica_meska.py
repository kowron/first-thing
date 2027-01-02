import math, os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from f6lib import *
from shapely.geometry import Polygon, Point, LineString, box
from shapely.ops import unary_union
from shapely import affinity

FID = 'miednica-meska'
SH = 18
H = 562 - SH
S = Svg(FID, H, 'Przekrój strzałkowy miednicy męskiej: pęcherz moczowy, gruczoł krokowy, cewka moczowa z częściami, '
                'krzywiznami, zwężeniami i rozszerzeniami, odbytnica, pęcherzyk nasienny, bańka nasieniowodu, otrzewna')
random.seed(5)
BRZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))


def sm(pts, closed=True, n=14):
    return Polygon(cr_pts(pts, n, closed=closed)).buffer(0)


def ell(cx, cy, rx, ry, rot=0, n=80):
    return affinity.rotate(Polygon([(cx + rx * math.cos(2 * math.pi * i / n), cy + ry * math.sin(2 * math.pi * i / n))
                                    for i in range(n)]), rot, origin=(cx, cy))


def tubepoly(pts, wfun, n=14, step=1.0):
    c = cr_pts(pts, n)
    return vtube(c, wfun, step)


def line_d(ls):
    out = []
    for g in (ls.geoms if hasattr(ls, 'geoms') else [ls]):
        if g.geom_type == 'LineString' and len(g.coords) > 1:
            out.append(polyline(list(g.coords)))
    return ''.join(out)


# ================================================================= geometria
# skóra: przód brzucha -> wzgórek -> grzbiet prącia
TOP = 76
SKIN_F = [(84, TOP), (85, 110), (87, 170), (86, 212), (82, 236), (74, 254), (65, 274), (60, 304), (57.5, 340), (56.5, 364),
          (56, 374)]
WALL_IN = [(106, TOP), (107.5, 110), (110, 150), (114, 166)]

# spojenie łonowe
SYM = ell(111, 214, 10.5, 27, -22)

# pęcherz
BL = sm([(124, 167), (144, 152), (172, 149), (196, 159), (208, 180), (205, 205), (192, 221), (174, 229), (158, 232),
         (142, 225), (130, 208), (123, 187)])
BL = affinity.scale(BL, 1.06, 1.17, origin=(158, 232))
BLL = BL.buffer(-6.2)
NECK = (158, 231)

# gruczoł krokowy
PRO = sm([(141, 235), (158, 230.5), (180, 233), (191, 244), (189, 258), (177, 270), (162, 277), (150, 271),
          (142, 255)])

# przepona moczowo-płciowa
DIA_C = [(127, 247), (132, 262), (144, 274), (164, 281.5), (193, 292.5)]
DIA, _, _, _, _ = tubepoly(DIA_C, lambda s, t: 4.5 + 6 * min(1, s / 34.0))
DIA = DIA.buffer(1.5).buffer(-1.5)

# cewka
U = [(158, 228), (158, 240), (158, 252), (158, 264), (158, 274), (157.5, 283), (156.5, 290), (154, 296), (149, 300.5),
     (141, 302.5), (131, 298.5), (120, 290), (111, 281.5), (101, 270.5), (95, 265), (90, 266.5), (87, 276), (85.5, 292), (83.5, 320),
     (82, 350), (80.5, 374), (79.5, 390), (78.6, 405.3)]
UC = resample(cr_pts(U, 14), 0.8)
US = arclen(UC)
UT = US[-1]


def s_near(pt):
    best, bi = 1e9, 0
    for i, p in enumerate(UC):
        d = math.hypot(p[0] - pt[0], p[1] - pt[1])
        if d < best:
            best, bi = d, i
    return US[bi]


S_INT = s_near((158, 232))      # ujście wewnętrzne
S_COL = s_near((158, 254))      # wzgórek nasienny
S_PE = s_near((158, 275))       # koniec części sterczowej (wierzchołek gruczołu)
S_IST = s_near((157.5, 284))      # cieśń
S_BULB = s_near((139.5, 302.6))     # dół opuszki
S_NAV = s_near((80, 386))     # dół łódkowaty
S_EXT = UT


def uw(s, t):
    w = 3.4
    w += bump(s, (S_INT + S_PE) / 2 + 2, 20, 3.2)       # część sterczowa – szeroka
    w -= bump(s, S_INT, 7, 1.6)                          # ujście wewnętrzne
    w -= bump(s, S_IST, 9, 1.9)                          # cieśń
    w += bump(s, S_BULB, 10, 4.4)                        # dół opuszki
    w += bump(s, S_NAV, 13, 3.6)                         # dół łódkowaty
    w -= bump(s, S_EXT, 5, 1.6)                          # ujście zewnętrzne
    return w


UP, UL, UR, UPT, UPS = vtube(UC, uw, 0.8)


def useg(s0, s1):
    idx = [i for i, s in enumerate(UPS) if s0 - .01 <= s <= s1 + .01]
    L = [UL[i] for i in idx]
    R = [UR[i] for i in idx]
    return Polygon(L + R[::-1]).buffer(0)


# ciało gąbczaste z opuszką
SP_C = [(183, 310), (170, 312.5), (158, 312), (148, 309), (139, 304.5)] + U[10:21]
SPC = cr_pts(SP_C, 14)


def spw(s, t):
    return 15 + 8 * max(0, 1 - s / 78) ** 1.2


SPO, SPL, SPR, _, _ = vtube(SPC, spw, 1.0)
SPO = SPO.union(Point(179, 310).buffer(11.3)).buffer(2).buffer(-2)
# wejście cewki do opuszki = koniec części błoniastej
S_ME = next(s for p, s in zip(UC, US) if s > S_IST and SPO.buffer(-1.2).contains(Point(p)))
# żołądź
GL = sm([(53.5, 369.5), (51.5, 380), (55.5, 392.5), (64.5, 402), (76, 406), (86.5, 402), (93.5, 391.5), (95.5, 380),
         (93.5, 371), (85, 375.5), (73, 377), (61.5, 374)])
# ciało jamiste
CV_C = [(119, 240), (111, 250.5), (100, 251.5), (90, 247.5), (81, 250.5), (74, 266), (70, 300), (67.5, 335),
        (66.5, 362), (66.5, 381)]
CVO, _, _, _, _ = tubepoly(CV_C, lambda s, t: 15.5)
CVO = CVO.buffer(2).buffer(-2)
# skóra prącia (strona cewkowa) i moszna
SKIN_V = [(91, 373), (91.5, 350), (93, 322), (96, 299)]
SCR = [(96, 299), (100, 322), (106, 346), (118, 366), (136, 374), (152, 367), (160, 351), (162, 341), (167, 334)]
PERI = [(167, 334), (200, 335), (232, 338), (251, 343)]
# odbytnica
R_C = [(269, TOP - 4), (265, 95), (258, 148), (255, 186), (250, 210), (240, 234), (229, 256), (228, 278), (239, 300),
       (250, 322), (255, 343)]
RCP = cr_pts(R_C, 14)


def rw(s, t):
    y = point_at(RCP, s)[1]
    if y < 150:
        return 27 + 6 * (y - 40) / 110
    if y < 262 and s < 250:
        return 33 + 3 * math.sin((y - 150) / 112 * math.pi)
    return max(12.5, 33 - (s - s_r0) * .62)


s_r0 = s_at_y(RCP, 262)
REC, RL, RR, RP_, RS_ = vtube(RCP, rw, 1.0)
REC = REC.buffer(3).buffer(-3)
RECL = REC.buffer(-4.2)
# pęcherzyk nasienny i bańka nasieniowodu
VS_C = cr_pts([(227, 194), (222, 206), (212, 221), (200, 233), (192, 238.5)], 12)
VSP, _, _, VSPT, _ = vtube(VS_C, lambda s, t: 11.5 * (1 - .55 * t ** 2.2) + 1.6 * math.sin(s * .95), 0.8)
VSP = VSP.buffer(1.2).buffer(-1.2)
VD_C = cr_pts([(208.5, 161), (213.5, 170), (216.5, 182), (215.5, 198), (208, 214), (198, 229), (190.5, 237)], 12)
VDP, _, _, VDPT, VDS = vtube(VD_C, lambda s, t: 3.2 + 4.2 * bump(t, .66, .3, 1) + (.7 * math.sin(s * 1.3) if .42 < t < .9 else 0), 0.8)
EJ_C = cr_pts([(190.5, 237), (180, 243), (170, 249), (161.5, 254)], 10)
EJP, _, _, _, _ = vtube(EJ_C, lambda s, t: 2.6 - 1.2 * t, 0.8)

# otrzewna
BLo = BL.buffer(1.7)
cb = BL.centroid
arc = []
for x, y in BLo.exterior.coords:
    ang = math.degrees(math.atan2(y - cb.y, x - cb.x))
    if -139 <= ang <= -47:
        arc.append((ang, x, y))
arc.sort()
arc = [(x, y) for _, x, y in arc][::4]
APX = min(BL.exterior.coords, key=lambda q: abs(math.degrees(math.atan2(q[1] - cb.y, q[0] - cb.x)) + 146))
PER = cr_pts([(110, TOP), (111, 108), (113.5, 130), (119.5, 143.5)] + arc + [(211, 157), (219, 166), (225, 179), (230.5, 189), (236, 182),
              (240, 150), (247.5, 100), (253, TOP)], 8)
CAV = Polygon(PER + [(254, TOP - 10), (110, TOP - 10)]).buffer(0)

# ciało (tło tkanek)
BODY = Polygon(cr_pts(SKIN_F, 12) + [(56.5, 392)] + cr_pts(SKIN_V[::-1][::-1], 4)[::1][::-1][::-1] if False else
               cr_pts(SKIN_F, 12) + list(GL.exterior.coords)[:0] + cr_pts(SKIN_V, 10) + cr_pts(SCR, 12)[1:] +
               cr_pts(PERI, 10)[1:] + [(262, 347), (278, 338), (292, 322), (292, TOP)]).buffer(0)
BODY = BODY.union(GL).union(CVO).buffer(0)

# ================================================================= definicje
S.lingrad('gb', 150, 0, 290, 0, [(0, 'soft', .7), (.72, 'soft', .7), (1, 'soft', 0)], units='userSpaceOnUse')
S.radgrad('gbl', .38, .32, .75, [(0, 'bg', .6), (1, 'bg', 0)])
S.lingrad('grc', 0, 0, 1, 0, [(0, 'cc', .0), (1, 'cc', .13)])
c_body = S.clip('cbody', geom_d(BODY))
c_spo = S.clip('cspo', geom_d(SPO))
c_cvo = S.clip('ccvo', geom_d(CVO))
c_pro = S.clip('cpro', geom_d(PRO))
c_dia = S.clip('cdia', geom_d(DIA))
c_gl = S.clip('cgl', geom_d(GL))
c_blw = S.clip('cblw', geom_d(BL.difference(BLL)))
c_vs = S.clip('cvs', geom_d(VSP))
c_sym = S.clip('csym', geom_d(SYM))
c_rec = S.clip('crec', geom_d(REC))

# ================================================================= rysunek
S.text(8, 18, 'przekrój strzałkowy', size=11.5, weight=500, op=.8, halo=False)
S.text(290, 18, '← przód', size=11.5, weight=600, op=.8, halo=False, anchor='end')
S.text(372, 18, 'tył →', size=11.5, weight=600, op=.8, halo=False, anchor='end')

S.g('transform="translate(0 %s)"' % (-SH))
# tło tkanek
S.path(geom_d(BODY), fill=S.ref('gb'))
# jama otrzewnej
S.path(geom_d(CAV.intersection(box(0, TOP, 380, 600))), fill='bg')
S.path(geom_d(CAV.intersection(box(0, TOP, 380, 600))), fill='teal', fop=.08)

# odbytnica
S.path(geom_d(REC.intersection(box(0, TOP, 380, 600))), fill='bg')
S.path(geom_d(REC.intersection(box(0, TOP, 380, 600))), fill='musc', fop=.36)
S.path(geom_d(RECL.intersection(box(0, TOP, 380, 336))), fill='bg')
S.path(geom_d(RECL.intersection(box(0, TOP, 380, 336))), fill='soft', fop=.9)
S.g(c_rec)
S.path(geom_d(RECL.intersection(box(0, TOP, 380, 336))), stroke='cc', sw=6, sop=.06)
# fałdy bańki
for (x0, y0, x1, y1) in ((242, 170, 256, 176), (266, 205, 251, 212), (230, 232, 244, 240)):
    S.path('M%s %sQ%s %s %s %s' % (x0, y0, (x0 + x1) / 2, y0 - 3, x1, y1), stroke='cc', sw=1.1, sop=.45)
S.eg()
S.path(geom_d(RECL.intersection(box(0, TOP, 380, 336))), stroke='cc', sw=1, sop=.55)
S.path(line_d(REC.exterior.intersection(box(0, TOP + .5, 380, 600))), stroke='cc', sw=1.7)

# moszna (tło, bez opisu) i skóra
S.path(smooth(cr_pts(SCR, 6)[::3] + [(166, 333)]), stroke='cc', sw=1.5, sop=.7)
S.path(smooth(SKIN_F), stroke='cc', sw=1.8)
S.path(smooth(SKIN_V), stroke='cc', sw=1.6)
S.path(smooth(PERI), stroke='cc', sw=1.6)

# przepona moczowo-płciowa
S.path(geom_d(DIA), fill='bg')
S.path(geom_d(DIA), fill='musc', fop=.42)
S.g(c_dia)
for i in range(40):
    x = 104 + i * 2.6
    S.path('M%s %sL%s %s' % (f(x), 302, f(x + 14), 240), stroke='musc', sw=.8, sop=.75)
S.eg()
S.path(geom_d(DIA), stroke='cc', sw=1.5)

# ciało jamiste
S.path(geom_d(CVO), fill='bg')
S.path(geom_d(CVO), fill='ven', fop=.16)
S.g(c_cvo)
for _ in range(240):
    x, y = random.uniform(58, 130), random.uniform(240, 390)
    S.circle(x, y, random.uniform(.6, 1.2), fill='ven', fop=.3)
S.eg()
S.path(geom_d(CVO), stroke='cc', sw=1.4, sop=.85)
# spojenie łonowe
S.path(geom_d(SYM), fill='bone')
S.g(c_sym)
for _ in range(70):
    x, y = random.uniform(96, 126), random.uniform(186, 242)
    S.circle(x, y, random.uniform(.5, .9), fill='cc', fop=.22)
S.path(geom_d(SYM), stroke='cc', sw=6, sop=.08)
S.eg()
S.path(geom_d(SYM), stroke='cc', sw=1.8)

# ciało gąbczaste + żołądź
SPG = SPO.union(GL)
S.path(geom_d(SPG), fill='bg')
S.path(geom_d(SPG), fill='ven', fop=.3)
S.g(S.clip('cspg', geom_d(SPG)))
for _ in range(420):
    x, y = random.uniform(52, 196), random.uniform(258, 422)
    S.circle(x, y, random.uniform(.6, 1.1), fill='ven', fop=.42)
S.path(geom_d(SPG), stroke='cc', sw=5, sop=.07)
S.eg()
S.path(geom_d(SPG), stroke='cc', sw=1.5)
S.path(geom_d(CVO.intersection(GL)), stroke='cc', sw=1.0, sop=.45, dash='2.5 2')

# pęcherzyk nasienny
S.path(geom_d(VSP), fill='bg')
S.path(geom_d(VSP), fill='soft3')
S.g(c_vs)
for i, p in enumerate(VSPT[4:-4:6]):
    S.circle(p[0] + (1.5 if i % 2 else -1.5), p[1], 3.6, stroke='yel', sw=.8, sop=.7, fill='bg', fop=.4)
S.eg()
S.path(geom_d(VSP), stroke='cc', sw=1.4)
# nasieniowód + bańka
S.path(geom_d(VDP), fill='bg')
S.path(geom_d(VDP), fill='oth', fop=.75)
S.path(geom_d(VDP), stroke='cc', sw=1.2)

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

# gruczoł krokowy
S.path(geom_d(PRO), fill='bg')
S.path(geom_d(PRO), fill='soft4')
S.path(geom_d(PRO), fill='mix', fop=.16)
S.g(c_pro)
for _ in range(150):
    x, y = random.uniform(138, 194), random.uniform(228, 280)
    S.circle(x, y, random.uniform(.6, 1.0), fill='mix', fop=.4)
S.path(geom_d(PRO), stroke='cc', sw=6, sop=.08)
S.eg()
S.path(geom_d(PRO), stroke='cc', sw=1.8)
# przewód wytryskowy
S.path(geom_d(EJP), fill='oth')
S.path(geom_d(EJP), stroke='cc', sw=.8, sop=.8)

def sub_c(s0, s1):
    return [p for p, s in zip(UC, US) if s0 <= s <= s1]


# cewka – trzy części w trzech kolorach
PARTS = [(S_INT - 4, S_PE, 'mix'), (S_PE, S_ME, 'art'), (S_ME, UT, 'grn')]
S.path(geom_d(UP.buffer(1.3)), fill='bg')
for s0, s1, c in PARTS:
    g = useg(s0, s1)
    S.path(geom_d(g), fill=c, fop=.9)
S.path(geom_d(UP), stroke='cc', sw=.9, sop=.85)
# wzgórek nasienny
cp_ = point_at(UC, S_COL)
S.path('M%s %sQ%s %s %s %s' % (f(cp_[0] + 3.3), f(cp_[1] - 6), f(cp_[0] - .5), f(cp_[1]), f(cp_[0] + 3.3), f(cp_[1] + 6)),
       fill='soft4', stroke='cc', sw=.9)

# krzywizny – cienkie łuki przerywane po stronie wypukłej
s_top = s_near((95, 265))
ARC_SUB = offset_poly(sub_c(S_IST + 5, S_BULB + 9), -10.5)
ARC_PRE = offset_poly(sub_c(s_top - 19, s_top + 19), 10.5)
for A in (ARC_SUB, ARC_PRE):
    S.path(polyline(A), stroke='bg', sw=3.2, sop=.8)
    S.path(polyline(A), stroke='cc', sw=1.4, dash='3.2 2.8', sop=.95)
# więzadło pępkowe pośrodkowe (w ścianie brzucha, do przodu od otrzewnej)
S.path(smooth([(101.5, TOP), (102.5, 108), (105.5, 133), (112.5, 147.5), APX]), stroke='oth', sw=2.6)
# otrzewna
S.path(polyline(PER), stroke='bg', sw=4.2)
S.path(polyline(PER), stroke='teal', sw=2.4)


# ================================================================= opisy
def lab(x, y, names, target=None, sub=None, anchor='start', knee=None, size=12.5):
    S.label(x, y, names, sub, anchor=anchor, size=size)
    n = len(names)
    yy = y - 4 + (n - 1) * 7.5
    if target:
        x0 = x - 4 if anchor == 'start' else x + 4
        S.leader([(x0, yy)] + ([knee] if knee else []) + [target])


def mark(x, y, txt, target, hi=False):
    S.leader([(x, y), target], r=1.5)
    S.num(x, y, txt, r=7, fill='hi' if hi else 'bg')


# w narządach
S.text(169, 187, ['pęcherz', 'moczowy'], size=12.5, weight=650, anchor='middle')
S.text(143, 166, 'szczyt', size=11.5, weight=500, op=.85)
S.text(179, 216, 'dno', size=11.5, weight=500, op=.85)
S.text(266.5, 152, 'odbytnica', size=12.5, weight=650, rot=-82.5)
# jama otrzewnej
lab(124, 94, ['otrzewna'], (110.8, 100), knee=None)
S.text(198, 108, ['bańka', 'nasieniowodu'], size=12.5, weight=650, anchor='middle')
S.leader([(227, 127), (216.3, 182)])
# lewa kolumna
lab(78, 110, ['więzadło', 'pępkowe', 'pośrodkowe'], (103.9, 121), anchor='end')
lab(78, 164, ['przestrzeń', 'załonowa'], (116.5, 190), anchor='end')
lab(78, 200, ['spojenie', 'łonowe'], (105, 207), anchor='end')
lab(72, 234, ['krzywizna', 'przedłonowa'], ARC_PRE[len(ARC_PRE) // 2 - 3], anchor='end')
# prawa kolumna
RXL = 290
lab(RXL, 142, ['zagłębienie', 'odbytniczo-', 'pęcherzowe'], (230.5, 185))
lab(RXL, 204, ['pęcherzyk', 'nasienny'], (223.5, 207.5), knee=None)
lab(RXL, 246, ['przewód', 'wytryskowy'], (177, 245.5))
lab(RXL, 288, ['gruczoł', 'krokowy'], (184.5, 256), knee=(280, 291.5))
# dół
lab(204, 360, ['przepona moczowo-płciowa'], None)
S.leader([(203, 352), (190.5, 291.6)])
lab(188, 381, ['opuszka prącia'], None)
S.leader([(184, 373), (178.5, 314)])
lab(172, 402, ['krzywizna podłonowa'], None)
S.leader([(168, 394), ARC_SUB[len(ARC_SUB) // 2]])
# zwężenia (1–3) i rozszerzenia (a–c)
mark(133.5, 235, 1, (155.8, 232.3))
mark(177, 268, 'a', (160.6, 263), hi=True)
mark(125.5, 279, 2, (156.2, 284))
mark(131, 322, 'b', (139.5, 304), hi=True)
mark(107, 385, 'c', (82.6, 386), hi=True)
mark(103, 407, 3, (79.6, 404.6))

# ================================================================= legenda
LY = 424
S.rect(8, LY, 364, 130, rx=10, stroke='cc', sw=1, dash='4 3', sop=.5)
S.text(20, LY + 19, [('Cewka moczowa męska', 12.5, 650, None)], halo=False)
S.text(160, LY + 19, '15–20 cm; części, zwężenia, rozszerzenia', size=11.5, weight=500, op=.8, halo=False)
px = [20, 136, 250]
for x, (nm, ln, c) in zip(px, (('sterczowa', '3–4 cm', 'mix'), ('błoniasta', '2–3 cm', 'art'), ('gąbczasta', '10–15 cm', 'grn'))):
    S.rect(x, LY + 30, 20, 9, rx=4.5, fill=c, fop=.9, stroke='cc', sw=.9)
    S.text(x + 26, LY + 39, [(nm, 12.5, 650, None)], halo=False)
    S.text(x + 26, LY + 53, ln, size=11.5, weight=500, op=.8, halo=False)
S.path(polyline([(20, LY + 61), (360, LY + 61)]), stroke='cc', sw=.8, sop=.25)
S.text(20, LY + 77, 'Trzy zwężenia', size=11.5, weight=650, op=.85, halo=False)
S.text(196, LY + 77, 'Trzy rozszerzenia', size=11.5, weight=650, op=.85, halo=False)
rows = [(1, 'ujście wewnętrzne', 'a', 'część sterczowa'), (2, 'cieśń cewki', 'b', 'dół opuszki'),
        (3, 'ujście zewnętrzne', 'c', 'dół łódkowaty')]
for i, (n1, t1, n2, t2) in enumerate(rows):
    y = LY + 94 + i * 16.5
    S.num(28, y - 4, n1, r=7)
    S.text(41, y, t1, size=12, weight=600, halo=False)
    S.num(204, y - 4, n2, r=7, fill='hi')
    S.text(217, y, t2, size=12, weight=600, halo=False)

S.eg()
S.save(os.path.join(BRZ, 'data/notatka/fig', FID + '.svg'))
print('ok')
