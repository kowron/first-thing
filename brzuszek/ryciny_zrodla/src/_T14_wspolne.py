# Wspólny pomocnik zlecenia T14 (podniebienie od dołu, dno jamy ustnej, okolica podjęzykowa)
import sys, os, math, random, re
TU = _TU = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(_TU))
sys.path.insert(0, _TU)
from _K2_wspolne import *
from _K6_zeby import *
from _K6_wspolne import warstwica, oswietl, odl, smax, smin
from _P1_wspolne import krotka, _al, _dec, zanik, miekka_linia, miekki, uzyj, cien_rzucony, pasmo
import _K2_wspolne as K2
import numpy as np
import shapely
from shapely.geometry import Polygon, LineString, Point, box, MultiPolygon
from shapely.ops import unary_union
from shapely import affinity

S3 = os.path.join(os.path.dirname(_TU), 'seria3')
ROB = '/tmp/claude-0/s/560123589124/scratchpad/t14'


# ------------------------------------------------------------ łuki zębowe (te same osie co w rycinie wzor-uzebienia, mm)
def os_elipsa(a, b, n=2.15, kon=120):
    P_ = []
    for i in range(0, kon + 1):
        q = math.pi / 2 * i / 100
        P_.append((a * abs(math.sin(q)) ** (2 / n), b - b * math.copysign(abs(math.cos(q)) ** (2 / n), math.cos(q))))
    return P_


GORA = resample(os_elipsa(25.6, 47.0), .25)
DOL = resample(cr_pts([(0, 0), (5.3, .4), (10.5, 2.0), (15.0, 5.7), (18.3, 11.2), (20.9, 18.4), (23.2, 27.4), (25.5, 37.4), (27.7, 47.5), (29.6, 57)], 12), .25)
GT = ['gI1', 'gI2', 'gC', 'gP1', 'gP2', 'gM1', 'gM2', 'gM3']
DT = ['dI1', 'dI2', 'dC', 'dP1', 'dP2', 'dM1', 'dM2', 'dM3']


def rozstaw(os_, typy):
    """[(typ, x, y, tx, ty, s)] – zęby styczne kolejno wzdłuż osi (połowa łuku)"""
    s, out = 0, []
    for t in typy:
        w = Z_[t]['md']
        a, b, c = (point_at(os_, max(.001, s + w * q)) for q in (.12, .5, .88))
        L_ = math.hypot(c[0] - a[0], c[1] - a[1])
        out.append((t, b[0], b[1], (c[0] - a[0]) / L_, (c[1] - a[1]) / L_, s + w / 2))
        s += w
    return out, s


# ------------------------------------------------------------ relief z mapy wysokości
def rozmyj(A, n):
    for _ in range(n):
        A = np.pad(A, 1, mode='edge')
        A = (A[1:-1, 1:-1] + A[:-2, 1:-1] + A[2:, 1:-1] + A[1:-1, :-2] + A[1:-1, 2:]) / 5
    return A


class Relief:
    """Siatka punktów; Z w jednostkach rysunku (ku widzowi); pas() rysuje pasma światła i cienia jako gładkie pola."""

    def __init__(self, x0, y0, x1, y1, h=1.0):
        self.h, self.x0, self.y0 = h, x0, y0
        self.gx, self.gy = np.meshgrid(np.arange(x0, x1 + h, h), np.arange(y0, y1 + h, h))
        self.Z = np.zeros(self.gx.shape)

    def odl(self, g):
        return odl(self.gx, self.gy, g)

    def wn(self, g):
        """odległość od brzegu: dodatnia wewnątrz, ujemna na zewnątrz"""
        return odl(self.gx, self.gy, g.boundary) * np.where(shapely.contains_xy(g, self.gx, self.gy), 1, -1)

    def swiatlo(self, n=2):
        return oswietl(rozmyj(self.Z, n), self.h)

    def pas(self, S, L, lista, tol=.4, minp=5, krok=None, maska=None):
        """lista: (próg, kolor, krycie); kolor 'bg' – pole jaśniejsze od progu, inne – ciemniejsze"""
        if maska is not None:
            L = np.where(maska, L, .596)
        for p, kol, op in lista:
            j = p > .596
            A = warstwica(L if j else -L, p if j else -p, self.x0, self.y0, self.h)
            out = []
            for r in A:
                if abs(Polygon(r).area) < minp:
                    continue
                c = list(LineString(r + [r[0]]).simplify(tol).coords)[:-1]
                if len(c) > 3:
                    out.append(smooth(c, True) if len(c) < 9 else polyline(c) + 'Z')
            if out:
                S.path(''.join(out), fill=kol, fop=_al(op), attrs='fill-rule="evenodd"')


def dd(g, tol=.12):
    """wielokąt(y) -> ścieżka łamana gęsta"""
    out = ''
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if p.is_empty or not hasattr(p, 'exterior'):
            continue
        for r in [p.exterior] + list(p.interiors):
            out += polyline(_dec(list(r.coords)[:-1], tol)) + 'Z'
    return out


def gl(g, krok=4, minp=2):
    """wielokąt(y) -> gładka ścieżka Béziera"""
    out = ''
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if p.is_empty or not hasattr(p, 'exterior') or p.area < minp:
            continue
        for r in [p.exterior] + list(p.interiors):
            L_ = r.length
            n = max(6, int(L_ / krok))
            out += smooth([(q.x, q.y) for q in (r.interpolate(L_ * i / n) for i in range(n))], True)
    return out


def Wg(pts, n=8):
    """gładki wielokąt shapely z punktów kontrolnych"""
    return Polygon(cr_pts(pts, n, True)).buffer(0)


def linia(S, pts, zam=False, **kw):
    S.path(smooth(pts, zam), **kw)


# ------------------------------------------------------------ naczynie: lekka rurka z cieniem na podłożu
def tetnica(S, pts, w0, w1=None, kolor='art', cien=True, obrys=1.3):
    w1 = w0 if w1 is None else w1
    c = cr_pts(pts, 8)
    if cien and w0 > 1.4:
        S.path(smooth([(x + 1.1, y + 1.5) for x, y in c[::4] + [c[-1]]]), stroke='cc', sw=f((w0 + w1) / 2 + .6), sop=.22)
    for dw, k, o in ((obrys, 'cc', .88), (0, kolor, None)):
        _, L, R = tube(c, w0 + dw, w1 + dw * .8)
        S.path(polyline(_dec(L, .12) + _dec(R[::-1], .12)) + 'Z', fill=k, fop=o)
        if w1 + dw > .9:
            S.circle(c[-1][0], c[-1][1], (w1 + dw * .8) / 2, fill=k, fop=o)
    if w0 > 2:
        S.path(polyline(_dec(offset_poly(c, w0 * .2)[:int(len(c) * .85)], .15)), stroke='bg', sw=f(max(.6, w0 * .2)), sop=.5)
    return c


# ------------------------------------------------------------ podpisy
def wsk(S, pts, r=2, halo=True):
    """odnośnik z cichą jasną obwódką (czytelny na zębach i kości)"""
    d = polyline(pts)
    if halo:
        S.path(d, stroke='bg', sw=2.8, sop=.55)
    S.leader(pts, r=r)


def podpis(S, x, y, linie, cel, sub=None, k=0, przez=None, size=12.5, sub_size=11.5, waga=.89):
    """podpis przy krawędzi (x<190 – do lewej, x>190 – do prawej); k – wiersz, od którego odchodzi odnośnik; cel – punkt albo lista punktów"""
    lin = [linie] if isinstance(linie, str) else list(linie)
    sl = [] if not sub else ([sub] if isinstance(sub, str) else list(sub))
    lewa = x < 190
    S.label(x, y, lin, sl or None, anchor='start' if lewa else 'end', size=size, sub_size=sub_size)
    if cel is None:
        return
    w = szer(lin[k], size, 650) * waga if k < len(lin) else szer(sl[k - len(lin)], sub_size, 500) * waga
    x0 = x + w + 3.5 if lewa else x - w - 3.5
    y0 = y + k * size * 1.2 - size * .34
    for c in (cel if isinstance(cel, list) else [cel]):
        wsk(S, [(x0, y0)] + list(przez or []) + [c])


# ------------------------------------------------------------ zapis
def zapisz_t14(S, final=None):
    """krótkie ścieżki względne, kształty powtórzone raz w <defs>, krótkie identyfikatory"""
    final = ('final' in sys.argv) if final is None else final
    t = re.sub(r' d="([^"]*)"', lambda m: ' d="%s"' % krotka(m.group(1)), S.render())
    ile = {}
    for d in re.findall(r'<path d="([^"]*)"', t):
        ile[d] = ile.get(d, 0) + 1
    nr, D = {}, ''
    for d, n in ile.items():
        if n > 1 and len(d) > 90:
            nr[d] = '%s-u%d' % (S.fid, len(nr))
            D += '<path id="%s" d="%s"/>' % (nr[d], d)
    t = re.sub(r'<path d="([^"]*)"', lambda m: '<use href="#%s"' % nr[m.group(1)] if m.group(1) in nr else m.group(0), t)
    t = t.replace(';stroke-linecap:round;stroke-linejoin:round', '')
    if '</defs>' not in t:
        t = t.replace('</title>', '</title>\n<defs></defs>', 1)
    i = t.index('</defs>')
    t = t[:i] + D + '</defs><g style="stroke-linecap:round;stroke-linejoin:round">' + t[i + 7:].replace('</svg>', '</g></svg>')
    ids = re.findall(r' id="(%s-[^"]+)"' % re.escape(S.fid), t)
    AZ = 'abcdefghijklmnopqrstuvwxyz'
    m = {}
    for i, a in enumerate(sorted(set(ids), key=lambda a: -t.count(a))):
        m[a] = '%s-%s' % (S.fid, AZ[i] if i < 26 else AZ[i // 26 - 1] + AZ[i % 26])
    t = re.sub(r'%s-[\w-]+' % re.escape(S.fid), lambda q: m.get(q.group(0), q.group(0)), t)
    t = re.sub(r'((?:stroke-width|stroke-opacity|opacity|fill-opacity)[:="]+)0\.', r'\1.', t)
    p = os.path.join(S3 if final else ROB, S.fid + '.svg')
    open(p, 'w', encoding='utf-8').write(t)
    print(S.fid, 'H', S.h, '%.0f KB' % (len(t.encode()) / 1024), p)


# ------------------------------------------------------------ zęby w naturalnej barwie (relief z _K6_zeby, bez kolorów rodzajów)
def zeby_rysuj(S, Rz, kontur=1.25, cien=1.0, dziaslo=True):
    W = {}
    for (a, kol), D in Rz.W.items():
        W.setdefault(a, []).extend(D)
    j = lambda n: ''.join(W.get(n, []))
    ob = ''.join(gl(q[1], 4.2) for q in Rz.ob)
    if dziaslo:
        S.path(ob, stroke='bg', sw=6, sop=.22, attrs='transform="translate(-.4 -.6)"')
        S.path(ob, stroke='bg', sw=3.6, sop=.28, attrs='transform="translate(-.4 -.6)"')
    S.path(ob, fill='cc', fop=.2 * cien, stroke='cc', sw=2, sop=.13 * cien, attrs='transform="translate(1.3 2)"')
    S.path(ob, fill='bg')
    S.path(ob, fill='bone', fop=.42)
    eo = 'fill-rule="evenodd"'
    for n, k, o in (('c1', 'yel', .18), ('c2', 'yel', .19), ('c3', 'cc', .18)):
        if W.get(n):
            S.path(j(n), fill=k, fop=o, attrs=eo)
    for n, o in (('j0', .5), ('j1', .75)):
        if W.get(n):
            S.path(j(n), fill='bg', fop=o, attrs=eo)
    if W.get('b0'):
        S.path(j('b0'), stroke='yel', sw=f(getattr(Rz, 'szr', 1)), sop=.4)
        S.path(j('b1'), fill='cc', fop=.62)
    S.path(j('kl'), fill='yel', fop=.5)
    S.path(j('kr'), fill='bg', fop=.96)
    if W.get('bl'):
        S.path(j('bl'), stroke='bg', sw=f(getattr(Rz, 'szb', 1)), sop=.9)
    S.path(ob, stroke='cc', sw=kontur, sop=.9)


def gabka_l(S, P0, r=1.6, odst=4.6, seed=4, kolor='yel', op=.42):
    """istota gąbczasta lekko: krótkie, grube kreski o okrągłych końcach w dwóch grubościach"""
    if P0.is_empty:
        return
    rnd = random.Random(seed)
    a, b, c, d = P0.bounds
    q = P0.buffer(-r)
    L_, t = [], 0
    n = int(P0.area / (odst * odst) * 1.1)
    while len(L_) < n and t < n * 60:
        t += 1
        x, y = rnd.uniform(a, c), rnd.uniform(b, d)
        if q.contains(Point(x, y)) and all((x - u) ** 2 + (y - v) ** 2 > odst * odst for u, v in L_):
            L_.append((x, y))
    for k, w in ((0, 1.5), (1, 2.1)):
        o = ''
        for i, (x, y) in enumerate(L_):
            if i % 2 == k:
                an, l = rnd.uniform(0, 3.14), r * rnd.uniform(.4, 1.3)
                o += 'M%.1f %.1fl%.1f %.1f' % (x - math.cos(an) * l / 2, y - math.sin(an) * l / 2, math.cos(an) * l, math.sin(an) * l)
        if o:
            S.path(o, stroke=kolor, sw=f(r * w), sop=op)
