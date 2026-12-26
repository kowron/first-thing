import math, os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from o6lib import *
from shapely.geometry import Polygon, Point, box, LineString
from shapely.ops import unary_union

FID = 'przepony-miednicy'
H = 486
S = Svg(FID, H, 'Przekrój czołowy miednicy: przepona miedniczna (dźwigacz odbytu) i pod nią przepona '
                'moczowo-płciowa; część nadprzeponowa i podprzeponowa jamy miednicy')
random.seed(5)
BRZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
CX = 190


def mx(p):
    return (2 * CX - p[0], p[1])


def pd(g, tol=.06):
    return geom_d(g, tol)


def parts(g):
    return list(g.geoms) if hasattr(g, 'geoms') else [g]


def ell(cx, cy, rx, ry, rot=0, n=80):
    c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot))
    return Polygon([(cx + rx * math.cos(2 * math.pi * i / n) * c - ry * math.sin(2 * math.pi * i / n) * s,
                     cy + rx * math.cos(2 * math.pi * i / n) * s + ry * math.sin(2 * math.pi * i / n) * c)
                    for i in range(n)])


def both(g):
    """g – kształt lewej połowy; zwraca sumę z odbiciem."""
    from shapely import affinity
    return unary_union([g, affinity.scale(g, xfact=-1, yfact=1, origin=(CX, 0))])


def mirror(g):
    from shapely import affinity
    return affinity.scale(g, xfact=-1, yfact=1, origin=(CX, 0))


TOP = 44           # górny brzeg przekroju
# ===================================================================== geometria (lewa połowa rysunku)
# kość – ściana miednicy małej z gałęzią kości kulszowej u dołu
UPPER = Polygon(cr_pts([(76, TOP), (71, 78), (72, 116), (80, 144), (92, 156), (102, 154), (106, 136), (107, 100),
                        (106, TOP)], 10)).buffer(0)
RAMUS = ell(96, 314, 12.5, 15.5, rot=8)
WALL = unary_union([UPPER, RAMUS])
MEMB = cr_pts([(93, 155), (90, 200), (90, 250), (93, 300)], 10)       # błona zasłonowa
OE = Polygon(cr_pts([(84, 150), (79, 190), (79, 240), (83, 285), (90, 302)], 10) + MEMB[::-1]).buffer(0).difference(WALL)
# mięsień na wewnętrznej powierzchni ściany (tło, bez podpisu)
OI = Polygon(cr_pts([(107, 60), (117, 96), (121.5, 150), (118.5, 215), (112.5, 270), (107, 302), (104, 312)], 10) +
             MEMB[::-1] + [(100, 150), (106, 120), (107, 60)]).buffer(0).difference(WALL)
FASCIA = cr_pts([(107, 60), (117, 96), (121.5, 150), (118.5, 215), (112.5, 270), (107, 302), (105.5, 312)], 10)
ARC = (121.4, 178)       # łuk ścięgnisty dźwigacza
# dźwigacz odbytu: od łuku ścięgnistego skośnie w dół do ramienia dźwigacza
LEV_AX = cr_pts([(ARC[0] - 1, ARC[1] - 3), (138, 208), (155, 246), (168, 280), (177.5, 303)], 12)
lev, LEV_L, LEV_R, _, _ = vtube(LEV_AX, lambda s, t: 11.5 - 4.2 * t ** 2, 1.0)
LEV = unary_union([lev, Point(LEV_AX[-1]).buffer(3.2), Point(LEV_AX[0]).buffer(4.6)]).buffer(1).buffer(-1)
# przepona moczowo-płciowa
UG_T, UG_B = 314, 334
UG = Polygon(cr_pts([(104, UG_T + 1), (150, UG_T - 1), (CX, UG_T - 1.5)], 8) +
             [mx(p) for p in cr_pts([(CX, UG_T - 1.5), (150, UG_T - 1), (104, UG_T + 1)], 8)][1:] +
             [mx(p) for p in cr_pts([(104, UG_B - 2), (150, UG_B), (CX, UG_B + .5)], 8)][1:] +
             cr_pts([(CX, UG_B + .5), (150, UG_B), (104, UG_B - 2)], 8)[1:]).buffer(0)
UG = UG.difference(both(WALL))
# cewka moczowa
UR_W = 8.5
URETHRA = LineString([(CX, 214), (CX, 392)]).buffer(UR_W / 2, cap_style=2)
# pęcherz moczowy
BLAD = Polygon(cr_pts([(CX, 94), (215, 97), (236, 114), (244, 142), (238, 174), (220, 196), (203, 208), (CX, 214),
                       (177, 208), (160, 196), (142, 174), (136, 142), (144, 114), (165, 97), (CX, 94)], 10)).buffer(0)
# skóra krocza
SKIN_L = cr_pts([(82, 346), (110, 356), (150, 367), (CX, 371)], 10)
SKIN = SKIN_L + [mx(p) for p in SKIN_L[::-1]][1:]

# ===================================================================== defs
g_cav = S.lingrad('cav', 0, TOP - 6, 0, 120, [(0, 'soft2', 0), (1, 'soft2', .75)], units='userSpaceOnUse')
g_bone = S.lingrad('bone', 0, 0, 1, 0, [(0, 'yel', .22), (.35, 'bone', 1), (1, 'bone', 1)])
g_boneR = S.lingrad('boneR', 1, 0, 0, 0, [(0, 'yel', .22), (.35, 'bone', 1), (1, 'bone', 1)])
g_fat = S.lingrad('fat', 0, 180, 0, 330, [(0, 'soft3', .75), (1, 'soft3', 1)], units='userSpaceOnUse')
g_bl = S.radgrad('bl', .42, .35, .7, [(0, 'soft3', .45), (1, 'soft3', 1)])
g_lev = S.lingrad('lev', 0, 0, 1, 0, [(0, 'musc', 1), (.55, 'musc', .82), (1, 'musc', .62)])
g_levR = S.lingrad('levR', 1, 0, 0, 0, [(0, 'musc', 1), (.55, 'musc', .82), (1, 'musc', .62)])

# ===================================================================== strefy
CAV_L = Polygon([(105, TOP)] + FASCIA[2:] + [(104, UG_T + 1)] + [(CX, UG_T + 1)] + [(CX, TOP)]).buffer(0)
CAV = both(CAV_L)
fossa_raw = Polygon(FASCIA + [(104, UG_T)] + [(150, UG_T - 1)] + [(180, UG_T - 1.5)] + LEV_AX[::-1]).buffer(0)
FOSSA_L = fossa_raw.intersection(CAV_L).difference(LEV).difference(UG)
FOSSA = both(FOSSA_L)
SUPRA = CAV.difference(FOSSA.buffer(.01)).difference(both(LEV)).difference(UG).difference(both(OI))
SUPRA = SUPRA.difference(box(0, UG_T - 1, 380, 400))
# podściółka podskórna (pod przeponą moczowo-płciową)
SUBQ = Polygon([(84, 322), (104, UG_B - 2), (150, UG_B), (CX, UG_B + .5), (230, UG_B), (276, UG_B - 2), (296, 322)] +
               SKIN[::-1]).buffer(0)
SUBQ = SUBQ.difference(both(WALL))

# tło części nadprzeponowej
S.path(pd(SUPRA), fill=g_cav)
# tkanka podskórna
S.path(pd(SUBQ), fill='soft')
lob2 = []
for k in range(900):
    x, y = random.uniform(84, 296), random.uniform(334, 372)
    if SUBQ.buffer(-2.6).contains(Point(x, y)) and abs(x - CX) > 9 and all(math.hypot(x - a, y - b) > 6.4 for a, b in lob2):
        lob2.append((x, y))
for x, y in lob2:
    S.path(pd(ell(x, y, random.uniform(2.6, 3.3), random.uniform(2.2, 2.8), rot=random.uniform(0, 180), n=20)),
           fill='bg', fop=.45, stroke='yel', sw=.7, sop=.38)
# doły kulszowo-odbytnicze – tłuszcz
S.path(pd(FOSSA), fill=g_fat)
lob = []
for k in range(1500):
    x, y = random.uniform(104, 276), random.uniform(180, 318)
    if FOSSA.buffer(-3.2).contains(Point(x, y)) and all(math.hypot(x - a, y - b) > 7.2 for a, b in lob):
        lob.append((x, y))
for x, y in lob:
    S.path(pd(ell(x, y, random.uniform(3, 3.8), random.uniform(2.6, 3.3), rot=random.uniform(0, 180), n=24)),
           fill='bg', fop=.35, stroke='yel', sw=.8, sop=.6)

# cień pod dźwigaczem (na tłuszczu dołu)
S.path(pd(FOSSA.intersection(both(LEV).buffer(7)).difference(both(LEV))), fill='cc', fop=.06)
S.path(pd(FOSSA.intersection(both(LEV).buffer(3.5)).difference(both(LEV))), fill='cc', fop=.05)
# ===================================================================== ściany miednicy
for side in ('L', 'R'):
    W = WALL if side == 'L' else mirror(WALL)
    O = OI if side == 'L' else mirror(OI)
    S.path(pd(O), fill='musc', fop=.2)
    # pasma mięśnia (tło)
    fl = []
    for yy in range(70, 312, 8):
        ln = LineString([(70, yy - 6), (130, yy + 6)] if side == 'L' else [(310, yy - 6), (250, yy + 6)])
        for sgm in parts(ln.intersection(O.buffer(-1.2))):
            if sgm.length > 2:
                c = list(sgm.coords)
                fl.append('M%s %sL%s %s' % (f(c[0][0]), f(c[0][1]), f(c[-1][0]), f(c[-1][1])))
    S.path(''.join(fl), stroke='musc', sw=.7, sop=.38)
    S.path(pd(O), stroke='cc', sw=.9, sop=.35)
    E = OE if side == 'L' else mirror(OE)
    S.path(pd(E), fill='musc', fop=.16, stroke='cc', sw=.8, sop=.3)
    mb = MEMB if side == 'L' else [mx(p) for p in MEMB]
    S.path(polyline(mb), stroke='cc', sw=1.5, sop=.75)
    S.path(pd(W), fill=g_bone if side == 'L' else g_boneR, stroke='cc', sw=1.8)
    # beleczki kości gąbczastej
    tb = []
    for k in range(90):
        x, y = random.uniform(70, 112), random.uniform(TOP + 4, 330)
        if side == 'R':
            x = 2 * CX - x
        if W.buffer(-3.5).contains(Point(x, y)):
            tb.append('M%s %sl%s %s' % (f(x), f(y), f(random.uniform(-2.5, 2.5)), f(random.uniform(-2.5, 2.5))))
    S.path(''.join(tb), stroke='yel', sw=.8, sop=.35)
    S.path(pd(W.difference(W.buffer(-2.8))), fill='yel', fop=.22)
    fas = FASCIA if side == 'L' else [mx(p) for p in FASCIA]
    S.path(polyline(fas), stroke='oth', sw=1.6)

# górne cięcie przekroju
for xa, xb in ((76, 106), (274, 304)):
    S.path('M%s %sL%s %s' % (f(xa), f(TOP), f(xb), f(TOP)), stroke='cc', sw=1.8)

# wrota dźwigacza – szczelina między ramionami dźwigaczy
S.path(pd(ell(CX, 305, 16, 7.5)), fill='hi', fop=.95)
# ===================================================================== pęcherz i cewka
S.path(pd(BLAD), fill='musc', fop=.45, stroke='cc', sw=1.8)
BL_LUM = BLAD.buffer(-7)
S.path(pd(BL_LUM), fill=g_bl, stroke='cc', sw=1, sop=.6)
S.path(pd(URETHRA.intersection(box(0, 205, 380, 376))), fill='musc', fop=.5, stroke='cc', sw=1.5)
S.path('M%s %sL%s %s' % (f(CX), f(208), f(CX), f(374)), stroke='yel', sw=2.2, sop=.8)

# ===================================================================== przepona moczowo-płciowa
S.path(pd(UG), fill='musc', fop=.62)
fib = []
for yy in (UG_T + 3.5, UG_T + 7.5, UG_T + 11.5, UG_T + 15):
    for sgm in parts(LineString([(96, yy), (284, yy)]).intersection(UG.buffer(-1).difference(
            ell(CX, (UG_T + UG_B) / 2, 17, 11)))):
        if sgm.length > 2:
            c = list(sgm.coords)
            fib.append('M%s %sL%s %s' % (f(c[0][0]), f(c[0][1]), f(c[-1][0]), f(c[-1][1])))
S.path(''.join(fib), stroke='bg', sw=.9, sop=.55)
# zwieracz cewki – okrężne wiązki wokół cewki
SPH = ell(CX, (UG_T + UG_B) / 2, 16.5, 10.5).intersection(UG.buffer(2))
S.path(pd(SPH), fill='musc', fop=.9, stroke='cc', sw=1.1)
for r in (11, 14):
    S.path(pd(ell(CX, (UG_T + UG_B) / 2, r, r * .6).exterior.buffer(.01)), stroke='bg', sw=.8, sop=.6)
S.path(pd(URETHRA.intersection(box(0, UG_T - 4, 380, UG_B + 4))), fill='musc', fop=.5)
for xx in (CX - UR_W / 2, CX + UR_W / 2):
    S.path('M%s %sL%s %s' % (f(xx), f(UG_T - 4), f(xx), f(UG_B + 4)), stroke='cc', sw=1.3)
S.path('M%s %sL%s %s' % (f(CX), f(UG_T - 4), f(CX), f(UG_B + 4)), stroke='yel', sw=2.2, sop=.8)
# powięzie górna i dolna
for yy, lst in ((UG_T, [(104, UG_T + 1), (150, UG_T - 1), (CX, UG_T - 1.5)]),
                (UG_B, [(104, UG_B - 2), (150, UG_B), (CX, UG_B + .5)])):
    pts = cr_pts(lst, 8)
    fl_ = LineString(pts + [mx(p) for p in pts[::-1]][1:]).difference(URETHRA.buffer(.3))
    S.path(''.join(polyline(list(g.coords)) for g in parts(fl_)), stroke='cc', sw=1.5)

# ===================================================================== dźwigacz odbytu
for side in ('L', 'R'):
    Lg = LEV if side == 'L' else mirror(LEV)
    S.path(pd(Lg), fill='soft')
    S.path(pd(Lg), fill=g_lev if side == 'L' else g_levR, stroke='cc', sw=1.8)
    fl = []
    for off in (-2.6, 0, 2.6):
        pts = offset_poly(LEV_AX, off)
        if side == 'R':
            pts = [mx(p) for p in pts]
        ls = LineString(pts).intersection(Lg.buffer(-1.3))
        for sgm in parts(ls):
            if sgm.length > 4:
                fl.append(polyline(list(sgm.coords)))
    S.path(''.join(fl), stroke='bg', sw=.8, sop=.55)
    a = ARC if side == 'L' else mx(ARC)
    S.path(pd(ell(a[0] + (1 if side == 'L' else -1), a[1] - 2, 3.4, 5.6, rot=-14 if side == 'L' else 14)), fill='oth',
           stroke='cc', sw=1.1)

# skóra
S.path(polyline(SKIN), stroke='cc', sw=1.8)
S.path(pd(ell(CX, 376, 3, 2)), fill='cc')

# ===================================================================== napisy
XL, XR = 8, 372


def lab(x, y, name, sub=None, anchor='start', lead=None):
    S.label(x, y, name, sub, anchor=anchor)
    if lead:
        S.leader(lead)


S.text(CX, 16, [('przekrój czołowy, widok od przodu', 11.5, 500, .78)], anchor='middle')
S.text(CX, 62, [('część nadprzeponowa', 12.5, 700)], anchor='middle')
S.text(CX, 76, [('narządy miednicy małej', 11.5, 500, .8)], anchor='middle')
S.text(CX, 150, ['pęcherz', 'moczowy'], size=12.5, weight=650, anchor='middle', halo=False)

lab(XL, 98, ['powięź', 'zasłonowa'], lead=[(56, 94), (76, 94), (119.5, 128)])
lab(XL, 156, ['łuk', 'ścięgnisty', 'dźwigacza', 'odbytu'], lead=[(32, 152), (70, 152), (117.5, 177)])
lab(XL, 238, ['dół', 'kulszowo-', '-odbytniczy'], lead=[(33, 234), (70, 234), (128, 258)])
lab(XL, 300, ['gałąź kości', 'kulszowej'], lead=[(70, 296), (88, 306)])
lab(XL, 352, ['podściółka', 'tłuszczowa', 'podskórna'], lead=[(73, 348), (122, 350)])

lab(XR, 62, ['ściana', 'miednicy', 'małej'], anchor='end', lead=[(322, 58), (293, 86)])
lab(XR, 174, ['dźwigacz', 'odbytu'], ['(przepona', 'miedniczna)'], anchor='end', lead=[(314, 170), (300, 170),
                                                                                     (241, 232)])
lab(XR, 258, ['wrota', 'dźwigacza'], anchor='end', lead=[(324, 254), (300, 254), (197.6, 307)])
lab(XR, 304, ['przepona', 'moczowo-', '-płciowa'], anchor='end', lead=[(318, 300), (300, 300), (252, 322)])
lab(XR, 362, ['zwieracz', 'cewki', 'moczowej'], anchor='end', lead=[(323, 358), (300, 358), (204, 327)])
S.text(CX, 389, [('cewka moczowa', 12.5, 650)], anchor='middle')
S.leader([(CX, 377), (CX, 372)], dot=False)

# legenda – podział jamy miednicy
LY = 424
S.rect(18, LY - 10, 16, 12, rx=3, fill='soft2', fop=.9, stroke='cc', sw=.8, sop=.5)
S.text(42, LY, [('część nadprzeponowa', 12.5, 650), ('– zawiera narządy miednicy małej', 11.5, 500, .8)], lh=14)
S.rect(18, LY + 22, 16, 12, rx=3, fill='soft3', stroke='cc', sw=.8, sop=.5)
for (x, y) in ((22.5, LY + 26.5), (29.5, LY + 30)):
    S.circle(x, y, 2.4, stroke='yel', sw=.7, sop=.7)
S.text(42, LY + 32, [('część podprzeponowa', 12.5, 650), ('– bez narządów: tkanka łączna i tłuszczowa', 11.5, 500, .8)],
       lh=14)

S.save(os.path.join(BRZ, 'data/notatka/fig', FID + '.svg'))
print('ok')
