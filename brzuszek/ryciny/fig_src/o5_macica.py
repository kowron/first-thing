import math, os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from o5lib import *
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import unary_union
from shapely import affinity

HERE = os.path.dirname(os.path.abspath(__file__))
FID = 'macica-czesci'
rnd = random.Random(5)

S = Svg(FID, 0, 'Macica w przekroju czołowym: dno, trzon, cieśń i szyjka z odcinkiem nadpochwowym i pochwowym, '
                'jama macicy, kanał szyjki, ujścia, sklepienie pochwy oraz warstwy ściany trzonu')

UX = 184.0
Y_TOP = 42.0


def mirror(pts):
    """punkty prawej połowy (dx, y) od góry do dołu -> zamknięty kontur (prawa, potem lewa)."""
    right = [(UX + dx, y) for dx, y in pts]
    left = [(UX - dx, y) for dx, y in pts[::-1]]
    return right + left[1:-1]


# ---------------- kontur macicy ----------------
half = [(0, Y_TOP), (25, Y_TOP + 1.5), (45, Y_TOP + 8), (57, Y_TOP + 17), (62, Y_TOP + 28), (61, Y_TOP + 42),
        (57.5, Y_TOP + 57), (52, Y_TOP + 72), (46, Y_TOP + 86), (40, Y_TOP + 99), (35.5, Y_TOP + 111),
        (33, Y_TOP + 123), (33.5, Y_TOP + 136), (35, Y_TOP + 152), (35, Y_TOP + 176), (34, Y_TOP + 188),
        (31, Y_TOP + 198), (24, Y_TOP + 207), (12, Y_TOP + 212), (0, Y_TOP + 213)]
outer_pts = cr_pts(mirror(half), 8, closed=True)
UT = Polygon(outer_pts).buffer(0)

Y_OST = Y_TOP + 25          # poziom ujść macicznych jajowodów (granica dna)
Y_IS1 = Y_TOP + 108         # granica trzon / cieśń
Y_IS2 = Y_TOP + 136         # granica cieśń / szyjka
Y_VAG = Y_TOP + 186         # przyczep pochwy: odcinek nadpochwowy / pochwowy
Y_OS = Y_TOP + 213          # ujście macicy

# ---------------- jama macicy (trójkąt podstawą ku górze) i kanał szyjki ----------------
cav_pts = [(UX - 21, Y_OST), (UX - 11, Y_OST - 2.6), (UX, Y_OST - 3.2), (UX + 11, Y_OST - 2.6), (UX + 21, Y_OST),
           (UX + 13, Y_OST + 14), (UX + 8, Y_OST + 34), (UX + 4.5, Y_OST + 58), (UX + 1.8, Y_IS1 + 4),
           (UX - 1.8, Y_IS1 + 4), (UX - 4.5, Y_OST + 58), (UX - 8, Y_OST + 34), (UX - 13, Y_OST + 14)]
CAV = Polygon(cr_pts(cav_pts, 8, closed=True)).buffer(0)
# kanał cieśni (wąski) + kanał szyjki (wrzecionowaty) do ujścia
canal_ax = [(UX, Y_IS1 + 4), (UX, Y_IS2), (UX, (Y_IS2 + Y_OS) / 2), (UX, Y_OS + 3)]


def canal_w(s, t):
    # t: 0 (u góry) .. 1 (ujście)
    if t < .22:
        return 3.2
    u = (t - .22) / .78
    return 3.2 + 10.5 * math.sin(u * math.pi) ** 1.1 + 2.2 * u
CAN, _, _, can_pts, can_S = vtube(cr_pts(canal_ax, 10), canal_w, 1.0)
LUMEN = unary_union([CAV, CAN]).buffer(.6).buffer(-.6)

# błona śluzowa: trzon + cieśń (gładka) i szyjka (pofałdowana)
MUC_ALL = LUMEN.buffer(6.5).intersection(UT.buffer(-12))
MUC_C = MUC_ALL.intersection(box(0, Y_IS2, 380, 400)).difference(LUMEN)     # szyjka
MUC_B = MUC_ALL.intersection(box(0, 0, 380, Y_IS2)).difference(LUMEN)       # trzon + cieśń
MYO = UT.difference(MUC_ALL.union(LUMEN))

# ---------------- pochwa ----------------
VW = 9.0
Y_CUT = Y_OS + 64
vag_in_half = [(35, Y_VAG), (42, Y_VAG + 9), (45.5, Y_VAG + 26), (45, Y_VAG + 52), (42, Y_CUT - 20), (41.5, Y_CUT + 10)]
vag_out_half = [(35, Y_VAG - 4), (47, Y_VAG + 1), (55.5, Y_VAG + 18), (56, Y_VAG + 50), (53, Y_CUT - 20), (52.5, Y_CUT + 10)]


def side_poly(inner, outer, sgn):
    a = cr_pts([(UX + sgn * dx, y) for dx, y in inner], 8)
    b = cr_pts([(UX + sgn * dx, y) for dx, y in outer], 8)
    return Polygon(a + b[::-1]).buffer(0)


VAG_L = side_poly(vag_in_half, vag_out_half, -1).difference(UT)
VAG_R = side_poly(vag_in_half, vag_out_half, 1).difference(UT)
clip_v = box(0, 0, 380, Y_CUT)
VAG_L = VAG_L.intersection(clip_v)
VAG_R = VAG_R.intersection(clip_v)
VAG = unary_union([VAG_L, VAG_R])
vag_lumen = Polygon(cr_pts([(UX - dx, y) for dx, y in vag_in_half][::-1], 8)[::-1] +
                    cr_pts([(UX + dx, y) for dx, y in vag_in_half], 8)[::-1]).buffer(0)
vag_lumen = Polygon(cr_pts([(UX - dx, y) for dx, y in vag_in_half], 8) +
                    cr_pts([(UX + dx, y) for dx, y in vag_in_half], 8)[::-1]).buffer(0)
vag_lumen = vag_lumen.difference(UT).intersection(clip_v)

# ---------------- jajowody (krótkie odcinki) ----------------
TUBE = []
for sg in (-1, 1):
    ax = cr_pts([(UX + sg * 58, Y_OST - 1), (UX + sg * 70, Y_OST - 3), (UX + sg * 84, Y_OST - 6.5),
                 (UX + sg * 93, Y_OST - 8)], 10)
    tb, _, _, tpts, _ = vtube(ax, lambda s, t: 9.5 + 1.5 * t, 1.0)
    TUBE.append((tb.difference(UT), tpts))

# ====================================================================
# RYSOWANIE
# ====================================================================
# cień
S.add('<path transform="translate(3 4)" d="%s" style="fill:currentColor;fill-opacity:.07"/>' % geom_d(
    unary_union([UT, VAG, TUBE[0][0], TUBE[1][0]]), .05))

# pochwa – ściany i światło
S.path(geom_d(vag_lumen, .05), fill='bg')
S.path(geom_d(vag_lumen, .05), fill='soft', fop=.35)
S.lingrad('vag', 0, 0, 0, 1, [(0, 'musc', .42), (1, 'musc', .3)])
S.path(geom_d(VAG, .05), fill='bg')
S.path(geom_d(VAG, .05), fill='#' + S.id('vag'))
S.path(geom_d(VAG, .05), stroke='cc', sw=1.3, sop=.8)
# poprzeczne zmarszczki na wewnętrznej powierzchni ścian (drobne)
for sg in (-1, 1):
    for i in range(8):
        yy = Y_VAG + 34 + i * 6.6
        x_in = UX + sg * 44.5
        S.path('M%s %s q%s %s %s %s' % (f(x_in), f(yy), f(-sg * 2.4), f(1.6), f(-sg * .2), f(3.4)),
               stroke='cc', sw=.7, sop=.28)
# linia cięcia pochwy (dół)
S.path('M%s %s L%s %s' % (f(UX - 60), f(Y_CUT), f(UX + 60), f(Y_CUT)), stroke='cc', sw=1, sop=.45, dash='3 2.5')

# jajowody
for tb, tpts in TUBE:
    d = geom_d(tb, .05)
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.45, stroke='cc', sw=1.3, sop=.8)
    S.path(smooth(tpts[::6] + [tpts[-1]]), stroke='bg', sw=2.2)
    S.path(smooth(tpts[::6] + [tpts[-1]]), stroke='cc', sw=.6, sop=.35)
    # przekrój końca
    e = tpts[-1]
    S.ellipse(e[0], e[1], 2.8, 5.6, fill='musc', fop=.7, stroke='cc', sw=.9, sop=.7)
    S.ellipse(e[0], e[1], .9, 1.6, fill='bg')

# --- mięsień maciczny ---
md = geom_d(MYO, .05)
S.path(geom_d(UT, .05), fill='bg')
S.radgrad('myo', .5, .3, .8, [(0, 'musc', .38), (1, 'musc', .6)])
S.path(geom_d(UT, .05), fill='#' + S.id('myo'))
# krzyżujące się skośne pęczki (dwa układy spiralne)
S.g(S.clip('myoc', md))
for k in range(-30, 31):
    for sg in (-1, 1):
        x0 = UX + k * 7.5
        S.path('M%s %s Q%s %s %s %s' % (f(x0), f(Y_TOP - 10), f(x0 + sg * 40), f(Y_TOP + 100), f(x0 + sg * 30),
                                         f(Y_OS + 10)), stroke='cc', sw=.5, sop=.11)
S.eg()
# warstwa naczyniowa – przekroje naczyń wzdłuż środka grubości ściany trzonu
vessels = []
for yy in [Y_TOP + 6 + i * 2 for i in range(int((Y_IS1 - Y_TOP - 6) / 2))]:
    pass
outer_line = UT.exterior
muc_line = MUC_ALL.buffer(.01)
mid_pts = []
for pt in resample(list(UT.buffer(-3).exterior.coords), 1.0):
    if pt[1] > Y_IS1 - 6:
        continue
    P = Point(pt)
    d_in = P.distance(MUC_ALL)
    # punkt w połowie między powierzchnią a błoną śluzową
    q = MUC_ALL.boundary.interpolate(MUC_ALL.boundary.project(P))
    mid_pts.append(((pt[0] + q.x) / 2, (pt[1] + q.y) / 2))
mp = resample(sorted(mid_pts, key=lambda p: math.atan2(p[0] - UX, -(p[1] - (Y_TOP + 60)))), 1.0)
acc = 0
last = None
k = 0
for p in mp:
    if last is None or math.hypot(p[0] - last[0], p[1] - last[1]) > 11:
        if mid_zone_ok(p) if False else True:
            c = 'art' if k % 2 == 0 else 'ven'
            vessels.append((p, c))
            k += 1
        last = p
for (x, y), c in vessels:
    r = 1.5 if c == 'art' else 1.95
    S.ellipse(x, y, r + .9, r * .8 + .9, fill='bg', fop=.8)
    S.ellipse(x, y, r, r * .8, fill=c, fop=.8 if c == 'art' else .65, stroke='cc', sw=.4, sop=.4)

# --- błona śluzowa ---
S.path(geom_d(MUC_B, .05), fill='bg')
S.path(geom_d(MUC_B, .05), fill='art', fop=.22)
S.path(geom_d(MUC_C, .05), fill='bg')
S.path(geom_d(MUC_C, .05), fill='soft', fop=.85)
S.path(geom_d(MUC_C, .05), fill='musc', fop=.18)
S.path(geom_d(MUC_ALL.difference(LUMEN), .05), stroke='cc', sw=.9, sop=.5)
# fałdy pierzaste w kanale szyjki: fałd podłużny + fałdziki boczne
S.g(S.clip('mucc', geom_d(MUC_C, .05)))
for sg in (-1, 1):
    for i in range(9):
        y0 = Y_IS2 + 6 + i * 6.4
        xb = UX + sg * (canal_w(0, (y0 - Y_IS1 - 4) / (Y_OS + 3 - Y_IS1 - 4)) / 2)
        S.path('M%s %s Q%s %s %s %s' % (f(xb), f(y0), f(xb + sg * 3.5), f(y0 - 1.5), f(xb + sg * 7.5), f(y0 - 4.5)),
               stroke='musc', sw=1.1, sop=.75)
S.eg()
# światło: jama macicy i kanał szyjki
S.path(geom_d(LUMEN, .05), fill='bg')
S.path(geom_d(LUMEN, .05), fill='soft4', fop=.85)
S.path(geom_d(LUMEN, .05), fill='mix', fop=.1)
S.path(geom_d(LUMEN, .05), stroke='cc', sw=1.0, sop=.7)
# fałd podłużny – oś kanału
S.path('M%s %s L%s %s' % (f(UX), f(Y_IS2 + 3), f(UX), f(Y_OS - 6)), stroke='musc', sw=1.3, sop=.6)
# śródścienne odcinki jajowodów do kątów jamy
for sg in (-1, 1):
    pts = cr_pts([(UX + sg * 24, Y_OST), (UX + sg * 40, Y_OST - 1.5), (UX + sg * 58, Y_OST - 1)], 8)
    S.path(smooth(pts[::4] + [pts[-1]]), stroke='soft', sw=4.4)
    S.path(smooth(pts[::4] + [pts[-1]]), stroke='cc', sw=1.6, sop=.6)
    S.path(smooth(pts[::4] + [pts[-1]]), stroke='bg', sw=.9)

# --- omacicze: w przekroju czołowym tylko na dnie; na brzegach otrzewna przechodzi w więzadło szerokie ---
ring = list(UT.buffer(1.3).exterior.coords)
seg = [p for p in ring if p[1] < Y_IS1 + 2]
# uporządkuj od lewego dołu przez dno do prawego dołu
seg.sort(key=lambda p: math.atan2(p[0] - UX, -(p[1] - (Y_TOP + 70))))
seg = [p for p in seg if p[1] < Y_OST + 4]
S.path(polyline(seg), stroke='teal', sw=2.6, sop=.9)
# kontur macicy
S.path(geom_d(UT, .05), stroke='cc', sw=1.9)
# ujście macicy – mały okrągławy otwór na końcu odcinka pochwowego
S.ellipse(UX, Y_OS - .5, 4.6, 2.2, fill='cc', fop=.75)

# granice części – linie przerywane (od lewej krawędzi narządu do marginesu)
LIM = [(Y_OST, 'dno / trzon'), (Y_IS1, None), (Y_IS2, None), (Y_VAG, None)]
for yy, _ in LIM:
    ln = LineString([(0, yy), (380, yy)]).intersection(UT)
    if ln.is_empty:
        continue
    x0, x1 = ln.bounds[0], ln.bounds[2]
    S.path('M%s %s L%s %s' % (f(x0 - 16), f(yy), f(x1 + 4), f(yy)), stroke='cc', sw=.9, sop=.42, dash='2.5 2.5')

# ramka wycinka ściany (do powiększenia poniżej)
# pionowo przez ścianę dna: od powierzchni (omacicze) do jamy macicy
WX = UX + 10
S.rect(WX - 5, Y_TOP - 4, 10, (Y_OST - 2) - (Y_TOP - 4), rx=1.5, stroke='cc', sw=1.1, dash='2.2 1.8')

# ====================================================================
# OPISY
# ====================================================================
RX0 = 280
LX1 = 106


def rlab(y, target, name, sub=None):
    S.leader([(RX0 - 4, y - 4), target])
    S.label(RX0, y, name, sub=sub)


def llab(y, target, name, sub=None):
    S.leader([(LX1 + 4, y - 4), target])
    S.label(LX1, y, name, sub=sub, anchor='end')


def mid_x(g, yy, side=1):
    ln = LineString([(UX, yy), (UX + side * 200, yy)]).intersection(g)
    segs = sorted((list(ln.geoms) if hasattr(ln, 'geoms') else [ln]), key=lambda q: abs(q.centroid.x - UX))
    q = segs[0]
    return ((q.bounds[0] + q.bounds[2]) / 2, yy)


# prawa kolumna
tpR = TUBE[1][1]
rlab(Y_OST - 20, tpR[int(len(tpR) * .6)], 'jajowód')
rlab(Y_OST + 13, (UX + 20, Y_OST + .8), ['ujście maciczne', 'jajowodu'])
rlab(Y_OST + 44, (UX + 4, Y_OST + 26), 'jama macicy')
p_om = min(seg, key=lambda q: abs(q[0] - (UX + 34)) + (0 if q[1] < Y_TOP + 20 else 99))
rlab(Y_OST - 38, p_om, 'omacicze')
rlab(Y_OST + 85, (UX + 36, Y_OST + 62), ['mięsień', 'maciczny'])
rlab(Y_OST + 116, mid_x(MUC_B, Y_OST + 68), 'błona śluzowa')
rlab(Y_IS2 + 22, (UX + 1, Y_IS2 + 22), ['kanał szyjki', 'macicy'])
rlab(Y_IS2 + 54, mid_x(MUC_C, Y_IS2 + 40), 'fałdy pierzaste')
rlab(Y_OS + 10, (UX + 3, Y_OS + .5), 'ujście macicy')

# lewa kolumna – części
llab(Y_TOP + 8, (UX - 26, Y_TOP + 12), 'dno macicy')
llab(Y_OST + 38, (UX - 46, Y_OST + 34), 'trzon macicy')
llab(Y_IS1 + 18, (UX - 32, Y_IS1 + 14), 'cieśń macicy')
llab(Y_IS2 + 14, (UX - 29, Y_IS2 + 10), 'szyjka macicy')
llab(Y_IS2 + 36, (UX - 22, Y_IS2 + 32), ['odcinek', 'nadpochwowy'])
llab(Y_VAG + 20, (UX - 20, Y_VAG + 14), ['odcinek', 'pochwowy'])
llab(Y_VAG + 56, (UX - 39.5, Y_VAG + 26), 'sklepienie pochwy')
llab(Y_CUT - 8, (UX - 49, Y_CUT - 22), 'pochwa')

# ====================================================================
# POWIĘKSZENIE: ŚCIANA TRZONU (pionowy wycinek)
# ====================================================================
PY = Y_CUT + 22
S.path('M10 %s L370 %s' % (f(PY - 8), f(PY - 8)), stroke='cc', sw=1, sop=.22)
S.text(10, PY + 10, [('Ściana trzonu w powiększeniu', 13, 700)])
S.text(10, PY + 25, [('wycinek z ramki: u góry powierzchnia, u dołu jama macicy', 11.5, 500, .78)])
Y0 = PY + 44
LAY = [('om', 7, 'teal', .85), ('nad', 30, 'musc', .5), ('nacz', 54, 'musc', .64), ('pod', 30, 'musc', .5),
       ('muc', 26, 'art', .22)]
CX0, CX1 = 36, 112
ys = {}
yy = Y0
for k, h, c, fo in LAY:
    ys[k] = (yy, yy + h)
    yy += h
YB = yy


def wavy_side(x, y0, y1, amp=1.8, ph=0):
    return [(x + amp * math.sin(t * .23 + ph), t) for t in [y0 + i * 2 for i in range(int((y1 - y0) / 2) + 1)]]


left = wavy_side(CX0, Y0, YB, 1.8, 0)
right = wavy_side(CX1, Y0, YB, 1.8, 1.3)
core = Polygon(left + right[::-1]).buffer(0)
S.add('<path transform="translate(3 4)" d="%s" style="fill:currentColor;fill-opacity:.07"/>' % geom_d(core, .05))
for k, h, c, fo in LAY:
    g = core.intersection(box(0, ys[k][0], 380, ys[k][1]))
    d = geom_d(g, .05)
    S.path(d, fill='bg')
    S.path(d, fill=c, fop=fo)
    if k == 'muc':
        pass
# pęczki mięśniowe – skośne, krzyżujące się
myo_core = core.intersection(box(0, ys['nad'][0], 380, ys['pod'][1]))
S.g(S.clip('cmyo', geom_d(myo_core, .05)))
for i in range(-12, 30):
    y0 = ys['nad'][0] + i * 6
    S.path('M%s %s L%s %s' % (f(CX0 - 3), f(y0), f(CX1 + 3), f(y0 + 22)), stroke='cc', sw=.55, sop=.17)
    S.path('M%s %s L%s %s' % (f(CX0 - 3), f(y0 + 22), f(CX1 + 3), f(y0)), stroke='cc', sw=.55, sop=.17)
S.eg()
# naczynia w warstwie naczyniowej
vy0, vy1 = ys['nacz']
VV = [(CX0 + 14, vy0 + 13, 'art'), (CX0 + 38, vy0 + 10, 'ven'), (CX0 + 56, vy0 + 22, 'art'),
      (CX0 + 24, vy0 + 30, 'ven'), (CX0 + 46, vy0 + 40, 'art'), (CX0 + 12, vy0 + 44, 'art'), (CX0 + 58, vy0 + 46, 'ven')]
for x, y, c in VV:
    r = 3.0 if c == 'art' else 3.8
    S.ellipse(x, y, r + 1.2, r * .8 + 1.2, fill='bg', fop=.85)
    S.ellipse(x, y, r, r * .8, fill=c, fop=.8 if c == 'art' else .65, stroke='cc', sw=.5, sop=.45)
    if c == 'art':
        S.ellipse(x, y, r * .35, r * .3, fill='bg', fop=.7)
# granice warstw
for k in ('nad', 'nacz', 'pod'):
    yb = ys[k][1]
    S.path('M%s %s L%s %s' % (f(CX0 + 1), f(yb), f(CX1 - 1), f(yb)), stroke='cc', sw=.8, sop=.35,
           dash='2.5 2' if k != 'pod' else None)
S.path('M%s %s L%s %s' % (f(CX0 + 1), f(ys['om'][1]), f(CX1 - 1), f(ys['om'][1])), stroke='cc', sw=.7, sop=.4)
S.path(geom_d(core, .05), stroke='cc', sw=1.3, sop=.8)
# jama pod wycinkiem
S.text((CX0 + CX1) / 2, YB + 14, [('jama macicy', 11.5, 500, .72)], anchor='middle')

# podpisy warstw (z prawej)
LXT = 132
LBL = [('om', ['omacicze'], ['błona surowicza'], 0),
       ('nad', ['warstwa nadnaczyniowa'], ['zewnętrzna'], 0),
       ('nacz', ['warstwa naczyniowa'], ['środkowa, najgrubsza'], 0),
       ('pod', ['warstwa podnaczyniowa'], ['wewnętrzna'], 0),
       ('muc', ['błona śluzowa'], ['bez tkanki podśluzowej'], 0)]
label_y = {'om': Y0 + 1, 'nad': ys['nad'][0] + 26, 'nacz': (ys['nacz'][0] + ys['nacz'][1]) / 2 + 2,
           'pod': ys['pod'][0] + 18, 'muc': ys['muc'][0] + 16}
for k, nm, sub, _ in LBL:
    cy = (ys[k][0] + ys[k][1]) / 2
    ly = label_y[k]
    S.leader([(LXT - 5, ly - 4), (CX1 - 6, cy)], r=1.8)
    S.label(LXT, ly, nm, sub=sub)
# klamra: mięsień maciczny
KX = 300
ky0, ky1 = ys['nad'][0] + 2, ys['pod'][1] - 2
S.path(bracket_v(KX, ky0, ky1, side='right', w=7), stroke='cc', sw=1.2, sop=.75)
km = (ky0 + ky1) / 2
S.label(KX + 10, km - 8, ['mięsień', 'maciczny'], sub=['1–1,5 cm'])

H = YB + 24
S.h = round(H)
S.save(os.path.join(HERE, '../../data/notatka/fig/%s.svg' % FID))
print('H', S.h, 'Y_CUT', Y_CUT, 'PY', PY)
