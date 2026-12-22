"""szufladka na fiszki: malowany front z muszlowym uchwytem i koronką; szuf0 – pusta, szuf1 – z fiszkami"""
import os, sys
sys.path.insert(0, os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../../../gen'))
import stary
from wyc import *

def front(P):
    f = box(-64, 0, 64, 48).buffer(-4).buffer(4)
    n = 8; w = 128 / n; kor = U(box(-61, 42, 61, 50), [circ(-64 + w * (i + .5), 50, w * .50, 8) for i in range(n)])
    P.add(1, U(f, kor.buffer(2.6)), soft=.3)
    P.add(6, cut(kor, *[T(drop0(8, 4.6, 1.1), -64 + w * (i + .5), 49.6, 90) for i in range(n)], *[circ(-64 + w * i, 49, 1.5) for i in range(1, n)]), soft=.2)
    g = box(-60.5, 3.5, 60.5, 43.5).buffer(-3).buffer(3)
    gal = both(ribbon(curve('19,27 30,24 41,18 52,16'), 2.2), *[T(leaf(l, q, .48), x, y, a) for x, y, a, l, q in ((27, 25, -72, 12, 5.6), (28, 25, 40, 12.5, 5.8), (37, 20.5, -84, 10.5, 5), (38.5, 20, 34, 12.5, 5.6), (51, 16, -20, 0.1, .1))], T(drop(9, 5, 1.1), 44, 17, -14))
    P.add(2, cut(g, gal, both(*[circ(x, y, 1.6) for x, y in ((55, 9), (55, 38), (9, 38.5), (24, 38.5), (39.5, 38.5))])), soft=.2)
    m = shape('-15,14! -13,26 0,33 13,26 15,14! 0,11.5', .6)          # uchwyt muszlowy
    P.add(1, m.buffer(2), soft=.2); P.add(5, cut(m, *[T(drop(12.5, 3.2, 1), 0, 14.4, a) for a in (28, 59, 90, 121, 152)]), soft=.15)

def szuf(id, k):
    P = Piece(id, tol=.3)
    P.add(1, shape('-64,6! -56,-17! 56,-17! 64,6!', .6).buffer(2), soft=.3); P.add(7, shape('-59,4! -52,-13! 52,-13! 59,4!', .6), soft=.2)
    if k:
        for x, y, a, c in ((-27, -6, -11, 4), (26, -7, 9, 5), (-1, -14, -2, 6)):
            q = T(box(-23, -38, 23, 26).buffer(-3).buffer(5), x, y, a).intersection(box(-90, -90, 90, 3)); P.add(1, q.buffer(2).intersection(box(-90, -90, 90, 3)), soft=.2); P.add(c, q, soft=.2)
            P.add(2, U(*[T(box(-13 + d, u, 13 - d, u + 4).buffer(.6), x, y, a) for u, d in ((-27, 0), (-18, 5))]) if c == 6 else U(*[T(circ(u, -32, 2.1, 6), x, y, a) for u in (-15, -7.5, 0, 7.5, 15)]), soft=0)
    front(P); return P

def pieces(): return [szuf('szuf0', 0), szuf('szuf1', 1)]
