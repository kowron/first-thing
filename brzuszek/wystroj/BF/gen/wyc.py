"""Warsztat wycinankarski: geometria papieru (shapely), krzywe Hobby'ego, nacięcia, ząbki, koronki,
zapis do zwartych ścieżek SVG. Jednostka = 1; w pliku wynikowym liczby są w dziesiątych częściach.
Oś złożenia papieru to x = 0. Światło pada z góry, dlatego odbicie lustrzane niczego nie psuje."""
import math, random
import numpy as np
import shapely
from shapely.geometry import Polygon, MultiPolygon, LineString, Point, box, GeometryCollection
from shapely.ops import unary_union
from shapely import affinity as AF

PI = math.pi
D = PI / 180


# ------------------------------------------------------------------ krzywe
def _hobby(P, closed):
    """Punkty zespolone -> lista (z0,u,v,z1) segmentów Beziera (algorytm Hobby'ego, jak w METAFONT-cie)."""
    n = len(P)
    if n == 2 and not closed:
        a, b = P
        return [(a, a + (b - a) / 3, b - (b - a) / 3, b)]
    if closed:
        d = np.array([abs(P[(k + 1) % n] - P[k]) for k in range(n)])
        psi = np.array([np.angle((P[(k + 1) % n] - P[k]) / (P[k] - P[k - 1])) for k in range(n)])
        M = np.zeros((n, n)); r = np.zeros(n)
        for k in range(n):
            a, b = 1 / d[k - 1], 1 / d[k]
            M[k, (k - 1) % n] += a; M[k, k] += 2 * a + 2 * b; M[k, (k + 1) % n] += b
            r[k] = -2 * a * psi[k] - b * psi[(k + 1) % n]
        th = np.linalg.solve(M, r)
        ph = -psi - th
        segs = [(k, (k + 1) % n) for k in range(n)]
    else:
        d = np.array([abs(P[k + 1] - P[k]) for k in range(n - 1)])
        psi = np.zeros(n)
        for k in range(1, n - 1):
            psi[k] = np.angle((P[k + 1] - P[k]) / (P[k] - P[k - 1]))
        M = np.zeros((n, n)); r = np.zeros(n)
        M[0, 0] = 1; M[0, 1] = 1; r[0] = -psi[1]
        M[n - 1, n - 1] = 1; M[n - 1, n - 2] = 1
        for k in range(1, n - 1):
            a, b = 1 / d[k - 1], 1 / d[k]
            M[k, k - 1] = a; M[k, k] = 2 * a + 2 * b; M[k, k + 1] = b
            r[k] = -2 * a * psi[k] - b * psi[k + 1]
        th = np.linalg.solve(M, r)
        ph = -psi - th
        segs = [(k, k + 1) for k in range(n - 1)]

    def f(t, p):
        st, sp, ct, cp = math.sin(t), math.sin(p), math.cos(t), math.cos(p)
        return (2 + math.sqrt(2) * (st - sp / 16) * (sp - st / 16) * (ct - cp)) / \
               (3 * (1 + .5 * (math.sqrt(5) - 1) * ct + .5 * (3 - math.sqrt(5)) * cp))
    out = []
    for a, b in segs:
        z0, z1 = P[a], P[b]; t, p = th[a], ph[b]
        u = z0 + np.exp(1j * t) * (z1 - z0) * f(t, p)
        v = z1 - np.exp(-1j * p) * (z1 - z0) * f(p, t)
        out.append((z0, u, v, z1))
    return out


def _flat(segs, res=.9):
    out = []
    for z0, u, v, z1 in segs:
        L = abs(u - z0) + abs(v - u) + abs(z1 - v)
        n = max(4, min(60, int(L / res)))
        t = np.linspace(0, 1, n + 1)[:-1]
        out.append((1 - t) ** 3 * z0 + 3 * (1 - t) ** 2 * t * u + 3 * (1 - t) * t * t * v + t ** 3 * z1)
    z = np.concatenate(out + [np.array([segs[-1][3]])])
    return np.column_stack([z.real, z.imag])


def _parse(s):
    P, C = [], []
    for tok in s.split():
        c = tok.endswith('!')
        x, y = tok.rstrip('!').split(',')
        P.append(complex(float(x), float(y))); C.append(c)
    return P, C


def curve(s, closed=False, res=.9):
    """Krzywa przez punkty "x,y x,y! …" (! = ostry narożnik). Zwraca tablicę punktów."""
    P, C = _parse(s) if isinstance(s, str) else ([complex(*p) for p in s], [False] * len(s))
    if closed and not any(C):
        return _flat(_hobby(P, True), res)
    if closed:
        k = C.index(True); P = P[k:] + P[:k] + [P[k]]; C = C[k:] + C[:k] + [True]
    idx = [0] + [i for i in range(1, len(P) - 1) if C[i]] + [len(P) - 1]
    segs = []
    for a, b in zip(idx, idx[1:]):
        segs += _hobby(P[a:b + 1], False)
    return _flat(segs, res)


def shape(s, res=.9):
    return Polygon(curve(s, True, res)).buffer(0)


def sym(s, res=.9):
    """Kształt symetryczny z prawej połowy: "0,y x,y … 0,y2" (pierwszy i ostatni punkt na osi)."""
    P, C = _parse(s)
    P2 = P + [complex(-p.real, p.imag) for p in P[1:-1][::-1]]
    C2 = C + C[1:-1][::-1]
    return shape(' '.join('%r,%r%s' % (p.real, p.imag, '!' if c else '') for p, c in zip(P2, C2)), res)


def mir(g):
    return AF.scale(g, -1, 1, origin=(0, 0))


def both(*g):
    g = unary_union(list(g))
    return unary_union([g, mir(g)])


class Path:
    """Krzywa z parametrem długości: at(s) -> (x, y, kąt stycznej w stopniach)."""
    def __init__(s, pts, closed=False):
        pts = np.asarray(pts, float)
        if closed and np.hypot(*(pts[0] - pts[-1])) > 1e-6:
            pts = np.vstack([pts, pts[:1]])
        d = np.hypot(*np.diff(pts, axis=0).T); keep = np.concatenate([[True], d > 1e-9])
        s.p = pts[keep]; s.closed = closed
        s.s = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(s.p, axis=0).T))]); s.L = s.s[-1]

    def xy(s, u):
        if s.closed: u = u % s.L
        return float(np.interp(u, s.s, s.p[:, 0])), float(np.interp(u, s.s, s.p[:, 1]))

    def at(s, u, h=1.2):
        x, y = s.xy(u)
        a, b = (u - h, u + h) if s.closed else (max(0, u - h), min(s.L, u + h))
        x0, y0 = s.xy(a); x1, y1 = s.xy(b)
        return x, y, math.degrees(math.atan2(y1 - y0, x1 - x0))

    def pts(s, n):
        return [s.at(s.L * (i + .5) / n if s.closed else s.L * i / (n - 1)) for i in range(n)]

    def sub(s, a, b, n=60):
        return np.array([s.xy(a + (b - a) * i / n) for i in range(n + 1)])


def ring(g, start='top', ccw=False):
    """Zewnętrzny brzeg wielokąta jako Path, od punktu na górze (albo najbliższego podanemu), zgodnie z ruchem wskazówek."""
    if g.geom_type != 'Polygon':
        g = max(g.geoms, key=lambda x: x.area)
    c = np.array(g.exterior.coords)[:-1]
    if g.exterior.is_ccw == ccw:   # w układzie z y w dół: ccw w matematyce = zgodnie z zegarem na ekranie
        c = c[::-1]
    if start == 'top':
        k = int(np.argmin(c[:, 1] + abs(c[:, 0]) * 1e-3))
    else:
        k = int(np.argmin(np.hypot(c[:, 0] - start[0], c[:, 1] - start[1])))
    c = np.vstack([c[k:], c[:k]])
    if start == 'top' and c[:, 0].min() < 0 < c[:, 0].max():  # dokładny punkt na osi
        a, b = c[-1], c[0]
        for a, b in ((c[-1], c[0]), (c[0], c[1])):
            if a[0] * b[0] < 0:
                t = a[0] / (a[0] - b[0]); q = a + (b - a) * t
                c = np.vstack([q, c[1:] if a is c[0] or (a == c[0]).all() else c])
                break
    return Path(c, True)


# ------------------------------------------------------------------ kształty podstawowe (rosną wzdłuż +x od 0,0)
def T(g, x=0, y=0, a=0, s=1, sy=None):
    if s != 1 or sy is not None:
        g = AF.scale(g, s, s if sy is None else sy, origin=(0, 0))
    if a: g = AF.rotate(g, a, origin=(0, 0))
    return AF.translate(g, x, y)


def circ(x, y, r, q=10):
    return Point(x, y).buffer(r, quad_segs=q)


def ell(x, y, rx, ry, a=0):
    return AF.translate(AF.rotate(AF.scale(Point(0, 0).buffer(1, quad_segs=14), rx, ry, origin=(0, 0)), a, origin=(0, 0)), x, y)


def drop(L, W, m=1.35, n=22):
    """kropla: szpic w 0,0, obły koniec w L (dwa warianty pękatości, żeby dało się ją zapisać skrótem)"""
    m = 1.0 if m <= 1.02 else 1.2
    t = np.linspace(0, 2 * PI, 2 * n + 1)[:-1]
    x = (1 - np.cos(t)) / 2 * L; y = np.sin(t) * np.sin(t / 2) ** m
    k = np.abs(y).max()
    return Polygon(np.column_stack([x, y / k * W / 2])).buffer(0)


def drop0(L, W, m=1.35):
    """kropla odwrócona: obły koniec przy 0,0"""
    return T(AF.rotate(drop(L, W, m), 180, origin=(0, 0)), L, 0)


def almond(L, W, n=12):
    """migdał: dwa łuki, oba końce ostre"""
    h = W / 2; R = (L * L / 4 + h * h) / (2 * h); a0 = math.asin(min(1, L / 2 / R)); a = np.linspace(-a0, a0, n)
    up = np.column_stack([L / 2 + R * np.sin(a), h - R + R * np.cos(a)])
    lo = np.column_stack([L / 2 + R * np.sin(a[::-1]), -(h - R + R * np.cos(a[::-1]))])
    return Polygon(np.vstack([up, lo[1:-1]])).buffer(0)


def leaf(L, W, k=.38, n=16):
    """liść: ostry koniec w L, najszerszy w k*L"""
    return shape('0,0! %f,%f %f,0! %f,%f' % (L * k, W / 2, L, L * k, -W / 2), res=.6)


def nick(L, W, c=.18):
    """nacięcie nożyczek: wąski klin o lekko wklęsłych bokach, podstawa w 0 (szerokość W), szpic w L"""
    return Polygon([(-.6, -W / 2), (0, -W / 2), (L * .5, -W / 2 * (.5 - c)), (L, 0), (L * .5, W / 2 * (.5 - c)), (0, W / 2), (-.6, W / 2)])


def tri(L, W):
    return Polygon([(-.5, -W / 2), (0, -W / 2), (L, 0), (0, W / 2), (-.5, W / 2)])


def cres(R, w, a, taper=1.0):
    """sierp: łuk promienia R (środek 0,0), grubość w, rozwarcie a stopni, środek łuku na +x"""
    t = np.linspace(-a / 2, a / 2, 25) * D; k = w / 2 * np.cos(np.linspace(-PI / 2, PI / 2, 25)) ** taper
    o = np.column_stack([(R + k) * np.cos(t), (R + k) * np.sin(t)]); i = np.column_stack([(R - k) * np.cos(t), (R - k) * np.sin(t)])
    return Polygon(np.vstack([o, i[::-1]])).buffer(0)


def heart(s=10):
    return shape('0,0! %f,%f %f,%f %f,%f %f,0! %f,%f %f,%f %f,%f' % (s * .55, -s * .5, s * 1.0, -s * .52, s * 1.08, -s * .2, s * .86, s * 1.08, s * .2, s * 1.0, s * .52, s * .55, s * .5), res=.5)


def ribbon(pts, w, cap=True, n=70):
    """wstęga wzdłuż krzywej; w – liczba albo funkcja t∈[0,1] → szerokość"""
    p = Path(pts); f = w if callable(w) else (lambda t: w); L, R = [], []
    n = max(n, int(p.L / 2.2)) if p.L > 60 else n
    for i in range(n + 1):
        t = i / n; x, y, a = p.at(p.L * t); k = f(t) / 2; a *= D
        L.append((x + k * math.sin(a), y - k * math.cos(a))); R.append((x - k * math.sin(a), y + k * math.cos(a)))
    g = Polygon(L + R[::-1]).buffer(0)
    if cap:
        x, y = p.xy(0); x1, y1 = p.xy(p.L); G = [g]
        if f(0) > .3: G.append(circ(x, y, f(0) / 2))
        if f(1) > .3: G.append(circ(x1, y1, f(1) / 2))
        g = unary_union(G)
    return g


# ------------------------------------------------------------------ zdobienie
def U(*g):
    L = []
    for x in g:
        if x is None: continue
        L += list(x) if isinstance(x, (list, tuple)) else [x]
    return unary_union(L)


def cut(g, *h):
    return g.difference(U(*h))


def fill(g, amin=1e9):
    """zalewa dziury mniejsze niż amin (podkład bez przypadkowych prześwitów)"""
    G = [g] if g.geom_type == 'Polygon' else [x for x in g.geoms if x.geom_type == 'Polygon']
    return unary_union([Polygon(p.exterior, [h for h in p.interiors if Polygon(h).area >= amin]) for p in G])


def soft(g, r=.4):
    """wygładza szwy po cięciu: znikają drzazgi, wewnętrzne kąty robią się jak spod nożyczek"""
    return g.buffer(-r, quad_segs=4).buffer(2 * r, quad_segs=4).buffer(-r, quad_segs=4)


def rowof(path, n, fn, side=0, off=0, a0=0, a1=None, inc=True):
    """n ozdób wzdłuż Path (od a0 do a1 długości); fn(i, t) -> kształt; side = kąt względem stycznej (−90 = na zewnątrz przy ruchu zgodnym z zegarem)"""
    a1 = path.L if a1 is None else a1; out = []
    for i in range(n):
        t = (i + .5) / n if (path.closed or not inc) else (i / (n - 1) if n > 1 else .5)
        x, y, a = path.at(a0 + (a1 - a0) * t); g = fn(i, t)
        if g is None: continue
        b = (a + side) * D
        out.append(T(g, x + math.cos(b) * off, y + math.sin(b) * off, a + side))
    return out


def scallop(g, step, r=None, out=0, start='top'):
    """brzeg w falbankę: półkola co step"""
    p = ring(g, start); n = max(3, round(p.L / step)); s = p.L / n; r = r or s * .56
    return U(g, rowof(p, n, lambda i, t: circ(0, 0, r, 7), -90, out))


def lace(g, step, r=None, hole=1.3, out=1.4, start='top', skip=None, h2=None):
    """koronka: falbanka z dziurką w każdym ząbku; skip(x,y) – gdzie jej nie robić"""
    p = ring(g, start); n = max(3, round(p.L / step)); s = p.L / n; r = r or s * .56; A, H = [], []
    for i in range(n):
        x, y, a = p.at(s * (i + .5))
        if skip and skip(x, y): continue
        b = (a - 90) * D; A.append(circ(x, y, r, 8))
        if hole: H.append(circ(x + math.cos(b) * out, y + math.sin(b) * out, hole, 6) if h2 is None else T(h2, x + math.cos(b) * out, y + math.sin(b) * out, a - 90))
    return U(g, A).difference(U(H)) if H else U(g, A)


def halfring(g):
    """prawa połowa brzegu kształtu symetrycznego: od osi u góry do osi u dołu"""
    if g.geom_type != 'Polygon': g = max(g.geoms, key=lambda x: x.area)
    h = g.buffer(0).intersection(box(0, -2000, 2000, 2000))
    if h.geom_type != 'Polygon': h = max(h.geoms, key=lambda x: x.area)
    c = np.array(h.exterior.coords)[:-1]
    if not h.exterior.is_ccw: c = c[::-1]            # zgodnie z zegarem na ekranie
    on = np.where(np.abs(c[:, 0]) < 1e-6)[0]; k = on[int(np.argmin(c[on, 1]))]
    c = np.vstack([c[k:], c[:k]]); on = np.where(np.abs(c[:, 0]) < 1e-6)[0]; e = on[int(np.argmax(c[on, 1]))]
    return Path(c[:e + 1])


def slace(g, step, r=None, hole=1.3, out=1.4, skip=None, h2=None):
    """koronka dla kształtu symetrycznego (ząbki lustrzane względem osi)"""
    p = halfring(g); n = max(2, round(p.L / step)); s = p.L / n; r = r or s * .56; A, H = [], []
    for i in range(n):
        x, y, a = p.at(s * (i + .5)); b = (a - 90) * D
        if skip and skip(x, y): continue
        A.append(circ(x, y, r, 8))
        if hole: H.append(circ(x + math.cos(b) * out, y + math.sin(b) * out, hole, 6) if h2 is None else T(h2, x + math.cos(b) * out, y + math.sin(b) * out, a - 90))
    return U(g, both(*A)).difference(both(*H)) if H else U(g, both(*A))


def srow(p, n, fn, side=0, off=0, a0=0, a1=None, inc=False):
    """rząd ozdób na prawej połowie + odbicie"""
    return both(*rowof(p, n, fn, side, off, a0, a1, inc))


def spinked(g, step, depth):
    p = halfring(g); n = max(2, round(p.L / step)); s = p.L / n
    return U(g, both(*[T(tri(depth, s * 1.02), *p.at(s * (i + .5))[:2], p.at(s * (i + .5))[2] - 90) for i in range(n)]))


def pinked(g, step, depth, start='top'):
    """brzeg w ostre ząbki (nożyczki pilotki)"""
    p = ring(g, start); n = max(3, round(p.L / step)); s = p.L / n
    return U(g, rowof(p, n, lambda i, t: tri(depth, s * 1.02), -90))


def nicked(g, step, depth, w=None, start='top', env=None):
    """nacięcia od brzegu do środka"""
    p = ring(g, start); n = max(3, round(p.L / step)); s = p.L / n; w = w or s * .5
    return cut(g, rowof(p, n, lambda i, t: nick(depth * (env(t) if env else 1), w), 90, -.2))


def eyelets(g, inset, step, r, start='top', shape_=None):
    """rząd dziurek w stałej odległości od brzegu"""
    q = g.buffer(-inset, quad_segs=8)
    if q.is_empty: return []
    p = ring(q, start); n = max(3, round(p.L / step))
    return rowof(p, n, (lambda i, t: circ(0, 0, r, 6)) if shape_ is None else shape_, 90)


def channel(g, d, w, n=0, gap=3, start='top', phase=.5):
    """wycięty kanał równoległy do brzegu, przerywany mostkami (n mostków)"""
    a = g.buffer(-d, quad_segs=8); b = g.buffer(-d - w, quad_segs=8); c = a.difference(b)
    if n:
        p = ring(g.buffer(-d - w / 2, quad_segs=8), start); L = p.L
        for i in range(n):
            x, y, ang = p.at(L * (i + phase) / n)
            c = c.difference(T(box(-gap / 2, -w * 2, gap / 2, w * 2), x, y, ang))
    return c.buffer(-w * .22, quad_segs=5).buffer(w * .22, quad_segs=5)


def ray(g, x, y, a, far=900):
    """odległość od (x,y) do brzegu g w kierunku a (stopnie)"""
    l = LineString([(x, y), (x + far * math.cos(a * D), y + far * math.sin(a * D))]).intersection(g)
    if l.is_empty: return 0
    m = 0
    for q in (l.geoms if hasattr(l, 'geoms') else [l]):
        for c in q.coords: m = max(m, math.hypot(c[0] - x, c[1] - y))
    return m


def star(n, r1, r2, a0=-90, round_=0):
    P = []
    for i in range(2 * n):
        r = r2 if i % 2 == 0 else r1; a = (a0 + i * 180 / n) * D
        P.append((r * math.cos(a), r * math.sin(a)))
    g = Polygon(P)
    return g.buffer(-round_).buffer(2 * round_).buffer(-round_) if round_ else g


def around(n, fn, r=0, a0=-90, x=0, y=0):
    """n ozdób promieniście"""
    return [T(fn(i), x + r * math.cos((a0 + 360 * i / n) * D), y + r * math.sin((a0 + 360 * i / n) * D), a0 + 360 * i / n) for i in range(n)]


# ------------------------------------------------------------------ dopasowanie krzywych (Schneider) i zapis ścieżki
def _bez(c, t):
    t = np.asarray(t)[:, None]
    return (1 - t) ** 3 * c[0] + 3 * (1 - t) ** 2 * t * c[1] + 3 * (1 - t) * t * t * c[2] + t ** 3 * c[3]


def _fit(P, t0, t1, tol, out, depth=0):
    n = len(P)
    if n == 2:
        d = np.hypot(*(P[1] - P[0])) / 3
        out.append((P[0], P[0] + t0 * d, P[1] + t1 * d, P[1])); return
    s = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(P, axis=0).T))]); u = s / s[-1]
    for it in range(5):
        b0, b1, b2, b3 = (1 - u) ** 3, 3 * u * (1 - u) ** 2, 3 * u * u * (1 - u), u ** 3
        A1 = t0[None, :] * b1[:, None]; A2 = t1[None, :] * b2[:, None]
        X = P - (P[0][None, :] * (b0 + b1)[:, None] + P[-1][None, :] * (b2 + b3)[:, None])
        c00, c01, c11 = (A1 * A1).sum(), (A1 * A2).sum(), (A2 * A2).sum(); x0, x1 = (A1 * X).sum(), (A2 * X).sum()
        det = c00 * c11 - c01 * c01; sl = s[-1]
        if abs(det) > 1e-9:
            a1 = (x0 * c11 - x1 * c01) / det; a2 = (c00 * x1 - c01 * x0) / det
        else: a1 = a2 = 0
        if a1 < 1e-3 * sl or a2 < 1e-3 * sl or a1 > sl * 1.5 or a2 > sl * 1.5:
            a1 = a2 = np.hypot(*(P[-1] - P[0])) / 3
        c = np.array([P[0], P[0] + t0 * a1, P[-1] + t1 * a2, P[-1]])
        q = _bez(c, u) - P; e = np.hypot(q[:, 0], q[:, 1]); k = int(np.argmax(e)); m = e[k]
        if m < tol:
            out.append(tuple(c)); return
        if m > tol * 9: break
        d1 = 3 * np.diff(c, axis=0); d2 = 2 * np.diff(d1, axis=0); uu = u[:, None]
        q1 = (1 - uu) ** 2 * d1[0] + 2 * (1 - uu) * uu * d1[1] + uu ** 2 * d1[2]; q2 = (1 - uu) * d2[0] + uu * d2[1]
        num = (q * q1).sum(1); den = (q1 * q1).sum(1) + (q * q2).sum(1)
        u = np.clip(np.where(np.abs(den) > 1e-12, u - num / np.where(den == 0, 1, den), u), 0, 1)
        if (np.diff(u) <= 0).any(): u = s / s[-1]; break
    k = max(1, min(n - 2, k)); w = 2
    a, b = P[max(0, k - w)], P[min(n - 1, k + w)]; tc = a - b; L = np.hypot(*tc) or 1; tc = tc / L
    _fit(P[:k + 1], t0, tc, tol, out, depth + 1); _fit(P[k:], -tc, t1, tol, out, depth + 1)


def _unit(v):
    L = math.hypot(v[0], v[1]) or 1
    return np.array([v[0] / L, v[1] / L])


def corners(c, corner=38, win=.6, gap=2.2):
    """zagęszczona łamana i indeksy ostrych narożników (zwrot większy niż corner na odcinku win)"""
    c = np.asarray(c, float)
    if np.hypot(*(c[0] - c[-1])) < 1e-9: c = c[:-1]
    d = np.hypot(*(np.roll(c, -1, 0) - c).T); c = c[d > 1e-6]; n = len(c)
    if n < 3: return c, []
    # zagęszczenie długich prostych odcinków (błąd dopasowania mierzymy w wierzchołkach)
    out = []
    for i in range(n):
        a, b = c[i], c[(i + 1) % n]; L = np.hypot(*(b - a)); m = int(L // gap)
        out.append(a); out += [a + (b - a) * j / (m + 1) for j in range(1, m + 1)]
    c = np.array(out); n = len(c)
    a = np.roll(c, 1, 0); b = np.roll(c, -1, 0); v1, v2 = c - a, b - c
    turn = np.degrees(np.arctan2(v1[:, 0] * v2[:, 1] - v1[:, 1] * v2[:, 0], (v1 * v2).sum(1)))
    sl = np.hypot(*v2.T); pos = np.concatenate([[0], np.cumsum(sl)])[:-1]; tot = sl.sum()
    K = []
    cand = np.where(np.abs(turn) > 6)[0]
    grp = []
    for i in cand:                      # sąsiednie zwroty w tym samym kierunku na krótkim łuku = jeden narożnik
        if grp and pos[i] - pos[grp[-1][-1]] < win * .55 and pos[i] - pos[grp[-1][0]] < win * 1.6 and turn[i] * turn[grp[-1][0]] > 0: grp[-1].append(int(i))
        else: grp.append([int(i)])
    if len(grp) > 1 and pos[grp[0][0]] + tot - pos[grp[-1][-1]] < win * .55 and turn[grp[0][0]] * turn[grp[-1][0]] > 0:
        grp[0] = grp.pop() + grp[0]
    for g in grp:
        if abs(turn[g].sum()) > corner: K.append(g[len(g) // 2])
    K = sorted(set(K))
    return c, K


def _circ3(a, b, c):
    ax, ay, bx, by, cx, cy = *a, *b, *c; d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    if abs(d) < 1e-6: return None
    ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d
    uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d
    return np.array([ux, uy]), math.hypot(ax - ux, ay - uy)


def fit_ring(c, tol=.16, K=None):
    """zamknięta łamana -> segmenty: Bezier (z0,u,v,z1), prosta (z0,None,None,z1) albo łuk okręgu (z0,'a',(r,flaga),z1)"""
    c, K = corners(c) if K is None else (c, K); n = len(c)
    if n < 3: return []
    out = []
    if not K:   # gładki pierścień: dzielimy w 2 miejscach ze wspólną styczną
        k = n // 2; P = np.vstack([c, c[:1]])
        ta = _unit(c[1] - c[-1]); tb = _unit(c[(k + 1) % n] - c[k - 1])
        _fit(P[:k + 1], ta, -tb, tol, out); _fit(P[k:], tb, -ta, tol, out); return out
    for i, k in enumerate(K):
        e = K[(i + 1) % len(K)]
        P = c[k:e + 1] if e > k else np.vstack([c[k:], c[:e + 1]])
        if len(P) == 2:
            out.append((P[0], None, None, P[1])); continue
        if np.hypot(*(P[-1] - P[0])) < 1e-6:      # jeden narożnik: pętla – dzielimy w najdalszym punkcie
            m = int(np.argmax(np.hypot(*(P - P[0]).T))); m = max(2, min(len(P) - 3, m)); tb = _unit(P[m + 1] - P[m - 1]); j = min(2, m)
            _fit(P[:m + 1], _unit(P[j] - P[0]), -tb, tol, out); _fit(P[m:], tb, _unit(P[-1 - j] - P[-1]), tol, out); continue
        if len(P) >= 5:                         # łuk okręgu (ząbek koronki)
            q = _circ3(P[0], P[len(P) // 2], P[-1])
            if q is not None and q[1] < 70 and np.abs(np.hypot(*(P - q[0]).T) - q[1]).max() < tol * .7:
                v = np.unwrap(np.arctan2(P[:, 1] - q[0][1], P[:, 0] - q[0][0])); sp = v[-1] - v[0]
                if abs(sp) > .5: out.append((P[0], 'a', (q[1], (1 if sp > 0 else 0) + (2 if abs(sp) > PI else 0)), P[-1])); continue
        # odcinek prosty?
        nrm = _unit((P[-1] - P[0])[::-1] * np.array([1, -1]))
        if np.abs(((P - P[0]) * nrm).sum(1)).max() < tol * .7:
            out.append((P[0], None, None, P[-1])); continue
        j = min(2, len(P) - 1)
        _fit(P, _unit(P[min(j, len(P) - 1)] - P[0]) if len(P) > 3 else _unit(P[1] - P[0]), _unit(P[-1 - j] - P[-1]) if len(P) > 3 else _unit(P[-2] - P[-1]), tol, out)
    return out


def _num(L):
    s = ''
    for v in L:
        t = str(int(v)); s += t if (not s or t[0] == '-') else ' ' + t
    return s


_DROP = {}
def _ideal(kind, L, W):
    if kind == 'E': return almond(L, W)
    return drop(L, W, 1.0 if kind == 'D' else 1.2)


def _prim(c, K, k):
    """czy pierścień to kropla (jeden narożnik) albo migdał (dwa)? -> skrót „D x y L W kąt·2”"""
    if len(K) not in (1, 2) or len(c) < 6: return None
    T_ = c[K[0]]
    if len(K) == 1: F = c[int(np.argmax(np.hypot(*(c - T_).T)))]
    else: F = c[K[1]]
    v = F - T_; L = math.hypot(*v)
    if L < 1.6: return None
    u = v / L; nrm = np.array([-u[1], u[0]]); q = (c - T_) @ nrm; x = (c - T_) @ u; W = q.max() - q.min()
    if abs(q.max() + q.min()) > .16 + .02 * W or x.min() < -.25 or x.max() > L + .25 or W < .8: return None
    loc = np.column_stack([x, q])
    for kind in (('D', 'B') if len(K) == 1 else ('E',)):
        g = _ideal(kind, L, W)
        if g.is_empty or g.geom_type != 'Polygon': continue
        e = g.exterior; m = max(e.distance(Point(p)) for p in loc[::max(1, len(loc) // 40)])
        if m < .20 + .006 * L:
            a = round(math.degrees(math.atan2(u[1], u[0])) * 2) % 720
            return kind + _num([round(T_[0] * k), round(T_[1] * k), round(L * k), round(W * k), a])
    return None


def ring_d(c, tol=.16, k=10):
    c = np.asarray(c, float); q = c[:-1] if np.hypot(*(c[0] - c[-1])) < 1e-9 else c
    if len(q) >= 12:                       # okrąg? -> skrót „O cx cy r” (rozwija go JS)
        m = (q.min(0) + q.max(0)) / 2; rr = np.hypot(*(q - m).T)
        if rr.max() - rr.min() < .05 * rr.mean() and rr.max() - rr.min() < .4:
            return 'O' + _num([round(m[0] * k), round(m[1] * k), round(rr.mean() * k)])
    cc, K = corners(c); p = _prim(cc, K, k)
    if p: return p
    S = fit_ring(cc, tol, K)
    if not S: return ''
    R = lambda p: (round(p[0] * k), round(p[1] * k))
    x, y = R(S[0][0]); d = 'M' + _num([x, y]); last = ''
    for z0, u, v, z1 in S:
        X, Y = R(z1)
        if u is None:
            if X == x and Y == y: continue
            if Y == y: q, cmd = _num([X - x]), 'h'
            elif X == x: q, cmd = _num([Y - y]), 'v'
            else: q, cmd = _num([X - x, Y - y]), 'l'
        elif isinstance(u, str):
            q, cmd = _num([round(v[0] * k), v[1], X - x, Y - y]), 'S'
        else:
            a, b = R(u), R(v); q, cmd = _num([a[0] - x, a[1] - y, b[0] - x, b[1] - y, X - x, Y - y]), 'c'
        d += (('' if q[0] == '-' else ' ') if cmd == last and cmd != 'M' else cmd) + q; last = cmd
        x, y = X, Y
    return d + 'z'


def rings_of(g, amin=.6):
    out = []
    G = [g] if g.geom_type == 'Polygon' else [x for x in getattr(g, 'geoms', []) if x.geom_type == 'Polygon']
    for p in G:
        if p.area < amin: continue
        out.append(np.array(p.exterior.coords))
        for h in p.interiors:
            if Polygon(h).area >= amin * .6: out.append(np.array(h.coords))
    return out


class Piece:
    """Jedna naklejanka: warstwy papieru od spodu. add(kolor, kształt); kolory: 1..5 = --w1..--w5, 6 = biały papier, 7 = bardzo ciemny."""
    def __init__(s, id, symm=False, tol=.16):
        s.id = id; s.symm = symm; s.L = []; s.tol = tol; s.meta = {}

    def add(s, c, g, **o):
        g = soft(g, o.pop('soft', .3)) if o.get('soft', .3) else g
        s.L.append((c, g, o)); return g

    def bounds(s):
        return unary_union([g for _, g, _ in s.L]).bounds

    def hull(s, k):
        """uproszczony obrys (do omijania tekstu): lista x,y"""
        g = fill(U(*[g for _, g, _ in s.L]).buffer(3)); g = max(g.geoms, key=lambda x: x.area) if g.geom_type != 'Polygon' else g
        g = g.buffer(6).buffer(-5).simplify(4)
        return [round(v * k) for p in list(g.exterior.coords)[:-1] for v in p]

    def data(s, k=10):
        out = []
        for c, g, o in s.L:
            F = H = ''
            for r in rings_of(g):
                if s.symm:
                    x0, x1 = r[:, 0].min(), r[:, 0].max()
                    if x0 >= -.05 and x1 > .5: H += ring_d(r, o.get('tol', s.tol), k); continue
                    if x1 <= .05 and x0 < -.5: continue
                F += ring_d(r, o.get('tol', s.tol), k)
            out.append([c, F, H, o.get('f', '')])
        b = s.bounds()
        return {'b': [round(v * k) for v in b], 'h': s.hull(k), 'L': out, **s.meta}
