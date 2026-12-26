import math, os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from o4lib import *

FID = 'nerka-oslonki'
H = 668
S = Svg(FID, H, 'Osłonki nerki na przekroju poprzecznym: torebka włóknista, torebka tłuszczowa, powięź nerkowa '
                'z blaszką przednią i tylną, otrzewna oraz mięśnie tylnej ściany brzucha')
mk_d = S.marker('md', 'cc', .7)

KX, KY, KR = 190, 206, 14
RX_, RY_ = 72, 43


def kloc(x, y):
    c, s = math.cos(math.radians(KR)), math.sin(math.radians(KR))
    return (KX + x * c - y * s, KY + x * s + y * c)


def ell(t, extra=0.0):
    x, y = RX_ * math.cos(t), RY_ * math.sin(t)
    nx, ny = math.cos(t) / RX_, math.sin(t) / RY_
    L = math.hypot(nx, ny)
    return (x + nx / L * extra, y + ny / L * extra)


def fat_th(t):
    s, c = math.sin(t), math.cos(t)
    th = 7 + 27 * max(0, s) ** 1.3 + 9 * max(0, c) ** 2 + 12 * max(0, -c) ** 2
    th -= 6.6 * math.exp(-((t - 4.85) / .2) ** 2)      # z przodu miejscami brak tłuszczu
    return max(th, .4)


def hleader(pts, **kw):
    S.path(polyline(pts), stroke='bg', sw=3, sop=.85)
    S.leader(pts, **kw)


S.radgrad('par', .45, .4, .7, [(0, 'musc', .28), (1, 'musc', .52)])
S.radgrad('mus', .4, .35, .8, [(0, 'musc', .62), (1, 'musc', .92)])
S.lingrad('fadeL', 0, 0, 1, 0, [(0, 'bg', 1), (1, 'bg', 0)])
S.lingrad('fadeR', 0, 0, 1, 0, [(0, 'bg', 0), (1, 'bg', 1)])

# ================= orientacja =================
S.text(10, 20, 'przekrój poprzeczny przez nerkę lewą', size=11.5, weight=500, op=.8)
S.text(10, 34, 'na wysokości wnęki, widok od dołu', size=11.5, weight=500, op=.8)
S.path('M364 46 L364 14', stroke='cc', sw=1.4, attrs='marker-end="%s"' % mk_d)
S.text(356, 25, 'przód', size=11.5, weight=600, anchor='end', op=.85)
S.text(356, 46, 'tył', size=11.5, weight=600, anchor='end', op=.85)

# ================= kształty =================
N = 140
kid = []
for i in range(N):
    t = 2 * math.pi * i / N
    x, y = ell(t)
    d = t - math.pi
    x += 31 * math.exp(-(d / .44) ** 2)
    kid.append(kloc(x, y))
fat = [kloc(*ell(2 * math.pi * i / N, fat_th(2 * math.pi * i / N))) for i in range(N)]


def fat_arc(t0, t1, n=50):
    return [kloc(*ell(t0 + (t1 - t0) * k / n, fat_th(t0 + (t1 - t0) * k / n))) for k in range(n + 1)]


front = fat_arc(math.pi + .5, 2 * math.pi + .02)
back = fat_arc(.02, math.pi - .5)
LAT = kloc(*ell(.02, fat_th(.02)))

# ================= ściana tylna =================
VB = (32, 330)
S.ellipse(VB[0], VB[1], 26, 24, fill='bone', stroke='cc', sw=1.9)
S.ellipse(VB[0], VB[1], 19, 17, stroke='cc', sw=.9, sop=.22)
for k in range(8):
    a = math.radians(k * 45 + 10)
    S.path('M%s %s L%s %s' % (f(VB[0] + 4 * math.cos(a)), f(VB[1] + 4 * math.sin(a)), f(VB[0] + 16 * math.cos(a)),
                             f(VB[1] + 14 * math.sin(a))), stroke='cc', sw=.8, sop=.14)
psd = smooth([(60, 296), (74, 276), (98, 268), (120, 276), (130, 298), (122, 320), (98, 332), (72, 328),
              (60, 314)], closed=True)
S.path(psd, fill='#' + S.id('mus'), stroke='cc', sw=1.9)
qld = smooth([(140, 312), (166, 300), (206, 298), (246, 304), (264, 318), (246, 332), (204, 338), (162, 334),
              (140, 324)], closed=True)
S.path(qld, fill='#' + S.id('mus'), stroke='cc', sw=1.9)
for (cx, cy, rx, ry, n) in ((96, 300, 26, 24, 30), (202, 318, 46, 12, 28)):
    for k in range(n):
        a = k * 2.399
        r = math.sqrt((k + .5) / n)
        S.circle(cx + rx * r * math.cos(a), cy + ry * r * math.sin(a), .95, fill='cc', fop=.2)
# rozcięgno początkowe m. poprzecznego brzucha i początek brzuśca (bez podpisu)
apo = smooth([(258, 322), (276, 326), (296, 324), (310, 318)])
S.path(apo, stroke='cc', sw=6.2, sop=.55)
S.path(apo, stroke='bone', sw=4.3)
belly = smooth([(308, 319), (322, 310), (334, 296), (342, 280)])
S.path(belly, stroke='cc', sw=11, sop=.5)
S.path(belly, stroke='musc', sw=9, sop=.85)
S.rect(318, 268, 32, 60, fill='#' + S.id('fadeR'))
# cienka warstwa tkanki łącznej (często z tłuszczem) między blaszką tylną a mięśniami
lay_pts = [(116, 262), (132, 280), (152, 292), (190, 290), (230, 292), (262, 302), (296, 312)]
S.path(smooth(lay_pts), stroke='soft3', sw=8)
S.path(smooth(lay_pts), stroke='yel', sw=8, sop=.16)

# ================= torebka tłuszczowa =================
fat_d = smooth(fat, closed=True)
S.path(fat_d, fill='soft3')
S.g(S.clip('fat', fat_d))
random.seed(7)
blobs = []
for k in range(1400):
    x, y = random.uniform(95, 285), random.uniform(145, 290)
    r = random.uniform(3.3, 5.2)
    if all((x - a) ** 2 + (y - b) ** 2 > (r + c - 1.0) ** 2 for a, b, c in blobs):
        blobs.append((x, y, r))
for x, y, r in blobs:
    S.circle(x, y, r, stroke='yel', sw=.75, sop=.3)
S.eg()
# pasma łącznotkankowe
for t in (.45, .95, 1.45, 1.95, 2.4, 5.6):
    q = kloc(*ell(t, 1))
    p = kloc(*ell(t, fat_th(t)))
    S.path(smooth([q, ((q[0] + p[0]) / 2 + 2, (q[1] + p[1]) / 2), p]), stroke='cc', sw=1.05, sop=.5)

# ================= nerka =================
kid_d = smooth(kid, closed=True)
S.path(kid_d, fill='soft')
S.path(kid_d, fill='#' + S.id('par'))
S.g(S.clip('kid', kid_d))
for t in (.15, .7, 1.25, 1.8, 4.2, 4.75, 5.3, 5.85):
    tip = kloc(*[v * .58 for v in ell(t)])
    b1 = kloc(*ell(t - .2, -6))
    b2 = kloc(*ell(t + .2, -6))
    S.path('M%s L%s L%s Z' % (P(tip), P(b1), P(b2)), fill='mix', fop=.16)
S.eg()
sinus = [kloc(x, y) for x, y in [(-47, -13), (-28, -18), (-4, -20), (18, -15), (27, -3), (22, 10), (2, 19),
                                 (-26, 18), (-47, 12)]]
S.path(smooth(sinus + [kloc(-75, 14), kloc(-75, -14)], closed=True), fill='soft3')
S.path(kid_d, stroke='cc', sw=2.3)
S.path(smooth(sinus), stroke='cc', sw=1.5, sop=.85)
# miedniczka (najbardziej z tyłu), wychodzi przez wnękę
pel = [kloc(x, y) for x, y in [(-14, 6), (3, 3), (13, 8), (7, 14), (-10, 14), (-32, 12), (-54, 12), (-66, 11),
                               (-66, 5), (-50, 5), (-30, 6)]]
S.path(smooth(pel, closed=True), fill='yel', fop=.35, stroke='yel', sw=1.4)
PEL_END = kloc(-66, 8.5)
S.ellipse(PEL_END[0], PEL_END[1], 3, 4.2, fill='yel', fop=.6, stroke='yel', sw=1.2, rot=KR)
# tętnica (pośrodku) i żyła (najbardziej z przodu)
a_c = [kloc(5, -2.5), kloc(-24, -2.5), kloc(-52, -2), kloc(-78, -1), (98, 189), (66, 189)]
v_c = [kloc(7, -10), kloc(-24, -10), kloc(-52, -9.5), kloc(-78, -9), (100, 177), (66, 175)]
for c, w, colr in ((a_c, 4.8, 'art'), (v_c, 7.4, 'ven')):
    pp = cr_pts(c, 8)
    d, L, R = tube(pp, w)
    S.path(d, fill=colr, stroke=colr, sw=.8)
    S.path(smooth(c), stroke='bg', sw=1.1, sop=.35)
S.text(222, 222, 'nerka', size=12.5, weight=700, op=.9)

# ================= powięź nerkowa =================
med_front = [(12, 162), (40, 162), (70, 164), (100, 164)]
lam_f = med_front + front[3:]
med_back = [(102, 236), (88, 252), (74, 264), (62, 278), (56, 294)]
lam_b = back[:-3] + [back[-1]] + med_back
LAT2 = (LAT[0] + 14, LAT[1] + 7)
for d in (smooth(lam_f), smooth(lam_b), 'M%s L%s' % (P(LAT), P(LAT2))):
    S.path(d, stroke='bg', sw=4.6)
    S.path(d, stroke='oth', sw=2.3)
S.rect(280, 224, 14, 18, fill='#' + S.id('fadeR'))
# osłonka łącznotkankowa naczyń (przedłużenie powięzi): za naczyniami

# ================= otrzewna =================
per = [(10, 154), (40, 155), (70, 157), (100, 156)] + [(x, y - 5.5) for x, y in front[6::5]]
lx, ly = per[-1]
per += [(lx + 12, ly + 2), (lx + 22, ly + 8)]
S.path(smooth(per), stroke='bg', sw=5)
S.path(smooth(per), stroke='teal', sw=2.6)
S.rect(280, 212, 24, 30, fill='#' + S.id('fadeR'))
S.text(30, 112, 'jama otrzewnej', size=11.5, weight=500, op=.65)

# wygaszenie lewego brzegu (naczynia, powięź i otrzewna biegną dalej ku linii pośrodkowej)
S.rect(6, 146, 26, 64, fill='#' + S.id('fadeL'))

# ================= opisy przekroju =================
# góra
S.label(108, 124, 'otrzewna')
hleader([(126, 128), (134, 150)])
S.label(168, 92, ['blaszka przednia'], ['powięzi nerkowej'])
hleader([(184, 113), (184, 154)])
# naczynia we wnęce (opisy przy końcach)
S.text(62, 178, 'żyła', size=12.5, weight=650, anchor='end')
S.text(62, 193, 'tętnica', size=12.5, weight=650, anchor='end')
S.label(10, 222, ['miedniczka'])
hleader([(76, 216), (PEL_END[0] - 3, PEL_END[1] + 1)])
S.text(10, 238, 'najbardziej z tyłu', size=11.5, weight=500, op=.8)
# prawa kolumna
RX = 290
S.label(RX, 166, ['torebka', 'włóknista'])
hleader([(RX - 4, 162), (258, 196)])
S.label(RX, 214, [], ['blaszki łączą się', 'ku bokowi'])
hleader([(RX - 4, 216), (LAT[0] + 3, LAT[1] + 1)])
S.label(RX, 248, ['torebka', 'tłuszczowa'], ['z tyłu najgrubsza'])
hleader([(RX - 4, 244), (250, 254)])
S.label(RX, 292, ['blaszka tylna'])
hleader([(RX - 4, 288), (238, 272)])

# dół
S.label(10, 372, ['kręgosłup'])
S.leader([(30, 360), (30, 354)])
S.label(76, 398, ['mięsień'], [])
S.text(76, 413, 'lędźwiowo-udowy', size=12.5, weight=650)
S.leader([(96, 385), (96, 333)])
S.label(150, 366, ['mięsień czworoboczny', 'lędźwi'])
S.leader([(190, 353), (190, 338)])
S.label(244, 398, ['rozcięgno początkowe', 'mięśnia poprzecznego', 'brzucha'])
S.leader([(284, 385), (284, 326)])
S.label(RX, 336, [], ['tkanka łączna,', 'często z tłuszczem'])
hleader([(RX - 4, 332), (282, 332), (272, 308)])

# ================= POWIĘKSZENIE =================
ZC = kloc(*ell(4.85, 0))
S.circle(ZC[0], ZC[1] - 4, 13, stroke='cc', sw=1.3, dash='3 2.5', sop=.85)
S.num(ZC[0] - 15, ZC[1] - 19, '1', r=7, fill='hi', size=11.5)

FY = 436
S.rect(8, FY, 364, 224, rx=12, stroke='cc', sw=1.2, dash='4 3', sop=.5)
S.num(24, FY + 19, '1', r=8, fill='hi', size=11.5)
S.text(38, FY + 23.5, [('Powiększenie: ściana przednia', 12.5, 700)])

X0, X1 = 18, 226
DIP = 166                          # miejsce, w którym brak tłuszczu
T_P, T_F, T_FAT, T_W, T_M, T_K, T_END = 486, 493, 500, 548, 560, 569, 618
DEPTH = T_W - T_FAT
xs = [X0 + (X1 - X0) * i / 104 for i in range(105)]
g = lambda x: math.exp(-((x - DIP) / 21) ** 2) ** 1.0
yy = lambda base, x: base + DEPTH * g(x)


def band(top_fn, bot_fn, **kw):
    up = [(x, top_fn(x)) for x in xs]
    dn = [(x, bot_fn(x)) for x in xs[::-1]]
    d = smooth(up[::3] + [up[-1]]) + ' L' + smooth(dn[::3] + [dn[-1]])[1:] + 'Z'
    S.path(d, **kw)
    return d


# miąższ
kd = 'M%s %s L%s %s L%s %s L%s %s Z' % (f(X0), f(T_K), f(X1), f(T_K), f(X1), f(T_END), f(X0), f(T_END))
S.path(kd, fill='soft')
S.path(kd, fill='#' + S.id('par'))
for k in range(5):
    x = X0 + 20 + k * 42
    S.path('M%s %s L%s %s L%s %s Z' % (f(x - 12), f(T_END), f(x), f(T_K + 16), f(x + 12), f(T_END)), fill='mix', fop=.15)
# błona mięśniowa (podwłóknista)
S.path('M%s %s L%s %s L%s %s L%s %s Z' % (f(X0), f(T_M), f(X1), f(T_M), f(X1), f(T_K), f(X0), f(T_K)), fill='musc',
       fop=.9)
# błona włóknista
S.path('M%s %s L%s %s L%s %s L%s %s Z' % (f(X0), f(T_W), f(X1), f(T_W), f(X1), f(T_M), f(X0), f(T_M)), fill='bone')
for x in range(X0 + 3, X1 - 6, 8):
    S.path('M%s %s L%s %s' % (f(x), f(T_W + 3.5), f(x + 6), f(T_W + 3.5)), stroke='cc', sw=.75, sop=.3)
    S.path('M%s %s L%s %s' % (f(x + 4), f(T_W + 8), f(x + 10), f(T_W + 8)), stroke='cc', sw=.75, sop=.3)
S.path('M%s %s L%s %s' % (f(X0), f(T_W), f(X1), f(T_W)), stroke='cc', sw=1.2, sop=.8)
S.path('M%s %s L%s %s' % (f(X0), f(T_K), f(X1), f(T_K)), stroke='cc', sw=.9, sop=.5)
# torebka tłuszczowa
fd = band(lambda x: yy(T_FAT, x), lambda x: T_W, fill='soft3')
S.g(S.clip('zf', fd))
random.seed(3)
bb = []
for k in range(600):
    x, y = random.uniform(X0, X1), random.uniform(T_FAT, T_W)
    r = random.uniform(3.6, 5.6)
    if all((x - a) ** 2 + (y - b) ** 2 > (r + c - 1.0) ** 2 for a, b, c in bb):
        bb.append((x, y, r))
for x, y, r in bb:
    S.circle(x, y, r, stroke='yel', sw=.8, sop=.35)
S.eg()
# pasma łącznotkankowe
for x in (51, 82):
    S.path(smooth([(x, T_FAT + 1), (x + 3, (T_FAT + T_W) / 2), (x - 1, T_W)]), stroke='cc', sw=1.2, sop=.7)
# blaszka przednia powięzi nerkowej
band(lambda x: yy(T_F, x), lambda x: yy(T_FAT, x), fill='oth', fop=.9)
# otrzewna
band(lambda x: yy(T_P, x), lambda x: yy(T_F, x), fill='teal', fop=.95)
S.path(smooth([(x, yy(T_P, x)) for x in xs][::3]), stroke='bg', sw=1, sop=.4)
# boki okna
S.path('M%s %s L%s %s M%s %s L%s %s' % (f(X0), f(T_P - 4), f(X0), f(T_END), f(X1), f(T_P - 4), f(X1), f(T_END)),
       stroke='cc', sw=1, sop=.3)
# adnotacje w polu rysunku
S.text(DIP, T_P - 8, 'tu brak tłuszczu', size=11.5, weight=650, anchor='middle')
S.label(18, 642, ['pasma łącznotkankowe'])
hleader([(54, 630), (54, 526)])

# opisy (prawa kolumna)
ZX = 240


def zl(y, name, sub, ty):
    S.label(ZX, y, name, sub)
    hleader([(ZX - 4, y - 4), (X1 - 4, ty)])


zl(482, 'otrzewna', None, (T_P + T_F) / 2)
zl(506, ['blaszka przednia'], ['powięzi nerkowej'], (T_F + T_FAT) / 2)
zl(546, ['torebka tłuszczowa'], ['z przodu miejscami brak'], 530)
S.label(ZX, 582, ['torebka włóknista:'], [])
S.text(ZX + 2, 598, [('błona włóknista', 11.5, 560, .9)])
S.text(ZX + 2, 614, [('błona mięśniowa', 11.5, 560, .9)])
S.text(ZX + 2, 628, [('(podwłóknista)', 11.5, 500, .75)])
hleader([(ZX - 2, 594), (X1 - 4, (T_W + T_M) / 2 + 1)])
hleader([(ZX - 2, 610), (X1 - 4, (T_M + T_K) / 2 + .5)])
zl(650, ['miąższ nerki'], None, 600)
S.save(os.path.join(os.path.dirname(__file__), '../../data/notatka/fig/%s.svg' % FID))
print('ok')
