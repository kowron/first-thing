# Rycina macica-polozenie: pochylenie = cała macica względem pochwy, zgięcie = trzon względem szyjki; u góry prawidłowo, u dołu tyłopochylenie i tyłozgięcie.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T12_wspolne import *

H = 642
S = Svg('macica-polozenie', H, 'Położenie macicy w przekroju strzałkowym: przodopochylenie i przodozgięcie, niżej tyłopochylenie i tyłozgięcie')

# ------------------------------------------------------------------ macica wzdłuż osi (cm): ta sama długość i grubość w każdym ustawieniu
SZER = [(0, .55), (.12, 1.15), (.4, 1.75), (.9, 2.05), (1.6, 2.1), (2.3, 2.0), (2.9, 1.86), (3.5, 2.05), (4.2, 2.45), (5.0, 2.72), (5.7, 2.75), (6.3, 2.5), (6.8, 2.0), (7.2, 1.3), (7.5, .3)]
_sz = cr_pts(SZER, 8)
JAMA = [(.02, .16), (.5, .1), (1.2, .2), (1.9, .1), (2.6, .1), (3.4, .14), (4.6, .2), (5.6, .2), (6.0, .1)]


class Macica:
    def __init__(self, hs, ht, piv, tp=1.1, zg=(2.25, 3.55)):
        """hs, ht – kierunek szyjki i trzonu (stopnie: 0 = ku tyłowi, 90 = w górę, 180 = ku przodowi); piv – punkt osi w odległości tp od ujścia"""
        n = 150
        T = [7.5 * i / n for i in range(n + 1)]

        def h(t):
            u = min(1, max(0, (t - zg[0]) / (zg[1] - zg[0])))
            u = u * u * (3 - 2 * u)
            return math.radians(hs + (ht - hs) * u)
        P_ = [(0., 0.)]
        for a, b in zip(T, T[1:]):
            q = h((a + b) / 2)
            P_.append((P_[-1][0] + math.cos(q) * (b - a), P_[-1][1] - math.sin(q) * (b - a)))
        i0 = min(range(n + 1), key=lambda i: abs(T[i] - tp))
        dx, dy = piv[0] - P_[i0][0], piv[1] - P_[i0][1]
        self.T, self.P = T, [(x + dx, y + dy) for x, y in P_]
        self.pol = self.kaw(0, 7.5)
        self.hs, self.ht = hs, ht

    def p(self, t):
        i = min(len(self.T) - 1, max(0, round(t / 7.5 * (len(self.T) - 1))))
        return self.P[i]

    def kaw(self, t0, t1, tab=None, d=0):
        g = [Point(p).buffer(max(.02, interp(tab or _sz, t) / 2 + d), 24) for t, p in zip(self.T, self.P) if t0 - 1e-6 <= t <= t1 + 1e-6]
        u = unary_union(g + [LineString([p for t, p in zip(self.T, self.P) if t0 - 1e-6 <= t <= t1 + 1e-6]).buffer(.02)])
        return u.buffer(.12).buffer(-.12) if tab is None else u


def dG(g, U, step=.28):
    g = max(g.geoms, key=lambda q: q.area) if hasattr(g, 'geoms') else g
    e = g.exterior
    n = max(12, round(e.length / step))
    return smooth(U([e.interpolate(i / n, normalized=True).coords[0] for i in range(n)]), True)


# ------------------------------------------------------------------ tło wspólne (cm, przód po lewej)
PECH = [(.15, -1.8), (1.2, -2.08), (2.4, -2.0), (3.4, -1.72), (4.25, -1.1), (4.62, -.4), (4.55, .3), (4.1, 1.05), (3.55, 1.55), (3.1, 1.6), (2.5, 1.2), (1.7, .5), (.85, -.45), (.2, -1.25)]
PECW = [(.95, -1.5), (2.2, -1.5), (3.2, -1.2), (3.9, -.6), (4.0, .0), (3.7, .6), (3.32, 1.05), (2.9, .75), (2.2, .1), (1.4, -.6)]
CEW = [(3.32, 1.0), (3.2, 1.9), (2.8, 3.0), (2.3, 4.1), (1.95, 4.8)]
KATP = 62
_u = (math.cos(math.radians(KATP)), -math.sin(math.radians(KATP)))      # kierunek pochwy: w górę i ku tyłowi
V0 = (2.95, 5.0)                                                       # ujście pochwy
VP = lambda s, o=0: (V0[0] + _u[0] * s - _u[1] * o, V0[1] + _u[1] * s + _u[0] * o)     # s cm w górę, o cm ku tyłowi
# ściana przednia (zewn., wewn.) i tylna ze sklepieniem
PZ1 = [VP(-.1, -.62), VP(1.5, -.55), VP(3.4, -.56), VP(4.8, -.72), VP(5.7, -1.02), VP(6.1, -1.25)]
PZ2 = [VP(6.15, -.85), VP(5.7, -.68), VP(4.8, -.38), VP(3.4, -.2), VP(1.5, -.14), VP(-.1, -.14)]
PT1 = [VP(-.1, .14), VP(1.5, .1), VP(3.4, .12), VP(4.8, .26), VP(6.0, .5), VP(6.9, .64), VP(7.5, .4), VP(7.6, -.1), VP(7.4, -.7)]
PT2 = [VP(7.75, -.8), VP(8.0, -.15), VP(7.95, .56), VP(7.3, 1.05), VP(6.2, 1.0), VP(4.8, .72), VP(3.4, .52), VP(1.5, .5), VP(-.1, .58)]
ODB = [(9.05, -6.6), (9.35, -5.2), (9.4, -3.6), (9.2, -2.0), (8.75, -.4), (8.05, 1.0), (7.4, 2.2), (7.1, 3.2), (7.3, 4.2), (7.7, 5.1)]
ODS = [1.35, 1.4, 1.5, 1.6, 1.75, 1.85, 1.7, 1.3, 1.1, 1.0]


SKO = [(.9, 4.3), (1.75, 4.88), (2.9, 5.2), (4.3, 5.62), (6.0, 5.82), (7.1, 5.6), (7.72, 5.12), (8.4, 5.05), (9.1, 4.75)]


def tlo(U, nm, pochwa='oth', moc=.5):
    k = U.k
    # zarys krocza (tylko dla orientacji)
    dk = smooth(U(SKO), False)
    gx = [U(.9, 0)[0], U(9.1, 0)[0]]
    S.path(dk, stroke=lin(S, nm + 'sk', gx[0], 0, gx[1], 0, [(0, 'soft', 0), (.22, 'soft', 1), (.8, 'soft', 1), (1, 'soft', 0)]), sw=.32 * k)
    S.path(dk, stroke=lin(S, nm + 'sl', gx[0], 0, gx[1], 0, [(0, 'cc', 0), (.22, 'cc', .42), (.8, 'cc', .42), (1, 'cc', 0)]), sw=1.1)
    # odbytnica
    c = cr_pts(ODB, 8)
    m = len(c) - 1
    wf = lambda t: interp([(i / 9, a) for i, a in enumerate(ODS)], t)
    d, l, r = None, [], []
    N_ = normals(c)
    for i, (p, nn) in enumerate(zip(c, N_)):
        w = wf(i / m) / 2
        l.append((p[0] + nn[0] * w, p[1] + nn[1] * w)); r.append((p[0] - nn[0] * w, p[1] - nn[1] * w))
    l2 = [(p[0] + n_[0] * (wf(i / m) / 2 - .27), p[1] + n_[1] * (wf(i / m) / 2 - .27)) for i, (p, n_) in enumerate(zip(c, N_))]
    r2 = [(p[0] - n_[0] * (wf(i / m) / 2 - .27), p[1] - n_[1] * (wf(i / m) / 2 - .27)) for i, (p, n_) in enumerate(zip(c, N_))]
    L = lambda a, b: smooth(U(a[::6] + [a[-1]]), False) + 'L' + smooth(U((b[::6] + [b[-1]])[::-1]), False)[1:] + 'Z'
    S.path(L(l, r), fill='bg'); S.path(L(l, r), fill='musc', fop=.3)
    S.path(L(l2, r2), fill='bg'); S.path(L(l2, r2), fill='soft', fop=.9)
    for q, sw in ((l, 1.2), (r, 1.2), (l2, .8), (r2, .8)):
        S.path(smooth(U(q[::6] + [q[-1]]), False), stroke='cc', sw=sw, sop=.42)
    # cewka, pęcherz
    d, _ = tasma(U(CEW), .62 * k)
    S.path(d, fill='bg'); S.path(d, fill='musc', fop=.3, stroke='cc', sw=1, sop=.42)
    d1, d2 = d_zam(U(PECH)), d_zam(U(PECW))
    S.path(d1, fill='bg'); S.path(d1, fill='musc', fop=.32, stroke='cc', sw=1.2, sop=.45)
    S.path(d2, fill='bg'); S.path(d2, fill='hi', fop=.32, stroke='cc', sw=.8, sop=.42)
    # pochwa
    kol = pochwa or 'cc'
    a, b = (moc, .95) if pochwa else (.13, .5)
    for q in (PZ1 + PZ2, PT1 + PT2):
        dd = polyline(U(cr_pts(q[:len(q) // 2], 6))) + ' L' + polyline(U(cr_pts(q[len(q) // 2:], 6)))[1:] + 'Z'
        S.path(dd, fill='bg'); S.path(dd, fill=kol, fop=a, stroke='cc', sw=1.3, sop=b)
    S.path(smooth(U(PZ2[::-1]), False) + 'L' + smooth(U(PT1), False)[1:] + 'Z', fill='cc', fop=.55 if pochwa else .3)


def rysuj(U, M, nm, kolory, k=1.0):
    """kolory: [(t0, t1, kolor, krycie)]"""
    d = dG(M.pol, U)
    S.path(d, fill='cc', fop=.14, attrs='transform="translate(1.4 2.4)"')
    S.path(d, fill='bg')
    S.g(S.clip(nm + 'c', d))
    for t0, t1, kol, kr in kolory:
        # odcinek trzonu / szyjki: szeroki pas prostopadły do osi
        q = [(t, M.p(t)) for t in [t0 + (t1 - t0) * i / 40 for i in range(41)]]
        pas = unary_union([Point(p).buffer(interp(_sz, t) / 2 + .1) for t, p in q])
        if len(kolory) > 1:
            a, b = M.p(2.92), M.p(3.04)
            h = math.atan2(b[1] - a[1], b[0] - a[0])
            s = 1 if t0 > 2 else -1
            nx, ny = math.cos(h) * s, math.sin(h) * s
            c = M.p(2.95)
            hp = Polygon([(c[0] - ny * 9, c[1] + nx * 9), (c[0] - ny * 9 + nx * 12, c[1] + nx * 9 + ny * 12), (c[0] + ny * 9 + nx * 12, c[1] - nx * 9 + ny * 12), (c[0] + ny * 9, c[1] - nx * 9)])
            pas = pas.intersection(hp) if s > 0 else pas.difference(M.kaw(3.3, 7.5).intersection(hp) if False else Polygon([(c[0] - ny * 9, c[1] + nx * 9), (c[0] - ny * 9 - nx * 12, c[1] + nx * 9 - ny * 12), (c[0] + ny * 9 - nx * 12, c[1] - nx * 9 - ny * 12), (c[0] + ny * 9, c[1] - nx * 9)]))
        S.path(dG(pas, U, .4), fill=kol, fop=kr)
    x0, y0, x1, y1 = M.pol.bounds
    (x0, y0), (x1, y1) = U(x0, y0), U(x1, y1)
    S.rect(x0, y0, x1 - x0, y1 - y0, fill=rad(S, nm + 'g', x0 + (x1 - x0) * .32, y0 + (y1 - y0) * .22, max(x1 - x0, y1 - y0) * .95, [(0, 'bg', .34), (.4, 'bg', 0), (1, 'art', .38)]))
    S.path(d, stroke='cc', sw=5, sop=.1, attrs='transform="translate(-1.2 -1.6)"')
    S.eg()
    pz = Polygon(U(list(M.pol.exterior.coords)))
    a, b = M.p(0), M.p(.3)
    uj = (a[0] - (b[0] - a[0]) * 1.1, a[1] - (b[1] - a[1]) * 1.1)            # ujście macicy na końcu szyjki
    jam = unary_union([M.kaw(0, 6.0, JAMA), LineString([uj, a]).buffer(.075)])
    pj = Polygon(U(list(jam.exterior.coords)))
    ax = U(M.P[::4])
    peczki(S, pz.buffer(-1.6).difference(pj.buffer(.24 * U.k + 1)), kat_do_linii(ax), n=int(95 * k), L=6.4 * (.4 + .6 * k), w=.95, op=.26, seed=7, odst=4.4 * (.5 + .5 * k))
    S.g(S.clip(nm + 'j', d))
    S.path(dG(jam.buffer(.17), U), fill='bg'); S.path(dG(jam.buffer(.17), U), fill='soft')
    S.path(dG(jam, U, .2), fill='cc', fop=.85)
    S.eg()
    S.path(d, stroke='cc', sw=1.8 * (.6 + .4 * k))
    return d



NORM = Macica(118, 163, (5.3, -1.25))
TYLP = Macica(66, 66, (5.75, -1.1))
TYLZ = Macica(118, 30, (5.3, -1.25), zg=(2.1, 3.7))


def os_(U, a, b, kol, w=2):
    d = polyline(U([a, b]))
    S.path(d, stroke='bg', sw=w + 1.8, sop=.8)
    S.path(d, stroke=kol, sw=w, dash='6 3.6', cap='butt')


def przeciecie(a, b, c, d):
    x1, y1, x2, y2, x3, y3, x4, y4 = *a, *b, *c, *d
    q = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
    A_, B_ = x1 * y2 - y1 * x2, x3 * y4 - y3 * x4
    return ((A_ * (x3 - x4) - (x1 - x2) * B_) / q, (A_ * (y3 - y4) - (y1 - y2) * B_) / q)


def przedl(a, b, d):
    """punkt na przedłużeniu odcinka a->b o d cm za b"""
    l = math.hypot(b[0] - a[0], b[1] - a[1])
    return (b[0] + (b[0] - a[0]) / l * d, b[1] + (b[1] - a[1]) / l * d)


def klin(U, w, a, b, r, luk=True):
    """wycinek kąta przy wierzchołku w między kierunkami do a i b (cm)"""
    k0, k1 = (math.degrees(math.atan2(w[1] - q[1], q[0] - w[0])) % 360 for q in (a, b))
    if (k1 - k0) % 360 > 180:
        k0, k1 = k1, k0
    dk = (k1 - k0) % 360
    P_ = [(w[0] + r * math.cos(math.radians(k0 + dk * i / 24)), w[1] - r * math.sin(math.radians(k0 + dk * i / 24))) for i in range(25)]
    S.path(polyline(U([w] + P_)) + 'Z', fill='hi', fop=.76)
    S.path(smooth(U(P_[::3]), False), stroke='cc', sw=1.5)
    return dk


def obrys_norm(U):
    S.path(dG(NORM.pol, U, .4), stroke='cc', sw=1.1, sop=.75, dash='3.4 3')


def strz(U, pts, m):
    c = smooth(U(pts), False)
    S.path(c, stroke='bg', sw=5, sop=.8)
    S.path(c, stroke='art', sw=2.6, extra='marker-end:%s' % m)


if __name__ == '__main__':
    A_, B_ = Uklad(25, 204, 16.4), Uklad(210, 204, 16.4)
    C_, D__ = Uklad(38, 518, 12.4), Uklad(224, 518, 12.4)
    for x in (8, 194):
        S.rect(x, 388, 178, 228, 10, fill='soft', fop=.28, stroke='cc', sw=1, sop=.3)
    tlo(A_, 'a'); rysuj(A_, NORM, 'a', [(0, 7.5, 'musc', .85)])
    tlo(B_, 'b', None); rysuj(B_, NORM, 'b', [(2.95, 7.5, 'musc', .85), (0, 2.95, 'mix', .62)])
    tlo(C_, 'c')
    obrys_norm(C_)
    rysuj(C_, TYLP, 'c', [(0, 7.5, 'musc', .85)], .7)
    tlo(D__, 'd', None)
    obrys_norm(D__)
    rysuj(D__, TYLZ, 'd', [(2.95, 7.5, 'musc', .85), (0, 2.95, 'mix', .62)], .7)

    # ---- osie i kąty
    U_, F_ = NORM.p(0), NORM.p(7.5)
    v0, v1 = VP(-.3), VP(7)
    W1 = przeciecie(U_, F_, v0, v1)
    klin(A_, W1, F_, v0, 2.7)
    os_(A_, przedl(F_, W1, .7), przedl(U_, F_, 1.0), 'art')
    os_(A_, VP(-.9), przedl(v0, W1, 1.0), 'oth')
    # zgięcie: osie trzonu i szyjki
    t0, t1, s0, s1 = NORM.p(4.2), NORM.p(7.5), NORM.p(1.9), NORM.p(0)
    W2 = przeciecie(t0, t1, s0, s1)
    klin(B_, W2, t1, s1, 2.3)
    os_(B_, przedl(t1, W2, 1.1), przedl(W2, t1, 1.0), 'art')
    os_(B_, przedl(W2, s1, .9), przedl(s1, W2, 2.6), 'mix')
    # tyłopochylenie
    m = S.marker('ms', 'art', 1.05)
    os_(C_, przedl(TYLP.p(7.5), TYLP.p(0), .5), przedl(TYLP.p(0), TYLP.p(7.5), .8), 'art', 1.6)
    os_(C_, VP(-.8), VP(6.0), 'oth', 1.6)
    # tyłozgięcie
    t0, t1, s0, s1 = TYLZ.p(4.4), TYLZ.p(7.5), TYLZ.p(1.8), TYLZ.p(0)
    W4 = przeciecie(t0, t1, s0, s1)
    klin(D__, W4, t1, s1, 1.7)
    os_(D__, przedl(t1, W4, .75), przedl(W4, t1, .8), 'art', 1.6)
    os_(D__, przedl(W4, s1, .7), przedl(s1, W4, 1.1), 'mix', 1.6)
    strz(C_, [(1.0, -5.5), (2.6, -6.9), (4.8, -7.7), (6.5, -7.75)], m)
    strz(D__, [(1.2, -5.5), (2.9, -6.6), (4.7, -6.9), (6.2, -6.6)], m)
    print('kąty', W1, W2, W4)
    if not BEZ:
        exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T12_macica_napisy.py'), encoding='utf-8').read())
    zapisz12(S)
