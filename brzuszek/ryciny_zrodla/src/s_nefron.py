# -*- coding: utf-8 -*-
# Ryc. nefron (zlecenie S): nefron i cewka zbiorcza na tle klina nerki.
import sys, math, random, re
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc')
from ryclib import *
from shapely.geometry import Polygon, Point, LineString
from shapely.ops import unary_union
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/src')
sys.dont_write_bytecode = True
from _P1_wspolne import krotka

TRYB = sys.argv[1] if len(sys.argv) > 1 else 'calosc'   # 'bryla' = bez napisów
OUT_S = '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/sonnet/nefron.svg'
H = 616

S = Svg('nefron', H, 'Nefron i cewka zbiorcza w klinie nerki: ciałko nerkowe, część główna, pętla Henlego, '
        'wstawka, cewka zbiorcza i przewód brodawkowy; drugi, blady nefron z pętlą krótką')

# kolory odcinków: (kolor, krycie)
K2 = ('grn', .56)     # część główna kręta
K3 = ('grn', .32)     # część główna prosta
K4 = ('mix', .88)     # część cienka
K5 = ('teal', .34)    # część gruba
K6 = ('teal', .62)    # wstawka
K7 = ('yel', .34)     # cewka zbiorcza
K8 = ('yel', .55)     # przewód brodawkowy


def dr(pts, n=14, step=1.2):
    return resample(cr_pts(pts, n), step)


def dstr(c, tol=.12):
    g = LineString(c).simplify(tol)
    return polyline(list(g.coords))


def rurka(c, w, k, o, obrys=1.35, swiatlo=True, cap='butt'):
    """rurka 3D: obrys, podkład, barwa, cień po prawej-dole, światło po lewej-górze"""
    d = dstr(c)
    S.path(d, stroke='cc', sw=round(w + 2 * obrys, 2), cap=cap)
    S.path(d, stroke='bg', sw=round(w, 2), cap=cap)
    S.path(d, stroke=k, sw=round(w, 2), sop=o, cap=cap)
    if swiatlo and w > 4:
        S.path(d, stroke=k, sw=round(w * .3, 2), sop=.45, cap='butt',
               attrs='transform="translate(%s %s)"' % (f(w * .2), f(w * .23)))
        S.path(d, stroke='bg', sw=round(w * .2, 2), sop=.78, cap='round',
               attrs='transform="translate(%s %s)"' % (f(-w * .17), f(-w * .2)))


def stozek(p0, p1, w0, w1, k, o, obrys=1.35):
    """krótkie przejście między średnicami"""
    c = [(p0[0] + (p1[0] - p0[0]) * i / 8, p0[1] + (p1[1] - p0[1]) * i / 8) for i in range(9)]
    _, L, R = tube(c, w0 + 2 * obrys, w1 + 2 * obrys)
    S.path(polyline(L + R[::-1]) + 'Z', fill='cc')
    _, L, R = tube(c, w0, w1)
    S.path(polyline(L + R[::-1]) + 'Z', fill='bg')
    S.path(polyline(L + R[::-1]) + 'Z', fill=k, fop=o)


def grot(x, y, kat, kolor='yel', r=4.2, halo=True):
    """mały grot (strzałka wewnątrz kanalika)"""
    a = math.radians(kat)
    ux, uy = math.cos(a), math.sin(a)
    nx, ny = -uy, ux
    tip = (x + ux * r, y + uy * r)
    b1 = (x - ux * r * .85 + nx * r * .82, y - uy * r * .85 + ny * r * .82)
    b2 = (x - ux * r * .85 - nx * r * .82, y - uy * r * .85 - ny * r * .82)
    mid = (x - ux * r * .3, y - uy * r * .3)
    d = polyline([tip, b1, mid, b2]) + 'Z'
    if halo:
        S.path(d, stroke='bg', sw=2.2, sop=.9)
    S.path(d, fill=kolor)


def strzalka(p0, p1, kolor='ven', sw=2.6, grot_r=4.6):
    """strzałka na zewnątrz kanalika (wchłanianie zwrotne)"""
    dx, dy = p1[0] - p0[0], p1[1] - p0[1]
    L = math.hypot(dx, dy)
    ux, uy = dx / L, dy / L
    tip = (p1[0], p1[1])
    base = (p1[0] - ux * grot_r * 1.6, p1[1] - uy * grot_r * 1.6)
    nx, ny = -uy, ux
    d = polyline([tip, (base[0] + nx * grot_r, base[1] + ny * grot_r), (base[0] - nx * grot_r, base[1] - ny * grot_r)]) + 'Z'
    S.path('M%s %sL%s %s' % (f(p0[0]), f(p0[1]), f(base[0] + ux), f(base[1] + uy)), stroke='bg', sw=sw + 2.4, sop=.9)
    S.path(d, stroke='bg', sw=2.4, sop=.9)
    S.path('M%s %sL%s %s' % (f(p0[0]), f(p0[1]), f(base[0] + ux), f(base[1] + uy)), stroke=kolor, sw=sw)
    S.path(d, fill=kolor)


# ======================= TŁO: klin nerki =======================
def wedge_d():
    return ('M8 37 Q190 -7 372 37 '
            'C369 150 342 292 276 372 C262 389 244 396 232 388 '        # prawy słup, zaokrąglony koniec
            'L220 376 L190 380 L160 376 L148 388 C136 396 118 389 104 372 '
            'C38 292 11 150 8 37 Z')


WD = wedge_d()
# cień rzucony klina
S.path(WD, fill='cc', fop=.07, attrs='transform="translate(2.5 3.5)"')
S.path(WD, fill='bg')
S.path(WD, fill='soft')
g = S.radgrad('kora', .42, .16, .85, [(0, 'musc', .04), (.55, 'musc', .13), (1, 'musc', .34)])
S.path(WD, fill=g)

# promień rdzeniowy (jaśniejszy pas rdzenia wstępujący w korę; nie dochodzi do torebki)
RAY = 'M156 216 C157 150 158 92 162 60 C166 37 186 29 214 29 C242 29 262 36 266 62 C270 96 271 150 272 216 Z'
S.path(RAY, fill='bg', fop=.55)
S.path(RAY, fill='soft4', fop=.8)
S.add('<g %s>' % S.clip('ray-c', RAY))
rnd = random.Random(7)
D = []
for i in range(14):
    x = 160 + i * 8.2 + rnd.uniform(-1.5, 1.5)
    y0 = 40 + abs(x - 213) * .35 + rnd.uniform(0, 14)
    D.append('M%s %sQ%s %s %s %s' % (f(x + (213 - x) * .05), f(y0), f(x), f((y0 + 216) / 2), f(x - (213 - x) * .03), f(216)))
S.path(''.join(D), stroke='mix', sw=.9, sop=.28)
S.eg()

# piramida (rdzeń) – podstawa wypukła ku obwodowi, wierzchołek = brodawka
PIR = ('M76 215 Q190 141 304 215 '
       'C286 290 236 346 222 386 C221 408 207 423 190 423 C173 423 159 408 158 386 '
       'C144 346 94 290 76 215 Z')
S.path(PIR, fill='bg')
S.path(PIR, fill='soft4')
S.add('<g %s>' % S.clip('pir-c', PIR))
# pas zewnętrzny ciemniejszy, brodawka jaśniejsza
g = S.lingrad('pir', 0, 0, 0, 1, [(0, 'mix', .34), (.32, 'mix', .22), (.62, 'mix', .08), (1, 'musc', .14)])
S.rect(40, 140, 300, 300, 0, fill=g)
# światło z lewej / cień po prawej
g = S.lingrad('pirx', 0, 0, 1, 0, [(0, 'bg', .0), (.28, 'bg', .38), (.55, 'bg', 0), (1, 'cc', .09)])
S.rect(70, 140, 240, 300, 0, fill=g)
# prążki zbieżne ku brodawce
rnd = random.Random(11)
D = []
for i in range(27):
    t = (i + .5) / 27
    x0 = 76 + 228 * t + rnd.uniform(-2, 2)
    y0 = 214 - 144 * t * (1 - t) - 6
    x1 = 190 + (t - .5) * 34 + rnd.uniform(-1, 1)
    y1 = 440
    mx = (x0 + x1) / 2 + (x0 - 190) * .10
    my = (y0 + y1) / 2 - 8
    D.append('M%s %sQ%s %s %s %s' % (f(x0), f(y0), f(mx), f(my), f(x1), f(y1)))
S.path(''.join(D), stroke='mix', sw=.9, sop=.24)
S.eg()
S.path('M76 215 Q190 141 304 215', stroke='mix', sw=1.6, sop=.55)
S.path('M76 215 C94 290 144 346 158 386 C159 408 173 423 190 423 C207 423 221 408 222 386 C236 346 286 290 304 215',
       stroke='cc', sw=1.1, sop=.45)

# kropkowanie kory (labirynt)
kora_g = Polygon(dr([(10, 40), (100, 22), (190, 16), (280, 22), (370, 40), (362, 160), (318, 290), (300, 222), (190, 178), (80, 222), (62, 290), (18, 160)]) ).buffer(-4)
kora_g = kora_g.difference(Polygon([(154, 10), (274, 10), (274, 220), (154, 220)]))
kropki(S, kora_g, n=190, r=.75, kolor='musc', op=.55, seed=5)

# torebka włóknista (cienka, na obwodzie kory)
S.path('M8 37 Q190 -7 372 37', stroke='cc', sw=6.4, sop=.75)
S.path('M8 37 Q190 -7 372 37', stroke='bone', sw=4.6)
S.path('M9 36 Q190 -8 371 36', stroke='bg', sw=1.2, sop=.8)
S.path('M372 37 C369 150 342 292 276 372 C262 389 244 396 232 388', stroke='cc', sw=1.9)
S.path('M8 37 C11 150 38 292 104 372 C118 389 136 396 148 388', stroke='cc', sw=1.9)

# ======================= kielich =======================
KAL_OUT = ('M157 385 C141 390 132 405 137 421 C143 437 166 440 175 449 C179 455 180 462 180 470 '
           'L200 470 C200 462 201 455 205 449 C214 440 237 437 243 421 C248 405 239 390 223 385 '
           'C231 397 232 410 227 419 C220 431 204 434 190 434 C176 434 160 431 153 419 C148 410 149 397 157 385 Z')
g = S.lingrad('kiel', 0, 0, 1, 0, [(0, 'bone', 1), (.3, 'bg', 1), (.75, 'bone', 1), (1, 'musc', .5)])
S.path(KAL_OUT, fill='bg')
S.path(KAL_OUT, fill=g)
S.path('M153 419 C160 431 176 434 190 434 C204 434 220 431 227 419 C232 410 231 397 223 385 C221 408 207 423 190 423 C173 423 159 408 157 385 C149 397 148 410 153 419 Z', fill='soft3', fop=.45)
S.path(KAL_OUT, stroke='cc', sw=1.7)
S.path('M181 468 L199 468', stroke='bg', sw=4)

# pole sitowe – otworki na szczycie brodawki
for (x, y) in [(181, 418.6), (186, 420.8), (194.5, 420.8), (199, 418.4)]:
    S.ellipse(x, y, 1.5, 1.1, fill='cc', fop=.65)

# ======================= NEFRON DRUGI (blady, pętla krótka) =======================
C2 = (318, 118)
S.add('<g style="opacity:.5">')


def cialko(cx, cy, R, ang_pole=180, seed=3, grubo=True):
    """torebka kłębka z kłębkiem z krętych pętli włośniczek"""
    S.circle(cx + 1.6, cy + 2.4, R, fill='cc', fop=.13)
    S.circle(cx, cy, R, fill='bg')
    S.circle(cx, cy, R, fill='soft3', fop=.85, stroke='cc', sw=1.5)
    S.circle(cx, cy, R * .82, fill='bg', stroke='cc', sw=.8, sop=.45)
    # pętle włośniczek wychodzące z bieguna naczyniowego
    a0 = math.radians(ang_pole)
    px, py = cx + R * .72 * math.cos(a0), cy + R * .72 * math.sin(a0)
    rnd = random.Random(seed)
    loops = [(-66, .70), (62, .66), (-27, .76), (30, .76), (3, .50)]
    for k, (da, rr) in enumerate(loops):
        a = a0 + math.pi + math.radians(da)
        ex, ey = cx + R * rr * .92 * math.cos(a), cy + R * rr * .92 * math.sin(a)
        dx, dy = ex - px, ey - py
        L = math.hypot(dx, dy) or 1
        nx, ny = -dy / L, dx / L
        w = R * .2
        z = 1 if k % 2 == 0 else -1
        def q(t, o):
            return (px + dx * t + nx * w * o, py + dy * t + ny * w * o)
        pts = [(px, py), q(.22, .2 + .5 * z), q(.40, 1.1), q(.58, .45 + .25 * z), q(.76, 1.05), q(.97, .55),
               q(1.02, -.35), q(.82, -1.0), q(.63, -.40 - .3 * z), q(.45, -1.1), q(.24, -.45 + .25 * z), (px, py)]
        d = smooth(pts)
        S.path(d, stroke='cc', sw=R * .185)
        S.path(d, stroke='art', sw=R * .185 - 1.2)
        S.path(d, stroke='bg', sw=.5, sop=.55, attrs='transform="translate(-.4 -.55)"')


def tetniczka(pts, w0, w1, kat_konca):
    c = dr(pts)
    d = dstr(c)
    S.path(d, stroke='cc', sw=round(w0 + 2.4, 2), cap='butt')
    S.path(d, stroke='art', sw=w0, cap='butt')
    S.path(d, stroke='bg', sw=round(w0 * .2, 2), sop=.5,
           attrs='transform="translate(%s %s)"' % (f(-w0 * .15), f(-w0 * .2)))
    x, y = c[-1]
    # przecięty koniec
    S.ellipse(x, y, w0 * .34, (w0 + 2.4) / 2, fill='art', stroke='cc', sw=1.2, rot=kat_konca)
    S.ellipse(x, y, w0 * .15, w0 * .26, fill='bg', fop=.7, rot=kat_konca)


# naczynia drugiego ciałka
tetniczka([(326, 110), (336, 106), (347, 100)], 5.6, 5.6, -26)
tetniczka([(324, 107), (328, 99), (331, 89)], 3.8, 3.8, -68)
cialko(C2[0], C2[1], 15.5, ang_pole=-45, seed=9)
pc2 = dr([(309, 128), (301, 139), (306, 152), (322, 151), (336, 142), (348, 152), (345, 168), (330, 176), (312, 168),
          (297, 172), (283, 177), (275, 167), (282, 154), (281, 140), (271, 131), (259, 132), (255, 142), (255, 153)])
rurka(pc2, 9.6, *K2)
st2 = dr([(255, 152), (255, 188), (255, 224)])
rurka(st2, 9.6, *K3)
stozek((255, 223), (255, 231), 9.6, 3.4, *K3)
th2 = dr([(255, 230), (255, 236), (254.6, 240)])
rurka(th2, 3.4, *K4, obrys=1.2, swiatlo=False)
stozek((254.6, 239), (253.6, 246), 3.4, 8, *K5)
gr2 = dr([(253.6, 245.4), (251, 252.5), (245, 255), (240, 250), (238.6, 240), (238.6, 200), (238.6, 150), (240, 112),
          (247, 98), (261, 94), (277, 92), (292, 88)])
rurka(gr2, 8, *K5)
ws2 = dr([(291, 88.4), (304, 92), (315, 86), (316, 73), (330, 68), (340, 78), (351, 74), (350, 60), (336, 56), (322, 61),
          (308, 52), (292, 56), (281, 68), (265, 72), (251, 78), (239, 90), (228, 99), (217, 101)])
rurka(ws2, 9, *K6)
S.eg()

# ======================= CEWKA ZBIORCZA =======================
# druga cewka (dopływa pod kątem ostrym) i cewka zbiorcza jako jedna bryła w kształcie Y, grubiejąca ku brodawce
cd2 = dr([(258, 270), (246, 284), (233, 298), (222, 312), (215.8, 330), (215, 338)])
cd1 = dr([(211.5, 80.5), (215.4, 91), (215.8, 110), (216, 170), (216, 260), (216, 310), (215.3, 328),
          (213.4, 342), (209, 357), (201.5, 377), (195, 394), (191.4, 408), (190.2, 421)])


def szerokosc(s, t, c):
    y = point_at(c, s)[1]
    if y < 312:
        return 9.6
    if y < 340:
        return 9.6 + 2.0 * (y - 312) / 28
    if y < 372:
        return 11.6 + 1.0 * (y - 340) / 32
    return 12.6


g1 = vtube(cd1, lambda s, t: szerokosc(s, t, cd1), 1.0)[0]
g2 = vtube(cd2, lambda s, t: 8.6, 1.0)[0]
ycd = unary_union([g1, g2]).buffer(1.6).buffer(-1.6)
if hasattr(ycd, 'geoms'):
    ycd = max(ycd.geoms, key=lambda q: q.area)
dy = geom_d(ycd, .1)
S.path(dy, stroke='cc', sw=2.7)
S.path(dy, fill='bg')
S.path(dy, fill='yel', fop=.34)
# przewód brodawkowy – ciemniejszy odcinek
dp = dr([(206.4, 364), (201.5, 377), (195, 394), (191.4, 408), (190.2, 421)])
S.path(dstr(dp), stroke='yel', sw=12.6, sop=.34, cap='butt')
for c_, w_ in ((cd1, 10), (cd2, 8.6)):
    d_ = dstr(c_[2:-2] if c_ is cd2 else c_)
    S.path(d_, stroke='yel', sw=round(w_ * .28, 2), sop=.42, cap='butt', attrs='transform="translate(2 2.3)"')
    S.path(d_, stroke='bg', sw=round(w_ * .2, 2), sop=.8, attrs='transform="translate(-1.7 -2)"')
S.ellipse(258, 270, 3.1, 5.6, fill='bg', stroke='cc', sw=1.3, rot=-48)
S.ellipse(258, 270, 1.5, 3.4, fill='yel', fop=.75, rot=-48)
S.ellipse(190.2, 421.4, 6.4, 3.0, fill='cc')
S.ellipse(190.2, 421.2, 4.6, 1.9, fill='bg')
S.ellipse(190.2, 421.2, 4.6, 1.9, fill='yel', fop=.55)
# krople moczu w kielichu
for (x, y, r) in [(190.4, 428, 2.3), (189.8, 440, 3.0), (190.6, 453, 2.5)]:
    S.path('M%s %sC%s %s %s %s %s %sC%s %s %s %s %s %sZ' % (
        f(x), f(y - r * 1.6), f(x + r * .5), f(y - r * .5), f(x + r), f(y - r * .2), f(x + r * .0 + r), f(y + r * .25),
        f(x + r * .9), f(y + r * 1.4), f(x - r * .9), f(y + r * 1.4), f(x - r), f(y + r * .25))
        if False else
        'M%s %sC%s %s %s %s %s %sA%s %s 0 1 1 %s %sC%s %s %s %s %s %sZ' % (
            f(x), f(y - r * 1.9), f(x + r * .25), f(y - r), f(x + r), f(y - r * .55), f(x + r), f(y + r * .1),
            f(r), f(r), f(x - r), f(y + r * .1), f(x - r), f(y - r * .55), f(x - r * .25), f(y - r), f(x), f(y - r * 1.9)),
        fill='yel', stroke='cc', sw=.7, sop=.5)

# ======================= NEFRON GŁÓWNY (pętla długa) =======================
C1 = (118, 105)
# 1) naczynia + ciałko
tetniczka([(105, 108), (95, 113), (85, 118), (76, 121)], 7, 7, -28)
tetniczka([(105, 100), (96, 94), (86, 88), (79, 84)], 4.9, 4.9, 34)

# drogi kanalika
p2 = dr([(128, 114), (137.5, 122), (134.5, 132.5), (124, 135), (113, 137), (107, 147), (112, 162),
         (100, 173), (86, 167), (72, 170), (64, 184), (74, 196), (91, 192), (104, 183), (121, 178), (137, 182),
         (149, 174), (150, 163), (142, 156), (144, 146), (153.5, 142), (158.5, 132), (153.5, 122), (157, 112),
         (165, 112), (168.4, 121), (168.4, 134)])
s3 = dr([(168.4, 133), (168.4, 175), (168.4, 232), (168.4, 262)])   # prosty: najpierw w promieniu rdzeniowym
t4 = dr([(168.4, 269), (168.6, 300), (169.2, 345), (171, 373), (176.8, 383), (182.6, 375), (184.8, 358), (186, 334), (186, 318)])
g5 = dr([(186, 309), (186.2, 280), (186.4, 220), (186.4, 150), (186, 108), (183, 88), (172, 79.5), (156, 77), (140, 76), (127, 74)])
w6 = dr([(128, 74.2), (115, 70), (108, 60), (113, 49), (126, 46.5), (132, 55), (135, 65), (145, 66), (149, 55), (152, 44),
         (163, 41), (172, 48), (177, 60), (187, 66), (198, 68.5), (205, 72)])

# cień rzucony kanalików
S.add('<g transform="translate(2.4 3.4)" style="opacity:.13">')
for c_, w_ in ((p2, 12.4), (s3, 12.4), (g5, 10.6), (w6, 11.8), (t4, 5.4)):
    S.path(dstr(c_, .3), stroke='cc', sw=w_)
S.eg()

cialko(C1[0], C1[1], 18.5, ang_pole=182, seed=3)
rurka(p2, 9.8, *K2)
# ujście światła torebki w część główną (biegun kanalikowy)
S.path('M126.2 118.4 L133.2 111.4', stroke='cc', sw=.8, sop=.35)
rurka(s3, 9.8, *K3)
stozek((168.4, 261), (168.4, 270), 9.8, 3.4, *K3)
rurka(t4, 3.4, *K4, obrys=1.25, swiatlo=False)
stozek((186, 318.6), (186, 308.4), 3.4, 8.2, *K5)
rurka(g5, 8.2, *K5)
rurka(w6, 9.2, *K6)
# wstawka przechodzi płynnie w cewkę zbiorczą
rurka(dr([(204.2, 71.4), (208.4, 75.4), (212.2, 81.6), (213.8, 86)]), 9.5, *K7)

# ======================= strzałki w środku kanalika (żółte) =======================
grot(131.2, 119.2, 40)                 # przesącz wpływa do części głównej
grot(92.4, 170.6, 190)
grot(186.4, 195, -90)
grot(186.4, 285, -90)
grot(216, 135, 90)
grot(216, 232, 90)
grot(202.4, 374.5, 112, r=4.6)

# ======================= strzałki niebieskie (wchłanianie zwrotne) =======================
strzalka((62.5, 178.5), (44, 172))
strzalka((150, 181), (154.5, 197))
strzalka((162, 236), (145, 236))
strzalka((121, 43), (116.5, 27))

def zapisz_s():
    t = S.render()
    t = re.sub(r' d="([^"]*)"', lambda m: ' d="%s"' % krotka(m.group(1)), t)
    ile = {}
    for d in re.findall(r'<path d="([^"]*)"', t):
        ile[d] = ile.get(d, 0) + 1
    nr, D = {}, ''
    for d, n in ile.items():
        if n > 1 and len(d) > 70:
            nr[d] = '%s-u%d' % (S.fid, len(nr))
            D += '<path id="%s" d="%s"/>' % (nr[d], d)
    t = re.sub(r'<path d="([^"]*)"', lambda m: '<use href="#%s"' % nr[m.group(1)] if m.group(1) in nr else m.group(0), t)
    t = t.replace(';stroke-linecap:round;stroke-linejoin:round', '')
    i = t.index('</defs>')
    t = t[:i] + D + '</defs><g style="stroke-linecap:round;stroke-linejoin:round">' + t[i + 7:].replace('</svg>', '</g></svg>')
    open(OUT_S, 'w', encoding='utf-8').write(t)
    print('nefron zapisany', H, round(len(t.encode()) / 1024, 1), 'KB')


if TRYB == 'bryla':
    zapisz_s()
    sys.exit()

# ======================= napisy =======================
# strefy
S.text(55, 244, [('kora', 14, 700, None), ('część', 11.5, 500, .85), ('skłębiona', 11.5, 500, .85)], size=14, anchor='middle')
S.text(222, 42, 'promień rdzeniowy', size=11.5, weight=650, anchor='middle')
S.text(130, 260, [('rdzeń', 14, 700, None), ('piramida', 11.5, 500, .85)], size=14, anchor='middle')

# naczynia
S.label(5, 56, ['naczynie', 'odprowadzające'])
S.leader([(52, 75), (77, 84.4)])
S.label(5, 141, ['naczynie', 'doprowadzające'])
S.leader([(52, 130), (75, 121.6)])

# pętle
S.label(5, 368, 'pętla długa')
S.leader([(74, 364), (100, 362), (169.5, 353)])
S.label(374, 279, 'pętla krótka', anchor='end')
S.leader([(312, 266), (296, 252), (252, 252)])

# brodawka, otwór, kielich
S.label(5, 408, ['brodawka', 'nerkowa'])
S.leader([(74, 404), (100, 401), (170, 401)])
S.label(374, 399, ['otwór', 'brodawkowy'], anchor='end')
S.leader([(292, 410), (272, 421), (195, 421)])
S.label(374, 446, ['kielich', 'nerkowy'], anchor='end')
S.leader([(322, 442), (300, 432), (240, 425)])

# ======================= numery =======================
def numer(x, y, n, k, od=None):
    if od:
        S.leader([(x, y), od], r=1.7)
    S.circle(x, y, 8, fill='bg')
    S.circle(x, y, 8, fill=k[0], fop=min(.55, k[1]), stroke='cc', sw=1.3)
    S.text(x, y + 4.1, str(n), size=11.5, weight=750, anchor='middle', halo=False)


numer(141, 96, 1, ('soft3', .9), (133.4, 101))
numer(50, 196, 2, K2)
numer(150, 218, 3, K3, (162.4, 218))
numer(152, 318, 4, K4, (166.6, 318))
numer(200.6, 170, 5, K5)
numer(92, 45, 6, K6, (107.6, 53))
numer(230, 232, 7, K7)
numer(216, 392, 8, K8, (200.5, 387))

# ======================= legenda =======================
S.path('M12 482 L368 482', stroke='cc', sw=1, sop=.22)
S.text(14, 500, 'nefron', size=14, weight=700)
S.text(236, 500, 'cewka zbiorcza', size=14, weight=700)
L1 = [(1, 'ciałko nerkowe', ('soft3', .9)), (2, 'część główna – odcinek kręty', K2), (3, 'część główna – odcinek prosty', K3),
      (4, 'część cienka pętli Henlego', K4), (5, 'część gruba pętli Henlego', K5), (6, 'wstawka', K6)]
for i, (n, t, k) in enumerate(L1):
    y = 517 + i * 16.4
    numer(22, y, n, k)
    S.label(35, y + 4.3, t)
for i, (n, t, k) in enumerate([(7, 'cewka zbiorcza', K7), (8, 'przewód brodawkowy', K8)]):
    y = 517 + i * 16.4
    numer(244, y, n, k)
    S.label(257, y + 4.3, t)
S.path('M236 559 L250 559', stroke='yel', sw=2.6)
grot(252, 559, 0, 'yel', r=5, halo=False)
S.text(262, 563, 'przesącz, mocz', size=12, weight=500)
strzalka((236, 577), (258, 577))
S.text(262, 581, 'wchłanianie', size=12, weight=500)
S.text(262, 595, 'zwrotne', size=12, weight=500)

zapisz_s()
