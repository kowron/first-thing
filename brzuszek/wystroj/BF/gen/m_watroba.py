from wyc import *
from m_zoladek import twig

def lobule(r=8.5):
    """zrazik wątrobowy: sześć kropel wokół żyły środkowej"""
    return U(*around(6, lambda i: T(drop0(r * .74, r * .40, 1), r * .30, 0), 0, -90), circ(0, 0, r * .13, 6))

def rib(s, w0, w1): return ribbon(curve(s), lambda t: w0 + (w1 - w0) * t, n=40)

def watroba(id='watroba', gb=True):
    """wątroba od przodu: płat prawy (dla patrzącego z lewej), więzadło sierpowate i obłe, pęcherzyk żółciowy pod brzegiem dolnym"""
    P = Piece(id, tol=.24)
    B = shape('14,-66 -22,-78 -66,-73 -104,-48 -124,-8 -126,34 -114,62 -98,66 -78,56 -56,50 -40,51! -26,42 -8,32 3,27! 13,26 34,14 62,-4 92,-22 112,-40 110,-55 90,-62 60,-62 36,-60')
    g = shape('-52,20 -38,24 -33,44 -34,64 -44,80 -57,80 -66,64 -65,42 -60,26')   # pęcherzyk
    lig = rib('9,26 13,42 11,58 14,72', 8, 5.6)
    sil = U(B, g if gb else None, lig)
    P.add(1, lace(soft(sil, .8).buffer(3.8), 11, 6.2, 1.4, 1.5, start=(14, -66)))
    if gb:
        P.add(5, cut(g, *[T(drop(16 - abs(i) * 3, 3.2, 1), -48.6 + i * 6.4 - (2.4), 72 - abs(i) * 2.6, -90 - i * 5) for i in (-1, 0, 1)]), soft=.2)
    P.add(3, cut(lig, *[circ(x, y, 1.35) for x, y in ((12.2, 36), (12.6, 46), (11.6, 56))], ), soft=.2)
    # drzewo wrotne: pień od wnęki, gałęzie do płatów
    H = (-26, 34)
    T_ = [rib('-26,58 -27,44 -28,30 -34,14', 11, 8.4), rib('-32,20 -46,4 -66,-8 -88,-14', 8, 3.2), rib('-62,-7 -80,8 -98,24 -106,40', 5, 2.2), rib('-52,-1 -66,-24 -78,-44', 5, 2.2), rib('-34,14 -36,-8 -36,-32 -30,-58', 6.4, 2.4),
          rib('-30,26 -12,10 8,-4 32,-16', 6.6, 4), rib('30,-15 56,-24 86,-42', 4, 2), rib('2,1 6,-18 4,-40', 4.4, 2), rib('-56,-4 -76,26 -80,42', 4, 2), rib('-37,-20 -52,-44 -54,-62', 3.6, 1.8), rib('28,-14 40,-34 60,-50', 3.4, 1.8)]
    fl = [(-104, -8, 9), (-107, 47, 6.4), (-84, -57, 8.5), (-26, -65.5, 6.6), (-92, 46, 0), (92, -46.5, 7.2), (4, -51, 7.6), (-57, -66, 0), (66, -52, 6.2), (-80, 44, 7.0), (-55, -63, 6.0), (-64, 24, 7.6), (-14, -18, 7.0), (62, -14, 6.4), (24, 6, 6.6), (-112, 18, 6.4), (-20, 26, 0)]
    m = B.buffer(0)
    tr = U(T_).intersection(B.buffer(-4))
    cu = [tr] + [T(lobule(r), x, y, 0) for x, y, r in fl if r]
    ed = eyelets(B, 4.2, 9.6, 1.25, start=(14, -66), shape_=lambda i, t: T(drop(5.4, 2.0, 1), 0, 0, 0))
    ed = [e for e in ed if e.distance(tr) > 1.5 and all(math.hypot(e.centroid.x - x, e.centroid.y - y) > r + 3 for x, y, r in fl if r) and not (g.buffer(2).intersects(e) and gb)]
    P.add(2, cut(m, *cu, *ed), soft=.2)
    # więzadło sierpowate: jasna wstążka na przedniej powierzchni
    fal = ribbon(curve('17,-65 20,-40 17,-14 11,8 7,25'), lambda t: 9 + 1.5 * math.sin(PI * t))
    P.add(5, cut(fal, *[T(almond(9.5, 3), *(lambda q: q)(Path(curve('17,-65 20,-40 17,-14 11,8 7,25')).at(92 * (i + .5) / 6)))
                        if False else T(AF.translate(almond(9.5, 3), -4.7, 0), *Path(curve('17,-65 20,-40 17,-14 11,8 7,25')).at(92 * (i + .5) / 6)) for i in range(6)]), soft=.2)
    return P


def pieces():
    return [watroba()]
