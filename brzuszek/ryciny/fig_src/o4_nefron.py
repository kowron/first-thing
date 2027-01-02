import math, os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from o4lib import *

FID = 'nefron'
H = 680
S = Svg(FID, H, 'Nefron i cewka zbiorcza na tle kory i rdzenia nerki: ciałko nerkowe, część główna, pętla Henlego, '
                'wstawka, cewka zbiorcza i przewód brodawkowy; przesączanie i wchłanianie zwrotne')

mk_u = S.marker('mu', 'yel', .72)      # mocz
mk_r = S.marker('mr', 'ven', .66)      # wchłanianie zwrotne
mk_a = S.marker('ma', 'art', .62)


def hleader(pts, **kw):
    S.path(polyline(pts), stroke='bg', sw=3, sop=.85)
    S.leader(pts, **kw)


TOP, BASE = 30, 222
TIP = (206, 500)
PL0, PR0 = (30, BASE), (356, BASE)

# ---------- tła: kora, słupy, piramida, promień rdzeniowy ----------
S.lingrad('kora', 0, 0, 0, 1, [(0, 'soft', 1), (1, 'soft', 1)])
S.lingrad('rdz', 0, 0, 0, 1, [(0, 'soft4', 1), (1, 'soft4', 1)])
S.lingrad('ray', 0, 0, 0, 1, [(0, 'soft4', 0), (.3, 'soft4', .85), (1, 'soft4', 1)])
S.lingrad('fadeB', 0, 0, 0, 1, [(0, 'bg', 0), (1, 'bg', 1)])
cortex_d = 'M8 %s C120 %s 260 %s 372 %s L372 560 L8 560 Z' % (f(TOP + 6), f(TOP - 4), f(TOP - 4), f(TOP + 6))
S.path(cortex_d, fill='soft')
S.path(cortex_d, fill='musc', fop=.12)
# piramida
pyr = 'M%s C%s %s %s %s %s %s C%s %s %s %s %s %s Z' % (
    P(PL0), f(70), f(330), f(150), f(470), f(TIP[0] - 12), f(TIP[1] - 8),
    f(TIP[0] - 4), f(TIP[1] + 4) if False else f(TIP[1] + 3), f(TIP[0] + 4), f(TIP[1] + 3), f(TIP[0] + 12), f(TIP[1] - 8))
pyr = ('M%s C70 330 150 470 %s %s Q%s %s %s %s C262 470 342 330 %s Z' %
       (P(PL0), f(TIP[0] - 13), f(TIP[1] - 8), f(TIP[0]), f(TIP[1] + 8), f(TIP[0] + 13), f(TIP[1] - 8), P(PR0)))
S.path(pyr, fill='soft4')
S.g(S.clip('pyr', pyr))
for k in range(-14, 15):
    x0 = 193 + k * 11.5
    S.path('M%s %s Q%s %s %s %s' % (f(x0), f(BASE), f(TIP[0] + (x0 - TIP[0]) * .35), f(380), f(TIP[0] + k * .5),
                                     f(TIP[1])), stroke='mix', sw=.9, sop=.16)
S.eg()
S.path(pyr, stroke='cc', sw=1.2, sop=.45)
# promień rdzeniowy (jaśniejszy pas w korze)
RAY_X0, RAY_X1 = 176, 284
S.path('M%s %s L%s %s L%s %s L%s %s Z' % (f(RAY_X0 + 6), f(70), f(RAY_X1 - 6), f(70), f(RAY_X1), f(BASE),
                                       f(RAY_X0), f(BASE)), fill='#' + S.id('ray'), fop=1)
# powierzchnia nerki (torebka) – górna krawędź
S.path('M8 %s C120 %s 260 %s 372 %s' % (f(TOP + 6), f(TOP - 4), f(TOP - 4), f(TOP + 6)), stroke='cc', sw=2)
# dolne wygaszenie słupów
S.rect(8, 520, 364, 40, fill='#' + S.id('fadeB'))

# ---------- naczynia ----------
# tętnica łukowata (na podstawie piramidy) i międzypłatowa (w słupie)
arc_c = cr_pts([(8, BASE + 2), (100, BASE), (200, BASE - 1), (300, BASE), (372, BASE + 2)], 10)
d, _, _ = tube(arc_c, 6.5)
S.path(d, fill='art', stroke='art', sw=.6)
S.path(polyline(arc_c), stroke='bg', sw=1.2, sop=.35)
il_c = cr_pts([(24, 520), (26, 400), (28, 300), (30, BASE + 2)], 10)
d, _, _ = tube(il_c, 6.5, 6)
S.path(d, fill='art', stroke='art', sw=.6)
# tętnica międzyzrazikowa
AX = 104
iz_c = cr_pts([(AX, BASE), (AX + 1, 150), (AX, 90), (AX - 2, 40)], 10)
d, _, _ = tube(iz_c, 5, 3)
S.path(d, fill='art', stroke='art', sw=.6)

# ciałko nerkowe
CX, CY, CR = 146, 120, 23
VP = (CX - 10, CY - 21)           # biegun naczyniowy (góra-lewo)
UP = (CX + 16, CY + 17)          # biegun kanalikowy (dół-prawo)
# naczynie doprowadzające (grubsze)
aff = cr_pts([(AX + 1, 92), (118, 92), (130, 96), (VP[0] - 1, VP[1] + 3)], 8)
d, _, _ = tube(aff, 5.2, 4.6)
S.path(d, fill='art', stroke='art', sw=.6)
# naczynie odprowadzające (cieńsze) -> sieć naczyń włosowatych
eff = cr_pts([(VP[0] + 6, VP[1] + 1), (VP[0] + 6, VP[1] - 12), (VP[0] - 2, VP[1] - 24), (120, 66)], 8)
d, _, _ = tube(eff, 3.6, 3.2)
S.path(d, fill='art', stroke='art', sw=.5)
# naczynia włosowate (delikatnie)
S.g('style="opacity:.5"')
for pts in ([(120, 66), (134, 58), (152, 60), (170, 82), (176, 110), (172, 128), (196, 128), (214, 140),
             (214, 176), (206, 200), (196, 214)],
            [(152, 60), (176, 48), (198, 42), (222, 76), (222, 120), (214, 140)],
            [(170, 82), (192, 104), (196, 128)],
            [(120, 66), (116, 104), (122, 160), (140, 170), (150, 186), (148, 204), (170, 214), (196, 214)],
            [(122, 160), (150, 150), (172, 128)],
            [(176, 110), (192, 104)], [(150, 186), (174, 196), (196, 214)]):
    S.path(smooth(pts), stroke='mix', sw=1.5)
S.eg()

# ---------- kanalik ----------
def ramp_widths(n_pts, seg_bounds, widths, ramp=5):
    """szerokość w każdym punkcie: odcinki o stałej szerokości z płynnymi przejściami."""
    w = []
    for i in range(n_pts):
        k = 0
        while k + 1 < len(seg_bounds) and i >= seg_bounds[k + 1]:
            k += 1
        cur = widths[k]
        # przejście do następnego odcinka
        if k + 1 < len(widths):
            d = seg_bounds[k + 1] - i
            if d < ramp:
                t = (ramp - d) / (2 * ramp)
                cur = cur + (widths[k + 1] - cur) * t
        if k > 0:
            d = i - seg_bounds[k]
            if d < ramp:
                t = .5 + d / (2 * ramp)
                cur = widths[k - 1] + (cur - widths[k - 1]) * t
        w.append(cur)
    return w


def tube_var(c, ws):
    n = len(c)
    Lp, Rp = [], []
    for i in range(n):
        a = c[max(0, i - 1)]
        b = c[min(n - 1, i + 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        ln = math.hypot(dx, dy) or 1
        nx, ny = -dy / ln, dx / ln
        Lp.append((c[i][0] + nx * ws[i] / 2, c[i][1] + ny * ws[i] / 2))
        Rp.append((c[i][0] - nx * ws[i] / 2, c[i][1] - ny * ws[i] / 2))
    return Lp, Rp


def draw_tubule(segments, nper=8, cap_start=False):
    """segments: lista (punkty kontrolne, szerokość, kolor, krycie). Jedna ciągła rurka."""
    ctrl, bounds = [], []
    for k, (pts, w, colr, op) in enumerate(segments):
        if k == 0:
            bounds.append(0)
            ctrl += pts
        else:
            bounds.append((len(ctrl) - 1) * nper)
            ctrl += pts[1:] if pts[0] == ctrl[-1] else pts
    c = cr_pts(ctrl, nper)
    bounds = [min(b, len(c) - 1) for b in bounds] + [len(c) - 1]
    ws = ramp_widths(len(c), bounds[:-1], [s[1] for s in segments])
    Lp, Rp = tube_var(c, ws)
    full = polyline(Lp + Rp[::-1]) + 'Z'
    S.path(full, fill='bg')
    for k, (pts, w, colr, op) in enumerate(segments):
        i0, i1 = bounds[k], bounds[k + 1]
        seg = polyline(Lp[i0:i1 + 1] + Rp[i0:i1 + 1][::-1]) + 'Z'
        S.path(seg, fill=colr, fop=op)
    # połysk wzdłuż osi
    S.path(polyline(offset_poly(c, 1.6)[::2]), stroke='bg', sw=1.2, sop=.5)
    S.path(polyline(Lp), stroke='cc', sw=1.35)
    S.path(polyline(Rp), stroke='cc', sw=1.35)
    return c, bounds


# 7. cewka zbiorcza z dopływem i 8. przewód brodawkowy
COL = ('yel', .42)
cb, _ = draw_tubule([([(278, 70), (278, 140), (277, BASE), (268, 286), (244, 338)], 8, *COL)])
S.circle(278, 70, 4, fill='bg', stroke='cc', sw=1.35)
S.circle(278, 70, 4, fill='yel', fop=.42)
cm, bm = draw_tubule([([(244, 48), (245, 110), (245, 180), (244, BASE), (242, 280), (236, 336)], 8.5, *COL),
                      ([(236, 336), (228, 390), (220, 440), (213, 470)], 11, *COL),
                      ([(213, 470), (209, 487), (TIP[0] + 1, TIP[1] + 1)], 12.5, *COL)])
# szew połączenia cewek
S.circle(237, 335, 5.4, fill='bg')
S.circle(237, 335, 5.4, fill='yel', fop=.42)

# nefron: 2 część główna (kręty, prosty), 4 część cienka, 5 część gruba, 6 wstawka
conv = [UP, (170, 142), (180, 138), (186, 148), (178, 159), (164, 162), (157, 174), (166, 185), (181, 181),
        (192, 172), (199, 182), (193, 196), (187, 206)]
strt = [(187, 206), (187, 245), (187, 280)]
thin = [(187, 280), (187, 340), (187, 404), (189, 426), (196, 434), (203, 426), (205, 404), (205, 336)]
thick = [(205, 336), (205, 280), (205, BASE), (206, 150), (207, 108), (201, 92), (186, 87), (172, 92), (164, 99)]
wst = [(164, 99), (159, 86), (166, 73), (181, 71), (190, 60), (204, 54), (217, 64), (229, 60), (236, 50),
       (244, 48)]
cn, bn = draw_tubule([(conv, 9, 'soft2', 1), (strt, 9, 'soft2', 1), (thin, 4.6, 'bg', 1), (thick, 8.6, 'teal', .26),
                      (wst, 7.6, 'mix', .22)], nper=8)

# ---------- ciałko nerkowe (szczegółowo) ----------
S.radgrad('glo', .38, .32, .75, [(0, 'art', .45), (1, 'art', .8)])
ang_vp = math.degrees(math.atan2(VP[1] - CY, VP[0] - CX))
ang_up = math.degrees(math.atan2(UP[1] - CY, UP[0] - CX))


def arcpts(a0, a1, r, n=40):
    return [(CX + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), CY + r * math.sin(math.radians(a0 + (a1 - a0) * i / n)))
            for i in range(n + 1)]


# światło torebki (przesącz)
S.circle(CX, CY, CR, fill='bg')
S.circle(CX, CY, CR, fill='yel', fop=.24)
# blaszka zewnętrzna: od bieguna kanalikowego do naczyniowego (z przerwami na bieguny)
outer = arcpts(ang_up + 22, ang_vp + 360 - 16, CR)
S.path(polyline(outer), stroke='cc', sw=1.9)
outer2 = arcpts(ang_vp + 16, ang_up - 22, CR)
S.path(polyline(outer2), stroke='cc', sw=1.9)
# kłębek: pętle naczyń włosowatych
loops = [(-4, -3, 6.6), (5, -6, 6.0), (8, 4, 6.2), (-1, 8, 6.0), (-9, 4, 5.6), (0, -1, 5.0), (-6, -10, 4.5)]
for dx, dy, r in loops:
    S.circle(CX + dx, CY + dy + 1, r + 1.2, fill='cc', fop=.55)
for dx, dy, r in loops:
    S.circle(CX + dx, CY + dy + 1, r, fill='#' + S.id('glo'))
    S.circle(CX + dx - r * .3, CY + dy + 1 - r * .3, r * .32, fill='bg', fop=.35)
# szypuła naczyniowa: doprowadzające i odprowadzające wchodzą na biegunie naczyniowym
vx, vy = VP
S.path(smooth([(vx - 7, vy - 4), (vx - 3, vy + 2), (CX - 6, CY - 6)]), stroke='art', sw=4.2)
S.path(smooth([(vx + 2, vy - 8), (vx + 3, vy + 1), (CX - 1, CY - 5)]), stroke='art', sw=3, sop=.9)
# przejście blaszki zewnętrznej w wewnętrzną na biegunie naczyniowym
for s_ in (-1, 1):
    a = math.radians(ang_vp + s_ * 16)
    p = (CX + CR * math.cos(a), CY + CR * math.sin(a))
    q = (CX + (CR - 7) * math.cos(a - s_ * .2), CY + (CR - 7) * math.sin(a - s_ * .2))
    S.path('M%s Q%s %s' % (P(p), P((p[0] + (vx - p[0]) * .6, p[1] + (vy - p[1]) * .6)), P(q)), stroke='cc', sw=1.3)

# ---------- strzałki: przesączanie ----------
for k, ang in enumerate((-10, 40, 95, 150, 215)):
    a = math.radians(ang)
    p0 = (CX + 13.5 * math.cos(a), CY + 1 + 13.5 * math.sin(a))
    p1 = (CX + 21.5 * math.cos(a), CY + 1 + 21.5 * math.sin(a))
    S.path('M%s L%s' % (P(p0), P(p1)), stroke='yel', sw=1.9, attrs='marker-end="%s"' % mk_u)
# przesącz wpływa do części głównej
S.path(smooth(cn[2:12]), stroke='yel', sw=1.8, attrs='marker-end="%s"' % mk_u)
# mocz w cewce zbiorczej
for i0, i1 in ((6, 22), (26, 40), (44, 62), (66, 84)):
    S.path(smooth(cm[i0:i1 + 1:3]), stroke='yel', sw=2.1, attrs='marker-end="%s"' % mk_u)

# ---------- strzałki: wchłanianie zwrotne (z kanalika do krwi) ----------
REAB = []


def near(pt):
    return min(range(len(cn)), key=lambda i: (cn[i][0] - pt[0]) ** 2 + (cn[i][1] - pt[1]) ** 2)


for target, outward in (((157, 174), (-1, 0)), ((199, 182), (1, 0)), ((186, 148), (1, 0)), ((187, 246), (-1, 0)),
                        ((187, 352), (-1, 0)), ((205, 300), (1, 0)), ((206, 170), (1, 0)), ((190, 60), (0, -1))):
    i = near(target)
    x, y = cn[i]
    a_, b_ = cn[max(0, i - 1)], cn[min(len(cn) - 1, i + 1)]
    ang = math.atan2(b_[1] - a_[1], b_[0] - a_[0])
    nx, ny = -math.sin(ang), math.cos(ang)
    if nx * outward[0] + ny * outward[1] < 0:
        nx, ny = -nx, -ny
    p0 = (x + nx * 5.5, y + ny * 5.5)
    p1 = (x + nx * 17, y + ny * 17)
    S.path('M%s L%s' % (P(p0), P(p1)), stroke='bg', sw=4.2, sop=.8)
    S.path('M%s L%s' % (P(p0), P(p1)), stroke='ven', sw=2.1, attrs='marker-end="%s"' % mk_r)
    REAB.append((p0, p1))

# ---------- kielich nerkowy ----------
tx, ty = TIP
cal_o = smooth([(tx - 50, ty - 34), (tx - 44, ty + 6), (tx - 22, ty + 28), (tx, ty + 32), (tx + 22, ty + 28),
                (tx + 44, ty + 6), (tx + 50, ty - 34)])
cal_i = smooth([(tx - 42, ty - 36), (tx - 37, ty + 2), (tx - 19, ty + 21), (tx, ty + 25), (tx + 19, ty + 21),
                (tx + 37, ty + 2), (tx + 42, ty - 36)])
inner_pts = [(tx - 42, ty - 36), (tx - 37, ty + 2), (tx - 19, ty + 21), (tx, ty + 25), (tx + 19, ty + 21),
             (tx + 37, ty + 2), (tx + 42, ty - 36)]
S.path(smooth(inner_pts) + ' L%s %s Q%s %s %s %s Z' % (f(tx + 13), f(ty - 8), f(tx), f(ty + 8), f(tx - 13),
                                                         f(ty - 8)), fill='yel', fop=.16)
wall = smooth([(tx - 50, ty - 34), (tx - 44, ty + 6), (tx - 22, ty + 28), (tx, ty + 32), (tx + 22, ty + 28),
               (tx + 44, ty + 6), (tx + 50, ty - 34)]) + ' L' + smooth(inner_pts[::-1])[1:] + 'Z'
S.path(wall, fill='soft')
S.path(wall, fill='yel', fop=.22)
S.path(cal_o, stroke='cc', sw=1.7)
S.path(cal_i, stroke='cc', sw=1.1, sop=.7)
# krople moczu z otworu brodawkowego
for (x, y, r) in ((tx, ty + 11, 2.5), (tx + 1, ty + 19, 2.0)):
    S.path('M%s %s Q%s %s %s %s Q%s %s %s %s' % (f(x), f(y - r * 1.9), f(x + r), f(y - r * .2), f(x), f(y + r),
                                               f(x - r), f(y - r * .2), f(x), f(y - r * 1.9)), fill='yel', fop=.9)
# pole sitowe – drobne otworki na szczycie brodawki
for dx in (-8, -4, 4, 8):
    S.circle(tx + dx, ty - 5 + abs(dx) * -.5, .9, fill='cc', fop=.6)

# ---------- numery części ----------
NUMS = [('1', (120, 146)), ('2', (138, 196)), ('3', (168, 270)), ('4', (172, 404)), ('5', (221, 252)),
        ('6', (226, 38)), ('7', (261, 196)), ('8', (196, 458))]
for n, (x, y) in NUMS:
    S.num(x, y, n, r=7.4, fill='hi', size=11.5)

# ---------- opisy ----------
S.text(364, 58, 'kora', size=13, weight=700, anchor='end', op=.75)
S.text(364, 250, 'rdzeń', size=13, weight=700, anchor='end', op=.75)
S.text(364, 264, 'piramida', size=11.5, weight=500, anchor='end', op=.7)

LX = 10
S.label(LX, 48, ['naczynie', 'odprowadzające'])
hleader([(LX + 92, 52), (119, 64)])
S.label(LX, 86, ['naczynie', 'doprowadzające'])
hleader([(LX + 92, 90), (116, 92)])
S.label(LX, 128, ['przesączanie'], ['w kłębku powstaje', 'mocz pierwotny', '(bez białka)'])
hleader([(LX + 80, 124), (131, 122)])
S.label(LX, 198, ['tętnica', 'międzyzrazikowa'])
hleader([(LX + 96, 194), (AX - 2, 194)])
S.label(36, 244, ['tętnica łukowata'], ['na podstawie piramidy'])
hleader([(60, 232), (60, BASE + 2)])
S.label(36, 300, ['tętnica', 'międzypłatowa'], ['w słupie nerkowym'])
hleader([(34, 296), (28, 296)])
rp0, rp1 = REAB[4]
S.label(36, 372, ['wchłanianie', 'zwrotne'], ['woda, cukier,', 'jony sodu, potasu', 'i chloru'])
hleader([(124, 368), (rp1[0] - 2, rp1[1] + 1)])

RXc = 292
S.label(RXc, 114, ['promień', 'rdzeniowy'])
hleader([(RXc - 4, 110), (262, 128)])
S.label(RXc, 412, ['brodawka', 'nerkowa'])
hleader([(RXc - 4, 408), (224, 470)])
S.label(RXc, 458, ['otwór', 'brodawkowy'], ['na polu sitowym'])
hleader([(RXc - 4, 454), (TIP[0] + 6, TIP[1] - 3)])
S.label(RXc, 516, ['kielich', 'nerkowy'])
hleader([(RXc - 4, 512), (TIP[0] + 47, TIP[1] - 2)])

# ---------- legenda ----------
LY = 560
S.path('M8 %s L372 %s' % (f(LY - 14), f(LY - 14)), stroke='cc', sw=1, sop=.2)
rows1 = [('1', 'ciałko nerkowe', None), ('2', 'część główna – odcinek kręty', ('soft2', 1)),
         ('3', 'część główna – odcinek prosty', ('soft2', 1)), ('4', 'część cienka pętli Henlego', ('bg', 1)),
         ('5', 'część gruba pętli Henlego', ('teal', .26)), ('6', 'wstawka', ('mix', .22))]
S.text(8, LY, [('nefron', 12.5, 700, .75)])
for i, (n, name, sub) in enumerate(rows1):
    y = LY + 16 + i * 16 + (13 if i else 0)
    S.num(16, y - 4, n, r=6.6, fill='hi', size=11.5)
    if sub:
        S.rect(27, y - 8, 14, 8, rx=4, fill='bg', stroke='cc', sw=1)
        S.rect(27, y - 8, 14, 8, rx=4, fill=sub[0], fop=sub[1])
    else:
        S.circle(34, y - 4, 4.5, fill='yel', fop=.3, stroke='cc', sw=1)
        S.circle(34, y - 4, 2.4, fill='art', fop=.8)
        S.text(46, y + 13, [('kłębek i torebka kłębka', 11.5, 500, .8)])
    S.text(46, y, [(name, 12, 650)])
S.text(222, LY, [('cewka zbiorcza', 12.5, 700, .75)])
for i, (n, name) in enumerate([('7', 'cewka zbiorcza'), ('8', 'przewód brodawkowy')]):
    y = LY + 16 + i * 16
    S.num(230, y - 4, n, r=6.6, fill='hi', size=11.5)
    S.rect(241, y - 8, 14, 8, rx=4, fill='bg', stroke='cc', sw=1)
    S.rect(241, y - 8, 14, 8, rx=4, fill='yel', fop=.42)
    S.text(260, y, [(name, 12, 650)])
# strzałki – klucz
ky = LY + 62
S.path('M224 %s L250 %s' % (f(ky - 4), f(ky - 4)), stroke='yel', sw=2, attrs='marker-end="%s"' % mk_u)
S.text(256, ky, [('przesącz, mocz', 12, 600)])
S.path('M224 %s L250 %s' % (f(ky + 14), f(ky + 14)), stroke='ven', sw=2, attrs='marker-end="%s"' % mk_r)
S.text(256, ky + 18, [('wchłanianie', 12, 600)])
S.text(256, ky + 32, [('zwrotne', 12, 600)])

S.save(os.path.join(os.path.dirname(__file__), '../../data/notatka/fig/%s.svg' % FID))
print('ok')
