import math, os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from o5lib import *

FID = 'drogi-moczowe-schemat'
H = 774
S = Svg(FID, H, 'Droga moczu w widoku od przodu: nerki z kielichami i miedniczką, moczowody z częściami, '
                'zgięciami i cieśniami, pęcherz moczowy z trójkątem pęcherzowym oraz cewka moczowa')

mk_y = S.marker('my', 'yel', .8)
mk_c = S.marker('mc', 'cc', .62)
mk_y2 = S.marker('my2', 'yel', .55)

S.radgrad('kidA', .66, .34, .8, [(0, 'musc', .2), (.7, 'musc', .42), (1, 'musc', .64)])
S.radgrad('kidB', .55, .45, .8, [(0, 'musc', .18), (1, 'musc', .42)])
S.radgrad('pyr', .5, .5, .7, [(0, 'musc', .72), (1, 'musc', .52)])
S.lingrad('ure', 0, 0, 1, 0, [(0, 'soft3', 1), (.4, 'soft3', 1), (1, 'yel', .5)])
S.radgrad('blsh', .5, .32, .72, [(0, 'musc', 0), (.72, 'musc', .05), (1, 'musc', .2)])
S.lingrad('fade', 0, 0, 1, 0, [(0, 'bone', 0), (.2, 'bone', 1), (.8, 'bone', 1), (1, 'bone', 0)])
S.lingrad('fadecc', 0, 0, 1, 0, [(0, 'cc', 0), (.2, 'cc', .22), (.8, 'cc', .22), (1, 'cc', 0)])
S.radgrad('glow', .5, .5, .5, [(0, 'hi', .95), (.5, 'hi', .6), (1, 'hi', 0)])


def hl(pts, **kw):
    S.path(polyline(pts), stroke='bg', sw=3.2, sop=.9)
    S.leader(pts, **kw)


def glow(x, y, r=11):
    S.circle(x, y, r, fill='#' + S.id('glow'))


# ====================================================================
# nerka – fasola w układzie lokalnym (wnęka po stronie -x, góra = -y)
# ====================================================================
HW, HH, DENT = 35, 60, 14


def bean(N=180):
    pts = []
    for i in range(N):
        t = 2 * math.pi * i / N
        x, y = HW * math.cos(t), HH * math.sin(t)
        x += DENT * math.exp(-((t - math.pi) / .42) ** 2)
        pts.append((x, y))
    return pts


def kxf(cx, cy, rot, m):
    c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot))

    def T(p):
        x, y = p[0] * m, p[1]
        return (cx + x * c - y * s, cy + x * s + y * c)
    return T


TA = kxf(96, 112, 10, -1)       # nerka prawa (po lewej stronie rysunku) – nieco niżej
TB = kxf(284, 104, -10, 1)      # nerka lewa – przekrój czołowy
BEAN = bean()
LP_A = TA((0, HH))[1]
LP_B = TB((0, HH))[1]
BRIM = 322
SPINE = 396
X_MID = 190

# ====================================================================
# kresa graniczna – tło
# ====================================================================
RC = (190, 380)
RXR, RYR = 82, 60
ring = [(RC[0] + RXR * math.cos(a), RC[1] + RYR * math.sin(a)) for a in
        [math.pi + .16 + (math.pi - .32) * k / 60 for k in range(61)]]
S.path(smooth(ring[::3] + [ring[-1]]), stroke='#' + S.id('fadecc'), sw=10)
S.path(smooth(ring[::3] + [ring[-1]]), stroke='#' + S.id('fade'), sw=8)

# ====================================================================
# MOCZOWODY – osie i szerokości
# ====================================================================
UA_ax = cr_pts([TA((-33, 15)), (138, 145), (141, 162), (143, 200), (146, 252),
                (149, 300), (150.5, BRIM), (146, 342), (136, 368), (128, 398), (126, 428), (129, 452),
                (137, 472)], 10)
UB_ax = cr_pts([TB((-30, 13)), TB((-38, 16)), (242, 137), (239, 154), (237, 192), (234, 252), (231, 300),
                (229.5, BRIM), (234, 342), (244, 368), (252, 398), (254, 428), (251, 452), (243, 472)], 10)
rA = resample(UA_ax, 1.0)
rB = resample(UB_ax, 1.0)
s_lpA, s_lpB = s_at_y(rA, LP_A), s_at_y(rB, LP_B)
s_brA, s_brB = s_at_y(rA, BRIM), s_at_y(rB, BRIM)


def wA(s, t):
    w = 8.2
    w -= bump(s, s_lpA, 9, 2.6)
    w -= bump(s, s_brA, 9, 2.4)
    return w


def wB(s, t):
    w = 8.6
    w -= bump(s, s_lpB, 9, 3.2)                       # cieśń górna
    w += bump(s, s_lpB + 44, 34, 3.2)                 # wrzecionowate poszerzenie
    w -= bump(s, s_brB, 9, 3.0)                       # cieśń środkowa
    return w


def draw_ureter(axis, wfun):
    poly, L, R, pts, Sx = vtube(axis, wfun, 1.0)
    d = geom_d(poly, .06)
    S.path(d, fill='soft3')
    S.path(d, fill='#' + S.id('ure'), op=.9)
    S.path(smooth(pts[::6] + [pts[-1]]), stroke='yel', sw=1.2, sop=.5)
    S.path(smooth(L[::5] + [L[-1]]), stroke='cc', sw=1.7)
    S.path(smooth(R[::5] + [R[-1]]), stroke='cc', sw=1.7)
    return pts, Sx, L, R


# ====================================================================
# PĘCHERZ – zarys (ściana przednia usunięta)
# ====================================================================
BLAD = [(190, 404), (214, 406), (236, 416), (251, 434), (257, 458), (253, 482), (241, 503), (224, 520),
        (208, 531), (200.5, 540)]
blad_full = BLAD + [(198.5, 547), (181.5, 547)] + [(380 - x, y) for x, y in BLAD[::-1][:-1]]
blad_poly = Polygon(cr_pts(blad_full, 10, closed=True)).buffer(0)
TRI_L, TRI_R, TRI_A = (165, 489), (215, 489), (190, 527)

# zakreślenie części moczowodu prawego (pasma pod moczowodem)
ENTRY_Y = 471


def band_pts(y0, y1):
    return [p for p in rA if y0 <= p[1] <= y1]


BAND_W = 19
for (y0, y1), colr, op in (((128, BRIM - 1.2), 'grn', .26), ((BRIM + 1.2, ENTRY_Y), 'mix', .3)):
    bp = band_pts(y0, y1)
    S.path(smooth(bp[::5] + [bp[-1]]), stroke='bg', sw=BAND_W, cap='butt')
    S.path(smooth(bp[::5] + [bp[-1]]), stroke=colr, sw=BAND_W, sop=op, cap='butt')
# moczowody (pod pęcherzem: wchodzą do niego od tyłu)
ptsA, SxA, LA_, RA_ = draw_ureter(UA_ax, wA)
ptsB, SxB, LB_, RB_ = draw_ureter(UB_ax, wB)
# kreski podziału na odcinki (dolny biegun nerki, kolec kulszowy)
for y in (LP_A, SPINE):
    p = point_at(rA, s_at_y(rA, y))
    S.path('M%s %s L%s %s' % (f(p[0] - BAND_W / 2), f(y), f(p[0] - 4.5), f(y)), stroke='cc', sw=1.3)
    S.path('M%s %s L%s %s' % (f(p[0] + 4.5), f(y), f(p[0] + BAND_W / 2), f(y)), stroke='cc', sw=1.3)

# ====================================================================
# NERKA PRAWA (zamknięta)
# ====================================================================
kA = [TA(p) for p in BEAN]
kA_d = smooth(kA[::3], closed=True)
S.path(kA_d, fill='soft')
S.path(kA_d, fill='#' + S.id('kidA'))
# zacienienie wnęki (zatoka) + miedniczka widoczna we wnęce
S.path(smooth([TA(p) for p in [(-21.5, -16), (-15, -10), (-12.5, 0), (-14, 10), (-21.5, 16)]]), stroke='cc', sw=1.1,
       sop=.4)
S.path(smooth([TA(p) for p in [(18, -42), (25, -26), (27, -8)]]), stroke='bg', sw=3.4, sop=.5)
S.path(kA_d, stroke='cc', sw=2.1)
# miedniczka: wierzchołek wychodzi z wnęki i przechodzi w moczowód
jl, jr = LA_[0], RA_[0]
up = [TA((-14, -9.5)), TA((-23, -6.5)), TA((-29.5, 1)), TA((-32, 8))]
lo = [TA((-27.5, 17)), TA((-22, 14)), TA((-14, 10))]
pa_d = smooth(up + [jr if jr[0] > jl[0] else jl]) + ' L' + smooth([jl if jr[0] > jl[0] else jr] + lo)[1:] + 'Z'
S.path(pa_d, fill='soft3')
S.path(pa_d, fill='yel', fop=.3)
S.path(smooth(up + [jr if jr[0] > jl[0] else jl]), stroke='cc', sw=1.6)
S.path(smooth([jl if jr[0] > jl[0] else jr] + lo), stroke='cc', sw=1.6)

# ====================================================================
# NERKA LEWA (przekrój czołowy) – piramidy, kielichy, miedniczka
# ====================================================================
kB = [TB(p) for p in BEAN]
kB_d = smooth(kB[::3], closed=True)
S.path(kB_d, fill='soft')
S.path(kB_d, fill='#' + S.id('kidB'))

SC = (-6, 0)
SRX, SRY = 16.5, 36.5
ANG = [-126, -86, -46, -4, 40, 82, 122]
pap = []
S.g(S.clip('kB', kB_d))
for a in ANG:
    r = math.radians(a)
    ux, uy = math.cos(r), math.sin(r)
    nx, ny = -uy, ux
    tip = (SC[0] + SRX * ux, SC[1] + SRY * uy)
    base = (HW * .80 * ux + 1.0, HH * .81 * uy)
    hb = 11 if abs(uy) > .5 else 9.5
    b1, b2 = (base[0] + nx * hb, base[1] + ny * hb), (base[0] - nx * hb, base[1] - ny * hb)
    m1 = ((tip[0] + b1[0]) / 2 + nx * 1.6, (tip[1] + b1[1]) / 2 + ny * 1.6)
    m2 = ((tip[0] + b2[0]) / 2 - nx * 1.6, (tip[1] + b2[1]) / 2 - ny * 1.6)
    outer = (base[0] + ux * 2.2, base[1] + uy * 2.2)
    poly = [TB(p) for p in [(tip[0] + nx * 3, tip[1] + ny * 3), m1, b1, outer, b2, m2, (tip[0] - nx * 3, tip[1] - ny * 3)]]
    S.path(smooth(poly, closed=True), fill='#' + S.id('pyr'), stroke='cc', sw=.8, sop=.3)
    for k in (-.6, -.2, .2, .6):
        p0 = TB((tip[0] + ux * 4 + nx * k * 4, tip[1] + uy * 4 + ny * k * 4))
        p1 = TB((base[0] + nx * k * hb * .9, base[1] + ny * k * hb * .9))
        S.path('M%s L%s' % (P(p0), P(p1)), stroke='cc', sw=.6, sop=.22)
    pap.append((a, tip, (ux, uy), (nx, ny)))
S.eg()

# zatoka nerkowa (tkanka tłuszczowa) – tło kielichów
sinus = [(-22, -22), (-17, -35), (-5, -40.5), (7, -34), (13.5, -17), (14.5, 0), (12, 21), (1, 39), (-14, 36),
         (-22, 22), (-42, 19), (-42, -19)]
sin_d = smooth([TB(p) for p in sinus], closed=True)
S.g(S.clip('kB2', kB_d))
S.path(sin_d, fill='soft3', fop=.7)
random.seed(11)
for k in range(110):
    x, y = random.uniform(-22, 14), random.uniform(-40, 38)
    S.circle(*TB((x, y)), random.uniform(1.5, 2.4), stroke='yel', sw=.5, sop=.25)
S.path(sin_d, stroke='cc', sw=.7, sop=.22)
S.eg()

# drzewo kielichów: kubki (k. mniejsze) -> k. większe (górny, dolny) -> miedniczka -> wierzchołek
UPN, LON = (-9.5, -16), (-9.5, 16)
shapes, cups = [], []
for a, tip, (ux, uy), (nx, ny) in pap:
    cc_ = (tip[0] - ux * 1.2, tip[1] - uy * 1.2)        # środek kubka
    cups.append(cc_)
    shapes.append(Point(TB(cc_)).buffer(5.9))
    neck = (tip[0] - ux * 8, tip[1] - uy * 8)
    tgt = UPN if a < -20 else (LON if a > 20 else (-9, 0))
    stem = cr_pts([TB(cc_), TB(neck), TB(((neck[0] * .4 + tgt[0] * .6), (neck[1] * .4 + tgt[1] * .6))), TB(tgt)], 8)
    shapes.append(LineString(stem).buffer(1.9, cap_style=1))
for nd in (UPN, LON):
    st = cr_pts([TB(nd), TB((nd[0] - 1.5, nd[1] * .55)), TB((-11, nd[1] * .22))], 8)
    shapes.append(LineString(st).buffer(3.1, cap_style=1))
funnel = Polygon(cr_pts([TB(p) for p in [(-13, -8), (-7, -4), (-6.5, 4), (-11, 9), (-19, 12.5), (-28, 15.5),
                                         (-38, 18.5), (-38.5, 12.5), (-30, 8.5), (-22, 3), (-17, -5)]],
                        6, closed=True)).buffer(0)
shapes.append(funnel)
cal = unary_union(shapes).buffer(.7).buffer(-.7)
cal_d = geom_d(cal, .06)
S.path(cal_d, fill='soft3')
S.path(cal_d, fill='yel', fop=.36)
S.path(cal_d, stroke='yel', sw=1.25)
# brodawki wpuklone w kubki kielichów (sklepienie kielicha dokoła)
for a, tip, (ux, uy), (nx, ny) in pap:
    pp = [TB(p) for p in [(tip[0] + nx * 4.6 + ux * 5.5, tip[1] + ny * 4.6 + uy * 5.5),
                          (tip[0] + nx * 3.4 - ux * .4, tip[1] + ny * 3.4 - uy * .4),
                          (tip[0] - ux * 3.0, tip[1] - uy * 3.0),
                          (tip[0] - nx * 3.4 - ux * .4, tip[1] - ny * 3.4 - uy * .4),
                          (tip[0] - nx * 4.6 + ux * 5.5, tip[1] - ny * 4.6 + uy * 5.5)]]
    S.path(smooth(pp), fill='soft')
    S.path(smooth(pp), fill='musc', fop=.72, stroke='cc', sw=.9, sop=.6)
S.path(kB_d, stroke='cc', sw=2.1)
S.path(smooth([TB((HW * .9 * math.cos(math.radians(a)), HH * .92 * math.sin(math.radians(a))))
               for a in range(-150, 151, 10)]), stroke='cc', sw=.7, sop=.2, dash='2 3')

# ====================================================================
# PĘCHERZ
# ====================================================================
bd = geom_d(blad_poly, .06)
inner = blad_poly.buffer(-6.5)
S.path(bd, fill='musc', fop=.58)                   # przecięta ściana (wypieracz)
S.g(S.clip('wall', bd))
for k in range(0, 96):
    a = k / 96 * 2 * math.pi
    S.path('M%s %s L%s %s' % (f(190 + 40 * math.cos(a)), f(474 + 40 * math.sin(a)),
                             f(190 + 110 * math.cos(a)), f(474 + 110 * math.sin(a))), stroke='cc', sw=.5, sop=.13)
S.eg()
ind = geom_d(inner, .06)
S.path(ind, fill='soft')
S.path(ind, fill='#' + S.id('blsh'))
tri = Polygon(cr_pts([TRI_L, (190, 484), TRI_R, (204, 507), TRI_A, (176, 507)], 8, closed=True)).buffer(0)
S.g(S.clip('inn', ind))
for k in range(15):
    y0 = 416 + k * 8.4
    pts = [(118 + i * 3.6, y0 + 2.1 * math.sin(i * .9 + k * 1.7) + 1.1 * math.sin(i * 2.1 + k)) for i in range(42)]
    ln = LineString(pts).difference(tri.buffer(4.5))
    for g in (ln.geoms if hasattr(ln, 'geoms') else [ln]):
        c = list(g.coords)
        if len(c) > 2:
            S.path(smooth(c[::2] + [c[-1]]), stroke='cc', sw=.8, sop=.2)
S.path('M156 424 Q190 413 224 424', stroke='bg', sw=2.6, sop=.45)
S.eg()
# trójkąt pęcherzowy
td = geom_d(tri, .06)
S.path(td, fill='soft3')
S.path(td, fill='hi', fop=.3)
S.path(td, stroke='cc', sw=1, sop=.5, dash='3 2')
# fałd międzymoczowodowy
S.path(smooth([(TRI_L[0] + 3, TRI_L[1] - 2.5), (190, 482.5), (TRI_R[0] - 3, TRI_R[1] - 2.5)]), stroke='bg', sw=3.6,
       sop=.95)
S.path(smooth([(TRI_L[0] + 3, TRI_L[1] + 1), (190, 485.6), (TRI_R[0] - 3, TRI_R[1] + 1)]), stroke='cc', sw=1,
       sop=.42)
# części śródścienne (przerywane, w ścianie pęcherza)
for L0, (x, y) in ((ptsA[-1], TRI_L), (ptsB[-1], TRI_R)):
    d = smooth([L0, ((L0[0] + x) / 2, (L0[1] + y) / 2 + 3.5), (x, y)])
    S.path(d, stroke='yel', sw=5, sop=.3)
    S.path(d, stroke='cc', sw=1.2, dash='2.5 2', sop=.8)
# ujścia moczowodów (szczelinowate, na fałdach moczowodowych)
for (x, y), rot in ((TRI_L, 36), (TRI_R, -36)):
    S.ellipse(x, y, 6.6, 4.3, fill='soft3', stroke='cc', sw=.8, sop=.45, rot=rot)
    S.ellipse(x, y, 3.8, 1.25, fill='cc', fop=.85, rot=rot)
# ujście wewnętrzne cewki + języczek pęcherza
S.ellipse(TRI_A[0], TRI_A[1] + 3.5, 6.4, 3.6, fill='cc', fop=.85)
S.path('M184.5 528.6 Q185 521 190 520.5 Q195 521 195.5 528.6 Q190 530.4 184.5 528.6Z', fill='musc', fop=.6,
       stroke='cc', sw=.8, sop=.6)
S.path(ind, stroke='cc', sw=1, sop=.5)
S.path(bd, stroke='cc', sw=2.1)

# cewka moczowa + zwieracze
S.path('M183 546 L183 600 Q190 603 197 600 L197 546Z', fill='musc', fop=.5)
S.path('M190 534 L190 600', stroke='yel', sw=1.8, sop=.85)
S.path('M182.6 545 L182.6 600 Q190 604 197.4 600 L197.4 545', stroke='cc', sw=2)
for y0, h, colr, fop in ((541, 9, 'musc', .9), (572, 10, 'musc', .75)):
    S.rect(178.5, y0, 23, h, rx=3.5, fill=colr, fop=fop, stroke='cc', sw=1.1)
for k in range(5):
    S.path('M%s 573 L%s 581' % (f(181 + k * 4.5), f(181 + k * 4.5)), stroke='cc', sw=.6, sop=.35)

# ====================================================================
# OZNACZENIA: zgięcia i cieśnie (moczowód lewy)
# ====================================================================
pZN = point_at(rB, 14)                               # zgięcie nerkowe
pCG = point_at(rB, s_lpB)                            # cieśń górna
pPO = point_at(rB, s_lpB + 44)                       # poszerzenie
pCS = point_at(rB, s_brB)                            # zgięcie brzeżne + cieśń środkowa
pZ3 = (253.2, 410)                                   # zgięcie trzecie
pCD = (227, 485)                                     # cieśń dolna – część śródścienna
for p in (pCG, pCS):
    glow(p[0], p[1], 12)
glow(pCD[0], pCD[1], 10)
# groty zwężenia
for p in (pCG, pCS):
    for sgn in (-1, 1):
        S.path('M%s %s L%s %s L%s %s Z' % (f(p[0] + sgn * 11), f(p[1] - 3), f(p[0] + sgn * 6.5), f(p[1]),
                                           f(p[0] + sgn * 11), f(p[1] + 3)), fill='art', op=.85)

# ====================================================================
# NAPISY
# ====================================================================
S.text(X_MID, 20, 'widok od przodu', size=11.5, weight=500, op=.75, anchor='middle')
S.text(10, 40, 'nerka prawa', size=12.5, weight=650)
S.text(370, 32, 'nerka lewa', size=12.5, weight=650, anchor='end')
S.text(370, 46, 'w przekroju', size=11.5, weight=500, op=.8, anchor='end')

# linie pomocnicze: dolne bieguny nerek
pLA, pLB = TA((0, HH)), TB((0, HH))
xA_lp = point_at(rA, s_lpA)[0]
S.path('M%s %s L%s %s' % (f(pLA[0] + 2), f(pLA[1]), f(xA_lp - 20), f(pLA[1])), stroke='cc', sw=.9, sop=.45,
       dash='2 2.5')
S.path('M%s %s L%s %s' % (f(pLB[0] - 2), f(pLB[1]), f(pCG[0] + 13), f(pLB[1])), stroke='cc', sw=.9, sop=.45,
       dash='2 2.5')

# ---- brodawka + numery drogi moczu ----
S.label(316, 70, ['brodawka'], [])
pt = pap[2][1]
hl([(336, 74), (336, 77), TB((pt[0] + 2.5, pt[1] + .3))])
cupL = TB(cups[3])
S.num(346, 104, '1', r=8.2, fill='hi', size=12)
hl([(337.5, 104), (cupL[0] + 4, cupL[1] + 1)])
pm = TB((-7.5, 24))
S.num(346, 136, '2', r=8.2, fill='hi', size=12)
hl([(337.5, 136), (pm[0] + 2, pm[1])])
pp_ = TB((-22, 11))
S.num(214, 100, '3', r=8.2, fill='hi', size=12)
hl([(222.5, 102), (pp_[0], pp_[1])])
S.num(214, 268, '4', r=8.2, fill='hi', size=12)
S.num(190, 428, '5', r=8.2, fill='hi', size=12)
S.num(166, 594, '6', r=8.2, fill='hi', size=12)
# wypływ z cewki
S.path('M190 603 L190 616', stroke='yel', sw=2.4, attrs='marker-end="%s"' % mk_y)

# ---- prawa kolumna: zgięcia i cieśnie ----
RXc = 264
S.label(RXc, 182, ['zgięcie nerkowe'], ['(pierwsze)'])
hl([(RXc - 4, 178), (pZN[0] + 3, pZN[1] + 2)])
S.label(RXc, 220, ['cieśń górna'], ['przy dolnym biegunie', 'nerki'])
hl([(RXc - 4, 216), (pCG[0] + 4, pCG[1])])
S.label(RXc, 272, ['poszerzenie'], ['wrzecionowate,', 'przy wypełnieniu'])
hl([(RXc - 4, 268), (pPO[0] + 6, pPO[1])])
S.label(RXc, 324, ['zgięcie brzeżne'], ['(drugie); tu też'])
S.text(RXc, 352, 'cieśń środkowa', size=12.5, weight=650)
hl([(RXc - 4, 320), (pCS[0] + 4, pCS[1])])
S.label(RXc, 396, ['zgięcie trzecie'], ['krzywizna miedniczna'])
hl([(RXc - 4, 392), (pZ3[0] + 4, pZ3[1])])
S.label(RXc, 444, ['cieśń dolna'], ['najwęższa; w części', 'śródściennej'])
hl([(RXc - 4, 440), (pCD[0] + 3, pCD[1] - 1)])
S.label(RXc, 504, ['ujście', 'moczowodu'])
hl([(RXc - 4, 500), (TRI_R[0] + 4.5, TRI_R[1] + 2.5)])
S.label(RXc, 552, ['ujście wewnętrzne', 'cewki moczowej'], ['z języczkiem pęcherza'])
hl([(RXc - 4, 548), (196, 531)])
S.label(RXc, 606, ['zwieracz', 'zewnętrzny'], ['prążkowany'])
hl([(RXc - 4, 602), (202, 578)])

# ---- lewa kolumna: części moczowodu (zakreślone pasma) ----
def band_edge(y):
    return point_at(rA, s_at_y(rA, y))[0] - BAND_W / 2


LX = 10
S.label(LX, 238, ['część brzuszna'], ['odcinek przynerkowy', '(do dolnego bieguna', 'nerki) i podnerkowy'])
hl([(94, 234), (band_edge(234) + 1, 234)])
S.label(LX, 380, ['część', 'miedniczna'], ['odcinek ścienny', 'i trzewny (granica:', 'kolec kulszowy)'])
hl([(76, 390), (band_edge(390) + 1, 390)])
S.label(LX, 462, ['część śródścienna'])
pAi = (151, 482)
hl([(108, 458), (pAi[0] - 2, pAi[1] - 1)])
S.label(LX, 514, ['trójkąt', 'pęcherzowy'], ['gładki, bez fałdów'])
hl([(76, 510), (178, 505)])
S.label(LX, 580, ['zwieracz', 'wewnętrzny'], ['gładki'])
hl([(76, 576), (179, 546)])
# fałd międzymoczowodowy – opis w pęcherzu
S.text(X_MID, 453, 'fałd między-', size=12.5, weight=650, anchor='middle')
S.text(X_MID, 466, 'moczowodowy', size=12.5, weight=650, anchor='middle')
hl([(X_MID, 470), (X_MID, 482)])
# mocz spływa kroplami
for k, t in enumerate(['mocz spływa', 'kroplami:', '8–10, przerwa,', 'znowu 8–10']):
    S.text(X_MID - 2, 182 + k * 13, t, size=11.5, weight=500, op=.8, anchor='middle')
def drop(cx, cy, r=2.4):
    S.path('M%s %s C%s %s %s %s %s %s A%s %s 0 1 1 %s %s C%s %s %s %s %s %sZ' % (
        f(cx), f(cy - 6.2), f(cx + .8), f(cy - 4), f(cx + r), f(cy - 2), f(cx + r), f(cy), f(r), f(r), f(cx - r), f(cy),
        f(cx - r), f(cy - 2), f(cx - .8), f(cy - 4), f(cx), f(cy - 6.2)), fill='yel', fop=.85)


for k in range(4):
    drop(X_MID - 33 + k * 7.2, 238)
    drop(X_MID + 10 + k * 7.2, 238)
S.text(X_MID - 2, 241, '·', size=12, weight=700, op=.5, anchor='middle')
S.text(X_MID, 300, 'kresa', size=11.5, weight=500, op=.8, anchor='middle')
S.text(X_MID, 313, 'graniczna', size=11.5, weight=500, op=.8, anchor='middle')

# ====================================================================
# LEGENDA: droga moczu – łańcuch
# ====================================================================
LY = 672
S.path('M10 %s L370 %s' % (f(LY - 14), f(LY - 14)), stroke='cc', sw=1, sop=.25)
S.text(10, LY + 2, [('Droga moczu', 13, 700)])
PILLS = [('1', 'kielichy mniejsze', '8–10'), ('2', 'kielichy większe', '2–3'), ('3', 'miedniczka', 'nerkowa'),
         ('4', 'moczowód', '27–30 cm'), ('5', 'pęcherz moczowy', 'zbiornik'), ('6', 'cewka moczowa', 'na zewnątrz')]
WID = {'kielichy mniejsze': 88.3, 'kielichy większe': 83, 'miedniczka': 58.7, 'moczowód': 54.3,
       'pęcherz moczowy': 90.3, 'cewka moczowa': 82.3}
PH = 34


def pill(x, y, n, name, sub, bold_sub=False):
    w = WID[name] + 34
    S.rect(x, y, w, PH, rx=10, fill='soft3', fop=.55, stroke='cc', sw=1, sop=.35)
    S.num(x + 13.5, y + PH / 2, n, r=8, fill='hi', size=11.5)
    S.text(x + 26, y + 14.5, [(name, 12, 700)], halo=False)
    S.text(x + 26, y + 28, [(sub, 11.5, 700 if bold_sub else 500, None if bold_sub else .8)], halo=False)
    return w


def harrow(x0, x1, y):
    S.path('M%s %s L%s %s' % (f(x0), f(y), f(x1), f(y)), stroke='yel', sw=2.2, attrs='marker-end="%s"' % mk_y)


row1 = LY + 12
ws = [WID[p[1]] + 34 for p in PILLS]
gap1 = (360 - sum(ws[:3])) / 2
x = 10
xs1 = []
for k in range(3):
    xs1.append(x)
    pill(x, row1, *PILLS[k], bold_sub=(k == 2))
    if k < 2:
        harrow(x + ws[k] + 2, x + ws[k] + gap1 - 3, row1 + PH / 2)
    x += ws[k] + gap1
row2 = row1 + PH + 14
# rząd 2 od prawej do lewej (wąż)
gap2 = (360 - sum(ws[3:])) / 2
xr = 370
xs2 = []
for k in range(3, 6):
    x0 = xr - ws[k]
    xs2.append(x0)
    pill(x0, row2, *PILLS[k])
    if k < 5:
        harrow(x0 - 2, x0 - gap2 + 3, row2 + PH / 2)
    xr = x0 - gap2
# zakręt 3 -> 4
cx3 = xs1[2] + ws[2] - 18
S.path('M%s %s L%s %s' % (f(cx3), f(row1 + PH + 1), f(cx3), f(row2 - 2.5)), stroke='yel', sw=2.2,
       attrs='marker-end="%s"' % mk_y)
S.save(os.path.join(os.path.dirname(__file__), '../../data/notatka/fig/%s.svg' % FID))
print('ok')
