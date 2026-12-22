"""Pomocnik zlecenia T12 (mięśniówka pęcherza, cewka żeńska, położenie macicy). Warsztat P3 + pasma mięśniowe na bryle i zapis."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _P3_wspolne import *
import _P3_wspolne as P3

ROB = '/tmp/claude-0/s/560123589124/scratchpad/t12rob'
SERIA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'seria3')
BEZ = '--bez' in sys.argv


def zapisz12(S):
    """--rob -> katalog roboczy, inaczej ryc/seria3"""
    zapisz2(S, os.path.join(ROB if '--rob' in sys.argv else SERIA, S.fid + '.svg'))


def lin(S, name, x1, y1, x2, y2, stops):
    return S.lingrad(name, x1, y1, x2, y2, stops, 'userSpaceOnUse')


def rad(S, name, cx, cy, r, stops, fx=None, fy=None):
    return S.radgrad(name, cx, cy, r, stops, fx, fy, units='userSpaceOnUse')


def interp(tab, x):
    """liniowa interpolacja tabeli [(x, wartość)]"""
    if x <= tab[0][0]:
        return tab[0][1]
    for (a, u), (b, v) in zip(tab, tab[1:]):
        if a <= x <= b:
            return u + (v - u) * (x - a) / ((b - a) or 1)
    return tab[-1][1]


def wstega(pts, w, k0=.25, k1=.25, n=9):
    """Pęczek mięśnia: wstęga o szerokości w (liczba albo funkcja t 0..1) zwężona na końcach. pts – gęsta oś. Zwraca (d, oś, wielokąt)."""
    L = arclen(pts)[-1]
    q = [point_at(pts, L * i / n) for i in range(n + 1)]
    wf = w if callable(w) else (lambda t: w)
    l, r = [], []
    for i in range(n + 1):
        a, b = q[max(0, i - 1)], q[min(n, i + 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        m = math.hypot(dx, dy) or 1
        nn = (-dy / m, dx / m)
        t = i / n
        s = wf(t) / 2 * min(1, k0 + (1 - k0) * min(1, t / .16), k1 + (1 - k1) * min(1, (1 - t) / .16))
        l.append((q[i][0] + nn[0] * s, q[i][1] + nn[1] * s))
        r.append((q[i][0] - nn[0] * s, q[i][1] - nn[1] * s))
    return smooth(l + r[::-1], True), q, Polygon(l + r[::-1]).buffer(0)


def podpis(S, x, y, nm, pts=None, sub=None, anchor='start', fill='cc', size=12.5, w=None):
    """nazwa (może być lista wierszy) + dopisek + odnośnik"""
    nm = [nm] if isinstance(nm, str) else list(nm)
    sub = [] if not sub else ([sub] if isinstance(sub, str) else list(sub))
    S.text(x, y, [(n, size, w or 650, None) for n in nm] + [(s, 11.5, 500, .8) for s in sub], size=size, anchor=anchor, fill=fill)
    if pts:
        S.leader(pts)
