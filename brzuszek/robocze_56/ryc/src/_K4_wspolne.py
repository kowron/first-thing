"""Pomocnik zlecenia K4 (osłonki nerki, osłonki jądra, jajnik i jajowód): łączy narzędzia P2 (Rys, gd, bryla, tluszcz, rurki) i P3 (pęczki, gąbczasta, włókna)."""
import sys, os, math, random, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import _P3_wspolne as P3
from _P2_wspolne import *
from _P2_wspolne import _f
import ryclib as R
R.f = _f
from _P3_wspolne import peczki, gabczasta, kat_do_linii, wlokna, wielokat, Uklad, kompakt

ROB4 = '/tmp/claude-0/s/560123589124/scratchpad/k4rob'


def lekki(svg):
    """ścieżki bezwzględne -> względne z 1 miejscem po przecinku; powtórzone długie kształty jako <use>; style liniowe raz na grupie"""
    svg = re.sub(r'(<path[^>]*? d=")([^"]*)(")', lambda m: m.group(1) + (m.group(2) if re.search('[lhvqcst]', m.group(2)) else kompakt(m.group(2))) + m.group(3), svg)
    cnt = {}
    for d in re.findall(r'<path d="([^"]{110,})"', svg):
        cnt[d] = cnt.get(d, 0) + 1
    fid = re.search(r'id="([^"]*?)-[^"-]*"', svg)
    return svg, [d for d, n in cnt.items() if n > 1]


def zapisz4(S, final=None):
    """--rob -> katalog roboczy, inaczej katalog rycin strony"""
    final = ('--rob' not in sys.argv) if final is None else final
    svg, powt = lekki(S.render())
    defs = []
    for k, d in enumerate(powt):
        i = '%s-k%d' % (S.fid, k)
        svg = svg.replace('<path d="%s"' % d, '<use href="#%s"' % i)
        defs.append('<path id="%s" d="%s"/>' % (i, d))
    if defs:
        svg = svg.replace('<defs>', '<defs>' + ''.join(defs), 1)
    svg = re.sub(r'(opacity|width):0\.(\d)', r'\1:.\2', svg)
    p = os.path.join(R.OUT if final else ROB4, S.fid + '.svg')
    open(p, 'w', encoding='utf-8').write(svg)
    print(S.fid, 'H', S.h, '%.0f KB' % (len(svg.encode()) / 1024), p)


def d_z(pts):
    return smooth(pts, True)


def d_o(pts):
    return smooth(pts, False)


def wst(S, os_, w, kolor, kontur=1.1, konturop=.75, swiatlo=.5, n=10, podklad=None):
    """Wstęga (blaszka) w przekroju: obrys, kolor, cichy błysk. os_ – punkty kontrolne."""
    d = smooth(os_, False)
    if kontur:
        S.path(d, stroke='bg', sw=round(w + 2 * kontur + 1.2, 1), sop=.8)
        S.path(d, stroke='cc', sw=round(w + 2 * kontur * .8, 1), sop=konturop)
    if podklad:
        S.path(d, stroke=podklad, sw=w)
    S.path(d, stroke=kolor, sw=w)
    if swiatlo:
        S.path(d, stroke='bg', sw=round(w * .3, 1), sop=swiatlo)


def pod(S, x, y, nm, pts=None, sub=None, anchor='start', fill=None, size=12.5, sub_size=11.5, r=2):
    """podpis + odnośnik"""
    nm = [nm] if isinstance(nm, str) else nm
    sub = [] if not sub else ([sub] if isinstance(sub, str) else sub)
    if fill:
        S.text(x, y, [(n, size, 650, None) for n in nm] + [(s, sub_size, 500, .8) for s in sub], size=size, anchor=anchor, fill=fill)
    else:
        S.label(x, y, nm, sub, anchor, size=size, sub_size=sub_size)
    if pts:
        S.leader(pts, r=r)


def tluszcz4(S, g, r=5.5, seed=1, kolor='yel', op=.42, sw=.9, fill='hi', fop=.16, roz=.45, zaok=.62, zwin=.56):
    """Tłuszcz: miękkie, nierówne zraziki różnej wielkości (Woronoj z punktów o zmiennej gęstości, mocno zaokrąglony)."""
    rnd = random.Random(seed)
    x0, y0, x1, y1 = g.bounds
    P_ = []
    pole = g.buffer(r * 1.4)
    n = 0
    while n < 9000:
        n += 1
        x, y = rnd.uniform(x0 - r, x1 + r), rnd.uniform(y0 - r, y1 + r)
        q = r * (1 + roz * math.sin(x * .13 + 1.7 * math.sin(y * .09 + seed)) * math.cos(y * .11 + seed) + rnd.uniform(-.18, .18))
        if not pole.contains(Point(x, y)) or any((x - a) ** 2 + (y - b) ** 2 < ((q + c) * .86) ** 2 for a, b, c in P_):
            continue
        P_.append((x, y, q))
    if len(P_) < 4:
        return
    D = []
    for c in voronoi_diagram(MultiPoint([(a, b) for a, b, _ in P_])).geoms:
        c = c.intersection(g)
        for q in (c.geoms if hasattr(c, 'geoms') else [c]):
            if q.geom_type != 'Polygon' or q.area < r * r * .7:
                continue
            q = q.buffer(-r * zaok).buffer(r * zwin)
            for z in (q.geoms if hasattr(q, 'geoms') else [q]):
                if z.is_empty or z.area < r * r * .5:
                    continue
                k = max(5, min(8, round(z.exterior.length / 7)))
                L = z.exterior.length
                pts = [z.exterior.interpolate(L * i / k).coords[0] for i in range(k)]
                D.append(smooth(pts, True))
    S.path(''.join(D), fill=fill, fop=fop, stroke=kolor, sw=sw, sop=op)


def _kreseczki(S, pol, kier, n, L, w, odst, kolor, op, seed, rozrzut):
    """krótkie kreski z okrągłym końcem (lekki zapis: M x y l dx dy); dwie grubości dla żywości"""
    rnd = random.Random(seed)
    minx, miny, maxx, maxy = pol.bounds
    P_, D = [], [[], []]
    t = 0
    while len(P_) < n and t < n * 60:
        t += 1
        x, y = rnd.uniform(minx, maxx), rnd.uniform(miny, maxy)
        if any((x - a) ** 2 + (y - b) ** 2 < odst * odst for a, b in P_) or not pol.contains(Point(x, y)):
            continue
        a = kier(x, y) + rnd.uniform(-rozrzut, rozrzut)
        l = L * rnd.uniform(.35, .62)
        ux, uy = math.cos(a) * l, math.sin(a) * l
        if not (pol.contains(Point(x - ux, y - uy)) and pol.contains(Point(x + ux, y + uy))):
            continue
        P_.append((x, y))
        D[len(P_) % 2].append('M%.1f %.1fl%.1f %.1f' % (x - ux, y - uy, 2 * ux, 2 * uy))
    for q, s in zip(D, (1, .72)):
        if q:
            S.path(re.sub(r'(?<![\d.])(-?)0\.', r'\1.', ''.join(q)), stroke=kolor, sw=round(w * s, 2), sop=op)


def peczki4(S, pol, kier, n=60, L=8, w=1.5, op=.26, seed=1, odst=5, kolor='cc', rozrzut=.14):
    """pęczki mięśnia jako miękkie kreski wzdłuż kier(x, y) -> kąt (rad); kilka razy lżejsze niż peczki()"""
    _kreseczki(S, pol, kier, n, L, w, odst, kolor, op, seed, rozrzut)


def jamki(S, pol, n=200, L=3, w=2, op=.36, seed=1, odst=4.6, kolor='yel'):
    """istota gąbczasta: krótkie, dowolnie zwrócone jamki"""
    rnd = random.Random(seed + 99)
    _kreseczki(S, pol, lambda x, y: rnd.uniform(0, 3.14), n, L, w, odst, kolor, op, seed, 0)
