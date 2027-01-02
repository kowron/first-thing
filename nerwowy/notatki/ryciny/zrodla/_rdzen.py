# Rdzeń kręgowy: przekrój szyjny (połowa; x w bok, y do przodu; jednostka umowna: pół szerokości = 173) i bryła odcinka z przekrojem na górze.
from _wspolne import *

OBW = [(0, 30), (2.2, 60), (4, 92), (16, 106), (55, 101), (105, 82), (148, 46), (171, 0), (164, -50), (139, -85), (106, -104), (84, -109), (73, -103), (66, -113), (52, -123), (40, -124), (31, -118), (22, -124), (10, -124), (0, -113)]
SZARA = [(0, 14), (14, 10), (26, 18), (27, 44), (38, 62), (74, 68), (104, 63), (120, 36), (116, 4), (96, -10), (72, -20), (62, -38), (70, -59), (84, -86), (79, -96), (66, -86), (47, -57), (34, -33), (19, -17), (0, -13)]
X_POLE, X_BT, X_PT = 88, 73, 31                     # pole korzeniowe przednie, bruzda boczna tylna, bruzda pośrednia tylna


def caly(pol):
    """Połowa zarysu → cały wielokąt (punkty)."""
    return pol + [(-x, y) for x, y in pol[::-1] if abs(x) > .01]


class Odcinek:
    """Odcinek rdzenia: przekrój na górze i ściana zwrócona do widza. tyl=True – widok od tyłu."""
    def __init__(s, S, cx, yt, k, tilt, L, tyl, nazwa):
        s.S, s.cx, s.yt, s.k, s.tilt, s.L, s.tyl, s.n = S, cx, yt, k, tilt, L, tyl, nazwa
        s.zn = -1 if tyl else 1                       # co jest bliżej widza (dół rysunku): przód albo tył
        g = cr_pts(caly(OBW), 6, True); s.obw = [s.g(p) for p in g]
        s.bok = sorted([p for p in g if p[1] * s.zn > -2 or abs(p[0]) > 165], key=lambda p: p[0])

    def g(s, p):
        """punkt przekroju → rysunek (powierzchnia górna)"""
        return (s.cx + p[0] * s.k, s.yt + p[1] * s.zn * s.k * s.tilt)

    def prof(s, x):
        """najbliższy widzowi brzeg przekroju w danym x (jednostki przekroju) → y na rysunku"""
        if not hasattr(s, '_pf'):
            c = cr_pts(OBW, 8); m = max(range(len(c)), key=lambda i: c[i][0]); s.xm = c[m][0]
            b = c[m:] if s.tyl else c[:m + 1]; s._pf = sorted((p[0], p[1]) for p in b if s.tyl or p[1] > 75 or p[0] > 60)
        x = min(abs(x), s.xm); P_ = s._pf
        for (x0, y0), (x1, y1) in zip(P_, P_[1:]):
            if x0 <= x <= x1:
                y = y0 + (y1 - y0) * (x - x0) / max(1e-6, x1 - x0); break
        else:
            y = P_[0][1] if x < P_[0][0] else P_[-1][1]
        return s.yt + y * s.zn * s.k * s.tilt

    def na(s, x, h):
        """punkt na ścianie: x w jednostkach przekroju, h – w dół od krawędzi (odcinek lekko grubszy w środku)"""
        w = 1 if s.L < 30 else 1 + .03 * math.sin(math.pi * min(1, max(0, h / s.L))) + .006 * math.sin(h / 11)
        return (s.cx + x * s.k * w, s.prof(x) + h)

    def sciana(s):
        s.prof(0); n = 60; xs = [-s.xm * math.cos(math.pi * i / n) for i in range(n + 1)]
        return [s.na(x, 0) for x in xs], [s.na(x, s.L) for x in xs]

    def rysuj(s, pola):
        """pola: [(x0, x1, podkład, barwa, krycie)] – pasma ściany (połowa; odbijane)."""
        S, n = s.S, s.n; gora, dol = s.sciana(); hh = [s.L * i / 8 for i in range(9)]; X = s.xm
        d = kr(gora[::2]) + 'L' + kr([s.na(X, h) for h in hh])[1:] + 'L' + kr(dol[::-1][::2])[1:] + 'L' + kr([s.na(-X, h) for h in hh[::-1]])[1:] + 'Z'
        S.ks(n + 'w', d)
        S.uz(n + 'w', tr=(2.4, 3), fill='cc', fop=.10); S.uz(n + 'w', fill='bg')
        S.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id(n + 'cw'), S.id(n + 'w')))
        S.g('clip-path="url(#%s)"' % S.id(n + 'cw'))
        Y0, Y1 = s.yt - 40, s.yt + s.L + 60; HH = [-50] + hh + [s.L + 40]
        for x0, x1, pod, bar, op in pola:
            for z in (1, -1):
                q = kr([(s.na(z * x0, h)[0] - z * .2, s.yt + h) for h in HH]) + 'L' + kr([(s.na(z * x1, h)[0] + z * .2, s.yt + h) for h in HH[::-1]])[1:] + 'Z'
                S.path(q, fill=pod); S.path(q, fill=bar, fop=op)
        # światło na walcu: jaśniej z lewej, ciepły cień z prawej
        x0, x1 = s.cx - X * s.k, s.cx + X * s.k; r_ = lambda nm, st: S.rect(x0 - 4, Y0, x1 - x0 + 8, Y1 - Y0, fill=S.lingrad(n + nm, x0, 0, x1, 0, st, units='userSpaceOnUse'))
        r_('sa', [(0, 'musc', .42), (.13, 'musc', .10), (.25, 'musc', 0), (.62, 'musc', 0), (.85, 'musc', .30), (1, 'musc', .55)])
        r_('sb', [(0, 'cc', .10), (.12, 'bg', .10), (.27, 'bg', .5), (.46, 'bg', .05), (.8, 'cc', .03), (1, 'cc', .18)])
        S.path(kr([(x, y + 2.6) for x, y in gora[::3]]), stroke='cc', sw=5, sop=.07); S.path(kr([(x, y + 1.6) for x, y in gora[::3]]), stroke='cc', sw=2.4, sop=.08)
        r = random.Random(5); L_ = ''
        for i in range(54):
            x = r.uniform(-165, 165); h = r.uniform(5, s.L - 24); q = s.na(x, h); l = r.uniform(9, 24)
            L_ += 'M%s %sq%s %s %s %s' % (f1(q[0]), f1(q[1]), f1(r.uniform(-.6, .6)), f1(l / 2), f1(r.uniform(-.4, .4)), f1(l))
        S.path(L_, stroke='musc', sw=.7, sop=.3)
        S.eg()

    def rowek(s, x, w, glab=.8, szer=5):
        """podłużna bruzda na ścianie"""
        S = s.S; c = [s.na(x, s.L * i / 6) for i in range(7)]
        S.path(kr([(px - w * .8 - .6, py) for px, py in c]), stroke='cc', sw=szer * .8, sop=.09); S.path(kr([(px - w * .5, py) for px, py in c]), stroke='cc', sw=szer * .4, sop=.12)
        S.path(kr([(px + w * .7 + .5, py) for px, py in c]), stroke='bg', sw=1.3, sop=.6)
        S.path(kr(c), stroke='cc', sw=w, sop=glab, cap='butt')

    def wierzch(s, pola, szara=('soft4', 'mix', .42), kontur=1.7):
        """przekrój: istota biała z polami, istota szara, kanał"""
        S, n = s.S, s.n; O = Polygon(s.obw).buffer(0); d = gd(O, .06)
        S.ks(n + 'o', d); S.uz(n + 'o', fill='bg')
        for k_, (pts, pod, bar, op) in enumerate(pola):
            for z in (1, -1):
                q = Polygon([s.g((z * x, y)) for x, y in pts]).buffer(.15).intersection(O); dd = gd(q, .08)
                S.path(dd, fill=pod); S.path(dd, fill=bar, fop=op)
        S.uz(n + 'o', fill=S.radgrad(n + 'og', .3, .25, .9, [(0, 'bg', .55), (.5, 'bg', .25), (1, 'cc', .05)]))
        # promieniste beleczki w istocie białej
        r = random.Random(7); L_ = ''; G = Polygon(cr_pts([s.g(p) for p in caly(SZARA)], 6, True)).buffer(0)
        for i in range(64):
            a = i / 64 * 2 * math.pi + r.uniform(-.03, .03); p0 = (160 * math.cos(a), 112 * math.sin(a)); f_ = r.uniform(.72, .86)
            if abs(p0[0]) < 20:
                continue
            l = LineString([s.g((p0[0] * f_, p0[1] * f_)), s.g((p0[0] * .98, p0[1] * .98))]).intersection(O.buffer(-.6)).difference(G.buffer(.8))
            if l.geom_type == 'LineString' and l.length > 1:
                (x0, y0), (x1, y1) = l.coords[0], l.coords[-1]; L_ += 'M%s %sL%s %s' % (f1(x0), f1(y0), f1(x1), f1(y1))
        S.path(L_, stroke='cc', sw=.55, sop=.22)
        pod, bar, op = szara; dg = kr([s.g(p) for p in caly(SZARA)], True)
        S.path(dg, fill='bg'); S.path(dg, fill=pod); S.path(dg, fill=bar, fop=op); S.path(dg, stroke='cc', sw=.9, sop=.75)
        kropki(S, G.buffer(-.8), 46, .42, 'cc', .4, seed=4)
        x, y = s.g((0, 0)); S.ellipse(x, y, 1.5, .9, fill='cc', fop=.85)
        # przegroda pośrodkowa tylna
        S.path('M%s %sL%s %s' % tuple(f1(v) for v in s.g((0, -15)) + s.g((0, -112))), stroke='cc', sw=.8, sop=.55)
        S.uz(n + 'o', stroke='cc', sw=kontur)


def nici(S, zrodla, wezel, koniec, nr, w=1.5, w2=4.6, zwoj=None, kolor=('soft3', 'yel', .10)):
    """Nici korzeniowe: od punktów na rdzeniu zbiegają się w dół i w bok do węzła, dalej korzeń jako rurka. zwoj – (x, y, a, b, obrót)."""
    pod, bar, op = kolor; L = []; m = len(zrodla)
    kx, ky = koniec[0] - wezel[0], koniec[1] - wezel[1]; l = math.hypot(kx, ky); kx, ky = kx / l, ky / l
    for i, q in enumerate(zrodla):
        t = (i / max(1, m - 1) - .5) * (w2 - w * .6); e = (wezel[0] + kx * 5 - ky * t * (1 if kx > 0 else -1), wezel[1] + ky * 5 + kx * t * (1 if kx > 0 else -1)); dx = e[0] - q[0]
        L.append('M%s %sC%s %s %s %s %s %s' % tuple(f1(v) for v in (*q, q[0] + dx * .45, q[1] + (e[1] - q[1]) * .30, e[0] - kx * abs(dx) * .42, e[1] - ky * abs(dx) * .42, *e)))
    d = ''.join(L); S.ks('n%d' % nr, d)
    S.uz('n%d' % nr, tr=(.9, 1.8), stroke='cc', sw=3.2, sop=.09)
    c = cr_pts([wezel, ((wezel[0] + koniec[0]) / 2, (wezel[1] + koniec[1]) / 2 - .5), koniec], 10)
    naczynie_(S, c, w2, pod, bar, op)
    S.uz('n%d' % nr, stroke='cc', sw=w + 1.2); S.uz('n%d' % nr, stroke=pod, sw=w); S.uz('n%d' % nr, tr=(-.2, -.25), stroke='bg', sw=w * .45, sop=.7)
    if zwoj:
        zwoj_(S, nr, *zwoj)


def zwoj_(S, nr, x, y, a, b, r):
    """zwój rdzeniowy: wrzecionowate zgrubienie korzenia"""
    d = kr([(x + u * math.cos(math.radians(r)) - v * math.sin(math.radians(r)), y + u * math.sin(math.radians(r)) + v * math.cos(math.radians(r))) for u, v in ((-a, 0), (-a * .72, -b * .72), (-a * .1, -b), (a * .62, -b * .78), (a, 0), (a * .66, b * .8), (0, b), (-a * .7, b * .7))], True)
    S.path(d, fill='cc', fop=.13, attrs='transform="translate(.9 1.5)"'); S.path(d, fill='bg'); S.path(d, fill='soft3')
    S.path(d, fill=S.radgrad('zw%d' % nr, .34, .25, .85, [(0, 'bg', .55), (.4, 'yel', .14), (1, 'yel', .55)]), stroke='cc', sw=1.3)


def naczynie_(S, c, w, pod, bar, op):
    d = kr(c[::4] + [c[-1]]); S.path(d, stroke='cc', sw=w + 2, cap='butt'); S.path(d, stroke=pod, sw=w, cap='butt'); S.path(d, stroke=bar, sw=w, sop=op, cap='butt')
    S.path(kr(offset_poly(c, -w * .2)[::4]), stroke='bg', sw=w * .28, sop=.75, cap='butt')
    (x0, y0), (x1, y1) = c[-3], c[-1]; S.ellipse(x1, y1, w * .28, w / 2 + .5, fill='soft3', stroke='cc', sw=1, rot=math.degrees(math.atan2(y1 - y0, x1 - x0)))
