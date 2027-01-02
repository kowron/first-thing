# Rycina: zyla-wrotna – dopływy żyły wrotnej i zespolenia z żyłami głównymi
import sys, os, math
sys.path.insert(0, os.path.dirname(__file__))
from f5lib import *
from shapely import affinity

BRZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
H = 836
s = Svg('zyla-wrotna', H, 'Żyła wrotna: dopływy i cztery zespolenia z układem żył głównych')
s.radgrad('lg', 0.35, 0.3, 0.8, [(0, 'musc', 0.30), (0.6, 'musc', 0.46), (1, 'musc', 0.62)])
s.radgrad('glow', 0.5, 0.5, 0.5, [(0, 'hi', 0.95), (0.62, 'hi', 0.8), (1, 'hi', 0)])

OUTL, CORE, TOP = [], [], []


def vessel(pts, w, c, ow=1.2, dash=None, closed=False):
    d = smooth(pts) if len(pts) > 2 else polyline(pts)
    OUTL.append((d, w + 2 * ow))
    CORE.append((d, w, c))


def flush():
    for d, w in OUTL:
        s.path(d, stroke='cc', sw=f(w))
    for d, w, c in CORE:
        s.path(d, stroke=c, sw=f(w))
    OUTL.clear(); CORE.clear()


def arrow_on(pts, frac, size, c='bg', op=0.95):
    dp = cr_pts(pts, 14) if len(pts) > 2 else pts
    S = arclen(dp)
    p = point_at(dp, S[-1] * frac)
    q = point_at(dp, min(S[-1], S[-1] * frac + 1.5))
    ang = math.atan2(q[1] - p[1], q[0] - p[0])
    ca, sa = math.cos(ang), math.sin(ang)

    def tr(x, y):
        return (p[0] + x * ca - y * sa, p[1] + x * sa + y * ca)
    a, b, c2, d = tr(size, 0), tr(-size * 0.7, size * 0.72), tr(-size * 0.25, 0), tr(-size * 0.7, -size * 0.72)
    s.path('M%s L%s L%s L%s Z' % (P(a), P(b), P(c2), P(d)), fill=c, fop=op)


def organ(d, fill, sw=1.5, sop=0.7, fop=None):
    s.path(d, fill=fill, fop=fop)
    s.path(d, stroke='cc', sw=sw, sop=sop)


# ================= narządy (tło) =================
# żyła główna dolna – pas w tle
IVX = 100
s.path('M%s 508 L%s 60' % (IVX, IVX), stroke='ven', sw=17, sop=0.2, cap='butt')
s.path('M%s 508 L%s 176' % (IVX - 8.5, IVX - 8.5), stroke='ven', sw=1.5, sop=0.9)
s.path('M%s 508 L%s 176' % (IVX + 8.5, IVX + 8.5), stroke='ven', sw=1.5, sop=0.9)

# wątroba
LIV = [(12, 150), (15, 104), (42, 74), (88, 60), (138, 62), (182, 74), (214, 90), (229, 103), (219, 113),
       (198, 126), (176, 144), (150, 162), (118, 176), (80, 184), (40, 180), (17, 168)]
liver = Polygon(cr_pts(LIV, 10, closed=True)).buffer(0)
LD = smooth(LIV, closed=True)
s.path(smooth([(x + 2.5, y + 4) for x, y in LIV], closed=True), fill='cc', fop=0.09)
s.path(LD, fill='soft')
s.path(LD, fill='#' + s.id('lg'))
s.path(geom_d(liver.difference(affinity.translate(liver, -2, -7))), fill='cc', fop=0.09)
s.path(geom_d(liver.difference(affinity.translate(liver, 3, 5))), fill='bg', fop=0.45)
# żyła główna dolna za wątrobą (prześwituje) i jej wyjście ku górze
s.path('M%s 176 L%s 62' % (IVX, IVX), stroke='ven', sw=17, sop=0.16, cap='butt')
s.path(LD, stroke='cc', sw=2)
s.path('M%s 64 L%s 44' % (IVX, IVX), stroke='cc', sw=19.4, cap='butt')
s.path('M%s 65 L%s 44' % (IVX, IVX), stroke='ven', sw=17, cap='butt')
s.ellipse(IVX, 44, 8.5, 3.2, fill='ven', stroke='cc', sw=1.2)
s.ellipse(IVX, 44, 6, 1.9, fill='cc', fop=0.4)

# przełyk + żołądek
ST = [(244, 24), (244, 60), (244, 98), (251, 118), (256, 140), (251, 158), (238, 168), (230, 170), (227, 188),
      (240, 190), (254, 201), (274, 207), (298, 197), (318, 174), (328, 142), (326, 110), (314, 86), (294, 76),
      (274, 82), (261, 95), (260, 60), (260, 24)]
SD = smooth(ST, closed=True, t=0.42)
s.path(smooth([(x + 2, y + 3.5) for x, y in ST], closed=True, t=0.42), fill='cc', fop=0.08)
organ(SD, 'soft', 1.6, 0.75)
s.g(s.clip('stc', SD))
s.path(smooth([(322, 100), (330, 140), (318, 180), (292, 204), (262, 206)]), stroke='cc', sw=9, sop=0.07)
s.path(smooth([(276, 88), (296, 84), (310, 96)]), stroke='bg', sw=6, sop=0.6)
s.eg()
s.ellipse(252, 24, 8, 2.8, fill='soft', stroke='cc', sw=1.3, sop=0.75)
s.ellipse(228.5, 179, 2.6, 9.2, fill='soft', stroke='cc', sw=1.3, sop=0.75, rot=6)
# śledziona
SP = [(350, 104), (362, 114), (367, 136), (362, 160), (350, 170), (341, 158), (338, 136), (341, 114)]
s.path(smooth([(x + 2, y + 3) for x, y in SP], closed=True), fill='cc', fop=0.08)
organ(smooth(SP, closed=True), 'soft4', 1.6, 0.8)
s.path(smooth([(359, 116), (363, 136), (359, 158)]), stroke='cc', sw=4, sop=0.08)

# okrężnica wstępująca (odcinek) z jelitem ślepym
def colon_seg(x, y0, y1, w, cap_bottom=True):
    L, R = [], []
    n = int((y1 - y0) / 30)
    for i in range(n * 2 + 1):
        y = y0 + (y1 - y0) * i / (n * 2)
        b = 2.2 if i % 2 else -1.2
        L.append((x - w / 2 - b, y)); R.append((x + w / 2 + b, y))
    return L, R


aL, aR = colon_seg(54, 306, 436, 30)
asc = aL + [(41, 452), (54, 461), (67, 452)] + aR[::-1]
AD = smooth(asc, closed=True, t=0.5)
s.path(smooth([(x + 2, y + 3) for x, y in asc], closed=True), fill='cc', fop=0.08)
organ(AD, 'soft', 1.5, 0.7)
for yy in (336, 368, 400, 432):
    s.path('M%s %sQ%s %s %s %s' % (40, yy, 54, yy + 4, 68, yy), stroke='cc', sw=1, sop=0.3)
s.ellipse(54, 306, 16, 4.2, fill='soft', stroke='cc', sw=1.3, sop=0.7)
s.ellipse(54, 306, 11.5, 2.4, fill='cc', fop=0.14)

# okrężnica zstępująca + esowata + odbytnica
dL, dR = colon_seg(334, 306, 426, 28)
SIG_AX = [(334, 426), (331, 452), (312, 474), (280, 484), (244, 484), (214, 490), (198, 506)]
sg, sgl, sgr, _, _ = vtube(cr_pts(SIG_AX, 12), lambda sv, t: 28 - 6 * t, 1.5)
desc_poly = Polygon(cr_pts(dL + dR[::-1], 6, closed=True)).buffer(0)
RECT = [(184, 500), (180, 520), (179, 542), (184, 562), (190, 578), (196, 588), (202, 578), (209, 562),
        (214, 542), (213, 520), (210, 500)]
rect_poly = Polygon(cr_pts(RECT, 8, closed=True)).buffer(0)
lower = unary_union([desc_poly, sg, rect_poly]).buffer(1.2).buffer(-1.2)
s.path(geom_d(affinity.translate(lower, 2, 3), 0.2), fill='cc', fop=0.08)
organ(geom_d(lower, 0.15), 'soft', 1.5, 0.7)
for yy in (336, 368, 400):
    s.path('M%s %sQ%s %s %s %s' % (321, yy, 334, yy + 4, 347, yy), stroke='cc', sw=1, sop=0.3)
s.ellipse(334, 306, 15, 4, fill='soft', stroke='cc', sw=1.3, sop=0.7)
s.ellipse(334, 306, 10.5, 2.3, fill='cc', fop=0.14)
s.path(smooth([(186, 520), (190, 545), (196, 570)]), stroke='bg', sw=4, sop=0.55)

# pętle jelita cienkiego (tło)
LOOPS = [[(150, 334), (128, 328), (120, 340), (134, 350), (152, 348)],
         [(150, 364), (126, 358), (114, 372), (130, 384), (150, 380)],
         [(152, 396), (130, 394), (120, 408), (136, 420), (154, 414)]]
for lp in LOOPS:
    s.path(smooth(lp), stroke='cc', sw=13.5, sop=0.55)
for lp in LOOPS:
    s.path(smooth(lp), stroke='soft', sw=11.5)
# IVC prześwituje przez pętle
s.path('M%s 322 L%s 426' % (IVX, IVX), stroke='ven', sw=17, sop=0.0, cap='butt')

# ================= podświetlenia zespoleń =================
A1 = (251, 96)
A2 = (196, 541)
A3 = (250, 330)
A4a = (30, 372)
A4b = (358, 366)
for (x, y), r in [(A1, 19), (A2, 21), (A3, 19), (A4a, 17), (A4b, 17)]:
    s.circle(x, y, r, fill='#' + s.id('glow'))

# ================= układ żył głównych (niebieski) =================
# żyły wątrobowe
HV = [[(58, 112), (78, 92), (97, 76)], [(134, 106), (118, 88), (103, 76)], [(168, 92), (136, 80), (104, 72)]]
for hv in HV:
    vessel(hv, 5.2, 'ven')
flush()
for hv in HV:
    arrow_on(hv, 0.55, 3.4)
# żyły przełykowe ku górze
vessel([(250, 98), (249, 76), (251, 52), (250, 30)], 3.4, 'ven')
vessel([(254, 92), (257, 78), (251, 66)], 2.2, 'ven', 0.9)
vessel([(248, 90), (245, 72), (250, 58)], 2.2, 'ven', 0.9)
# żyły odbytnicze środkowe i dolne -> ż. biodrowa wewnętrzna -> ż. główna dolna
vessel([(188, 566), (166, 562), (136, 544), (112, 522), (IVX + 1, 500)], 4.4, 'ven')
vessel([(190, 548), (176, 552), (160, 559)], 2.4, 'ven', 0.9)
vessel([(204, 566), (214, 572), (226, 574)], 2.4, 'ven', 0.9)
vessel([(203, 550), (214, 558), (226, 574), (236, 580)], 2.4, 'ven', 0.9)
# pępek: żyły nabrzuszne górne i dolne + skórne
vessel([(252, 322), (262, 306), (268, 290)], 2.6, 'ven', 0.9)
vessel([(252, 338), (260, 354), (262, 372)], 2.6, 'ven', 0.9)
for ang in (-20, 20, 160, 200):
    a = math.radians(ang)
    vessel([(250 + 6 * math.cos(a), 330 + 6 * math.sin(a)), (250 + 17 * math.cos(a), 330 + 17 * math.sin(a))], 1.6,
           'ven', 0.7)
# żyły zaotrzewnowe przy okrężnicy
for (x0, sgn) in ((39, -1), (349, 1)):
    for yy in (352, 372, 392):
        vessel([(x0, yy), (x0 + sgn * 9, yy - 3), (x0 + sgn * 20, yy - 12)], 2.2, 'ven', 0.9)
flush()

# ================= układ żyły wrotnej (fiolet) =================
C = (192, 270)
B = (150, 130)
TR = [C, (187, 236), (177, 198), (164, 160), B]
SPL = [(346, 150), (342, 196), (316, 240), (270, 262), (228, 268), C]
SMV = [(176, 404), (177, 350), (183, 304), C]
IMV = [(198, 520), (206, 494), (220, 458), (225, 410), (222, 344), (209, 298), C]
LG = [(253, 100), (246, 120), (248, 142), (239, 159), (216, 180), (197, 208), (186, 230)]
RB = [B, (122, 127), (104, 131)]
LB = [B, (168, 113), (188, 104), (203, 103), (215, 103)]
# żyły przypępkowe kończą się osobno w miąższu wątroby (nie w gałęzi lewej)
PU = [(206, 124), (210, 140), (214, 172), (221, 228), (233, 272), (245, 308), (249, 323)]
PUF = [[(206, 124), (203, 119), (198, 117)], [(206, 124), (209, 119), (211, 114)]]
# drobne dopływy
tw = [
    ([(104, 131), (84, 125), (70, 127)], 2.6), ([(104, 131), (88, 143), (74, 153)], 2.6),
    ([(126, 126), (120, 112), (108, 104)], 2.2),
    ([(170, 112), (174, 126), (184, 130)], 2.2),
    # jelito cienkie
    ([(181, 322), (166, 328), (152, 338)], 3), ([(178, 352), (164, 360), (152, 370)], 3), ([(177, 382), (166, 394), (154, 404)], 3),
    # krętniczo-okrężnicze do jelita ślepego / okrężnicy wstępującej
    ([(176, 404), (160, 432), (112, 444), (70, 434)], 3.4), ([(112, 444), (88, 420), (70, 400)], 2.4),
    # okrężnica zstępująca i esowata
    ([(320, 380), (274, 392), (226, 404)], 3), ([(322, 346), (300, 372), (274, 392)], 2.2),
    ([(292, 478), (254, 462), (222, 448)], 2.6),
    # śledziona
    ([(346, 150), (350, 136), (348, 122)], 2.6), ([(346, 150), (352, 158)], 2.4),
    # odbytnicza górna – gałązki na odbytnicy
    ([(198, 520), (192, 532), (190, 544)], 2.4), ([(198, 520), (203, 532), (203, 546)], 2.4),
]
for pts, w in tw:
    vessel(pts, w, 'mix', 0.9)
vessel(LG, 3.6, 'mix')
vessel(IMV, 5.4, 'mix')
vessel(SPL, 7, 'mix')
vessel(SMV, 8, 'mix')
vessel(RB, 6.5, 'mix')
vessel(LB, 5.5, 'mix')
vessel(TR, 11.5, 'mix', 1.4)
flush()
# żyły przypępkowe – na wierzchu (biegną z przodu)
# mostki (przerwy w tle) tam, gdzie krzyżują ż. żołądkową lewą i ż. śledzionową
_pu = cr_pts(PU, 14)
for cx, cy in ((215, 180), (232, 268)):
    seg = [q for q in _pu if math.hypot(q[0] - cx, q[1] - cy) < 11]
    s.path(polyline(seg), stroke='bg', sw=11, cap='butt')
vessel(PU, 2.8, 'mix', 0.9)
for pf in PUF:
    vessel(pf, 1.8, 'mix', 0.8)
flush()
# pępek
s.circle(250, 330, 5.2, fill='soft', stroke='cc', sw=1.5)
s.path('M247.5 330Q250 332.5 252.5 330', stroke='cc', sw=1.1)

# strzałki kierunku przepływu
arrow_on(TR, 0.45, 5.2)
arrow_on(TR, 0.82, 4.6)
arrow_on(SPL, 0.3, 3.4); arrow_on(SPL, 0.72, 3.4)
arrow_on(SMV, 0.35, 3.8); arrow_on(SMV, 0.78, 3.8)
arrow_on(IMV, 0.3, 2.7); arrow_on(IMV, 0.62, 2.7); arrow_on(IMV, 0.9, 2.7)
arrow_on(RB, 0.6, 3.1); arrow_on(LB, 0.5, 2.7)
arrow_on([(IVX, 300), (IVX, 200)], 0.5, 5.5, 'ven', 0.9)
arrow_on([(IVX, 500), (IVX, 470)], 0.5, 5.5, 'ven', 0.9)
arrow_on([(IVX, 62), (IVX, 50)], 0.5, 5, 'bg')
# strzałka żył przełyku ku górze
mk = s.marker('av', 'ven', 0.9)
s.add('<path d="M250 31 L250 17" marker-end="%s" style="fill:none;stroke:%s;stroke-width:3.4"/>' % (mk, col('ven')))

# ================= numery zespoleń =================
s.num(272, 98, 1, r=8.2, fill='hi', size=12)
s.num(166, 530, 2, r=8.2, fill='hi', size=12)
s.num(274, 330, 3, r=8.2, fill='hi', size=12)
s.num(22, 350, 4, r=8.2, fill='hi', size=12)
s.num(366, 344, 4, r=8.2, fill='hi', size=12)

# ================= podpisy =================
s.label(8, 26, 'żyły wątrobowe')
s.leader([(60, 32), (76, 93)])
s.text(238, 22, [('do ż. głównej górnej', 12.5, 650, None), ('żyłami nieparzystymi', 11.5, 500, .8)], anchor='end', lh=14)
s.label(268, 44, 'przełyk')
s.leader([(266, 40), (258, 44)], dot=False)
s.text(34, 170, 'wątroba', size=13, weight=650, op=.9)
s.text(292, 150, 'żołądek', size=12.5, weight=650, anchor='middle', op=.9)
s.label(372, 190, 'śledziona', anchor='end')
s.text(160, 222, 'żyła wrotna', size=14, weight=750, anchor='end')
s.leader([(163, 217), (180, 214)], dot=False)
s.label(238, 246, 'ż. śledzionowa')
s.label(170, 306, 'ż. krezkowa górna', anchor='end')
s.label(234, 426, ['ż. krezkowa', 'dolna'])
s.text(116, 150, 'gałąź prawa', size=11.5, weight=500, op=.85, anchor='middle')
s.text(196, 92, 'gałąź lewa', size=11.5, weight=500, op=.85, anchor='middle')
s.text(229, 223, 'żż. przypępkowe', size=11, weight=500, op=.85)
s.text(262, 316, 'pępek', size=11.5, weight=500, op=.85)
s.label(8, 482, ['okrężnica', 'wstępująca'])
s.label(372, 280, ['okrężnica', 'zstępująca'], anchor='end')
s.label(226, 548, 'odbytnica')
s.label(8, 534, 'ż. główna dolna')
s.text(142, 386, 'jelito', size=11.5, weight=500, op=.85, anchor='end')

# ================= legenda =================
LY = 606
s.rect(6, LY, 368, H - LY - 6, rx=12, fill='cc', fop=0.035, stroke='cc', sw=1, sop=0.22)
y = LY + 21
s.text(190, y, 'Zespolenia żyły wrotnej z żyłami głównymi', size=13.5, weight=700, anchor='middle', halo=False)
y += 19
# klucz barw
s.path('M16 %s L36 %s' % (y - 4, y - 4), stroke='cc', sw=7.4)
s.path('M16 %s L36 %s' % (y - 4, y - 4), stroke='mix', sw=5)
s.text(42, y, 'układ żyły wrotnej', size=11.5, weight=500, halo=False)
s.path('M150 %s L170 %s' % (y - 4, y - 4), stroke='cc', sw=7.4)
s.path('M150 %s L170 %s' % (y - 4, y - 4), stroke='ven', sw=5)
s.text(176, y, 'układ żył głównych', size=11.5, weight=500, halo=False)
s.circle(292, y - 4, 7, fill='hi', stroke='cc', sw=1.1)
s.text(304, y, 'zespolenie', size=11.5, weight=500, halo=False)
y += 9
s.path('M16 %s L364 %s' % (y, y), stroke='cc', sw=1, sop=0.18)
ENT = [
    (1, 'przełykowe', 'ż. żołądkowa lewa', ['↔ żż. przełykowe → żż. nieparzyste → ż. główna górna']),
    (2, 'odbytnicze', 'ż. odbytnicza górna → ż. krezkowa dolna',
     ['↔ żż. odbytnicze środkowe i dolne → ż. biodrowa', 'wewnętrzna → ż. główna dolna']),
    (3, 'pępkowe', 'żż. przypępkowe', ['↔ żż. skórne, nabrzuszne górne i dolne → obie żyły główne']),
    (4, 'zaotrzewnowe', 'żż. okrężnicy wstępującej i zstępującej',
     ['↔ żż. zaotrzewnowe → żż. nerkowe i jądrowe (jajnikowe)', '→ ż. główna dolna']),
]
NW = {1: 74, 2: 73, 3: 60, 4: 92}
y += 19
for n, name, port, cav in ENT:
    s.num(19, y - 4.2, n, r=8, fill='hi', size=11.5)
    s.text(33, y, name, size=12.5, weight=700, halo=False)
    s.text(33 + NW[n], y, port, size=11.5, weight=600, halo=False, fill='mix')
    for ln in cav:
        y += 14.5
        s.text(33, y, ln, size=11.5, weight=600, halo=False, fill='ven')
    y += 21
print('legend end', y)
s.save(os.path.join(BRZ, 'data/notatka/fig/zyla-wrotna.svg'))
