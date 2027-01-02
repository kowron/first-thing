# -*- coding: utf-8 -*-
"""Ściana macicy: A) przebieg pęczków mięśnia macicznego (dwie spirale + mięśniówka wtórna), B) przekroje poprzeczne trzonu i szyjki."""
import sys, math, random
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc')
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/src')
from ryclib import *
from _P1_wspolne import zapis
from shapely.ops import unary_union

BEZ = '--bryla' in sys.argv
rnd = random.Random(3)
S = Svg('macica-sciana', 806, 'Ściana macicy: przebieg pęczków mięśniowych w trzonie i szyjce oraz przekroje poprzeczne z trzema warstwami ściany.')

# ------------------------------------------------------------------ sylwetka (ta sama co w rycinie macica-czesci)
PR = [(0, 0), (.75, .07), (1.42, .32), (1.88, .74), (2.03, 1.2), (1.95, 1.8), (1.72, 2.5), (1.4, 3.2), (1.12, 3.85), (.98, 4.5),
      (1.0, 5.1), (1.06, 5.8), (1.06, 6.4), (1.02, 6.9), (.84, 7.3), (.45, 7.52), (0, 7.5)]
OBR = PR + [(-x * .99, y) for x, y in PR[::-1] if abs(x) > .001]
K, CX, Y0 = 41.0, 138, 74


def U(x, y):
    return (CX + x * K, Y0 + y * K)


def Us(pts):
    return [U(x, y) for x, y in pts]


prawy = cr_pts(PR, 14)


def Rw(y):
    """pół szerokości sylwetki (jedn.) na wysokości y"""
    best = 0
    for (x0, y0), (x1, y1) in zip(prawy, prawy[1:]):
        if (y0 - y) * (y1 - y) <= 0 and y1 != y0:
            best = max(best, x0 + (x1 - x0) * (y - y0) / (y1 - y0))
    return best


obr = Us(OBR)
dm = smooth(obr, True)
pm = Polygon(cr_pts(obr, 8, True)).buffer(0)


def D(g, tol=.2):
    return geom_d(g, tol)


# ------------------------------------------------------------------ jajowody i więzadła obłe (za trzonem)
def rurka_j(s):
    os_ = cr_pts(Us([(1.45 * s, .95), (1.95 * s, .83), (2.35 * s, .68), (2.75 * s, .7), (3.0 * s, .8)]), 12)
    d, L, R = tube(os_, 18, 15)
    S.path(d, fill='cc', fop=.1, attrs='transform="translate(1.8 2.6)"')
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.3)
    kol = 'musc' if s < 0 else 'mix'
    Sx = arclen(os_)
    q = 6
    paski = ''
    while q < Sx[-1] - 3:
        i = next(k for k, v in enumerate(Sx) if v >= q)
        a, b = L[i], R[i]
        mx, my = point_at(os_, min(Sx[-1], q + 4.2 * s * 0 + 3.5))
        paski += 'M%s %sQ%s %s %s %s' % (f(a[0]), f(a[1]), f(mx), f(my), f(b[0]), f(b[1]))
        q += 6.4
    S.path(paski, stroke=kol, sw=3.1, sop=.9)
    S.path(d, stroke='cc', sw=1.8)
    ex, ey = os_[-1]
    S.ellipse(ex, ey, 3.6, 7.6, fill='soft', stroke='cc', sw=1.4, rot=18 * s)
    S.ellipse(ex, ey, 1.3, 2.8, fill='cc', fop=.75, rot=18 * s)


def wiez(s):
    os_ = cr_pts(Us([(1.6 * s, 1.55), (2.15 * s, 1.95), (2.5 * s, 2.6), (2.75 * s, 3.35)]), 12)
    d, L, R = tube(os_, 9, 7)
    S.path(d, fill='bg')
    S.path(d, fill='bone')
    S.path(d, fill='musc', fop=.18)
    for k in (-2, .6):
        S.path(polyline(offset_poly(os_, k)), stroke='cc', sw=.8, sop=.4)
    S.path(d, stroke='cc', sw=1.3)


for s in (-1, 1):
    wiez(s)
    rurka_j(s)

# ------------------------------------------------------------------ powierzchnia mięśnia
S.path(dm, fill='cc', fop=.13, attrs='transform="translate(2.4 3.6)"')
S.path(dm, fill='bg')
S.path(dm, fill='soft')
S.path(dm, fill='musc', fop=.2)


def alfa(y):
    """nachylenie pęczków względem poziomu: trzon 45° (kąt skrzyżowania 90°), szyjka prawie okrężnie"""
    if y < 2.6:
        return 45.0
    if y < 5.2:
        return 45 - (y - 2.6) / 2.6 * 39
    return max(3.5, 6 - (y - 5.2) * 3)


def helisa(y_srodek):
    """krzywa na powierzchni obrotowej: x = R(y) sin φ, dy/dφ = R(y) tg α; prowadzona od linii pośrodkowej w obie strony"""
    n = 30
    dphi = math.pi / 2 / n
    pol = []
    for kier in (-1, 1):
        y, cz = y_srodek, []
        for i in range(n + 1):
            phi = kier * i * dphi
            yc = min(7.45, max(.12, y))
            cz.append((Rw(yc) * math.sin(phi), y))
            y += kier * max(Rw(yc), .75) * math.tan(math.radians(alfa(yc))) * dphi
        pol.append(cz)
    return pol[0][::-1] + pol[1][1:]


A = []
y = -.95
while y < 7.7:
    q = [U(x, yy) for x, yy in helisa(y)]
    g = LineString(q).intersection(pm.buffer(-1.2))
    for c in (g.geoms if hasattr(g, 'geoms') else [g]):
        if not c.is_empty and c.length > 12:
            A.append(list(c.coords))
    y += .72 if y < 3.2 else (.55 if y < 4.6 else .36)
# układ z jajowodu lewego – zwierciadlany
B = [[(2 * CX - x, y_) for x, y_ in c] for c in A]


def pek(pts, kol, w=5.2):
    d = polyline(LineString(pts).simplify(.55).coords)
    S.path(d, stroke='cc', sw=w + 1.3, sop=.5, cap='butt')
    S.path(d, stroke=kol, sw=w, cap='butt')
    S.path(d, stroke='bg', sw=1.3, sop=.45, cap='butt', attrs='transform="translate(-.7 -1)"')


S.add('<g %s>' % S.clip('pow', dm))
for p in A:
    pek(p, 'musc')
for p in B:
    pek(p, 'mix')
# przeplot: w co drugim skrzyżowaniu pęczek pierwszego układu idzie górą
for i, a in enumerate(A):
    la = LineString(a)
    for j, b in enumerate(B):
        if (i + j) % 2:
            continue
        x = la.intersection(LineString(b))
        for q in (x.geoms if hasattr(x, 'geoms') else [x]):
            if q.is_empty or q.geom_type != 'Point' or q.y > Y0 + 4.4 * K:
                continue
            s = la.project(q)
            seg = [la.interpolate(max(0, min(la.length, s + t))).coords[0] for t in (-6.5, -3, 0, 3, 6.5)]
            pek(seg, 'musc')
# oczka sieci: naczynia do błony śluzowej
linie = unary_union([LineString(p) for p in A + B])
oczka = []
q = random.Random(12)
for _ in range(4000):
    x, y = q.uniform(CX + 6, CX + 68), q.uniform(Y0 + 34, Y0 + 3.2 * K)
    pt_ = Point(x, y)
    if not (CX + 14 < x < CX + 60 and y < Y0 + 70) and pm.buffer(-9).contains(pt_) and linie.distance(pt_) > 6.4 and all(math.hypot(x - a, y - b) > 40 for a, b in oczka):
        oczka.append((x, y))
        oczka.append((2 * CX - x, y))
    if len(oczka) >= 8:
        break
for x, y in oczka:
    S.circle(x, y, 3.9, fill='art', stroke='cc', sw=1)
    S.circle(x, y, 1.5, fill='bg', fop=.75)
S.eg()
# światło na bryle
S.path(dm, fill=S.radgrad('sw', .3, .18, .85, [(0, 'bg', .42), (.35, 'bg', .08), (.65, 'cc', 0), (1, 'cc', .3)]))
S.path(dm, stroke='cc', sw=2.1)

# ------------------------------------------------------------------ omacicze – pozostawione na dnie, brzeg odwinięty
brzeg = cr_pts([(CX - 100, Y0 + 38), (CX - 70, Y0 + 26), (CX - 46, Y0 + 20), (CX - 22, Y0 + 26), (CX + 8, Y0 + 20), (CX + 34, Y0 + 29), (CX + 62, Y0 + 26), (CX + 100, Y0 + 40)], 8)
sur = pm.intersection(Polygon([(CX - 100, Y0 - 10), (CX + 100, Y0 - 10)] + brzeg[::-1]).buffer(0))
ds = D(sur, .25)
S.path(ds, fill='cc', fop=.18, attrs='transform="translate(1 4)"')
S.path(ds, fill='bg')
S.path(ds, fill='teal', fop=.62)
S.path(ds, stroke='cc', sw=1.4)
S.path(smooth([(CX - 56, Y0 + 14), (CX - 34, Y0 + 6), (CX - 6, Y0 + 3.5), (CX + 24, Y0 + 7)]), stroke='bg', sw=3.2, sop=.75)

# poziomy przekrojów
for yk, lit in ((2.25, 'a'), (5.75, 'b')):
    w = Rw(yk)
    x0, x1 = U(-w, yk)[0] - 17, U(w, yk)[0] + 6
    y = U(0, yk)[1]
    S.path('M%s %sH%s' % (f(x0), f(y), f(x1)), stroke='bg', sw=4, sop=.9, cap='butt')
    S.path('M%s %sH%s' % (f(x0), f(y), f(x1)), stroke='cc', sw=1.5, dash='6 4', cap='butt')
    if not BEZ:
        S.num(x0 - 8, y, lit, r=8.5, fill='hi', size=12.5)

# ------------------------------------------------------------------ wstawka: mięśniówka wtórna
IX, IY, IK = 318, 280, 14.5
S.rect(262, 250, 112, 170, rx=8, fill='soft', fop=.35, stroke='cc', sw=1, sop=.3)
obr2 = [(IX + x * IK, IY + y * IK) for x, y in OBR]
d2 = smooth(obr2, True)
S.path(d2, fill='bg')
S.path(d2, fill='soft')
S.path(d2, fill='musc', fop=.2)


def I(x, y):
    return (IX + x * IK, IY + y * IK)


WIEZ = []
for s_ in (-1, 1):
    WIEZ.append(([I(1.3 * s_, .85), I(2.2 * s_, .55), I(3.2 * s_, .7)], 'soft'))       # jajowód
    WIEZ.append(([I(1.75 * s_, 1.45), I(2.6 * s_, 2.25), I(3.1 * s_, 3.4)], 'bone'))  # więzadło obłe
    WIEZ.append(([I(1.0 * s_, 5.1), I(2.0 * s_, 5.35), I(3.0 * s_, 6.0)], 'bone'))   # od strony szyjki
for pts, kol in WIEZ:
    S.path(smooth(pts), stroke='cc', sw=4.8)
    S.path(smooth(pts), stroke=kol, sw=2.9)
S.path(d2, stroke='cc', sw=1.6)
S.add('<g %s>' % S.clip('pow2', d2))
for s_ in (-1, 1):
    def X(x, y):
        return I(x * s_, y)

    pel, przer = '', ''
    for baza, konce in ((X(1.8, 1.45), [(.2, -.1, .9, .6), (-.3, .55, .7, .8), (-.55, 1.25, .7, 1.25), (-.55, 2.05, .75, 1.7), (-.3, 2.85, .9, 2.1),
                                         (.15, 3.55, 1.05, 2.5), (.6, 4.0, 1.25, 2.6)]),
                        (X(1.05, 5.1), [(.1, 3.9, .7, 4.4), (-.3, 4.6, .5, 4.75), (-.4, 5.4, .4, 5.2), (-.2, 6.3, .5, 5.7), (.3, 6.9, .8, 6.1)])):
        for ex, ey, cx_, cy_ in konce:
            p = bez_pts(baza, X(cx_, cy_), X(cx_, cy_), X(ex, ey), 16)
            pel += polyline(p[:12])
            przer += polyline(p[11:])
    S.path(pel, stroke='musc', sw=1.7)
    S.path(przer, stroke='musc', sw=1.3, dash='2 2.4', cap='butt')
S.eg()

# =====================================================================  B. PRZEKROJE POPRZECZNE
S.path('M10 %sH370' % f(432), stroke='cc', sw=1, sop=.25)


def elipsa(cx, cy, rx, ry_g, ry_d, n=90, p=2.0):
    """owal o innej wypukłości przodu (góra) i tyłu (dół)"""
    out = []
    for i in range(n):
        t = i / n * 2 * math.pi
        c, s_ = math.cos(t), math.sin(t)
        ry = ry_d if s_ > 0 else ry_g
        out.append((cx + rx * math.copysign(abs(c) ** (2 / p), c), cy + ry * math.copysign(abs(s_) ** (2 / p), s_)))
    return Polygon(out).buffer(0)


def pier(g, kol, fop=None, stroke=None, sw=1.2, sop=None):
    S.path(D(g, .2), fill=kol, fop=fop, stroke=stroke, sw=sw, sop=sop)


def luki(obszar, srodek, n, dl=(9, 17), seed=1, kol='cc', sw=1.0, op=.35, jitter=.5):
    """krótkie pęczki biegnące dookoła środka (dla przecięcia warstw)"""
    q = random.Random(seed)
    cx, cy = srodek
    mnx, mny, mxx, mxy = obszar.bounds
    out, P_ = '', []
    for _ in range(n * 40):
        if len(P_) >= n:
            break
        x, y = q.uniform(mnx, mxx), q.uniform(mny, mxy)
        if not obszar.contains(Point(x, y)) or any(math.hypot(x - a, y - b) < 5.4 for a, b in P_):
            continue
        P_.append((x, y))
        a = math.atan2((y - cy) * 1.5, x - cx) + math.pi / 2 + q.uniform(-jitter, jitter)
        ln = q.uniform(*dl) / 2
        seg = LineString([(x - math.cos(a) * ln, y - math.sin(a) * ln), (x + math.cos(a) * ln, y + math.sin(a) * ln)]).intersection(obszar)
        if seg.geom_type == 'LineString' and seg.length > 3:
            (x0, y0), (x1, y1) = seg.coords[0], seg.coords[-1]
            mx, my = (x0 + x1) / 2, (y0 + y1) / 2
            d_ = math.hypot(mx - cx, my - cy) or 1
            out += 'M%s %sQ%s %s %s %s' % (f(x0), f(y0), f(mx + (mx - cx) / d_ * 1.6), f(my + (my - cy) / d_ * 1.6), f(x1), f(y1))
    S.path(out, stroke=kol, sw=sw, sop=op)


def blaszki(s, x0, y0, dl, gr, name):
    """dwie blaszki więzadła szerokiego odchodzące od brzegu macicy"""
    g = S.lingrad(name, x0, 0, x0 + s * dl, 0, [(0, 'teal', 1), (.55, 'teal', .7), (1, 'teal', 0)], 'userSpaceOnUse')
    g2 = S.lingrad(name + '2', x0, 0, x0 + s * dl, 0, [(0, 'soft3', 1), (.6, 'soft3', .6), (1, 'soft3', 0)], 'userSpaceOnUse')
    top = [(x0 - s * 4, y0 - gr - 5), (x0 + s * 9, y0 - gr), (x0 + s * dl * .55, y0 - gr * .55), (x0 + s * dl, y0 - gr * .5)]
    bot = [(x0 - s * 4, y0 + gr + 5), (x0 + s * 9, y0 + gr), (x0 + s * dl * .55, y0 + gr * .6), (x0 + s * dl, y0 + gr * .55)]
    S.path(smooth(top) + 'L' + smooth(bot[::-1])[1:] + 'Z', fill=g2)
    for q_ in (top, bot):
        S.add('<path d="%s" style="fill:none;stroke:%s;stroke-width:3.2;stroke-linecap:round"/>' % (smooth(q_), g))


# ---------- a) trzon
ax, ay = 118, 548
zew = elipsa(ax, ay, 88, 52, 62, p=2.25)
for s in (-1, 1):
    blaszki(s, ax + s * 85, ay + 2, 30, 8, 'wz%d' % (s + 1))
S.path(D(zew), fill='cc', fop=.13, attrs='transform="translate(2.4 3.6)"')
pier(zew, 'bg')
pier(zew, 'teal', .9)
m0 = zew.buffer(-4.2, 8)          # pod omaciczem
pier(m0, 'bg')
pier(m0, 'musc', .42)
m1 = m0.buffer(-9, 8)             # warstwa naczyniowa
pier(m1, 'musc', .36)
jama = unary_union([Polygon([(ax - 46, ay - 1), (ax - 20, ay - 3.6), (ax, ay - 4.4), (ax + 20, ay - 3.6), (ax + 46, ay - 1), (ax + 20, ay + 2.6), (ax, ay + 3.6), (ax - 20, ay + 2.6)])]).buffer(.8)
sluz = jama.buffer(9.5, 10)
m2 = sluz.buffer(11, 10)          # granica warstwy podnaczyniowej
pier(m2, 'bg')
pier(m2, 'musc', .42)
luki(m0.difference(m1), (ax, ay), 50, (9, 15), 5, kol='musc', sw=1.5, op=.8)
luki(m1.difference(m2), (ax, ay), 62, (10, 18), 7, kol='musc', sw=1.5, op=.65, jitter=1.0)
luki(m2.difference(sluz), (ax, ay), 28, (9, 14), 9, kol='musc', sw=1.5, op=.8)
S.path(D(m1), stroke='cc', sw=1, sop=.45, dash='3 3', cap='butt')
S.path(D(m2), stroke='cc', sw=1, sop=.45, dash='3 3', cap='butt')
# naczynia warstwy naczyniowej: łukowate i promieniste ku błonie śluzowej
q = random.Random(8)
naczy = ''
grube = []
for i in range(14):
    t = (i + .5) / 14 * 2 * math.pi + q.uniform(-.1, .1)
    R1 = m1.exterior
    ray = LineString([(ax, ay), (ax + 140 * math.cos(t), ay + 100 * math.sin(t))])
    po = ray.intersection(R1)
    pi_ = ray.intersection(sluz.exterior)
    if po.geom_type != 'Point' or pi_.geom_type != 'Point':
        continue
    x0, y0 = po.x + (pi_.x - po.x) * .14, po.y + (pi_.y - po.y) * .14
    mx, my = (x0 + pi_.x) / 2 + q.uniform(-4, 4), (y0 + pi_.y) / 2 + q.uniform(-4, 4)
    naczy += 'M%s %sQ%s %s %s %s' % (f(x0), f(y0), f(mx), f(my), f(pi_.x), f(pi_.y))
    grube.append((x0, y0, 4.2 if i % 2 else 3.4))
S.path(naczy, stroke='art', sw=1.7, sop=.95)
for i, (x, y, r) in enumerate(grube):
    przekroj_naczynia(S, x, y, r, 'art' if i % 3 else 'ven')
pier(sluz, 'bg', stroke='cc', sw=1.1)
pier(sluz, 'art', .3)
# proste gruczoły cewkowe
gr_ = ''
for i in range(34):
    s_ = i / 34 * jama.exterior.length
    p0 = jama.exterior.interpolate(s_)
    p1 = jama.exterior.interpolate(s_ + 1.5)
    nx, ny = p1.y - p0.y, -(p1.x - p0.x)
    L_ = math.hypot(nx, ny) or 1
    nx, ny = nx / L_, ny / L_
    if Point(p0.x + nx * 3, p0.y + ny * 3).within(jama):
        nx, ny = -nx, -ny
    gr_ += 'M%s %sl%s %s' % (f(p0.x), f(p0.y), f(nx * 7), f(ny * 7))
S.path(gr_, stroke='art', sw=1.5, sop=.95)
pier(jama, 'cc', .72)
g = S.radgrad('sa', .3, .2, .85, [(0, 'bg', .28), (.45, 'bg', 0), (1, 'cc', .2)])
pier(zew, g)
pier(zew, 'none', stroke='cc', sw=1.9)
for s_ in (-1, 1):
    x0 = ax + s_ * 85
    S.path('M%s %sq%s %s %s %sL%s %sq%s %s %s %sZ' % (f(x0 + s_ * 6), f(ay - 4.6), f(-s_ * 5), f(1), f(-s_ * 8), f(-.6), f(x0 - s_ * 2), f(ay + 9.6),
                                                     f(s_ * 4), f(-.6), f(s_ * 8), f(-1.2)), fill='soft3')

# ---------- b) szyjka (odcinek nadpochwowy)
bx, by = 118, 712
zb = elipsa(bx, by, 62, 52, 56, p=2.1)
S.path(D(zb), fill='cc', fop=.13, attrs='transform="translate(2.4 3.6)"')
# z przodu wiotka tkanka łączna (ku pęcherzowi)
lz = ''
q = random.Random(21)
for i in range(22):
    t = math.pi * 1.08 + (i + .5) / 22 * math.pi * .84
    r = q.uniform(2, 11)
    x = bx + (62 + r) * math.cos(t)
    y = by + (52 + r) * math.sin(t)
    lz += 'M%s %sq%s %s %s %s' % (f(x - 5), f(y), f(5), f(q.uniform(-7, 7)), f(10), f(q.uniform(-3, 3)))
S.path(lz, stroke='yel', sw=1.1, sop=.55)
pier(zb, 'bg')
pier(zb, 'soft3', .9)
pier(zb, 'musc', .26)
# włókna okrężne i zbita tkanka łączna
okr, lac = '', ''
q = random.Random(31)
for k, r in enumerate((55, 48, 41, 34)):
    t = q.uniform(0, 1)
    end = t + 2 * math.pi
    while t < end:
        ln = q.uniform(.22, .48) * 48 / r
        a_ = (bx + r * 1.09 * math.cos(t), by + r * .93 * math.sin(t))
        m_ = (bx + r * 1.09 / math.cos(ln / 2) * math.cos(t + ln / 2), by + r * .93 / math.cos(ln / 2) * math.sin(t + ln / 2))
        e_ = (bx + r * 1.09 * math.cos(t + ln), by + r * .93 * math.sin(t + ln))
        s_ = 'M%s %sQ%s %s %s %s' % (f(a_[0]), f(a_[1]), f(m_[0]), f(m_[1]), f(e_[0]), f(e_[1]))
        if q.random() < .55:
            okr += s_
        else:
            lac += s_
        t += ln + q.uniform(.06, .14)
S.path(okr, stroke='musc', sw=2.6, sop=.9)
S.path(lac, stroke='yel', sw=1.3, sop=.75)
# błona śluzowa: fałd podłużny z drobnymi fałdzikami na każdej ścianie, zazębione
gora = [(bx - 34, by), (bx - 28, by - 2), (bx - 23, by - 8), (bx - 18, by - 1), (bx - 13, by - 7), (bx - 8, by + 1), (bx - 4, by + 9), (bx + 2, by + 10.5),
        (bx + 8, by + 1), (bx + 13, by - 7), (bx + 18, by - 1), (bx + 23, by - 8), (bx + 28, by - 2), (bx + 34, by)]
kanal_os = cr_pts(gora, 10)
kanal = LineString(kanal_os).buffer(2.6, 8)
sl = unary_union([kanal.buffer(12, 10), Point(bx, by).buffer(22)]).buffer(3).buffer(-3)
pier(sl, 'bg', stroke='cc', sw=1.1)
pier(sl, 'art', .3)
# gruczoły rozgałęzione
gz = ''
q = random.Random(41)
for i in range(16):
    s_ = (i + .3) / 16 * kanal.exterior.length
    p0 = kanal.exterior.interpolate(s_)
    p1 = kanal.exterior.interpolate(s_ + 1.2)
    nx, ny = p1.y - p0.y, -(p1.x - p0.x)
    L_ = math.hypot(nx, ny) or 1
    nx, ny = nx / L_, ny / L_
    if Point(p0.x + nx * 2.5, p0.y + ny * 2.5).within(kanal):
        nx, ny = -nx, -ny
    m = (p0.x + nx * 5.5, p0.y + ny * 5.5)
    if not sl.buffer(-2).contains(Point(m[0] + nx * 3, m[1] + ny * 3)):
        continue
    gz += 'M%s %sL%s %sl%s %sM%s %sl%s %s' % (f(p0.x), f(p0.y), f(m[0]), f(m[1]), f((nx - ny) * 3.2), f((ny + nx) * 3.2), f(m[0]), f(m[1]), f((nx + ny) * 3.2), f((ny - nx) * 3.2))
S.path(gz, stroke='art', sw=1.4, sop=.95)
pier(kanal, 'soft2', stroke='cc', sw=1.3)
pier(kanal.buffer(-1.3), 'grn', .42)
# omacicze tylko z tyłu i na bokach
S.add('<g %s>' % S.clip('tyl', 'M%s %sH%sV%sH%sZ' % (f(bx - 80), f(by - 6), f(bx + 80), f(by + 90), f(bx - 80))))
pier(zb, 'none', stroke='teal', sw=7.6)
S.eg()
pier(zb, S.radgrad('sb', .3, .2, .85, [(0, 'bg', .25), (.45, 'bg', 0), (1, 'cc', .2)]))
pier(zb, 'none', stroke='cc', sw=1.8)

# =====================================================================  NAPISY
if not BEZ:
    S.text(10, 20, 'Mięsień maciczny: przebieg pęczków', size=14, weight=700)
    S.text(10, 35, 'od przodu, omacicze zdjęte poniżej dna', size=11.5, weight=500, op=.8)

    def lab(x, y, nm, sub, pts, anchor='start'):
        S.label(x, y, nm, sub, anchor=anchor)
        if pts:
            S.leader(pts)

    lab(370, 60, 'omacicze', ['błona surowicza'], [(310, 56), (CX + 40, Y0 + 13)], 'end')
    lab(10, 62, ['jajowód'], ['mięśniówka', 'okrężna'], [(64, 58), (80, 74), U(-2.15, .76)])
    # kąty skrzyżowania
    def kat(x, y, al, r):
        a = math.radians(al)
        p = [(x + r * math.cos(-math.pi + a), y + r * math.sin(-math.pi + a))]
        S.path('M%s %sA%s %s 0 0 1 %s %s' % (f(x - r * math.cos(a)), f(y - r * math.sin(a)), f(r), f(r), f(x + r * math.cos(a)), f(y - r * math.sin(a))),
               stroke='bg', sw=5, sop=.95)
        S.path('M%s %sA%s %s 0 0 1 %s %s' % (f(x - r * math.cos(a)), f(y - r * math.sin(a)), f(r), f(r), f(x + r * math.cos(a)), f(y - r * math.sin(a))),
               stroke='cc', sw=1.8)
        d_ = 'M%s %sL%s %sL%s %s' % (f(x - (r + 4) * math.cos(a)), f(y - (r + 4) * math.sin(a)), f(x), f(y), f(x + (r + 4) * math.cos(a)), f(y - (r + 4) * math.sin(a)))
        S.path(d_, stroke='bg', sw=4, sop=.95)
        S.path(d_, stroke='cc', sw=1.6)

    # punkt skrzyżowania na osi trzonu i szyjki
    def przeciecie(y_lo, y_hi):
        best = None
        for a in A:
            for b in B:
                x = LineString(a).intersection(LineString(b))
                for p_ in (x.geoms if hasattr(x, 'geoms') else [x]):
                    if p_.is_empty or p_.geom_type != 'Point':
                        continue
                    yu = (p_.y - Y0) / K
                    if y_lo < yu < y_hi and (best is None or abs(p_.x - CX) < abs(best.x - CX)):
                        best = p_
        return (best.x, best.y) if best is not None else U(0, (y_lo + y_hi) / 2)

    def na_rodzinie(R, x, y):
        best = None
        for q_ in R:
            ls = LineString(q_)
            p_ = ls.interpolate(ls.project(Point(x, y)))
            if best is None or p_.distance(Point(x, y)) < best.distance(Point(x, y)):
                best = p_
        return (best.x, best.y)

    k1 = None
    for a_ in A:
        for b_ in B:
            x = LineString(a_).intersection(LineString(b_))
            for p_ in (x.geoms if hasattr(x, 'geoms') else [x]):
                if p_.is_empty or p_.geom_type != 'Point' or p_.y > Y0 + 2.1 * K or p_.y < Y0 + 46 or p_.x < CX + 12:
                    continue
                if k1 is None or abs(p_.x - (CX + 34)) + abs(p_.y - Y0 - 62) < abs(k1[0] - (CX + 34)) + abs(k1[1] - Y0 - 62):
                    k1 = (p_.x, p_.y)
    kat(k1[0], k1[1], 45, 15)
    lab(370, 118, 'trzon: ok. 90°', ['dwie spirale', 'krzyżują się'], [(272, 114), (238, 114), (k1[0] + 7, k1[1] - 14)], 'end')
    k2x, k2y = CX, U(0, 6.45)[1]
    kat(k2x, k2y, 5, 22)
    lab(10, 356, ['szyjka:', 'blisko 180°'], ['prawie', 'okrężnie'], [(58, 352), (74, k2y - 2), (k2x - 20, k2y - 2)])
    lab(10, 122, ['spirala', 'prawa'], None, [(52, 118), na_rodzinie(A, CX - 50, Y0 + 66)])
    S.label(370, 205, ['spirala lewa'], None, anchor='end')
    S.leader([(292, 201), na_rodzinie(B, CX + 36, Y0 + 3.05 * K)])
    lab(10, 238, ['naczynia', 'w oczkach', 'sieci'], None, [(68, 234), min(oczka, key=lambda p: (p[0] - CX + 30) ** 2 + (p[1] - Y0 - 120) ** 2)])
    S.text(318, 232, ['mięśniówka', 'wtórna'], size=12.5, weight=650, anchor='middle', lh=14)
    S.text(318, 402, ['z więzadeł,', 'wachlarzowato'], size=11.5, weight=500, anchor='middle', op=.85)

    # ---- B
    S.text(10, 455, 'Trzy warstwy na przekrojach', size=14, weight=700)
    S.text(10, 470, 'poprzecznych; przód u góry', size=11.5, weight=500, op=.8)
    S.num(20, 494, 'a', r=8.5, fill='hi', size=12.5)
    S.text(33, 498, 'trzon', size=12.5)
    X = 370
    lab(X, 462, 'omacicze', None, [(312, 458), (222, 468), (ax + 60, ay - 42)], 'end')
    lab(X, 497, 'w. nadnaczyniowa', None, [(260, 493), (ax + 66, ay - 30)], 'end') if False else None
    S.text(X, 486, 'mięsień maciczny 1–1,5 cm:', size=11.5, weight=500, anchor='end', op=.85)
    lab(X, 505, 'nadnaczyniowa', None, [(276, 501), (ax + 71, ay - 28)], 'end')
    lab(X, 532, 'naczyniowa', ['najgrubsza'], [(292, 528), (ax + 67, ay - 4)], 'end')
    lab(X, 573, 'podnaczyniowa', None, [(274, 569), (ax + 56, ay + 11)], 'end')
    lab(X, 600, 'błona śluzowa', ['miękka i gładka;', 'proste gruczoły'], [(274, 596), (ax + 35, ay + 9)], 'end')
    lab(10, 612, ['więzadło', 'szerokie'], None, [(22, 596), (ax - 98, ay + 10)])
    S.num(20, 652, 'b', r=8.5, fill='hi', size=12.5)
    S.text(33, 656, 'szyjka', size=12.5)
    lab(X, 658, 'bez otrzewnej z przodu', ['wiotka tkanka łączna', 'ku pęcherzowi'], [(216, 654), (bx + 40, by - 54)], 'end')
    lab(X, 710, 'mięśniówka okrężna', ['więcej zbitej', 'tkanki łącznej'], [(236, 706), (bx + 55, by - 6)], 'end')
    lab(X, 758, 'błona śluzowa', ['twardsza, w fałdach'], [(268, 754), (bx + 30, by + 8)], 'end')
    lab(X, 792, 'omacicze z tyłu', None, [(262, 788), (bx + 30, by + 51)], 'end')
    lab(10, 744, ['fałdy', 'pierzaste'], ['i czop', 'śluzowy'], [(46, 726), (bx - 16, by - 5)])

# odchudzanie zapisu (krótkie ścieżki, powtórzone raz w <defs>)
zapis(S)
