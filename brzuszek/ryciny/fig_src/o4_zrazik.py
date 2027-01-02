import math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from o4lib import *


def hleader(pts, **kw):
    d = 'M' + ' L'.join('%s %s' % (f(x), f(y)) for x, y in pts)
    S.path(d, stroke='bg', sw=3.2, sop=.85)
    S.leader(pts, **kw)

FID = 'zrazik-krazenie'
H = 646
S = Svg(FID, H, 'Zrazik wątroby: krew płynie od obwodu do żyły śródzrazikowej, żółć od środka ku obwodowi')

# ---------- definicje ----------
CX, CY, R = 146, 226, 120
mk_blood = S.marker('mv', 'ven', 1.2)
mk_bile = S.marker('mg', 'grn', 1.1)
mk_dark = S.marker('mk', 'cc', 0.8)
S.radgrad('sin', CX, CY, R, [(0, 'ven', 1), (.45, 'ven', .95), (1, 'mix', 1)], units='userSpaceOnUse')
S.radgrad('par', CX, CY, R * 1.05, [(0, 'soft', 1), (.7, 'soft', 1), (1, 'soft3', 1)], units='userSpaceOnUse')
S.radgrad('cv', -0.3, -0.3, 1.3, [(0, 'bg', .55), (.35, 'ven', .9), (1, 'ven', 1)])


def hexpts(cx, cy, r, rot=-90, ky=1.0):
    return [(cx + r * math.cos(math.radians(rot + 60 * i)), cy + ky * r * math.sin(math.radians(rot + 60 * i)))
            for i in range(6)]


HX = hexpts(CX, CY, R)
hexd = polyline(HX) + 'Z'
clipattr = S.clip('hex', hexd)


def polar(a, r, cx=CX, cy=CY):
    return (cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a)))


def hex_r(a):
    """odległość od środka do brzegu sześciokąta w kierunku a (st.)."""
    # sześciokąt ostrym wierzchołkiem do góry: apotema skierowana pod kątem -60,0,60...
    rel = (a - 0) % 60 - 30  # kąt względem apotemy (apotemy na 0, 60, ... dla rot=-90)
    ap = R * math.cos(math.radians(30))
    return ap / math.cos(math.radians(rel))


# ---------- sąsiednie zraziki (tło) ----------
for i, (x, y) in enumerate(HX):
    a = -90 + 60 * i
    x2, y2 = polar(a, R + 34)
    S.path('M%s %s L%s %s' % (f(x), f(y), f(x2), f(y2)), stroke='cc', sw=1.1, sop=.28, dash='3 4')
# delikatne tło miąższu sąsiadów
S.path(hexd, fill='soft', fop=.0)

# ---------- zrazik: miąższ ----------
S.path(hexd, fill='#' + S.id('par'))
S.g(clipattr)
# beleczki: podział na komórki (delikatne kreski poprzeczne)
cords = []
sinus = []
for k in range(6):
    th = -90 + 60 * k
    for j in range(4):
        cords.append(th + 15 * j)
        sinus.append(th + 15 * j + 7.5)
# komórki w beleczkach
for ci, a in enumerate(cords):
    rmax = hex_r(a) + 4
    r = 22 + (4.7 if ci % 2 else 0)
    step = 9.5
    while r < rmax:
        w = 2 * math.pi * r * 15 / 360 * 0.42
        p1 = polar(a - math.degrees(w / r) * 0.95, r)
        p2 = polar(a + math.degrees(w / r) * 0.95, r)
        S.path('M%s %s L%s %s' % (f(p1[0]), f(p1[1]), f(p2[0]), f(p2[1])), stroke='cc', sw=.8, sop=.11)
        r += step
# naczynia włosowate (zatokowe) – promieniste, lekko faliste
for i, a in enumerate(sinus):
    rmax = hex_r(a) + 6
    pts = []
    n = 14
    for s in range(n + 1):
        r = 12 + (rmax - 12) * s / n
        wob = 1.6 * math.sin(s * 1.3 + i * 0.9)
        pts.append(polar(a + math.degrees(wob / max(r, 1)), r))
    d = smooth(pts)
    S.path(d, stroke='#' + S.id('sin'), sw=4.2, op=.62)
    S.path(d, stroke='bg', sw=.9, sop=.3)
# kilka zespoleń między sąsiednimi naczyniami
for i, a in enumerate(sinus):
    if i % 3 == 1:
        r = 55 + (i * 7) % 30
        p1 = polar(a, r)
        p2 = polar(a + 15, r + 6)
        S.path('M%s %s L%s %s' % (f(p1[0]), f(p1[1]), f(p2[0]), f(p2[1])), stroke='#' + S.id('sin'), sw=2.4, op=.55)
# kanaliki żółciowe w osi beleczek
for a in cords:
    rmax = hex_r(a) - 2
    p1 = polar(a, 20)
    p2 = polar(a, rmax)
    S.path('M%s %s L%s %s' % (f(p1[0]), f(p1[1]), f(p2[0]), f(p2[1])), stroke='grn', sw=1.25, dash='2.2 2.6', sop=.9)
S.eg()

# brzeg zrazika – bez przegrody (cienka linia przerywana)
S.path(hexd, stroke='cc', sw=1.3, sop=.55, dash='5 3.5')

# ---------- żyła śródzrazikowa ----------
S.circle(CX, CY, 14.5, fill='bg', stroke=None)
S.circle(CX, CY, 13, fill='#' + S.id('cv'), stroke='ven', sw=1.6)
S.ellipse(CX - 4, CY - 4.5, 4.2, 2.6, fill='bg', fop=.5, rot=-35)

# ---------- strzałki przepływu ----------
for k in range(6):
    th = -90 + 60 * k
    # krew: po naczyniu włosowatym tuż obok wierzchołka -> do środka
    a = th + 7.5
    r0, r1 = hex_r(a) - 12, 25
    p0, p1 = polar(a, r0), polar(a, r1)
    gname = 'ba%d' % k
    S.lingrad(gname, p0[0], p0[1], p1[0], p1[1], [(0, 'mix', 1), (1, 'ven', 1)], units='userSpaceOnUse')
    dd = 'M%s %s L%s %s' % (f(p0[0]), f(p0[1]), f(p1[0]), f(p1[1]))
    S.path(dd, stroke='bg', sw=7.5, sop=.95)
    S.path(dd, stroke='#' + S.id(gname), sw=3.6, attrs='marker-end="%s"' % mk_blood)
    # żółć: po beleczce obok -> na obwód
    a = th - 15
    r0, r1 = 26, hex_r(a) - 13
    q0, q1 = polar(a, r0), polar(a, r1)
    dd = 'M%s %s L%s %s' % (f(q0[0]), f(q0[1]), f(q1[0]), f(q1[1]))
    S.path(dd, stroke='bg', sw=6.5, sop=.95)
    S.path(dd, stroke='grn', sw=3.0, attrs='marker-end="%s"' % mk_bile)

# ---------- triady na wierzchołkach ----------
def triad(x, y, a, sc=1.0):
    """a – kierunek na zewnątrz od środka zrazika."""
    ux, uy = math.cos(math.radians(a)), math.sin(math.radians(a))
    vx, vy = -uy, ux
    # tkanka łączna wokół
    S.ellipse(x + ux * 1.5, y + uy * 1.5, 15 * sc, 11 * sc, fill='bg', fop=.95, stroke='cc', sw=.9, sop=.35,
              rot=a + 90)
    # żyła (największa), tętnica, przewód żółciowy
    pv = (x - vx * 5.6 * sc + ux * 0.5, y - vy * 5.6 * sc + uy * 0.5)
    pa = (x + vx * 2.4 * sc + ux * 5.6 * sc, y + vy * 2.4 * sc + uy * 5.6 * sc)
    pb = (x + vx * 6.6 * sc - ux * 1.2 * sc, y + vy * 6.6 * sc - uy * 1.2 * sc)
    S.circle(pv[0], pv[1], 6.2 * sc, fill='mix', stroke='mix', sw=1.2)
    S.circle(pv[0] - 1.8 * sc, pv[1] - 1.8 * sc, 1.8 * sc, fill='bg', fop=.45)
    S.circle(pa[0], pa[1], 3.3 * sc, fill='art', stroke='art', sw=1.4)
    S.circle(pb[0], pb[1], 3.2 * sc, fill='bg', stroke='grn', sw=1.9)
    return pv, pa, pb


TR = []
for i, (x, y) in enumerate(HX):
    TR.append(triad(x, y, -90 + 60 * i, 1.0 if i else 1.32))

# ---------- opisy: triada (u góry) ----------
pv, pa, pb = TR[0]
S.label(8, 24, ['żyła', 'międzyzrazikowa'], ['gałązka żyły wrotnej'])
S.label(122, 24, ['tętnica', 'międzyzrazikowa'], ['gałązka tętnicy', 'wątrobowej'])
S.label(240, 24, ['przewód żółciowy', 'międzyzrazikowy'], ['uchodzą do niego', 'kanaliki żółciowe'])
S.leader([(56, 62), (56, 78), (pv[0] - 5.5, pv[1] - 4.5)])
S.leader([(pa[0], 78), (pa[0], pa[1] - 4)])
S.leader([(300, 76), (300, 84), (pb[0] + 5, pb[1] - 3)])

# ---------- opisy: wnętrze zrazika (prawa kolumna) ----------
LX = 274
p_sin = polar(sinus[5], 70)
S.label(LX, 150, ['naczynia', 'włosowate'], ['krew żylna', 'i tętnicza'])
hleader([(LX - 4, 146), (p_sin[0], p_sin[1])])
S.label(LX, 222, ['żyła', 'śródzrazikowa'])
hleader([(LX - 4, 218), (CX + 13, CY - 2)])
p_cord = polar(cords[8] + 0.0, 86)
S.label(LX, 284, ['beleczki', 'wątrobowe'], ['sznury komórek'])
hleader([(LX - 4, 280), (p_cord[0], p_cord[1])])
p_can = polar(cords[10], 58)
S.label(LX, 338, ['kanaliki', 'żółciowe'])
hleader([(LX - 4, 334), (p_can[0], p_can[1])])

S.text(8, 328, ['przekrój', 'poprzeczny'], size=11.5, weight=500, op=.8)

# ---------- legenda (pod przekrojem) ----------
LY = 388
S.rect(8, LY - 17, 364, 48, rx=9, fill='bg', stroke='cc', sw=1, sop=.22)
S.lingrad('lg', 20, 0, 60, 0, [(0, 'mix', 1), (1, 'ven', 1)], units='userSpaceOnUse')
S.path('M20 %s L58 %s' % (f(LY), f(LY)), stroke='#' + S.id('lg'), sw=3.6, attrs='marker-end="%s"' % mk_blood)
S.text(72, LY + 4.5, [('krew', 12.5, 650)] , size=12.5)
S.text(104, LY + 4.5, [('– od obwodu do środka zrazika', 12.5, 500)], size=12.5)
S.path('M58 %s L20 %s' % (f(LY + 21), f(LY + 21)), stroke='grn', sw=3, attrs='marker-end="%s"' % mk_bile)
S.text(72, LY + 25.5, [('żółć', 12.5, 650)], size=12.5)
S.text(104, LY + 25.5, [('– od środka ku obwodowi', 12.5, 500)], size=12.5)

# ---------- dolny panel: zrazik w przestrzeni ----------
S.text(8, 452, 'zrazik w przestrzeni', size=11.5, weight=500, op=.8)
TY = 500
PR, KY, PH = 56, .36, 86
PX = 100
top = hexpts(PX, TY, PR, rot=0, ky=KY)
bot = [(x, y + PH) for x, y in top]
BY = TY + PH  # środek podstawy
# żyła podzrazikowa – biegnie pod podstawą zrazika
sub_c = cr_pts([(14, BY + 14), (60, BY + 9), (PX, BY + 7), (150, BY + 9), (186, BY + 16)], 16)
d_sub, _, _ = tube(sub_c, 19, 20)
S.lingrad('subg', 0, 0, 0, 1, [(0, 'ven', .72), (.4, 'ven', 1), (1, 'ven', .82)])
S.path(d_sub, fill='#' + S.id('subg'), stroke='ven', sw=1.6)
S.path(smooth([(20, BY + 8.5), (60, BY + 3.5), (PX, BY + 1.5), (150, BY + 3.5), (180, BY + 10)]), stroke='bg',
       sw=1.8, sop=.45)
# tylne (niewidoczne) krawędzie
S.path(polyline([bot[3], bot[4], bot[5], bot[0]]), stroke='cc', sw=1, sop=.35, dash='3 3')
for i in (4, 5):
    S.path('M%s %s L%s %s' % (f(top[i][0]), f(top[i][1]), f(bot[i][0]), f(bot[i][1])), stroke='cc', sw=1, sop=.35,
           dash='3 3')
# ściany boczne – półprzezroczyste („szklany” zrazik)
faces = [(0, 1), (1, 2), (2, 3)]
shade = [.16, .0, .26]
for (i, j), sh in zip(faces, shade):
    d = polyline([top[i], top[j], bot[j], bot[i]]) + 'Z'
    S.path(d, fill='soft', fop=.62)
    if sh:
        S.path(d, fill='cc', fop=sh * .3)
# żyła śródzrazikowa w osi – uchodzi do żyły podzrazikowej
S.lingrad('cvg', 0, 0, 1, 0, [(0, 'ven', .82), (.35, 'ven', 1), (1, 'ven', .72)])
vein_d = 'M%s %s L%s %s C%s %s %s %s %s %s L%s %s C%s %s %s %s %s %s Z' % (
    f(PX - 5), f(TY), f(PX - 5), f(BY - 6), f(PX - 5), f(BY - 1), f(PX - 8), f(BY + 2), f(PX - 10), f(BY + 3),
    f(PX + 10), f(BY + 3), f(PX + 8), f(BY + 2), f(PX + 5), f(BY - 1), f(PX + 5), f(BY - 6))
S.path(vein_d, fill='#' + S.id('cvg'), stroke='ven', sw=1.3)
S.path('M%s %s L%s %s' % (f(PX - 2), f(TY + 4), f(PX - 2), f(BY - 8)), stroke='bg', sw=1.2, sop=.4)
mk_w = S.marker('mw', 'bg', .8)
S.path('M%s %s L%s %s' % (f(PX + .5), f(TY + 24), f(PX + .5), f(BY - 10)), stroke='bg', sw=2.4,
       attrs='marker-end="%s"' % mk_w)
# krawędzie boczne z triadami (żyła, tętnica, przewód)
for i in (0, 1, 2, 3):
    x, y = top[i]
    for dx, c, w in ((-2.7, 'mix', 2.4), (0.2, 'art', 1.6), (2.7, 'grn', 1.6)):
        S.path('M%s %s L%s %s' % (f(x + dx), f(y + 1), f(x + dx), f(y + PH - 1)), stroke=c, sw=w)
# górna powierzchnia – miniaturowy wzór
topd = polyline(top) + 'Z'
S.path(topd, fill='#' + S.id('par'))
S.g(S.clip('top', topd))
for k in range(18):
    a = k * 20 + 10
    p1 = (PX + 7 * math.cos(math.radians(a)), TY + KY * 7 * math.sin(math.radians(a)))
    p2 = (PX + PR * math.cos(math.radians(a)), TY + KY * PR * math.sin(math.radians(a)))
    S.path('M%s %s L%s %s' % (f(p1[0]), f(p1[1]), f(p2[0]), f(p2[1])), stroke='#' + S.id('sin'), sw=2, sop=.7)
S.eg()
S.ellipse(PX, TY, 5.5, 5.5 * KY + .8, fill='ven', stroke='ven', sw=1)
S.path(topd, stroke='cc', sw=1.7)
for i, j in faces:
    S.path(polyline([top[j], bot[j], bot[i]]), stroke='cc', sw=1.7)
for i in (0, 3):
    S.path('M%s %s L%s %s' % (f(top[i][0]), f(top[i][1]), f(bot[i][0]), f(bot[i][1])), stroke='cc', sw=1.7)
# wymiar 1–2 mm
dy = top[4][1] - 14
S.path('M%s %s L%s %s' % (f(top[3][0] + 1), f(dy), f(top[0][0] - 1), f(dy)), stroke='cc', sw=1, sop=.75,
       attrs='marker-start="%s" marker-end="%s"' % (mk_dark, mk_dark))
for x in (top[3][0], top[0][0]):
    S.path('M%s %s L%s %s' % (f(x), f(dy - 5), f(x), f(TY - 3)), stroke='cc', sw=.8, sop=.4)
S.text(PX, dy - 5, '1–2 mm', size=11.5, weight=650, anchor='middle')
# strzałka: żyła podzrazikowa -> żyły wątrobowe
S.path(smooth([(150, BY + 9.5), (172, BY + 12), (183, BY + 15)]), stroke='bg', sw=2.2, attrs='marker-end="%s"' % mk_w)
S.path(smooth([(186, BY + 16), (196, BY + 19), (204, BY + 24)]), stroke='ven', sw=3.2,
       attrs='marker-end="%s"' % mk_blood)
# opisy dolnego panelu
RX = 200
S.label(RX, 458, 'zrazik', ['ma kształt graniastosłupa'])
S.leader([(RX - 4, 454), (PX + 36, top[5][1] + 6)])
S.label(RX, 506, ['krawędzie'], ['żyła, tętnica i przewód', 'żółciowy międzyzrazikowe'])
S.leader([(RX - 4, 502), (top[1][0] + 4, top[1][1] + 26)])
S.label(RX, 568, ['żyła śródzrazikowa'], ['wychodzi przez podstawę'])
S.leader([(RX - 4, 564), (PX + 5.5, BY - 16)])
S.label(RX + 12, 618, ['żyła podzrazikowa'], ['→ żyły wątrobowe'])

S.save(os.path.join(os.path.dirname(__file__), '../../data/notatka/fig/%s.svg' % FID))
print('ok')
