from wyc import *
from m_zoladek import twig

W1, W0, HH = 82, 60, 138     # półszerokość u góry, u dołu, wysokość

def korpus(d=0): return Polygon([(-W1 + d, 0), (W1 - d, 0), (W0 - d, HH - d - 9), (W0 - d - 9, HH - d), (-W0 + d + 9, HH - d), (-W0 + d, HH - d - 9)]).buffer(0)

def tyl(id='wiadro_t'):
    """tył wiaderka: wnętrze, tylna krawędź i pałąk opuszczony za rośliną"""
    P = Piece(id, symm=True, tol=.24)
    P.add(3, ell(0, 0, W1 + 5, 15.5), soft=0)
    P.add(7, ell(0, 1.2, W1 - 3.4, 10.6), soft=0)
    return P

def okna():
    """wycięcia w korpusie: gwiozda i krople"""
    H = []; cy = 84
    H += around(8, lambda i: T(drop0(17, 9.4, 1.1), 0, 0, 0), 9.4, -90, 0, cy) + around(8, lambda i: T(almond(8.6, 3.4), 0, 0, 0), 14.6, -90 + 22.5, 0, cy) + [circ(0, cy, 4.6, 10)]
    for sx in (1, -1):
        X = lambda x: sx * x
        H += [T(drop0(15, 6.4, 1.1), X(43), cy, 90), T(drop0(15, 6.4, 1.1), X(43), cy, -90), T(drop(11, 5.2, 1.1), X(46.5), cy, 0 if sx > 0 else 180), T(drop(10, 5, 1.1), X(39.5), cy, 180 if sx > 0 else 0)]
        H += [circ(X(36), cy - 19, 2), circ(X(50), cy - 19, 2), circ(X(35), cy + 18, 2), circ(X(48), cy + 18, 2)]
    for i in range(9): x = -44 + i * 11; H.append(T(drop0(9.6, 5.4, 1.1), x, 118, 90 if i % 2 else 90))
    return H

def wiadro(id='wiadro'):
    P = Piece(id, symm=True, tol=.24)
    B = korpus(); hole = okna()
    body = B.intersection(box(-200, 1, 200, 300)).difference(ell(0, .8, W1 - 3.0, 11.4))
    P.add(1, cut(body, *hole), soft=.35, f='body')
    # dolna i górna taśma
    band = lambda y0, y1: B.intersection(box(-200, y0, 200, y1))
    P.add(2, cut(band(126.5, 134), *[T(AF.translate(almond(7.4, 2.6), -3.7, 0), x, 130.2, 0) for x in np.arange(-48, 49, 12)]), soft=.3)
    # serwetka: koronka zwisająca z brzegu
    n = 9; fr = []; Y = lambda x: 15 * math.sqrt(max(0, 1 - (x / (W1 + 5)) ** 2)) - 1
    top = [(x, Y(x) - 2) for x in np.linspace(-W1 - 4, W1 + 4, 50)]
    ser = Polygon(top + [(x, Y(x) + 15) for x in np.linspace(W1 + 1.6, -W1 - 1.6, 50)]).buffer(0)
    G = [ser]; H = []
    for i in range(n):
        x = (i - (n - 1) / 2) * (2 * W1 / n); a = -x * .10; y = Y(x) + 13; G.append(T(shape('0,-9.4! 9,-8 17.5,0 9,8 0,9.4!'), x, y, 90 + a))
        H += [T(drop0(11.6, 6.0, 1.1), x, y + 1.4, 90 + a), T(drop0(8, 3.2, 1), x - 4.6, y + 3.4, 116 + a), T(drop0(8, 3.2, 1), x + 4.6, y + 3.4, 64 + a), circ(x, y - 7.4, 1.9)]
    for i in range(n - 1):
        x = (i + 1 - n / 2) * (2 * W1 / n); H.append(circ(x, Y(x) + 9, 1.6))
    P.add(6, cut(U(G), *H), soft=.25)
    # przednia krawędź
    lip = ell(0, 0, W1 + 5, 15.5).difference(ell(0, .6, W1 - 3.4, 10.8)).intersection(box(-200, 0, 200, 40)); lip = U(lip, both(circ(W1 + .8, -.4, 4.2)))
    P.add(3, cut(lip, *[T(AF.translate(almond(8, 2), -4, 0), x, Y(x) - 1.7 + 0, math.degrees(math.atan2(Y(x + 1) - Y(x - 1), 2))) for x in np.arange(-66, 67, 12)]), soft=.2)
    return P

def tlo(id='wiadro_f'):
    """wypełnienie widoczne przez okna: papier z falbanką u góry (przesuwany w górę wraz z postępem)"""
    P = Piece(id, symm=True, tol=.3)
    top = [(x, -2.4 * math.cos(x / 14.4 * PI)) for x in np.linspace(-57.6, 57.6, 110)]
    P.add(5, Polygon(top + [(57.6, 96), (-57.6, 96)]), soft=0)
    return P

def pieces():
    return [tyl(), wiadro(), tlo()]
