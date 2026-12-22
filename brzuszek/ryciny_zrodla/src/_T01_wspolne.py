# Pomocnik zlecenia T01 (pień trzewny, więzadła żołądka, tętnice dwunastnicy): łączy warsztat K3 (dwunastnica, trzustka) i P1 (żołądek, naczynia)
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import _K3_wspolne as K
import _P1_wspolne as P
from _K3_wspolne import Ryc, Uk, box, unary_union, affinity, Polygon, Point, LineString
from _K3_wspolne import f, smooth, cr_pts, resample, arclen, point_at, normals, offset_poly, tube, vtube, szer, lamana, bracket_v, col, C, geom_g, polyline
from _P1_wspolne import Zoladek, Galazki, poswiata, odc, _dec, miekka_linia, winieta, zanik
KAT = '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/seria3/'


def zapisz(S):
    S.save(KAT + S.fid + '.svg')


def przeswit(S, pts, w0, w1=None, kolor='art', op=.5, dash='3.4 2.8', kop=.75, sw=1.1, co=7, podklad=None):
    """Naczynie albo przewód biegnący ZA narządem: przygaszone wypełnienie i przerywane brzegi. Zwraca gęstą oś."""
    w1 = w0 if w1 is None else w1
    c = resample(cr_pts(pts, 12), 1.5)
    n = len(c)
    N = normals(c)
    L, R_ = [], []
    for i, (p, nn) in enumerate(zip(c, N)):
        h = (w0 + (w1 - w0) * i / max(1, n - 1)) / 2
        L.append((p[0] + nn[0] * h, p[1] + nn[1] * h))
        R_.append((p[0] - nn[0] * h, p[1] - nn[1] * h))
    d = K.tasma_d(L, R_, co)
    if podklad:
        S.path(d, fill='bg', fop=podklad)
    S.path(d, fill=kolor, fop=op)
    S.path(K.gladka(L, co, False) + K.gladka(R_, co, False), stroke='cc', sw=sw, dash=dash, sop=kop, cap='butt')
    return c


def numer(S, x, y, t, cel=None, r=8.4, fill='bg', size=11.5, sw=1.2):
    """Numer w kółku (np. „2a”); cel – punkt na strukturze: krótki odnośnik zakończony kropką."""
    if cel:
        d = math.dist((x, y), cel)
        S.leader([(x + (cel[0] - x) * r / d, y + (cel[1] - y) * r / d), cel], r=1.8)
    S.circle(x, y, r, fill=fill, stroke='cc', sw=sw)
    S.add('<text x="%s" y="%s" style="font-size:%spx;font-weight:700;fill:currentColor;text-anchor:middle">%s</text>' % (f(x), f(y + size * .36), f(size), t))


def glowny(S, x, y, t, r=9.2):
    """Żółty numer głównej gałęzi."""
    K.nr(S, x, y, t, r, 13.5)


def przes(pts, dx, dy):
    return [(x + dx, y + dy) for x, y in pts]


def interp(T):
    def q(t):
        if t <= T[0][0]:
            return T[0][1]
        for (a, x), (b, y) in zip(T, T[1:]):
            if t <= b:
                u = (t - a) / (b - a)
                u = u * u * (3 - 2 * u)
                return x + (y - x) * u
        return T[-1][1]
    return q


# ---------------------------------------------------------------- dwa panele z tymi samymi kształtami
class Ryc2(Ryc):
    """Ryc z przedrostkiem identyfikatorów (S.pref) – ten sam narząd można narysować w dwóch panelach."""
    pref = ''

    def id(self, name):
        return '%s-%s%s' % (self.fid, self.pref, name)

    def ref(self, name):
        return 'url(#%s)' % self.id(name)


class UkM(Uk):
    """Układ wzorcowy dwunastnicy odbity lustrzanie (widok od tyłu): x -> x0 - x*k."""

    def __call__(u, x, y=None):
        if y is None:
            x, y = x
        return (u.dx - x * u.k, y * u.k + u.dy)

    def pg(u, g):
        return affinity.affine_transform(g, [-u.k, 0, 0, u.k, u.dx, u.dy])


def dwunastnica2(S, u, fill, ton, ton_op=.3, kontur=2.0, wl=5, kolor_p=None):
    """Podkowa dwunastnicy bez jelita czczego, w dowolnym zabarwieniu (kolor albo gradient), oba końce przecięte."""
    k = u.k
    wd = K.szer_dw2(k)
    G = K.jelito(S, 'dw', u.L(K.OS_DW2), lambda s, t: wd(s, t), 40 * k, fill=fill, ton=ton, ton_op=ton_op, wl=wl, k=k, kontur=0)
    tdw = G['tot']
    S.add('<g clip-path="url(#%s)">' % S.id('dw-c'))
    lus = isinstance(u, UkM)
    K.smuga(S, 'dw-b1', u.L([(150, 78), (136, 72.5), (118, 74), (104, 82)]), 7 * k, 3 * k, .6)
    for i, (q, a, b, o) in enumerate(((.33, -.5, -.05, .4), (.505, .5, .05, .42), (.62, -.5, -.05, .4), (.74, .5, 0, .45), (.84, -.5, 0, .4))):
        S.ksztalt('dw-p%d' % i, smooth(K.w_poprzek(G, q * tdw, a if not lus else -a, b if not lus else -b, 1.5)))
        K.miekko(S, 'dw-p%d' % i, 3.5 * k, 3 * k, o * .7, kolor_p(q) if kolor_p else 'musc', n=5)
    S.ksztalt('dw-od', smooth(K.w_poprzek(G, .03 * tdw, -.55, .55, -4 * k)))
    K.miekko(S, 'dw-od', 5 * k, 2 * k, .75, 'musc', n=5)
    S.path(smooth(K.w_poprzek(G, .036 * tdw, -.5, .5, -3.5 * k)), stroke='cc', sw=1.1, sop=.65)
    S.eg()
    S.use('dw', stroke='cc', sw=kontur)
    p0, p1 = G['L'][0], G['R'][0]
    K.rog2(S, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, 5.6 * k, math.dist(p0, p1) / 2, math.degrees(math.atan2(p1[1] - p0[1], p1[0] - p0[0])) - 90, kontur, .52)
    p0, p1 = G['L'][-1], G['R'][-1]
    K.rog2(S, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, math.dist(p0, p1) / 2, 6.2 * k, math.degrees(math.atan2(p0[1] - p1[1], p0[0] - p1[0])), kontur, .7)
    return G


def kikut(S, x, y, r, kolor='art', kat=0, sw=1.2):
    """Przecięty koniec naczynia: eliptyczna ściana i ciemniejsze światło."""
    S.ellipse(x, y, r, r * .5, fill=kolor, stroke='cc', sw=sw, rot=kat)
    S.ellipse(x, y, r * .58, r * .26, fill='cc', fop=.5, rot=kat)


def galazki_luku(S, os_, zakres, n, dl, w=1.4, kolor='art', op=1, strony=(1, -1), obrys=.45, faza=0):
    """Krótkie, równoległe gałązki od łuku na przemian na obie strony (dwunastnica / trzustka)."""
    c = cr_pts(os_, 10)
    A = arclen(c)[-1]
    D, D2 = '', ''
    for i in range(n):
        t = zakres[0] + (zakres[1] - zakres[0]) * i / max(1, n - 1)
        a, b = point_at(c, max(.1, A * t - .8)), point_at(c, A * t + .8)
        l = math.dist(a, b)
        ux, uy = (b[0] - a[0]) / l, (b[1] - a[1]) / l
        s = strony[(i + faza) % 2]
        L = dl[0] if s == strony[0] else dl[1]
        nx, ny = -uy * s, ux * s
        x, y = point_at(c, A * t)
        g = lambda q, o: (x + nx * L * q + ux * o * L, y + ny * L * q + uy * o * L)
        D += smooth([(x, y), g(.35, .05), g(.7, .1), g(.95, .06)])
        D2 += smooth([g(.55, .08), g(.8, .24), g(1, .3)])
    if op != 1:
        S.add('<g style="opacity:%s">' % op)
    if obrys:
        S.path(D, stroke='cc', sw=w + 1, sop=obrys)
    S.path(D, stroke=kolor, sw=w)
    S.path(D2, stroke=kolor, sw=w * .62)
    if op != 1:
        S.eg()


def szr(t, size=12.5, weight=650):
    """Rzeczywista szerokość napisu na stronie (czcionka zwężona do 90%)."""
    return szer(t, size, weight) * .9


def podpis(S, x, y, nm, cel, sub=None, strona='l', w=0, przez=(), size=12.5, dy=0):
    """Podpis z odnośnikiem wychodzącym z końca (strona 'l') albo początku ('p') wiersza nr w; przez – punkty pośrednie."""
    nm = [nm] if isinstance(nm, str) else nm
    S.label(x, y, nm, sub, anchor='start' if strona == 'l' else 'end', size=size)
    s = szr(nm[w], size) + 4
    S.leader([(x + s if strona == 'l' else x - s, y + size * 1.2 * w - 4 + dy)] + list(przez) + [cel])


# ---------------------------------------------------------------- płaty otrzewnej
def plat(S, name, A, B, n=9, op=.2, brzegi=(True, True), prazki=.24, zwis=.06, kolor='teal', podklad=.45, sw=1.5, seed=3):
    """Cienka, półprzezroczysta blaszka otrzewnej rozpięta między krzywymi A i B (ten sam kierunek).
    brzegi – które wolne brzegi (początkowy, końcowy) obrysować pełną linią; prążki biegną od przyczepu do przyczepu."""
    a, b = resample(cr_pts(A, 10), 1.5), resample(cr_pts(B, 10), 1.5)
    La, Lb = arclen(a)[-1], arclen(b)[-1]

    def ni(t):
        p, q = point_at(a, max(1e-6, La * t)), point_at(b, max(1e-6, Lb * t))
        d = math.dist(p, q) or 1
        ux, uy = (q[0] - p[0]) / d, (q[1] - p[1]) / d
        w = zwis * (1 - 2 * t) * d
        return [p, (p[0] + (q[0] - p[0]) * .33 - uy * w, p[1] + (q[1] - p[1]) * .33 + ux * w), (p[0] + (q[0] - p[0]) * .67 - uy * w, p[1] + (q[1] - p[1]) * .67 + ux * w), q]
    e0, e1 = cr_pts(ni(0), 8), cr_pts(ni(1), 8)
    pg = Polygon(a + e1 + b[::-1] + e0[::-1]).buffer(0)
    pg = max(pg.geoms, key=lambda g: g.area) if hasattr(pg, 'geoms') else pg
    d = polyline(list(LineString(a).simplify(.2).coords) + list(LineString(e1).simplify(.2).coords) + list(LineString(b[::-1]).simplify(.2).coords) + list(LineString(e0[::-1]).simplify(.2).coords)) + 'Z'
    S.ksztalt(name, d)
    S.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id(name + '-c'), S.id(name)))
    if podklad:
        S.use(name, fill='bg', fop=podklad)
    S.use(name, fill=kolor, fop=op)
    rnd = random.Random(seed)
    J, C_, F_ = '', '', ''
    for i in range(1, n):
        t = i / n + rnd.uniform(-.3, .3) / n
        q = ni(t)
        k0, k1 = rnd.uniform(0, .12), rnd.uniform(.7, 1)
        g = cr_pts(q, 6)
        g = [point_at(g, max(1e-6, arclen(g)[-1] * (k0 + (k1 - k0) * m / 4))) for m in range(5)]
        if i % 3 == 1:
            F_ += smooth(g)
        elif i % 3 == 2:
            J += smooth(g)
        C_ += smooth([(x + 1.1, y + .6) for x, y in g])
    S.add('<g clip-path="url(#%s)">' % S.id(name + '-c'))
    S.path(F_, stroke=kolor, sw=5, sop=.07)
    S.path(F_, stroke=kolor, sw=2.6, sop=.09)
    S.path(J, stroke='bg', sw=1.8, sop=.45)
    S.path(C_, stroke=kolor, sw=.7, sop=prazki)
    S.use(name, stroke=kolor, sw=5, sop=.12)
    S.eg()
    for q, e in zip(brzegi, (e0, e1)):
        if q:
            S.path(smooth(e[::4] + ([e[-1]] if (len(e) - 1) % 4 else [])), stroke=kolor, sw=sw * 1.35)
            S.path(smooth([(x - .8, y - .5) for x, y in e[::4]]), stroke='bg', sw=.7, sop=.6)
    return pg, ni


def linia_przyczepu(S, pts, kolor='teal', sw=1.5):
    S.path(smooth(pts), stroke=kolor, sw=sw)
