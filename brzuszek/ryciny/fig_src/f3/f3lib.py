# Narzędzia rycin partii F3 (dwunastnica, jelito-cienkie-tetnice, trzustka).
import math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import *  # noqa
from base import f, V, path, circle, text, leader, smooth, cr_d, poly_d, geom_d, NAME, NOTE, HALO
from shapely.geometry import Polygon, LineString, Point


def resample(pts, step=1.5):
    ls = LineString(pts)
    n = max(2, int(ls.length / step))
    return [ls.interpolate(i / n, normalized=True).coords[0] for i in range(n + 1)]


def cline(P, step=1.5, k=1.0):
    """gładka linia środkowa przez punkty P, równomiernie próbkowana"""
    return resample(smooth(P, closed=False, n=14, k=k), step)


def normals(C):
    N = []
    n = len(C)
    for i in range(n):
        a = C[max(i - 1, 0)]
        b = C[min(i + 1, n - 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        L = math.hypot(dx, dy) or 1
        N.append((-dy / L, dx / L))
    return N


def offs(C, o):
    """przesunięcie linii o o (stała albo funkcja t∈[0,1]) wzdłuż normalnej"""
    N = normals(C)
    n = len(C)
    out = []
    for i, (p, nn) in enumerate(zip(C, N)):
        v = o(i / (n - 1)) if callable(o) else o
        out.append((p[0] + nn[0] * v, p[1] + nn[1] * v))
    return out


def ribbon(C, o1, o2):
    a = offs(C, o1)
    b = offs(C, o2)
    return a + b[::-1]


def pl(pts, closed=False):
    """łamana gęsto próbkowana -> d (uproszczona)"""
    ls = LineString(pts).simplify(0.12)
    return poly_d(ls.coords, closed=closed)


def pg(pts):
    return Polygon(pts).buffer(0)


def lerp(a, b, t):
    return a + (b - a) * t


def wfun(stops):
    """stops: [(t, w)] -> funkcja liniowo-gładka"""
    def fn(t):
        for (t0, w0), (t1, w1) in zip(stops, stops[1:]):
            if t <= t1:
                u = (t - t0) / (t1 - t0) if t1 > t0 else 0
                u = max(0, min(1, u))
                u = u * u * (3 - 2 * u)
                return lerp(w0, w1, u)
        return stops[-1][1]
    return fn


def vessel(C, w, color, hl=True, casing=True, dash=None, op=None):
    """naczynie: obwódka tła, kolor, światło"""
    d = pl(C)
    s = ''
    if casing:
        s += path(d, stroke='bg', sw=f(w + 2.4), op=op)
    ex = ('stroke-dasharray:%s' % dash) if dash else ''
    s += path(d, stroke=color, sw=f(w), extra=ex, op=op, cap=not dash)
    if hl and not dash and w >= 3:
        s += path(pl(offs(C, -w * 0.18)), stroke='bg', sw=f(w * 0.22), op=.38)
    return s


def scallop(poly, period=9.0, amp=1.4, seed=1, step=1.0):
    """guzkowaty (zrazikowy) zarys wielokąta"""
    rnd = random.Random(seed)
    ring = poly.exterior
    L = ring.length
    n = int(L / step)
    # zmienne okresy
    marks = [0]
    while marks[-1] < L:
        marks.append(marks[-1] + period * rnd.uniform(.7, 1.35))
    marks[-1] = L
    out = []
    j = 0
    ccw = ring.is_ccw
    for i in range(n):
        s = i * L / n
        while marks[j + 1] < s:
            j += 1
        u = (s - marks[j]) / (marks[j + 1] - marks[j])
        p = ring.interpolate(s)
        q = ring.interpolate((s + .8) % L)
        dx, dy = q.x - p.x, q.y - p.y
        l = math.hypot(dx, dy) or 1
        nx, ny = dy / l, -dx / l
        if ccw:
            nx, ny = -nx, -ny
        # w układzie ekranu (y w dół) – sprawdź kierunek na zewnątrz
        a = amp * (math.sin(math.pi * u) ** .55)
        out.append((p.x + nx * a, p.y + ny * a, nx, ny))
    # ustal zwrot: punkt przesunięty ma leżeć na zewnątrz
    test = Point(out[n // 3][0] + out[n // 3][2] * 2, out[n // 3][1] + out[n // 3][3] * 2)
    if poly.contains(test):
        out2 = []
        for i in range(n):
            x, y, nx, ny = out[i]
            p = ring.interpolate(i * L / n)
            out2.append((2 * p.x - x, 2 * p.y - y))
        return out2
    return [(x, y) for x, y, _, _ in out]


def lobules(poly, n=60, seed=3, inset=4.5, size=(3.5, 6.5), op=.2, sw=.9, avoid=None):
    """drobne łuki – rysunek zrazików wewnątrz wielokąta"""
    rnd = random.Random(seed)
    inner = poly.buffer(-inset)
    if inner.is_empty:
        return ''
    x0, y0, x1, y1 = inner.bounds
    pts = []
    tries = 0
    d = ''
    while len(pts) < n and tries < n * 60:
        tries += 1
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
        if not inner.contains(Point(x, y)):
            continue
        if avoid is not None and avoid.contains(Point(x, y)):
            continue
        if any((x - a) ** 2 + (y - b) ** 2 < 49 for a, b in pts):
            continue
        pts.append((x, y))
        r = rnd.uniform(*size)
        a0 = rnd.uniform(0, 2 * math.pi)
        a1 = a0 + rnd.uniform(1.6, 2.6)
        d += 'M%s %sA%s %s 0 0 1 %s %s' % (f(x + r * math.cos(a0)), f(y + r * math.sin(a0)), f(r), f(r),
                                             f(x + r * math.cos(a1)), f(y + r * math.sin(a1)))
    return path(d, stroke='cc', sw=sw, op=op)


def num(x, y, n, r=7.2):
    return (circle(x, y, r, fill='bg', stroke='cc', sw=1.2) +
            '<text x="%s" y="%s" text-anchor="middle" style="fill:currentColor;font-size:11.5px;font-weight:700">%s</text>' % (f(x), f(y + 4), n))


def cut_end(x, y, rx, ry, ang, fill='soft', lumen=True):
    s = '<ellipse cx="%s" cy="%s" rx="%s" ry="%s" transform="rotate(%s %s %s)" style="fill:%s;stroke:currentColor;stroke-width:1.8"/>' % (
        f(x), f(y), f(rx), f(ry), f(ang), f(x), f(y), V.get(fill, fill))
    if lumen:
        s += '<ellipse cx="%s" cy="%s" rx="%s" ry="%s" transform="rotate(%s %s %s)" style="fill:currentColor;opacity:.28"/>' % (
            f(x), f(y), f(rx * .62), f(ry * .55), f(ang), f(x), f(y))
    return s
