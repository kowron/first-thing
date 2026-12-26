from wyc import *

def sciana(id='sciana'):
    """ściana jelita na przekroju poprzecznym jak gwiozda: surowicówka, dwie warstwy mięśniówki, splot, podśluzówka, kosmki, a w środku światło"""
    P = Piece(id, symm=True, tol=.2)
    N = 14; st = 360 / N
    P.add(1, cut(U(circ(0, 0, 105, 40), *around(42, lambda i: circ(0, 0, 8.6, 8), 105, -90 + 180 / 42)), *around(42, lambda i: circ(0, 0, 1.9, 6), 107, -90 + 180 / 42)))
    # mięśniówka podłużna: włókna cięte w poprzek = kropki w dwóch rzędach
    P.add(2, cut(circ(0, 0, 102, 40), *around(56, lambda i: circ(0, 0, 1.75, 6), 96.5, -90 + 90 / 28), *around(56, lambda i: circ(0, 0, 1.35, 6), 91, -90)), soft=.15)
    # splot międzymięśniowy: romby
    P.add(1, circ(0, 0, 87, 40), soft=0)
    P.add(5, U(*around(28, lambda i: Polygon([(-2.2, 0), (0, -3.0), (2.2, 0), (0, 3.0)]), 84.4, -90 + 90 / 14)), soft=.2)
    # mięśniówka okrężna: łuki
    P.add(3, cut(circ(0, 0, 81.5, 40), *[T(cres(76, 2.6, 360 / 14 - 7, .7), 0, 0, -90 + 360 / 14 * i) for i in range(14)], *[T(cres(70, 2.6, 360 / 14 - 9, .7), 0, 0, -90 + 360 / 14 * (i + .5)) for i in range(14)]), soft=.15)
    # podśluzówka: naczynia jak małe tulipany
    tul = U(T(drop0(8.6, 3.6, 1.1), 0, 0, 0), T(drop0(6.6, 2.8, 1), -.6, -1.6, -40), T(drop0(6.6, 2.8, 1), -.6, 1.6, 40))
    P.add(4, cut(circ(0, 0, 64.5, 36), *around(N, lambda i: tul, 53.4, -90 + st / 2)), soft=.15)
    # błona śluzowa z kosmkami
    vil = shape('0,-7.4! 4,-6.4 17,-5.6 24.5,-3.6 27,0 24.5,3.6 17,5.6 4,6.4 0,7.4!', .5)
    mu = U(circ(0, 0, 51, 32).difference(circ(0, 0, 44.5, 32)), *around(N, lambda i: T(vil, 0, 0, 180), 46, -90))
    P.add(2, circ(0, 0, 52.6, 32), soft=0)
    P.add(1, circ(0, 0, 45, 30), soft=0)
    P.add(5, cut(mu, *around(N, lambda i: T(drop(17.5, 3.6, 1), -4, 0, 180), 46, -90), *around(N, lambda i: circ(0, 0, 1.5, 6), 47.6, -90 + st / 2)), soft=.15)
    # światło
    P.add(6, star(N, 8.8, 15.6, -90 + st / 2, .8), soft=0)
    P.add(5, circ(0, 0, 4.4, 10), soft=0)
    return P

def pieces():
    return [sciana()]
