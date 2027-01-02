# Wspólne pomocniki zlecenia P2 (otrzewna, jelito grube, odbytnica, wątroba od dołu)
import sys, os, math, random, re
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import ryclib as R
from ryclib import *
from shapely.geometry import Polygon, LineString, Point, MultiPolygon, MultiPoint, box
from shapely.ops import unary_union, voronoi_diagram
from shapely import affinity

ROB = '/tmp/claude-0/s/560123589124/scratchpad/p2robocze'


def _f(v):
    s = ('%.1f' % v) if abs(v) >= 2 else ('%.2f' % v)
    if '.' in s:
        s = s.rstrip('0').rstrip('.')
    return '0' if s in ('-0', '') else s


R.f = _f
f = _f


# ---------- geometria -> ścieżki ----------
def ring_d(c, close=True):
    """zwarta ścieżka względna, 1 miejsce po przecinku, bez kumulacji błędu"""
    x0, y0 = round(c[0][0], 1), round(c[0][1], 1)
    out = ['M%s %sl' % (_f(x0), _f(y0))]
    seg = []
    for x, y in c[1:]:
        X, Y = round(x, 1), round(y, 1)
        dx, dy = round(X - x0, 1), round(Y - y0, 1)
        if dx == 0 and dy == 0:
            continue
        a = ('%.1f' % dx).replace('0.', '.', 1) if abs(dx) < 1 else ('%.1f' % dx).rstrip('0').rstrip('.')
        b = ('%.1f' % dy).replace('0.', '.', 1) if abs(dy) < 1 else ('%.1f' % dy).rstrip('0').rstrip('.')
        a = '0' if a in ('.0', '-.0', '') else a
        b = '0' if b in ('.0', '-.0', '') else b
        seg.append(a + (b if b.startswith('-') else ' ' + b))
        x0, y0 = X, Y
    s = ''
    for q in seg:
        s += q if (not s or q.startswith('-')) else ' ' + q
    return out[0] + s + ('Z' if close else '')


def gd(g, tol=.18):
    """shapely -> d"""
    if g is None or g.is_empty:
        return ''
    g = g.simplify(tol)
    out = []
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if p.geom_type == 'Polygon':
            for r in [p.exterior] + list(p.interiors):
                out.append(ring_d(list(r.coords)[:-1]))
        elif p.geom_type in ('LineString', 'LinearRing'):
            out.append(ring_d(list(p.coords), False))
    return ''.join(out)


def linia(pts, closed=False, n=10, tol=.15):
    c = cr_pts(pts, n, closed)
    return ring_d(list(LineString(c).simplify(tol).coords), False)


def W(pts, n=10):
    """gładki wielokąt z punktów kontrolnych"""
    return Polygon(cr_pts(pts, n, True)).buffer(0)


def pas(pts, w0, w1=None, n=14, cap=False):
    """rurka/pas o zmiennej szerokości jako Polygon"""
    w1 = w0 if w1 is None else w1
    c = cr_pts(pts, n)
    g = vtube(c, lambda s, t: w0 + (w1 - w0) * t)[0]
    if cap:
        g = g.union(Point(c[0]).buffer(w0 / 2)).union(Point(c[-1]).buffer(w1 / 2))
    return g


def gladz(g, r):
    """zaokrągla wypukłe i wklęsłe narożniki"""
    return g.buffer(-r).buffer(2 * r).buffer(-r)


def elipsa(x, y, rx, ry, rot=0):
    return affinity.rotate(affinity.scale(Point(x, y).buffer(1, 32), rx, ry), rot, origin=(x, y))


def nieregularna(x, y, rx, ry, rot=0, amp=.05, k=5, seed=1, n=48):
    """lekko nieregularna elipsa – żywy przekrój"""
    rnd = random.Random(seed)
    F = [(j, rnd.uniform(.3, 1) * amp / (j ** .5), rnd.uniform(0, 6.28)) for j in range(2, k + 1)]
    P_ = []
    for i in range(n):
        a = 2 * math.pi * i / n
        q = 1 + sum(b * math.cos(j * a + p) for j, b, p in F)
        P_.append((rx * q * math.cos(a), ry * q * math.sin(a)))
    a = math.radians(rot)
    return Polygon([(x + u * math.cos(a) - v * math.sin(a), y + u * math.sin(a) + v * math.cos(a)) for u, v in P_]).buffer(0)


# ---------- Svg z kształtami wielokrotnego użytku ----------
class Rys(Svg):
    def ks(self, name, d):
        """zapisuje kształt w defs (raz), do użycia przez uz() i wytnij()"""
        self.defs.append('<path id="%s" d="%s"/>' % (self.id(name), d))
        self.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (self.id(name + 'C'), self.id(name)))
        return name

    def uz(self, name, fill='none', tr=None, **k):
        self.add('<use href="#%s"%s style="%s"/>' % (self.id(name), ' transform="translate(%s %s)"' % tr if tr else '',
                                                     self._st(fill, **k)))

    def wyt(self, name, extra=''):
        self.add('<g clip-path="url(#%s)"%s>' % (self.id(name + 'C'), ' ' + extra if extra else ''))

    def render(self):
        """zakończenia linii (dziedziczone) raz na całą rycinę – lżejszy plik"""
        t = super().render()
        k = ';stroke-linecap:round;stroke-linejoin:round'
        t = t.replace(k, '').replace('fill:none;', '')
        t = re.sub(r'(?<![\d.])0\.(\d)', r'.\1', t)
        t = re.sub(r'(?<=\d) (?=-)', '', t) if False else t
        i = t.index('</defs>') + 7 if '</defs>' in t else t.index('</title>') + 8
        j = t.rindex('</svg>')
        return t[:i] + '\n<g style="fill:none;stroke-linecap:round;stroke-linejoin:round">' + t[i:j] + '</g>\n' + t[j:]

    def zap(self, final=False):
        p = os.path.join(OUT if final else ROB, self.fid + '.svg')
        self.save(p)
        print(self.fid, 'H', self.h, os.path.getsize(p) // 1024, 'KB', p)


def bryla(S, name, d, baza='soft', ton='musc', t0=.08, t1=.5, glebia=10, kontur=1.7, rzut=(2, 3), rzut_op=.1, blask=.35, ciemny=.055,
          konturop=1, zostaw=False, lekka=False):
    """Bryła: cień rzucony, podkład, gradient (światło z lewej-góry), miękki cień własny po prawej-dole, światło po lewej-górze."""
    if not isinstance(d, str):
        d = gd(d)
    S.ks(name, d)
    if rzut:
        S.uz(name, fill='cc', tr=rzut, fop=rzut_op)
    S.uz(name, fill=baza or 'bg')
    g = S.lingrad(name + 'G', .15, 0, .85, 1, [(0, ton, t0), (.55, ton, (t0 + t1) / 2), (1, ton, t1)])
    S.uz(name, fill=g)
    S.wyt(name)
    q = glebia
    H = '#' + S.id(name)

    def obwod(kol, lista):
        S.add('<g style="stroke:%s">' % col(kol) + ''.join(
            '<use href="%s" transform="translate(%s %s)" stroke-width="%s" stroke-opacity="%s"/>' % (H, _f(a), _f(b), _f(w), ('%.3f' % o).lstrip('0').rstrip('0'))
            for w, o, a, b in lista) + '</g>')
    obwod('cc', [(q * w, ciemny * o, -q * .3, -q * .38) for w, o in (((1.8, 2.2),) if lekka else ((2.4, .8), (1.6, 1), (.9, 1.2)))])
    obwod('bg', [(q * w, blask * o, q * .28, q * .32) for w, o in (((.8, 1.2),) if lekka else ((1.3, .5), (.6, .9)))])
    if not zostaw:
        S.eg()
    if kontur and not zostaw:
        S.uz(name, stroke='cc', sw=kontur, sop=konturop if konturop != 1 else None)
    return name


def tluszcz(S, g, r=5, kolor='yel', op=.35, sw=.8, fill=None, fop=.25, seed=3, wsp=.86):
    """Płatki tłuszczu: ciasno upakowane, zaokrąglone komórki (Voronoi)."""
    rnd = random.Random(seed)
    x0, y0, x1, y1 = g.bounds
    P_ = []
    y = y0 - r
    k = 0
    while y < y1 + r:
        x = x0 - r + (r if k % 2 else 0)
        while x < x1 + r:
            P_.append((x + rnd.uniform(-.55, .55) * r, y + rnd.uniform(-.5, .5) * r))
            x += 2 * r
        y += 1.75 * r
        k += 1
    if len(P_) < 4:
        return
    D = []
    for c in voronoi_diagram(MultiPoint(P_)).geoms:
        if not c.intersects(g):
            continue
        c = c.intersection(g.buffer(-.3)) if not g.contains(c) else c
        for q in (c.geoms if hasattr(c, 'geoms') else [c]):
            if q.geom_type != 'Polygon':
                continue
            q = q.buffer(-r * .42).buffer(r * .42 * wsp)
            if q.is_empty or q.area < r * r * .5:
                continue
            for z in (q.geoms if hasattr(q, 'geoms') else [q]):
                D.append(gd(z, .3))
    d = ''.join(D)
    S.path(d, fill=fill or 'none', fop=fop if fill else None, stroke=kolor, sw=sw, sop=op)


def rurka(S, pts, w0, w1=None, kolor='art', obrys=1.4, n=12, swiatlo=True, koniec=True, start=False, dash=None):
    """Naczynie jako rurka: obrys, kolor, cień po prawej-dole, pasek światła."""
    w1 = w0 if w1 is None else w1
    c = cr_pts(pts, n)
    g = vtube(c, lambda s, t: w0 + (w1 - w0) * t)[0]
    if koniec:
        g = g.union(Point(c[-1]).buffer(w1 / 2))
    if start:
        g = g.union(Point(c[0]).buffer(w0 / 2))
    return g, c


def rysuj_rurki(S, lista, kolor='art', obrys=1.3, tol=.12, swiatlo=.5):
    """lista: [(pts, w0, w1)] – jedno drzewo naczyniowe, obrys wspólny (bez kresek w rozwidleniach)."""
    G = []
    hl = []
    for it in lista:
        pts, w0, w1 = it[:3]
        g, c = rurka(S, pts, w0, w1, start=len(it) > 3)
        G.append(g)
        if w0 >= 2.4:
            of = offset_poly(c, w0 * .17)
            k = max(2, int(len(of) * .94))
            hl.append((of[1:k], max(.55, w0 * .2)))
    U = unary_union(G).buffer(.01)
    U = gladz(U, .35) if U.area > 0 else U
    d = gd(U, tol)
    S.path(d, fill=kolor, stroke='cc', sw=obrys, extra='paint-order:stroke')
    if swiatlo:
        byw = {}
        for of, w in hl:
            byw.setdefault(round(w * 2) / 2 or .5, []).append(ring_d(list(LineString(of).simplify(.2).coords), False))
        for w, ds in byw.items():
            S.path(''.join(ds), stroke='bg', sw=w, sop=swiatlo)
    return U


def faldy(g, amp=2, lam=6, seed=1, ostre=1.6):
    """brzeg błony śluzowej: fałdziki wpuklone do światła (do wnętrza wielokąta g)"""
    rnd = random.Random(seed)
    if hasattr(g, 'geoms'):
        g = max(g.geoms, key=lambda q: q.area)
    L_ = g.exterior.length
    k = max(3, round(L_ / lam))
    am = [rnd.uniform(.35, 1.0) * amp for _ in range(k)]
    fz = [rnd.uniform(-.25, .25) for _ in range(k)]
    n = int(L_ / 1.1)
    ring = [g.exterior.interpolate(L_ * i / n) for i in range(n)]
    ring = [(p.x, p.y) for p in ring]
    ccw = g.exterior.is_ccw
    out = []
    for i, p in enumerate(ring):
        a, b = ring[i - 2], ring[(i + 2) % n]
        dx, dy = b[0] - a[0], b[1] - a[1]
        l = math.hypot(dx, dy) or 1
        nx, ny = (-dy / l, dx / l) if ccw else (dy / l, -dx / l)
        u = i / n * k
        j = int(u) % k
        q = am[j] * max(0, math.sin((u - int(u) + 0) * math.pi)) ** ostre
        out.append((p[0] + nx * q, p[1] + ny * q))
    r = Polygon(out).buffer(0)
    return max(r.geoms, key=lambda z: z.area) if hasattr(r, 'geoms') else r


def wkleslosc(S, name, d, dno='musc', op=.3, glebia=8, ciemny=.09, kontur=1.1, konturop=.85, blask=.4, podklad='bg'):
    """Światło narządu / zagłębienie: cień po lewej-górze (ściana zasłania światło), jaśniej po prawej-dole."""
    if not isinstance(d, str):
        d = gd(d)
    S.ks(name, d)
    if podklad:
        S.uz(name, fill=podklad)
    S.uz(name, fill=dno, fop=op)
    S.wyt(name)
    for w, o in ((2.4, .7), (1.6, 1), (.8, 1.3)):
        S.uz(name, stroke='cc', sw=round(glebia * w, 1), sop=round(ciemny * o, 3), tr=(_f(glebia * .3), _f(glebia * .4)))
    S.uz(name, stroke='bg', sw=round(glebia * .7, 1), sop=blask, tr=(_f(-glebia * .2), _f(-glebia * .25)))
    S.eg()
    if kontur:
        S.uz(name, stroke='cc', sw=kontur, sop=konturop)
    return name


def jelito(S, name, g, sciana=3.4, amp=2.2, lam=6, seed=1, kontur=1.6, ton='musc', t0=.25, t1=.6, dno=.22, rzut=(1.6, 2.2)):
    """Przekrój poprzeczny cewy jelitowej: ściana + pofałdowana śluzówka + światło."""
    bryla(S, name, g, ton=ton, t0=t0, t1=t1, glebia=min(7, sciana * 1.6), kontur=kontur, rzut=rzut, blask=.3)
    inn = g.buffer(-sciana)
    w = faldy(inn, amp, lam, seed)
    wkleslosc(S, name + 'w', w, dno=ton, op=dno, glebia=max(3, math.sqrt(w.area) * .16), kontur=1, ciemny=.07)
    return w


def kropki(S, poly, n=60, r=.9, kolor='cc', op=.3, seed=3):
    """Kropkowanie w lekkim zapisie: punkty jako kreski zerowej długości z okrągłym końcem (dwie wielkości)."""
    rnd = random.Random(seed)
    minx, miny, maxx, maxy = poly.bounds
    D = {0: [], 1: []}
    k = 0
    for _ in range(n * 40):
        if k >= n:
            break
        x, y = rnd.uniform(minx, maxx), rnd.uniform(miny, maxy)
        if poly.contains(Point(x, y)):
            D[k % 2].append('M%s %sh0' % (_f(round(x, 1)), _f(round(y, 1))))
            k += 1
    for j, w in ((0, 1.35), (1, 2.15)):
        if D[j]:
            S.path(''.join(D[j]), stroke=kolor, sw=round(r * w, 2), sop=op)


R.kropki = kropki


def pieczatka(S, x, y, t, kolor='teal', size=11.5, anchor='middle', pad=7):
    """Krótki napis w obwódce (stempel)"""
    w = szer(t, size, 650) + 2 * pad
    x0 = x - w / 2 if anchor == 'middle' else x
    S.rect(x0, y - 10.5, w, 17, 8.5, fill='bg', stroke=kolor, sw=1.2)
    S.rect(x0, y - 10.5, w, 17, 8.5, fill=kolor, fop=.13)
    S.text(x0 + w / 2, y + 2, t, size=size, weight=650, anchor='middle', halo=False)
    return w


# ---------- jelito grube od zewnątrz ----------
class Okreznica:
    """Okrężnica wzdłuż osi: nieregularne wypuklenia (osobno po obu stronach), wcięcia, taśma swobodna.
    os_ – punkty osi (rzadkie), w(t) – szerokość, h(t) – wyrazistość wypukleń 0..1, tas – przesunięcie taśmy (ułamek szerokości)."""

    def __init__(self, os_, w, h=lambda t: 1, seed=1, lam=.68, amp=.15, tas=-.06):
        self.p = resample(cr_pts(os_, 14), 1.0)
        self.s = arclen(self.p)
        self.L = self.s[-1]
        self.n = normals(self.p)
        self.w, self.h, self.tas = w, h, tas
        rnd = random.Random(seed)
        self.gr = []
        for bok in (0, 1):
            g, x = [0.0], 0.0
            while x < self.L:
                x += w(min(1, x / self.L)) * lam * rnd.uniform(.72, 1.3)
                g.append(x)
            self.gr.append(g)
        self.k = [[rnd.uniform(.75, 1.15) for _ in g] for g in self.gr]
        self.amp = amp
        E = [[], []]
        for (x, y), s, (nx, ny) in zip(self.p, self.s, self.n):
            t = s / self.L
            for bok, z in ((0, 1), (1, -1)):
                r = self.prom(s, bok)
                E[bok].append((x + z * nx * r, y + z * ny * r))
        self.E = E
        self.g = Polygon(E[0] + E[1][::-1]).buffer(0)
        if hasattr(self.g, 'geoms'):
            self.g = max(self.g.geoms, key=lambda q: q.area)

    def prom(self, s, bok):
        t = s / self.L
        g = self.gr[bok]
        j = max(i for i, q in enumerate(g) if q <= s + 1e-6)
        j = min(j, len(g) - 2)
        u = (s - g[j]) / (g[j + 1] - g[j])
        b = math.sin(math.pi * min(1, max(0, u))) ** .62
        W0 = self.w(t)
        return W0 / 2 * (1 - self.amp * 2 * self.h(t) * (1 - b * self.k[bok][j]))

    def pkt(self, s, q):
        """punkt w odległości q (ułamek szerokości, + = strona 0) od osi na długości s"""
        i = min(len(self.p) - 1, max(0, int(round(s))))
        W0 = self.w(self.s[i] / self.L)
        return (self.p[i][0] + self.n[i][0] * q * W0, self.p[i][1] + self.n[i][1] * q * W0)

    def faktura(self, S, s0=0, s1=None, tasma=True, op=1, swiatlo=(-.55, -.83)):
        """wcięcia, cienie i błyski na wypukleniach, taśma; rysuj po bryla()"""
        s1 = s1 or self.L
        C, CI, BL = [], [], []
        for bok, z in ((0, 1), (1, -1)):
            for j, x in enumerate(self.gr[bok]):
                if not (s0 + 2 < x < s1 - 2):
                    continue
                t = x / self.L
                if self.h(t) < .25:
                    continue
                a = self.pkt(x, z * (.5 - self.amp * self.h(t) * .9))
                m = self.pkt(x + 1.8, z * .3)
                b = self.pkt(x + .5, z * max(.1, abs(self.tas) + .09))
                C.append('M%s %sQ%s %s %s %s' % (_f(a[0]), _f(a[1]), _f(m[0]), _f(m[1]), _f(b[0]), _f(b[1])))
                c1, c2 = self.pkt(x + 3.6, z * .42), self.pkt(x + 5, z * .26)
                CI.append('M%s %sQ%s %s %s %sQ%s %s %s %sZ' % (_f(a[0]), _f(a[1]), _f(m[0]), _f(m[1]), _f(b[0]), _f(b[1]), _f(c2[0]), _f(c2[1]), _f(c1[0]), _f(c1[1])))
            for j in range(len(self.gr[bok]) - 1):
                a, b = self.gr[bok][j], self.gr[bok][j + 1]
                x = (a + b) / 2
                if not (s0 + 3 < x < s1 - 3) or self.h(x / self.L) < .25:
                    continue
                i = min(len(self.n) - 1, int(x))
                if (self.n[i][0] * z) * swiatlo[0] + (self.n[i][1] * z) * swiatlo[1] < .1:
                    continue
                q = z * .33
                u0, u1 = self.pkt(a + (b - a) * .28, q), self.pkt(a + (b - a) * .72, q)
                um = self.pkt(x, z * .385)
                BL.append('M%s %sQ%s %s %s %s' % (_f(u0[0]), _f(u0[1]), _f(um[0]), _f(um[1]), _f(u1[0]), _f(u1[1])))
        if CI:
            S.path(''.join(CI), fill='cc', fop=round(.13 * op, 3))
            S.path(''.join(C), stroke='cc', sw=1.1, sop=round(.5 * op, 3))
            S.path(''.join(BL), stroke='bg', sw=2.6, sop=round(.6 * op, 3))
        if tasma:
            self.tasma(S, s0, s1)

    def tasma(self, S, s0, s1, w=.15, kon=0):
        L_, P_ = [], []
        n = int((s1 - s0) / 3)
        for i in range(n + 1):
            s = s0 + (s1 - s0) * i / n
            q = w * (1 if not kon else max(.12, min(1, (n - i) / (n * kon))))
            L_.append(self.pkt(s, self.tas + q / 2))
            P_.append(self.pkt(s, self.tas - q / 2))
        g = Polygon(L_ + P_[::-1]).buffer(0)
        S.path(gd(g, .15), fill='bg')
        S.path(gd(g, .15), fill='bone', fop=.75, stroke='cc', sw=.8, sop=.45)
        return g
