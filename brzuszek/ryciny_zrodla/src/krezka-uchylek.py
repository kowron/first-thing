# -*- coding: utf-8 -*-
"""Krezka jelita cienkiego: A) nasada na tylnej ścianie brzucha i co krzyżuje, B) wachlarz krezki i uchyłek Meckela."""
import sys, math, random
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc')
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/src')
from ryclib import *
from _P1_wspolne import zapis
from _K3_wspolne import szer_dw2, OS_DW2, OS_CZ2     # sylwetka jak w rycinie „dwunastnica”

BEZ = '--bryla' in sys.argv
OY = 58                  # przesunięcie układu panelu B
S = Svg('krezka-uchylek', 872, 'Krezka jelita cienkiego: przebieg nasady na tylnej ścianie brzucha, wachlarz krezki i uchyłek krętniczy.')


def D(g, tol=.2):
    return geom_d(g, tol)


def rura(pts, w0, w1=None, kol='art', obrys=1.6, swiatlo=.45, cien=True):
    c = cr_pts(pts, 10)
    w1 = w0 if w1 is None else w1
    if abs(w0 - w1) < .3:
        d = polyline(LineString(c).simplify(.2).coords)
        if cien:
            S.path(d, stroke='cc', sw=w0 + 1.6, sop=.13, attrs='transform="translate(1.6 2.4)"', cap='butt')
        S.path(d, stroke='cc', sw=w0 + obrys, cap='butt')
        S.path(d, stroke=kol, sw=w0, cap='butt')
    else:
        d, _, _ = tube(c, w0, w1)
        S.path(d, fill=kol, stroke='cc', sw=obrys / 2 + .2)
    if swiatlo and w0 > 3:
        S.path(polyline(LineString(offset_poly(c, w0 * .2)).simplify(.3).coords), stroke='bg', sw=max(.8, w0 * .2), sop=swiatlo)
    return c


def boki(c, wfun):
    """lewy i prawy brzeg cewy o osi c i szerokości wfun(s)"""
    ss = arclen(c)
    L_, R_ = [], []
    for i, (x, y) in enumerate(c):
        ax, ay = c[max(0, i - 2)]
        bx, by = c[min(len(c) - 1, i + 2)]
        m = math.hypot(bx - ax, by - ay) or 1
        nx, ny = -(by - ay) / m, (bx - ax) / m
        h = wfun(ss[i]) / 2
        L_.append((x + nx * h, y + ny * h))
        R_.append((x - nx * h, y - ny * h))
    return L_, R_


def lin(pts, tol=.3):
    return polyline(LineString(pts).simplify(tol).coords)


def kiszka(c, wfun, kontur=1.6, wypel=True):
    """miękko cieniowany odcinek jelita; obrys tylko po bokach, więc kolejne odcinki łączą się bez szwu"""
    L_, R_ = boki(c, wfun)
    if wypel:
        ob = Polygon(L_ + R_[::-1]).buffer(0)
        d = geom_d(ob, .25)
        S.path(d, fill='bg')
        S.path(d, fill='soft')
        S.path(d, fill='musc', fop=.3)
    w = wfun(arclen(c)[-1] / 2)
    S.path(lin(offset_poly(c, w * .27)), stroke='musc', sw=w * .3, sop=.3)
    S.path(lin(offset_poly(c, -w * .17)), stroke='bg', sw=w * .34, sop=.34)
    S.path(lin(offset_poly(c, -w * .21)), stroke='bg', sw=w * .13, sop=.75)
    S.path(lin(L_, .2), stroke='cc', sw=kontur)
    S.path(lin(R_, .2), stroke='cc', sw=kontur)
    return L_, R_


def przekroj(L_, R_, k=-1, rx=4.2):
    """przecięty koniec cewy"""
    (ax, ay), (bx, by) = L_[k], R_[k]
    x, y, ry = (ax + bx) / 2, (ay + by) / 2, math.hypot(ax - bx, ay - by) / 2
    rot = math.degrees(math.atan2(by - ay, bx - ax)) - 90
    S.ellipse(x, y, rx, ry, fill='soft', stroke='cc', sw=1.4, rot=rot)
    S.ellipse(x, y, rx * .5, ry * .55, fill='cc', fop=.6, rot=rot)


def jelito(pts, w, name, kol='soft', ton=.34, n=10, kont=1.5):
    c = cr_pts(pts, n)
    d = polyline(LineString(c).simplify(.25).coords)
    S.path(d, stroke='cc', sw=w + 2 * kont)
    S.path(d, stroke=kol, sw=w)
    S.path(d, stroke='musc', sw=w, sop=ton)
    S.path(polyline(LineString(offset_poly(c, w * .26)).simplify(.4).coords), stroke='musc', sw=w * .3, sop=.25)
    S.path(polyline(LineString(offset_poly(c, -w * .2)).simplify(.4).coords), stroke='bg', sw=w * .26, sop=.55)
    return c


# =====================================================================  A. TYLNA ŚCIANA BRZUCHA
SX = 196                      # linia pośrodkowa
KR = {'L1': 62, 'L2': 101, 'L3': 140, 'L4': 179, 'L5': 218}

S.add('<g %s>' % S.clip('pa', 'M0 30H380V314H0Z'))
# talerze biodrowe
for s in (-1, 1):
    d = smooth([(SX + s * 40, 250), (SX + s * 62, 224), (SX + s * 96, 214), (SX + s * 122, 228), (SX + s * 126, 260), (SX + s * 104, 292),
                (SX + s * 76, 312), (SX + s * 52, 318), (SX + s * 40, 296)], True)
    S.path(d, fill='bone', fop=.55, stroke='cc', sw=1, sop=.3)
# kość krzyżowa
kk = smooth([(SX - 36, 240), (SX, 236), (SX + 36, 240), (SX + 44, 262), (SX + 24, 290), (SX + 12, 322), (SX, 330), (SX - 12, 322), (SX - 24, 290), (SX - 44, 262)], True)
S.path(kk, fill='bone', stroke='cc', sw=1.1, sop=.5)
for y, w in ((266, 30), (288, 20), (306, 12)):
    S.path('M%s %sQ%s %s %s %s' % (f(SX - w), f(y), f(SX), f(y + 5), f(SX + w), f(y)), stroke='cc', sw=1, sop=.35)
# kręgi
for n, y in KR.items():
    w = 25 + (y - 62) * .045
    d = 'M%s %sQ%s %s %s %sQ%s %s %s %sQ%s %s %s %sQ%s %s %s %sZ' % (
        f(SX - w), f(y - 17), f(SX), f(y - 13), f(SX + w), f(y - 17), f(SX + w - 6), f(y), f(SX + w), f(y + 17),
        f(SX), f(y + 13), f(SX - w), f(y + 17), f(SX - w + 6), f(y), f(SX - w), f(y - 17))
    for s in (-1, 1):
        S.path(smooth([(SX + s * (w - 6), y - 7), (SX + s * (w + 16), y - 5), (SX + s * (w + 19), y + 2), (SX + s * (w - 6), y + 6)]) + 'Z',
               fill='bone', fop=.7, stroke='cc', sw=.9, sop=.3)
    S.path(d, fill='bone', stroke='cc', sw=1.1, sop=.5)
    S.path('M%s %sQ%s %s %s %s' % (f(SX - w + 5), f(y - 12), f(SX - w * .4), f(y - 9), f(SX - w * .3), f(y + 10)), stroke='bg', sw=3.5, sop=.55)


# mięśnie lędźwiowo-udowe
def psoas(s, name):
    pts = [(SX + s * 24, 52), (SX + s * 40, 80), (SX + s * 60, 140), (SX + s * 78, 196), (SX + s * 96, 250), (SX + s * 110, 296), (SX + s * 120, 334),
           (SX + s * 96, 336), (SX + s * 74, 304), (SX + s * 52, 262), (SX + s * 34, 220), (SX + s * 27, 160), (SX + s * 24, 100)]
    d = smooth(pts, True)
    S.path(d, fill='bg', fop=.6)
    S.path(d, fill='musc', fop=.5 if s < 0 else .34)
    S.add('<g %s>' % S.clip(name, d))
    lz = ''
    for k in range(-5, 8):
        lz += smooth([(SX + s * (24 + k * 2.6), 56), (SX + s * (34 + k * 4.6), 130), (SX + s * (55 + k * 4.8), 215), (SX + s * (78 + k * 4), 280), (SX + s * (102 + k * 2.2), 334)])
    S.path(lz, stroke='cc', sw=.9, sop=.24)
    S.eg()
    S.path(d, stroke='cc', sw=1.2, sop=.55)


psoas(-1, 'pl')
psoas(1, 'pp')

# aorta i żyła główna dolna
VX, AX = SX - 13, SX + 12
rura([(VX - 3, 24), (VX - 3, 120), (VX, 185), (VX + 2, 213)], 19, kol='ven', cien=True)
for s in (-1, 1):
    rura([(VX + 2, 206), (VX + 2 + s * 12, 236), (VX + 4 + s * 32, 276), (VX + 6 + s * 40, 326)], 13, kol='ven')
rura([(AX, 24), (AX + 1, 100), (AX - 1, 176), (AX - 2, 189)], 15, kol='art')
for s in (-1, 1):
    rura([(AX - 2, 183), (SX + s * 14 + (8 if s < 0 else 0), 218), (SX + s * 32, 262), (SX + s * 40, 326)], 10.5, kol='art')

# moczowód prawy (po lewej na rysunku)
UR = [(SX - 82, 28), (SX - 70, 80), (SX - 58, 130), (SX - 54, 180), (SX - 50, 226), (SX - 40, 266), (SX - 29, 300), (SX - 23, 326)]
rura(UR, 6.4, kol='yel', swiatlo=.55)
# naczynia jądrowe/jajnikowe prawe – krzyżują moczowód od przodu na wysokości L4
rura([(AX - 4, 108), (SX - 24, 134), (SX - 44, 164), (SX - 60, 192), (SX - 74, 226), (SX - 86, 262), (SX - 94, 300), (SX - 99, 332)], 3.6, kol='art', swiatlo=0, cien=False)
rura([(VX - 8, 120), (SX - 36, 141), (SX - 51, 170), (SX - 66, 198), (SX - 80, 232), (SX - 92, 266), (SX - 100, 302), (SX - 105, 332)], 4.6, kol='ven', swiatlo=0, cien=False)

# dwunastnica: cała podkowa blado (jak w rycinie „dwunastnica”), w pełnej barwie część wstępująca i zgięcie z początkiem jelita czczego
KD = .68
def U(p):
    return (SX + (p[0] - 190) * KD, 101 + (p[1] - 158.5) * KD)


c_all = cr_pts([U(p) for p in OS_DW2], 10)
wf = szer_dw2(KD * .9)
tot = arclen(c_all)[-1]
S.add('<g opacity=".42">')
L_, R_ = kiszka(c_all, lambda s_: wf(s_, s_ / tot), kontur=1.3)
przekroj(L_, R_, 0, 3.6)
S.eg()
c_w = cr_pts([U(p) for p in [(203, 211), (214, 205), (227, 190), (235, 174), (243, 159.5)] + OS_CZ2], 10)
ww = 36 * KD * 1.04
L_, R_ = boki(c_w, lambda s_: ww)
S.path(polyline(c_w), stroke='cc', sw=ww, sop=.14, attrs='transform="translate(2.4 3)"')
kiszka(c_w, lambda s_: ww, kontur=1.8)
przekroj(L_, R_, -1, 4.6)

# ---------- nasada krezki: przecięta, dwie blaszki, między nimi naczynia i tłuszcz
NAS = [(SX + 46, 94), (SX + 37, 112), (SX + 25, 136), (SX + 11, 164), (SX - 12, 188), (SX - 38, 209), (SX - 68, 235), (SX - 100, 262)]
nc = cr_pts(NAS, 14)
d_n = polyline(LineString(nc).simplify(.25).coords)
S.path(d_n, stroke='cc', sw=14, sop=.16, attrs='transform="translate(2.4 3.4)"')
S.path(d_n, stroke='cc', sw=13.8)
S.path(d_n, stroke='teal', sw=11.8)
S.path(d_n, stroke='cc', sw=7.4, sop=.75)
S.path(d_n, stroke='soft3', sw=6.4)
Sx = arclen(nc)
q = random.Random(4)
s_ = 7
i = 0
while s_ < Sx[-1] - 6:
    x, y = point_at(nc, s_)
    r = 2.3 if i % 2 == 0 else 1.9
    S.circle(x + q.uniform(-.6, .6), y + q.uniform(-.6, .6), r, fill='art' if i % 2 == 0 else 'ven', stroke='cc', sw=.8)
    s_ += 11.5
    i += 1

# jelito czcze (początek) i kątnica z końcem jelita krętego
cek = smooth([(SX - 120, 238), (SX - 96, 232), (SX - 92, 262), (SX - 90, 290), (SX - 100, 306), (SX - 116, 304), (SX - 124, 284), (SX - 122, 262)], True)
jelito([(SX - 122, 190), (SX - 110, 222), (SX - 107, 250)], 24, 'ow')
S.path(cek, fill='bg')
S.path(cek, fill='soft')
S.path(cek, fill='musc', fop=.34)
S.path(cek, stroke='cc', sw=1.8)
S.path('M%s %sq8 3 15 0M%s %sq9 4 20 1' % (f(SX - 118), f(246), f(SX - 122), f(272)), stroke='cc', sw=1.1, sop=.5)
jelito([(SX - 68, 298), (SX - 82, 290), (SX - 92, 272), (SX - 108, 263)], 14, 'jk')
S.eg()

# =====================================================================  B. WACHLARZ KREZKI
S.path('M10 412H370', stroke='cc', sw=1, sop=.25)


def V(x, y):
    return (x, y + OY)


R_DJ, R_IC = V(236, 434), V(186, 464)      # nasada (krótka)
# oś jelita: od początku czczego (u góry po prawej) przez pętle różnej wielkości do ujścia krętego w jelito ślepe
PETLE = [[(258, 413), (282, 400), (309, 405), (316, 423), (303, 437)],
         [(303, 437), (309, 450), (330, 439), (354, 446), (360, 468), (345, 482), (320, 476)],
         [(320, 476), (311, 489), (326, 500), (347, 507), (354, 526), (342, 543), (320, 541), (306, 528)],
         [(306, 528), (292, 533), (299, 552), (294, 570), (274, 576), (260, 563), (260, 546)],
         [(260, 546), (249, 538), (236, 548), (240, 566), (230, 584), (208, 586), (196, 571), (201, 553)],
         [(201, 553), (192, 543), (178, 549), (175, 566), (162, 578), (146, 572), (143, 556), (130, 547)],
         [(130, 547), (127, 530), (137, 512), (138, 492), (128, 474), (110, 466)]]
os_ = []
konce = []
for pt_ in PETLE:
    os_ += [V(*p) for p in pt_][1 if os_ else 0:]
    konce.append(len(os_) - 1)
c = cr_pts(os_, 8)
fan = Polygon([R_DJ] + c + list(cr_pts([V(110, 466), V(142, 456), V(166, 466), R_IC], 6))[1:]).buffer(0)
dfan = D(fan, .4)
S.path(dfan, fill='cc', fop=.1, attrs='transform="translate(2.6 4)"')
S.path(dfan, fill='bg')
S.path(dfan, fill='soft3')
S.add('<g %s>' % S.clip('fan', dfan))


def baza(t):
    return (R_DJ[0] + (R_IC[0] - R_DJ[0]) * t, R_DJ[1] + (R_IC[1] - R_DJ[1]) * t)


def miedzy(a, b, t, w=0):
    """punkt na odcinku a-b, odsunięty w bok o w"""
    dx, dy = b[0] - a[0], b[1] - a[1]
    m = math.hypot(dx, dy) or 1
    return (a[0] + dx * t - dy / m * w, a[1] + dy * t + dx / m * w)


def luk(a, b, w, t=.5):
    m = miedzy(a, b, t, w)
    return 'M%s %sQ%s %s %s %s' % (f(a[0]), f(a[1]), f(m[0]), f(m[1]), f(b[0]), f(b[1]))


# fałdy: cień ku wcięciom między pętlami, światło ku wypukłościom
WC = [V(303, 437), V(320, 476), V(306, 528), V(260, 546), V(201, 553), V(130, 547)]
WY = [V(282, 403), V(352, 455), V(350, 520), V(285, 570), V(218, 582), V(160, 574), V(136, 500)]
TW = [.02, .2, .38, .56, .74, .96]
for t, e in zip(TW, WC):
    a = baza(t)
    S.path(luk(a, e, 9) + 'Q%s %s %s %sZ' % (*[f(v) for v in miedzy(a, e, .5, -7)], f(a[0]), f(a[1])), fill='musc', fop=.2)
for t, e in zip([.0, .12, .3, .48, .66, .84, 1], WY):
    a = baza(t)
    S.path(luk(a, e, 12) + 'Q%s %s %s %sZ' % (*[f(v) for v in miedzy(a, e, .5, -6)], f(a[0]), f(a[1])), fill='bg', fop=.6)
# tłuszcz – najwięcej przy nasadzie
q = random.Random(9)
tl = ''
n_ = 0
while n_ < 150:
    a = baza(q.random())
    x, y = a[0] + q.gauss(0, 34), a[1] + abs(q.gauss(0, 24))
    if fan.contains(Point(x, y)):
        tl += 'M%s %sh.1' % (f(x), f(y))
        n_ += 1
S.path(tl, stroke='yel', sw=5.4, sop=.34)
# naczynia: gałęzie z nasady -> arkady -> gałązki proste do jelita
WEZ = [V(291, 424), V(327, 462), V(328, 517), V(287, 541), V(232, 545), V(181, 540), V(147, 521), V(122, 489)]
ST = [.02, .14, .3, .45, .6, .76, .88, .98]
art, zy = '', ''
for i, (t, e) in enumerate(zip(ST, WEZ)):
    a = baza(t)
    art += luk(a, e, -9 if i % 2 else -6)
    zy += luk((a[0] - 4, a[1] + 2), (e[0] - 5, e[1] + 1), 5 if i % 2 else 3)
ark = ''
SR = baza(.5)
for a, b in zip(WEZ, WEZ[1:]):
    m = miedzy(a, b, .5)
    dx, dy = m[0] - SR[0], m[1] - SR[1]
    r = math.hypot(dx, dy) or 1
    k_ = (m[0] + dx / r * 16, m[1] + dy / r * 16)
    ark += 'M%s %sQ%s %s %s %s' % (f(a[0]), f(a[1]), f(k_[0]), f(k_[1]), f(b[0]), f(b[1]))
    for tt in (.25, .5, .75):
        x = (1 - tt) ** 2 * a[0] + 2 * tt * (1 - tt) * k_[0] + tt * tt * b[0]
        y = (1 - tt) ** 2 * a[1] + 2 * tt * (1 - tt) * k_[1] + tt * tt * b[1]
        e = (x + (x - SR[0]) / math.hypot(x - SR[0], y - SR[1]) * 34, y + (y - SR[1]) / math.hypot(x - SR[0], y - SR[1]) * 34)
        ark += 'M%s %sL%s %s' % (f(x), f(y), f(e[0]), f(e[1]))
S.path(zy, stroke='ven', sw=2)
S.path(art, stroke='art', sw=2.6)
S.path(ark, stroke='art', sw=1.25)
# węzły chłonne
for t, i, u in ((.08, 0, .42), (.2, 1, .26), (.33, 2, .55), (.45, 3, .36), (.55, 4, .6), (.68, 5, .42), (.8, 6, .25), (.9, 7, .55)):
    x, y = miedzy(baza(t), WEZ[i], u, 7)
    S.ellipse(x, y, 4.6, 3.4, fill='soft2', stroke='oth', sw=1.1, rot=(t * 300) % 180)
S.eg()
# dwie blaszki – brzeg nasady
d_ = 'M%s %sL%s %s' % (f(R_DJ[0]), f(R_DJ[1]), f(R_IC[0]), f(R_IC[1]))
S.path(d_, stroke='cc', sw=12.5)
S.path(d_, stroke='teal', sw=10.4)
S.path(d_, stroke='soft3', sw=4.6)
for k in range(5):
    x, y = baza(.1 + .2 * k)
    S.circle(x, y, 2, fill='art' if k % 2 == 0 else 'ven')

# jelito ślepe z początkiem okrężnicy wstępującej i wyrostkiem robaczkowym
KX, KY = V(97, 462)
wyr = cr_pts([(KX - 6, KY + 17), (KX - 14, KY + 27), (KX - 27, KY + 25), (KX - 30, KY + 15)], 8)
S.path(polyline(wyr), stroke='cc', sw=8.4)
S.path(polyline(wyr), stroke='soft', sw=5.4)
S.path(polyline(wyr), stroke='musc', sw=5.4, sop=.35)
cek = smooth([(KX - 13, KY - 40), (KX + 13, KY - 40), (KX + 16, KY - 26), (KX + 13, KY - 14), (KX + 17, KY), (KX + 15, KY + 13), (KX + 4, KY + 22), (KX - 10, KY + 20),
              (KX - 17, KY + 8), (KX - 13, KY - 6), (KX - 17, KY - 20), (KX - 12, KY - 31)], True)
S.path(cek, fill='cc', fop=.12, attrs='transform="translate(2.4 3.2)"')
S.path(cek, fill='bg')
S.path(cek, fill='soft')
S.path(cek, fill='musc', fop=.36)
S.path('M%s %sQ%s %s %s %s' % (f(KX - 3), f(KY - 38), f(KX + 1), f(KY - 8), f(KX - 5), f(KY + 19)), stroke='bg', sw=4.6, sop=.7)
S.path('M%s %sq9 4 17 0M%s %sq10 5 20 0M%s %sq9 4 18 1' % (f(KX - 14), f(KY - 26), f(KX - 13), f(KY - 8), f(KX - 9), f(KY - 35)), stroke='cc', sw=1.1, sop=.5)
S.path(cek, stroke='cc', sw=1.8)
S.ellipse(KX, KY - 40, 13, 4.6, fill='soft', stroke='cc', sw=1.4)
S.ellipse(KX, KY - 40, 7, 2.4, fill='cc', fop=.6)
# pętle jelita: kolejne odcinki zachodzą na poprzednie
sc = arclen(c)


def szer(s0):
    return lambda s_: 15.6 + 1.3 * math.sin((s0 + s_) / 23) + .9 * math.sin((s0 + s_) / 9.5)


S.path(polyline(LineString(c).simplify(.4).coords), stroke='cc', sw=17, sop=.12, attrs='transform="translate(2.6 3.6)"')
i0 = 0
for nr_, k in enumerate(konce):
    i1 = min(len(c) - 1, k * 8)
    odc = c[i0:i1 + 1]
    L_, R_ = kiszka(odc, szer(sc[i0]), kontur=1.6)
    if nr_ == 0:
        przekroj(L_, R_, 0, 3.6)
    i0 = i1
# uchyłek krętniczy – palczasty, na brzegu wolnym (naprzeciw krezki)
UB = V(130, 547)
uc = cr_pts([(UB[0] - 1, UB[1] + 1), (UB[0] - 12, UB[1] + 9), (UB[0] - 17, UB[1] + 21)], 10)
S.path(polyline(uc[3:]), stroke='cc', sw=14.6)
S.path(polyline(uc), stroke='soft', sw=11.6)
S.path(polyline(uc), stroke='musc', sw=11.6, sop=.55)
S.path(polyline(offset_poly(uc, -2.4)), stroke='bg', sw=2.6, sop=.65)
UCH_M = uc[14]
# linia wymiarowa wzdłuż końcowego odcinka jelita krętego: od zastawki do uchyłka
term = cr_pts([V(*p) for p in [(122, 543), (115, 529), (121, 511), (122, 494), (117, 482), (109, 479)]], 10)
S.path(lin(term, .2), stroke='cc', sw=1.6)
for a, b in ((term[0], (term[0][0] + 9, term[0][1] - 3)), (term[-1], V(109, 468))):
    S.path('M%s %sL%s %s' % (f(a[0]), f(a[1]), f(b[0]), f(b[1])), stroke='cc', sw=1.6)
for (x, y), (x2, y2) in ((term[0], term[5]), (term[-1], term[-6])):
    a = math.atan2(y2 - y, x2 - x)
    S.path('M%s %sL%s %sL%s %sZ' % (f(x), f(y), f(x + 8 * math.cos(a - .42)), f(y + 8 * math.sin(a - .42)), f(x + 8 * math.cos(a + .42)), f(y + 8 * math.sin(a + .42))), fill='cc')

# ---------- C. uchyłek w powiększeniu
S.rect(10, 702, 360, 160, rx=10, fill='soft', fop=.3, stroke='cc', sw=1, sop=.3)
CS, CX0, CY0 = .8, 6, 194          # skala i przesunięcie powiększenia


def C(x, y):
    return (x * CS + CX0, y * CS + CY0)


S.add('<g transform="translate(%d %d) scale(%s)">' % (CX0, CY0, CS))
kr = smooth([(36, 724), (240, 724), (232, 690), (44, 690)], True)
# krezka u góry pętli
kd = 'M30 690C80 682 190 682 246 690L236 734L40 734Z'
S.path(kd, fill='soft3')
S.path('M30 690C80 682 190 682 246 690', stroke='teal', sw=3)
for x in (62, 106, 176, 214):
    S.path('M%s 690Q%s 712 %s 732' % (f(x), f(x + 7), f(x - 2)), stroke='art', sw=2.4)
    S.path('M%s 690Q%s 712 %s 732' % (f(x + 8), f(x + 15), f(x + 6)), stroke='ven', sw=2.6)
# pętla jelita krętego
jel = 'M22 724C60 716 100 714 140 720C180 726 220 722 254 712L260 756C224 768 190 770 150 764C112 758 66 764 28 770Z'
S.path(jel, fill='cc', fop=.1, attrs='transform="translate(2 3)"')
# uchyłek (palec) – od brzegu wolnego
uch = 'M108 757C116 768 117 779 115 792C114 806 124 814 134 813C145 812 150 803 148 790C146 778 149 770 160 762Z'
S.path(uch, fill='cc', fop=.1, attrs='transform="translate(2 3)"')
for dd, nm in ((jel, 'jg'), (uch, 'ug')):
    S.path(dd, fill='bg')
    S.path(dd, fill='soft')
    S.path(dd, fill='musc', fop=.34)
S.path(jel, fill=S.lingrad('jw', 0, 0, 0, 1, [(0, 'bg', .25), (.3, 'bg', .45), (.62, 'musc', 0), (1, 'musc', .55)]))
S.path(uch, fill=S.lingrad('uw', 0, 0, 1, 0, [(0, 'bg', .1), (.3, 'bg', .5), (.65, 'musc', 0), (1, 'musc', .55)]))
S.path(jel, stroke='cc', sw=1.9)
S.path(uch, stroke='cc', sw=1.9)
S.path('M110 757C128 762 140 765 157 762', stroke='soft', sw=4.4, sop=1)
S.path('M110 757C128 762 140 765 157 762', stroke='musc', sw=4.4, sop=.34)
S.path('M116 763C121 772 121 784 120 796', stroke='bg', sw=4, sop=.75)
# światło na przekroju
S.ellipse(257, 734, 8, 22.4, fill='musc', fop=.75, stroke='cc', sw=1.7, rot=-10)
S.ellipse(257, 734, 4.6, 15, fill='soft', stroke='cc', sw=.9, rot=-10)
S.ellipse(257, 734, 2.4, 10, fill='cc', fop=.65, rot=-10)
# powrózek
S.path('M134 813C142 822 160 822 180 819', stroke='cc', sw=2.4, dash='5 3.4', cap='butt')
S.circle(186, 818, 6, fill='soft', stroke='cc', sw=1.6)
S.circle(186, 818, 2, fill='cc', fop=.6)
S.eg()

# =====================================================================  NAPISY
if not BEZ:
    S.text(10, 20, 'Nasada krezki i co krzyżuje', size=14, weight=700)

    def lab(x, y, nm, sub, pts, anchor='start', size=12.5):
        S.label(x, y, nm, sub, anchor=anchor, size=size)
        if pts:
            S.leader(pts)

    def na_nasadzie(x):
        return min(nc, key=lambda p_: abs(p_[0] - x))

    for k, x in ((1, SX + 30), (2, AX), (3, VX + 1), (4, SX - 32), (5, SX - 52), (6, SX - 80)):
        a, b = na_nasadzie(x)
        S.num(a, b, k, r=8.2, fill='hi', size=11.5, stroke='cc', tcol='cc')
    S.text(14, 334, 'nasada krzyżuje kolejno:', size=12.5, weight=700)
    for k, nm, x, y in ((1, 'dwunastnicę wstępującą', 22, 356), (2, 'aortę brzuszną', 22, 377), (3, 'żyłę główną dolną', 22, 398),
                        (4, 'm. lędźwiowo-udowy prawy', 196, 356), (5, 'moczowód prawy', 196, 377), (6, 'naczynia jądrowe/jajnikowe', 196, 398)):
        S.num(x, y - 4, k, r=8, fill='hi', size=11.5)
        S.text(x + 13, y, nm, size=11.5, weight=650)

    lab(370, 56, ['zgięcie', 'dwunastniczo-', '-jelitowe'], ['L2, po lewej'], [(286, 66), (SX + 50, 94)], 'end')
    lab(10, 122, ['nasada', 'krezki'], ['15–17 cm'], [(58, 118), (100, 140), na_nasadzie(SX - 20)])
    lab(10, 208, ['prawy dół', 'biodrowy'], None, [(44, 228), (SX - 112, 256)])
    S.text(370, 20, 'widok od przodu', size=11.5, weight=500, anchor='end', op=.8)

    # ---- B
    S.text(10, 432, 'Wachlarz krezki', size=14, weight=700)
    lab(206, 438, 'nasada', ['krótka: 15–17 cm'], [(222, 460), (baza(.25))], 'middle')
    lab(370, 444, 'jelito czcze', None, [(318, 450), V(309, 405)], 'end')
    lab(10, 462, ['jelito ślepe'], None, [(56, 468), (KX - 7, KY - 20)])
    lab(136, 474, 'jelito kręte', None, [(132, 480), V(125, 464)], 'middle')
    S.text(96, 570, ['50–100 cm', 'od zastawki'], size=11.5, weight=650, anchor='end', lh=14)
    lab(10, 640, ['uchyłek', 'krętniczy', 'Meckela'], None, [(62, 636), UCH_M])
    pa, pb = baza(.5), V(228, 582)
    S.path('M%s %sL%s %s' % (f(pa[0]), f(pa[1]), f(pb[0]), f(pb[1])), stroke='bg', sw=3.6)
    S.path('M%s %sL%s %s' % (f(pa[0]), f(pa[1]), f(pb[0]), f(pb[1])), stroke='cc', sw=1.3, dash='4 3', cap='butt')
    lab(196, 668, 'szerokość w środku', ['20–25 cm'], [(218, 655), miedzy(pa, pb, .82)], 'middle')
    lab(370, 656, 'przyczep jelitowy', ['20–25 razy dłuższy', '– stąd fałdy'], [(340, 643), V(318, 547)], 'end')

    # ---- C
    S.text(22, 722, 'Uchyłek z bliska', size=12.5, weight=700)
    S.text(22, 737, 'u ok. 2% ludzi', size=11.5, weight=500, op=.85)
    lab(362, 722, ['krezka'], None, [(310, 718), C(222, 704)], 'end')
    lab(362, 790, ['palec rękawiczki'], ['na brzegu wolnym;', 'zwykle 3–10 cm;', 'ściana jak w jelicie'], [(248, 798), C(146, 790)], 'end')
    S.text(C(198, 818)[0], C(198, 818)[1] + 4, 'powrózek do pępka (czasem)', size=12, weight=650)

zapis(S)
