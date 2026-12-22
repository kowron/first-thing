# -*- coding: utf-8 -*-
"""Warsztat wycinanek („Zielnik narządów”).
Rysuję krzywymi i nożem: kontury z punktów (splajn), rurki o zmiennej grubości, nacięcia zwężone na końcach, a potem prawdziwe
działania na arkuszach (suma, wycięcie). Na koniec kontury są zamieniane na oszczędne krzywe Béziera i trafiają do strony jako dane.

Arkusz = (kolor, wysokość nad podkładem, geometria). Kolory: 1..5 = w1..w5 świata, 6 = krem, a = 1+2, b = 2+3, c = 3+4, d = 4+6, e = 5+2, f = 5+6, k = prawie czarny.
"""
import math, json, re
import numpy as np
from shapely.geometry import Polygon, MultiPolygon, LineString, Point, GeometryCollection, box
from shapely.ops import unary_union
from shapely import affinity
from shapely.validation import make_valid

rad = math.radians


# ------------------------------------------------------------------ krzywe
def pts(s):
    """'x,y x,y! x,y' -> (lista punktów, zbiór indeksów ostrych)"""
    if not isinstance(s, str):
        return [tuple(p[:2]) for p in s], {i for i, p in enumerate(s) if len(p) > 2 and p[2]}
    P, C = [], set()
    for i, t in enumerate(s.replace('\n', ' ').split()):
        if t.endswith('!'):
            C.add(i); t = t[:-1]
        x, y = t.split(',')
        P.append((float(x), float(y)))
    return P, C


def _cr(p0, p1, p2, p3, n, al=.5):
    p0, p1, p2, p3 = map(np.asarray, (p0, p1, p2, p3))
    def tj(ti, a, b):
        return ti + max(1e-6, np.linalg.norm(b - a)) ** al
    t0 = 0; t1 = tj(t0, p0, p1); t2 = tj(t1, p1, p2); t3 = tj(t2, p2, p3)
    t = np.linspace(t1, t2, n, endpoint=False)[:, None]
    a1 = (t1 - t) / (t1 - t0) * p0 + (t - t0) / (t1 - t0) * p1
    a2 = (t2 - t) / (t2 - t1) * p1 + (t - t1) / (t2 - t1) * p2
    a3 = (t3 - t) / (t3 - t2) * p2 + (t - t2) / (t3 - t2) * p3
    b1 = (t2 - t) / (t2 - t0) * a1 + (t - t0) / (t2 - t0) * a2
    b2 = (t3 - t) / (t3 - t1) * a2 + (t - t1) / (t3 - t1) * a3
    return (t2 - t) / (t2 - t1) * b1 + (t - t1) / (t2 - t1) * b2


def spline(s, closed=False, step=1.2):
    """gładka krzywa przez punkty; „!” = ostry róg"""
    P, C = pts(s)
    n = len(P)
    if closed and not C:
        out = []
        for i in range(n):
            p0, p1, p2, p3 = P[(i - 1) % n], P[i], P[(i + 1) % n], P[(i + 2) % n]
            k = max(3, int(math.dist(p1, p2) / step))
            out.append(_cr(p0, p1, p2, p3, k))
        return np.vstack(out + [np.array([P[0]])])
    if closed:
        i0 = min(C); P = P[i0:] + P[:i0] + [P[i0]]; C = {(c - i0) % n for c in C} | {n}; n += 1
    cs = sorted(C | {0, n - 1}); out = []
    for a, b in zip(cs, cs[1:]):
        Q = P[a:b + 1]
        if len(Q) == 2:
            k = max(2, int(math.dist(Q[0], Q[1]) / step))
            t = np.linspace(0, 1, k, endpoint=False)[:, None]
            out.append(np.asarray(Q[0]) * (1 - t) + np.asarray(Q[1]) * t); continue
        ext = lambda a, b: (2 * a[0] - b[0], 2 * a[1] - b[1])
        # końce: naturalne przedłużenie z krzywizną sąsiada
        e0 = (Q[0][0] * 2.5 - Q[1][0] * 2 + Q[2][0] * .5, Q[0][1] * 2.5 - Q[1][1] * 2 + Q[2][1] * .5)
        e1 = (Q[-1][0] * 2.5 - Q[-2][0] * 2 + Q[-3][0] * .5, Q[-1][1] * 2.5 - Q[-2][1] * 2 + Q[-3][1] * .5)
        R = [e0] + list(Q) + [e1]
        for i in range(1, len(R) - 2):
            k = max(3, int(math.dist(R[i], R[i + 1]) / step))
            out.append(_cr(R[i - 1], R[i], R[i + 1], R[i + 2], k))
    out.append(np.array([P[-1]]))
    return np.vstack(out)


def bez(p0, p1, p2, p3=None, n=30):
    t = np.linspace(0, 1, n)[:, None]
    p0, p1, p2 = map(np.asarray, (p0, p1, p2))
    if p3 is None:
        return (1 - t) ** 2 * p0 + 2 * t * (1 - t) * p1 + t ** 2 * p2
    p3 = np.asarray(p3)
    return (1 - t) ** 3 * p0 + 3 * t * (1 - t) ** 2 * p1 + 3 * t * t * (1 - t) * p2 + t ** 3 * p3


def resample(L, n=None, step=None):
    L = np.asarray(L, float); d = np.r_[0, np.cumsum(np.hypot(*np.diff(L, axis=0).T))]
    if n is None:
        n = max(2, int(d[-1] / step) + 1)
    s = np.linspace(0, d[-1], n)
    return np.c_[np.interp(s, d, L[:, 0]), np.interp(s, d, L[:, 1])]


def length(L):
    return float(np.hypot(*np.diff(np.asarray(L), axis=0).T).sum())


def tang(L):
    g = np.gradient(np.asarray(L, float), axis=0); return g / np.maximum(1e-9, np.hypot(g[:, 0], g[:, 1]))[:, None]


def norm(L):
    t = tang(L); return np.c_[-t[:, 1], t[:, 0]]


def at(L, t):
    """punkt i kąt (stopnie) na krzywej przy ułamku długości t"""
    R = resample(L, 200); i = min(199, max(0, int(round(t * 199)))); T = tang(R)[i]
    return R[i], math.degrees(math.atan2(T[1], T[0]))


# ------------------------------------------------------------------ kształty
def clean(g):
    if not g.is_valid:
        g = make_valid(g)
    if isinstance(g, GeometryCollection):
        g = unary_union([x for x in g.geoms if isinstance(x, (Polygon, MultiPolygon))])
    return g


def shape(s, step=1.2):
    return clean(Polygon(spline(s, True, step)))


def poly(P):
    return clean(Polygon(P))


def U(*a):
    L = []
    for x in a:
        L += list(x) if isinstance(x, (list, tuple)) else [x]
    return clean(unary_union([clean(x) for x in L if x is not None and not x.is_empty]))


def cut(g, *a):
    return clean(g.difference(U(*a)))


def inter(a, b):
    return clean(a.intersection(b))


def grow(g, r, js=1):
    return clean(g.buffer(r, join_style=js, quad_segs=12))


def soft(g, r):
    """zaokrągla rogi wklęsłe i wypukłe promieniem r"""
    return clean(g.buffer(r, quad_segs=10).buffer(-2 * r, quad_segs=10).buffer(r, quad_segs=10))


def crotch(g, r):
    """zaokrągla tylko rogi wklęsłe (rozwidlenia naczyń)"""
    return clean(g.buffer(r, quad_segs=10).buffer(-r, quad_segs=10))


def move(g, dx=0, dy=0):
    return affinity.translate(g, dx, dy)


def rot(g, a, o=(0, 0)):
    return affinity.rotate(g, a, origin=o)


def scale(g, x, y=None, o=(0, 0)):
    return affinity.scale(g, x, x if y is None else y, origin=o)


def place(g, x, y, a=0, s=1):
    return move(rot(scale(g, s), a), x, y)


def mirror(g, x=0):
    return affinity.scale(g, -1, 1, origin=(x, 0))


def circle(x, y, r):
    return Point(x, y).buffer(r, quad_segs=24)


def ell(x, y, rx, ry, a=0):
    return move(rot(scale(Point(0, 0).buffer(1, quad_segs=32), rx, ry), a), x, y)


def tube(L, w, n=None, cap=True):
    """rurka wzdłuż krzywej; w = średnica: liczba, lista [(t, w), …] albo funkcja t -> w"""
    L = np.asarray(L, float); ln = length(L); n = n or max(8, int(ln / 2.2)); R = resample(L, n); t = np.linspace(0, 1, n)
    if callable(w):
        W = np.array([w(x) for x in t])
    elif isinstance(w, (int, float)):
        W = np.full(n, float(w))
    else:
        a = np.array(sorted(w)); W = np.interp(t, a[:, 0], a[:, 1])
        if n > 9:
            k = np.ones(5) / 5; W = np.convolve(np.r_[[W[0]] * 2, W, [W[-1]] * 2], k, 'valid')
    W = np.maximum(W, .05)
    C = [Point(*p).buffer(q / 2, quad_segs=10) for p, q in zip(R, W)]
    g = unary_union([C[i].union(C[i + 1]).convex_hull for i in range(n - 1)])
    if not cap:  # płasko ucięte końce
        N = norm(R); T = tang(R); big = 4 * W.max()
        for i, s in ((0, -1), (-1, 1)):
            p = R[i]; q = T[i] * s
            a = p + N[i] * big; b = p - N[i] * big
            g = g.difference(Polygon([a, b, b + q * big, a + q * big]))
        g = max(g.geoms, key=lambda x: x.area) if isinstance(g, MultiPolygon) else g
    return clean(g)


def slit(L, w, p=.75, skew=.5, n=26):
    """nacięcie nożem: ostre na obu końcach, najszersze w miejscu skew"""
    R = resample(L, n); t = np.linspace(0, 1, n); N = norm(R)
    k = math.log(.5) / math.log(skew); h = np.sin(np.pi * t ** k) ** p * w / 2
    return poly(np.vstack([R + N * h[:, None], (R - N * h[:, None])[::-1]]))


def vein(L, w0, w1=.4, n=30, tipfade=.12):
    """żyłka: od nasady grubości w0 do ostrego końca"""
    R = resample(L, n); t = np.linspace(0, 1, n); N = norm(R)
    h = (w0 + (w1 - w0) * t ** .85) / 2 * np.minimum(1, (1 - t) / tipfade) ** .6
    return poly(np.vstack([R + N * h[:, None], (R - N * h[:, None])[::-1]]))


def leaf(l, w, bend=0, tip=.74, base=.16, teeth=0, td=.05, asym=0):
    """liść od (0,0) w górę (−y). zwraca (kształt, linia nerwu głównego)"""
    n = 60; t = np.linspace(0, 1, n)
    prof = np.sin(np.pi * t ** (math.log(.5) / math.log(.42))) ** .82 * (1 - .18 * t)
    prof *= np.minimum(1, (1 - t) / .10) ** .35
    if teeth:
        saw = (t * teeth) % 1; prof = prof * (1 - td * 2 * saw)
    mid = np.c_[bend * l * t * t, -l * t]; N = norm(mid)
    a = mid + N * (prof * w / 2 * (1 + asym))[:, None]; b = mid - N * (prof * w / 2 * (1 - asym))[:, None]
    return poly(np.vstack([a, b[::-1]])), mid


def leafveins(l, w, bend=0, n=4, vw=2.2, mw=3.2, up=.62, reach=.74, t0=.14, t1=.78):
    """wycięcia: nerw główny i boczne"""
    m = np.linspace(.05, .93, 40); mid = np.c_[bend * l * m * m, -l * m]; out = [slit(mid, mw, .6, .36)]
    for i in range(n):
        t = t0 + (t1 - t0) * (i / max(1, n - 1)); p = np.array([bend * l * t * t, -l * t]); a = math.atan2(-1, 2 * bend * t)
        half = w / 2 * math.sin(math.pi * min(1, t + .12) ** (math.log(.5) / math.log(.42))) ** .82
        for sd in (1, -1):
            q = half * reach; d = a + sd * math.radians(58 - 16 * t)
            s = np.array([math.cos(a + sd * math.pi / 2), math.sin(a + sd * math.pi / 2)])
            p0 = p + s * mw * .7 + np.array([math.cos(a), math.sin(a)]) * 1.0
            e = p + np.array([math.cos(d), math.sin(d)]) * q / math.sin(abs(d - a)) * .95
            c = p + s * q * .52 + np.array([math.cos(a), math.sin(a)]) * q * .12
            out.append(slit(bez(p0, c, e), vw * (1 - .3 * t), .6, .3))
    return out


def scallop(L, r, amp=.5):
    """falbanka: kółka wzdłuż krzywej (do sumowania z brzegiem)"""
    n = max(2, int(round(length(L) / (2 * r)))); R = resample(L, n + 1); M = (R[1:] + R[:-1]) / 2
    return U([circle(x, y, length(L) / n / 2 * 1.02) for x, y in M])


def haustra(L, w, n, depth=.22, w2=None, sharp=.5, off=0):
    """rura z wypukleniami (okrężnica): w – grubość, n – liczba wypukleń"""
    f = w if callable(w) else (lambda t: w if w2 is None else w + (w2 - w) * t)
    return tube(L, lambda t: f(t) * (1 - depth + depth * abs(math.sin(math.pi * (n * t + off))) ** sharp), n=max(60, n * 12))


def hatch(area, L, n, w, inset=3, frac=(.1, .9), jit=0, seed=3, skew=.5):
    """rząd nacięć w poprzek krzywej, przyciętych do pola"""
    rs = np.random.RandomState(seed); out = []; R = resample(L, 240); N = norm(R); A = grow(area, -inset)
    for i in range(n):
        t = frac[0] + (frac[1] - frac[0]) * i / max(1, n - 1); k = int(t * 239); p = R[k]; q = N[k]
        ln = LineString([p - q * 400, p + q * 400]).intersection(A)
        if ln.is_empty:
            continue
        seg = ln if ln.geom_type == 'LineString' else min(ln.geoms, key=lambda s: s.distance(Point(*p)))
        a, b = np.array(seg.coords[0]), np.array(seg.coords[-1])
        out.append(slit(np.linspace(a, b, 12), w * (1 + jit * (rs.rand() - .5)), .6, skew))
    return out


# ------------------------------------------------------------------ dopasowanie krzywych Béziera (Schneider)
def _fit(P, t1, t2, err, out, depth=0):
    n = len(P)
    if n < 2:
        return
    if n == 2:
        d = np.linalg.norm(P[1] - P[0]) / 3
        out.append((P[0], P[0] + t1 * d, P[1] + t2 * d, P[1])); return
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]
    if d[-1] < 1e-6:
        return
    u = d / d[-1]
    for it in range(5):
        b0 = (1 - u) ** 3; b1 = 3 * u * (1 - u) ** 2; b2 = 3 * u * u * (1 - u); b3 = u ** 3
        A1 = t1[None] * b1[:, None]; A2 = t2[None] * b2[:, None]
        T = P - (P[0][None] * (b0 + b1)[:, None] + P[-1][None] * (b2 + b3)[:, None])
        c00 = (A1 * A1).sum(); c01 = (A1 * A2).sum(); c11 = (A2 * A2).sum(); x0 = (A1 * T).sum(); x1 = (A2 * T).sum()
        det = c00 * c11 - c01 * c01; L = d[-1]
        a1 = (x0 * c11 - x1 * c01) / det if abs(det) > 1e-9 else 0; a2 = (c00 * x1 - c01 * x0) / det if abs(det) > 1e-9 else 0
        if a1 < 1e-4 * L or a2 < 1e-4 * L or a1 > 3 * L or a2 > 3 * L:
            a1 = a2 = np.linalg.norm(P[-1] - P[0]) / 3
        c = np.array([P[0], P[0] + t1 * a1, P[-1] + t2 * a2, P[-1]])
        Q = c[0] * b0[:, None] + c[1] * b1[:, None] + c[2] * b2[:, None] + c[3] * b3[:, None]
        e = ((Q - P) ** 2).sum(1); k = int(e.argmax()); m = e[k]
        if m < err * err:
            out.append(tuple(c)); return
        if m > (err * 6) ** 2 and it:
            break
        d1 = 3 * ((c[1] - c[0]) * ((1 - u) ** 2)[:, None] + 2 * (c[2] - c[1]) * (u * (1 - u))[:, None] + (c[3] - c[2]) * (u * u)[:, None])
        d2 = 6 * ((c[2] - 2 * c[1] + c[0]) * (1 - u)[:, None] + (c[3] - 2 * c[2] + c[1]) * u[:, None])
        num = ((Q - P) * d1).sum(1); den = (d1 * d1).sum(1) + ((Q - P) * d2).sum(1)
        u = np.clip(u - np.divide(num, den, out=np.zeros_like(num), where=abs(den) > 1e-9), 0, 1); u[0] = 0; u[-1] = 1
        if np.any(np.diff(u) < 0):
            u = np.sort(u)
    k = min(max(k, 1), n - 2)
    a, b = max(0, k - 2), min(n - 1, k + 2); v = P[a] - P[b]; ln = np.linalg.norm(v); v = v / ln if ln > 1e-9 else -t1
    _fit(P[:k + 1], t1, v, err, out, depth + 1); _fit(P[k:], -v, t2, err, out, depth + 1)


def ring2bez(R, err=.22, ang=30):
    R = np.asarray(R, float)
    if len(R) and np.allclose(R[0], R[-1]):
        R = R[:-1]
    keep = [0]
    for i in range(1, len(R)):
        if np.hypot(*(R[i] - R[keep[-1]])) > .05:
            keep.append(i)
    R = R[keep]; n = len(R)
    if n < 3:
        return []
    per = np.r_[R, R[:1]]; seg = np.hypot(*np.diff(per, axis=0).T); total = seg.sum(); w = min(2.2, total / 14); cor = []
    # kierunek „przed” i „po” uśredniony na krótkim odcinku łuku
    s = np.r_[0, np.cumsum(seg)]
    X = np.r_[R[:, 0], R[:, 0], R[:, 0], R[:1, 0]]; Y = np.r_[R[:, 1], R[:, 1], R[:, 1], R[:1, 1]]; S = np.r_[s[:-1], s[:-1] + total, s[:-1] + 2 * total, 3 * total]
    pp = lambda q: np.c_[np.interp(q, S, X), np.interp(q, S, Y)]
    m = s[:-1] + total; a = R - pp(m - w); b = pp(m + w) - R
    th = np.abs((np.arctan2(b[:, 1], b[:, 0]) - np.arctan2(a[:, 1], a[:, 0]) + np.pi) % (2 * np.pi) - np.pi)
    loc = []
    for i in range(n):
        if math.degrees(th[i]) > ang:
            # lokalnie największy skręt w promieniu w
            j = i; best = True
            for q in range(1, n):
                k = (i + q) % n
                if (s[k] - s[i]) % total > w: break
                if th[k] > th[i] + 1e-9: best = False; break
            for q in range(1, n):
                k = (i - q) % n
                if (s[i] - s[k]) % total > w: break
                if th[k] >= th[i] + 1e-9: best = False; break
            if best: loc.append(i)
    cor = []
    for i in loc:
        if not cor or (s[i] - s[cor[-1]]) % total > w * .8:
            cor.append(i)
    out = []
    if not cor:
        i0 = int(np.argmin(th)); Q = np.r_[R[i0:], R[:i0 + 1]]; t = Q[1] - Q[-2]; t /= np.linalg.norm(t); _fit(Q, t, -t, err, out); return out
    for a, b in zip(cor, cor[1:] + [cor[0] + n]):
        Q = np.array([R[i % n] for i in range(a, b + 1)])
        def tg(q):
            v = q[min(2, len(q) - 1)] - q[0]; l = np.linalg.norm(v); return v / l if l > 1e-9 else np.array([1., 0])
        if len(Q) >= 2:
            _fit(Q, tg(Q), tg(Q[::-1]), err, out)
    return out


SC = 4  # jednostki wyjściowe: całkowite, 4 na 1 jednostkę rysunku


def _num(v, first):
    s = str(v); return s if first or v < 0 else ' ' + s


def pathd(g, err=.22, minarea=.6, ang=30):
    """geometria -> zwarta ścieżka SVG (krzywe względne, liczby całkowite)"""
    if g is None or g.is_empty:
        return ''
    P = [g] if isinstance(g, Polygon) else [x for x in g.geoms if isinstance(x, Polygon)]
    out = []
    for p in sorted(P, key=lambda q: -q.area):
        if p.area < minarea:
            continue
        for r in [p.exterior] + list(p.interiors):
            if Polygon(r).area < minarea * .5:
                continue
            B = ring2bez(np.array(r.coords), err, ang)
            if not B:
                continue
            q = lambda v: (int(round(v[0] * SC)), int(round(v[1] * SC)))
            c = q(B[0][0]); s = 'M%d %d' % c; s = s.replace(' -', '-'); last = ''
            for b in B:
                a1, a2, a3 = q(b[1]), q(b[2]), q(b[3])
                if a3 == c and a1 == c and a2 == c:
                    continue
                v = [a1[0] - c[0], a1[1] - c[1], a2[0] - c[0], a2[1] - c[1], a3[0] - c[0], a3[1] - c[1]]
                # prawie prosta
                L = math.hypot(v[4], v[5]) or 1
                if abs(v[0] * v[5] - v[1] * v[4]) / L < .6 and abs(v[2] * v[5] - v[3] * v[4]) / L < .6 and v[0] * v[4] + v[1] * v[5] >= 0 and v[2] * v[4] + v[3] * v[5] >= 0:
                    s += 'l' + _num(v[4], True) + _num(v[5], False); last = 'l'
                else:
                    s += ('' if last == 'c' else 'c') + ''.join(_num(x, i == 0 and last != 'c') for i, x in enumerate(v)); last = 'c'
                c = a3
            out.append(s + 'z')
    return ''.join(out)


# ------------------------------------------------------------------ nacięcia (oczko z dwóch łuków) i dziurki – zapisywane jako same liczby
class SL:
    """nacięcie nożem od p0 do p1; w = szerokość, bow = wygięcie (ułamek długości), k = miejsce najszersze, c = punkt kontrolny wprost"""
    def __init__(self, p0, p1, w=2.4, bow=0, k=.5, c=None, fine=0):
        self.a = np.array(p0, float); self.b = np.array(p1, float); d = self.b - self.a; self.L = math.hypot(*d) or 1e-6
        self.n = np.array([-d[1], d[0]]) / self.L; self.w = w; self.f = fine
        self.c = np.array(c, float) if c is not None else self.a + d * k + self.n * bow * self.L * 2

    def geom(self, m=1):
        return poly(np.vstack([bez(self.a, self.c + self.n * self.w * m, self.b, n=16), bez(self.b, self.c - self.n * self.w * m, self.a, n=16)]))

    def map(self, f):
        a, b, c = (np.array(f(Point(*q)).coords[0]) for q in (self.a, self.b, self.c)); r = SL(a, b, self.w, c=c, fine=self.f); return r


def smap(S, f):
    """przekształca nacięcia tą samą funkcją co arkusze (rot, move, place…)"""
    return [x.map(f) if isinstance(x, SL) else (tuple(np.array(f(Point(x[0], x[1])).coords[0])) + tuple(x[2:])) for x in S]


def fan(o, a0, a1, r0, r1, n, w, bow=0, k=.55, fine=0):
    """wachlarz nacięć"""
    o = np.array(o, float); out = []
    for i in range(n):
        t = rad(a0 + (a1 - a0) * (i / max(1, n - 1))); v = np.array([math.cos(t), math.sin(t)]); r = r1(i / max(1, n - 1)) if callable(r1) else r1
        out.append(SL(o + v * r0, o + v * r, w, bow, k, fine=fine))
    return out


def lveins(l, w, bend=0, n=4, vw=2.4, mw=3.2, t0=.16, t1=.76, reach=.78, gap=1.6, fine=0):
    """żyłkowanie liścia (jak leaf): nerw główny + boczne, z mostkami papieru między nacięciami"""
    m = lambda t: np.array([bend * l * t * t, -l * t]); out = [SL(m(.06), m(.93), mw, c=2 * m(.47) - (m(.06) + m(.93)) / 2)]
    for i in range(n):
        t = t0 + (t1 - t0) * (i / max(1, n - 1)); a = math.atan2(-1, 2 * bend * t); f = np.array([math.cos(a), math.sin(a)])
        half = w / 2 * math.sin(math.pi * min(1, t + .13) ** (math.log(.5) / math.log(.42))) ** .82
        for sd in (1, -1):
            s = np.array([math.cos(a + sd * math.pi / 2), math.sin(a + sd * math.pi / 2)])
            p0 = m(t) + s * (mw * .5 + gap); e = m(t) + s * half * reach + f * half * (.62 + .2 * t)
            out.append(SL(p0, e, vw * (1 - .25 * t), c=p0 + s * half * .46 + f * half * .12, fine=fine))
    return out


# ------------------------------------------------------------------ rysunek = stos arkuszy
class Ryc:
    def __init__(self, name, w, h, x=0, y=0):
        self.name = name; self.vb = (x, y, w, h); self.L = []; self.G = None; self.meta = {}

    def group(self, gid, cx=None, cy=None, **k):
        """kolejne arkusze należą do ruchomej części gid (oś obrotu cx,cy)"""
        self.G = None if gid is None else dict(id=gid, cx=cx, cy=cy, **k); return self

    def add(self, col, g, z=1, err=.26, s=(), o=(), **k):
        """col – kolor, z – wysokość (cień): 0 leży płasko, 1 cienki arkusz, 2 wyraźnie nad podkładem, 3 wysoko; s – nacięcia SL, o – dziurki (x, y, r)"""
        g = clean(g); S = []; O = []
        flat = []
        for x in list(s): flat += list(x) if isinstance(x, (list, tuple)) else [x]
        A = grow(g, -.35) if flat or o else None; used = []; rest = []
        for x in flat:
            q = x.geom()
            if A.contains(q) and not any(q.intersects(u) for u in used):
                S.append(x); used.append(q)
            else:
                rest.append(x.geom())
        for x in o:
            q = circle(*x[:3])
            if A.contains(q) and not any(q.intersects(u) for u in used):
                O.append(x); used.append(q)
            else:
                rest.append(q)
        if rest: g = cut(g, *rest)
        self.L.append(dict(c=str(col), z=z, g=g, err=err, G=self.G, S=S, O=O, **k)); return g

    def marks(self, col, S, **k):
        """same kreski-oczka jako wypełnione znaki (połyski, włókna) – bardzo lekkie w danych"""
        flat = []
        for x in S: flat += list(x) if isinstance(x, (list, tuple)) else [x]
        self.L.append(dict(c=str(col), z=0, g='', err=.3, G=self.G, S=flat, O=[], **k)); return self

    def bounds(self):
        b = [l['g'].bounds for l in self.L if not isinstance(l['g'], str) and not l['g'].is_empty]
        return min(x[0] for x in b), min(x[1] for x in b), max(x[2] for x in b), max(x[3] for x in b)

    def fit(self, pad=4):
        a, b, c, d = self.bounds(); self.vb = (math.floor(a - pad), math.floor(b - pad), math.ceil(c - a + 2 * pad), math.ceil(d - b + 2 * pad)); return self

    def data(self):
        """[[kolor, z, ścieżka, opcje], …] – format czytany przez stronę"""
        out = []
        for l in self.L:
            d = l['g'] if isinstance(l['g'], str) else pathd(l['g'], l['err'])
            if not d and not l.get('S'):
                continue
            o = {}
            if l.get('fine'): o['f'] = 1
            if l['G']: o['g'] = l['G']['id']
            if l.get('k'): o['k'] = l['k']
            q = lambda v: int(round(v * SC))
            for key, F in (('s', 0), ('t', 1)):  # s – nacięcia zawsze widoczne, t – drobne (tylko w większym rozmiarze)
                a = []
                for x in l.get('S', ()):
                    if bool(x.f) == bool(F): a += [q(x.a[0]), q(x.a[1]), q(x.c[0]) - q(x.a[0]), q(x.c[1]) - q(x.a[1]), q(x.b[0]) - q(x.a[0]), q(x.b[1]) - q(x.a[1]), max(1, q(x.w))]
                if a: o[key] = a
            a = [q(v) for x in l.get('O', ()) for v in x[:3]]
            if a: o['o'] = a
            out.append([l['c'], l['z'], d] + ([o] if o else []))
        gr = {}
        for l in self.L:
            if l['G'] and l['G']['id'] not in gr:
                q = l['G']; gr[q['id']] = {k: (int(round(v * SC)) if k in ('cx', 'cy') and v is not None else v) for k, v in q.items() if k != 'id'}
        r = {'v': [int(round(x * SC)) for x in self.vb], 'l': out}
        if gr: r['g'] = gr
        # sylwetka (h): zgrubny obrys całości – do miękkiego cienia i do pilnowania, żeby nic nie weszło pod tekst
        G = unary_union([l['g'].buffer(.4) for l in self.L if not isinstance(l['g'], str) and not l['g'].is_empty and l['c'] not in 'hs'])
        P = [G] if isinstance(G, Polygon) else list(G.geoms)
        G = unary_union([Polygon(q.exterior, [i for i in q.interiors if Polygon(i).area > 260]) for q in P if q.area > 20]).simplify(.35)
        r['h'] = pathd(clean(G), .9, 20, 34)
        a = self.meta.get('a') or (self.vb[0] + self.vb[2] / 2, self.vb[1] + self.vb[3]); r['a'] = [int(round(a[0] * SC)), int(round(a[1] * SC))]
        for k, v in self.meta.items():
            if k != 'a': r[k] = v
        return r

    def kotwica(self, x, y):
        self.meta['a'] = (x, y); return self


def dump(R, path):
    json.dump({r.name: r.data() for r in R}, open(path, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    for r in R:
        s = json.dumps(r.data(), separators=(',', ':')); print('%-18s %5.1f KB  %3d arkuszy  %d×%d' % (r.name, len(s) / 1024, len(r.L), r.vb[2], r.vb[3]))


# ------------------------------------------------------------------ rośliny
def tendril(x, y, ang, ln, turns=1.4, sgn=1, p=2.4, w0=4, w1=1.6, bend=0, n=90):
    """wąs pnącza: zakręca coraz ciaśniej. ang w stopniach (0 = w prawo, −90 = w górę)"""
    t = np.linspace(0, 1, n); th = rad(ang) + sgn * (2 * math.pi * turns * t ** p + rad(bend) * t); ds = ln / n
    L = np.c_[x + np.cumsum(np.cos(th)) * ds, y + np.cumsum(np.sin(th)) * ds]
    return tube(L, [(0, w0), (.6, (w0 + w1) / 2), (1, w1)], n=n // 2), L


def twig(L, w, leaves, l0=26, r=.56, col=None, bend=.1, both=False, ang=58, veins=True, rib=2.2):
    """gałązka: łodyga + listki z wyciętym nerwem; leaves = [(t, strona, skala)]"""
    st = tube(L, w); out = []
    for t, sd, s in leaves:
        p, a = at(L, t); l = l0 * s; g, m = leaf(l, l * r, bend * sd)
        g = cut(g, slit(np.c_[bend * sd * l * np.linspace(.1, .86, 12) ** 2, -l * np.linspace(.1, .86, 12)], rib * s, .6, .35)) if veins else g
        out.append(place(g, p[0], p[1], a + 90 + sd * ang))
    return st, out


def cupshape(o, u, w, d, stem=0):
    """kielich: o = środek otworu, u = kierunek w górę (ku brodawce), w = szerokość, d = głębokość"""
    o = np.array(o, float); u = np.array(u, float); u /= np.linalg.norm(u); n = np.array([-u[1], u[0]]); q = lambda a, b: tuple(o + n * a * w / 2 + u * b * d)
    return shape([q(-1.0, .34) + (1,), q(-.86, -.12), q(-.52, -.72), q(0, -1.0), q(.52, -.72), q(.86, -.12), q(1.0, .34) + (1,), q(.6, -.02), q(0, -.2), q(-.6, -.02)])


# ------------------------------------------------------------------ płatki i liście wzdłuż dowolnej krzywej (z zagięciem papieru wzdłuż nerwu)
def blade(L, w, peak=.45, base=.22, p1=1.0, p2=.8, side=0, n=46):
    """płat wzdłuż krzywej L: szerokość w w miejscu peak, nasada base (ułamek), ostry koniec. side = ±1: sama połówka"""
    R = resample(L, n); t = np.linspace(0, 1, n); N = norm(R)
    f = np.where(t < peak, base + (1 - base) * np.sin(np.pi / 2 * np.minimum(1, t / peak)) ** p1, np.cos(np.pi / 2 * np.clip((t - peak) / (1 - peak), 0, 1)) ** p2)
    h = (w / 2 * f)[:, None]
    a = R + N * h if side >= 0 else R; b = R - N * h if side <= 0 else R
    return poly(np.vstack([a, b[::-1]]))


def curl(x, y, ang, ln, k0=0, k1=0, n=40):
    """krzywa o zmiennym skręcie: ang – kierunek startu (0 = w prawo, −90 = w górę), k0,k1 – skręt (stopnie na całej długości) na początku i końcu"""
    t = np.linspace(0, 1, n); th = rad(ang) + np.cumsum(np.radians(k0 + (k1 - k0) * t)) / n; ds = ln / (n - 1)
    return np.c_[x + np.r_[0, np.cumsum(np.cos(th[:-1])) * ds], y + np.r_[0, np.cumsum(np.sin(th[:-1])) * ds]]


def bveins(L, w, n=4, vw=2.3, mw=2.8, peak=.45, base=.22, t0=.14, t1=.8, reach=.74, gap=1.5, lean=.55, fine=0, mid=True):
    """żyłkowanie płata wzdłuż krzywej"""
    R = resample(L, 121); T = tang(R); N = norm(R); out = []
    if mid:
        a, m, b = R[7], R[62], R[112]; out.append(SL(a, b, mw, c=2 * m - (a + b) / 2))
    for i in range(n):
        t = t0 + (t1 - t0) * (i / max(1, n - 1)); k = int(t * 120); t2 = min(1, t + .1)
        f = base + (1 - base) * math.sin(math.pi / 2 * min(1, t2 / peak)) if t2 < peak else math.cos(math.pi / 2 * (t2 - peak) / (1 - peak)) ** .8
        h = w / 2 * f * reach
        for s in (1, -1):
            p0 = R[k] + N[k] * s * (mw * .5 + gap); e = R[k] + N[k] * s * h + T[k] * h * lean
            if (h - mw * .5 - gap) < 2.5: continue
            out.append(SL(p0, e, vw * (1 - .25 * t), c=p0 + N[k] * s * h * .5 + T[k] * h * lean * .18, fine=fine))
    return out


class Lisc:
    """gotowy listek: arkusz, zagięta połówka w drugim tonie i wycięte nerwy"""
    def __init__(self, x, y, ang, ln, w, k0=0, k1=0, n=4, peak=.42, base=.16, **k):
        self.L = curl(x, y, ang, ln, k0, k1); self.g = blade(self.L, w, peak, base); self.v = bveins(self.L, w, n, peak=peak, base=base, **k); self.w = w; self.peak = peak; self.base = base

    def na(self, R, c1, c2=None, z=1, side=1, **k):
        R.add(c1, self.g, z, s=self.v, **k)
        if c2:
            h = inter(blade(self.L, self.w, self.peak, self.base, side=side), grow(self.g, -.15)); h = cut(h, *[x.geom() for x in self.v]); R.add(c2, h, 0, err=.35)
        return self


def fold_slits(A, B, F, amp, waves, w, t=(0.03, .97), ph=0, p=.55, n=90):
    """długie faliste rowki między krzywą A i B (fałdy błony śluzowej)"""
    A = resample(A, n); B = resample(B, n); T = np.linspace(0, 1, n); out = []
    for i, f in enumerate(F):
        L = A * (1 - f) + B * f; N = norm(L); L = L + N * (np.sin(T * math.pi * waves + ph + i * .5) * amp)[:, None]
        a, b = int(t[0] * (n - 1)), int(t[1] * (n - 1)); out.append(slit(L[a:b + 1], w if not callable(w) else w(i), p, .5, 44))
    return out


def lobes(L, wf, n, a=.62, pw=2.5, t0=0, t1=1, m=26):
    """segmenty (wypuklenia okrężnicy) – osobne płatki wzdłuż krzywej: lista (kształt, środek, kierunek, połowa szerokości)"""
    R = resample(L, 800); T = tang(R); N = norm(R); ln = length(L); d = ln * (t1 - t0) / n; out = []
    for i in range(n):
        t = t0 + (t1 - t0) * (i + .5) / n; q = int(t * 799); w = wf(t) / 2; th = np.linspace(0, 2 * math.pi, m, endpoint=False); P = []
        for x in th:
            u = math.copysign(abs(math.cos(x)) ** (2 / pw), math.cos(x)) * d * a; v = math.copysign(abs(math.sin(x)) ** (2 / pw), math.sin(x)) * w
            k = min(799, max(0, int(q + u / ln * 799))); P.append(tuple(R[k] + N[k] * v))
        out.append((shape(P), R[q], T[q], N[q], w))
    return out


def side(L, s, r=60):
    """pas po jednej stronie krzywej (do rozjaśniania połówki)"""
    R = resample(L, 260); N = norm(R); g = unary_union([Polygon([R[i], R[i + 1], R[i + 1] + N[i + 1] * s * r, R[i] + N[i] * s * r]).buffer(.05) for i in range(259)]); return clean(g)
