# Rycina: drogi-zolciowe – drogi żółciowe zewnątrzwątrobowe + ujście na brodawce
import sys, os, math
sys.path.insert(0, os.path.dirname(__file__))
from f5lib import *
from shapely import affinity
from shapely.geometry import box

BRZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
PY = 506
H = PY + 222
s = Svg('drogi-zolciowe', H, 'Drogi żółciowe zewnątrzwątrobowe: przewód wątrobowy, pęcherzyk żółciowy, przewód żółciowy wspólny i ujście na brodawce dwunastnicy większej')

OUTL, CORE = [], []


def vessel(pts, w, c, ow=1.2, raw=False):
    d = (smooth(pts) if len(pts) > 2 else polyline(pts)) if not raw else polyline(pts)
    OUTL.append((d, w + 2 * ow))
    CORE.append((d, w, c))


def flush(shine=True):
    for d, w in OUTL:
        s.path(d, stroke='cc', sw=f(w))
    for d, w, c in CORE:
        s.path(d, stroke=c, sw=f(w))
        if shine and w >= 6:
            s.path(d, stroke='bg', sw=f(w * 0.22), sop=0.32)
    OUTL.clear(); CORE.clear()


def arrow_on(pts, frac, size, c='bg', op=0.95, rev=False, dense=False):
    dp = pts if dense else (cr_pts(pts, 14) if len(pts) > 2 else pts)
    if rev:
        dp = dp[::-1]
        frac = 1 - frac
    S = arclen(dp)
    p = point_at(dp, S[-1] * frac)
    q = point_at(dp, min(S[-1], S[-1] * frac + 1.5))
    ang = math.atan2(q[1] - p[1], q[0] - p[0])
    ca, sa = math.cos(ang), math.sin(ang)

    def tr(x, y):
        return (p[0] + x * ca - y * sa, p[1] + x * sa + y * ca)
    a, b, c2, d = tr(size, 0), tr(-size * 0.7, size * 0.72), tr(-size * 0.25, 0), tr(-size * 0.7, -size * 0.72)
    s.path('M%s L%s L%s L%s Z' % (P(a), P(b), P(c2), P(d)), fill=c, fop=op)


def sub_axis(dp, s0, s1):
    S = arclen(dp)
    out = [point_at(dp, s0)] + [p for p, sv in zip(dp, S) if s0 < sv < s1] + [point_at(dp, s1)]
    return out


# ================= gradienty =================
s.lingrad('lfade', 0, 8, 0, 62, [(0, 'bg', 1), (1, 'bg', 0)], units='userSpaceOnUse')
s.radgrad('lg', 0.4, 0.2, 0.9, [(0, 'musc', 0.34), (0.6, 'musc', 0.52), (1, 'musc', 0.7)])
s.lingrad('gb', 0, 0, 1, 1, [(0, 'grn', 0.5), (0.45, 'grn', 0.34), (1, 'grn', 0.78)])
s.lingrad('duo', 0, 0, 0, 1, [(0, 'bg', 0.5), (0.5, 'bg', 0), (1, 'cc', 0.10)])
s.lingrad('duov', 0, 0, 1, 0, [(0, 'bg', 0.5), (0.5, 'bg', 0), (1, 'cc', 0.10)])

# ================= wątroba =================
LEDGE = [(374, 50), (362, 74), (334, 94), (296, 105), (258, 103), (228, 108), (196, 105), (160, 112), (126, 130),
         (88, 152), (50, 163), (20, 158), (6, 148)]
LIV = [(6, 6), (374, 6)] + LEDGE
edge_d = smooth(LEDGE)
liv_d = 'M6 6L374 6L374 50' + edge_d[edge_d.index('C'):] + 'Z'
liver = Polygon([(6, 6), (374, 6)] + cr_pts(LEDGE, 10)).buffer(0)
s.path(geom_d(affinity.translate(liver, 2, 5), 0.2), fill='cc', fop=0.10)
s.path(liv_d, fill='soft')
s.path(liv_d, fill='#' + s.id('lg'))
s.path(geom_d(liver.difference(affinity.translate(liver, 0, -8)), 0.2), fill='cc', fop=0.11)
s.path(liv_d, fill='#' + s.id('lfade'))
s.path(edge_d, stroke='cc', sw=2.1)

# ================= trzustka (głowa) =================
PAN = [(160, 300), (200, 296), (250, 300), (300, 306), (342, 318), (364, 342), (367, 386), (360, 426), (334, 452),
       (290, 463), (240, 460), (200, 466), (170, 470), (158, 450), (156, 400), (156, 340)]
pan = Polygon(cr_pts(PAN, 8, closed=True)).buffer(0)
pan_d = smooth(PAN, closed=True)
s.path(geom_d(affinity.translate(pan, 2.5, 4), 0.2), fill='cc', fop=0.09)
s.path(pan_d, fill='soft3')
s.path(geom_d(pan.difference(affinity.translate(pan, -3, -6)), 0.2), fill='yel', fop=0.16)
pcl = s.clip('pc', pan_d)
s.g(pcl)
import random
random.seed(7)
for i in range(30):
    x = random.uniform(176, 360); y = random.uniform(312, 458)
    r = random.uniform(7, 11)
    a0 = random.uniform(0, 6.28)
    pts = [(x + r * math.cos(a0 + k * 0.7), y + r * 0.8 * math.sin(a0 + k * 0.7)) for k in range(4)]
    s.path(smooth(pts), stroke='yel', sw=1.1, sop=0.30)
s.eg()
s.path(pan_d, stroke='cc', sw=1.8, sop=0.8)

# ================= przewody =================
CONF = (228, 107)
RBR = [(160, 60), (190, 80), CONF]
LBR = [(310, 54), (268, 78), CONF]
HEP = [CONF, (228, 146), (229, 188)]
CBD = [(229, 188), (231, 222), (239, 256), (247, 290), (249, 325), (243, 360), (227, 388), (200, 401), (172, 405),
       (158, 416), (151, 431)]
CYS = [(152, 133), (169, 127), (188, 136), (203, 153), (214, 172), (224, 190)]
PD = [(363, 386), (320, 394), (275, 404), (232, 416), (196, 423), (170, 424), (155, 431)]
cbd_d = cr_pts(CBD, 16)
cys_d = cr_pts(CYS, 14)
# rowek w trzustce pod przewodem
s.g(pcl)
s.path(smooth(CBD[3:9]), stroke='cc', sw=19, sop=0.10)
s.eg()
# drobne dopływy w wątrobie (wyblakłe)
for tw in ([(160, 60), (144, 54), (130, 56)], [(160, 60), (152, 44), (150, 32)], [(176, 70), (176, 52), (184, 40)],
           [(310, 54), (326, 44), (342, 44)], [(310, 54), (314, 38), (308, 26)]):
    s.path(smooth(tw), stroke='cc', sw=5, sop=0.55)
    s.path(smooth(tw), stroke='grn', sw=3)
# przewód trzustkowy
vessel(PD, 5.4, 'yel', 1.1)
flush(False)
# pęcherzykowy z zastawką
vessel(CYS, 8, 'grn')
vessel(RBR, 8.5, 'grn')
vessel(LBR, 8.5, 'grn')
vessel(HEP, 10, 'grn')
flush()
# przewód żółciowy wspólny – zwęża się ku końcowi
cbd_poly, cL, cR, cP, cS = vtube(cbd_d, lambda sv, t: 11.5 - 3.2 * t, 1.0)
s.path(polyline(cP), stroke='cc', sw=13.6)
s.path(geom_d(cbd_poly.buffer(1.2), 0.08), fill='cc')
s.path(geom_d(cbd_poly, 0.08), fill='grn')
s.path(polyline(cP), stroke='grn', sw=8)
s.path(polyline(cP), stroke='bg', sw=2.2, sop=0.32)
# zastawka wężownicowata: fałdziki z przeciwległych ścian
cysS = arclen(cys_d)
for k in range(7):
    sv = 10 + k * (cysS[-1] - 26) / 6
    p = point_at(cys_d, sv); q = point_at(cys_d, sv + 1.5)
    ang = math.atan2(q[1] - p[1], q[0] - p[0])
    nx, ny = -math.sin(ang), math.cos(ang)
    sg = 1 if k % 2 else -1
    a = (p[0] + nx * 4.0 * sg, p[1] + ny * 4.0 * sg)
    b = (p[0] - nx * 1.2 * sg + math.cos(ang) * 2.2, p[1] - ny * 1.2 * sg + math.sin(ang) * 2.2)
    s.path('M%s L%s' % (P(a), P(b)), stroke='cc', sw=1.6, sop=0.9)

# ================= pęcherzyk żółciowy =================
GBAX = [(40, 248), (58, 226), (82, 198), (108, 170), (128, 151), (140, 139), (152, 133)]
gb_pts = cr_pts(GBAX, 14)


def gbw(sv, t):
    if t < 0.16:
        return 60 * math.sqrt(max(0.0, 1 - ((0.16 - t) / 0.16) ** 2)) + 0.8
    if t < 0.40:
        return 60 - 4 * (t - 0.16) / 0.24
    if t < 0.86:
        u = (t - 0.40) / 0.46
        return 56 - 44 * (u ** 1.05)
    return 12 - 4 * (t - 0.86) / 0.14


gb_poly, gL, gR, gpts, gS = vtube(gb_pts, gbw, 1.0)
gb_poly = gb_poly.buffer(1.5).buffer(-1.5)
gbd = geom_d(gb_poly, 0.08)
s.path(geom_d(affinity.translate(gb_poly, 3, 4.5), 0.2), fill='cc', fop=0.20)
s.path(gbd, fill='soft3')
s.path(gbd, fill='#' + s.id('gb'))
gcl = s.clip('gc', gbd)
s.g(gcl)
s.path(geom_d(gb_poly.difference(affinity.translate(gb_poly, -5, -7)), 0.2), fill='grn', fop=0.30)
s.path(smooth([(34, 228), (54, 204), (80, 176), (104, 154)]), stroke='bg', sw=7, sop=0.42)
s.path(smooth([(30, 240), (38, 226)]), stroke='bg', sw=4, sop=0.35)
s.eg()
s.path(gbd, stroke='cc', sw=2)
# granice części (delikatne)
for t0 in (0.27, 0.74):
    i = int(len(gpts) * t0)
    s.path('M%s L%s' % (P(gL[i]), P(gR[i])), stroke='cc', sw=1.1, sop=0.45, dash='2.5 3')

s.path(polyline(cys_d[:7]), stroke='grn', sw=7.4, cap='butt')
s.path(polyline(sub_axis(cP, 0, 6)), stroke='grn', sw=10.6, cap='butt')
s.path(polyline([(228.6, 176), (229, 189)]), stroke='grn', sw=10, cap='butt')
s.path(polyline(cys_d[-8:]), stroke='grn', sw=8, cap='butt')
# ================= dwunastnica =================
DAX = [(352, 283), (300, 283), (220, 282), (168, 284), (146, 298), (138, 324), (138, 400), (138, 476)]
dax = cr_pts(DAX, 16)
duo = LineString(dax).buffer(23, cap_style=2, join_style=1)
duo_d = geom_d(duo, 0.06)
s.path(geom_d(affinity.translate(duo, 2.5, 4), 0.2), fill='cc', fop=0.10)
s.path(duo_d, fill='soft', fop=0.90)
dcl = s.clip('dc', duo_d)
s.g(dcl)
s.path(geom_d(duo.difference(affinity.translate(duo, -5, -7)), 0.2), fill='cc', fop=0.09)
s.path(geom_d(duo.difference(affinity.translate(duo, 5, 6)), 0.2), fill='bg', fop=0.5)
s.eg()
s.path(duo_d, stroke='cc', sw=2)
# końce cięte
s.ellipse(352, 283, 5, 23, fill='soft', stroke='cc', sw=1.6)
s.ellipse(352.5, 283, 2.6, 17, fill='cc', fop=0.16)
s.ellipse(138, 476, 23, 5, fill='soft', stroke='cc', sw=1.6)
s.ellipse(138, 476.4, 17, 2.6, fill='cc', fop=0.16)
# przewód za częścią górną dwunastnicy – zarys przerywany
s0 = s_at_y(cP, 262); s1 = s_at_y(cP, 304)
ret = sub_axis(cP, s0, s1)
rl = offset_poly(ret, 5.6); rr = offset_poly(ret, -5.6)
s.path(polyline(ret), stroke='grn', sw=10, sop=0.20, cap='butt')
s.path(polyline(rl), stroke='cc', sw=1.3, dash='4 3', sop=0.8)
s.path(polyline(rr), stroke='cc', sw=1.3, dash='4 3', sop=0.8)
# okno w części zstępującej
WIN = box(121, 348, 150.5, 458).buffer(7).buffer(-1)
WIN = Polygon(cr_pts([(124, 350), (146, 346), (152, 362), (151.5, 400), (151.5, 440), (148, 458), (126, 461), (119, 444),
                      (119, 400), (119, 364)], 8, closed=True)).buffer(0)
win_d = geom_d(WIN, 0.08)
s.path(win_d, fill='soft')
s.path(win_d, fill='musc', fop=0.26)
s.path(win_d, fill='cc', fop=0.13)
wcl = s.clip('wc', win_d)
s.g(wcl)
for yy in range(358, 462, 13):
    s.path('M116 %sQ135 %s 154 %s' % (yy, yy + 6, yy), stroke='cc', sw=1.2, sop=0.42)
    s.path('M116 %sQ135 %s 154 %s' % (yy + 2.2, yy + 8.2, yy + 2.2), stroke='bg', sw=1.4, sop=0.45)
s.path(geom_d(WIN.difference(affinity.translate(WIN, 3, 4)), 0.2), fill='cc', fop=0.22)
s.eg()
s.path(win_d, stroke='cc', sw=1.5)
# część śródścienna (w ścianie) – zarys przerywany
s2 = s_at_y(cP, 406.5)
iw = sub_axis(cP, cS[-1] - 30, cS[-1] - 2)
s.g(dcl)
s.path(polyline(iw), stroke='grn', sw=7.5, sop=0.30, cap='butt')
s.path(polyline(offset_poly(iw, 4.4)), stroke='cc', sw=1.2, dash='3.2 2.4', sop=0.85)
s.path(polyline(offset_poly(iw, -4.4)), stroke='cc', sw=1.2, dash='3.2 2.4', sop=0.85)
s.eg()
# brodawka
PAP = (148.5, 432.5)
s.path('M151.6 424.5Q139 427 139.6 433Q140 439 151.6 441Z', fill='soft', stroke='cc', sw=1.5)
s.path('M151.6 424.5Q139 427 139.6 433Q140 439 151.6 441Z', fill='musc', fop=0.35)
s.circle(142.6, 433, 1.7, fill='cc')
mg = s.marker('ag', 'grn', 0.95)
s.add('<path d="M139.5 435.5Q131 439 127.5 449" marker-end="%s" style="fill:none;stroke:%s;stroke-width:2.6;stroke-linecap:round"/>' % (mg, col('grn')))

# granice części przewodu żółciowego wspólnego (znaczniki)
for sv in (s0, s1):
    p = point_at(cP, sv)

# ================= strzałki drogi żółci =================
arrow_on(RBR, 0.55, 3.6)
arrow_on(LBR, 0.5, 3.6)
arrow_on(LBR, 0.2, 3.2)
arrow_on(HEP, 0.5, 4.2)
arrow_on(cP, 0.13, 4.4, dense=True)
arrow_on(cP, 0.60, 4.0, dense=True)
arrow_on(cP, 0.78, 3.6, dense=True)
arrow_on(cys_d, 0.36, 3.0, dense=True, rev=True)
arrow_on(cys_d, 0.74, 3.0, dense=True)
arrow_on(PD, 0.25, 2.3); arrow_on(PD, 0.62, 2.3)

# powiększenie – kółko wokół brodawki
s.circle(150, 430, 19, stroke='cc', sw=1.3, dash='3.5 3', sop=0.9)
s.path('M150 449 L150 %s' % (PY + 1), stroke='cc', sw=1.2, dash='3.5 3', sop=0.8)

# ================= podpisy – część główna =================
s.text(16, 44, 'wątroba', size=13.5, weight=700, op=.92)
s.text(150, 88, 'gałąź prawa', size=12.5, weight=650, anchor='middle')
s.text(318, 82, 'gałąź lewa', size=12.5, weight=650, anchor='middle')
s.label(270, 143, ['przewód', 'wątrobowy'], 'droga główna')
s.leader([(266, 147), (232, 147)])
s.label(266, 212, ['przewód żółciowy', 'wspólny'])
s.leader([(262, 208), (235, 208)])
# części przewodu żółciowego wspólnego
PST = dict(size=11.5, weight=700, fill='grn')
s.text(258, 248, 'część naddwunastnicza', anchor='start', **PST) if False else None
s.text(252, 250, 'naddwunastnicza', **PST)
s.text(262, 288, 'zadwunastnicza', **PST)
s.text(264, 340, 'trzustkowa', **PST)
s.text(176, 448, 'śródścienna', **PST)
s.leader([(184, 438), (163, 412)], r=1.8)
s.text(266, 228 + 0, '', size=11.5) if False else None
# pęcherzyk
s.text(58, 237, 'dno', size=12.5, weight=650, anchor='middle')
s.text(84, 202, 'trzon', size=12.5, weight=650, anchor='middle')
s.label(84, 122, 'szyjka')
s.leader([(118, 125), (137, 139)])
s.label(8, 292, ['pęcherzyk', 'żółciowy'], 'droga dodatkowa')
s.leader([(28, 280), (38, 250)])
s.label(120, 207, ['przewód', 'pęcherzykowy'], ['zastawka', 'wężownicowata'])
s.leader([(166, 197), (192, 144)])
# dwunastnica, trzustka
s.text(186, 280, [('część górna', 12, 650, None), ('dwunastnicy', 12, 650, None)], size=12, anchor='middle', lh=14)
s.label(8, 364, ['część', 'zstępująca', 'dwunastnicy'])
s.leader([(84, 372), (118, 372)])
s.label(8, 426, ['brodawka', 'dwunastnicy', 'większa'])
s.leader([(74, 422), (141, 431)])
s.text(296, 440, 'głowa trzustki', size=12.5, weight=650, anchor='middle')
s.label(372, 490, 'przewód trzustkowy', anchor='end')
s.leader([(350, 479), (350, 389)])

# ================= powiększenie: ujście =================
py = PY
s.rect(6, py, 368, H - py - 6, rx=12, fill='cc', fop=0.035, stroke='cc', sw=1, sop=0.22)
s.text(190, py + 21, 'Ujście na brodawce dwunastnicy większej', size=13.5, weight=700, anchor='middle', halo=False)
Y0, Y1 = py + 32, py + 208
X_MU, X_MS, X_OUT = 136, 150, 186
# śluzówka z brodawką
mu_edge = [(X_MU, Y0), (X_MU - 3, Y0 + 14), (X_MU, Y0 + 28), (X_MU - 3, Y0 + 40), (X_MU - 1, py + 76), (124, py + 86),
           (106, py + 98), (96, py + 113), (106, py + 128), (124, py + 140), (X_MU - 1, py + 150), (X_MU - 3, py + 156),
           (X_MU, py + 170), (X_MU - 3, py + 184), (X_MU, py + 196), (X_MU - 2, Y1)]
mu_dense = cr_pts(mu_edge, 8)
mucosa = Polygon(mu_dense + [(X_MS, Y1), (X_MS, Y0)]).buffer(0)
muscle = box(X_MS, Y0, X_OUT, Y1)
wall = unary_union([mucosa, muscle])
outside = box(X_OUT, Y0, 256, Y1)
# osie przewodów
CB2 = [(254, py + 40), (220, py + 57), (190, py + 76), (166, py + 95), (146, py + 108), (126, py + 113), (96, py + 113)]
PD2 = [(254, py + 176), (222, py + 158), (192, py + 141), (168, py + 127), (150, py + 118), (136, py + 114)]
cb2 = cr_pts(CB2, 16); pd2 = cr_pts(PD2, 16)
cbS = arclen(cb2)[-1]


def w_cb(sv, t):
    d = cbS - sv
    w = 11.5
    w += 8 * bump(d, 28, 24, 1.0)
    if d < 9:
        w = min(w, 5.5 + (w - 5.5) * d / 9)
    return w


cb_poly, _, _, cb_p, _ = vtube(cb2, w_cb, 1.0)
pd_poly, _, _, pd_p, _ = vtube(pd2, lambda sv, t: 7, 1.0)
ducts = unary_union([cb_poly, pd_poly]).buffer(0.6).buffer(-0.6)
# mięśnie zwieraczy
inner = wall.buffer(-2.2)
oddi = LineString(sub_axis(cb2, cbS - 46, cbS - 4)).buffer(21, cap_style=2).intersection(
    unary_union([mucosa.buffer(-2.6), box(X_MS - 3, py + 84, X_MS + 6, py + 142)])).difference(ducts.buffer(1.6))
ring = LineString(sub_axis(cb2, cbS - 104, cbS - 50)).buffer(10.2, cap_style=2).difference(ducts.buffer(1.4)).difference(oddi.buffer(1))
pdS = arclen(pd2)[-1]
pring = LineString(sub_axis(pd2, pdS - 62, pdS - 26)).buffer(7.6, cap_style=2).difference(ducts.buffer(1.3)).difference(oddi.buffer(1))

# tło: światło, ściana, otoczenie
s.path(geom_d(outside, 0.1), fill='soft3', fop=0.55)
s.path(geom_d(muscle, 0.1), fill='soft')
s.path(geom_d(muscle, 0.1), fill='musc', fop=0.30)
mcl = s.clip('mc', geom_d(muscle, 0.1))
s.g(mcl)
for yy in range(int(Y0) - 10, int(Y1) + 10, 9):
    s.path('M%s %sL%s %s' % (X_MS, yy + 5, X_OUT, yy), stroke='musc', sw=1.3, sop=0.5)
s.eg()
s.path(geom_d(mucosa, 0.08), fill='soft')
s.path(geom_d(mucosa, 0.08), fill='musc', fop=0.10)
s.path(geom_d(mucosa.difference(affinity.translate(mucosa, 2.5, 0)), 0.1), fill='bg', fop=0.5)
s.path(polyline(mu_dense), stroke='cc', sw=1.9)
s.path('M%s %sL%s %s' % (X_MS, Y0, X_MS, py + 80), stroke='cc', sw=1, sop=0.45)
s.path('M%s %sL%s %s' % (X_MS, py + 146, X_MS, Y1), stroke='cc', sw=1, sop=0.45)
s.path('M%s %sL%s %s' % (X_OUT, Y0, X_OUT, Y1), stroke='cc', sw=1.5, sop=0.8)
# mięśniówka zwieraczy
for g, fo in ((ring, 0.8), (pring, 0.8), (oddi, 1)):
    s.path(geom_d(g, 0.08), fill='musc', fop=fo, stroke='cc', sw=1.2)
ocl = s.clip('oc', geom_d(oddi, 0.08))
s.g(ocl)
for k in range(-6, 14):
    s.path('M%s %sL%s %s' % (100 + k * 5, py + 80, 96 + k * 5, py + 146), stroke='cc', sw=0.8, sop=0.35)
s.eg()
# przewody
s.path(geom_d(pd_poly.buffer(1.2), 0.08), fill='cc')
s.path(geom_d(cb_poly.buffer(1.2), 0.08), fill='cc')
s.path(geom_d(pd_poly, 0.08), fill='yel')
s.path(geom_d(cb_poly, 0.08), fill='grn')
s.path(polyline(sub_axis(cb2, 4, cbS - 40)), stroke='bg', sw=2.2, sop=0.3)
s.path(polyline(sub_axis(pd2, 4, pdS - 12)), stroke='bg', sw=1.5, sop=0.3)
# końce cięte
s.ellipse(254, py + 40, 3, 6.6, fill='grn', stroke='cc', sw=1.2, rot=-27)
s.ellipse(254, py + 176, 2.2, 4.4, fill='yel', stroke='cc', sw=1.2, rot=29)
arrow_on(cb2, 0.2, 4.2, dense=True); arrow_on(cb2, 0.52, 4.2, dense=True); arrow_on(cb2, 0.8, 4.6, dense=True)
arrow_on(pd2, 0.25, 2.8, dense=True); arrow_on(pd2, 0.62, 2.8, dense=True)
s.add('<path d="M92 %s L72 %s" marker-end="%s" style="fill:none;stroke:%s;stroke-width:3;stroke-linecap:round"/>' % (
    py + 113, py + 113, mg, col('grn')))

# podpisy powiększenia
s.text(16, py + 46, 'światło dwunastnicy', size=11.5, weight=500, op=.8, halo=False)
s.label(16, py + 74, 'zwieracz Oddiego')
s.leader([(108, py + 80), (122, py + 96)])
s.label(16, py + 148, 'uchyłek Vatera')
s.leader([(92, py + 139), (124, py + 114)], r=2.2)
s.text(160, py + 205 - 0, 'ściana dwunastnicy', size=11.5, weight=500, op=.85, anchor='start') if False else None
s.text(168, py + 178, [('ściana', 11.5, 500, .85), ('dwunastnicy', 11.5, 500, .85)], size=11.5, anchor='middle', lh=13)
s.label(262, py + 44, ['przewód żółciowy', 'wspólny'], 'część śródścienna')
s.label(266, py + 100, ['pierścień', 'mięśniowy'], ['0,5–1 cm', 'przed ujściem'])
s.leader([(262, py + 97), (192, py + 87)])
s.label(262, py + 166, ['przewód', 'trzustkowy'], ['własny pierścień,', 'nieco krótszy'])
s.leader([(262, py + 192), (240, py + 192), (184, py + 144)])
s.save(os.path.join(BRZ, 'data/notatka/fig/drogi-zolciowe.svg'))
print('ok')
