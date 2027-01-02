"""Pomocnik zlecenia T10 (okrężnica – cechy i przebieg, odbytnica z boku). Warsztat K4/P2 + światłocień liczony z bryły (pole wysokości -> warstwice), przyczepki sieciowe, zapis.
Uruchamianie skryptów: --rob -> scratchpad/t10rob, bez flagi -> ryc/seria3; --bez = bez napisów."""
import sys, os, math, random, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from _K4_wspolne import *
from _K4_wspolne import _f

ROB = '/tmp/claude-0/s/560123589124/scratchpad/t10rob'
SERIA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'seria3')
BEZ = '--bez' in sys.argv


def zapisz10(S):
    svg, powt = lekki(S.render())
    defs = []
    for k, d in enumerate(powt):
        i = '%s-k%d' % (S.fid, k)
        svg = svg.replace('<path d="%s"' % d, '<use href="#%s"' % i)
        defs.append('<path id="%s" d="%s"/>' % (i, d))
    if defs:
        svg = svg.replace('<defs>', '<defs>' + ''.join(defs), 1)
    svg = grupuj(re.sub(r'(opacity|width):0\.(\d)', r'\1:.\2', svg))
    p = os.path.join(ROB if '--rob' in sys.argv else SERIA, S.fid + '.svg')
    open(p, 'w', encoding='utf-8').write(svg)
    print(S.fid, 'H', S.h, '%.0f KB' % (len(svg.encode()) / 1024), p)


def grupuj(svg):
    """kolejne elementy z tym samym kolorem wypełnienia (bez obrysu) -> wspólna grupa <g>; lżejszy plik, ten sam obraz"""
    out, buf, kol = [], [], None
    wz = re.compile(r'^(<(?:path|use|circle|ellipse|rect) [^>]*?style=")fill:([^;"]+);fill-opacity:([\d.]+)("/>)$')

    def zrzut():
        if len(buf) > 1:
            out.append('<g style="fill:%s">' % kol)
            out.extend(re.sub(r' style="fill-opacity:([\d.]+)"', r' fill-opacity="\1"', a + 'fill-opacity:' + o + z) for a, _, o, z in buf)
            out.append('</g>')
        elif buf:
            a, c, o, z = buf[0]
            out.append(a + 'fill:' + c + ';fill-opacity:' + o + z)
        buf.clear()
    for ln in svg.split('\n'):
        m = wz.match(ln)
        if not m:
            zrzut()
            out.append(ln)
            continue
        if buf and m.group(2) != kol:
            zrzut()
        kol = m.group(2)
        buf.append(m.groups())
    zrzut()
    return '\n'.join(out)


def szr(t, size=12.5, weight=650):
    """rzeczywista szerokość napisu na stronie (czcionka zwężona do 90%)"""
    return szer(t, size, weight) * .9


def podp(S, x, y, nm, cel=None, sub=None, strona='l', w=None, przez=(), size=12.5, dy=0, fill=None):
    """podpis z odnośnikiem: strona 'l' = tekst od x w prawo, 'p' = tekst kończy się na x; w = numer wiersza, z którego wychodzi linia (None = środek bloku nazw)"""
    nm = [nm] if isinstance(nm, str) else nm
    pod(S, x, y, nm, None, sub, 'start' if strona == 'l' else 'end', fill=fill, size=size)
    if cel is None:
        return
    if w is None:
        s, yy = max(szr(q, size) for q in nm), y + (len(nm) - 1) / 2 * size * 1.2 - size * .33
    else:
        s, yy = szr(nm[w], size), y + w * size * 1.2 - size * .33
    S.leader([(x + s + 4 if strona == 'l' else x - s - 4, yy + dy)] + list(przez) + [cel])


# ---------- światłocień z pola wysokości ----------
def rozmyj(A, s):
    """rozmycie Gaussa (rozdzielne), brzegi powielone"""
    if s <= 0:
        return A
    r = max(1, int(3 * s))
    k = np.exp(-np.arange(-r, r + 1) ** 2 / (2 * s * s))
    k /= k.sum()
    for ax in (0, 1):
        B = np.pad(A, [(r, r) if i == ax else (0, 0) for i in (0, 1)], mode='edge')
        A = np.apply_along_axis(lambda v: np.convolve(v, k, 'valid'), ax, B)
    return A


def lambert(Z, krok, L=(-.5, -.6, .62)):
    """jasność powierzchni z = Z(y, x); światło z lewej-góry-przodu"""
    gy, gx = np.gradient(Z, krok)
    n = np.sqrt(gx * gx + gy * gy + 1)
    l = math.sqrt(sum(q * q for q in L))
    return (-gx * L[0] - gy * L[1] + L[2]) / n / l


def warstwica(A, x0, y0, krok, prog, tol=.35, minpole=6):
    """obszar {A > prog} jako ścieżka SVG (kwadraty maszerujące); do użycia z fill-rule:evenodd"""
    B = np.pad(A, 1, constant_values=-1e9)
    B = np.where(B < -1e8, prog - 1e-3 - abs(prog) * .02, B)
    x0, y0 = x0 - krok, y0 - krok
    M = B > prog
    H, W_ = B.shape
    nast = {}
    idx = np.argwhere((M[:-1, :-1].astype(int) + M[1:, :-1] + M[:-1, 1:] + M[1:, 1:]) % 4 != 0)

    def kr(i, j, k, l):
        a, b = B[i, j], B[k, l]
        t = (prog - a) / (b - a)
        return (round(x0 + (j + (l - j) * t) * krok, 2), round(y0 + (i + (k - i) * t) * krok, 2))
    for i, j in idx:
        q = (M[i, j], M[i, j + 1], M[i + 1, j + 1], M[i + 1, j])
        g = lambda: kr(i, j, i, j + 1)
        p = lambda: kr(i, j + 1, i + 1, j + 1)
        d = lambda: kr(i + 1, j, i + 1, j + 1)
        l = lambda: kr(i, j, i + 1, j)
        E = {(1, 0, 0, 0): [(l, g)], (0, 1, 0, 0): [(g, p)], (0, 0, 1, 0): [(p, d)], (0, 0, 0, 1): [(d, l)],
             (0, 1, 1, 1): [(g, l)], (1, 0, 1, 1): [(p, g)], (1, 1, 0, 1): [(d, p)], (1, 1, 1, 0): [(l, d)],
             (1, 1, 0, 0): [(l, p)], (0, 1, 1, 0): [(g, d)], (0, 0, 1, 1): [(p, l)], (1, 0, 0, 1): [(d, g)],
             (1, 0, 1, 0): [(l, g), (p, d)], (0, 1, 0, 1): [(g, p), (d, l)]}[tuple(int(v) for v in q)]
        for a, b in E:
            a, b = a(), b()
            if a != b:
                nast.setdefault(a, []).append(b)
    out = []
    while nast:
        s = next(iter(nast))
        ring = [s]
        c = s
        while c in nast:
            n = nast[c].pop()
            if not nast[c]:
                del nast[c]
            if n == s:
                break
            ring.append(n)
            c = n
        if len(ring) > 3 and abs(Polygon(ring).area) > minpole:
            r = list(LineString(ring + [ring[0]]).simplify(tol).coords)[:-1]
            if len(r) > 2:
                out.append(ring_d(r))
    return ''.join(out)


def cieniuj(S, A, x0, y0, krok, ciemne=(), jasne=(), tol=.35, minpole=6):
    """nakłada warstwy: ciemne = [(próg, kolor, krycie)] dla A < próg; jasne – dla A > próg"""
    for lista, z in ((ciemne, -1), (jasne, 1)):
        for prog, kol, op in lista:
            d = warstwica(A * z, x0, y0, krok, prog * z, tol, minpole)
            if d:
                S.add('<path d="%s" fill-rule="evenodd" style="fill:%s;fill-opacity:%s"/>' % (d, col(kol), op))


def siatka(x0, y0, x1, y1, krok):
    X, Y = np.meshgrid(np.arange(x0, x1 + krok / 2, krok), np.arange(y0, y1 + krok / 2, krok))
    return X, Y


# ---------- tłuszcz / przyczepki ----------
def przyczepka(S, name, pts, w=9, seed=1, kontur=1.15, zr=.27):
    """przyczepka sieciowa: gruszkowaty płatek tłuszczu w cienkiej błonie – wąska nasada, szerszy, zrazikowaty koniec; pts – oś od nasady do końca"""
    if not any('%s"' % S.id('tlk') in q for q in S.defs):
        S.radgrad('tlk', .36, .3, .8, [(0, 'bg', .95), (.35, 'soft3', 1), (.8, 'hi', .8), (1, 'yel', .7)])
    rnd = random.Random(seed)
    c = resample(cr_pts(pts, 12), 1)
    m = len(c)
    szp = lambda t: w * (.2 + .34 * math.sin(math.pi * min(1, .02 + t * .72)) ** 1.5)
    rdz = vtube(c, lambda s_, t: 2 * szp(t))[0].union(Point(c[-1]).buffer(szp(1))).union(Point(c[0]).buffer(szp(0)))
    # zraziki: gęsto w środku i po brzegu, żaden nie odstaje
    P_, k = [], 0
    x0, y0, x1, y1 = rdz.bounds
    while k < 900:
        k += 1
        r = w * zr * rnd.uniform(.7, 1.15)
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
        if rdz.buffer(-r * .55).contains(Point(x, y)) and all(math.hypot(x - q[0], y - q[1]) > (r + q[3]) * .8 for q in P_):
            P_.append((x, y, r * rnd.uniform(1.05, 1.3), r, rnd.uniform(0, 180)))
    g = gladz(unary_union([Point(q[0], q[1]).buffer((q[2] + q[3]) / 2) for q in P_] + [rdz]).buffer(.7), 1)
    g = g.buffer(1.6).buffer(-1.6)
    g = max(g.geoms, key=lambda q: q.area) if hasattr(g, 'geoms') else g
    L = g.exterior.length
    d = smooth([g.exterior.interpolate(L * i / round(L / 4.8)).coords[0] for i in range(round(L / 4.8))], True)
    S.ks(name, d)
    S.uz(name, fill='cc', tr=(1.2, 1.9), fop=.18)
    S.uz(name, fill='bg')
    S.uz(name, fill='hi', fop=.75)
    S.uz(name, fill='yel', fop=.16)
    S.add('<g style="fill:%s;stroke:%s;stroke-width:.7;stroke-opacity:.6">' % (S.ref('tlk'), col('yel')) + ''.join(
        '<circle cx="%s" cy="%s" r="%s"/>' % (_f(x), _f(y), _f((rx + ry) / 2)) for x, y, rx, ry, a in P_[::-1]) + '</g>')
    S.wyt(name)
    S.uz(name, stroke='cc', sw=3.4, sop=.13, tr=(-.9, -1.1))
    S.uz(name, stroke='bg', sw=1.6, sop=.7, tr=(.7, .8))
    S.eg()
    S.uz(name, stroke='cc', sw=kontur, sop=.9)
    return g


# ---------- okrężnica wzdłuż dowolnej osi: wypuklenia w sektorach między taśmami, światłocień z bryły ----------
def _gl(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


class Kiszka:
    """os_ – punkty osi; w(t) – szerokość; h(t) – wyrazistość wypukleń 0..1; taśmy: tF(t) swobodna, tO(t) sieciowa – położenie w poprzek (-1..1 połowy szerokości, |x|>1 = niewidoczna).
    Strona q>0 to normalna (-dy, dx): przy osi idącej w górę – prawa strona rysunku."""

    def __init__(self, os_, w, h=lambda t: 1, tF=lambda t: 0, tO=lambda t: -9, seed=1, lam=.78, amp=.2, krok=1.5, tasz=.2):
        self.p = resample(cr_pts(os_, 14), 1.0)
        self.s = arclen(self.p)
        self.L = self.s[-1]
        self.w, self.h, self.tF, self.tO, self.amp, self.tasz = w, h, tF, tO, amp, tasz
        n = normals(self.p)
        P_ = np.array(self.p)
        N = np.array(n)
        for k in (0, 1):
            N[:, k] = np.convolve(np.pad(N[:, k], 4, mode='edge'), np.ones(9) / 9, 'valid')
        N /= np.hypot(N[:, 0], N[:, 1])[:, None]
        self.n = N
        rnd = random.Random(seed)
        self.wc = []
        for sek in range(3):
            g, x = [-w(0) * lam * rnd.uniform(.1, .9)], 0
            x = g[0]
            while x < self.L + 40:
                x += w(min(1, max(0, x / self.L))) * lam * rnd.uniform(.78, 1.25)
                g.append(x)
            self.wc.append((np.array(g), [rnd.uniform(.75, 1.1) for _ in g]))
        T_ = np.array(self.s) / self.L
        self.H = np.array([w(t) / 2 for t in T_])
        self.HH = np.array([h(t) for t in T_])
        self.F = np.array([tF(t) for t in T_])
        self.O = np.array([tO(t) for t in T_])
        self.krok = krok

    def warstwa(self, s0=0, s1=None, kap=(False, False), glad=1.0):
        """odcinek osi s0..s1 jako osobna warstwa (jelito krzyżujące samo siebie); na płaskich końcach światłocień przechodzi bez szwu w sąsiednią warstwę.
        Zwraca słownik: g – kształt, A – jasność, kon – kontur bez płaskich końców."""
        s1 = self.L if s1 is None else s1
        i0, i1 = int(round(s0)), min(len(self.p) - 1, int(round(s1)))
        I = np.arange(i0, i1 + 1)
        S_, P_, N = np.array(self.s), np.array(self.p), self.n
        E = []
        for bok in (1, -1):
            r = self._r(S_[I], I, np.full(len(I), float(bok)))
            E.append(P_[I] + N[I] * (r * bok)[:, None])
        cz = []
        for k in range(0, len(I) - 1, 1):
            cz.append(MultiPoint([tuple(E[0][k]), tuple(E[0][k + 1]), tuple(E[1][k + 1]), tuple(E[1][k])]).convex_hull.buffer(.02))
        g = unary_union(cz)
        for k, i in zip(kap, (i0, i1)):
            if k:
                g = g.union(Point(self.p[i]).buffer(self.H[i] * .93))
        g = gladz(g, glad) if glad else g
        g = max(g.geoms, key=lambda q: q.area) if hasattr(g, 'geoms') else g
        g = Polygon(g.exterior) if g.interiors and max(Polygon(r).area for r in g.interiors) < 12 else g
        kon = g.boundary
        for k, j in zip(kap, (0, -1)):
            if not k:
                a, b = E[0][j], E[1][j]
                kon = kon.difference(LineString([tuple(a), tuple(b)]).buffer(1.3, cap_style='flat'))
        x0, y0, x1, y1 = g.bounds
        x0, y0, krok = x0 - 4, y0 - 4, self.krok
        X, Y = siatka(x0, y0, x1 + 4, y1 + 4, krok)
        # trochę osi poza odcinkiem: bez krawędzi na końcach
        J = np.arange(max(0, i0 - (0 if kap[0] else 6)), min(len(self.p), i1 + 1 + (0 if kap[1] else 6)))
        D = (X[..., None] - P_[J, 0]) ** 2 + (Y[..., None] - P_[J, 1]) ** 2
        i = J[D.argmin(-1)]
        q = (X - P_[i, 0]) * N[i, 0] + (Y - P_[i, 1]) * N[i, 1]
        d = np.sqrt(D.min(-1))
        r = self._r(S_[i], i, np.clip(q / self.H[i], -1, 1))
        gl_, b_ = self._g, self._b
        Z = np.sqrt(np.clip(r * r - d * d, 0, None))
        Z = rozmyj(Z, 1 / krok)
        A = lambert(Z * .85, krok, (-.38, -.48, .8))
        A = rozmyj(A * (1 - .34 * (1 - _gl(b_, 0, .6)) * gl_), .7)
        return dict(g=g, A=A, x0=x0, y0=y0, kon=kon, s0=s0, s1=s1)

    def _r(self, s, i, u):
        """promień powierzchni w miejscu (s, u)"""
        O, F = self.O[i], self.F[i]
        sek = np.where(u < O, 0, np.where(u < F, 1, 2))
        b = np.zeros_like(u)
        for k, (g, wys) in enumerate(self.wc):
            j = np.clip(np.searchsorted(g, s, 'right') - 1, 0, len(g) - 2)
            v = np.sin(np.pi * np.clip((s - g[j]) / (g[j + 1] - g[j]), 0, 1)) ** .55 * np.array(wys)[j]
            b = np.where(sek == k, v, b)
        d = np.minimum(np.abs(u - F), np.abs(u - O))
        g_ = _gl(d, .05, .55)
        self._b, self._g = b, g_ * self.HH[i]
        a = self.amp * self.HH[i]
        return self.H[i] * (1 - a + a * (b * g_ + .25 * (1 - g_)))

    def pkt(self, s, u):
        i = min(len(self.p) - 1, max(0, int(round(s))))
        return (self.p[i][0] + self.n[i][0] * u * self.H[i], self.p[i][1] + self.n[i][1] * u * self.H[i])

    def bryla(self, S, name, w, ton=.12, cien=.13, ciemne=None, jasne=None, tol=.45, minpole=5):
        """rysuje warstwę w (wynik warstwa()); zostawia otwartą grupę przyciętą do kształtu – potem wciecia(), tasma(), S.eg() i kontur()"""
        S.ks(name, gd(w['g'], .15))
        if cien:
            S.uz(name, fill='cc', tr=(1.8, 2.8), fop=cien)
        S.uz(name, fill='bg')
        S.uz(name, fill='soft')
        S.uz(name, fill='musc', fop=ton)
        S.wyt(name)
        cieniuj(S, w['A'], w['x0'], w['y0'], self.krok,
                ciemne or [(q, 'musc', .12) for q in (.93, .86, .79, .71, .62, .52)] + [(.45, 'art', .1), (.4, 'cc', .09), (.26, 'cc', .1)],
                jasne or [(.945, 'bg', .22), (.98, 'bg', .28)], tol, minpole)

    def kontur(self, S, w, sw=1.8, **k):
        S.path(gd(w['kon'], .15), stroke='cc', sw=sw, **k)

    def wciecia(self, S, s0=0, s1=None, op=.45, sw=.9):
        """linie dna wcięć: od taśmy do brzegu albo do drugiej taśmy"""
        s1 = s1 or self.L
        D = ''
        for k, (g, _) in enumerate(self.wc):
            for x in g:
                if not s0 < x < s1:
                    continue
                i = min(len(self.p) - 1, int(x))
                if self.HH[i] < .3:
                    continue
                O, F = max(-1, self.O[i]), min(1, self.F[i])
                a, b = ((-1, O), (O, F), (F, 1))[k]
                if b - a < .3:
                    continue
                z = .13
                a, b = (a + z if a > -1 else -.94), (b - z if b < 1 else .94)
                m = (a + b) / 2
                pm = self.pkt(x + 1.2, m)
                D += smooth([self.pkt(x, a), pm, self.pkt(x, b)])
        if D:
            S.path(D, stroke='cc', sw=sw, sop=op)

    def tasma(self, S, name, ktora='F', s0=0, s1=None, kolor='hi', kop=.35, sw=.9, zwez=(0, 0)):
        s1 = s1 or self.L
        V = self.F if ktora == 'F' else self.O
        a, b = [], []
        n = max(6, int((s1 - s0) / 4))
        for j in range(n + 1):
            s = s0 + (s1 - s0) * j / n
            i = min(len(self.p) - 1, int(round(s)))
            e = min(1, .15 + (s - s0) / zwez[0]) if zwez[0] else 1
            e = min(e, .15 + (s1 - s) / zwez[1]) if zwez[1] else e
            q = self.tasz * e
            c = max(-1.05, min(1.05, V[i]))
            a.append(self.pkt(s, max(-1, min(1, c + q))))
            b.append(self.pkt(s, max(-1, min(1, c - q))))
        g = Polygon(a + b[::-1]).buffer(0)
        d = gd(g, .15)
        S.path(d, fill='bg')
        S.path(d, fill='bone', fop=.75)
        S.path(d, fill=kolor, fop=kop, stroke='cc', sw=sw, sop=.6)
        return g
