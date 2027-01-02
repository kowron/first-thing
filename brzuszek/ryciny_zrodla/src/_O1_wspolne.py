"""Pomocnik zlecenia O1: miednica męska w przekroju pośrodkowym z prąciem w dowolnym ułożeniu (cm; 0,0 = środek spojenia, jak w _P3_wspolne)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _P3_wspolne import *
from shapely import affinity
from shapely.geometry import box

SKORA = [(-4.35, -12), (-4.3, -7), (-4.2, -4.6), (-3.95, -2.8), (-3.7, -1.3), (-3.55, -.2)]
GK0 = [(2.55, .98), (3.2, 1.18), (4.0, 1.02), (4.75, .82), (5.12, 1.15), (5.12, 1.95), (4.75, 2.8), (4.05, 3.45), (3.3, 3.78), (2.75, 3.5), (2.4, 2.75), (2.28, 1.75)]
GK = [(x, .62 + (y - .98) * 3.05 / 2.8) for x, y in GK0]
PRZ = [(1.75, 2.45), (2.4, 2.95), (3.2, 3.55), (4.2, 3.98), (5.3, 4.25), (5.45, 4.62), (4.2, 4.55), (3.05, 4.2), (2.15, 3.6), (1.6, 2.9)]
# pęcherz pusty – jak na rycinie miednica-meska, ujście na wysokości połowy spojenia
_d = -.36
PZ = [(x, y + _d) for x, y in [(.7, -2.12), (1.6, -1.72), (2.6, -1.4), (3.5, -1.36), (4.5, -1.62), (5.15, -1.72), (5.42, -1.35), (5.22, -.75), (4.8, -.05), (4.42, .55), (3.95, .98), (3.2, 1.12), (2.55, .85), (1.95, .15), (1.25, -.75), (.72, -1.5)]]
PW = [(x, y + _d) for x, y in [(1.55, -1.28), (2.4, -.9), (3.25, -.66), (4.1, -.84), (4.72, -1.1), (4.6, -.72), (4.05, -.28), (3.55, -.02), (3.32, .22), (3.2, .5), (3.08, .2), (2.7, -.12), (2.05, -.68)]]
GORA = [(3.12, .1), (3.24, 1.1), (3.3, 2.1), (3.08, 3.05)]     # cewka w ścianie pęcherza i gruczole krokowym


def gladz(g, r):
    return g.buffer(r).buffer(-2 * r).buffer(r)


def najw(g):
    return max(g.geoms, key=lambda q: q.area) if hasattr(g, 'geoms') else g


def dU(g, U, step=.3):
    """wielokąt (cm) -> gładka ścieżka w jednostkach rysunku"""
    g = najw(g)
    q = resample(list(g.exterior.coords), step)[:-1]
    return smooth(U(q), True)


def wU(g, U):
    return Polygon(U(list(najw(g).exterior.coords))).buffer(0)


def rura_zaok(pts, wf):
    c = resample(pts, .12)
    s = arclen(c)
    return unary_union([Point(p).buffer(wf(a / s[-1])) for p, a in zip(c, s)])


class Pracie:
    """Kształty prącia wokół osi cewki: opuszka + ciało gąbczaste + żołądź, ciało jamiste, skóra."""
    def __init__(self, os_, s_op, x_cj=.9, odnoga=(1.5, 3.05), opuszka=(2.75, 5.22, 1.8, .92, -3), grzbiet=.98):
        self.c = c = resample(cr_pts(os_, 14), .1)
        self.s = s = arclen(c)
        self.L = L = s[-1]
        i0 = next(i for i, a in enumerate(s) if a >= s_op)
        self.i0 = i0
        # żołądź w układzie stycznej na końcu
        a, b = c[-9], c[-1]
        l = math.hypot(b[0] - a[0], b[1] - a[1])
        t = ((b[0] - a[0]) / l, (b[1] - a[1]) / l)
        n = (-t[1], t[0])
        self.t, self.n = t, n
        lok = lambda u, v: (b[0] + t[0] * u + n[0] * v, b[1] + t[1] * u + n[1] * v)
        self.lok = lok
        zol = [(.02, .1), (-.02, -.12), (-.28, -.5), (-.85, -.74), (-1.4, -.7), (-1.75, -.42), (-1.85, .1), (-2.0, .7), (-2.28, 1.2), (-2.42, 1.68), (-2.2, 1.98), (-1.75, 1.98), (-1.1, 1.72), (-.5, 1.22), (-.13, .62)]
        self.zol = Polygon(cr_pts([lok(*q) for q in zol], 8, True)).buffer(0)
        cx, cy, rx, ry, kat = opuszka
        el = affinity.rotate(affinity.scale(Point(0, 0).buffer(1, 32), rx, ry), kat)
        el = affinity.translate(el, cx, cy)
        cg = rura_zaok(c[i0:-12], lambda q: .5)
        self.cg = gladz(unary_union([cg, el]).buffer(.9).buffer(-.9), .28)
        self.gab = najw(gladz(unary_union([self.cg, self.zol]), .06))
        # ciało jamiste po stronie grzbietowej
        g = offset_poly(c, grzbiet)
        i1 = next(i for i in range(i0, len(c)) if c[i][0] < x_cj)
        i2 = next(i for i in range(len(c)) if s[i] >= L - 1.75)
        cj = cr_pts([odnoga] + g[i1:i2:9] + [g[i2]], 8)
        self.cj = najw(gladz(rura_zaok(cj, lambda q: .3 + .28 * min(1, q / .3)), .1).difference(self.gab.buffer(.07)))
        env = unary_union([self.cg, self.cj]).buffer(.3)
        end = affinity.translate(self.zol, 0, 0).buffer(.02)
        self.skora = najw(env.difference(end))

    def pt(self, od_konca=None, s=None):
        return point_at(self.c, self.L - od_konca if od_konca is not None else s)


def cialo(S, U, P_, dol, name, k=1.0, x_tyl=8.5, wolne=None):
    """Skóra i tkanka podskórna: ściana brzucha + prącie + krocze."""
    rama = SKORA + dol + [(x_tyl, dol[-1][1]), (x_tyl, -12)]
    b = Polygon(cr_pts(SKORA, 6) + cr_pts(dol, 6) + [(x_tyl, dol[-1][1]), (x_tyl, -12)]).buffer(0)
    zz = .42
    zam = lambda q: q.buffer(zz).buffer(-zz - .22).buffer(.22)
    if wolne:       # prącie przyłożone do ściany brzucha: trzon ma własny obrys przed skórą brzucha
        tn = lambda s: unary_union([Point(p).buffer(2.3) for p, a in zip(P_.c, P_.s) if a <= s])
        nas = P_.skora.intersection(tn(wolne))
        g = najw(zam(unary_union([b, nas])))
        trz = najw(P_.skora.difference(tn(wolne - 1.2)).buffer(-.1).buffer(.1))
    else:
        g, trz = najw(zam(unary_union([b, P_.skora]))), None
    kontur = 1.9 * (.5 + .5 * k)

    def warstwa(q, nm, cien):
        d = dU(q, U, .5)
        if cien:
            S.path(d, fill='cc', fop=.07, attrs='transform="translate(2 2.6)"')
        S.path(d, fill='bg')
        S.path(d, fill='soft3', fop=.75)
        S.add('<g %s>' % S.clip(nm, d))
        S.path(d, stroke='soft', sw=8 * k)
        S.path(d, stroke='musc', sw=8 * k, sop=.12)
        S.eg()
        return d
    d = warstwa(g, name + '-cc', True)
    if trz is None:
        S.path(d, stroke='cc', sw=kontur)
    else:
        lb = g.exterior.difference(trz.buffer(.06).difference(tn(wolne - 1.2).buffer(.3)))
        for ln in (lb.geoms if hasattr(lb, 'geoms') else [lb]):
            if ln.length > .6:
                S.path(smooth(U(resample(list(ln.coords), .4)), False), stroke='cc', sw=kontur)
    if trz is not None:
        warstwa(trz, name + '-ct', False)
        nas_w = g.intersection(tn(wolne - .75))
        S.path(dU(nas_w.buffer(-.3), U, .5), fill='bg')
        S.path(dU(nas_w.buffer(-.3), U, .5), fill='soft3', fop=.75)
        br = trz.exterior.difference(tn(wolne - 1.2).buffer(.07))
        for ln in (br.geoms if hasattr(br, 'geoms') else [br]):
            if ln.length > .5:
                S.path(smooth(U(resample(list(ln.coords), .34)), False), stroke='cc', sw=kontur)
    return g


def prac(S, U, P_, name, k=1.0):
    for nm, g, moc, op, sd, ge in (('cj', P_.cj, .45, .5, 3, .8), ('cg', P_.gab, .3, .45, 4, .42)):
        d = dU(g, U, .36 if k > .8 else .4)
        bryla(S, d, name + nm, fill='soft4', cien='mix', moc=moc, kontur=0, rzut=.05)
        gabczasta(S, wU(g, U).buffer(-2.2), r=(2.3 if nm == 'cj' else 2.1) * (.45 + .55 * k), kolor='mix', op=op, seed=sd, gest=ge * (.55 + .45 * k))
        S.path(d, stroke='cc', sw=1.7 * (.55 + .45 * k))


def przepona(S, U, name, k=1.0, do=9):
    dpm = d_zam(U(PRZ))
    bryla(S, dpm, name + 'pm', fill='musc', cien='musc', moc=.6, kontur=1.6 * (.6 + .4 * k), rzut=0)
    wlokna(S, cr_pts(U([(1.75, 2.5), (2.4, 2.95), (3.2, 3.55), (4.2, 3.98), (5.3, 4.25)])), cr_pts(U([(1.65, 2.9), (2.15, 3.6), (3.05, 4.2), (4.2, 4.55), (5.4, 4.6)])), 4 if k > .8 else 3, op=.4, seed=2)


def gruczol(S, U, name, k=1.0):
    d = d_zam(U(GK))
    bryla(S, d, name + 'gk', fill='soft4', cien='mix', moc=.42, kontur=0)
    zraziki(S, wielokat(U(GK)).buffer(-2), 34 if k > .8 else 20, 4.4 * (.35 + .65 * k), 'mix', .5, seed=5, sw=1)
    S.path(d, stroke='cc', sw=2 * (.55 + .45 * k))


def pecherz(S, U, name, zewn, wewn, k=1.0, mocz=True):
    dz, dw = d_zam(U(zewn)), d_zam(U(wewn))
    bryla(S, dz, name + 'pz', fill='musc', cien='musc', moc=.7, kontur=0)
    pz, pw = wielokat(U(zewn)), wielokat(U(wewn))
    peczki(S, pz.difference(pw.buffer(2.6)).buffer(-1), kat_do_linii(cr_pts(U(zewn + zewn[:1]), 6)), n=100 if k > .8 else 50, L=7 * (.4 + .6 * k), w=1.5 * (.5 + .5 * k), op=.3, seed=3, odst=5.2 * (.4 + .6 * k))
    S.path(dw, stroke='bg', sw=4.6 * (.4 + .6 * k))
    S.path(dw, stroke='soft', sw=3.8 * (.4 + .6 * k))
    S.path(dw, fill='bg')
    S.path(dw, fill='hi', fop=.55)
    if k < .8:
        S.path(dw, fill=S.lingrad(name + 'mo', .2, 0, .9, 1, [(0, 'bg', .35), (.4, 'bg', 0), (1, 'yel', .32)]))
    S.path(dw, stroke='cc', sw=1.1)
    S.path(dz, stroke='cc', sw=2 * (.55 + .45 * k))


def zalonowa(S, U, k=1.0):
    zal = Polygon(U([(-.35, -2.45), (.45, -2.3), (.62, -1.75), (1.2, -.9), (1.85, .1), (2.25, .8), (2.1, 1.7), (2.15, 2.4), (1.75, 1.9), (1.35, .6), (.7, -.6), (-.2, -1.9)])).buffer(-1)
    S.path(geom_d(zal.buffer(2)), fill='soft3')
    tluszcz(S, zal.buffer(1), r=4.4 * (.4 + .6 * k), seed=6, op=.6, gest=1.2, fill=.12)


def cewka(S, U, c, k=1.0, w=8.0):
    d = smooth(U(c[::6] + [c[-1]]), False)
    S.path(d, stroke='cc', sw=w)
    S.path(d, stroke='soft3', sw=w - 2.2 * (.6 + .4 * k))
    S.path(d, stroke='yel', sw=(w - 2.4) * .42, sop=.85)


def cewnik_pts(koniec, kier, R=4.4, kat=74, prosty=8.0):
    """Sztywny cewnik: od końca (w cewce) wstecz: łuk o promieniu R i kącie `kat`, potem prosty trzon. kier = kąt kierunku wsuwania (stopnie, y w dół)."""
    pts = [koniec]
    x, y = koniec
    h = math.radians(kier)
    st = .1
    n = int(math.radians(kat) * R / st)
    for _ in range(n):
        x, y = x - math.cos(h) * st, y - math.sin(h) * st
        h += st / R
        pts.append((x, y))
    for _ in range(int(prosty / st)):
        x, y = x - math.cos(h) * st, y - math.sin(h) * st
        pts.append((x, y))
    return pts, h
