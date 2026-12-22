# Wspólne pomocniki zlecenia K6: relief liczony z mapy wysokości (prawdziwe światło z lewej-góry), pasma warstwicowe
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import shapely
from ryclib import *
from _P1_wspolne import krotka, rurka, miekki, pasmo, miekka_linia, bryla, uzyj, cien_rzucony, _dec
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import unary_union
from shapely import affinity
import re as _re

ROB = '/tmp/claude-0/s/560123589124/scratchpad/k6work'


def _al(a):
    return ('%.3f' % a).lstrip('0').rstrip('0').rstrip('.') or '0'


# ---------------- warstwice (marching squares) ----------------
def warstwica(Z, lev, x0, y0, h):
    """Zamknięte pierścienie obszaru Z >= lev (Z[j, i] w punkcie x0+i*h, y0+j*h). Brzeg siatki traktowany jako poniżej."""
    Zp = np.full((Z.shape[0] + 2, Z.shape[1] + 2), lev - 1e3)
    Zp[1:-1, 1:-1] = Z
    B = Zp >= lev
    ny, nx = Zp.shape
    seg = {}

    def ex(j, i):  # przecięcie na krawędzi poziomej (j,i)-(j,i+1)
        a, b = Zp[j, i], Zp[j, i + 1]
        t = min(1, max(0, (lev - a) / (b - a)))
        if min(a, b) < lev - 900:
            t = 1. if a < b else 0.
        return (i + t, j)

    def ey(j, i):
        a, b = Zp[j, i], Zp[j + 1, i]
        t = min(1, max(0, (lev - a) / (b - a)))
        if min(a, b) < lev - 900:
            t = 1. if a < b else 0.
        return (i, j + t)
    c = B[:-1, :-1] * 1 + B[:-1, 1:] * 2 + B[1:, 1:] * 4 + B[1:, :-1] * 8
    # krawędzie: T (góra) L R D; obszar po prawej stronie kierunku
    TAB = {1: [('L', 'T')], 2: [('T', 'R')], 3: [('L', 'R')], 4: [('R', 'D')], 5: [('L', 'T'), ('R', 'D')], 6: [('T', 'D')], 7: [('L', 'D')],
           8: [('D', 'L')], 9: [('D', 'T')], 10: [('T', 'R'), ('D', 'L')], 11: [('D', 'R')], 12: [('R', 'L')], 13: [('R', 'T')], 14: [('T', 'L')]}
    J, I = np.nonzero((c > 0) & (c < 15))
    nxt = {}
    pt = {}
    for j, i in zip(J, I):
        def key(e):
            if e == 'T':
                k = ('x', j, i)
                pt.setdefault(k, ex(j, i))
            elif e == 'D':
                k = ('x', j + 1, i)
                pt.setdefault(k, ex(j + 1, i))
            elif e == 'L':
                k = ('y', j, i)
                pt.setdefault(k, ey(j, i))
            else:
                k = ('y', j, i + 1)
                pt.setdefault(k, ey(j, i + 1))
            return k
        for a, b in TAB[int(c[j, i])]:
            nxt.setdefault(key(a), []).append(key(b))
    R_ = []
    while nxt:
        s = next(iter(nxt))
        ring, k = [], s
        while k in nxt:
            ring.append(pt[k])
            q = nxt[k].pop()
            if not nxt[k]:
                del nxt[k]
            k = q
            if k == s:
                break
        if len(ring) > 3:
            R_.append([(x0 + (x - 1) * h, y0 + (y - 1) * h) for x, y in ring])
    return R_


def pole_d(rings, tol=.25, minpole=1.2):
    """pierścienie -> ścieżka gładka (Catmull-Rom po uproszczeniu); wypełniać regułą evenodd"""
    out = []
    for r in rings:
        p = Polygon(r)
        if abs(p.area) < minpole:
            continue
        q = LineString(r + [r[0]]).simplify(tol)
        c = list(q.coords)[:-1]
        if len(c) < 4:
            continue
        out.append(smooth(c, True))
    return ''.join(out)


SW = np.array([-.52, -.62, .60])
SW = SW / np.linalg.norm(SW)


def oswietl(Z, h, sw=SW):
    """Z w jednostkach rysunku -> natężenie światła (Lambert), 0..1; os y w dół"""
    gy, gx = np.gradient(Z, h)
    n = np.sqrt(gx ** 2 + gy ** 2 + 1)
    return (-gx * sw[0] - gy * sw[1] + sw[2]) / n


def pasma(S, L, x0, y0, h, ciemne, jasne, tol=.25, minpole=1.2):
    """ciemne: [(próg, kolor, krycie)] – obszar L < próg; jasne: [(próg, kolor, krycie)] – L > próg."""
    for p, k, o in ciemne:
        d = pole_d(warstwica(-L, -p, x0, y0, h), tol, minpole)
        if d:
            S.path(d, fill=k, fop=_al(o), attrs='fill-rule="evenodd"')
    for p, k, o in jasne:
        d = pole_d(warstwica(L, p, x0, y0, h), tol, minpole)
        if d:
            S.path(d, fill=k, fop=_al(o), attrs='fill-rule="evenodd"')


def smax(A, k):
    """miękkie maksimum listy tablic"""
    M = np.maximum.reduce(A)
    return M + k * np.log(sum(np.exp((a - M) / k) for a in A))


def smin(a, b, k):
    return -smax([-a, -b], k)


def odl(X, Y, geom):
    """odległość punktów siatki od geometrii"""
    return shapely.distance(shapely.points(X, Y), geom)


def zapis(S, final=False):
    """Zapis ryciny K6: krótkie ścieżki względne, powtórzone kształty raz w <defs>, końce kresek raz na całą rycinę"""
    t = _re.sub(r' d="([^"]*)"', lambda m: ' d="%s"' % krotka(m.group(1)), S.render())
    t = _re.sub(r'((?:stroke-width|font-size|opacity):)0\.', r'\1.', t)
    ile = {}
    for d in _re.findall(r'<path d="([^"]*)"', t):
        ile[d] = ile.get(d, 0) + 1
    nr, D = {}, ''
    for d, n in ile.items():
        if n > 1 and len(d) > 90:
            nr[d] = '%s-u%d' % (S.fid, len(nr))
            D += '<path id="%s" d="%s"/>' % (nr[d], d)
    t = _re.sub(r'<path d="([^"]*)"', lambda m: '<use href="#%s"' % nr[m.group(1)] if m.group(1) in nr else m.group(0), t)
    t = t.replace(';stroke-linecap:round;stroke-linejoin:round', '').replace('fill:none;', '')
    if '</defs>' not in t:
        t = t.replace('</title>', '</title>\n<defs></defs>', 1)
    i = t.index('</defs>')
    t = t[:i] + D + '</defs><g style="fill:none;stroke-linecap:round;stroke-linejoin:round">' + t[i + 7:].replace('</svg>', '</g></svg>')
    p = os.path.join(OUT if final else ROB, S.fid + '.svg')
    open(p, 'w', encoding='utf-8').write(t)
    print(S.fid, 'H', S.h, '%.0f KB' % (len(t.encode()) / 1024), p)
