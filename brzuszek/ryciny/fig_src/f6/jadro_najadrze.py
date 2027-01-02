import math, os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from f6lib import *
from shapely.geometry import Polygon, Point, LineString, box
from shapely.ops import unary_union

FID = 'jadro-najadrze'
H = 506
S = Svg(FID, H, 'Jądro i najądrze w przekroju: błona biaława, śródjądrze, przegródki i zraziki, cewki nasienne, '
                'siatka jądra, przewodziki odprowadzające, przewód najądrza, nasieniowód, osłonka pochwowa; droga nasienia')
random.seed(3)
BRZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))


def line_d(ls):
    out = []
    for g in (ls.geoms if hasattr(ls, 'geoms') else [ls]):
        if g.geom_type == 'LineString' and len(g.coords) > 1:
            out.append(polyline(list(g.coords)))
    return ''.join(out)


def pol(c, ang, r):
    return (c[0] + r * math.cos(math.radians(ang)), c[1] + r * math.sin(math.radians(ang)))


def frange(a, b, n):
    return [a + (b - a) * i / (n - 1) for i in range(n)]


# ================================================================= geometria
CT = (170, 220)
RX, RY, ROT = 70, 110, -9
ca, sa = math.cos(math.radians(ROT)), math.sin(math.radians(ROT))


def R(v):
    return (v[0] * ca - v[1] * sa, v[0] * sa + v[1] * ca)


def bp(phi, out=0.0):
    """punkt brzegu jądra (phi: 0 = tył, -90 = góra, 180 = przód, 90 = dół), odsunięty o out wzdłuż normalnej"""
    c, s = math.cos(math.radians(phi)), math.sin(math.radians(phi))
    p = R((RX * c, RY * s))
    nn = R((c / RX, s / RY))
    L = math.hypot(*nn)
    return (CT[0] + p[0] + nn[0] / L * out, CT[1] + p[1] + nn[1] / L * out)


TES = Polygon([bp(a) for a in frange(-180, 180, 181)[:-1]])
TIN = TES.buffer(-5)
# śródjądrze – klin na brzegu tylnym
M0, M1 = -56, 46


def mdepth(u):
    return 5 + 25 * math.sin(math.pi * u) ** .75


MED = Polygon([bp(a, 1) for a in frange(M0, M1, 50)] +
              [bp(a, -mdepth((a - M0) / (M1 - M0))) for a in frange(M1, M0, 50)]).buffer(0)
MED = MED.buffer(-2).buffer(2).intersection(TES)
F = bp(-3, -13)
PAR = TIN.difference(MED)


def ray(ang):
    L = LineString([F, pol(F, ang, 300)])
    a = L.intersection(MED.exterior)
    b = L.intersection(TIN.exterior)
    pa = a if a.geom_type == 'Point' else max(a.geoms, key=lambda p: p.distance(Point(F)))
    pb = b if b.geom_type == 'Point' else list(b.geoms)[0]
    return Point(F).distance(pa), Point(F).distance(pb)


def angF(p):
    return math.degrees(math.atan2(p[1] - F[1], p[0] - F[0]))


a_top = angF(bp(M0, -6))
a_bot = angF(bp(M1, -6)) - 360
SEPT = frange(a_top - 3, a_bot + 3, 11)
LOB = list(zip(SEPT[:-1], SEPT[1:]))

# najądrze
E0, E1 = -134, 86


def eth(phi):
    th = 16.5
    th += 19 * bump(phi, -93, 50, 1)
    if phi < -118:
        th *= max(0, (phi - E0) / (-118 - E0)) ** .6
    if phi > 52:
        th = 16.5 - 7.5 * ((phi - 52) / (E1 - 52)) ** 1.3
    return th


EPI = Polygon([bp(a, eth(a)) for a in frange(E0, E1, 140)] + [bp(a, .3) for a in frange(E1, E0, 140)]).buffer(0)
EPI = EPI.union(Point(bp(E1, 4)).buffer(4.2)).buffer(1.5).buffer(-1.5).difference(TES)
EPI = max(EPI.geoms, key=lambda g: g.area) if hasattr(EPI, 'geoms') else EPI
ORG = TES.union(EPI.buffer(.8)).buffer(0)
# nasieniowód
vpts = [bp(E1, 4), bp(E1 + 7, 12), bp(E1 - 1, 23), bp(74, 27)]
for i, a in enumerate(frange(64, 6, 9)):
    vpts.append(bp(a, eth(a) + 13 + (3.2 if i % 2 else -2.2)))
XV = bp(0, eth(0) + 14)[0] + 3
vpts += [(XV, bp(-8, 0)[1]), (XV + 1, 120), (XV + 1, 46)]
VAS = cr_pts(vpts, 12)
# jama surowicza moszny: osłonka pochwowa
excl = LineString([bp(a, eth(a) + 3) for a in frange(-36, 84, 60)]).buffer(16).union(Point(bp(E1 + 4, 10)).buffer(17))
ORGs = ORG.buffer(22).buffer(-22)
CAVS = ORGs.buffer(10.5).difference(ORG).difference(excl).buffer(-3.6).buffer(3.6)
CAVS = max(CAVS.geoms, key=lambda g: g.area) if hasattr(CAVS, 'geoms') else CAVS

# ================================================================= definicje
S.radgrad('gt', .36, .3, .8, [(0, 'bg', .45), (.6, 'bg', 0), (1, 'cc', .08)])
ARR = S.marker('am', 'mix', 1.0)
c_par = S.clip('cpar', geom_d(PAR))
c_med = S.clip('cmed', geom_d(MED))
c_epi = S.clip('cepi', geom_d(EPI))
c_tes = S.clip('ctes', geom_d(TES))

# ================================================================= rysunek
S.text(8, 18, 'przekrój podłużny jądra i najądrza', size=11.5, weight=500, op=.8, halo=False)
S.text(8, 33, '← przód', size=11.5, weight=600, op=.8, halo=False)
S.text(372, 18, 'tył →', size=11.5, weight=600, op=.8, halo=False, anchor='end')

# cień + jama surowicza moszny
S.path(geom_d(ORGs.buffer(10.5).difference(excl).union(ORG)), fill='cc', fop=.06, attrs='transform="translate(3 5)"')
S.path(geom_d(CAVS), fill='bg')
S.path(geom_d(CAVS), fill='teal', fop=.14)

# nasieniowód (gruba ściana, wąskie światło)
S.path(polyline(VAS), stroke='cc', sw=8.4)
S.path(polyline(VAS), stroke='bg', sw=6.4)
S.path(polyline(VAS), stroke='oth', sw=6.4, sop=.82)
S.path(polyline(VAS), stroke='bg', sw=1.3, sop=.9)
S.ellipse(VAS[-1][0], VAS[-1][1], 4.2, 1.7, fill='oth', stroke='cc', sw=1.1)
S.ellipse(VAS[-1][0], VAS[-1][1], 1.2, .5, fill='bg')

# jądro: błona biaława + miąższ
S.path(geom_d(TES), fill='bg')
S.path(geom_d(TES), fill='soft4', fop=.95)
S.path(geom_d(TIN), fill='bg')
S.path(geom_d(TIN), fill='soft3', fop=.5)
S.path(geom_d(MED), fill='bg')
S.path(geom_d(MED), fill='soft4', fop=.95)

# przegródki
S.g(c_par)
for i, a in enumerate(SEPT):
    r0, r1 = ray(a)
    p0, p1 = pol(F, a, r0 - 1), pol(F, a, r1 + 2)
    mid = pol(F, a + (2.0 if i % 2 else -2.0), (r0 + r1) / 2)
    d = smooth([p0, mid, p1])
    S.path(d, stroke='bg', sw=3.2)
    S.path(d, stroke='soft4', sw=2.6)
    S.path(d, stroke='cc', sw=2.6, sop=.16)
    if 0 < i < len(SEPT) - 1:
        g = pol(F, a + (1.1 if i % 2 else -1.1), r0 + (r1 - r0) * (.4 + .09 * (i % 3)))
        S.circle(g[0], g[1], 2.4, fill='bg')
        S.circle(g[0], g[1], 2.4, fill='soft3', fop=.5)
S.eg()

# cewki nasienne kręte i proste
straight = []
coils = []
for li, (a0, a1) in enumerate(LOB):
    am = (a0 + a1) / 2
    r0m, r1m = ray(am)
    conv = r0m + 11
    for k, (ph, kk) in enumerate(((0, 6.5), (math.pi * .9, 7.5))):
        pts = []
        N = 260
        for j in range(N + 1):
            rho = 1 - j / N
            u = .5 + .40 * min(1, (rho * 1.25) ** .8 + .12) * math.sin(2 * math.pi * kk * (rho ** 1.25) + ph + li) \
                + .05 * math.sin(40 * rho + k)
            ang = a0 + (a1 - a0) * u
            ra, rb = ray(ang)
            r = (ra + 10) + ((rb - 3.5) - (ra + 10)) * rho
            pts.append(pol(F, ang, r))
        pts.append(pol(F, am, conv - 3))
        coils.append(pts)
    straight.append((pol(F, am, conv - 3), pol(F, am, r0m - 5), am))
S.g(c_par)
for pts in coils:
    S.path(polyline(pts), stroke='cc', sw=2.7, sop=.55)
for pts in coils:
    S.path(polyline(pts), stroke='yel', sw=1.7)
    S.path(polyline(pts), stroke='bg', sw=.5, sop=.6)
S.eg()
for a, b, am in straight:
    S.path(polyline([a, b]), stroke='cc', sw=3.0, sop=.6)
    S.path(polyline([a, b]), stroke='yel', sw=2.0)

# siatka jądra
S.g(c_med)
ax = [bp(a, -mdepth((a - M0) / (M1 - M0)) * .52) for a in frange(M0 + 5, M1 - 5, 40)]
ax2 = [bp(a, -mdepth((a - M0) / (M1 - M0)) * .52 + min(6.5, mdepth((a - M0) / (M1 - M0)) * .3)) for a in frange(M0 + 5, M1 - 5, 40)]
ax3 = [bp(a, -mdepth((a - M0) / (M1 - M0)) * .52 - min(6.5, mdepth((a - M0) / (M1 - M0)) * .3)) for a in frange(M0 + 5, M1 - 5, 40)]
net = [polyline(ax), polyline(ax2), polyline(ax3)]
for i in range(1, len(ax) - 3, 3):
    net.append(polyline([ax2[i], ax[i + 1], ax3[i + 2]]))
    net.append(polyline([ax3[i], ax[i + 1], ax2[i + 2]]))
for a, b, am in straight:
    net.append(polyline([b, pol(F, am, ray(am)[0] - 9)]))
for d in net:
    S.path(d, stroke='cc', sw=2.4, sop=.55)
for d in net:
    S.path(d, stroke='musc', sw=1.5)
S.eg()

# błona biaława – kontury, światłocień
S.path(geom_d(TES), fill=S.ref('gt'))
S.g(c_tes)
S.path(geom_d(TES), stroke='cc', sw=8, sop=.06)
S.eg()
S.path(geom_d(TIN.union(MED)), stroke='cc', sw=.9, sop=.5)
S.path(geom_d(TES), stroke='cc', sw=2)

# najądrze
S.path(geom_d(EPI), fill='bg')
S.path(geom_d(EPI), fill='soft2')
S.g(c_epi)
S.path(geom_d(EPI), stroke='cc', sw=6, sop=.07)
S.eg()
# przewodziki odprowadzające i stożki najądrza
NE = 7
exits = frange(-73, -52, NE)
bases = frange(-119, -65, NE)
RT = ax[1]
eff, tops = [], []
for i, (pe, pb_) in enumerate(zip(exits, bases)):
    st = (RT[0] + (i - 3) * 1.2, RT[1] + (i - 3) * .9)
    lane = 2.4 + (NE - 1 - i) * 1.25
    pts = [st, bp(pe, -1), bp(pe, lane)]
    for a in frange(pe, pb_, 8)[1:]:
        pts.append(bp(a, lane))
    hgt = eth(pb_) - 4.5
    M = 34
    for j in range(1, M + 1):
        t = j / M
        amp = 0.6 + 4.6 * t ** 1.2
        h = lane + (hgt - lane) * t
        pts.append(bp(pb_ + amp / 1.25 * math.sin(t * math.pi * 6.5) * (1 if i % 2 else -1), h))
    eff.append(pts)
    tops.append(pts[-1])
S.g(c_epi)
for pts in eff:
    S.path(smooth(pts[1:], t=.5), stroke='cc', sw=2.0, sop=.6)
for pts in eff:
    S.path(smooth(pts[1:], t=.5), stroke='grn', sw=1.15)
S.eg()
for pts in eff:
    S.path(polyline(pts[:3]), stroke='cc', sw=2.0, sop=.6)
for pts in eff:
    S.path(polyline(pts[:3]), stroke='grn', sw=1.15)
# przewód najądrza
duct = [tops[0]]
for a in frange(bases[0] + 3, -56, 30):
    duct.append(bp(a, eth(a) - 3.2 + .7 * math.sin(a * .9)))
body = resample([bp(a, eth(a) / 2) for a in frange(-52, E1 - 2, 200)], .7)
Sb = arclen(body)
Nb = normals(body)
bd = []
for p, s_, nn in zip(body, Sb, Nb):
    t = s_ / Sb[-1]
    half = 5.6 if t < .7 else 5.6 - 3.0 * (t - .7) / .3
    amp = half * min(1, s_ / 8)
    bd.append((p[0] + nn[0] * amp * math.sin(s_ * 1.22), p[1] + nn[1] * amp * math.sin(s_ * 1.22)))
duct = duct + bd + [VAS[0]]
S.g(c_epi)
S.path(polyline(duct), stroke='cc', sw=3.0, sop=.6)
S.path(polyline(duct), stroke='grn', sw=2.0)
S.eg()
S.path(geom_d(EPI), stroke='cc', sw=1.8)

# osłonka pochwowa: obie blaszki
S.path(geom_d(CAVS), stroke='bg', sw=4)
S.path(geom_d(CAVS), stroke='teal', sw=2.2)


# ================================================================= strzałki drogi nasienia
def flow(pts, w=2.3):
    d = smooth(pts)
    S.path(d, stroke='bg', sw=w + 2.6, sop=.92)
    S.path(d, stroke='mix', sw=w, attrs='marker-end="%s"' % ARR)


am3 = (LOB[2][0] + LOB[2][1]) / 2
r3 = ray(am3)
flow([pol(F, am3, r3[0] + 44), pol(F, am3, r3[0] + 20)])
am8 = (LOB[7][0] + LOB[7][1]) / 2
r8 = ray(am8)
flow([pol(F, am8, r8[0] + 44), pol(F, am8, r8[0] + 20)])
flow([ax3[30], ax3[22], ax3[13]])
flow([bp(-60, 5), bp(-74, 12), bp(-86, 24)])
flow([bp(-70, eth(-70) + 1), bp(-55, eth(-55) + 1), bp(-40, eth(-40) + 1)])
flow([bp(22, eth(22) / 2), bp(34, eth(34) / 2), bp(46, eth(46) / 2)])
flow([(VAS[-1][0], 196), (VAS[-1][0], 176), (VAS[-1][0], 152)])

# ================================================================= opisy
def lab(x, y, names, target=None, sub=None, anchor='start', knee=None):
    S.label(x, y, names, sub, anchor=anchor)
    yy = y - 4 + (len(names) - 1) * 7.5
    if target:
        x0 = x - 4 if anchor == 'start' else x + 4
        S.leader([(x0, yy)] + ([knee] if knee else []) + [target])


def step(x, y, n, target=None):
    if target:
        S.leader([(x, y), target], r=1.5)
    S.num(x, y, n, r=7.2, fill='hi')


LXR = 76
out_pt = lambda phi: bp(phi, 10.5)
def minx(g, y):
    ln = LineString([(0, y), (380, y)]).intersection(g)
    return min(p[0] for gg in (ln.geoms if hasattr(ln, 'geoms') else [ln]) for p in gg.coords)


lab(LXR, 84, ['blaszka', 'ścienna'], (minx(CAVS, 118) + .3, 118), sub=['osłonki', 'pochwowej'], anchor='end', knee=(88, 87.5))
lab(LXR, 150, ['jama', 'surowicza', 'moszny'], (minx(CAVS, 170) + 5.2, 170), anchor='end')
lab(LXR, 208, ['blaszka', 'trzewna'], (minx(TES, 226), 226), sub=['osłonki', 'pochwowej'], anchor='end')
lab(LXR, 270, ['błona', 'biaława'], (minx(TES, 268) + 2.6, 268), anchor='end')
si = 8
r0, r1 = ray(SEPT[si])
lab(LXR, 308, ['przegródka', 'jądra'], pol(F, SEPT[si] - 1.6, r0 + (r1 - r0) * .72), anchor='end')
aml = (LOB[8][0] + LOB[8][1]) / 2
rl = ray(aml)
S.label(96, 352, ['zrazik jądra'], anchor='end')
S.leader([(100, 348), pol(F, aml, rl[1] - 12)])

S.text(196, 52, 'głowa najądrza', size=12.5, weight=650, anchor='middle')
S.leader([(196, 56), bp(-92, eth(-92) - 1.5)])
RXL = 293
vx = VAS[-1][0]
lab(RXL, 92, ['nasieniowód'], (vx + 3, 88))
lab(RXL, 176, ['trzon', 'najądrza'], bp(-14, eth(-14) - 2))
lab(RXL, 234, ['śródjądrze'], bp(12, -8))
lab(RXL, 300, ['ogon', 'najądrza'], bp(70, eth(70) - 2), knee=(284, 303.5))

# numery etapów drogi nasienia
am5 = (LOB[4][0] + LOB[4][1]) / 2
r5 = ray(am5)
step(*pol(F, am5, r5[0] + (r5[1] - r5[0]) * .62), 1)
am6 = (LOB[5][0] + LOB[5][1]) / 2
r6 = ray(am6)
p2 = pol(F, am6 + 9, r6[0] + 24)
step(p2[0], p2[1], 2, pol(F, am6, r6[0] + 5))
step(*bp(28, -11.5), 3)
p4 = (112, 64)
step(p4[0], p4[1], 4, bp(-112, eth(-112) * .55))
b5 = bp(-24, eth(-24))
step((b5[0] + vx - 4) / 2 + .5, b5[1] + 2, 5, bp(-22, eth(-22) - 2.5))
step(vx - 15, 110, 6, (vx - 4.4, 110))

# ================================================================= legenda
LY = 372
S.rect(8, LY, 364, 126, rx=10, stroke='cc', sw=1, dash='4 3', sop=.5)
S.text(20, LY + 19, [('Droga nasienia', 12.5, 650, None)], halo=False)
S.text(120, LY + 19, 'od cewek krętych do nasieniowodu', size=11.5, weight=500, op=.8, halo=False)
rows = [('cewki nasienne kręte', 'w zrazikach jądra', 'yel'), ('cewki nasienne proste', 'u wierzchołków zrazików', 'yel'),
        ('siatka jądra', 'w śródjądrzu', 'musc'), ('przewodziki odprowadzające', 'w głowie najądrza', 'grn'),
        ('przewód najądrza', 'trzon i ogon najądrza', 'grn'), ('nasieniowód', None, 'oth')]
y0 = LY + 37
x2 = 44
for i, (nm, sub, c) in enumerate(rows):
    y = y0 + i * 16.2
    S.num(28, y, i + 1, r=7.2, fill='hi')
    S.path(polyline([(x2, y), (x2 + 15, y)]), stroke='cc', sw=4.6, sop=.6)
    S.path(polyline([(x2, y), (x2 + 15, y)]), stroke=c, sw=3.2)
    line = [(nm, 12.3, 650, None)]
    S.add('<text x="%s" y="%s" style="font-size:12.3px;font-weight:650;fill:currentColor">%s%s</text>' % (
        f(x2 + 22), f(y + 4.2), nm,
        ('<tspan dx="7" style="font-size:11.5px;font-weight:500;opacity:.8">– %s</tspan>' % sub) if sub else ''))

S.save(os.path.join(BRZ, 'data/notatka/fig', FID + '.svg'))
print('ok')
