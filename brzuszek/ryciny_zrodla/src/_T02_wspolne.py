"""Pomocnik zlecenia T02: naczynia odbytnicy i zespolenia wrotne (drzewa naczyń, gałązki, groty, zapis do ryc/seria3)."""
import sys, os, math, random, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K8_wspolne import *
import _K8_wspolne as K8
from _P1_wspolne import warstwy_linii, _al, pasmo

SERIA = '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/seria3'
NAP = 'bez' not in sys.argv


def zap3(S):
    t = odchudz8(S)
    p = os.path.join(SERIA, S.fid + '.svg')
    open(p, 'w', encoding='utf-8').write(t)
    print(S.fid, 'H', S.h, len(t.encode()) // 1024, 'KB', p)


def lam(pts, tol=.2):
    return ring_d(list(LineString(pts).simplify(tol).coords), False)


def drzewo3(S, lista, kolor='art', obrys=1.4, swiatlo=.5, cien=.13, tol=.12):
    """Układ naczyń bez szwów: lista (pts, w0, w1[, start okrągły]). Obrys cienieje razem z naczyniem, światło z lewej-góry."""
    ob = lambda w: obrys * min(1, .3 + .22 * w)
    G, O, hl = [], [], []
    for it in lista:
        pts, w0, w1 = it[:3]
        c = cr_pts(pts, 10)
        w = lambda s, t: w0 + (w1 - w0) * t
        G.append(vtube(c, w)[0].union(Point(c[-1]).buffer(w1 / 2)))
        O.append(vtube(c, lambda s, t: w(s, t) + 2 * ob(w(s, t)))[0].union(Point(c[-1]).buffer(w1 / 2 + ob(w1))))
        if len(it) > 3 and it[3]:
            G.append(Point(c[0]).buffer(w0 / 2))
            O.append(Point(c[0]).buffer(w0 / 2 + ob(w0)))
        if w0 >= 2.4:
            of = offset_poly(c, min(w0, 5) * .17)
            k = len(of) if w1 > 2 else max(3, int(len(of) * (w0 - 1.6) / max(.1, w0 - w1)))
            hl.append((of[1:min(k, int(len(of) * .96))], max(.55, (w0 + w1) * .1)))
    U = gladz(unary_union(G).buffer(.01), .4)
    d2 = gd(gladz(unary_union(O).buffer(.01), .4), tol)
    if cien:
        S.path(d2, fill='cc', fop=cien, attrs='transform="translate(1.1 1.7)"')
    S.path(d2, fill='cc', fop=.92)
    S.path(gd(U, tol), fill=kolor)
    if swiatlo:
        byw = {}
        for of, w in hl:
            byw.setdefault(round(w * 2) / 2 or .5, []).append(lam(of))
        for w, ds in byw.items():
            S.path(''.join(ds), stroke='bg', sw=w, sop=swiatlo)
    return U


class Nitki:
    """Cienkie gałązki zebrane według grubości: ciemny brzeg pod spodem, kolor na wierzchu."""

    def __init__(s, S, kolor='art'):
        s.S, s.k, s.D = S, kolor, {}

    def n(s, w, *linie):
        for q in linie:
            s.D.setdefault(w, []).append(lam(cr_pts(q, 6), .15) if len(q) > 2 else 'M%s L%s' % (P(q[0]), P(q[1])))
        return s

    def rys(s, op=None, brzeg=.55, bw=.9):
        S = s.S
        if op:
            S.g('style="opacity:%s"' % op)
        for w, d in sorted(s.D.items()):
            if brzeg and w > 1.05:
                S.path(''.join(d), stroke='cc', sw=round(w + bw, 2), sop=brzeg)
        for w, d in sorted(s.D.items()):
            S.path(''.join(d), stroke=s.k, sw=w)
        if op:
            S.eg()


def grot(S, x, y, kat, r=3, kolor='bg', op=.95):
    """mały grot kierunku krwi na naczyniu (0 = w prawo, 90 = w dół)"""
    a = math.radians(kat)
    q = [(r * 1.15, 0), (-r * .8, r * .82), (-r * .35, 0), (-r * .8, -r * .82)]
    S.path('M' + ' L'.join(P((x + u * math.cos(a) - v * math.sin(a), y + u * math.sin(a) + v * math.cos(a))) for u, v in q) + 'Z', fill=kolor, fop=op)


def poswiata(S, x, y, rx, ry=None, op=.9, rot=None):
    """żółte pole zespolenia"""
    if 'po' not in S.__dict__.setdefault('_jest', set()):
        S._jest.add('po')
        S.radgrad('po', .5, .5, .5, [(0, 'hi', 1), (.5, 'hi', .8), (1, 'hi', 0)])
    S.ellipse(x, y, rx, ry or rx, fill=S.ref('po'), op=op, rot=rot)


def odnosnik(S, pts, r=2):
    """odnośnik z jasnym podkładem, czytelny na każdym tle"""
    S.path(polyline(pts), stroke='bg', sw=3, sop=.75)
    S.leader(pts, r=r)


def podpis(S, bok, y, nazwa, dop, cel, wiersz=0, zal=None, x=None):
    """podpis przy krawędzi (bok 0 = lewa, 1 = prawa); wiersz – od którego wiersza wychodzi odnośnik; zal – punkty załamania"""
    nl = [nazwa] if isinstance(nazwa, str) else nazwa
    dl = [] if not dop else ([dop] if isinstance(dop, str) else dop)
    x = x if x is not None else (6 if not bok else 374)
    S.label(x, y, nl, dl or None, anchor='end' if bok else 'start')
    w = [szer(q, 12.5, 650) for q in nl] + [szer(q, 11.5, 500) for q in dl]
    ly = y - 4.2 + (wiersz * 15 if wiersz < len(nl) else (len(nl) - 1) * 15 + (wiersz - len(nl) + 1) * 13.8)
    if cel:
        odnosnik(S, [(x + (w[wiersz] + 4) * (-1 if bok else 1), ly)] + list(zal or []) + [cel])


def zwieracz_zewn(S, name, Z_, seed=40, kontur=1.5):
    """trzy części zwieracza zewnętrznego w przekroju (pęczki)"""
    zw = unary_union(Z_).buffer(2).buffer(-2)
    bryla(S, name, zw, baza='musc', ton='art', t0=.1, t1=.45, glebia=5, kontur=0, rzut=(.8, 1.6), blask=.35)
    rnd = random.Random(seed)
    kom = []
    for g in Z_:
        x0, y0, x1, y1 = g.bounds
        P_ = [(x + rnd.uniform(-1.1, 1.1), y + rnd.uniform(-1, 1)) for x in [x0 + 6 * i for i in range(7)] for y in [y0 + 5 * j for j in range(9)]]
        for c_ in voronoi_diagram(MultiPoint(P_)).geoms:
            c_ = c_.intersection(g.buffer(-1)).buffer(-.9).buffer(.5)
            if c_.geom_type == 'Polygon' and c_.area > 3:
                kom.append(gd(c_, .3))
    S.wyt(name)
    S.path(''.join(kom), fill='bg', fop=.2, stroke='bg', sw=.7, sop=.55)
    S.path(gd(unary_union([g.boundary for g in Z_]).intersection(zw.buffer(-1.3))), stroke='cc', sw=.9, sop=.5)
    S.eg()
    S.uz(name, stroke='cc', sw=kontur)
    return zw
