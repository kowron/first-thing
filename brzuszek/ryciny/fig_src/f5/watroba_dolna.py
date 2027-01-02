# Rycina: watroba-dolna – powierzchnia dolna wątroby, litera H
import sys, os, math
sys.path.insert(0, os.path.dirname(__file__))
from f5lib import *
from shapely import affinity

BRZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
s = Svg('watroba-dolna', 612, 'Powierzchnia dolna wątroby: bruzdy w kształcie litery H, płaty, pęcherzyk żółciowy, żyła główna dolna')

# ---------- kształt wątroby ----------
OUT = [(16, 208), (22, 162), (48, 124), (90, 105), (128, 99), (147, 101), (158, 105), (171, 100), (205, 98),
       (233, 100), (243, 111), (253, 100), (285, 101), (322, 113), (350, 135), (364, 163), (360, 185),
       (338, 206), (305, 229), (272, 251), (248, 271), (225, 285), (196, 293), (160, 301), (120, 312),
       (78, 306), (42, 283), (22, 250)]
dens = cr_pts(OUT, 10, closed=True)
liver = Polygon(dens).buffer(0)
LD = smooth(OUT, closed=True)

s.radgrad('lg', 0.33, 0.3, 0.8, [(0, 'musc', 0.36), (0.55, 'musc', 0.54), (1, 'musc', 0.76)])
s.radgrad('lhl', 0.5, 0.5, 0.5, [(0, 'bg', 0.55), (1, 'bg', 0)])
s.lingrad('gb', 0, 0, 1, 0, [(0, 'grn', 0.75), (0.45, 'grn', 0.42), (1, 'grn', 0.8)])
s.lingrad('ivc', 0, 0, 1, 1, [(0, 'ven', 0.75), (1, 'ven', 1)])
cl = s.clip('lc', LD)

# cień pod narządem
s.path(smooth([(x + 3, y + 5) for x, y in OUT], closed=True), fill='cc', fop=0.10)
s.path(LD, fill='soft')
s.path(LD, fill='#' + s.id('lg'))
# plan: cień wzdłuż brzegu tylnego i światło wzdłuż przedniego
sh = liver.difference(affinity.translate(liver, 0, -9))
s.path(geom_d(sh), fill='cc', fop=0.11)
sh2 = liver.difference(affinity.translate(liver, -5, -4))
s.path(geom_d(sh2), fill='cc', fop=0.07)
hl = liver.difference(affinity.translate(liver, 2, 5))
s.path(geom_d(hl), fill='bg', fop=0.45)
s.g(cl)
s.ellipse(86, 168, 62, 44, fill='#' + s.id('lhl'), rot=-20)
s.ellipse(305, 150, 40, 24, fill='#' + s.id('lhl'), rot=25, op=0.7)
s.ellipse(210, 150, 20, 34, fill='#' + s.id('lhl'), op=0.6)
# delikatne wyciski (bez podpisów) – nierówna powierzchnia
s.path(smooth([(40, 235), (70, 222), (108, 232), (128, 262)]), stroke='cc', sw=7, sop=0.05)
s.path(smooth([(60, 150), (95, 136), (128, 146)]), stroke='cc', sw=8, sop=0.045)
s.path(smooth([(280, 190), (310, 172), (338, 172)]), stroke='cc', sw=8, sop=0.045)
s.eg()

s.path(LD, stroke='cc', sw=2.1)
# ---------- litera H: podświetlenie ----------
GBAX = [(153, 84), (155, 108), (160, 138), (168, 166), (178, 188), (188, 200)]
gb_pts = cr_pts(GBAX, 14)


def gbw(sv, t):
    if t < 0.17:
        return 42 * math.sqrt(max(0.0, 1 - ((0.17 - t) / 0.17) ** 2)) + 0.8
    if t < 0.42:
        return 42 - 3 * (t - 0.17) / 0.25
    if t < 0.86:
        u = (t - 0.42) / 0.44
        return 39 - 29 * (u ** 1.1)
    return 10 - 2.5 * (t - 0.86) / 0.14


gb_poly, gL, gR, gpts, gS = vtube(gb_pts, gbw, 1.0)
HIL = [(184, 207), (188, 193), (203, 187), (227, 187), (242, 190), (248, 204), (244, 221), (229, 227), (203, 227), (188, 221)]
hil = Polygon(cr_pts(HIL, 8, closed=True)).buffer(0)
FISS_A = [(243.5, 108), (243, 140), (243.5, 170), (244, 196)]
FISS_B = [(244.5, 214), (245, 232), (243, 252), (238, 272)]
IVC = (171, 271)

hi_geom = unary_union([
    gb_poly.buffer(5), hil.buffer(4.5),
    LineString(cr_pts(FISS_A, 8)).buffer(8), LineString(cr_pts(FISS_B, 8)).buffer(7.5),
    Point(IVC).buffer(1).buffer(21),
]).intersection(liver.buffer(-1))
s.path(geom_d(hi_geom, 0.2), fill='hi', fop=0.95)
s.path(geom_d(hi_geom, 0.2), stroke='cc', sw=0.9, sop=0.35)

# ---------- płat ogoniasty i czworoboczny: delikatne kontury ----------
# wyrostek ogoniasty – pomost do płata prawego między dołem pęcherzyka a dołem żyły głównej
s.g(cl)
s.ellipse(216, 256, 17, 22, fill='#' + s.id('lhl'), op=0.75)
s.path(smooth([(196, 240), (199, 262), (207, 284)]), stroke='cc', sw=5, sop=0.07)
s.eg()

# ---------- dół strzałkowy lewy: bruzda + więzadła ----------
s.path(smooth(FISS_A), stroke='cc', sw=7.5, sop=0.30)
s.path(smooth(FISS_B), stroke='cc', sw=6.5, sop=0.30)
# więzadło obłe – sznur wychodzący przed brzeg przedni
TER = [(249, 60), (247, 84), (244.5, 108), (243, 140), (243.5, 170), (244.5, 199)]
s.path(smooth(TER), stroke='cc', sw=7.4)
s.path(smooth(TER), stroke='bone', sw=4.6)
s.path(smooth([(x - 1.1, y) for x, y in TER]), stroke='bg', sw=1.2, sop=0.8)
s.ellipse(249.2, 59.5, 3.8, 2.2, fill='bone', stroke='cc', sw=1.4, rot=-6)
# więzadło przewodu żylnego – cienkie pasmo
VEN = [(244.5, 211), (245, 232), (243, 252), (238, 273)]
s.path(smooth(VEN), stroke='cc', sw=4.6)
s.path(smooth(VEN), stroke='bone', sw=2.4)

# ---------- wnęka ----------
s.path(geom_d(hil, 0.15), fill='soft')
s.path(geom_d(hil, 0.15), fill='musc', fop=0.85)
s.path(geom_d(hil, 0.15), fill='cc', fop=0.38, stroke='cc', sw=1.3, sop=0.85)
# żyła wrotna: pień (przekrój) + gałąź lewa do końca lewego (tam dochodzą oba więzadła) i krótka prawa
s.path(smooth([(196, 213), (213, 214), (232, 210), (243.5, 205)]), stroke='cc', sw=9.6)
s.path(smooth([(196, 213), (213, 214), (232, 210), (243.5, 205)]), stroke='mix', sw=7)
s.circle(213, 213.5, 9, fill='mix', stroke='cc', sw=1.5)
s.circle(213, 213.5, 5.6, fill='cc', fop=0.45)
# tętnica wątrobowa właściwa
s.circle(227, 199, 5, fill='art', stroke='cc', sw=1.4)
s.circle(227, 199, 2.4, fill='cc', fop=0.5)
# przewód wątrobowy
s.circle(203, 197, 5.6, fill='grn', stroke='cc', sw=1.4)
s.circle(203, 197, 2.9, fill='cc', fop=0.5)

# ---------- pęcherzyk żółciowy ----------
gbd = geom_d(gb_poly, 0.1)
s.path(geom_d(affinity.translate(gb_poly, 2.2, 3), 0.2), fill='cc', fop=0.22)
s.path(gbd, fill='soft3')
s.path(gbd, fill='#' + s.id('gb'))
gcl = s.clip('gc', gbd)
s.g(gcl)
s.path(smooth([(145, 92), (146, 120), (152, 148), (162, 174)]), stroke='bg', sw=5, sop=0.5)
s.path(smooth([(166, 100), (170, 130), (176, 160), (184, 184)]), stroke='cc', sw=6, sop=0.12)
s.eg()
s.path(gbd, stroke='cc', sw=1.9)
# przewód pęcherzykowy do przewodu wątrobowego
s.path(smooth([(187, 199.5), (192, 201), (197.5, 198.5)]), stroke='cc', sw=5)
s.path(smooth([(187, 199.5), (192, 201), (197.5, 198.5)]), stroke='grn', sw=2.6)

# ---------- żyła główna dolna ----------
s.ellipse(IVC[0] + 1.5, IVC[1] + 2.5, 17.5, 15, fill='cc', fop=0.25)
s.ellipse(IVC[0], IVC[1], 16.5, 14, fill='#' + s.id('ivc'), stroke='cc', sw=1.9, rot=-8)
s.ellipse(IVC[0] + 0.5, IVC[1] + 0.5, 11.5, 9.2, fill='cc', fop=0.5, rot=-8)
s.path('M158.5 266Q161 259 168 257.6', stroke='bg', sw=1.6, sop=0.75)

# więzadło obłe ponad brzegiem (na wierzchu konturu)
s.path(smooth(TER[:3]), stroke='cc', sw=7.4)
s.path(smooth(TER[:3]), stroke='bone', sw=4.6)
s.path(smooth([(x - 1.1, y) for x, y in TER[:3]]), stroke='bg', sw=1.2, sop=0.8)
s.ellipse(249.2, 59.5, 3.8, 2.2, fill='bone', stroke='cc', sw=1.4, rot=-6)

# ---------- podpisy na narządzie ----------
s.text(84, 204, 'płat prawy', size=14, weight=700, anchor='middle')
s.text(306, 166, 'płat lewy', size=14, weight=700, anchor='middle')

# ---------- podpisy u góry ----------
s.label(208, 17, 'płat czworoboczny', anchor='middle')
s.leader([(208, 23), (208, 152)])
s.label(40, 44, 'pęcherzyk żółciowy')
s.leader([(150, 50), (152, 92)])
s.label(8, 76, 'brzeg przedni')
s.leader([(44, 82), (58, 117)])
s.label(372, 40, 'więzadło obłe', anchor='end')
s.leader([(283, 36), (252.5, 62)])
s.label(372, 78, 'wcięcie pępkowe', anchor='end')
s.leader([(268, 73), (248.5, 104)])

# ---------- podpisy u dołu ----------
s.label(8, 346, 'żyła główna dolna')
s.leader([(124, 340), (165, 282)])
s.label(197, 346, 'płat ogoniasty', anchor='middle')
s.leader([(210, 333), (217, 250)])
s.label(372, 346, 'wnęka wątroby', anchor='end')
s.leader([(281, 340), (233, 312), (233, 222)])
s.label(372, 281, ['więzadło', 'przewodu żylnego'], anchor='end')
s.leader([(312, 277), (245.5, 244)])
s.text(190, 372, 'widok od dołu · przód u góry · strona prawa po lewej', size=11.5, weight=500, anchor='middle', op=0.8,
       halo=False)

# ---------- schemat litery H ----------
PY = 388
s.rect(6, PY, 368, 216, rx=12, fill='cc', fop=0.035, stroke='cc', sw=1, sop=0.22)
s.text(190, PY + 22, 'Bruzdy układają się w literę H', size=14, weight=700, anchor='middle', halo=False)
XL, XR = 138, 242
Y0, Y1, YM = PY + 56, PY + 166, PY + 111
TH = 19
# ramiona
hb1 = unary_union([LineString([(XR, Y0), (XR, Y1)]).buffer(TH / 2), LineString([(XL, YM), (XR, YM)]).buffer(TH / 2)])
hb2 = LineString([(XL, Y0), (XL, YM - 23)]).buffer(TH / 2)
hb3 = LineString([(XL, YM + 23), (XL, Y1)]).buffer(TH / 2)
for hb in (hb1, hb2, hb3):
    s.path(geom_d(affinity.translate(hb, 1.5, 2.5), 0.1), fill='cc', fop=0.12)
for hb in (hb1, hb2, hb3):
    s.path(geom_d(hb, 0.1), fill='hi', stroke='cc', sw=1.2, sop=0.55)
# zawartość
# pęcherzyk
mg = Polygon(cr_pts([(XL, Y0 - 5), (XL + 6.2, Y0 + 2), (XL + 5.6, Y0 + 16), (XL + 2.6, Y0 + 26), (XL, Y0 + 30),
                     (XL - 2.6, Y0 + 26), (XL - 5.6, Y0 + 16), (XL - 6.2, Y0 + 2)], 8, closed=True))
s.path(geom_d(mg, 0.1), fill='soft3')
s.path(geom_d(mg, 0.1), fill='grn', fop=0.6, stroke='cc', sw=1.3)
# żyła główna
s.circle(XL, Y1 - 12, 6.6, fill='ven', stroke='cc', sw=1.3)
s.circle(XL, Y1 - 12, 3.6, fill='cc', fop=0.45)
# więzadło obłe
s.path('M%s %sL%s %s' % (XR, Y0 - 4, XR, YM - 9), stroke='cc', sw=6)
s.path('M%s %sL%s %s' % (XR, Y0 - 4, XR, YM - 9), stroke='bone', sw=3.6)
# więzadło przewodu żylnego
s.path('M%s %sL%s %s' % (XR, YM + 9, XR, Y1 + 2), stroke='cc', sw=3.8)
s.path('M%s %sL%s %s' % (XR, YM + 9, XR, Y1 + 2), stroke='bone', sw=1.8)
s.text((XL + XR) / 2, YM + 4, 'wnęka wątroby', size=11.5, weight=650, anchor='middle', halo=False)
# płaty w zatokach
s.text((XL + XR) / 2, Y0 + 12, [('płat', 12, 650, None), ('czworoboczny', 12, 650, None)], size=12, anchor='middle',
       halo=False, lh=14)
s.text((XL + XR) / 2, YM + 30, [('płat', 12, 650, None), ('ogoniasty', 12, 650, None)], size=12, anchor='middle',
       halo=False, lh=14)
# nagłówki ramion
s.text(XL + 34, PY + 41, 'doły strzałkowe prawe', size=11.5, weight=650, anchor='end', halo=False, op=0.85)
s.text(XR - 34, PY + 41, 'dół strzałkowy lewy', size=11.5, weight=650, anchor='start', halo=False, op=0.85)
# opisy boczne
LX, RX = XL - 16, XR + 16
s.text(LX, Y0 + 8, [('dół pęcherzyka', 12.5, 650, None), ('żółciowego', 12.5, 650, None),
                    ('pęcherzyk żółciowy', 11.5, 500, .8)], anchor='end', halo=False, lh=14.5)
s.text(LX, YM + 30, [('dół żyły głównej', 12.5, 650, None), ('żyła główna dolna', 11.5, 500, .8)], anchor='end',
       halo=False, lh=14.5)
s.text(RX, Y0 + 8, [('dół żyły pępkowej', 12.5, 650, None), ('więzadło obłe', 11.5, 500, .8)], halo=False, lh=14.5)
s.text(RX, YM + 22, [('dół przewodu', 12.5, 650, None), ('żylnego', 12.5, 650, None),
                     ('więzadło przewodu', 11.5, 500, .8), ('żylnego', 11.5, 500, .8)], halo=False, lh=14.5)
# co leży we wnęce
yy = PY + 201
s.path('M18 %s L362 %s' % (yy - 17, yy - 17), stroke='cc', sw=1, sop=0.18)
s.text(16, yy, 'we wnęce:', size=11.5, weight=650, halo=False)
for cx, c, name in [(80, 'grn', 'przewód wątrobowy'), (194, 'art', 't. wątrobowa właściwa'), (320, 'mix', 'ż. wrotna')]:
    s.circle(cx, yy - 4, 4.6, fill=c, stroke='cc', sw=1.2)
    s.circle(cx, yy - 4, 2.1, fill='cc', fop=0.45)
    s.text(cx + 8, yy, name, size=11.5, weight=500, halo=False)
s.save(os.path.join(BRZ, 'data/notatka/fig/watroba-dolna.svg'))
print('ok')
