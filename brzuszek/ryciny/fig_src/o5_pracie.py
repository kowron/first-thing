import math, os, sys, json, subprocess, random
sys.path.insert(0, os.path.dirname(__file__))
from o5lib import *
from shapely.geometry import Polygon, LineString, Point, box, MultiPoint
from shapely.ops import unary_union
from shapely import affinity, voronoi_polygons

HERE = os.path.dirname(os.path.abspath(__file__))
FID = 'pracie-przekroj'
random.seed(7)


def measure(items):
    r = subprocess.run(['node', os.path.join(HERE, 'o5_measure.js')], input=json.dumps(items),
                       capture_output=True, text=True)
    return json.loads(r.stdout)


S = Svg(FID, 0, 'Przekrój poprzeczny trzonu prącia: osłonki, naczynia i nerwy grzbietowe, ciała jamiste '
                'z przegrodą i tętnicami głębokimi oraz ciało gąbczaste z cewką moczową')

CX, CY = 190.0, 144.0


def ellipse(cx, cy, rx, ry, rot=0, n=160):
    p = Polygon([(cx + rx * math.cos(2 * math.pi * i / n), cy + ry * math.sin(2 * math.pi * i / n)) for i in range(n)])
    return affinity.rotate(p, rot, origin=(cx, cy)) if rot else p


# ---------------- ciała jamiste ----------------
DXC = 50
ccL = ellipse(CX - DXC, CY - 2, 56, 52, rot=-9)
ccR = ellipse(CX + DXC, CY - 2, 56, 52, rot=9)
CC = unary_union([ccL, ccR]).buffer(1.5).buffer(-1.5)
ALB = 6.5                       # gruba błona biaława
SEPT = 6.0
tisL = ccL.buffer(-ALB).intersection(box(0, 0, CX - SEPT / 2, 500))
tisR = ccR.buffer(-ALB).intersection(box(CX + SEPT / 2, 0, 380, 500))
tisL = tisL.buffer(-2).buffer(2)
tisR = tisR.buffer(-2).buffer(2)

# ---------------- ciało gąbczaste ----------------
SPX, SPY = CX, CY + 60
SP = ellipse(SPX, SPY, 29, 26)
SP_ALB = 2.4
spTis = SP.buffer(-SP_ALB)
URX, URY = SPX, SPY - 4          # cewka nieco bliżej strony górnej

# ---------------- pęczek grzbietowy (pod powięzią głęboką) ----------------
topY = CC.bounds[1]
gro = min((p for p in CC.exterior.coords if abs(p[0] - CX) < 3), key=lambda p: p[1])  # dno rowka grzbietowego
VDY = gro[1] - 5.5
DORSAL = [  # (nazwa, x, r, kolor)
    ('nerw', CX - 31, 4.3, 'yel'), ('tet', CX - 17, 3.6, 'art'), ('zyla', CX, 7.0, 'ven'),
    ('tet', CX + 17, 3.6, 'art'), ('nerw', CX + 31, 4.3, 'yel')]


def dors_y(x, r):
    # położenie w rowku: dopasuj do brzegu ciał jamistych
    ln = LineString([(x, 0), (x, 400)]).intersection(CC)
    ytop = ln.bounds[1]
    return ytop - r - .8


DPOS = []
for nm, x, r, c in DORSAL:
    y = dors_y(x, r) if nm != 'zyla' else gro[1] - r + 2.5
    DPOS.append((nm, x, y, r, c))
dors_geo = unary_union([Point(x, y).buffer(r + .6) for nm, x, y, r, c in DPOS])

# ---------------- osłonki ----------------
DF_IN = unary_union([CC, SP, dors_geo]).buffer(1.2).buffer(5).buffer(-5)
DF_T = 3.4
DF = DF_IN.buffer(DF_T)
SF_T = 13
SF = unary_union([DF.buffer(SF_T), DF.convex_hull.buffer(SF_T * .45)]).buffer(22).buffer(-22)
MU_T = 3.6
MU = SF.buffer(MU_T)
SK_T = 6.2
SK = MU.buffer(SK_T)
print('SK bounds', SK.bounds)

# ---------------- rysunek ----------------
# cień
S.add('<path transform="translate(3 4.5)" d="%s" style="fill:currentColor;fill-opacity:.07"/>' % geom_d(SK, .05))
# skóra
S.radgrad('skin', .45, .3, .75, [(0, 'soft', .75), (1, 'soft', 1)])
S.path(geom_d(SK, .05), fill='bg')
S.path(geom_d(SK, .05), fill='musc', fop=.22)
# szew prącia – ciemniejsze pasmo na stronie cewkowej
skb = SK.bounds[3]
S.path('M%s %s Q%s %s %s %s' % (f(CX - 2.2), f(skb - 5.8), f(CX), f(skb + .4), f(CX + 2.2), f(skb - 5.8)),
       fill='musc', fop=.75, stroke='cc', sw=.6, sop=.5)
# osłonka mięśniowa
S.path(geom_d(MU, .05), fill='bg')
S.path(geom_d(MU, .05), fill='musc', fop=.55)
# drobne pęczki mięśniówki gładkiej
mid = MU.buffer(-MU_T / 2)
mp = resample(list(mid.exterior.coords), 4.2)
mn = normals(mp)
S.g(S.clip('mu', geom_d(MU.difference(SF), .05)))
for i, (p, (nx, ny)) in enumerate(zip(mp, mn)):
    tx, ty = -ny, nx
    S.path('M%s %s L%s %s' % (f(p[0] - tx * 1.4), f(p[1] - ty * 1.4), f(p[0] + tx * 1.4), f(p[1] + ty * 1.4)),
           stroke='bg', sw=.9, sop=.55)
S.eg()
# powięź powierzchowna (wiotka, sprężysta)
S.path(geom_d(SF, .05), fill='bg')
S.path(geom_d(SF, .05), fill='soft3', fop=.55)
S.g(S.clip('sf', geom_d(SF.difference(DF), .05)))
for k in range(2):
    ring = SF.buffer(-(4 + k * 4.5))
    rp = resample(list(ring.exterior.coords), 2.0)
    pts = []
    rn = normals(rp)
    for i, (p, (nx, ny)) in enumerate(zip(rp, rn)):
        a = 1.1 * math.sin(i * .55 + k * 1.7)
        pts.append((p[0] + nx * a, p[1] + ny * a))
    S.path(polyline(pts[::2]) + 'Z', stroke='yel', sw=.6, sop=.3)
S.eg()
# żyły grzbietowe powierzchowne (w powięzi powierzchownej)
sf_top = SF.bounds[1]
df_top_at = lambda x: LineString([(x, 0), (x, 400)]).intersection(DF).bounds[1]
SV = []
for x in (CX - 11, CX + 12):
    y = (df_top_at(x) + LineString([(x, 0), (x, 400)]).intersection(SF).bounds[1]) / 2 + .5
    SV.append((x, y))
    S.circle(x, y, 3.8, fill='bg')
    S.circle(x, y, 3.4, fill='ven', fop=.85, stroke='cc', sw=.8, sop=.6)
# powięź głęboka
S.path(geom_d(DF, .05), fill='bg')
S.path(geom_d(DF, .05), fill='oth', fop=.42)
S.path(geom_d(DF, .05), stroke='cc', sw=.8, sop=.5)
S.path(geom_d(DF_IN, .05), fill='bg')
S.path(geom_d(DF_IN, .05), fill='soft', fop=.7)
S.path(geom_d(DF_IN, .05), stroke='cc', sw=.6, sop=.35)

# --- ciała jamiste: błona biaława ---
S.path(geom_d(CC, .05), fill='bg')
S.lingrad('alb', 0, 0, 0, 1, [(0, 'bone', .55), (1, 'bone', .9)])
S.path(geom_d(CC, .05), fill='#' + S.id('alb'))
# włókna okrężne błony białawej
S.g(S.clip('albc', geom_d(CC.difference(unary_union([tisL, tisR])), .05)))
for k in range(1, 4):
    ring = CC.buffer(-k * ALB / 4)
    S.path(geom_d(ring, .3), stroke='cc', sw=.45, sop=.16)
S.eg()


def sponge(tis, rmin, rmax, seed, cname, fop_tr=.55, fop_j=.3, gap=1.15, op_r=1.2, sp=.55):
    rnd = random.Random(seed)
    b = tis.bounds
    inner_d = max(tis.buffer(0).centroid.distance(tis.exterior), 1)
    pts = []
    tries = 0
    while tries < 9000:
        tries += 1
        p = (rnd.uniform(b[0], b[2]), rnd.uniform(b[1], b[3]))
        P = Point(p)
        if not tis.contains(P):
            continue
        dd = min(1, P.distance(tis.exterior) / inner_d)
        r = rmin + (rmax - rmin) * dd ** .8
        if all(math.hypot(p[0] - q[0], p[1] - q[1]) > (r + rq) * sp for q, rq in pts):
            pts.append((p, r))
    vor = voronoi_polygons(MultiPoint([p for p, r in pts]), extend_to=tis.buffer(20))
    S.path(geom_d(tis, .05), fill='bg')
    S.path(geom_d(tis, .05), fill='musc', fop=fop_tr)
    cells = []
    for cell in vor.geoms:
        c = cell.intersection(tis)
        if c.is_empty:
            continue
        c = c.buffer(-gap).buffer(-op_r, join_style=1).buffer(op_r, join_style=1)
        if c.is_empty or c.area < 2:
            continue
        cells.append(c)
    d = ''.join(geom_d(c, .15) for c in cells)
    S.path(d, fill='bg')
    S.path(d, fill='art', fop=fop_j, stroke='cc', sw=.4, sop=.18)
    return pts


sponge(tisL, 2.6, 7.2, 3, 'L')
sponge(tisR, 2.6, 7.2, 11, 'R')
# przegroda – nieszczelna (szczeliny łączą jamki obu ciał)
sept = CC.buffer(-ALB + .01).intersection(box(CX - SEPT / 2, 0, CX + SEPT / 2, 500))
sb = sept.bounds
gaps = []
for gy in (sb[1] + (sb[3] - sb[1]) * t for t in (.3, .52, .74)):
    gaps.append(box(CX - SEPT / 2 - .5, gy - 1.6, CX + SEPT / 2 + .5, gy + 1.6))
gap_geo = unary_union(gaps).intersection(CC.buffer(-ALB - 1))
S.path(geom_d(gap_geo, .05), fill='bg')
S.path(geom_d(gap_geo, .05), fill='art', fop=.3)
# zarysy ciał jamistych
S.path(geom_d(unary_union([tisL, tisR]), .05), stroke='cc', sw=.7, sop=.35)
S.path(geom_d(CC, .05), stroke='cc', sw=1.6, sop=.9)

# tętnice głębokie
ART_D = []
for tis in (tisL, tisR):
    c = tis.centroid
    ax = c.x + (6 if c.x < CX else -6)
    ay = c.y + 1
    ART_D.append((ax, ay))
    S.circle(ax, ay, 6.6, fill='bg', fop=.9)
    S.circle(ax, ay, 4.6, fill='art', stroke='cc', sw=.9, sop=.7)
    S.circle(ax, ay, 1.7, fill='bg', fop=.8)

# --- ciało gąbczaste ---
S.path(geom_d(SP, .05), fill='bg')
S.path(geom_d(SP, .05), fill='bone', fop=.75)
sponge(spTis.difference(Point(URX, URY).buffer(10.5)), 2.6, 3.4, 21, 'S', fop_tr=.42, fop_j=.26, gap=.75, op_r=.5, sp=.75)
S.path(geom_d(SP, .05), stroke='cc', sw=1.4, sop=.85)
# cewka moczowa – ściana i szczelinowate światło z fałdami
uw = ellipse(URX, URY, 11.5, 7.5)
S.path(geom_d(uw, .05), fill='bg')
S.path(geom_d(uw, .05), fill='soft4', fop=.95, stroke='cc', sw=.9, sop=.6)
lum = []
for i in range(73):
    a = 2 * math.pi * i / 72
    rr = 1 + .32 * math.cos(5 * a) ** 2
    lum.append((URX + 7.2 * math.cos(a) * rr * .95, URY + 2.0 * math.sin(a) * rr))
S.path(polyline(lum) + 'Z', fill='cc', fop=.55, stroke='cc', sw=.6, sop=.7)

# --- pęczek grzbietowy ---
for nm, x, y, r, c in DPOS:
    S.circle(x, y, r + 1.0, fill='bg')
    if nm == 'nerw':
        S.circle(x, y, r, fill='yel', fop=.45, stroke='yel', sw=1.1)
        for dx, dy in ((-1.3, -1), (1.4, -.6), (0, 1.5)):
            S.circle(x + dx, y + dy, 1.05, fill='yel', fop=.9)
    elif nm == 'tet':
        S.circle(x, y, r, fill='art', stroke='cc', sw=.8, sop=.7)
        S.circle(x, y, 1.2, fill='bg', fop=.8)
    else:
        S.circle(x, y, r, fill='ven', fop=.9, stroke='cc', sw=.9, sop=.7)
        S.ellipse(x - 1.8, y - 2.2, 2.2, 1.3, fill='bg', fop=.35)

# zarysy osłonek
S.path(geom_d(SF, .05), stroke='cc', sw=.7, sop=.35)
S.path(geom_d(MU, .05), stroke='cc', sw=.7, sop=.4)
S.path(geom_d(SK, .05), stroke='cc', sw=2.0)
# ====================================================================
# NUMERY + LEGENDA
# ====================================================================


def hits(g, yy, x0=0, x1=380):
    ln = LineString([(x0, yy), (x1, yy)]).intersection(g)
    if ln.is_empty:
        return []
    return sorted((list(ln.geoms) if hasattr(ln, 'geoms') else [ln]), key=lambda s: s.bounds[0])


def band_mid_left(g, yy):
    h = hits(g, yy, 0, CX)
    s = h[0]
    return ((s.bounds[0] + s.bounds[2]) / 2, yy)


def band_mid_right(g, yy):
    h = hits(g, yy, CX, 380)
    s = h[-1]
    return ((s.bounds[0] + s.bounds[2]) / 2, yy)


R_N = 8.2
NUM = {}
# lewa drabinka: 1 skóra, 2 osłonka mięśniowa, 3 powięź powierzchowna, 5 powięź głęboka, 9 błona biaława, 10 ciało jamiste
left_items = [(1, SK.difference(MU)), (2, MU.difference(SF)), (3, SF.difference(DF)), (5, DF.difference(DF_IN)),
              (9, ccL.difference(tisL.buffer(.3))), (10, tisL)]
ys = [CY - 50 + i * 17 for i in range(len(left_items))]
NXL = SK.bounds[0] - 22
for (n, g), yy in zip(left_items, ys):
    p = band_mid_left(g, yy)
    if n == 10:
        p = (hits(tisL, yy)[0].bounds[0] + 13, yy)
    S.leader([(NXL + R_N, yy), p], r=1.8)
    S.num(NXL, yy, str(n), r=R_N, size=11.5)
# prawa drabinka: 11 przegroda, 12 tętnica głęboka, 14 cewka moczowa
NXR = SK.bounds[2] + 22
sept_y = CY - 26
S.leader([(NXR - R_N, sept_y), (CX, sept_y)], r=1.8)
S.num(NXR, sept_y, '11', r=R_N, size=11.5)
a = ART_D[1]
S.leader([(NXR - R_N, a[1]), (a[0] + 4.6, a[1])], r=1.8)
S.num(NXR, a[1], '12', r=R_N, size=11.5)
# 13 ciało gąbczaste, 14 cewka – z prawej, dołem
y13 = SPY + 8
p13 = band_mid_right(spTis, y13)
p13 = (SPX + 19, y13)
S.leader([(NXR - R_N, y13 + 14), (NXR - 40, y13 + 14), p13], r=1.8)
S.num(NXR, y13 + 14, '13', r=R_N, size=11.5)
y14 = URY
S.leader([(NXR - R_N, y14 - 12), (NXR - 40, y14 - 12), (URX + 9, URY - 1)], r=1.8)
S.num(NXR, y14 - 12, '14', r=R_N, size=11.5)

# góra: 4 żyły grzbietowe powierzchowne, 6 żyła grzbietowa, 7 tętnica grzbietowa, 8 nerw grzbietowy
TOPN = SK.bounds[1] - 20
dn = {nm + ('L' if x < CX else 'R'): (x, y, r) for nm, x, y, r, c in DPOS}
tops = [(8, dn['nerwL'], CX - 66), (7, dn['tetL'], CX - 36), (6, (CX, DPOS[2][2], 7.0), CX),
        (4, (SV[1][0], SV[1][1], 3.4), CX + 36)]
for n, (x, y, r), nx in tops:
    if n == 6:
        S.leader([(nx, TOPN + R_N), (x, y - r + 1.5)], r=1.8)
    elif n == 4:
        S.leader([(nx, TOPN + R_N), (x + 2, y - 2)], r=1.8)
    else:
        S.leader([(nx, TOPN + R_N), (x, y - r + .5)], r=1.8)
    S.num(nx, TOPN, str(n), r=R_N, size=11.5)
# dół: 15 szew prącia
BOTN = SK.bounds[3] + 20
S.leader([(CX, BOTN - R_N), (CX, skb - 3)], r=1.8)
S.num(CX, BOTN, '15', r=R_N, size=11.5)

# orientacja
S.text(CX + 70, TOPN + 4, [('grzbiet prącia', 11.5, 500, .75)])
S.text(CX + 18, BOTN + 4, [('powierzchnia cewkowa', 11.5, 500, .75)])
S.text(8, TOPN + 4, [('przekrój poprzeczny', 11.5, 500, .75)])

# ---------------- legenda ----------------
LEG = [
    (1, 'skóra', 'cienka, bez tłuszczu', 'musc'),
    (2, 'osłonka mięśniowa', 'mięśniówka gładka', 'musc'),
    (3, 'powięź powierzchowna', 'wiotka, sprężysta', 'soft3'),
    (4, ['żyły grzbietowe', 'powierzchowne'], None, 'ven'),
    (5, 'powięź głęboka', 'spina ciała w całość', 'oth'),
    (6, 'żyła grzbietowa prącia', 'nieparzysta, pośrodku', 'ven'),
    (7, 'tętnica grzbietowa prącia', None, 'art'),
    (8, 'nerw grzbietowy prącia', None, 'yel'),
    (9, 'błona biaława', 'gruba, bez włókien sprężystych', 'bone'),
    (10, 'ciało jamiste', 'jamki większe w środku', 'musc'),
    (11, 'przegroda prącia', 'nieszczelna', 'bone'),
    (12, 'tętnica głęboka prącia', 'w osi ciała jamistego', 'art'),
    (13, 'ciało gąbczaste', 'cienka błona biaława', 'musc'),
    (14, 'cewka moczowa', 'bliżej strony górnej', 'soft4'),
    (15, 'szew prącia', None, 'musc'),
]
LY0 = BOTN + 22
S.path('M10 %s L370 %s' % (f(LY0), f(LY0)), stroke='cc', sw=1, sop=.22)
col_x = [10, 196]
cols = [LEG[:8], LEG[8:]]
ends = []
for ci, items in enumerate(cols):
    x = col_x[ci]
    y = LY0 + 20
    for n, nm, sub, c in items:
        S.num(x + 9, y - 4.3, str(n), r=8.2, size=11.5)
        nms = nm if isinstance(nm, list) else [nm]
        S.text(x + 22, y, [(t, 12.5, 650) for t in nms] + ([(sub, 11.5, 500, .78)] if sub else []), lh=13.4)
        y += 30.5 if (sub or len(nms) > 1) else 21
    ends.append(y)
H = max(ends) - 4
S.h = round(H)
S.save(os.path.join(HERE, '../../data/notatka/fig/%s.svg' % FID))
print('H', S.h, 'TOPN', TOPN, 'BOTN', BOTN)
