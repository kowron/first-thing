import math, os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from o6lib import *
from shapely.geometry import Polygon, Point, box, LineString
from shapely.ops import unary_union

FID = 'wiezadlo-szerokie'
H = 486
S = Svg(FID, H, 'Przekrój strzałkowy więzadła szerokiego macicy: krezka jajowodu z jajowodem, krezka jajnika z '
                'jajnikiem, krezka macicy z więzadłem obłym i przymacicze z naczyniami i moczowodem')
random.seed(3)
BRZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))


def pd(g, tol=.06):
    return geom_d(g, tol)


def parts(g):
    return list(g.geoms) if hasattr(g, 'geoms') else [g]


def ell(cx, cy, rx, ry, rot=0, n=80):
    c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot))
    return Polygon([(cx + rx * math.cos(2 * math.pi * i / n) * c - ry * math.sin(2 * math.pi * i / n) * s,
                     cy + rx * math.cos(2 * math.pi * i / n) * s + ry * math.sin(2 * math.pi * i / n) * c)
                    for i in range(n)])


AX = 182
TUBE_C, TUBE_R = (AX, 104), 21
FLOOR_T, FLOOR_B = 414, 434
HIL_T, HIL_B = (226, 203), (227, 224)
OV_C = (259, 214)
ROUND_C = (166.5, 280)

# ===================================================================== zarys otrzewnej (blaszki)
ANT = cr_pts([(0, 409), (50, 405), (98, 390), (132, 366), (152, 338), (163, 308), (164, 296), (155.5, 287), (154.5, 278),
              (160, 268.5), (171, 256), (174.5, 222), (175, 180), (175, 142), (175.5, 124.8)], 12)
a0 = math.atan2(124.8 - TUBE_C[1], 175.5 - TUBE_C[0])
a1 = math.atan2(124.8 - TUBE_C[1], 188.5 - TUBE_C[0]) + 2 * math.pi
RR = TUBE_R + 1.3
TOPARC = [(TUBE_C[0] + RR * math.cos(a0 + (a1 - a0) * i / 80), TUBE_C[1] + RR * math.sin(a0 + (a1 - a0) * i / 80))
          for i in range(81)]
POST_UP = cr_pts([(188.5, 124.8), (189, 142), (189, 180), (190, 196), (204, 198), (217, 200), HIL_T], 12)
POST_LO = cr_pts([HIL_B, (214, 228.5), (201, 234), (198, 258), (199, 290), (208, 322), (226, 350), (256, 376),
                  (300, 395), (340, 404), (380, 408)], 12)
LIG = Polygon(ANT + TOPARC[1:-1] + POST_UP + POST_LO + [(380, FLOOR_T + 2), (0, FLOOR_T + 2)]).buffer(0)
TUBE = Point(TUBE_C).buffer(TUBE_R)
OVARY = ell(OV_C[0], OV_C[1], 33, 25, rot=12)
ROUND = Point(ROUND_C).buffer(8)

# ===================================================================== defs
g_cav = S.lingrad('cav', 0, 30, 0, 110, [(0, 'teal', 0), (1, 'teal', .08)], units='userSpaceOnUse')
g_meso = S.lingrad('meso', 0, 250, 0, 352, [(0, 'soft', 1), (.5, 'soft', 1), (1, 'soft3', 1)], units='userSpaceOnUse')
g_ov = S.radgrad('ov', .4, .36, .75, [(0, 'soft4', .45), (1, 'soft4', 1)])
g_lum = S.radgrad('lum', .5, .5, .5, [(0, 'bg', 1), (1, 'bg', .55)])
g_sal = S.lingrad('sal', 0, 186, 0, 212, [(0, 'soft2', 1), (1, 'soft2', 0)], units='userSpaceOnUse')
g_mov = S.lingrad('mov', 188, 0, 206, 0, [(0, 'soft4', 0), (1, 'soft4', 1)], units='userSpaceOnUse')
g_tube = S.radgrad('tu', .42, .38, .7, [(0, 'musc', .38), (1, 'musc', .62)])

# ===================================================================== jama otrzewnej
CAVITY = box(0, 30, 380, FLOOR_T).difference(LIG).difference(TUBE.buffer(1)).difference(OVARY)
S.path(pd(CAVITY), fill=g_cav)

# ===================================================================== tkanki między blaszkami
SAL = LIG.intersection(box(0, 0, 380, 197)).difference(TUBE)
MOV = LIG.intersection(box(190, 190, 380, 236))
MET = LIG.difference(SAL).difference(MOV).difference(TUBE)
S.path(pd(LIG.difference(TUBE)), fill=g_meso)
S.path(pd(LIG.intersection(box(0, 0, 380, 214)).difference(TUBE)), fill=g_sal)
S.path(pd(MOV), fill=g_mov)
# delikatne cieniowanie przy blaszkach
S.path(pd(unary_union([SAL, MOV, MET]).difference(LIG.buffer(-3.2))), fill='cc', fop=.05)
# przymacicze – tkanka łączna z tłuszczem i pęczkami mięśniówki gładkiej
PAR = MET.intersection(box(0, 322, 380, FLOOR_T))
lob = []
for k in range(3000):
    x, y = random.uniform(0, 380), random.uniform(322, FLOOR_T)
    p = Point(x, y)
    if PAR.buffer(-3).contains(p) and all(math.hypot(x - a, y - b) > 7.8 for a, b in lob):
        lob.append((x, y))
for x, y in lob:
    dens = max(0.0, 1 - abs(x - 190) / 170)
    S.path(pd(ell(x, y, random.uniform(2.8, 3.6), random.uniform(2.3, 3), rot=random.uniform(0, 180), n=20)),
           fill='bg', fop=.3, stroke='yel', sw=.7, sop=.2 + .4 * dens)
mf = []
for k in range(60):
    x, y = random.uniform(130, 250), random.uniform(330, 408)
    if PAR.buffer(-4).contains(Point(x, y)):
        a = random.uniform(-.6, .6)
        mf.append('M%s %sl%s %s' % (f(x), f(y), f(8 * math.cos(a)), f(8 * math.sin(a))))
S.path(''.join(mf[:24]), stroke='musc', sw=1.2, sop=.45)

# naczynia w krezce jajowodu i krezce jajnika
for (x, y, r, c) in ((179, 148, 2.4, 'art'), (184.5, 160, 2.6, 'ven'), (180, 176, 2.2, 'art'), (185.5, 186, 2.4, 'ven'),
                     (203, 208, 2.3, 'art'), (211, 218, 2.7, 'ven'), (219, 210, 2.1, 'art')):
    S.circle(x, y, r, fill=c, fop=.85, stroke='cc', sw=.6, sop=.6)

# ---- przymacicze: splot żylny, tętnica maciczna, moczowód
for (x, y, r) in ((166, 352, 4.6), (172, 338, 3.6), (209, 336, 4.2), (216, 356, 5), (202, 370, 3.8), (176, 368, 4.6),
                  (154, 364, 3.4), (228, 372, 3.4), (190, 326, 3.4), (160, 382, 3.4), (224, 388, 3.2), (186, 386, 3)):
    S.path(pd(ell(x, y, r, r * .8, rot=random.uniform(0, 180))), fill='ven', fop=.78, stroke='cc', sw=.8, sop=.7)
for (x, y, r) in ((188, 351, 6), (199, 342, 4.8)):
    S.circle(x, y, r, fill='art', stroke='cc', sw=1.1)
    S.circle(x, y, r * .42, fill='bg', fop=.7)
UR = (193, 398)
S.circle(UR[0], UR[1], 9.5, fill='musc', fop=.55, stroke='cc', sw=1.4)
star = []
for i in range(8):
    a = 2 * math.pi * i / 8 + .3
    rr = 4.3 if i % 2 == 0 else 1.8
    star.append((UR[0] + rr * math.cos(a), UR[1] + rr * math.sin(a)))
S.path(smooth(star, closed=True, t=.3), fill='yel', fop=.45, stroke='cc', sw=.8)

# ===================================================================== dno miednicy
FLOOR = Polygon(cr_pts([(0, FLOOR_T + 1), (120, FLOOR_T - 1), (260, FLOOR_T - 1), (380, FLOOR_T + 1)], 8) +
                [(380, FLOOR_B), (0, FLOOR_B)]).buffer(0)
S.path(pd(FLOOR), fill='musc', fop=.6)
fl = []
for k in range(5):
    yy = FLOOR_T + 3.5 + k * 3.5
    fl.append('M0 %sL380 %s' % (f(yy), f(yy)))
S.path(''.join(fl), stroke='bg', sw=.7, sop=.4)
S.path(smooth([(0, FLOOR_T + 1), (120, FLOOR_T - 1), (260, FLOOR_T - 1), (380, FLOOR_T + 1)]), stroke='cc', sw=1.4)
S.path('M0 %sL380 %s' % (f(FLOOR_B), f(FLOOR_B)), stroke='cc', sw=1.1, sop=.6)

# ===================================================================== więzadło obłe
S.path(pd(ROUND), fill='musc', fop=.45, stroke='cc', sw=1.4)
for (dx, dy) in ((-3, -2), (2.5, -3), (3, 2), (-2, 3), (0, 0)):
    S.circle(ROUND_C[0] + dx, ROUND_C[1] + dy, 1.05, fill='musc', op=.85)

# ===================================================================== jajowód (przekrój)
S.path(pd(TUBE), fill=g_tube, stroke='cc', sw=1.9)
S.path(pd(Point(TUBE_C).buffer(14)), stroke='cc', sw=.8, sop=.45)
fold = []
for i in range(12):
    a = 2 * math.pi * i / 12 + .2
    fold.append((TUBE_C[0] + 11 * math.cos(a), TUBE_C[1] + 11 * math.sin(a)))
    a2 = a + math.pi / 12
    fold.append((TUBE_C[0] + 4.6 * math.cos(a2), TUBE_C[1] + 4.6 * math.sin(a2)))
S.path(smooth(fold, closed=True, t=.65), fill=g_lum, stroke='cc', sw=1.1)

# ===================================================================== jajnik
S.path(pd(OVARY), fill=g_ov, stroke='cc', sw=1.9)
S.path(pd(ell(OV_C[0] - 6, OV_C[1] + 1, 15, 10, rot=12)), fill='mix', fop=.14)      # rdzeń przy wnęce
for (x, y, r) in ((276, 198, 5.4), (268, 228, 3.6), (247, 195, 2.6), (283, 218, 2.4), (254, 230, 2), (262, 192, 1.9),
                  (240, 226, 1.7), (285, 206, 1.6)):
    S.circle(x, y, r, fill='bg', fop=.85, stroke='mix', sw=.85, sop=.8)
    if r > 3:
        S.circle(x - r * .35, y + r * .25, r * .3, fill='mix', fop=.55)

# ===================================================================== otrzewna (blaszki)
for ln in (ANT, TOPARC, POST_UP, POST_LO):
    S.path(polyline(ln), stroke='teal', sw=2.4)
# granica nabłonka płciowego – biała linia przy brzegu krezkowym
for p in (HIL_T, HIL_B):
    S.circle(p[0] + .4, p[1], 1.8, fill='bg', stroke='cc', sw=.7)

# ===================================================================== napisy
XL, XR = 8, 372


def lab(x, y, name, sub=None, anchor='start', lead=None):
    S.label(x, y, name, sub, anchor=anchor)
    if lead:
        S.leader(lead)


def chip(x, y, col_, fop=1):
    S.rect(x, y - 9.5, 10, 10, rx=2.5, fill='bg')
    S.rect(x, y - 9.5, 10, 10, rx=2.5, fill=col_, fop=fop, stroke='cc', sw=.8, sop=.55)


S.text(190, 16, [('przekrój strzałkowy, bocznie od macicy', 11.5, 500, .78)], anchor='middle')
mk = S.marker('ar', 'teal', .75)
S.add('<path d="M62 40 L14 40" style="fill:none;stroke:var(--fig-teal,#1f8a86);stroke-width:1.6;'
      'marker-end:%s"/>' % mk)
S.add('<path d="M318 40 L366 40" style="fill:none;stroke:var(--fig-teal,#1f8a86);stroke-width:1.6;'
      'marker-end:%s"/>' % mk)
S.text(68, 44, [('przód', 12, 700)], fill='teal')
S.text(312, 44, [('tył', 12, 700)], anchor='end', fill='teal')
S.text(XL, 64, [('część przednia', 11.5, 650, .9), ('jamy otrzewnej', 11.5, 650, .9)], fill='teal')
S.text(XR, 64, [('część tylna', 11.5, 650, .9), ('jamy otrzewnej', 11.5, 650, .9)], anchor='end', fill='teal')

lab(XL, 106, 'jajowód', 'w górnym brzegu', lead=[(58, 102), (158, 102)])
chip(XL, 156, 'soft2')
lab(XL + 14, 156, 'krezka jajowodu', lead=[(117, 152), (182, 162)])
lab(XL, 246, 'blaszka przednia', lead=[(104, 242), (150, 242), (174, 236)])
lab(XL, 278, ['więzadło obłe', 'macicy'], lead=[(85, 274), (140, 274), (160, 278)])
chip(XL, 322, 'soft')
lab(XL + 14, 322, 'krezka macicy', lead=[(97, 318), (186, 300)])
lab(XL, 352, ['tętnica', 'maciczna'], lead=[(57, 348), (130, 348), (183, 350)])

lab(XR, 118, ['naczynia jajowodu', 'i jajnika'], anchor='end', lead=[(282, 114), (240, 114), (185.5, 158)])
chip(XR - 92, 178, 'soft4')
lab(XR, 178, 'krezka jajnika', anchor='end', lead=[(289, 174), (240, 174), (213, 202)])
lab(XR, 266, 'jajnik', ['pokryty nabłonkiem', 'płciowym, nie otrzewną'], anchor='end', lead=[(336, 262), (284, 228)])
lab(XR, 318, 'blaszka tylna', anchor='end', lead=[(298, 314), (250, 314), (206, 316)])
chip(XR - 81, 352, 'soft3')
lab(XR, 352, 'przymacicze', anchor='end', lead=[(301, 348), (276, 348), (236, 366)])

S.text(FLOOR_B - FLOOR_B + 12, (FLOOR_T + FLOOR_B) / 2 + 4.5, [('dno miednicy', 12.5, 650)])
lab(XL, 458, ['splot żylny', 'maciczny'], lead=[(76, 454), (120, 454), (165, 356)])
lab(XR, 458, 'moczowód', ['krzyżuje tętnicę maciczną od dołu'], anchor='end', lead=[(313, 454), (260, 454), (198, 405)])

S.save(os.path.join(BRZ, 'data/notatka/fig', FID + '.svg'))
print('ok')
