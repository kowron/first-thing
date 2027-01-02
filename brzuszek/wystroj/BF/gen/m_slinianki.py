from wyc import *
from m_zoladek import twig
from m_usta import rrect

def grona(cx, cy, r, rows, seed=3, jit=.07):
    """kiść: rzędy jagód (lista liczebności) zwisające wokół (cx,cy)"""
    R = random.Random(seed); out = []; dy = r * 1.58; dx = r * 1.86; y = cy - dy * (len(rows) - 1) / 2
    for i, n in enumerate(rows):
        for j in range(n): out.append((cx + (j - (n - 1) / 2) * dx + R.uniform(-1, 1) * r * jit, y + R.uniform(-1, 1) * r * jit, r * R.uniform(.96, 1.06)))
        y += dy
    return out

def jagoda(x, y, r, a=-90):
    """pęcherzyk wydzielniczy jak jagoda jarzębiny: gwiazdka światła"""
    return cut(circ(x, y, r, 10), T(star(5, r * .14, r * .38, a), x, y))

def slinianki(id='slinianki'):
    """leluja z jarzębiną: z ust (doniczka) wyrastają trzy pary przewodów z kiściami jagód-pęcherzyków: przyuszne największe u góry, podżuchwowe z boku, podjęzykowe najniżej; pośrodku pęcherzyk wydzielniczy na przekroju"""
    P = Piece(id, symm=True, tol=.24)
    L = sym('0,58 10,53 24,51 44,60 62,74 74,82! 62,98 42,112 20,119 0,120'); I = sym('0,71 14,69 32,73 50,82 58,85 44,95 24,103 0,105')
    A = grona(64, -66, 11, (3, 4, 4, 3, 2), 5); B = grona(103, 26, 10, (3, 3, 2), 8); C = grona(46, 33, 7.6, (2, 3, 2), 2)
    d1 = twig(curve('10,62 14,34 24,2 38,-28 56,-54'), 3, 17, 8, 5.6, (1, -1), 42, .30, .66, .5, .1); d2 = twig(curve('24,64 46,58 70,56 92,42'), 2, 13, 6.4, 5, (1,), 50, .42, .70, .5, .1); d3 = ribbon(curve('16,64 26,56 36,48 42,42'), 4)
    c0 = (0, -40); stem = ribbon([(0, 66), (0, -20)], 6)
    fl = U(circ(*c0, 27, 24), *around(12, lambda i: circ(0, 0, 7.6, 8), 25, -90, *c0))
    lv = both(T(leaf(24, 11, .5), 0, 30, -128 + 90), T(leaf(20, 9.4, .5), 0, 6, -132 + 90))
    bk = U(both(*[circ(*q) for q in A + B + C], d1, d2, d3), L, fl, stem, lv)
    P.add(1, slace(soft(fill(bk.buffer(8).buffer(-4.4)), 2.0), 11, 6.2, 1.4, 1.5))
    P.add(3, cut(lv, both(T(drop(13, 3, 1), 5.4, 25.6, -38), T(drop(11, 2.8, 1), 4.6, 1.6, -42))), soft=.3)
    P.add(5, U(both(d1, d2, d3), stem), soft=.4)
    for k, g in ((2, [q for i, q in enumerate(A) if i % 3 == 1] + [q for i, q in enumerate(B) if i % 2]), (3, [q for i, q in enumerate(A) if i % 3 != 1] + [q for i, q in enumerate(B) if i % 2 == 0])):
        P.add(k, both(*[jagoda(*q) for q in g]), soft=.1)
    P.add(4, both(*[jagoda(*q) for q in C]), soft=.1)
    # pęcherzyk wydzielniczy: klinowate komórki z jądrami, światło w środku
    P.add(3, fl, soft=.2)
    wd = [T(shape('8.4,-1.6! 20.5,-5.0! 23,0 20.5,5.0! 8.4,1.6!', .5), *c0, -75 + i * 30) for i in range(12)]
    P.add(5, U(*wd), soft=.6)
    P.add(1, U(*around(12, lambda i: circ(0, 0, 1.9, 8), 18.4, -75, *c0), star(6, 2.6, 6.4)if False else T(star(6, 2.4, 6.6, -90, .4), *c0)), soft=0)
    P.add(1, U(*around(12, lambda i: circ(0, 0, 1.7, 6), 27, -90, *c0)), soft=0)
    # usta – doniczka
    lp = halfring(L); W = []
    for i in range(17):
        x, y, a = lp.at(lp.L * (i + .5) / 17)
        if abs(y - 82) > 4: W.append(T(drop(7.4, 2.7, 1), x + math.cos((a + 90) * D) * 3.4, y + math.sin((a + 90) * D) * 3.4, a + 90))
    P.add(1, I.buffer(1), soft=0)
    J = sym('0,90 14,88 30,91 38,95 26,101.6 0,104'); P.add(5, cut(J, both(circ(12, 95, 1.2), circ(21, 95.4, 1.1))), soft=.1)
    up = Path(curve('0,68.6 14,69 32,73.4 50,81.6')); U_, u = [], .4
    for w, h, r in ((11, 14.5, 2.6), (9.4, 12.4, 2.4), (9.2, 11.6, 3), (8.6, 8.6, 2.4), (8, 6.4, 2)):
        x, y, a = up.at(u + w / 2); U_.append(T(rrect(w - .9, h, r, .6), x, y, a)); u += w
    P.add(6, both(*U_).intersection(I.buffer(2)), soft=.12)
    P.add(2, cut(L, I, both(*W)), soft=.2)
    return P

def pieces():
    return [slinianki()]
