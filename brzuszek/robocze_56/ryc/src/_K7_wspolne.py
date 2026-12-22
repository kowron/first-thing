"""Pomocnik zlecenia K7: blada miednica od przodu, nerki, moczowód o zmiennej szerokości, tkanka jamista."""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _P1_wspolne import *
import _P1_wspolne as P1
from shapely.geometry import box
from shapely import affinity

ROB = '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/robocze_K7'


def lustro(cx, s, pts):
    """(dx, y) -> (x, y); s=+1 strona lewa ciała (prawa rysunku), s=-1 prawa ciała."""
    return [(cx + s * x, y) for x, y in pts]


def zamk(pts, tol=.12, n=10):
    return polyline(P1._dec(cr_pts(pts, n, True), tol)) + 'Z'


def otw(pts, tol=.12, n=10):
    return polyline(P1._dec(cr_pts(pts, n), tol))


def odcinki(*segs, n=10, tol=.12, closed=True):
    """Kontur z gładkich odcinków; na styku odcinków ostry narożnik."""
    P_ = []
    for s in segs:
        c = cr_pts(s, n) if len(s) > 2 else list(s)
        P_ += c if not P_ else c[1:] if P_[-1] == c[0] else c
    return polyline(P1._dec(P_, tol)) + ('Z' if closed else '')


def grupa(S, op=None, extra=''):
    S.add('<g%s%s>' % (' style="opacity:%s"' % op if op else '', ' ' + extra if extra else ''))


# ---------------------------------------------------------------- blada miednica od przodu (dx od linii pośrodkowej, y)
BIODRO = [(45, 270), (52, 250), (67, 232), (88, 221), (112, 216), (136, 220), (154, 234), (163, 254), (165, 274), (162, 290), (156, 299), (148, 305), (145, 314), (143, 328), (134, 341),
          (130, 366), (125, 396), (115, 420), (108, 446), (102, 474), (95, 496), (83, 508), (70, 507), (58, 497), (43, 484), (26, 475), (12, 470), (3.5, 467), (3.5, 426),
          (14, 420), (34, 416), (60, 402), (76, 384), (82, 360), (78, 334), (62, 316), (50, 304), (44, 290)]
KRESA = [(50, 304), (62, 314), (76, 332), (82, 356), (77, 382), (60, 401), (36, 414), (14, 419), (4, 424)]
OTWOR = [(36, 442), (48, 431), (68, 428), (86, 438), (91, 456), (84, 476), (72, 487), (56, 477), (41, 461)]
KRZYZ = [(0, 283.5), (24, 282), (40, 285), (53, 298), (54, 320), (46, 344), (36, 366), (24, 388), (11, 402), (0, 405)]
OTW_KRZ = [(21, 312, 5, 3.6), (20, 331, 4.6, 3.3), (17.5, 349, 4, 3), (14.5, 365, 3.4, 2.6)]
KOLEC = [(82, 366), (74, 380), (60, 388), (53, 393), (56, 398), (64, 402), (76, 404), (92, 400)]


def miednica(S, cx, op=.8, nazwa='mi', maska=None):
    """Blade tło: kość krzyżowa, kości biodrowe, kresa graniczna, stawy krzyżowo-biodrowe, kolce kulszowe. Zwraca funkcję rysującą spojenie."""
    grupa(S, op, maska or '')
    kos = S.lingrad(nazwa + '-b', cx - 150, 220, cx + 130, 480, [(0, 'bone', .75), (.5, 'bone', .9), (1, 'bone', 1)], 'userSpaceOnUse')
    # wnętrze miednicy małej: powierzchnia widoczna przez wchód (ciemniejsza)
    for s in (-1, 1):
        d = zamk(lustro(cx, s, [(50, 304), (62, 314), (76, 332), (82, 356), (77, 384), (62, 408), (56, 412), (50, 404), (52, 372), (44, 340)]))
        S.path(d, fill='bone', fop=.55)
        S.path(d, fill='yel', fop=.1)
    for s in (-1, 1):
        k = zamk(lustro(cx, s, KOLEC))
        S.path(k, fill='bone')
        S.path(k, fill='yel', fop=.12)
        S.path(k, stroke='cc', sw=1.3, sop=.8)
    for s in (-1, 1):
        P_ = lustro(cx, s, BIODRO)
        d = zamk(P_)
        o = zamk(lustro(cx, s, OTWOR))
        nm = nazwa + ('l' if s > 0 else 'p')
        S.path(d + o, fill='bg', attrs='fill-rule="evenodd"')
        S.path(d + o, fill=kos, attrs='fill-rule="evenodd"')
        S.add('<g %s>' % S.clip(nm, d))
        # dół biodrowy i światło
        miekki(S, lustro(cx, s, [(80, 250), (110, 236), (134, 252), (132, 286), (110, 318), (88, 318), (72, 290)]), 'yel', .1, 9, n=5, tol=.6)
        miekki(S, lustro(cx, s, [(104, 396), (118, 372), (124, 352), (118, 344), (104, 352), (98, 376)]), 'yel', .12, 5, n=4, tol=.6)
        S.path(otw(lustro(cx, s, [(60, 258), (82, 236), (110, 225), (134, 232), (146, 250)])), stroke='bg', sw=5, sop=.55)
        S.path(otw(lustro(cx, s, [(118, 336), (104, 350), (98, 374), (104, 398), (112, 410)])), stroke='cc', sw=1, sop=.22)
        S.eg()
        S.path(d + o, stroke='cc', sw=1.2, sop=.42)
    # kość krzyżowa
    L = lustro(cx, 1, KRZYZ)
    d = zamk(L + lustro(cx, -1, KRZYZ)[::-1][1:-1])
    S.path(d, fill='bg')
    S.path(d, fill=S.lingrad(nazwa + '-k', cx, 284, cx, 405, [(0, 'bone', .8), (1, 'bone', 1)], 'userSpaceOnUse'))
    S.path(d, stroke='cc', sw=1.1, sop=.42)
    for x, y, rx, ry in OTW_KRZ:
        for s in (-1, 1):
            S.ellipse(cx + s * x, y, rx, ry, fill='cc', fop=.13, stroke='cc', sw=.8, sop=.25, rot=s * 18)
    for y, w in ((321, 14), (340, 13), (357, 11), (373, 9)):
        S.path(otw([(cx - w, y - 1), (cx, y + 1.4), (cx + w, y - 1)]), stroke='cc', sw=1, sop=.2)
    for y, w in ((409, 7), (417, 5), (424, 3.4)):
        S.ellipse(cx, y, w, 4, fill='bone', stroke='cc', sw=.9, sop=.35)
    # stawy krzyżowo-biodrowe
    for s in (-1, 1):
        q = lustro(cx, s, [(45, 268), (53, 284), (52, 300), (54, 318), (47, 342), (42, 353)])
        S.path(otw(q), stroke='bg', sw=4.5)
        S.path(otw(q), stroke='soft4', sw=3)
        S.path(otw(q), stroke='cc', sw=1, sop=.55, dash='1 3')
    S.eg()

    def kresa(sw=2.2, sop=.7, kolor='oth'):
        for s in (-1, 1):
            S.path(otw(lustro(cx, s, KRESA)), stroke=kolor, sw=sw, sop=sop)
        S.path(otw(lustro(cx, -1, [(52, 303), (36, 297), (20, 289), (0, 287)])[:-1] + lustro(cx, 1, [(0, 287), (20, 289), (36, 297), (52, 303)])), stroke=kolor, sw=sw, sop=sop)

    def spojenie(op=.55):
        grupa(S, op)
        for s in (-1, 1):
            d = zamk(lustro(cx, s, [(3.5, 426), (14, 420), (30, 417), (38, 428), (34, 444), (28, 458), (26, 473), (10, 474), (3.5, 470)]))
            S.path(d, fill='bone')
        S.eg()
        S.path('M%s %sL%s %sL%s %sL%s %sZ' % (f(cx - 3.5), 426, f(cx + 3.5), 426, f(cx + 3.5), 471, f(cx - 3.5), 471), fill='soft4', fop=.8, stroke='cc', sw=.9, sop=.35)
    return kresa, spojenie


# ---------------------------------------------------------------- nerka (układ lokalny: środek 0,0; wysokość 132; wnęka po stronie x<0)
NERKA = [(-6, -66), (14, -63), (29, -48), (35.5, -22), (36, 6), (31, 34), (19, 55), (3, 65), (-13, 62), (-23.5, 47), (-24, 30), (-17, 15), (-14.5, 0), (-18, -15),
         (-28, -29), (-32.5, -44), (-24, -60)]


def przeksz(x0, y0, kat, s=1.0, odb=False):
    a = math.radians(kat)
    c, q = math.cos(a), math.sin(a)

    def t(pts):
        out = []
        for x, y in pts:
            X, Y = x * s, y * s
            X, Y = X * c - Y * q, X * q + Y * c
            out.append((x0 + (-X if odb else X), y0 + Y))
        return out
    return t


def moczowod(pts, wfun, step=1.2):
    """Oś + zmienna szerokość -> (wielokąt, oś, s). wfun(x, y) -> szerokość."""
    c = resample(cr_pts(pts, 14), step)
    N = normals(c)
    L, Rr = [], []
    for p, nn in zip(c, N):
        w = wfun(*p) / 2
        L.append((p[0] + nn[0] * w, p[1] + nn[1] * w))
        Rr.append((p[0] - nn[0] * w, p[1] - nn[1] * w))
    return L, Rr, c


def welon(S, x0, y0, x1, y1, op=.8, r=10):
    """Miękkie rozjaśnienie bladego tła pod napisem."""
    miekki(S, box(x0 + 3, y0 + 3, x1 - 3, y1 - 3), 'bg', op, r, n=4, tol=1)


def kropki(S, poly, n=60, r=.9, kolor='cc', op=.3, seed=3):
    """Kropkowanie w lekkim zapisie: kreski zerowej długości z okrągłym końcem."""
    rnd = random.Random(seed)
    x0, y0, x1, y1 = poly.bounds
    k, D, cx, cy = 0, '', 0, 0
    for _ in range(n * 40):
        if k >= n:
            break
        x, y = round(rnd.uniform(x0, x1), 1), round(rnd.uniform(y0, y1), 1)
        if poly.contains(Point(x, y)):
            D += 'M%s %sh0' % (f(x), f(y))
            k += 1
    S.path(D, stroke=kolor, sw=f(2 * r), sop=op)


# ---------------------------------------------------------------- tkanka jamista
import shapely
from shapely.geometry import MultiPoint


def jamki(pg, rfun, seed=1, scal=.3, szpara=1.0, zaokr=1.5, gubi=.06, min_pole=5):
    """Labirynt jamek: komórki Woronoja, część sąsiadów połączona w dłuższe zatoki, zaokrąglone, o różnej grubości beleczek."""
    rnd = random.Random(seed)
    x0, y0, x1, y1 = pg.bounds
    prep = shapely.prepared.prep(pg)
    P_ = []
    for _ in range(9000):
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
        r = rfun(x, y) * rnd.uniform(.85, 1.2)
        if any((x - a) ** 2 + (y - b) ** 2 < ((r + q) / 2) ** 2 for a, b, q in P_):
            continue
        if prep.contains(Point(x, y)):
            P_.append((x, y, r))
    v = [g.intersection(pg) for g in shapely.voronoi_polygons(MultiPoint([(a, b) for a, b, _ in P_]), extend_to=pg.buffer(20)).geoms]
    v = [g for g in v if g.area > 2]
    ojciec = list(range(len(v)))

    def korzen(i):
        while ojciec[i] != i:
            i = ojciec[i]
        return i
    ile = [1] * len(v)
    for i in range(len(v)):
        if rnd.random() < scal:
            s = [j for j in range(len(v)) if j != i and v[i].distance(v[j]) < .01 and v[i].intersection(v[j]).length > 2.2]
            rnd.shuffle(s)
            for j in s:
                a, b = korzen(i), korzen(j)
                if a != b and ile[a] + ile[b] <= 3:
                    ojciec[a] = b
                    ile[b] += ile[a]
                    break
    G = {}
    for i in range(len(v)):
        G.setdefault(korzen(i), []).append(v[i].buffer(.02))
    out = []
    for i in sorted(G):
        g = unary_union(G[i])
        if rnd.random() < gubi:
            continue
        e = szpara * rnd.uniform(.75, 1.5)
        q = g.buffer(-e - zaokr).buffer(zaokr)
        for p in (q.geoms if hasattr(q, 'geoms') else [q]):
            if p.area > min_pole:
                out.append(p)
    return out


def oble(L, co=3.2):
    """Wielokąty -> miękkie kształty (krzywe kwadratowe przez środki boków)."""
    D = ''
    for g in L:
        c = list(g.exterior.coords)
        n = max(5, min(16, int(g.length / co)))
        q = [point_at(c, g.length * i / n) for i in range(n)]
        m = [((q[i][0] + q[(i + 1) % n][0]) / 2, (q[i][1] + q[(i + 1) % n][1]) / 2) for i in range(n)]
        D += 'M%s' % P(m[-1]) + ''.join('Q%s %s' % (P(q[i]), P(m[i])) for i in range(n)) + 'Z'
    return D


def odn(S, pts, r=2, tlo=2.8, op=.75):
    """Odnośnik czytelny także na ciemnej fakturze (jasny podkład linii)."""
    S.path(polyline(pts), stroke='bg', sw=tlo, sop=op)
    S.leader(pts, r=r)


def tasma_(pts, w0, w1=None, n=8):
    """krótki pas o zmiennej szerokości z zaokrąglonym końcem (Polygon)"""
    c = cr_pts(pts, n)
    _, a, b = tube(c, w0, w1 if w1 is not None else w0)
    return Polygon(a + b[::-1]).buffer(0).union(Point(c[-1]).buffer((w1 if w1 is not None else w0) / 2, 4))


def gladki(g, co=2.6):
    """Wielokąt(y) shapely -> miękka ścieżka z krzywych kwadratowych (także otwory)."""
    D = ''
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if p.is_empty or not hasattr(p, 'exterior') or p.area < 1.5:
            continue
        for ring in [p.exterior] + [r for r in p.interiors if Polygon(r).area > 2]:
            c = list(ring.coords)
            n = max(6, int(ring.length / co))
            q = [point_at(c, ring.length * i / n) for i in range(n)]
            m = [((q[i][0] + q[(i + 1) % n][0]) / 2, (q[i][1] + q[(i + 1) % n][1]) / 2) for i in range(n)]
            D += 'M%s' % P(m[-1]) + ''.join('Q%s %s' % (P(q[i]), P(m[i])) for i in range(n)) + 'Z'
    return D
