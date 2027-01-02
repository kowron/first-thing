"""Pomocnik zlecenia T03 (powrózek nasienny, jądro z zewnątrz, naczynia jądra). Narzędzia z K4 (Rys, bryla, rurki) + przekroje naczyń, osłonki i nasieniowód."""
import sys, os, math, random, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K4_wspolne import *
import _K4_wspolne as K4
from _P2_wspolne import _f

ROB = '/tmp/claude-0/s/560123589124/scratchpad/t03rob'
SERIA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'seria3')
BEZ = '--bez' in sys.argv
# kolory osłonek – te same co w rycinie oslonki-jadra
OSL = {'zew': [('soft2', 1), ('oth', .14)], 'pdz': [('oth', .92)], 'dzw': [('soft', 1), ('musc', .16)], 'wew': [('mix', .62)]}


def zapiszT(S):
    """--rob -> katalog roboczy, inaczej ryc/seria3"""
    svg, powt = lekki(S.render())
    defs = []
    for k, d in enumerate(powt):
        i = '%s-k%d' % (S.fid, k)
        svg = svg.replace('<path d="%s"' % d, '<use href="#%s"' % i)
        defs.append('<path id="%s" d="%s"/>' % (i, d))
    if defs:
        svg = svg.replace('<defs>', '<defs>' + ''.join(defs), 1)
    svg = re.sub(r'(opacity|width):0\.(\d)', r'\1:.\2', svg)
    p = os.path.join(ROB if '--rob' in sys.argv else SERIA, S.fid + '.svg')
    open(p, 'w', encoding='utf-8').write(svg)
    print(S.fid, 'H', S.h, '%.0f KB' % (len(svg.encode()) / 1024), p)


def warst(S, g, kol, **k):
    d = gd(g, .15) if not isinstance(g, str) else g
    for c, o in kol:
        S.path(d, fill=c, fop=None if o == 1 else o, **k)
    return d


def pierscien(g):
    """wielokąt -> gęsta zamknięta lista punktów"""
    c = list(g.exterior.coords)
    return c[:-1]


def gs(g, krok=5.5):
    """wielokąt -> gładka zamknięta krzywa przez równo rozłożone punkty (lżej i bardziej miękko niż łamana)"""
    out = ''
    for q in (g.geoms if hasattr(g, 'geoms') else [g]):
        if q.is_empty or q.geom_type != 'Polygon':
            continue
        L = q.exterior.length
        n = max(6, round(L / krok))
        out += smooth([q.exterior.interpolate(L * i / n).coords[0] for i in range(n)], True)
    return out


def zyly_p(S, G, sciana=1.5, obr=1.0, krok=5.5):
    """Żyły w przekroju (lista rozłącznych wielokątów, rysowane warstwami naraz): cienka jaśniejsza ściana, ciemniejsze światło z krwią, cichy błysk."""
    d = ''.join(gs(g, krok) for g in G)
    S.path(d, fill='cc', fop=.16, attrs='transform="translate(1 1.5)"')
    S.path(d, fill='bg', stroke='cc', sw=round(obr * 2, 1), extra='paint-order:stroke')
    S.path(d, fill='ven', fop=.42)
    WW = [w for w in (g.buffer(-sciana) for g in G) if not w.is_empty]
    S.path(''.join(gs(w, krok * .9) for w in WW), fill='ven')
    C_, B_ = [], []
    for w in WW:
        if w.area < 45:
            continue
        # cień ściany pada na krew od lewej-góry, jaśniejszy dół
        C_.append(w.difference(affinity.translate(w, sciana * 1.5, sciana * 1.8)))
        b = w.buffer(-sciana * .9)
        B_.append(b.difference(affinity.translate(b, -1.5, -1.8)).buffer(-.25))
    if C_:
        S.path(''.join(gd(c, .2) for c in C_), fill='cc', fop=.22)
        S.path(''.join(gd(c, .2) for c in B_), fill='bg', fop=.3)


def zyla_p(S, g, sciana=1.5, obr=1.0, krok=5.5):
    zyly_p(S, [g], sciana, obr, krok)


def tetnica_p(S, x, y, r, seed=1):
    """Tętnica w przekroju: gruba ściana, małe okrągłe światło."""
    S.circle(x + .8, y + 1.2, r, fill='cc', fop=.14)
    S.circle(x, y, r, fill='art', stroke='cc', sw=1.2)
    if r > 6:
        S.circle(x, y, r * .83, stroke='bg', sw=.9, sop=.45, dash='3 1.6')
        S.circle(x, y, r * .62, stroke='bg', sw=.8, sop=.35, dash='2.2 1.4')
    S.circle(x, y, r * .42, fill='cc', fop=.55, stroke='bg', sw=round(max(.7, r * .1), 1), sop=.75)
    S.circle(x - r * .55, y - r * .55, max(.7, r * .11), fill='bg', fop=.7)


def nasieniowod_p(S, x, y, r, seed=1, ramion=6, name='nas'):
    """Nasieniowód w przekroju: błona zewnętrzna, mięśniówka podłużna–okrężna–podłużna, śluzówka, światło gwiazdkowate."""
    rnd = random.Random(seed)
    zew = nieregularna(x, y, r, r * .97, 0, .012, 4, seed)
    d = gd(zew, .1)
    S.path(d, fill='cc', fop=.14, attrs='transform="translate(1.4 2)"')
    S.path(d, fill='bg', stroke='cc', sw=3, extra='paint-order:stroke')
    S.path(d, fill='soft2')
    R1, R2, R3, R4 = r * .93, r * .755, r * .45, r * .32   # granice: podł. zewn. | okrężna | podł. wewn. | śluzówka
    S.circle(x, y, R1, fill='oth', fop=.42)
    S.circle(x, y, R2, fill='oth', fop=.42)
    S.circle(x, y, R3, fill='bg', fop=.45)
    S.circle(x, y, R4, fill='bg', fop=.75)
    # okrężna: łuki po obwodzie
    D = ''
    q = R3 + 1.1
    while q < R2 - .6:
        a = rnd.uniform(0, 6.28)
        k = a + 6.28
        while a < k - .2:
            l = rnd.uniform(6, 13) / q
            D += 'M%s %sA%s %s 0 0 1 %s %s' % (_f(x + q * math.cos(a)), _f(y + q * math.sin(a)), _f(q), _f(q), _f(x + q * math.cos(a + l)), _f(y + q * math.sin(a + l)))
            a += l + rnd.uniform(2.2, 3.6) / q
        q += 1.8
    S.path(D, stroke='oth', sw=.95)
    D = ''
    for a0, b0, n in ((R2 + .9, R1 - .9, 78), (R4 + .9, R3 - .8, 26)):
        for i in range(n):
            a, q = 6.283 * (i + rnd.uniform(-.25, .25)) / n, a0 + (b0 - a0) * ((i % 2) * .75 + .12 + rnd.uniform(-.1, .1))
            D += 'M%s %sh0' % (_f(x + q * math.cos(a)), _f(y + q * math.sin(a)))
    S.path(D, stroke='cc', sw=1.35, sop=.62)
    for q in (R1, R2, R3):
        S.circle(x, y, q, stroke='cc', sw=.8, sop=.5)
    S.circle(x, y, R4, stroke='cc', sw=.8, sop=.45)
    # światło: gwiazdka o wąskich ramionach
    pts = []
    for i in range(ramion * 2):
        a = math.pi * i / ramion + .35 + rnd.uniform(-.1, .1)
        q = R4 * (rnd.uniform(.78, .95) if i % 2 == 0 else rnd.uniform(.2, .27))
        pts.append((x + q * math.cos(a), y + q * math.sin(a)))
    S.path(smooth(pts, True, .55), fill='cc')
    # błysk ciętej powierzchni
    S.path('M%s %sA%s %s 0 0 1 %s %s' % (_f(x - r * .9 * math.cos(.5)), _f(y - r * .9 * math.sin(.5)), _f(r * .9), _f(r * .9), _f(x - r * .9 * math.cos(1.25)), _f(y - r * .9 * math.sin(1.25))), stroke='bg', sw=1.6, sop=.6)


# ================================================================ jądro z zewnątrz (układ jak w rycinach jadro-najadrze i oslonki-jadra)
def interp(tab, x, k=1):
    """gładka interpolacja tablicy [(x, a, b…)] – k: numer kolumny"""
    for p, q in zip(tab, tab[1:]):
        if p[0] <= x <= q[0]:
            t = (x - p[0]) / (q[0] - p[0])
            t = t * t * (3 - 2 * t)
            return p[k] + (q[k] - p[k]) * t
    return tab[0][k] if x < tab[0][0] else tab[-1][k]


class Jadro:
    """Lewe jądro od strony bocznej: przód w lewo, tył w prawo; koniec górny pochylony ku przodowi. K – jednostek na cm.
    zwrot=-1 odbija w poziomie. fi: 0 koniec górny, 90 brzeg tylny, 180 koniec dolny, 270 brzeg przedni."""

    def __init__(self, cx, cy, k, th=15, a=2.25, b=1.5, zwrot=1):
        self.cx, self.cy, self.k, self.th, self.a, self.b, self.z = cx, cy, k, math.radians(th), a, b, zwrot

    def G(self, v, u):
        s, c = math.sin(self.th), math.cos(self.th)
        return (self.cx + self.z * self.k * (v * c + u * s), self.cy + self.k * (u * c - v * s))

    def E(self, fi, off=0.0):
        q = math.radians(fi)
        v, u = self.b * math.sin(q), -self.a * math.cos(q)
        nx, ny = math.sin(q) / self.b, -math.cos(q) / self.a
        L = math.hypot(nx, ny)
        return self.G(v + nx / L * off, u + ny / L * off)

    # najądrze: fi, odsunięcie brzegu zewnętrznego i przedniego (ujemne = zachodzi na powierzchnię boczną), w cm
    NAJ = [(-34, .04, .0), (-29, .3, -.14), (-20, .56, -.26), (-8, .74, -.32), (6, .8, -.34), (20, .76, -.37), (34, .64, -.44), (48, .52, -.54), (62, .45, -.6), (78, .42, -.62), (95, .4, -.6),
           (112, .4, -.54), (128, .37, -.45), (142, .33, -.33), (154, .29, -.2), (165, .24, -.08), (174, .15, .0)]

    def N(self, fi, w):
        """punkt w najądrzu: w = 0 brzeg przedni (na jądrze), 1 brzeg tylny (wolny)"""
        a, b = interp(self.NAJ, fi, 2), interp(self.NAJ, fi, 1)
        return self.E(fi, a + (b - a) * w)

    def obrys(self, off=0):
        return [self.E(q, off) for q in range(0, 360, 15)]

    def obrys_naj(self, guz=0.0, seed=2):
        rnd = random.Random(seed)
        zew = [q for q in range(-31, 173, 8)]
        out = [self.E(-34.5, .0)]
        for i, q in enumerate(zew):
            out.append(self.N(q, 1 + (guz if i % 2 else -guz * .4) * rnd.uniform(.5, 1.3)))
        out.append(self.E(175.5, .06))
        out += [self.N(q, 0) for q in range(168, -32, -9)]
        return out


def guzki(S, pol, r=6, seed=3, op=.3, gest=.8):
    """matowa, lekko guzkowata powierzchnia najądrza: miękkie sierpy cienia i światła, jak zwoje przewodu pod cienką osłonką"""
    rnd = random.Random(seed)
    x0, y0, x1, y1 = pol.bounds
    P_, C_, B_ = [], [], []
    for _ in range(9000):
        x, y, q = rnd.uniform(x0, x1), rnd.uniform(y0, y1), r * rnd.uniform(.65, 1.3)
        if not pol.contains(Point(x, y).buffer(q * .55)) or any(math.hypot(x - a, y - b) < (q + c) * gest for a, b, c in P_):
            continue
        P_.append((x, y, q))
    for x, y, q in P_:
        k = 90
        for a0, a1, D, z in ((-35, 95, C_, q * .92), (165, 265, B_, q * .7)):
            a0, a1 = math.radians(a0 + rnd.uniform(-20, 20)), math.radians(a1 + rnd.uniform(-20, 20))
            D.append('M%s %sA%s %s 0 0 1 %s %s' % (_f(x + z * math.cos(a0)), _f(y + z * math.sin(a0)), _f(z), _f(z), _f(x + z * math.cos(a1)), _f(y + z * math.sin(a1))))
    S.path(''.join(C_), stroke='oth', sw=3.4, sop=round(op * .55, 2))
    S.path(''.join(C_), stroke='oth', sw=1.1, sop=op)
    S.path(''.join(B_), stroke='bg', sw=2, sop=round(op * 1.1, 2))


def zawijas(p, q, n, amp, seed=1):
    """wężowata linia (naczynie prześwitujące) od p do q"""
    rnd = random.Random(seed)
    dx, dy = q[0] - p[0], q[1] - p[1]
    L = math.hypot(dx, dy)
    out = [p]
    for i in range(1, n):
        t = i / n
        a = amp * (1 if i % 2 else -1) * rnd.uniform(.5, 1.2)
        out.append((p[0] + dx * t - dy / L * a, p[1] + dy * t + dx / L * a))
    return out + [q]
