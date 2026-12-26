"""Pomocnik zlecenia K8: przepony miednicy i dno miednicy (kości, mięśnie, tłuszcz, powięź w jednym stylu)."""
import sys, os, math, random, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _P2_wspolne import *
import _P2_wspolne as P2
import _P3_wspolne as P3
import ryclib as R
from _P3_wspolne import gabczasta, peczki, kompakt, wlokna, point_at, arclen, kat_do_linii

ROB8 = '/tmp/claude-0/s/560123589124/scratchpad/k8work'


def f1(v):
    s = ('%.1f' % v) if abs(v) >= .95 else ('%.2f' % v)
    if '.' in s:
        s = s.rstrip('0').rstrip('.')
    return '0' if s in ('-0', '') else s


P2.gd.__defaults__ = (.24,)
P2.linia.__defaults__ = (False, 10, .22)
R.f = P2._f = P2.f = P3.f = f1
f = f1


_lin0 = Svg.lingrad


def _lin(self, name, x1, y1, x2, y2, stops, units='objectBoundingBox'):
    """taki sam gradient zapisuje się raz"""
    k = (x1, y1, x2, y2, tuple(stops), units)
    c = self.__dict__.setdefault('_grad', {})
    if k not in c:
        c[k] = _lin0(self, name, x1, y1, x2, y2, stops, units)
    return c[k]


Rys.lingrad = _lin


def scisnij(d):
    """zbędne odstępy w zapisie ścieżki: „1.5 .3” -> „1.5.3”, „l .3” -> „l.3”"""
    d = re.sub(r'(\.\d+) (?=\.)', r'\1', d)
    return re.sub(r'([a-zA-Z]) ', r'\1', d)


def odchudz8(S):
    t = S.render()
    t = re.sub(r'(<path (?:[^>]*? )?d=")([^"]*)(")', lambda m: m.group(1) + (m.group(2) if re.search('[lhvqcstHV]', m.group(2)) else kompakt(m.group(2))) + m.group(3), t)
    t = re.sub(r'( d=")([^"]*)(")', lambda m: m.group(1) + scisnij(m.group(2)) + m.group(3), t)
    i = t.index('</defs>') + 7
    gl, ci = t[:i], t[i:]
    cnt = {}
    for d in re.findall(r'<path d="([^"]{90,})"', ci):
        cnt[d] = cnt.get(d, 0) + 1
    znane = {d: n for n, d in re.findall(r'<path id="([^"]+)" d="([^"]+)"', gl)}
    dod = []
    for d, n in cnt.items():
        if d in znane:
            u = znane[d]
        elif n > 1:
            u = '%s-k%d' % (S.fid, len(dod))
            dod.append('<path id="%s" d="%s"/>' % (u, d))
        else:
            continue
        ci = ci.replace('<path d="%s"' % d, '<use href="#%s"' % u)
    return gl.replace('</defs>', ''.join(dod) + '</defs>') + ci


def zapisz8(S, final=False):
    t = odchudz8(S)
    p = os.path.join(R.OUT if final else ROB8, S.fid + '.svg')
    open(p, 'w', encoding='utf-8').write(t)
    print(S.fid, 'H', S.h, len(t.encode()) // 1024, 'KB', p)


def lustro(pts, cx):
    """punkty (odległość od linii pośrodkowej, y) -> strona lewa ciała (na rysunku po prawej) i prawa"""
    return [(cx + d, y) for d, y in pts], [(cx - d, y) for d, y in pts]


def kosc(S, name, g, seed=1, gest=1.0, kontur=1.8, rzut=(1.5, 2.4), op=.4):
    """Przecięta kość: jasna istota zbita na brzegu, istota gąbczasta w środku."""
    if not hasattr(g, 'buffer'):
        g = W(g)
    S.ks(name, gd(g, .12))
    if rzut:
        S.uz(name, fill='cc', tr=rzut, fop=.1)
    S.uz(name, fill='bg')
    S.uz(name, fill='bone')
    inn = g.buffer(-2.6)
    if not inn.is_empty:
        S.path(gd(inn, .2), fill='yel', fop=.13)
        gabczasta(S, inn.buffer(-.6), r=1.9, op=op, seed=seed, gest=gest)
    S.wyt(name)
    S.uz(name, stroke='cc', sw=8, sop=.08, tr=(-1.6, -2))
    S.uz(name, stroke='bg', sw=2.4, sop=.7, tr=(1, 1.1))
    S.eg()
    if kontur:
        S.uz(name, stroke='cc', sw=kontur)
    return g


def miesien(S, name, g, osie=(), kontur=1.6, t0=.06, t1=.42, glebia=6, rzut=(1.4, 2.2), sw=.8, op=.55, blask=.3, kol='bg'):
    """Mięsień: ciepła bryła + jasne pasma wzdłuż włókien (osie = listy gęstych punktów)."""
    bryla(S, name, g, baza='musc', ton='art', t0=t0, t1=t1, glebia=glebia, kontur=0, rzut=rzut, blask=blask, lekka=True)
    S.wyt(name)
    if osie:
        S.path(''.join(ring_d(list(LineString(o).simplify(.2).coords), False) for o in osie), stroke=kol, sw=sw, sop=op)
    S.eg()
    if kontur:
        S.uz(name, stroke='cc', sw=kontur)


def pas_zm(os_, wf, n=12):
    """pas o zmiennej szerokości: wf(t) -> szerokość; zwraca wielokąt i gęstą oś"""
    c = cr_pts(os_, n)
    g, l, r, p, s = vtube(c, lambda s, t: wf(t), 1.0)
    return g, p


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


def rownolegle(p, wf, qs):
    """linie równoległe do osi p, w ułamkach q (-.5…+.5) miejscowej szerokości"""
    s = arclen(p)
    N = normals(p)
    out = []
    for q in qs:
        out.append([(x + nx * q * wf(a / s[-1]), y + ny * q * wf(a / s[-1])) for (x, y), (nx, ny), a in zip(p, N, s)])
    return out


def znak(S, x, y, t, r=9.5, fill='hi'):
    """duża litera panelu w kółku"""
    S.circle(x, y, r, fill=fill, stroke='cc', sw=1.5)
    S.text(x, y + 4.6, t, 13, 750, 'middle', halo=False)
