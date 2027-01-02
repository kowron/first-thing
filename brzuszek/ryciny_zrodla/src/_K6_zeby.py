# Zęby widziane od powierzchni żucia: obrys, guzki, bruzdy (mm) -> relief w kolorze rodzaju zęba
from _K6_wspolne import *
from _K6_wspolne import _dec, _al

KOL = {'I': 'ven', 'C': 'art', 'P': 'grn', 'M': 'yel'}
# układ własny zęba (mm): x: − bliżej linii pośrodkowej (przyśrodkowo / z przodu), + dalej; y: + na zewnątrz (warga, policzek), − do wewnątrz


def sup(a, b, n=2.6, sc=0, sh=0, m=28, zw=0):
    """superelipsa a × b; sc – ścięcie (zewnętrzna strona ku przodowi o sc, wewnętrzna ku tyłowi), zw – zwężenie strony wewnętrznej (ułamek)"""
    out = []
    for i in range(m):
        q = 2 * math.pi * i / m
        c, s = math.cos(q), math.sin(q)
        x, y = a / 2 * math.copysign(abs(c) ** (2 / n), c), b / 2 * math.copysign(abs(s) ** (2 / n), s)
        x *= 1 + zw * (y / (b / 2)) / 2
        out.append((x - sc * y / (b / 2), y))
    return out


def platki(ob, guzki, r=.55, wsp=1.0):
    """obrys z lekkimi wypukleniami przy guzkach"""
    g = Polygon(ob).buffer(0)
    U = [g.buffer(-.28)]
    for x, y, h in guzki:
        d = g.exterior.distance(Point(x, y))
        U.append(Point(x, y).buffer(d + .16, 12))
        # wypuklenie w narożniku za guzkiem
        q = g.exterior.interpolate(g.exterior.project(Point(x * 1.6, y * 1.6)))
        L_ = math.hypot(q.x, q.y)
        U.append(Point(q.x * (1 - 2.0 / L_), q.y * (1 - 2.0 / L_)).buffer(2.08, 12))
    u = unary_union(U).buffer(1.6).buffer(-2.9).buffer(1.3)
    e = resample(list(u.exterior.coords), u.exterior.length / 30)
    return e[:-1]


Z_ = {}
# ---- szczęka ----
Z_['gI1'] = dict(r='I', md=8.6, obr=[(-4.1, 2.9), (-2.4, 3.8), (0, 4.15), (2.4, 3.75), (3.95, 2.6), (4.2, 1.5), (3.75, -0.7), (3.1, -2.6), (2.0, -3.9), (0.4, -4.35), (-1.3, -4.2), (-2.7, -3.2), (-3.6, -1.2), (-4.2, 0.9), (-4.4, 2.1)],
                 kr=[(-3.8, 2.45), (-2, 3.15), (0, 3.4), (2, 3.05), (3.65, 2.05)], guz=(-0.3, -2.7))
Z_['gI2'] = dict(r='I', md=6.7, obr=[(-3.1, 2.5), (-1.7, 3.3), (0, 3.55), (1.7, 3.15), (2.9, 2.1), (3.15, 1.0), (2.75, -0.9), (2.15, -2.5), (1.2, -3.55), (0, -3.8), (-1.2, -3.5), (-2.2, -2.3), (-2.85, -0.4), (-3.25, 1.5)],
                 kr=[(-2.8, 2.0), (-1.5, 2.65), (0, 2.85), (1.5, 2.5), (2.6, 1.6)], guz=(0, -2.4))
Z_['gC'] = dict(r='C', md=7.6, obr=[(-3.5, 1.6), (-2.2, 3.0), (-.3, 4.0), (1.7, 3.2), (3.5, 1.4), (3.75, -.1), (3.0, -1.9), (1.8, -3.4), (.2, -4.1), (-1.4, -3.6), (-2.8, -2.1), (-3.7, -.1)],
                kr=[(-3.2, 1.0), (-1.7, 1.55), (-.35, 1.75), (1.5, 1.25), (3.25, .5)], guz=(0, -2.75), szczyt=(-.35, 1.75))
Z_['gP1'] = dict(r='P', md=7.0, obr=sup(7.0, 9.1, 2.7, 0, zw=.16), guzki=[(0, 2.55, 3.2), (-.25, -2.55, 2.7)], bruzdy=[[(-1.9, -.15), (0, -.35), (1.9, -.1)], [(-2.7, .9), (-1.9, -.15), (-2.5, -1.2)], [(2.7, .95), (1.9, -.1), (2.45, -1.15)]], sr=(0, -.3))
Z_['gP2'] = dict(r='P', md=6.8, obr=sup(6.8, 8.9, 2.7, 0, zw=.06), guzki=[(0, 2.4, 2.95), (0, -2.45, 2.9)], bruzdy=[[(-1.6, 0), (0, -.1), (1.6, .05)], [(-2.45, .95), (-1.6, 0), (-2.35, -1.0)], [(2.45, 1.0), (1.6, .05), (2.35, -.95)]], sr=(0, 0))
Z_['gM1'] = dict(r='M', md=10.4, obr=sup(10.0, 11.3, 3.1, .8), guzki=[(-2.95, 3.1, 3.0), (1.9, 3.0, 2.95), (3.15, -3.55, 2.3), (-1.75, -2.75, 3.35)],
                 bruzdy=[[(-.55, 4.7), (-.75, 2.4), (-.95, .85), (-2.3, .2), (-3.7, .55)], [(1.35, -4.9), (1.55, -3.0), (2.15, -1.3), (3.2, -.35), (4.1, .1)], [(-.95, .85), (.7, -.15), (2.15, -1.3)]], sr=(-.4, .3))
Z_['gM2'] = dict(r='M', md=9.6, obr=sup(9.3, 10.8, 3.0, .75, zw=.04), guzki=[(-2.65, 3.0, 2.95), (1.75, 2.75, 2.7), (2.75, -3.35, 2.0), (-1.45, -2.65, 3.2)],
                 bruzdy=[[(-.55, 4.5), (-.7, 2.2), (-.8, .75), (-2.1, .15), (-3.3, .45)], [(1.35, -4.7), (1.5, -2.9), (2.05, -1.3), (3.0, -.5), (3.75, -.1)], [(-.8, .75), (.7, -.15), (2.05, -1.3)]], sr=(-.3, .3))
Z_['gM3'] = dict(r='M', md=8.4, obr=[(-3.3, 4.3), (-.8, 4.75), (1.9, 4.2), (3.4, 2.7), (3.75, .6), (3.2, -1.7), (2.0, -3.7), (.2, -4.55), (-1.8, -4.1), (-3.3, -2.5), (-4.1, 0), (-4.15, 2.6)],
                 guzki=[(-2.0, 2.35, 2.8), (1.55, 2.0, 2.45), (-.35, -2.3, 2.9)], bruzdy=[[(-.2, 4.0), (-.35, 1.7), (-.5, .35)], [(-3.1, -.2), (-1.9, .05), (-.5, .35), (.9, -.1), (2.6, -.65)]], sr=(-.4, .3))
# ---- żuchwa ----
Z_['dI1'] = dict(r='I', md=5.4, obr=[(-2.55, 2.1), (-1.4, 2.75), (0, 2.9), (1.4, 2.75), (2.55, 2.1), (2.6, 0.9), (2.25, -1.0), (1.75, -2.4), (0.9, -3.2), (0, -3.35), (-0.9, -3.2), (-1.75, -2.4), (-2.25, -1.0), (-2.6, 0.9)],
                 kr=[(-2.3, 1.65), (-1.2, 2.1), (0, 2.2), (1.2, 2.1), (2.3, 1.65)], guz=(0, -2.1))
Z_['dI2'] = dict(r='I', md=6.1, obr=[(-2.95, 2.2), (-1.6, 3.0), (0, 3.15), (1.6, 2.85), (2.85, 1.9), (3.0, 0.7), (2.6, -1.1), (2.0, -2.6), (1.0, -3.4), (-0.1, -3.55), (-1.2, -3.2), (-2.1, -2.2), (-2.65, -0.7), (-3.0, 1.1)],
                 kr=[(-2.65, 1.75), (-1.4, 2.3), (0, 2.4), (1.4, 2.15), (2.6, 1.35)], guz=(0, -2.25))
Z_['dC'] = dict(r='C', md=6.9, obr=[(-3.2, 1.4), (-2.0, 2.8), (-.3, 3.6), (1.5, 2.9), (3.1, 1.2), (3.35, -.2), (2.7, -1.8), (1.6, -3.1), (.1, -3.75), (-1.3, -3.2), (-2.5, -1.9), (-3.3, -.2)],
                kr=[(-2.9, .85), (-1.5, 1.35), (-.3, 1.5), (1.3, 1.1), (2.9, .4)], guz=(0, -2.5), szczyt=(-.3, 1.5))
Z_['dP1'] = dict(r='P', md=7.0, obr=sup(6.9, 7.6, 2.1, 0, zw=.05), guzki=[(0, 1.0, 3.3), (-.1, -2.35, 1.75)], bruzdy=[[(-1.9, -.65), (-.2, -1.45), (1.9, -.65)]], sr=(0, -1.3))
Z_['dP2'] = dict(r='P', md=7.3, obr=sup(7.2, 8.0, 2.2, 0), guzki=[(0, 1.7, 3.05), (0, -2.05, 2.55)], bruzdy=[[(-1.9, -.3), (0, -.75), (1.9, -.3)], [(-2.6, .5), (-1.9, -.3), (-2.4, -1.2)], [(2.6, .5), (1.9, -.3), (2.4, -1.2)]], sr=(0, -.6))
Z_['dM1'] = dict(r='M', md=11.5, obr=[(-4.6, 3.9), (-2.4, 4.75), (.4, 5.05), (3.0, 4.6), (4.9, 3.1), (5.7, 1.0), (5.5, -1.6), (4.5, -3.9), (2.3, -4.75), (-.2, -4.6), (-2.8, -4.75), (-4.9, -4.0), (-5.65, -1.8), (-5.55, 1.6)],
                 guzki=[(-3.2, 2.35, 3.0), (.45, 2.6, 2.9), (3.95, 1.35, 2.3), (2.1, -2.65, 2.95), (-2.75, -2.65, 3.1)],
                 bruzdy=[[(-1.45, 4.75), (-1.35, 2.5), (-1.0, .1), (-.5, -2.2), (-.35, -4.4)], [(-4.3, 0), (-2.6, .2), (-1.0, .1), (.8, -.2), (2.4, -.1)], [(2.4, -.1), (2.55, 1.9), (3.0, 4.2)], [(2.4, -.1), (3.6, -1.0), (4.9, -1.3)]], sr=(-.6, 0))
Z_['dM2'] = dict(r='M', md=10.3, obr=sup(10.2, 9.9, 3.2), guzki=[(-2.55, 2.35, 3.0), (2.45, 2.3, 2.8), (2.4, -2.45, 2.75), (-2.5, -2.45, 3.0)],
                 bruzdy=[[(.05, 4.7), (-.1, 2.4), (0, 0), (.1, -2.4), (0, -4.6)], [(-3.9, .1), (-2.0, -.1), (0, 0), (2.0, .1), (3.8, -.1)]], sr=(0, 0))
Z_['dM3'] = dict(r='M', md=9.6, obr=[(-3.9, 3.7), (-1.6, 4.55), (1.0, 4.4), (3.3, 3.3), (4.5, 1.3), (4.4, -1.1), (3.3, -3.2), (1.0, -4.3), (-1.6, -4.4), (-3.8, -3.5), (-4.8, -1.4), (-4.75, 1.4)],
                 guzki=[(-2.3, 2.15, 2.85), (2.0, 1.9, 2.45), (1.9, -2.15, 2.4), (-2.3, -2.2, 2.85)],
                 bruzdy=[[(.15, 4.0), (-.15, 2.0), (-.1, 0), (.1, -2.1), (-.1, -4.0)], [(-3.5, .2), (-1.8, -.1), (-.1, 0), (1.6, .15), (2.7, -.6)], [(1.6, .15), (2.9, .7)]], sr=(0, 0))
# ---- mleczne: siekacze i kły jak stałe, tylko mniejsze; trzonowe według s. 66 ----
Z_['gm1'] = dict(r='M', md=7.8, obr=sup(7.7, 7.3, 2.8, .1, zw=.1), guzki=[(-1.05, 1.75, 2.75), (1.05, 1.7, 2.65), (-1.15, -1.85, 2.8), (1.9, -1.8, 2.1)], bruzdy=[[(-2.8, .15), (-1.2, -.1), (1.0, -.1), (2.8, .1)], [(.85, -.1), (.85, -1.6), (.95, -3.1)]], sr=(0, 0))
Z_['gm2'] = dict(Z_['gM1'])
Z_['dm1'] = dict(r='M', md=7.9, obr=sup(7.9, 6.9, 2.9), guzki=[(-1.8, 1.45, 2.6), (1.8, 1.45, 2.4), (1.7, -1.6, 2.6), (-1.8, -1.6, 2.8)], bruzdy=[[(-2.9, 0), (-1, -.15), (1, .05), (2.9, -.05)], [(0, 3.1), (-.1, 1.4), (0, 0), (.1, -1.5), (0, -3)]], sr=(0, 0))
Z_['dm2'] = dict(Z_['dM1'])
for _n in ('gM1', 'gM2', 'gM3', 'dM1', 'dM2', 'dM3', 'gm1', 'gm2', 'dm1', 'dm2'):
    Z_[_n]['obr'] = platki(cr_pts(Z_[_n]['obr'], 6, True)[:-1] if len(Z_[_n]['obr']) < 20 else Z_[_n]['obr'], Z_[_n]['guzki'])


def pole(z, h=.2):
    """mapa wysokości zęba (mm) -> X, Y, Z, wielokąt obrysu"""
    ob = Polygon(cr_pts(z['obr'], 8, True)).buffer(0)
    a, b, c, d = ob.bounds
    xs, ys = np.arange(a - .4, c + .4 + h, h), np.arange(b - .4, d + .4 + h, h)
    X, Y = np.meshgrid(xs, ys)
    D = odl(X, Y, ob.boundary) * np.where(shapely.contains_xy(ob, X, Y), 1, -1)
    if 'guzki' in z:
        duzy = len(z['guzki']) > 2
        w, H = (1.5, 3.4) if duzy else (1.7, 3.2)
        env = H * np.sqrt(np.clip(1 - (1 - np.clip(D / w, 0, 1)) ** 2, 0, 1))
        sx, sy = z['sr']
        A = []
        for gx, gy, gh in z['guzki']:
            if duzy:
                gx, gy = gx * 1.08, gy * 1.08
            r = np.hypot(X - gx, Y - gy)
            A.append(gh - .8 * (np.sqrt(r * r + .5) - .707))
            # listewka trójkątna od szczytu guzka ku środkowi
            ux, uy = sx - gx, sy - gy
            L = math.hypot(ux, uy)
            t = np.clip(((X - gx) * ux + (Y - gy) * uy) / L ** 2, 0, .9)
            p = np.hypot(X - gx - ux * t, Y - gy - uy * t)
            A.append(gh - .1 - (gh - 1.35) * t - .8 * (np.sqrt(p * p + .4) - .632))
        # listewka brzeżna
        rb = LineString(list(ob.buffer(-1.45).exterior.coords))
        rr = odl(X, Y, rb)
        A.append(1.95 - .7 * (np.sqrt(rr ** 2 + .3) - .548))
        A.append(np.full(X.shape, 1.0))
        occ = smax(A, .14)
        for br in z['bruzdy']:
            q = odl(X, Y, LineString(cr_pts(br, 8)))
            occ = occ - .4 * np.exp(-(q / .4) ** 2)
        Z = smin(env, occ + .1, .18)
    else:
        kr = LineString(cr_pts(z['kr'], 8))
        ky = np.interp(X, *zip(*cr_pts(z['kr'], 8)))
        gx, gy = z['guz']
        dlug = (ky - Y)                          # odległość ku wnętrzu od krawędzi
        cal = max(1e-3, max(q[1] for q in z['kr']) - gy)
        t = np.clip(dlug / cal, 0, 1.3)
        lop = 3.0 - 2.3 * np.clip(t, 0, 1) ** .72               # łopatkowate wklęśnięcie powierzchni wewnętrznej
        warga = 3.0 + 1.7 * np.minimum(dlug, 0)                  # stromy brzeg od strony wargi
        zz = np.where(dlug >= 0, lop, warga)
        A = [zz, 1.75 - .62 * (np.sqrt((X - gx) ** 2 * .8 + (Y - gy) ** 2 + .3) - .55)]
        rb = LineString(list(ob.buffer(-.75).exterior.coords))
        rr = odl(X, Y, rb)
        A.append(np.where(dlug > .2, 2.45 - 1.15 * np.clip(t, 0, 1) - .95 * (np.sqrt(rr ** 2 + .06) - .24), -5))
        if 'szczyt' in z:
            px, py = z['szczyt']
            tt = np.clip((py - Y) / (py - gy), 0, 1)
            p = np.hypot(X - px - (gx - px) * tt, np.where(Y > py, Y - py, 0))
            A.append(3.6 - 1.5 * tt - .8 * (np.sqrt(p * p + .1) - .32))
            zz2 = 3.5 - .42 * np.abs(X - px) + 1.25 * np.minimum(dlug, 0)
            A.append(np.where(dlug < 0, zz2, -5))
        occ = smax(A, .1)
        env = 3.4 * np.sqrt(np.clip(1 - (1 - np.clip(D / 1.0, 0, 1)) ** 2, 0, 1))
        Z = smin(env, occ, .15)
    Z = np.where(D < 0, D * 1.5, Z)
    return X, Y, Z, ob, h


def tasiemka(c, W_, tol=.1):
    """łamana c z szerokościami W_ (połówkowymi) -> zamknięta ścieżka"""
    N_ = normals(c)
    return polyline(_dec([(p[0] + q[0] * w, p[1] + q[1] * w) for p, q, w in zip(c, N_, W_)], tol) + _dec([(p[0] - q[0] * w, p[1] - q[1] * w) for p, q, w in zip(c, N_, W_)][::-1], tol)) + 'Z'


CIEMNE = [(.65, 'k', .12), (.52, 'k', .16), (.36, 'k', .2), (.13, 'cc', .16)]
JASNE = [(.83, 'bg', .45), (.93, 'bg', .6)]


class Zeby:
    """Zbiera zęby jednego rzędu i rysuje je warstwami (jedna ścieżka na próg światła i kolor – lekki plik)."""

    def __init__(self, tol=.42, hp=.62):
        self.W, self.tol, self.hp, self.ob = {}, tol, hp, []

    def dod(self, w, kol, d):
        self.W.setdefault((w, kol), []).append(d)

    def zab(self, typ, cx, cy, tx, ty, sk, strona=1, wsp=1.0):
        """cx, cy – środek na rysunku; (tx, ty) – kierunek „dalej od linii pośrodkowej”; strona ±1 – po której stronie wypada policzek"""
        z = Z_[typ]
        kol = KOL[z['r']]
        k = sk * wsp
        nx, ny = -ty * strona, tx * strona           # ku policzkowi
        hp = self.hp

        def m(p):
            return (cx + (p[0] * tx + p[1] * nx) * k, cy + (p[0] * ty + p[1] * ny) * k)
        X, Y, Z, ob, h = pole(z)
        obg = Polygon([m(p) for p in ob.exterior.coords])
        a, b, c, d = obg.bounds
        gx, gy = np.meshgrid(np.arange(a - 1.5, c + 1.5 + hp, hp), np.arange(b - 1.5, d + 1.5 + hp, hp))
        lx = ((gx - cx) * tx + (gy - cy) * ty) / k
        ly = ((gx - cx) * nx + (gy - cy) * ny) / k
        fi, fj = np.clip((lx - X[0, 0]) / h, 0, X.shape[1] - 1.001), np.clip((ly - Y[0, 0]) / h, 0, X.shape[0] - 1.001)
        i0, j0 = fi.astype(int), fj.astype(int)
        u, v = fi - i0, fj - j0
        G = (Z[j0, i0] * (1 - u) * (1 - v) + Z[j0, i0 + 1] * u * (1 - v) + Z[j0 + 1, i0] * (1 - u) * v + Z[j0 + 1, i0 + 1] * u * v) * k
        for _ in range(3):
            G = (G + np.roll(G, 1, 0) + np.roll(G, -1, 0) + np.roll(G, 1, 1) + np.roll(G, -1, 1)) / 5
        L = oswietl(G, hp)
        L = np.where(shapely.contains_xy(obg.buffer(.35), gx, gy), L, .74)
        dd = polyline(_dec([m(p) for p in cr_pts(z['obr'], 6, True)], .1)[:-1]) + 'Z'
        self.dod('obrys', kol, dd)
        self.ob.append((typ, obg, (cx, cy), (nx, ny)))
        roz = .06 if z['r'] == 'I' and typ[0] == 'g' else 0     # górne siekacze patrzą w dół od światła – trochę jaśniej
        for i, (p, q, o) in enumerate(CIEMNE):
            self.dod('c%d' % i, kol if q == 'k' else q, self.pole_l(warstwica(-L, -(p - roz), gx[0, 0], gy[0, 0], hp)))
        for i, (p, q, o) in enumerate(JASNE):
            self.dod('j%d' % i, 'bg', self.pole_l(warstwica(L, p, gx[0, 0], gy[0, 0], hp)))
        if 'bruzdy' in z:
            for br in z['bruzdy']:
                c_ = cr_pts([m(p) for p in br], 5)
                n = len(c_)
                self.dod('b0', kol, polyline(_dec(c_, .15)))
                self.dod('b1', 'cc', tasiemka(c_, [.34 * k / 2 * (.3 + .7 * math.sin(math.pi * (.12 + .76 * i / (n - 1)))) for i in range(n)], .14))
                self.szr = .55 * k
            for ax, ay, gh in z['guzki']:
                q = m((ax * 1.05, ay * 1.05))
                self.dod('bl', 'bg', 'M%s %sL%s %s' % (f(q[0] - .62 * k), f(q[1] - .2 * k), f(q[0] - .1 * k), f(q[1] - .62 * k)))
                self.szb = .62 * k
        elif 'szczyt' in z:
            px, py = z['szczyt']
            A_, B_ = z['kr'][0], z['kr'][-1]
            for q in (A_, B_):
                c_ = [m((px + (q[0] - px) * i / 8, py + (q[1] - py) * i / 8 + .25 * math.sin(math.pi * i / 8))) for i in range(9)]
                self.dod('kr', 'bg', tasiemka(c_, [k * (.62 - .4 * i / 8) for i in range(9)], .15))
                c_ = [m((px + (q[0] - px) * i / 8, py + (q[1] - py) * i / 8 + .25 * math.sin(math.pi * i / 8) - .72 + .3 * i / 8)) for i in range(9)]
                self.dod('kl', kol, tasiemka(c_, [k * .1] * 9))
            q = m((px, py - .05))
            e = Point(q[0], q[1]).buffer(.8 * k, 3)
            self.dod('kr', 'bg', smooth(list(e.exterior.coords)[:-1], True))
        else:
            c_ = [m(p) for p in cr_pts(z['kr'], 3)]
            n = len(c_)
            self.dod('kr', 'bg', tasiemka(c_, [k * .44 * (.55 + .45 * math.sin(math.pi * i / (n - 1))) for i in range(n)]))
            self.dod('kl', kol, tasiemka([m((x, y - .58)) for x, y in cr_pts(z['kr'], 3)], [k * .1] * n))
        return obg

    def pole_l(self, rings):
        out = []
        for r in rings:
            if abs(Polygon(r).area) < 3.5:
                continue
            c = list(LineString(r + [r[0]]).simplify(self.tol).coords)[:-1]
            if len(c) > 3:
                out.append(polyline(c) + 'Z')
        return ''.join(out)

    def rysuj(self, S, kontur=1.3, dziaslo=True):
        W = self.W

        def w(n, **kw):
            for (a, kol), D in W.items():
                if a == n:
                    S.path(''.join(D), **{q: (kol if v == 'KOL' else v) for q, v in kw.items()})
        if dziaslo:                                    # wał dziąsła wokół szyjek
            w('obrys', stroke='bg', sw=6.5, sop=.3, attrs='transform="translate(-.4 -.6)"')
            w('obrys', stroke='bg', sw=4, sop=.3, attrs='transform="translate(-.4 -.6)"')
        w('obrys', fill='cc', fop=.16, stroke='cc', sw=2, sop=.12, attrs='transform="translate(1.3 2)"')
        w('obrys', fill='bg')
        w('obrys', fill='KOL', fop=.1)
        eo = 'fill-rule="evenodd"'
        for i, (p, q, o) in enumerate(CIEMNE):
            w('c%d' % i, fill='KOL', fop=o, attrs=eo)
        for i, (p, q, o) in enumerate(JASNE):
            w('j%d' % i, fill='KOL', fop=o, attrs=eo)
        w('b0', stroke='KOL', sw=f(getattr(self, 'szr', 1)), sop=.65)
        w('b1', fill='KOL', fop=.62)
        w('kl', fill='KOL', fop=.8)
        w('kr', fill='KOL', fop=.96)
        w('bl', stroke='KOL', sw=f(getattr(self, 'szb', 1)), sop=.9)
        w('obrys', stroke='KOL', sw=kontur)
        w('obrys', stroke='cc', sw=kontur * .75, sop=.45)
