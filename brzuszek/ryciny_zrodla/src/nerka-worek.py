import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T07_wspolne import *

H = 634
S = Rys('nerka-worek', H, 'Worek powięziowy nerki prawej w przekroju strzałkowym: blaszki powięzi nerkowej łączą się nad nadnerczem, a u dołu zostają otwarte')
OY = 36
Cx, Cy, KAT = 170, 275 + OY, math.radians(13)


def K(u, v, du=0):
    """układ nerki: u wzdłuż osi (dół +), v ku przodowi (na rysunku w lewo)"""
    u += du
    return (Cx - u * math.sin(KAT) - v * math.cos(KAT), Cy + u * math.cos(KAT) - v * math.sin(KAT))


def Y(*p):
    return [(x, y + OY) for x, y in p]


def najbl(P_, p):
    L_ = LineString(P_)
    q = L_.interpolate(L_.project(Point(p)))
    return (q.x, q.y)


NER = [(-105, 0), (-98, 16), (-78, 29), (-45, 37), (0, 40), (45, 37), (80, 28), (100, 14), (106, -2), (99, -18), (76, -29), (40, -34), (0, -34.5), (-40, -33), (-75, -27), (-97, -15)]
g_ner = W([K(*p) for p in NER])

# ---------------------------------------------------------------- kształty
PRZEP = Y((274, 230), (266, 206), (259, 176), (248, 138), (230, 104), (202, 76), (166, 57), (124, 46), (80, 42), (34, 44), (-12, 50))          # brzuszna powierzchnia przepony
BP = Y((219, 113), (210, 128), (192, 141), (170, 160), (150, 189), (134.5, 221), (126, 250), (121.5, 275), (115, 300), (112, 330), (112, 360), (113.5, 392), (118, 428), (126, 462), (134, 492), (140, 522), (142.5, 562))
BT = Y((219, 113), (225, 128), (230, 150), (236, 180), (243, 215), (247, 252), (247, 290), (243, 328), (234, 366), (221, 402), (205, 436), (188, 466), (177, 494), (172.5, 520), (172, 562))
SCI = Y((275, 208), (270, 222), (268, 250), (265, 300), (259, 350), (252, 400), (246, 446))                                                       # przednia powierzchnia mięśnia czworobocznego
OTR = Y((168, 154), (148, 180), (130.5, 214), (121, 246), (115.5, 272), (110, 294), (104, 306), (93, 303), (76, 304), (62, 315), (58, 334), (66, 351), (83, 358.5), (98, 361), (105, 372), (106.5, 392), (108, 426), (107.5, 462), (104, 496), (96, 530), (84, 562), (72, 590))
g_wor = Polygon(cr_pts(BP, 10) + cr_pts(BT, 10)[::-1]).buffer(0)
YD = H - 12                                                                       # dolna krawędź rysunku (wygaszona)

g_cz = gladz(Polygon(cr_pts(SCI, 10) + cr_pts(Y((270, 446), (278, 410), (286, 360), (293, 300), (297, 240), (298, 210), (290, 200)), 10)).buffer(0), 3)
g_mb = W(Y((250, 447), (249, 470), (242, 500), (232, 532), (221, 564), (206, 614), (172, 614), (186, 568), (202, 530), (219, 496), (234, 466)))
# ---------------------------------------------------------------- tkanka łączna zaotrzewnowa: za blaszką tylną, przed przednią, przy polu nagim wątroby
c_pr = cr_pts(PRZEP, 12)
c_bt, c_bp, c_ot = cr_pts(BT, 10), cr_pts(BP, 10), cr_pts(OTR, 10)
zao = Polygon(c_bt + Y((150, 640), (172, 640)) + cr_pts(Y((186, 568), (202, 530), (219, 496), (234, 466), (247, 446), (252, 400), (259, 350), (265, 300), (268, 250), (270, 222)), 8) + c_pr[:64]).buffer(0)
zao = zao.difference(g_cz).difference(g_mb)
S.path(gd(zao), fill='soft3', fop=.45)
D = ''
rn = random.Random(4)
for y in range(128, 440, 15):
    q = LineString(c_bt).intersection(LineString([(0, y + OY), (380, y + OY)]))
    a = q.coords[0][0] if q.geom_type == 'Point' else q.geoms[0].coords[0][0]
    D += 'M%s %sl%s %s' % (f(a + 4), f(y + OY), f(rn.uniform(5, 8)), f(rn.uniform(-3, 4)))
S.path(D, stroke='mix', sw=.9, sop=.42)
przed = Polygon(c_bp[6:] + [(143, 640), (70, 640)] + c_ot[::-1]).buffer(0)
S.path(gd(przed), fill='soft3', fop=.45)

# ---------------------------------------------------------------- tylna ściana brzucha
gm = Polygon(cr_pts(Y((283, 30), (286, 90), (286, 140), (282, 190), (272, 212)), 10) + cr_pts(Y((297, 214), (302, 190), (305, 140), (304, 90), (300, 30)), 10)).buffer(0)
S.path(gd(gm), fill=lin(S, 'sg', 0, OY + 78, 0, OY + 128, [(0, 'musc', 0), (1, 'musc', .4)]))
peczki4(S, gm.buffer(-2).intersection(box(200, OY + 112, 380, 600)), lambda x, y: 1.15, n=60, L=8, w=1.3, op=.2, seed=3, odst=5)
bryla(S, 'cz', gd(g_cz), baza='musc', ton='musc', t0=.05, t1=.6, glebia=8, kontur=0, rzut=(1.4, 2), blask=.42)
peczki4(S, g_cz.buffer(-3), lambda x, y: math.pi / 2 + .02 + max(0, y - 280) * .0009, n=110, L=10, w=1.5, op=.24, seed=8, odst=5.6)
S.uz('cz', stroke='cc', sw=1.8)
for k, (x, y, rx, ry) in enumerate(((294.5, 100 + OY, 9.5, 15), (289, 196 + OY, 9.5, 14.5))):
    g = elipsa(x, y, rx, ry, -6)
    bryla(S, 'zb%d' % k, gd(g), baza='bone', ton='yel', t0=.02, t1=.25, glebia=5, kontur=0, rzut=(1.2, 1.8), blask=.4)
    jamki(S, g.buffer(-3.4), n=26, L=2, w=1.9, op=.4, seed=3 + k, odst=4)
    S.uz('zb%d' % k, stroke='cc', sw=1.7)

g_bi = W(Y((262, 434), (273, 440), (277, 456), (272, 486), (262, 520), (250, 556), (236, 612), (208, 612), (224, 556), (236, 520), (245, 484), (249, 454)))
bryla(S, 'bi', gd(g_bi), baza='bone', ton='yel', t0=.02, t1=.22, glebia=7, kontur=0, rzut=(1.2, 1.6), blask=.4)
jamki(S, g_bi.buffer(-4), n=120, L=2.2, w=2.1, op=.36, seed=5, odst=4.8)
S.uz('bi', stroke='cc', sw=1.8)
bryla(S, 'mb', gd(g_mb), baza='musc', ton='musc', t0=.05, t1=.6, glebia=7, kontur=0, rzut=(1.2, 1.8), blask=.42)
peczki4(S, g_mb.buffer(-3), lambda x, y: 1.9, n=60, L=10, w=1.5, op=.24, seed=9, odst=5.4)
S.uz('mb', stroke='cc', sw=1.8)

# ---------------------------------------------------------------- torebka tłuszczowa (schodzi do dołu biodrowego)
g_tl = unary_union([g_wor, Polygon(cr_pts(Y((143, 545), (142, 562), (130, 586), (112, 616)), 8) + cr_pts(Y((172, 616), (185, 570), (178, 556), (170, 545)), 8)).buffer(.5)]).buffer(0).difference(g_mb.buffer(1))
S.path(gd(g_tl), fill='bg')
S.path(gd(g_tl), fill='soft3')
S.path(gd(g_tl), fill=S.lingrad('tl-g', .2, .1, .8, 1, [(0, 'yel', 0), (1, 'yel', .16)]))
tluszcz4(S, g_tl.buffer(-1.8).difference(g_ner.buffer(2.6)), r=5.7, seed=5, op=.5)

# ---------------------------------------------------------------- przepona: rozpoczyna się cienko przy dolnym żebrze
g_pr = vtube(offset_poly(c_pr, 4.6), lambda s, u: 3 + 6.2 * min(1, u * 5) - 1.5 * u)[0]
bryla(S, 'pr', gd(g_pr), baza='musc', ton='musc', t0=.05, t1=.6, glebia=6, kontur=0, rzut=None, blask=.42)
peczki4(S, g_pr.buffer(-1.8), kat_do_linii(c_pr), n=90, L=11, w=1.4, op=.26, seed=9, odst=5.4)
S.uz('pr', stroke='cc', sw=1.7)

# ---------------------------------------------------------------- wątroba; na polu nagim zrasta się z przeponą i nadnerczem, niżej ma otrzewną
WAT = Y((-40, 54), (0, 51), (40, 47.5), (82, 46.5), (124, 50.5), (163, 61.5), (195, 81), (214, 104), (207, 117), (188, 130), (169, 147), (156, 162), (142, 180), (124.5, 213), (115, 245), (108.5, 270), (101, 285), (86, 293), (60, 298), (20, 305), (-40, 316))
g_wa = W(WAT)
naga = Polygon(Y((150, 50), (202, 76), (226, 100), (219, 116), (192, 141), (168, 158), (150, 140)))
S.path(gd(naga.difference(g_wa)), fill='soft3', fop=.7)
bryla(S, 'wa', gd(g_wa), baza='soft', ton='musc', t0=.5, t1=.98, glebia=13, kontur=0, rzut=None, blask=.34)
S.uz('wa', stroke='cc', sw=1.5)

# ---------------------------------------------------------------- nadnercze
NAD = Y((215, 127), (221, 146), (226, 164), (225, 175), (212, 171.5), (199, 164), (184, 162.5), (172, 169.5), (167, 166), (176, 155), (194, 142))
bryla(S, 'na', gd(W(NAD)), baza='hi', ton='yel', t0=.1, t1=.62, glebia=6, kontur=0, rzut=(1.2, 2), blask=.4)
S.path(d_o(Y((212, 138), (216, 153), (218, 166))) + d_o(Y((206, 143), (196, 150), (182, 157))), stroke='yel', sw=1.3, sop=.6)
S.uz('na', stroke='cc', sw=1.7)

# ---------------------------------------------------------------- nerka
S.path(gd(g_ner), fill='cc', fop=.13, attrs='transform="translate(2 3.2)"')
bryla(S, 'ne', gd(g_ner, .1), baza='soft', ton='musc', t0=.26, t1=.56, glebia=9, kontur=0, rzut=None, blask=.35)
PIR = [((-64, 0), (-89, 17), (-90, -15)), ((-45, 4), (-77, 20.5), (-38, 28.5)), ((-49, -4.5), (-78, -20), (-41, -26)), ((-13, 5), (-30, 30), (9, 31.5)), ((-17, -4.5), (-33, -26.5), (5, -27.5)),
       ((20, 5), (17, 31.5), (54, 27.5)), ((16, -4.5), (13, -27.5), (50, -25.5)), ((49, 4), (61, 26.5), (85, 17)), ((46, -4.5), (58, -24.5), (83, -19)), ((69, 0), (91, 12), (91, -13))]
PL, PG = [], []
for w, a, b in PIR:
    p = [K(*q) for q in obrys_piramidy(w, a, b, 3.4, 3)]
    PL.append((d_z(p), K(*w), K(*a), K(*b)))
    PG.append(W(p))
D = ''
for (d, w, a, b), g in zip(PL, PG):                               # promienie rdzeniowe w korze
    for j in range(1, 6):
        q = (a[0] + (b[0] - a[0]) * j / 6, a[1] + (b[1] - a[1]) * j / 6)
        l = math.hypot(q[0] - w[0], q[1] - w[1])
        ux, uy = (q[0] - w[0]) / l, (q[1] - w[1]) / l
        k = LineString([w, (w[0] + ux * 80, w[1] + uy * 80)]).intersection(g)
        l = k.length if k.geom_type == 'LineString' else l
        D += 'M%s %sl%s %s' % (f(w[0] + ux * (l + 1)), f(w[1] + uy * (l + 1)), f(ux * 4.6), f(uy * 4.6))
S.path(D, stroke='bg', sw=1.5, sop=.6)
piramidy(S, PL, None, n=8)
kropki(S, g_ner.buffer(-3.6).difference(unary_union(PG).buffer(1.6)), 130, .9, 'art', .5, 3)
torebka(S, gd(g_ner, .1))

# ---------------------------------------------------------------- pasma łącznotkankowe
PAS = []
for u, v, dl in ((-62, -30, -10), (-20, -34, -4), (22, -34.5, 8), (64, -31, 20), (97, 17, 18)):
    a = K(u, v)
    b = najbl(c_bt if v < 0 else c_bp, (a[0] + (40 if v < 0 else -12), a[1] + dl))
    d = d_o([b, ((a[0] + b[0]) / 2 + 1, (a[1] + b[1]) / 2 + 2.5), a])
    PAS.append(((a[0] + b[0]) / 2 + 1, (a[1] + b[1]) / 2 + 2.5))
    S.path(d, stroke='bg', sw=4.2, sop=.9)
    S.path(d, stroke='mix', sw=1.9)

# ---------------------------------------------------------------- powięź nerkowa: u góry przechodzi w powięź przepony, u dołu otwarta (gradient wygasza końce)
zan = lambda n, k: lin(S, n, 0, OY + 526, 0, OY + 560, [(0, k, 1), (1, k, 0)])
kc, km, kb = zan('zc', 'cc'), zan('zm', 'mix'), zan('zb', 'bg')
POL = Y((219, 114), (218.5, 104), (212, 92), (197, 78.5))
dp = linia(PRZEP[2:8])
S.path(dp, stroke=lin(S, 'pc', 150, 0, 200, 0, [(0, 'mix', 0), (1, 'mix', 1)]), sw=2.4)
for d in (d_o(BP), d_o(BT)):
    S.path(d, stroke=kb, sw=6.8, sop=.85)
    S.path(d, stroke=kc, sw=5.2)
S.path(d_o(POL), stroke='cc', sw=5.6)
for d in (d_o(BP), d_o(BT)):
    S.path(d, stroke=km, sw=3.6)
    S.path(d, stroke=kb, sw=.9, sop=.45)
S.path(d_o(POL), stroke='mix', sw=4)
S.path(d_o(POL), stroke='bg', sw=.9, sop=.45)

# ---------------------------------------------------------------- okrężnica i otrzewna
g_ok = nieregularna(85, 331.5 + OY, 24.5, 24, 10, .05, 6, 5)
S.path(d_z(OTR[6:18] + Y((112, 372), (110, 340), (112, 310))), fill='soft3')
jelito(S, 'ok', g_ok, sciana=4.6, amp=4.6, lam=13, seed=4, kontur=1.8, ton='musc', t0=.12, t1=.45, dno=.3)
c_w = cr_pts(WAT, 10)
iw = min(range(len(c_w)), key=lambda i: math.dist(c_w[i], (158, 160 + OY)))
OW = [OTR[0], (161, 154.5 + OY)] + c_w[iw + 3::9]
jam = Polygon(c_ot + [(72, 640), (-20, 640), (-20, 330)] + [p for p in c_w[::-1] if p[1] > 160 + OY]).buffer(0).difference(g_wa)
S.path(gd(jam), fill='bg')
S.path(gd(jam), fill=lin(S, 'ja', 118, 0, 24, 0, [(0, 'teal', .24), (1, 'teal', 0)]))
S.path(d_o(OW), stroke='teal', sw=2.6)
S.path(d_o(OTR), stroke='bg', sw=5, sop=.8)
S.path(d_o(OTR), stroke='teal', sw=3.2)
# szczelina nad wątrobą: otrzewna wątroby i przepony
S.path(d_o(Y((-14, 51), (34, 45.5), (80, 44), (118, 47), (146, 54))), stroke='teal', sw=2.6)

# ---------------------------------------------------------------- nerka obniżona o 2 cm
g_ob = affinity.translate(g_ner, -38 * math.sin(KAT), 38 * math.cos(KAT)).buffer(1.5).exterior.difference(g_ner.buffer(5.5)).intersection(box(0, 380, 380, 600))
S.path(gd(g_ob), stroke='bg', sw=4, sop=.85)
S.path(gd(g_ob), stroke='cc', sw=1.7, dash='5 4', cap='butt')

# wygaszenia
wyg(S, 'wl', 0, 0, 26, 0, -2, 40, 30, 320)
S.rect(-2, YD - 34, 384, 48, fill=lin(S, 'wd', 0, YD, 0, YD - 34, [(0, 'bg', 1), (1, 'bg', 0)]))
if not BEZ:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T07_worek_napisy.py'), encoding='utf-8').read())
zapisz7(S)
