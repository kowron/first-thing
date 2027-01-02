import math, os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from o6lib import *
from shapely.geometry import Polygon, Point, box, LineString
from shapely.ops import unary_union

FID = 'srom'
H = 540
S = Svg(FID, H, 'Srom niewieści w widoku od dołu: po prawej stronie ciała powierzchnia, po lewej warstwa głębsza '
                '(odnoga łechtaczki, opuszka przedsionka, gruczoł przedsionkowy większy)')
random.seed(11)
BRZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
CX = 190


def mx(p):
    return (2 * CX - p[0], p[1])


def sym_closed(left_pts, n=14):
    L = cr_pts(left_pts, n)
    R = [mx(p) for p in L[::-1]]
    return Polygon(L + R[1:-1]).buffer(0)


def pd(g, tol=.06):
    return geom_d(g, tol)


def ell(cx, cy, rx, ry, rot=0, n=96):
    pts = [(rx * math.cos(2 * math.pi * i / n), ry * math.sin(2 * math.pi * i / n)) for i in range(n)]
    c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot))
    return Polygon([(cx + x * c - y * s, cy + x * s + y * c) for x, y in pts])


def parts(g):
    return list(g.geoms) if hasattr(g, 'geoms') else [g]


# ===================================================================== geometria
OUT_L = [(CX, 38), (130, 38), (92, 34), (104, 58), (117, 92), (130, 128), (136, 152), (134, 180), (129, 230),
         (128, 275), (131, 318), (139, 351), (152, 375), (170, 390), (CX, 395)]
OUTER = sym_closed(OUT_L)
CLEFT_L = [(CX, 139.5), (182, 141), (172, 150), (163, 172), (156, 220), (153, 280), (155, 334), (165, 366), (CX, 386)]
CLEFT = sym_closed(CLEFT_L)
LMO = [(177, 191), (169, 199), (163, 218), (159, 258), (159, 298), (162, 334), (171, 358), (CX, 371)]
LMI = [(186.5, 198), (180, 208), (175, 232), (173, 270), (172, 306), (174, 336), (181, 356), (CX, 364)]
VEST = sym_closed(LMI)


def frill(pts, amp=1.2, waves=12):
    d = resample(cr_pts(pts, 10), 1.0)
    N = normals(d)
    n = len(d)
    out = []
    for i, (p, nn) in enumerate(zip(d, N)):
        t = i / (n - 1)
        a = amp * math.sin(t * math.pi * waves) * math.sin(t * math.pi) ** .5
        out.append((p[0] + nn[0] * a, p[1] + nn[1] * a))
    return out


def labium_minus(side):
    o = frill(LMO)
    i = cr_pts(LMI, 10)
    if side == 'R':
        o, i = [mx(p) for p in o], [mx(p) for p in i]
    return Polygon(o + i[::-1]).buffer(0)


LM_L, LM_R = labium_minus('L'), labium_minus('R')
# napletek – fałd w kształcie kapturka nad żołędzią
hood_out = cr_pts([(175.5, 194), (173, 179), (177, 165), (183.5, 157.3), (CX, 155.6)], 10)
hood_in = cr_pts([(181, 193), (181.6, 188.6), (184.6, 185.4), (CX, 184.2)], 10)
HOOD = Polygon(hood_out + [mx(p) for p in hood_out[::-1]][1:] + [mx(p) for p in hood_in] +
               hood_in[::-1][1:]).buffer(0)
GLANS = ell(CX, 187, 5.6, 5.4)
PAPILLA = ell(CX, 252, 7.2, 6.2)
OST = ell(CX, 306, 15.5, 38)
HYM_OPEN = ell(CX, 293.5, 10.4, 25)
DUCT_OPEN = (203.6, 335)

# ---- okno głębokie (lewa strona ciała) ----
RAMUS_AX = cr_pts([(192, 132), (212, 144), (233, 164), (249, 197), (258, 240), (264, 290), (270, 340),
                   (277, 378)], 12)
ramus, RAL, RAR, _, _ = vtube(RAMUS_AX, lambda s, t: 14 + 3 * t, 1.0)
TUBER = ell(283, 389, 12.5, 17, rot=-14)
BONE = unary_union([ramus, TUBER]).buffer(2).buffer(-2)
WIN = Polygon(cr_pts([(197, 152), (210, 141), (230, 146), (250, 162), (264, 190), (273, 236), (279, 288),
                      (285, 336), (296, 372), (300, 398), (290, 409), (262, 404), (230, 398), (204, 393),
                      (196, 380), (196, 300), (196, 220), (197, 152)], 8)).buffer(0)
CRUS_AX = cr_pts([(CX, 149), (204, 153.5), (219, 164), (232, 182), (241, 205), (246, 230)], 12)
crus, _, _, _, _ = vtube(CRUS_AX, lambda s, t: 11 - 5.5 * t ** 1.3, 1.0)
CRUS = crus.buffer(.6).buffer(-.6)
CRUS_STUB = Polygon()
BODY = LineString([(CX, 150), (CX, 174)]).buffer(5.2)
BULB_AX = cr_pts([(222, 226), (228, 258), (233, 292), (236, 322), (236, 344)], 12)
bulb, _, _, _, _ = vtube(BULB_AX, lambda s, t: 1.5 + 24 * math.sin(min(1, t * 1.1) * math.pi * .6) ** 1.1, 1.0)
BULB = unary_union([bulb, ell(236.5, 340, 12, 10.5)]).buffer(1.5).buffer(-1.5)
CONN_AX = cr_pts([(222, 228), (215, 214), (205, 202), (195, 194)], 10)
GL = ell(246, 358, 12.5, 8.3, rot=-24)
DUCT = cr_pts([(236, 362), (224, 355), (212, 346), DUCT_OPEN], 10)

# ===================================================================== defs
g_bg = S.radgrad('bg', .5, .5, .5, [(0, 'soft', .75), (.62, 'soft', .5), (1, 'soft', 0)])
g_mons = S.radgrad('mons', .5, .3, .62, [(0, 'bg', .55), (.55, 'bg', 0), (1, 'musc', .08)])
g_monsfill = S.radgrad('mf', CX, 150, 112, [(0, 'soft', 1), (.66, 'soft', 1), (1, 'soft', 0)], units='userSpaceOnUse')
g_crest = S.radgrad('crest', .5, .5, .5, [(0, 'bg', .55), (1, 'bg', 0)])
g_lab = S.lingrad('lab', 127, 0, 157, 0, [(0, 'musc', .26), (.3, 'musc', .05), (.48, 'bg', .35), (.7, 'musc', .06),
                                          (1, 'musc', .3)], units='userSpaceOnUse')
g_gl = S.radgrad('gl', .38, .35, .75, [(0, 'soft3', 1), (1, 'yel', .55)])
g_bulb = S.radgrad('bu', .4, .38, .8, [(0, 'soft4', 1), (.7, 'soft4', 1), (1, 'ven', .45)])
g_crus = S.lingrad('cr', 0, 0, 1, 1, [(0, 'mix', .28), (1, 'mix', .62)])
g_bone = S.lingrad('bo', 0, 0, 1, 0, [(0, 'bone', 1), (.6, 'bone', 1), (1, 'yel', .3)])
g_open = S.radgrad('op', .5, .3, .8, [(0, 'musc', .9), (.7, 'cc', .55), (1, 'cc', .78)])
g_vest = S.radgrad('ve', .5, .45, .7, [(0, 'bg', .5), (1, 'bg', 0)])

# ===================================================================== tło
REGION = Polygon(cr_pts([(CX, 22), (96, 26), (40, 90), (30, 230), (46, 380), (96, 470), (CX, 520), (284, 470),
                         (334, 380), (350, 230), (340, 90), (284, 26), (CX, 22)], 10)).buffer(0)
S.path(pd(REGION), fill=g_bg)
# pośladki
S.path(smooth([(CX, 482), (CX, 506), (CX, 522)]), stroke='cc', sw=1.3, sop=.4)
for side in (1, -1):
    S.path(smooth([(CX - side * 14, 490), (CX - side * 46, 496), (CX - side * 86, 484), (CX - side * 116, 456)]),
           stroke='cc', sw=1.1, sop=.2)

# ===================================================================== wzgórek + wargi większe
VIS = OUTER.difference(WIN.difference(box(0, 0, 380, 150)))
S.path(pd(VIS.intersection(box(0, 0, 380, 151))), fill=g_monsfill)
S.path(pd(VIS.difference(box(0, 0, 380, 150))), fill='soft')
S.path(pd(VIS.intersection(Point(CX, 150).buffer(100))), fill=g_mons)
# warga większa jako wałek: jaśniejszy grzbiet, ciemniej przy bruździe
S.path(pd(ell(141.5, 262, 7.5, 108)), fill=g_crest)
S.path(pd(VIS.difference(OUTER.buffer(-7)).difference(box(0, 0, 380, 150))), fill='musc', fop=.1)
# cień przy szparze i przy bruzdach
for g, op in ((VIS.intersection(CLEFT.buffer(8)).difference(CLEFT), .16), (VIS.intersection(CLEFT.buffer(4)).difference(CLEFT), .14)):
    S.path(pd(g), fill='musc', fop=op)
rim = VIS.difference(OUTER.buffer(-5)).intersection(box(0, 120, 380, 420))
S.path(pd(rim), fill='cc', fop=.05)
# przejście wzgórka w wargi większe – miękkie fałdy
for side in (1, -1):
    S.path(smooth([(CX - side * 12, 145), (CX - side * 26, 137), (CX - side * 46, 134)]), stroke='cc', sw=1, sop=.2)
# owłosienie (wzgórek gęsto, wargi większe od zewnątrz rzadziej)
hz1 = OUTER.intersection(box(0, 58, 380, 140)).intersection(Point(CX, 150).buffer(92)).difference(
    CLEFT.buffer(12)).buffer(-2.5)
hz2 = OUTER.difference(CLEFT.buffer(10)).buffer(-3).intersection(box(0, 140, 380, 345)).difference(WIN.buffer(3))
hs = []
for k in range(2600):
    x, y = random.uniform(112, 268), random.uniform(52, 350)
    p = Point(x, y)
    if hz1.contains(p):
        keep = .42
    elif hz2.contains(p):
        keep = .16
    else:
        continue
    if random.random() > keep:
        continue
    ang = math.radians(90 + (x - CX) * .5 + random.uniform(-22, 22))
    ln = random.uniform(3.2, 5.0)
    x2, y2 = x + ln * math.cos(ang), y + ln * math.sin(ang)
    hs.append('M%s %sQ%s %s %s %s' % (f(x), f(y), f((x + x2) / 2 + random.uniform(-1.3, 1.3)), f((y + y2) / 2),
                                      f(x2), f(y2)))
S.path(''.join(hs), stroke='cc', sw=.7, sop=.2)
# światło na grzbiecie lewej wargi większej


# ===================================================================== okno głębokie
S.path(pd(WIN), fill='soft3', fop=.5)
fat = []
for k in range(160):
    x, y = random.uniform(236, 300), random.uniform(150, 404)
    p = Point(x, y)
    if WIN.buffer(-3.5).contains(p) and not BONE.buffer(2.5).contains(p) and \
            Point(x, y).distance(LineString(RAMUS_AX)) > 4 and x > 200:
        # tylko na zewnątrz od gałęzi
        ax = min(RAMUS_AX, key=lambda q: abs(q[1] - y))
        if x > ax[0] + 8:
            fat.append((x, y))
for x, y in fat:
    S.circle(x, y, random.uniform(2, 3), stroke='yel', sw=.7, sop=.5)
UGD_RAW = Polygon(cr_pts([(197, 190), (214, 178), (234, 184), (248, 204), (256, 240), (261, 290), (267, 340),
                          (273, 376), (276, 398), (240, 397), (205, 392), (196, 378), (196, 300), (196, 230),
                          (197, 190)], 8)).buffer(0)
UGD = UGD_RAW.intersection(WIN).difference(BONE)
S.path(pd(UGD), fill='soft')
S.path(pd(UGD), fill='musc', fop=.34)
fib = []
for yy in range(184, 402, 6):
    seg = LineString([(186, yy), (290, yy + 7)]).intersection(UGD.buffer(-1.2))
    for s in parts(seg):
        if s.length > 3:
            c = list(s.coords)
            fib.append('M%s %sL%s %s' % (f(c[0][0]), f(c[0][1]), f(c[-1][0]), f(c[-1][1])))
S.path(''.join(fib), stroke='musc', sw=.9, sop=.6)
# kość
S.path(pd(BONE.intersection(WIN)), fill=g_bone, stroke='cc', sw=1.6)
S.path(polyline(RAMUS_AX[20:-14]), stroke='cc', sw=.8, sop=.22)
# brzeg cięcia + obrys usuniętej wargi większej
S.path(pd(WIN), stroke='cc', sw=1.2, sop=.5, dash='4 3')
S.path(polyline([mx(p) for p in cr_pts(OUT_L[7:-1], 12)]), stroke='cc', sw=1.1, sop=.55, dash='1.4 2.8')

# ciała jamiste: trzon (pod skórą – przerywany), odnoga w oknie
S.path(pd(CRUS.intersection(WIN)), fill='soft')
S.path(pd(CRUS.intersection(WIN)), fill=g_crus, stroke='cc', sw=1.7)
lac = []
for k in range(400):
    x, y = random.uniform(196, 250), random.uniform(148, 234)
    if CRUS.intersection(WIN).buffer(-2.4).contains(Point(x, y)) and all(math.hypot(x - a, y - b) > 3.6 for a, b in lac):
        lac.append((x, y))
for x, y in lac[:40]:
    S.path(pd(ell(x, y, 1.5, 1.05, rot=random.uniform(0, 180), n=16)), fill='bg', fop=.55, stroke='mix', sw=.6, sop=.7)

# gruczoł przedsionkowy większy
S.path(pd(GL), fill=g_gl, stroke='cc', sw=1.6)
lob = []
for (dx, dy) in ((-6, -1), (-1, -3), (4, -4), (6, 1), (1, 2.5), (-4, 3)):
    lob.append((246 + dx, 358 + dy))
for x, y in lob:
    S.circle(x, y, 2, stroke='yel', sw=.8, sop=.75)
S.path(polyline(DUCT), stroke='yel', sw=2.2)
# opuszka przedsionka + łącznik żylny do łechtaczki
CONN, _, _, _, _ = vtube(CONN_AX, lambda s, t: 4.4 - 1.4 * t, 1.0)
S.path(pd(CONN), fill='soft4', stroke='ven', sw=1)
S.path(pd(BULB), fill=g_bulb, stroke='cc', sw=1.7)
vn = []
inner = BULB.buffer(-1.6)
for k in range(18):
    x0 = random.uniform(-7, 7)
    y0 = random.uniform(214, 350)
    pts = []
    for j in range(6):
        yy = y0 + j * 7 - 18
        xx = 222 + (yy - 226) * .12 + x0 * math.sin((yy - 220) / 125 * math.pi) + random.uniform(-2.5, 2.5)
        pts.append((xx, yy))
    ls = LineString(cr_pts(pts, 6)).intersection(inner)
    for s in parts(ls):
        if s.length > 5:
            vn.append(polyline(list(s.coords)))
S.path(''.join(vn), stroke='ven', sw=1.25, sop=.75)

# ===================================================================== szpara sromu: wargi mniejsze, przedsionek
S.path(pd(CLEFT), fill='soft')
S.path(pd(CLEFT), fill='musc', fop=.5)
S.path(pd(CLEFT.difference(CLEFT.buffer(-4))), fill='cc', fop=.07)
# żołądź (pod brzegiem napletka)
S.path(pd(GLANS), fill='soft', stroke='cc', sw=1.4)
S.path(pd(GLANS), fill='musc', fop=.62)
S.path(pd(ell(CX - 1.9, 189.4, 1.8, 1.2)), fill='bg', fop=.55)
LMH = unary_union([LM_L.buffer(.6), LM_R.buffer(.6), HOOD.buffer(.6)]).buffer(-.6)
S.path(pd(LMH), fill='soft')
S.path(pd(LMH), fill='musc', fop=.4)
S.path(pd(LMH.difference(LMH.buffer(-2.4)).intersection(unary_union([VEST.buffer(3), GLANS.buffer(4)]))), fill='musc',
       fop=.28)
for LMx in (LM_L, LM_R):
    S.path(pd(LMx.buffer(-3.2).intersection(box(0, 215, 380, 345))), fill='bg', fop=.16)
S.path(pd(LMH), stroke='cc', sw=1.5)
# przewód pod wargą mniejszą (przerywany)
S.path(polyline([p for p in DUCT if p[0] < 222]), stroke='yel', sw=1.5, dash='2.2 2')
# przedsionek
S.path(pd(VEST), fill='soft')
S.path(pd(VEST), fill='musc', fop=.2)
S.path(pd(VEST), fill=g_vest)
S.path(pd(VEST), stroke='cc', sw=1.2, sop=.75)
S.path(pd(ell(CX, 352, 8, 4.6)), fill='musc', fop=.22)       # dół przedsionka
# ujście pochwy + błona dziewicza
S.path(pd(OST), fill='musc', fop=.5, stroke='cc', sw=1.2)
HYM = OST.buffer(-1.3).difference(HYM_OPEN)
S.path(pd(HYM), fill='soft')
S.path(pd(HYM), fill='musc', fop=.3, stroke='cc', sw=1, sop=.7)
S.path(pd(HYM_OPEN), fill=g_open, stroke='cc', sw=1.5)
S.path(smooth([(184, 278), (183, 290), (184.5, 304)]), stroke='bg', sw=1.4, sop=.35)
for x in (2 * CX - DUCT_OPEN[0], DUCT_OPEN[0]):
    S.circle(x, DUCT_OPEN[1], 1.5, fill='cc', op=.9)
# brodawka + ujście cewki
S.path(pd(PAPILLA), fill='soft', stroke='cc', sw=1.1)
S.path(pd(PAPILLA), fill='musc', fop=.32)
S.path('M%s %sC%s %s %s %s %s %s' % (f(CX), f(248.5), f(CX - 1.7), f(251), f(CX + 1.7), f(253), f(CX), f(255.5)),
       stroke='cc', sw=2)
# wędzidełko łechtaczki (ramiona przyśrodkowe)
for side in (1, -1):
    S.path(smooth([(CX - side * 4.6, 201), (CX - side * 2.4, 196.5), (CX - side * .5, 192.3)]), stroke='cc', sw=1.1,
           sop=.8)
# fałdka na napletku
S.path(smooth([(179.5, 173), (CX, 166), (200.5, 173)]), stroke='cc', sw=.9, sop=.4)
# trzon łechtaczki i początek prawej odnogi – pod skórą (zarys przerywany)
S.path(pd(unary_union([BODY, CRUS_STUB]).difference(WIN)), fill='mix', fop=.13, stroke='cc', sw=1.1, sop=.6,
       dash='2.6 2.2')
# spoidła warg
S.path(smooth([(183, 142.5), (CX, 139.8), (197, 142.5)]), stroke='cc', sw=1.4, sop=.8)
S.path(smooth([(177, 381), (CX, 386.5), (203, 381)]), stroke='cc', sw=1.4, sop=.8)
# kontury
S.path(pd(CLEFT), stroke='cc', sw=1.8)
crease = cr_pts(OUT_L[2:-1], 12)
crease_r = [mx(p) for p in cr_pts(OUT_L[2:8], 12)]
for cr in (crease, crease_r):
    for a, b, o, w in ((14, 22, .18, 1.2), (21, 29, .32, 1.3), (28, 36, .5, 1.5), (35, 43, .75, 1.8)):
        S.path(polyline(cr[a:b]), stroke='cc', sw=w, sop=o)
    S.path(polyline(cr[42:]), stroke='cc', sw=2)
S.path(smooth([(116, 59), (CX, 57), (264, 59)]), stroke='cc', sw=1, sop=.32, dash='2 2.5')

# ===================================================================== krocze i odbyt
AY = 468
for k in range(16):
    a = 2 * math.pi * k / 16
    S.path('M%s %sL%s %s' % (f(CX + 4.5 * math.cos(a)), f(AY + 4.2 * math.sin(a)), f(CX + 12.5 * math.cos(a)),
                             f(AY + 11.5 * math.sin(a))), stroke='cc', sw=.85, sop=.38)
S.path(pd(ell(CX, AY, 13.5, 12.5)), fill='musc', fop=.12, stroke='cc', sw=.9, sop=.35)
S.path(pd(ell(CX, AY, 4.8, 4.2)), fill='musc', fop=.75, stroke='cc', sw=1.4)
# wymiar krocza
KX = 172
S.path('M%s %sL%s %s' % (f(KX), f(390), f(KX), f(454)), stroke='cc', sw=1, sop=.7)
for yy in (390, 454):
    S.path('M%s %sL%s %s' % (f(KX - 4), f(yy), f(KX + 4), f(yy)), stroke='cc', sw=1, sop=.7)
S.text(KX - 7, 419, [('krocze', 12.5, 650), ('ok. 2,5 cm', 11.5, 500, .8)], anchor='end')

# ===================================================================== napisy
XL, XR = 8, 372


def lab(x, y, name, sub=None, anchor='start', lead=None):
    S.label(x, y, name, sub, anchor=anchor)
    if lead:
        S.leader(lead)


S.text(CX, 14, [('widok od dołu, przód ku górze', 11.5, 500, .78)], anchor='middle')
S.text(XL, 30, [('powierzchnia', 12.5, 700), ('strona prawa ciała', 11.5, 500, .75)])
S.text(XR, 30, [('warstwa głębsza', 12.5, 700), ('strona lewa ciała, bez wargi', 11.5, 500, .75),
                ('większej i mięśni', 11.5, 500, .75)], anchor='end')

# lewa kolumna
lab(XL, 98, 'wzgórek łonowy', lead=[(97, 94), (150, 102)])
lab(XL, 126, ['bruzda', 'płciowo-udowa'], lead=[(53, 122), (100, 122), (130, 168)])
lab(XL, 166, 'napletek łechtaczki', lead=[(114, 162), (150, 162), (176.5, 175)])
lab(XL, 188, 'żołądź łechtaczki', lead=[(107, 184), (150, 184), (186, 188)])
lab(XL, 210, ['wędzidełko', 'łechtaczki'], lead=[(76, 206), (150, 206), (188.8, 197)])
lab(XL, 248, 'przedsionek pochwy', lead=[(118, 244), (150, 244), (182, 228)])
lab(XL, 272, ['ujście cewki', 'moczowej'], 'na brodawce cewkowej', lead=[(84, 268), (150, 268), (185, 254)])
lab(XL, 324, 'ujście pochwy', lead=[(90, 320), (150, 320), (186, 314)])
lab(XL, 348, 'błona dziewicza', 'półksiężycowata', lead=[(98, 344), (150, 344), (184, 340)])
lab(XL, 386, ['warga sromowa', 'mniejsza'], lead=[(97, 382), (175, 357)])
lab(XL, 426, ['warga sromowa', 'większa'], lead=[(97, 422), (153, 366)])

# prawa kolumna
lab(XR, 118, ['spoidło przednie', 'warg'], anchor='end', lead=[(280, 114), (196, 141)])
lab(XR, 162, 'trzon łechtaczki', anchor='end', lead=[(283, 158), (195, 160)])
lab(XR, 194, 'odnoga łechtaczki', anchor='end', lead=[(272, 190), (236, 186)])
lab(XR, 238, ['przepona', 'moczowo-płciowa'], anchor='end', lead=[(274, 234), (245, 262)])
lab(XR, 286, ['opuszka', 'przedsionka'], 'sploty żylne', anchor='end', lead=[(303, 282), (241, 296)])
lab(XR, 340, ['gruczoł', 'przedsionkowy', 'większy'], anchor='end', lead=[(307, 336), (256, 359)])
S.text(XR, 396, [('gałąź kości', 11.5, 500, .8), ('łonowej', 11.5, 500, .8), ('i kulszowej', 11.5, 500, .8)],
       anchor='end')
S.leader([(312, 392), (285, 380)])
lab(XR, 450, ['wędzidełko warg', 'sromowych'], anchor='end', lead=[(278, 446), (238, 446), (196, 368)])
lab(XR, 492, 'spoidło tylne warg', anchor='end', lead=[(270, 488), (238, 488), (201, 386)])
lab(166, 473, 'odbyt', anchor='end', lead=[(170, 469), (184, 468)])

S.save(os.path.join(BRZ, 'data/notatka/fig', FID + '.svg'))
print('ok')
