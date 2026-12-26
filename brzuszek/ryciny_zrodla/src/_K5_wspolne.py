"""Pomocnik zlecenia K5: jama ustna w przekroju czołowym, cieśń gardła, przekrój języka – wspólne narzędzia i faktury."""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from ryclib import *
import ryclib as R
import _P1_wspolne as P1
import _P3_wspolne as P3
from _P3_wspolne import tluszcz, gabczasta, peczki, kat_do_linii, wlokna, zapisz2, d_zam, d_otw, f1
from _P1_wspolne import miekki, uzyj, cien_rzucony, cien_swiatlo, miekka_linia, pasmo, _dec
from shapely.geometry import Polygon, LineString, Point, MultiPolygon, box
from shapely.ops import unary_union

R.f = f1
f = f1


def W(pts, n=8, zam=True):
    """gładki wielokąt shapely z punktów kontrolnych"""
    return Polygon(cr_pts(pts, n, zam)).buffer(0)


def D(g, tol=.12):
    return geom_d(g, tol)


def gladka(g, krok=4):
    """wielokąt shapely -> gładka ścieżka Béziera (mniej punktów niż geom_d)"""
    if g.is_empty:
        return ''
    out = []
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        for ring in [p.exterior] + list(p.interiors):
            q = resample(list(ring.coords), krok)
            if len(q) > 4:
                if math.hypot(q[-1][0] - q[-2][0], q[-1][1] - q[-2][1]) < krok * .6:
                    q = q[:-2] + q[-1:]
                out.append(smooth(q[:-1], True))
    return ''.join(out)


def miesien(S, g, kier, name, n=60, L=10, w=1.1, odst=4.6, moc=.45, kontur=1.3, seed=1, baza=1, d=None):
    """Przekrojony mięsień: barwa, miękkie światło, pęczki włókien w kierunku kier(x,y)."""
    d = d or D(g)
    u = uzyj(S, name, d)
    u(fill='bg')
    u(fill='musc', fop=.78 * baza)
    S.add('<g %s>' % u.clip)
    miekka_linia(S, u.h, 'bg', 4.5, 1.6, .5, '1.6 2')
    miekka_linia(S, u.h, 'cc', 3.4, 1.4, .3 * moc / .45, '-1 -1.3')
    S.eg()
    peczki(S, g.buffer(-.8), kier, n=n, L=L, w=w, kolor='bg', op=.5, seed=seed, odst=odst)
    peczki(S, g.buffer(-.8), kier, n=n, L=L, w=w * .7, kolor='cc', op=.26, seed=seed + 7, odst=odst)
    if kontur:
        u(stroke='cc', sw=kontur)
    return u


def kosc(S, g, name, seed=1, r=2.0, gest=1.0, kora=5, kontur=1.5, wyl=None, d=None):
    """Kość w przekroju: istota zbita na brzegu, gąbczasta w środku. wyl – wielokąt, w którym nie rysować beleczek (np. zębodół)."""
    d = d or D(g)
    u = uzyj(S, name, d)
    u(fill='bg')
    u(fill='bone')
    w_ = g.buffer(-kora * .62)
    if wyl is not None:
        w_ = w_.difference(wyl)
    if not w_.is_empty:
        S.path(D(w_, .25), fill='yel', fop=.13)
        for i, p in enumerate(w_.geoms if hasattr(w_, 'geoms') else [w_]):
            if p.area > 40:
                gabczasta(S, p, r=r, op=.42, seed=seed + i, gest=gest)
    S.add('<g %s>' % u.clip)
    miekka_linia(S, u.h, 'cc', 5, 2, .2, '-1.4 -1.8')
    S.eg()
    u(stroke='cc', sw=kontur)
    return u


def gruczol(S, g, name, kolor='oth', moc=.34, r=3.2, op=.42, seed=3, kontur=1.2, kop=None, d=None):
    """Ślinianka w przekroju: groniasta faktura zrazików."""
    d = d or D(g)
    u = uzyj(S, name, d)
    u(fill='bg')
    u(fill='soft3', fop=.55)
    u(fill=kolor, fop=moc)
    S.add('<g %s>' % u.clip)
    miekka_linia(S, u.h, 'cc', 4, 1.6, .22, '-1.2 -1.5')
    miekka_linia(S, u.h, 'bg', 3.4, 1.4, .5, '1.4 1.6')
    S.eg()
    tluszcz(S, g.buffer(-.6), r=r, kolor='cc', op=op, seed=seed, sw=.75, fill=.03)
    u(stroke='cc', sw=kontur, sop=kop)
    return u


# ---------------------------------------------------------------- lżejsze faktury (kreski o okrągłych końcach zamiast zamkniętych kształtów)
def _losuj(pol, n, odst, seed, margines=0, prob=60):
    rnd = random.Random(seed)
    minx, miny, maxx, maxy = pol.bounds
    q = pol.buffer(-margines) if margines else pol
    P_, t = [], 0
    while len(P_) < n and t < n * prob:
        t += 1
        x, y = rnd.uniform(minx, maxx), rnd.uniform(miny, maxy)
        if q.contains(Point(x, y)) and all((x - a) ** 2 + (y - b) ** 2 >= odst * odst for a, b in P_):
            P_.append((x, y))
    return P_, rnd


def kropki(S, pol, n=60, r=.9, kolor='cc', op=.3, seed=3, odst=None):
    """Przekroje poprzeczne włókien: równomiernie rozsiane kropki dwóch wielkości."""
    if pol.is_empty:
        return
    odst = odst if odst is not None else .72 * math.sqrt(pol.area / max(n, 1))
    P_, rnd = _losuj(pol, n, odst, seed)
    P_.sort(key=lambda p: (round(p[1] / 6), p[0]))
    for k, m in ((0, 1.7), (1, 2.3)):
        d = ''.join('M%s %sh0' % (f1(x), f1(y)) for i, (x, y) in enumerate(P_) if i % 2 == k)
        if d:
            S.path(d, stroke=kolor, sw=f(r * m), sop=op)


def gabczasta(S, pol, r=1.9, kolor='yel', op=.42, seed=1, gest=1.0):
    """Istota gąbczasta: krótkie, wydłużone jamki w różnych kierunkach."""
    if pol.is_empty:
        return
    P_, rnd = _losuj(pol, int(pol.area / (r * r * 7) * gest), r * 2.1, seed, margines=r)
    for k, w in ((0, .62), (1, .85)):
        d = ''
        for i, (x, y) in enumerate(P_):
            if i % 2 == k:
                a, L = rnd.uniform(0, 3.14), r * rnd.uniform(.5, 1.1)
                d += 'M%s %sl%s %s' % (f1(x - math.cos(a) * L / 2), f1(y - math.sin(a) * L / 2), f1(math.cos(a) * L), f1(math.sin(a) * L))
        if d:
            S.path(d.replace('l0 0', 'h0'), stroke=kolor, sw=f(r * w), sop=op)


def plama(S, x, y, rx, ry, kolor, op, rot=0, twarda=0.0):
    """Miękka plama światła/cienia/barwy: elipsa z gradientem gasnącym do zera (waży kilkadziesiąt bajtów)."""
    n = 'pl%s%d' % (kolor, round(twarda * 10))
    if not any('id="%s"' % S.id(n) in q for q in S.defs):
        S.radgrad(n, .5, .5, .5, [(twarda, kolor, 1), (twarda + (1 - twarda) * .3, kolor, .78), (twarda + (1 - twarda) * .6, kolor, .3), (twarda + (1 - twarda) * .82, kolor, .07), (1, kolor, 0)])
    tr = ' transform="rotate(%s %s %s)"' % (f(rot), f(x), f(y)) if rot else ''
    S.add('<ellipse cx="%s" cy="%s" rx="%s" ry="%s"%s style="fill:%s;opacity:%s"/>' % (f(x), f(y), f(rx), f(ry), tr, S.ref(n), op))


def miekka_linia(S, d, kolor, w, r, op, tr='', n=None, wypeln=False):
    """jak w P1, ale z mniejszą liczbą warstw i ścieżką zapisaną tylko raz (lżejszy plik)"""
    if not d.startswith('#'):
        kes = S.__dict__.setdefault('_ml', {})
        if d not in kes:
            kes[d] = S.id('m%d' % len(kes))
            S.defs.append('<path id="%s" d="%s"/>' % (kes[d], d))
        d = '#' + kes[d]
    P1.miekka_linia(S, d, kolor, w, r, op, tr, n or max(3, min(6, round(r + 1.6))), wypeln)
