# -*- coding: utf-8 -*-
"""Ściana żołądka: A) trzy warstwy mięśniówki (schodkowo), B) rzeźba błony śluzowej (przednia ściana usunięta)."""
import sys, math, random
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc')
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/src')
from _P1_wspolne import *
from _P1_wspolne import _dec
from shapely.ops import unary_union

BEZ = '--bryla' in sys.argv
rnd = random.Random(5)
S = Svg('zoladek-sciana', 826, 'Ściana żołądka: trzy warstwy mięśniówki oraz fałdy błony śluzowej z drogą żołądkową i odźwiernikiem.')

SC = 1.17
za = Zoladek(SC, -48, 46)
zb = Zoladek(SC, -36, 468)


def D(g, tol=.15):
    return geom_d(g, tol)


def wpoly(g, kol, op=None, stroke=None, sw=1.2, sop=None):
    if not g.is_empty:
        S.path(D(g), fill=kol, fop=op, stroke=stroke, sw=sw, sop=sop)


def Z(z, pts, n=10):
    return Polygon(cr_pts(z.T(pts), n, True)).buffer(0)


def kreski_wzdluz(linia, clip, dl=(14, 26), przerwa=(2.5, 5), wob=.6):
    """Linia przerywana na pęczki, przycięta do wielokąta; zwraca listę ścieżek."""
    out = []
    g = LineString(linia).intersection(clip)
    for q in (g.geoms if hasattr(g, 'geoms') else [g]):
        if q.is_empty or q.length < 5:
            continue
        s = rnd.uniform(0, 6)
        while s < q.length - 4:
            ln = rnd.uniform(*dl)
            e = min(q.length, s + ln)
            a, m, b = q.interpolate(s), q.interpolate((s + e) / 2), q.interpolate(e)
            cx, cy = 2 * m.x - (a.x + b.x) / 2 + rnd.uniform(-wob, wob), 2 * m.y - (a.y + b.y) / 2 + rnd.uniform(-wob, wob)
            out.append('M%s %sQ%s %s %s %s' % (f(a.x), f(a.y), f(cx), f(cy), f(b.x), f(b.y)))
            s = e + rnd.uniform(*przerwa)
    return out


def wlokna(sciezki, kol, sw, op, jasne=True):
    if not sciezki:
        return
    d = ''.join(sciezki)
    S.path(d, stroke=kol, sw=sw, sop=op)
    if jasne:
        S.add('<g transform="translate(-.8 -1)">')
        S.path(d, stroke='bg', sw=sw * .35, sop=.45)
        S.eg()


# =====================================================================  A. MIĘŚNIÓWKA
z = za
s = z.s
z.dwunastnica(S)
calosc = z.poly
dc = polyline(z.zarys) + 'Z'
S.path(dc, fill='cc', fop=.1, attrs='transform="translate(3 4.5)"')
S.path(dc, fill='bg')
S.path(dc, fill='musc', fop=.3)
S.add('<g %s>' % S.clip('a', dc))

# --- warstwa okrężna (środkowa): pierścienie w poprzek osi
L = []
U = [i / 36 for i in range(0, 37)]
for u in U:
    pts = [z.m(u + .025 * math.sin(math.pi * v / 8 * 8), v) for v in [i / 8 for i in range(9)]]
    a, b = pts[0], pts[-1]
    pts = [(2 * a[0] - pts[1][0], 2 * a[1] - pts[1][1])] + pts + [(2 * b[0] - pts[-2][0], 2 * b[1] - pts[-2][1])]
    L += kreski_wzdluz(cr_pts(pts, 5), calosc, (16, 34), (3, 6))
wlokna(L, 'musc', 3.1, .95)
# dno – pierścienie wokół sklepienia
dno = Z(z, [(199, 84), (206, 58), (222, 32), (250, 18), (282, 34), (300, 68), (306, 96), (290, 92), (250, 86), (224, 85)])
L = []
for k in range(10):
    y0 = 27 + k * 7.6
    L += kreski_wzdluz(cr_pts(z.T([(192, y0 + 12), (218, y0 + 1), (250, y0 - 3), (280, y0 + 3), (312, y0 + 20)]), 8), dno, (14, 28), (3, 6))
wlokna(L, 'musc', 3.1, .95)

# --- okno w warstwie okrężnej: włókna skośne (warstwa wewnętrzna)
OKNO = [(203, 84), (217, 77), (232, 92), (245, 98), (251, 124), (263, 142), (258, 170), (261, 196), (243, 210), (236, 228), (214, 233), (206, 222), (209, 196), (207, 168), (208, 130), (204, 106)]
okno = Z(z, OKNO)
do = D(okno, .1)
S.path(do, fill='bg')
S.path(do, fill='soft4')
S.path(do, fill='mix', fop=.2)
S.add('<g %s>' % S.clip('ok', do))
L = []
for k in range(14):
    p0 = (202 + 2.6 * k, 78 - .3 * k)
    c = (206 + 4.6 * k, 154 - 6.6 * k)
    p1 = (212 + 5.2 * k, 252 - 11.2 * k)
    pts = []
    for i in range(25):
        t = i / 24
        pts.append(z.p((1 - t) ** 2 * p0[0] + 2 * t * (1 - t) * c[0] + t * t * p1[0], (1 - t) ** 2 * p0[1] + 2 * t * (1 - t) * c[1] + t * t * p1[1]))
    L += kreski_wzdluz(pts, okno.buffer(3), (20, 40), (2.5, 4.5))
wlokna(L, 'mix', 3.0, .95)
# cień schodka (brzeg warstwy okrężnej pada na skośną)
S.path(do, stroke='cc', sw=9, sop=.16, attrs='transform="translate(3 3.6)"')
S.eg()
S.path(do, stroke='cc', sw=1.6)
S.path(do, stroke='bg', sw=2.2, sop=.75, attrs='transform="translate(-1.7 -2)"')

# --- warstwa podłużna (zewnętrzna): pasma wzdłuż obu krzywizn i z przełyku
przel = Polygon(z.pl + z.pp[::-1] + z.T([(196, 90), (188, 104)])).buffer(0)
lk = LineString(z.km)
lg = LineString(z.kw)
pas_m = Polygon(z.km + offset_poly(z.km, -21 * s)[::-1]).buffer(0)
pas_w = Polygon(z.kw + offset_poly(z.kw, 25 * s)[::-1]).buffer(0)
pm = unary_union([lk.buffer(13 * s), przel]).intersection(calosc)
pw = lg.buffer(17 * s).intersection(calosc).difference(przel.buffer(1))
for nazwa, reg in (('pm', pm), ('pw', pw)):
    d = D(reg, .2)
    S.path(d, fill='cc', fop=.14, attrs='transform="translate(%s 2.6)"' % ('2.6' if nazwa == 'pm' else '-2.6'))
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.62)
L = []
for k in (3, 7.5, 11.5):
    L += kreski_wzdluz(offset_poly(z.pl[:-1] + z.km, -k * s), pm, (18, 36), (2.5, 4.5), .3)
for k in (3.5, 8.5):
    L += kreski_wzdluz(offset_poly(z.pp[:-1] + z.kw[:30], k * s), przel, (18, 36), (2.5, 4.5), .3)
for k in (3.5, 8.5, 13.5):
    L += kreski_wzdluz(offset_poly(z.kw, k * s), pw, (18, 36), (2.5, 4.5), .3)
L += kreski_wzdluz(cr_pts(z.T([(172, 16), (176, 40), (184, 66), (191, 86)]), 8), przel, (16, 30))
wlokna(L, 'cc', 1.1, .42, False)
for reg in (pm, pw):
    S.path(D(reg, .2), stroke='cc', sw=1.1, sop=.75)

# --- błona surowicza – pozostawiona na dnie
SUR = [(206, 30), (236, 8), (280, 16), (312, 60), (316, 122), (298, 134), (287, 112), (272, 96), (262, 76), (244, 69), (226, 64), (214, 52)]
sur = Z(z, SUR).intersection(calosc)
ds = D(sur, .1)
S.path(ds, fill='cc', fop=.2, attrs='transform="translate(-3 3.6)"')
S.path(ds, fill='bg')
S.path(ds, fill='soft')
S.path(ds, fill='teal', fop=.34)
S.path(ds, stroke='cc', sw=1.3)
pasmo(S, z.T([(230, 36), (250, 28), (270, 34), (286, 52)]), 8 * s, 'bg', .85, 2.2)
pasmo(S, z.T([(294, 70), (300, 88), (302, 108)]), 5 * s, 'bg', .7, 2)

# --- bryłowatość
u_ = uzyj(S, 'br', dc)
cien_swiatlo(S, u_, 'musc', .34, s * .9, .42, .24)
S.eg()
S.path(polyline(z.pl[:-1] + z.km), stroke='cc', sw=2)
S.path(polyline(z.pp[:-1] + z.kw), stroke='cc', sw=2)


# --- zwieracz odźwiernika – silne zgrubienie warstwy okrężnej
def zwieracz(z):
    d = smooth(z.T([(123.5, 219.5), (130, 214.6), (137, 217.5), (139.5, 236), (138, 258), (131, 262), (124, 256.5), (121, 238)]), True)
    S.path(d, fill='cc', fop=.16, attrs='transform="translate(3 3)"')
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.85)
    for x in (126, 130.3, 134.8):
        S.path(smooth(z.T([(x + 1.5, 216.5), (x - 1.8, 228), (x - 2.6, 238), (x - 1.8, 249), (x + 1.5, 259.5)])), stroke='cc', sw=1.1, sop=.45)
    S.path(smooth(z.T([(129, 219), (127.2, 228), (126.8, 238)])), stroke='bg', sw=2.6, sop=.6)
    S.path(d, stroke='cc', sw=1.8)


zwieracz(z)
z.ujscie(S)

# =====================================================================  B. BŁONA ŚLUZOWA
z = zb
S.path('M10 %sH370' % f(414), stroke='cc', sw=1, sop=.25)
T_ = lambda *q: z.T(list(q))
dwun = Polygon(z.T([(124.5, 221.6), (117, 216.5), (106, 212.5), (92, 211), (76, 213), (58, 217), (58, 262), (76, 263), (92, 263), (106, 262), (117, 258.6), (124.5, 254.2)])).buffer(0)
calosc = unary_union([z.poly, dwun.buffer(.8)]).buffer(.8).buffer(-.8)
dc = D(calosc, .1)
# światło: odsunięte o grubość ściany
swiatlo = calosc.buffer(-8.5 * s, 8)
przel = Polygon(z.pl + z.pp[::-1]).buffer(0)
g_przel = Polygon(z.T([(150, 18), (215, 18), (205, 40), (207, 56), (156, 56), (156, 30)])).buffer(0)
swiatlo = unary_union([swiatlo, przel.buffer(-5 * s).intersection(g_przel.buffer(4))])
# przedłużenie światła do brzegu rysunku w dwunastnicy
swiatlo = unary_union([swiatlo, Polygon(z.T([(50, 225), (100, 221), (112, 224), (112, 252), (100, 254), (50, 254)])).buffer(0)])
zg_g = Z(z, [(118, 213), (131, 215), (137, 224), (133, 233.5), (126, 234), (120, 226)])
zg_d = Z(z, [(120, 250), (126, 242.5), (133, 243), (137, 252), (131, 261), (118, 263)])
plica = Polygon(cr_pts(z.T([(214, 70), (205, 86), (192, 101), (188, 102), (192, 92), (196, 78), (199, 66)]), 8, True)).buffer(0)
swiatlo = swiatlo.difference(zg_g.buffer(5 * s)).difference(zg_d.buffer(5 * s)).difference(plica)
swiatlo = swiatlo.buffer(1.2).buffer(-1.2)

S.path(dc, fill='cc', fop=.1, attrs='transform="translate(3 4.5)"')
S.path(dc, fill='bg')
S.path(dc, fill='musc', fop=.88)          # brzeg przecięcia: mięśniówka
S.add('<g %s>' % S.clip('bz', dc))
S.path(dc, stroke='teal', sw=5, sop=.95)     # błona surowicza
podsl = swiatlo.buffer(5 * s, 8).intersection(calosc.buffer(-2.6))
wpoly(podsl, 'bg')
wpoly(podsl, 'soft3')
S.path(D(podsl), stroke='cc', sw=.9, sop=.6)
S.eg()
# zgrubienia zwieracza w przekroju (włókna okrężne przecięte w poprzek)
for q in (zg_g, zg_d):
    wpoly(q, 'bg')
    wpoly(q, 'musc', .95, stroke='cc', sw=1.4)
    b = q.bounds
    cx, cy = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2
    S.path(''.join('M%s %sh.1' % (f(cx + dx), f(cy + dy)) for dx, dy in ((-5, -2), (0, -4.5), (5, 0), (-3.5, 4), (2, 4.5), (0, 0))), stroke='cc', sw=2.8, sop=.35)

# tylna ściana – błona śluzowa
dsw = D(swiatlo, .1)
S.path(dsw, fill='bg')
S.path(dsw, fill='soft')
S.path(dsw, fill='musc', fop=.58)
S.add('<g %s>' % S.clip('b', dsw))


FALDY = []


def falda(pts, w, ton=.42, n=10):
    """zbiera fałd; wszystkie rysowane razem przebiegami, żeby połączenia się zlewały"""
    c = cr_pts(pts, n)
    A = arclen(c)
    tot = A[-1] or 1
    N = normals(c)
    Lp, Rp = [], []
    for p, a_, nn in zip(c, A, N):
        k = min(1, .58 + min(a_, tot - a_) / 26.0)
        h = w * k / 2 * (1 + .12 * math.sin(a_ / 9.0 + w))
        Lp.append((p[0] + nn[0] * h, p[1] + nn[1] * h))
        Rp.append((p[0] - nn[0] * h, p[1] - nn[1] * h))
    g = unary_union([Polygon(Lp + Rp[::-1]).buffer(0), Point(c[0]).buffer(w * .14), Point(c[-1]).buffer(w * .14)])
    FALDY.append((g, c, w, ton))


def rysuj_faldy(lista):
    U_ = unary_union([g for g, *_ in lista]).buffer(1.1, 6).buffer(-1.1, 6)
    d = D(U_, .35)
    S.path(d, fill='cc', fop=.3, attrs='transform="translate(2.4 3.6)"')
    S.path(d, fill='soft', stroke='cc', sw=1.3, sop=.75)
    S.path(d, fill='musc', fop=.22)
    for g, c, w, ton in lista:
        n_ = len(c)
        cc = c[int(n_ * .06):max(int(n_ * .94), int(n_ * .06) + 2)]
        o = [(x - w * .13, y - w * .17) for x, y in cc]
        S.path(polyline(_dec(o, .3)), stroke='bg', sw=f(w * .34), sop=.72)
        o = [(x + w * .2, y + w * .27) for x, y in cc]
        S.path(polyline(_dec(o, .3)), stroke='musc', sw=f(w * .26), sop=.45)


def fala(v, u0, u1, amp, ile, ph, n=26):
    out = []
    for i in range(n):
        t = i / (n - 1)
        u = u0 + (u1 - u0) * t
        out.append(z.m(u, v + amp * math.sin(ile * 2 * math.pi * t + ph) * min(1, 4 * t, 4 * (1 - t) + .3)))
    return out


# droga żołądkowa – rynna między najwyższymi fałdami
droga = [z.p(172, 30), z.p(178, 62), z.p(188, 84)] + [z.m(u, .245) for u in [.08 + .9 * i / 16 for i in range(17)]]
S.path(smooth(droga), stroke='hi', sw=9 * s, sop=.55)
# fałdy ku krzywiźnie większej – niższe, wężykowate, połączone krótkimi fałdami
for v, u0, u1, w, ton, amp, ile, ph in ((.50, .04, .89, 8.0, .46, .048, 3.4, .4), (.66, .08, .83, 6.4, .4, .052, 4.2, 2.3),
                                        (.80, .06, .77, 5.2, .36, .048, 4.6, 4.2)):
    falda(fala(v, u0, u1, amp, ile, ph), w * s, ton)
for a, b, w in (((.2, .48), (.27, .635), 3.6), ((.47, .635), (.43, .77), 3.2), ((.66, .48), (.72, .63), 3.4), ((.33, .77), (.38, .89), 2.8)):
    m = ((a[0] + b[0]) / 2 + .015, (a[1] + b[1]) / 2)
    falda([z.m(*a), z.m(*m), z.m(*b)], w * s, .38)
# dno – kilka krętych fałdów
for pts, w in (([(208, 66), (222, 58), (226, 42), (242, 34), (256, 42), (274, 40)], 5.4), ([(232, 88), (240, 70), (256, 66), (266, 54), (284, 62), (294, 78)], 5.0), ([(214, 80), (226, 70), (232, 56), (248, 52), (258, 42)], 4.6),
               ([(262, 82), (276, 88), (282, 104), (292, 114), (290, 132)], 4.6)):
    falda(z.T(pts), w * s, .38)
rysuj_faldy(FALDY)
FALDY.clear()
# dwa najwyższe fałdy wzdłuż krzywizny mniejszej – równoległe, bez połączeń
for v, u0 in ((.13, .07), (.36, .03)):
    pts = [z.m(u0 + (.93 - u0) * i / 16, v + .008 * math.sin(i * 1.3)) for i in range(17)]
    falda(pts, 10.4 * s, .55)
    rysuj_faldy(FALDY)
    FALDY.clear()
# cień rzucony przez brzeg przecięcia i światło
S.path(dsw, stroke='cc', sw=12, sop=.13, attrs='transform="translate(4 5)"')
S.path(dsw, stroke='cc', sw=4, sop=.14, attrs='transform="translate(1.5 2)"')

# wpust: białawy nabłonek przełyku i linia ząbkowana
zig = [(150, 52), (176, 62), (179.6, 57), (183, 64.4), (186.4, 58.4), (190, 65.6), (193.6, 59), (197, 64.6), (200.6, 57), (215, 50)]
zp = [z.p(150, 10)] + z.T(zig) + [z.p(215, 10)]
S.path(polyline(zp) + 'Z', fill='bg')
S.path(polyline(zp) + 'Z', fill='soft4', fop=.35)
for x0, x1 in ((169, 175), (175, 182), (179, 188)):
    S.path(smooth(z.T([(x0, 16), ((x0 + x1) / 2 + 2, 36), (x1 + 4, 58)])), stroke='cc', sw=1, sop=.3)
S.path(polyline(z.T(zig[1:-1])), stroke='cc', sw=1.6)
S.eg()
S.path(dsw, stroke='cc', sw=1.4)
# fałd wpustowy (plica cardiaca) – czytelny brzeg
S.path(smooth(z.T([(204.5, 75), (200, 86), (192.5, 98.5)])), stroke='bg', sw=2.4, sop=.85)
# obrys
S.path(polyline(z.pl[:-1] + z.km), stroke='cc', sw=2)
S.path(polyline(z.pp[:-1] + z.kw), stroke='cc', sw=2)
S.path(polyline(z.T([(124.5, 221.6), (117, 216.5), (106, 212.5), (92, 211), (76, 213), (60, 217)])), stroke='cc', sw=2)
S.path(polyline(z.T([(124.5, 254.2), (117, 258.6), (106, 262), (92, 263), (76, 263), (60, 264)])), stroke='cc', sw=2)
x0 = z.p(58, 0)[0]
S.rect(x0 - 24, z.p(0, 204)[1], 66, 78, fill=S.lingrad('fb', 0, 0, 1, 0, [(0, 'bg', 1), (.42, 'bg', 1), (1, 'bg', 0)]))
z.ujscie(S)

# strzałka drogi żołądkowej
sm = S.marker('g', 'cc', 1.05)
S.path(smooth([z.m(u, .245) for u in [.12 + .7 * i / 12 for i in range(13)]]), stroke='bg', sw=5, sop=.9)
S.path(smooth([z.m(u, .245) for u in [.12 + .7 * i / 12 for i in range(13)]]), stroke='cc', sw=2.2, extra='marker-end:%s' % sm)

# ---------- wziernik: powierzchnia błony śluzowej pod lupą
LX, LY, LR = 64, 632, 46
cel = zb.m(.3, .63)
kolo = Point(LX, LY).buffer(LR, 32)
S.circle(LX + 2, LY + 3, LR, fill='cc', fop=.1)
S.circle(LX, LY, LR, fill='bg')
S.circle(LX, LY, LR, fill='musc', fop=.55)
q = random.Random(9)
pts = []
for j in range(-4, 5):
    for i in range(-4, 5):
        pts.append((LX + i * 23 + (j % 2) * 11.5 + q.uniform(-4.5, 4.5), LY + j * 20 + q.uniform(-4, 4)))
from shapely.ops import voronoi_diagram
from shapely.geometry import MultiPoint
vd = voronoi_diagram(MultiPoint(pts), envelope=kolo.buffer(30))
dp, dot = '', ''
for cell in vd.geoms:
    c = cell.buffer(-2.1).buffer(1.6, 6).intersection(kolo.buffer(-1))
    if c.is_empty or c.area < 25:
        continue
    for g in (c.geoms if hasattr(c, 'geoms') else [c]):
        dp += geom_d(g, .5)
        mnx, mny, mxx, mxy = g.bounds
        ile = 0
        got = []
        for _ in range(60):
            x, y = q.uniform(mnx, mxx), q.uniform(mny, mxy)
            if g.buffer(-3).contains(Point(x, y)) and all(math.hypot(x - a, y - b) > 6 for a, b in got):
                got.append((x, y))
        dot += ''.join('M%s %sh.1' % (f(x), f(y)) for x, y in got[:6])
S.path(dp, fill='soft', stroke='cc', sw=.9, sop=.55)
S.path(dp, stroke='bg', sw=1.6, sop=.7, attrs='transform="translate(1.1 1.3)"')
S.path(dot, stroke='cc', sw=2.6, sop=.62)
S.circle(LX, LY, LR, fill=S.radgrad('lupa', .32, .28, .8, [(0, 'bg', .25), (.6, 'bg', 0), (1, 'cc', .2)]), stroke='cc', sw=2)
dx, dy = cel[0] - LX, cel[1] - LY
ll = math.hypot(dx, dy)
S.path('M%s %sL%s %s' % (f(LX + dx / ll * LR), f(LY + dy / ll * LR), f(cel[0]), f(cel[1])), stroke='cc', sw=1.1, sop=.8, dash='4 3')
S.circle(cel[0], cel[1], 7, stroke='cc', sw=1.4)

# =====================================================================  NAPISY
if not BEZ:
    S.text(10, 20, 'Mięśniówka: trzy warstwy', size=14, weight=700)
    S.text(10, 35, 'od przodu; warstwy odsłaniane kolejno', size=11.5, weight=500, op=.8)
    z = za
    T = z.p

    def lab(x, y, nm, sub, pts, anchor='start'):
        S.label(x, y, nm, sub, anchor=anchor)
        S.leader(pts)
    lab(370, 30, ['błona', 'surowicza'], None, [(306, 34), T(276, 40)], 'end')
    lab(370, 118, ['warstwa', 'podłużna'], ['zewnętrzna;', 'wzdłuż', 'krzywizn'], [(304, 114), T(291, 158)], 'end')
    lab(370, 262, ['warstwa', 'okrężna'], ['środkowa'], [(314, 258), T(272, 190)], 'end')
    lab(8, 76, ['wcięcie', 'wpustowe'], ['skośne je', 'pogłębiają'], [(64, 72), (110, 72), T(201, 79)])
    lab(8, 150, ['włókna', 'skośne'], ['warstwa', 'wewnętrzna'], [(56, 146), (100, 150), T(230, 140)])
    lab(8, 220, ['pas bez', 'włókien', 'skośnych'], ['przy krzywiźnie', 'mniejszej'], [(58, 216), (100, 212), T(197, 172)])
    lab(8, 358, ['zwieracz', 'odźwiernika'], ['zgrubienie', 'okrężnej'], [(86, 354), T(130, 258)])

    # ---- B
    S.text(10, 436, 'Błona śluzowa', size=14, weight=700)
    S.text(10, 451, 'przednia ściana usunięta', size=11.5, weight=500, op=.8)
    z = zb
    T = z.p
    lab(8, 489, ['linia', 'ząbkowana'], ['granica z', 'przełykiem'], [(74, 486), (110, 492), T(184, 61)])
    lab(370, 454, 'fałd wpustowy', None, [(281, 450), (262, 465), T(200, 87)], 'end')
    lab(370, 532, ['fałdy', 'błony', 'śluzowej'], ['8–10; ku', 'krzywiźnie', 'większej', 'niższe'], [(314, 528), z.m(.3, .77)], 'end')
    lab(8, 558, ['droga', 'żołądkowa'], None, [(78, 554), (108, 566), z.m(.22, .245)])
    S.text(LX, LY + LR + 17, ['pólka i dołeczki'], size=12.5, weight=650, anchor='middle')
    S.text(LX, LY + LR + 31, ['(powiększenie)'], size=11.5, weight=500, anchor='middle', op=.8)
    lab(8, 802, ['zastawka odźwiernika'], ['fałd nad zwieraczem'], [(60, 784), T(129.5, 250)]) if False else None
    S.label(8, 800, 'zastawka odźwiernika', ['fałd nad zwieraczem'])
    S.leader([(96, 784), T(129.5, 250)])
    lab(370, 768, ['mięśniówka'], None, [(290, 764), T(228, 278.5)], 'end')
    lab(370, 794, ['błona śluzowa'], ['z tkanką podśluzową'], [(250, 790), T(196, 271)], 'end')

zapis(S)
