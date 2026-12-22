import math, os, sys, random, re
H_ = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H_, '../stare_src'))
sys.path.insert(0, H_)
import o4lib
from o4lib import *
from _P3_wspolne import kompakt
from ryclib import szer


def f(v):
    s = ('%.1f' % v).rstrip('0').rstrip('.')
    return '0' if s in ('-0', '') else s


o4lib.f = f


def hleader(pts, **kw):
    d = 'M' + ' L'.join('%s %s' % (f(x), f(y)) for x, y in pts)
    S.path(d, stroke='bg', sw=3.2, sop=.85)
    S.leader(pts, **kw)

FID = 'zrazik-krazenie'
H = 676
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
    if -31 < (a + 180) % 360 - 180 < 31:
        continue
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
    n = 8
    for s in range(n + 1):
        r = 12 + (rmax - 12) * s / n
        wob = 1.6 * math.sin(s * 2.2 + i * 0.9) * (0.35 if -30 < (a + 180) % 360 - 180 < 30 else 1)
        pts.append(polar(a + math.degrees(wob / max(r, 1)), r))
    d = smooth(pts)
    S.path(d, stroke='#' + S.id('sin'), sw=4.2, op=.62)
    S.path(d, stroke='bg', sw=.9, sop=.3)
# kilka zespoleń między sąsiednimi naczyniami
for i, a in enumerate(sinus):
    if i % 3 == 1 and not -31 < (a + 180) % 360 - 180 < 31 and not -31 < (a + 195) % 360 - 180 < 16:
        r = 55 + (i * 7) % 30
        p1 = polar(a, r)
        p2 = polar(a + 15, r + 6)
        S.path('M%s %s L%s %s' % (f(p1[0]), f(p1[1]), f(p2[0]), f(p2[1])), stroke='#' + S.id('sin'), sw=2.4, op=.55)
# wycinek pokazowy (-30…30 st.): beleczki jako rzędy par wielobocznych komórek, między komórkami kanalik żółciowy
rnd = random.Random(5)
S.path(polyline([(CX, CY), polar(-30, R + 6), polar(30, R + 6)]) + 'Z', fill='soft3', fop=.55)
KOM, JAD, KAN = '', '', ''
for a in (-30, -15, 0, 15, 30):
    pol_ = lambda r: max(1.6, (r * math.radians(15) - 5.4) / 2)      # pół szerokości beleczki
    ux, uy = math.cos(math.radians(a)), math.sin(math.radians(a))
    q = lambda r, w: (CX + ux * r - uy * w, CY + uy * r + ux * w)
    rmax = hex_r(a) + 5
    zig = []
    r, k = 24, 0
    gr = [24]
    while r < rmax:
        r += 5 + r * .055 + rnd.uniform(-.8, .8)
        gr.append(r)
    os_ = [(-1) ** j * min(1.3, pol_(g) * .22) for j, g in enumerate(gr)]        # łamana granica między rzędami = kanalik
    KAN += polyline([q(g, o) for g, o in zip(gr, os_)])
    for z in (1, -1):
        if (a == -30 and z == -1) or (a == 30 and z == 1):
            continue
        prz = [g + (2.6 if j % 2 else -1.4) + rnd.uniform(-.6, .6) for j, g in enumerate(gr)]
        for j in range(len(gr) - 1):
            g0, g1 = gr[j], gr[j + 1]
            p0, p1 = prz[j], prz[j + 1]
            w0, w1 = pol_(p0), pol_(p1)
            pm = (p0 + p1) / 2
            P_ = [q(g0, os_[j]), q(p0, z * w0 * .8), q(p0 + (p1 - p0) * .22, z * w0 * 1.02), q(p1 - (p1 - p0) * .22, z * w1 * 1.02), q(p1, z * w1 * .8), q(g1, os_[j + 1])]
            KOM += polyline(P_) + 'Z'
            c_ = q(pm, z * (w0 + w1) * .28)
            if w0 > 3.4:
                JAD += 'M%s %sh0' % (f(c_[0]), f(c_[1]))
S.path(KOM, fill='bg')
S.path(KOM, fill='musc', fop=.3, stroke='cc', sw=.85, sop=.55)
S.path(JAD, stroke='mix', sw=3, sop=.75)
S.path(KAN, stroke='bg', sw=3, sop=.8)
S.path(KAN, stroke='grn', sw=1.6)
for a in (-22.5, -7.5, 7.5, 22.5):       # naczynia włosowate między beleczkami – na wierzchu
    i = min(range(24), key=lambda j: abs((sinus[j] - a + 180) % 360 - 180))
    rmax = hex_r(a) + 6
    pts = [polar(a + math.degrees(.5 * math.sin(s * 2.2 + i * .9) / max(12 + (rmax - 12) * s / 6, 1)), 12 + (rmax - 12) * s / 6) for s in range(7)]
    S.path(smooth(pts), stroke='#' + S.id('sin'), sw=4.2)
    S.path(smooth(pts), stroke='bg', sw=.9, sop=.35)
# kanaliki żółciowe w osi beleczek
for a in cords:
    if -31 < (a + 180) % 360 - 180 < 31:
        continue
    rmax = hex_r(a) - 2
    p1 = polar(a, 20)
    p2 = polar(a, rmax)
    S.path('M%s %s L%s %s' % (f(p1[0]), f(p1[1]), f(p2[0]), f(p2[1])), stroke='grn', sw=1.25, dash='2.2 2.6', sop=.9)
S.eg()

S.path('M%s %s L%s %s M%s %s L%s %s' % tuple(f(v) for v in (*polar(-30, 14), *polar(-30, R), *polar(30, 14), *polar(30, R))), stroke='cc', sw=1.1, sop=.6)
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
    krew_ = th != -30
    zolc_ = th != 30
    p0, p1 = polar(a, r0), polar(a, r1)
    gname = 'ba%d' % k
    S.lingrad(gname, p0[0], p0[1], p1[0], p1[1], [(0, 'mix', 1), (1, 'ven', 1)], units='userSpaceOnUse')
    dd = 'M%s %s L%s %s' % (f(p0[0]), f(p0[1]), f(p1[0]), f(p1[1]))
    if krew_:
        S.path(dd, stroke='bg', sw=7.5, sop=.95)
        S.path(dd, stroke='#' + S.id(gname), sw=3.6, attrs='marker-end="%s"' % mk_blood)
    # żółć: po beleczce obok -> na obwód
    a = th - 15
    r0, r1 = 26, hex_r(a) - 13
    q0, q1 = polar(a, r0), polar(a, r1)
    dd = 'M%s %s L%s %s' % (f(q0[0]), f(q0[1]), f(q1[0]), f(q1[1]))
    if zolc_:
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
S.label(LX, 152, ['naczynia', 'włosowate'], ['krew żylna', 'i tętnicza'])
hleader([(LX - 4, 178), polar(-22.5, 86)])
S.label(LX, 220, ['beleczki', 'wątrobowe'], ['sznury komórek'])
hleader([(LX - 4, 216), polar(-13.2, 82)])
S.label(LX, 276, ['kanaliki', 'żółciowe'])
hleader([(LX - 4, 268), polar(15.4, 78)])
S.label(8, 344, ['żyła', 'śródzrazikowa'])
hleader([(37, 340), (84, 336), (CX - 6, CY + 10)])

S.text(LX, 336, ['przekrój', 'poprzeczny'], size=11.5, weight=500, op=.8)

# ---------- legenda (pod przekrojem) ----------
LY = 388
S.rect(8, LY - 17, 104 + szer('– od obwodu do środka zrazika', 12.5, 500) + 4, 48, rx=9, fill='bg', stroke='cc', sw=1, sop=.22)
S.lingrad('lg', 20, 0, 60, 0, [(0, 'mix', 1), (1, 'ven', 1)], units='userSpaceOnUse')
S.path('M20 %s L58 %s' % (f(LY), f(LY)), stroke='#' + S.id('lg'), sw=3.6, attrs='marker-end="%s"' % mk_blood)
S.text(72, LY + 4.5, [('krew', 12.5, 650)] , size=12.5)
S.text(104, LY + 4.5, [('– od obwodu do środka zrazika', 12.5, 500)], size=12.5)
S.path('M58 %s L20 %s' % (f(LY + 21), f(LY + 21)), stroke='grn', sw=3, attrs='marker-end="%s"' % mk_bile)
S.text(72, LY + 25.5, [('żółć', 12.5, 650)], size=12.5)
S.text(104, LY + 25.5, [('– od środka ku obwodowi', 12.5, 500)], size=12.5)

# ---------- dolny panel: zrazik w przestrzeni ----------
S.text(8, 446, 'zrazik w przestrzeni', size=11.5, weight=500, op=.8)
TY = 490
PR, KY, PH = 37.5, .36, 150
PX = 124
top = hexpts(PX, TY, PR, rot=0, ky=KY)
bot = [(x, y + PH) for x, y in top]
BY = TY + PH  # środek podstawy
# żyła podzrazikowa – biegnie pod podstawą zrazika
sub_c = cr_pts([(30, BY + 12), (72, BY + 8), (PX, BY + 6), (164, BY + 8), (200, BY + 14)], 8)
d_sub, _, _ = tube(sub_c, 18, 20)
S.lingrad('subg', 0, 0, 0, 1, [(0, 'ven', .72), (.4, 'ven', 1), (1, 'ven', .82)])
S.path(d_sub, fill='#' + S.id('subg'), stroke='cc', sw=1.3)
S.ellipse(30, BY + 12, 3.6, 9, fill='ven', stroke='cc', sw=1.3, rot=-6)
S.ellipse(30, BY + 12, 2, 6.2, fill='cc', fop=.45, rot=-6)
S.path(smooth([(38, BY + 5.5), (72, BY + 2.5), (PX, BY + .5), (164, BY + 2.5), (194, BY + 8)]), stroke='bg', sw=1.8, sop=.45)
# tylne (niewidoczne) krawędzie
S.path(polyline([bot[3], bot[4], bot[5], bot[0]]), stroke='cc', sw=1, sop=.35, dash='3 3')
for i in (4, 5):
    S.path('M%s %s L%s %s' % (f(top[i][0]), f(top[i][1]), f(bot[i][0]), f(bot[i][1])), stroke='cc', sw=1, sop=.35, dash='3 3')
# ściany boczne – półprzezroczyste („szklany” zrazik)
faces = [(0, 1), (1, 2), (2, 3)]
shade = [.34, .0, .14]
for (i, j), sh in zip(faces, shade):
    d = polyline([top[i], top[j], bot[j], bot[i]]) + 'Z'
    S.path(d, fill='soft', fop=.66)
    if sh:
        S.path(d, fill='cc', fop=round(sh * .3, 2))
# żyła śródzrazikowa: zaczyna się paroma gałązkami nieco poniżej górnej ściany i grubieje ku podstawie
gal = []
for x0, y0_, x1, y1_ in ((-13, 21, -4, 30), (12, 19, 4, 29), (-7, 34, -2.4, 42), (9, 37, 2.6, 46), (-1, 15, .4, 26)):
    c = cr_pts([(PX + x0, TY + y0_), (PX + x1, TY + y1_), (PX, TY + y1_ + 10)], 5)
    gal.append(tube(c, 1.5, 3.2)[0])
os_z = cr_pts([(PX, TY + 34), (PX - .8, TY + 70), (PX + .4, TY + 110), (PX, BY + 1)], 8)
rura = tube(os_z, 3.4, 12)[0]
S.path(''.join(gal) + rura, stroke='cc', sw=2.2)
S.lingrad('cvg', PX - 6, 0, PX + 6, 0, [(0, 'ven', .85), (.35, 'ven', 1), (1, 'ven', 1)], units='userSpaceOnUse')
S.path(''.join(gal) + rura, fill='bg')
S.path(''.join(gal) + rura, fill='#' + S.id('cvg'))
mk_w = S.marker('mw', 'bg', .8)
S.path('M%s %s L%s %s' % (f(PX + .2), f(TY + 78), f(PX + .2), f(BY - 12)), stroke='bg', sw=2.2, attrs='marker-end="%s"' % mk_w)
# górna powierzchnia – promienisty rysunek, bez otwartego światła żyły
topd = polyline(top) + 'Z'
S.path(topd, fill='#' + S.id('par'))
S.g(S.clip('top', topd))
D = ''
for k in range(18):
    a = math.radians(k * 20 + 10)
    D += 'M%s %sL%s %s' % (f(PX + 3 * math.cos(a)), f(TY + KY * 3 * math.sin(a)), f(PX + PR * math.cos(a)), f(TY + KY * PR * math.sin(a)))
S.path(D, stroke='#' + S.id('sin'), sw=1.6, op=.75)
S.eg()
S.path(topd, stroke='cc', sw=1.7)
for i, j in faces:
    S.path(polyline([top[j], bot[j], bot[i]]), stroke='cc', sw=1.7)
S.path('M%s %s L%s %s' % (f(top[0][0]), f(top[0][1]), f(bot[0][0]), f(bot[0][1])), stroke='cc', sw=1.7)
# na każdej widocznej krawędzi: żyła, tętnica i przewód żółciowy, odsunięte od linii krawędzi
for i in (0, 1, 2, 3):
    x, y = top[i]
    z = 1 if i < 2 else -1
    y0_, y1_ = y + (1.5 if i in (1, 2) else -3), y + PH + (3 if i in (1, 2) else 2)
    for dx, c, w in ((4, 'mix', 3), (7.6, 'art', 1.8), (10.6, 'grn', 1.8)):
        dd = 'M%s %sV%s' % (f(x + z * dx), f(y0_ + z * 0 + dx * (-.3 if i in (1, 2) else 0)), f(y1_ - dx * (.35 if i in (1, 2) else 0)))
        S.path(dd, stroke='cc', sw=w + 1.3)
        S.path(dd, stroke=c, sw=w)
    S.path('M%s %sV%s' % (f(x + z * 4 - .7), f(y0_), f(y1_ - 2)), stroke='bg', sw=.7, sop=.5)
# wymiary: szerokość podstawy i dwa razy większa wysokość
dy = top[4][1] - 15
S.path('M%s %s L%s %s' % (f(top[3][0] + 1), f(dy), f(top[0][0] - 1), f(dy)), stroke='cc', sw=1, sop=.75, attrs='marker-start="%s" marker-end="%s"' % (mk_dark, mk_dark))
for x in (top[3][0], top[0][0]):
    S.path('M%s %s L%s %s' % (f(x), f(dy - 5), f(x), f(TY - 5)), stroke='cc', sw=.8, sop=.4)
S.text(PX, dy - 6, '1–2 mm', size=11.5, weight=650, anchor='middle')
dx = top[3][0] - 20
S.path('M%s %s L%s %s' % (f(dx), f(TY + 1), f(dx), f(BY - 1)), stroke='cc', sw=1, sop=.75, attrs='marker-start="%s" marker-end="%s"' % (mk_dark, mk_dark))
for y in (TY, BY):
    S.path('M%s %s L%s %s' % (f(dx - 4), f(y), f(top[3][0] - 13), f(y)), stroke='cc', sw=.8, sop=.4)
S.text(dx - 6, TY + 58, ['wysokość', '2 razy', 'większa'], size=11.5, weight=650, anchor='end')
# strzałka: żyła podzrazikowa -> żyły wątrobowe
S.path(smooth([(166, BY + 8.5), (184, BY + 11), (193, BY + 13)]), stroke='bg', sw=2.2, attrs='marker-end="%s"' % mk_w)
S.path(smooth([(202, BY + 14.5), (208, BY + 16), (214, BY + 18)]), stroke='ven', sw=3.2, attrs='marker-end="%s"' % mk_blood)
# opisy dolnego panelu
RX = 200
S.label(RX, 462, 'zrazik', ['ma kształt graniastosłupa'])
S.leader([(RX - 4, 458), (PX + 20, TY - 3)])
S.label(RX, 516, ['krawędzie'], ['żyła, tętnica i przewód', 'żółciowy międzyzrazikowe'])
S.leader([(RX - 4, 512), (top[1][0] + 7.6, top[1][1] + 32)])
S.label(RX, 584, ['żyła śródzrazikowa'], ['wychodzi przez podstawę'])
S.leader([(RX - 4, 580), (PX + 3.4, BY - 38)])
S.label(RX + 22, 650, ['żyła podzrazikowa'], ['→ żyły wątrobowe'])

t = S.render()
t = re.sub(r'( d=")([^"]*)(")', lambda m: m.group(1) + (m.group(2) if re.search('[lhvqcstHV]', m.group(2)) else kompakt(m.group(2))) + m.group(3), t)
k_ = ';stroke-linecap:round;stroke-linejoin:round'
t = t.replace(k_, '').replace('fill:none;', '').replace('fill:none"', '"')
t = re.sub(r'(?<![\d.])0\.(\d)', r'.\1', t)
i_, j_ = t.index('</defs>') + 7, t.rindex('</svg>')
t = t[:i_] + '\n<g style="fill:none;stroke-linecap:round;stroke-linejoin:round">' + t[i_:j_] + '</g>\n' + t[j_:]
OUT_ = os.path.join(H_, '../../data/notatka/fig') if 'final' in sys.argv else '/tmp/claude-0/s/560123589124/scratchpad/k8work'
open(os.path.join(OUT_, FID + '.svg'), 'w', encoding='utf-8').write(t)
print(FID, H, len(t.encode()) // 1024, 'KB')
