import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T03_wspolne import *

H = 545
S = Rys('powrozek-przekroj', H, 'Przekrój poprzeczny lewego powrózka nasiennego: z przodu tętnica jądrowa w splocie wiciowatym, z tyłu nasieniowód, dookoła osłonki')
CX, CY = 197, 196
rnd = random.Random(8)

# ================================================================ kształt: obrys i kolejne osłonki
OB = [(6, -139), (56, -122), (91, -80), (105, -24), (102, 34), (84, 86), (48, 124), (2, 138), (-47, 126), (-85, 88), (-104, 36), (-106, -22), (-93, -78), (-52, -124)]
B0 = W([(CX + x, CY + y) for x, y in OB], 12)
B1 = B0.buffer(-5.4)
B2 = B1.buffer(-4.8)


def talia(g, l=11, p=8, y0=CY + 33, s=27):
    """wpuklenie powięzi wewnętrznej między częścią przednią a tylną"""
    out = []
    for x, y in pierscien(g):
        k = math.exp(-((y - y0) / s) ** 2)
        out.append((x + (l if x < CX else -p) * k, y))
    return Polygon(out).buffer(0)


B3 = talia(B2.buffer(-13.5))
B4 = B3.buffer(-4.4)

# ================================================================ bok klocka: osłonki ucięte schodkowo (najgłębsza sięga najniżej)


def wyciag(g, d):
    return unary_union([affinity.translate(g, 0, d * i / 24) for i in range(25)]).buffer(.05)


KROK = [(B3, 118, 'wew'), (B2, 59, 'dzw'), (B1, 36, 'pdz'), (B0, 15, 'zew')]
dol = {}
S.path(gd(wyciag(B0, 14)), fill='cc', fop=.09, attrs='transform="translate(1.6 3)"')
for g, d, n in KROK:
    w = wyciag(g, d)
    dol[n] = w
    p = gd(w, .15)
    S.path(p, fill='bg')
    warst(S, p, OSL[n])
    x0, y0, x1, y1 = w.bounds
    S.wyt(S.ks('b' + n, p))
    yb = {'wew': 377, 'dzw': 361, 'pdz': 339, 'zew': 320}[n]
    if n == 'dzw':                                      # pętle dźwigacza widziane z boku
        DP = DK = ''
        for i in range(15):
            u = -1 + 2 * (i + .5) / 15
            xx = CX + 95 * math.sin(u * 1.45)
            ww = 11 * math.cos(u * 1.35) + 1.6
            yy = CY + 128 * math.sqrt(max(0, 1 - ((xx - CX) / 97) ** 2))
            c = [(xx, yy - 12), (xx + rnd.uniform(-2, 2), yy + 18), (xx + rnd.uniform(-2.5, 2.5) - u * 4, yy + 62)]
            DP += gd(vtube(cr_pts(c, 8), lambda s, t: ww, 3)[0])
            DK += ''.join(d_o([(a + (k - 1) * ww * .27, b) for a, b in c]) for k in range(3))
        S.path(DP, fill='musc', fop=.95, stroke='cc', sw=.8, sop=.5)
        S.path(DK, stroke='cc', sw=.7, sop=.28, dash='7 3')
    else:
        D = ''
        for i in range(26):
            u = -1 + 2 * (i + .5) / 26
            xx = CX + (x1 - x0) / 2 * math.sin(u * 1.5)
            yy = CY + 110 * math.sqrt(max(0, 1 - ((xx - CX) / 108) ** 2))
            a, b = rnd.uniform(0, 30), rnd.uniform(60, 130)
            D += 'M%s %sL%s %s' % (f(xx), f(yy + a), f(xx + rnd.uniform(-1, 1)), f(yy + b))
        S.path(D, stroke='bg' if n in ('wew', 'pdz') else 'oth', sw=1 if n != 'zew' else .9, sop=.4 if n != 'zew' else .6)
    # światło z lewej, cień po prawej, cień rzucony przez wyższy schodek
    S.rect(x0, y0, x1 - x0, y1 - y0, fill=S.lingrad('sw' + n, x0, 0, x1, 0, [(0, 'cc', .16), (.12, 'bg', .1), (.3, 'bg', .28), (.55, 'cc', 0), (1, 'cc', .34)], 'userSpaceOnUse'))
    S.eg()
    S.path(p, stroke='cc', sw=1.5)
    if n != 'zew':
        q = {'wew': (B2, 59), 'dzw': (B1, 36), 'pdz': (B0, 15)}[n]
        S.wyt('b' + n)
        c = pierscien(affinity.translate(q[0], 0, q[1]))
        S.path(gs(Polygon(c), 24), stroke='cc', sw=7, sop=.16, attrs='transform="translate(0 2)"')
        S.eg()
# wygaszenie końca (powrózek biegnie dalej ku jądru)
S.rect(90, 392, 215, 50, fill=S.lingrad('wyg', 0, 396, 0, 420, [(0, 'bg', 0), (.85, 'bg', 1), (1, 'bg', 1)], 'userSpaceOnUse'))

# ================================================================ powierzchnia przekroju
S.path(gd(B0), fill='cc', fop=.16, attrs='transform="translate(0 2.6)"')
S.path(gd(B0), fill='bg')
for a, b, n in ((B0, B1, 'zew'), (B1, B2, 'pdz'), (B2, B3, 'dzw'), (B3, B4, 'wew')):
    warst(S, a.difference(b), OSL[n])
# włókna w warstwach (współśrodkowe, przerywane)
for g, kol_, op, dash in ((B0.buffer(-2.7), 'oth', .7, '14 5 6 4'), (B1.buffer(-2.4), 'bg', .55, '18 6 9 5'), (B3.buffer(-2.2), 'bg', .5, '16 5')):
    S.path(gs(g, 24), stroke=kol_, sw=.9, sop=op, dash=dash)

# ---------------------------------------------------------------- dźwigacz jądra: pęczki
sr_w = resample(pierscien(B2.buffer(-.01)) + [pierscien(B2.buffer(-.01))[0]], 1.5)


def do_wew(p, u):
    """punkt między granicą zewnętrzną a wewnętrzną warstwy dźwigacza"""
    q = B3.exterior.interpolate(B3.exterior.project(Point(p)))
    return (p[0] + (q.x - p[0]) * u, p[1] + (q.y - p[1]) * u)


def odl(p):
    return B3.exterior.distance(Point(p))


PECZ = []


def peczek(c, w):
    g = vtube(cr_pts(c, 4), lambda s, t: .8 + w * math.sin(math.pi * min(1, max(0, t))) ** .55, 1.4)[0]
    PECZ.append(g)
    return g


i, N = 6, len(sr_w)
rz = 0
while i < N - 8:
    p = sr_w[i]
    bok = abs(p[0] - CX) / 95                       # 1 po bokach, 0 z przodu i z tyłu
    n = int(rnd.uniform(13, 18) + 7 * bok)
    n = min(n, N - 4 - i)
    if n < 8:
        break
    seg = sr_w[i:i + n + 1]
    o = sum(odl(q) for q in seg) / len(seg)
    if o > 17.5:                                      # talia: dwa rzędy
        for u, ph, k in ((.24, 0, .42), (.72, 3, .4)):
            c = [do_wew(q, u) for q in seg[ph:len(seg) - (0 if ph else 3)]]
            peczek(c[::5] + [c[-1]], o * k)
    else:
        c = [do_wew(q, .5 + rnd.uniform(-.04, .04)) for q in seg]
        peczek(c[::5] + [c[-1]], o * (.52 + .2 * bok))
    i += n + rnd.randint(3, 5)
S.path(''.join(gd(g, .15) for g in PECZ), fill='musc', fop=.97, stroke='cc', sw=.9, sop=.6)
kropki(S, unary_union(PECZ).buffer(-1.3), 210, .68, 'cc', .42, 5)

# ---------------------------------------------------------------- wnętrze: tkanka łączna
S.path(gd(B4), fill='bg')
S.path(gd(B4), fill='soft', fop=.75)
S.path(gd(B4), fill=S.radgrad('tk', .42, .36, .75, [(0, 'bg', .35), (.6, 'yel', .03), (1, 'yel', .16)]))
D = ''
wn = B4.buffer(-6)
for _ in range(190):
    x, y = rnd.uniform(110, 285), rnd.uniform(75, 312)
    if not wn.contains(Point(x, y)):
        continue
    a = math.atan2(y - CY - 10, (x - CX) * 1.4) + math.pi / 2 + rnd.uniform(-.5, .5)
    if y > 222:
        a = math.atan2(y - 274, x - 193) + math.pi / 2 + rnd.uniform(-.35, .35)
    l, k = rnd.uniform(5, 11), rnd.uniform(-3, 3)
    ux, uy = math.cos(a) * l, math.sin(a) * l
    D += 'M%s %sQ%s %s %s %s' % (f(x - ux), f(y - uy), f(x - uy / l * k), f(y + ux / l * k), f(x + ux), f(y + uy))
S.path(D, stroke='yel', sw=.8, sop=.24)

# granice
S.path(gd(B0), stroke='cc', sw=2)
for g, w_, o in ((B1, 1, .6), (B2, 1, .6), (B3, 1.3, .9), (B4, 1, .7)):
    S.path(gd(g), stroke='cc', sw=w_, sop=o)

# ================================================================ część tylna: nasieniowód i jego naczynia
NX, NY, NR = 193, 274, 26.5
nasieniowod_p(S, NX, NY, NR, 4)
AN = (NX + 35.5, NY + 10)
tetnica_p(S, *AN, 4.7)
zyly_p(S, [nieregularna(x, y, a, b, r, .06, 4, int(x)) for x, y, a, b, r in ((NX + 33.5, NY - 2.5, 3.9, 3.1, 20), (NX + 45, NY + 5.5, 3.3, 2.7, 60), (NX + 34.5, NY + 21, 3.4, 2.6, -20))], .9, .9, 3.5)

# ================================================================ część przednia: tętnica jądrowa i splot wiciowaty
AJ = (199, 145)
RR = [13, 13.5, 12, 11.5, 13, 9.5, 14, 9, 12.5, 10.5, 13.5, 8, 11.5, 8.5, 11.5, 9.5, 12, 7.5]       # rozmiary żył splotu
rz_ = random.Random(23)
pole = B4.buffer(-3.2).intersection(Polygon([(0, 0), (380, 0), (380, 224), (0, 224)]))
wyl = [(*AJ, 12.5), (128, 176, 9), (149, 213, 12), (243, 212, 7)]                      # tętnica i miejsce na pasemka mięśniówki
PT = []
for i, r in enumerate(RR):
    a = 2.4 * i + .6
    q = 24 + 3.1 * i
    PT.append([AJ[0] + q * math.cos(a), AJ[1] + q * .9 * math.sin(a)])
for it in range(700):
    for i in range(len(PT)):
        for j in range(i + 1, len(PT)):
            dx, dy = PT[j][0] - PT[i][0], PT[j][1] - PT[i][1]
            L = math.hypot(dx, dy) or .1
            z = RR[i] + RR[j] + 4.6 - L
            if z > 0:
                PT[i][0] -= dx / L * z * .4; PT[i][1] -= dy / L * z * .4
                PT[j][0] += dx / L * z * .4; PT[j][1] += dy / L * z * .4
    for i, p in enumerate(PT):
        for x, y, r in wyl:
            dx, dy = p[0] - x, p[1] - y
            L = math.hypot(dx, dy) or .1
            z = RR[i] + r - L
            if z > 0:
                p[0] += dx / L * z * .8; p[1] += dy / L * z * .8
        wn_ = pole.buffer(-RR[i])
        pt = Point(p)
        if not wn_.contains(pt):
            q = wn_.exterior.interpolate(wn_.exterior.project(pt))
            p[0], p[1] = q.x, q.y
        elif it < 120:
            p[0] += (AJ[0] - p[0]) * .004; p[1] += (AJ[1] - p[1]) * .004
G = []
for i, ((x, y), r) in enumerate(zip(PT, RR)):
    k = rz_.uniform(.8, .95)
    G.append(nieregularna(x, y, r * 1.12 / k ** .5, r * 1.12 * k ** .5 * k, math.degrees(math.atan2(y - AJ[1], x - AJ[0])) + 90 + rz_.uniform(-25, 25), .07, 4, 31 + i).intersection(B4.buffer(-1.6)))
pary = sorted((math.hypot(PT[i][0] - PT[j][0], PT[i][1] - PT[j][1]) - RR[i] - RR[j], i, j) for i in range(len(G)) for j in range(i))
#print([(round(a, 1), b, c) for a, b, c in pary[:16]], [(i, round(x), round(y)) for i, (x, y) in enumerate(PT)])
MOST = [(12, 7), (6, 11), (10, 15)]
uzyte = set(q for m in MOST for q in m)
ZL = [g for i, g in enumerate(G) if i not in uzyte]
for a, b in MOST:
    w = min(RR[a], RR[b]) * .95
    m = vtube(cr_pts([PT[a], PT[b]], 8), lambda s, t: w, 1.5)[0]
    ZL.append(unary_union([G[a], G[b], m]).buffer(3.5).buffer(-3.5))
zyly_p(S, ZL, 1.5)
tetnica_p(S, *AJ, 9.4)

# pozostałość wyrostka pochwowego: białawe pasmo tuż przed nasieniowodem
VP = (193, 232.5)
gv = nieregularna(*VP, 11, 4.6, -4, .1, 5, 6)
S.path(gd(gv), fill='bg', stroke='bg', sw=2)
S.path(gd(gv), fill='bg', stroke='teal', sw=1.3, dash='3 2.4')
S.path(d_o([(VP[0] - 7, VP[1] + .8), (VP[0], VP[1] - .6), (VP[0] + 7, VP[1] - .4)]), stroke='teal', sw=.9, sop=.5)

# pasemka mięśniówki gładkiej, głównie po stronie bocznej
PAS = [(128, 171, 70, 13), (150, 204, 40, 12), (141, 219, 75, 11), (163, 224, 15, 10), (240, 205, -35, 9)]
D = []
for x, y, a, l in PAS:
    if not l:
        continue
    a = math.radians(a)
    c = [(x - math.cos(a) * l / 2, y - math.sin(a) * l / 2), (x + math.sin(a) * 1.2, y - math.cos(a) * 1.2), (x + math.cos(a) * l / 2, y + math.sin(a) * l / 2)]
    D.append(vtube(cr_pts(c, 6), lambda s, t: .8 + 3.4 * math.sin(math.pi * t) ** .7, 1.2)[0])
d = ''.join(gd(q, .1) for q in D)
S.path(d, fill='musc', stroke='cc', sw=.8, sop=.55)
S.path(d, fill='cc', fop=.22)

# naczynia dźwigacza jądra: przy powięzi nasiennej wewnętrznej, od strony przyśrodkowej (ryc. 148)
q = B4.exterior.interpolate(B4.exterior.project(Point(300, 221)))
AD = (q.x - 4.6, q.y)
zyly_p(S, [nieregularna(AD[0] + dx, AD[1] + dy, 3, 2.7, 0, .05, 4, s) for dx, dy, s in ((-1.4, -8.2, 5), (.2, 8, 9))], .8, .9, 3)
tetnica_p(S, *AD, 4)

if BEZ:
    zapiszT(S)
    sys.exit()
# ================================================================ podpisy
S.text(8, 20, 'Powrózek nasienny', 14, 700)
S.text(8, 36, ['lewy, przekrój poprzeczny,', 'widok od góry'], 11.5, 500, op=.8, lh=14)
# strony
sx, sy = 285, 35
S.path('M%s %sL%s %sM%s %sL%s %s' % (sx, sy - 9, sx, sy + 9, sx - 9, sy, sx + 9, sy), stroke='cc', sw=1.2, sop=.6)
for x, y, t, a in ((sx, sy - 13, 'przód', 'middle'), (sx, sy + 21, 'tył', 'middle'), (sx - 13, sy + 4, 'boczna', 'end'), (sx + 13, sy + 4, 'przyśrodkowa', 'start')):
    S.text(x, y, t, 11.5, 500, a, .8)

# lewa kolumna
pod(S, 8, 103, ['splot', 'wiciowaty'], [(40, 99), (62, 99), (152, 111)], ['bez zastawek'])
pod(S, 8, 152, ['tętnica', 'jądrowa'], [(52, 148), AJ and (AJ[0] - 4, AJ[1] + 2.5)])
pod(S, 8, 195, ['pasemka', 'mięśniówki', 'gładkiej'], [(59, 191), (70, 191), (PAS[0][0], PAS[0][1])])
pod(S, 8, 247, ['pozostałość', 'wyrostka', 'pochwowego'], [(77, 243), (88, 243), (VP[0] - 6, VP[1] + .5)])
pod(S, 8, 300, 'nasieniowód', [(82, 296), (92, 296), (NX - 15, NY + 5)], ['twardy,', 'gruba ściana'])

# klamry: część przednia i tylna
ob = pierscien(wyciag(B0, 15).union(wyciag(B1, 36)).buffer(8))
pr = [p for p in ob if p[0] > CX]


def klamra(y0, y1, yt):
    c = sorted([p for p in pr if y0 <= p[1] <= y1], key=lambda p: p[1])
    q = min(c, key=lambda p: abs(p[1] - yt))
    n = (q[0] - CX, (q[1] - CY) * .6)
    L = math.hypot(*n)
    kn = [(c[0][0] - 3.4, c[0][1] + .4), (c[-1][0] - 4, c[-1][1] + .6)]
    d = smooth([kn[0]] + resample(c, 9) + [kn[1]], False)
    S.path(d, stroke='bg', sw=4.4)
    S.path(d + 'M%s %sL%s %s' % (f(q[0]), f(q[1]), f(q[0] + n[0] / L * 6), f(q[1] + n[1] / L * 6)), stroke='cc', sw=1.8)


klamra(74, 197, 99)
klamra(243, 306, 279)
S.label(372, 88, 'część przednia', ['naczynia', 'jądra'], 'end')
S.label(372, 285, 'część tylna', ['nasieniowód', 'z naczyniami'], 'end')

# prawa kolumna
pod(S, 372, 216, ['tętnica', 'dźwigacza', 'jądra'], [(327, 212), (AD[0], AD[1])], anchor='end')
pod(S, 372, 352, ['tętnica i żyły', 'nasieniowodu'], [(292, 348), (283, 345), AN], anchor='end')

# numery osłonek na schodkach boku
S.text(8, 375, 'osłonki', 12.5, 700)


def dno(g, x):
    q = LineString([(x, 200), (x, 500)]).intersection(g)
    return q.bounds[3]


for n, y, x, g0, d0, g1, d1 in ((1, 345, 134, B0, 0, B0, 15), (2, 362, 142, B0, 15, B1, 36), (3, 379, 151, B1, 36, B2, 59), (4, 396, 160, B2, 59, B2, 80)):
    c = (x, (dno(g0, x) + d0 + dno(g1, x) + d1) / 2)
    S.leader([(84, y), c], r=1.8)
    S.num(76, y, n, r=7.8, fill='hi')
S.text(197, 424, '↓ ku jądru', 11.5, 500, 'middle', .8)

# ================================================================ legenda osłonek
Y = 449
S.path('M10 432L372 432', stroke='cc', sw=1, sop=.22)
S.text(8, Y, 'Osłonki od zewnątrz', 12.5, 700)
for i, (k, t_) in enumerate((('zew', 'powięź nasienna zewnętrzna'), ('pdz', 'powięź dźwigacza jądra'), ('dzw', 'dźwigacz jądra'), ('wew', 'powięź nasienna wewnętrzna'))):
    y = Y + 20 + 21 * i
    S.rect(8, y - 5.6, 28, 11.2, 5.6, fill='bg', stroke='cc', sw=1, sop=.7)
    for c, o in (OSL[k] if k != 'dzw' else [('musc', .95)]):
        S.rect(8, y - 5.6, 28, 11.2, 5.6, fill=c, fop=o)
    S.num(22, y, i + 1, r=7.6, fill='hi')
    S.text(42, y + 4.3, t_, 12.5, 650)

# ================================================================ wstawka: gdzie przebiega przekrój
FX, FY, FW, FH = 214, 440, 158, 99
S.rect(FX, FY, FW, FH, 7, fill='bg', stroke='cc', sw=1.2, sop=.55)
S.ks('ram', 'M%s %sl%s 0l0 %sl-%s 0z' % (FX + 1, FY + 1, FW - 2, FH - 2, FW - 2))
S.wyt('ram')
GP = (344, 457)
# ściana brzucha z kanałem pachwinowym i worek moszny
sci = Polygon(cr_pts([(276, 436), (376, 436), (376, 472), (344, 477), (310, 486), (292, 479), (284, 462)], 6, True)).buffer(0)
wor = Polygon(cr_pts([(291, 474), (283, 490), (276.5, 508), (277.5, 526), (289, 535), (301, 529), (304.5, 514), (304, 498), (309, 484), (303, 470)], 6, True)).buffer(0)
S.path(gs(wor, 9), fill='soft', stroke='cc', sw=1.1, sop=.6)
S.path(gd(sci), fill='bg')
S.path(gd(sci), fill='musc', fop=.26)
c = cr_pts([GP, (328, 463), (311, 470), (300, 480), (295, 493), (292, 506)], 8)
S.path(gd(vtube(c[:26], lambda s, t: 15, 2)[0]), fill='bg', fop=.7)
g = vtube(c, lambda s, t: 8.4, 1.4)[0]
S.path(gd(g), fill='bg', stroke='cc', sw=2.2, extra='paint-order:stroke')
S.path(gd(g), fill='mix', fop=.5)
S.path(smooth(offset_poly(c, 1.7)[::4], False), stroke='bg', sw=1.4, sop=.6)
S.ellipse(GP[0] + 1, GP[1] - .4, 3.4, 5.4, fill='bg', stroke='cc', sw=1.4, rot=-24)
S.ellipse(GP[0] + 1, GP[1] - .4, 1.4, 2.6, fill='cc', fop=.7, rot=-24)
S.path(gs(nieregularna(289.5, 516, 7.8, 11.6, 6, .02, 3, 2), 9), fill='soft4', stroke='cc', sw=1.4)
naj_ = d_o([(283.5, 507), (289.5, 503.5), (296.5, 506.5), (298.5, 516), (295.5, 526)])
S.path(naj_, stroke='cc', sw=5)
S.path(naj_, stroke='soft2', sw=2.8)
S.eg()
S.path('M284.5 489L306.5 496', stroke='cc', sw=5)
S.path('M284.5 489L306.5 496', stroke='hi', sw=2.8)
S.text(221, 457, 'przekrój', 11.5, 650)
S.leader([(248, 461), (281.5, 487)], dot=False)
S.text(309, 505, ['odcinek', 'pachwinowy'], 11.5, 500, op=.85, lh=13)
S.leader([(330, 495), (326, 466)], r=1.5)
S.leader([(262, 503), (291, 501)], r=1.5)
S.text(220, 507, ['odcinek', 'mosznowy'], 11.5, 500, op=.85, lh=13)
zapiszT(S)
