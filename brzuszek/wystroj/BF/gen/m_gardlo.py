from wyc import *

def gardlo(id='gardlo'):
    """gardło od tyłu: trzy zwieracze zachodzące na siebie jak łuski kłosa, szew gardła, nozdrza tylne, trójkąt Killiana, przełyk"""
    P = Piece(id, symm=True, tol=.22)
    base = sym('0,-128 24,-131 52,-126 72,-112! 70,-96 60,-84! 0,-80!')                     # powięź i podstawa
    sup = sym('0,-104! 26,-93 48,-90 64,-96! 66,-70 60,-40 52,-16! 0,-4!')
    mid = sym('0,-66! 14,-50 34,-34 56,-28 73,-32! 71,-16 60,10 44,38! 0,40!')
    inf = sym('0,-26! 10,-8 28,10 50,18 66,14! 66,34 56,66 38,92 24,104! 0,106!')
    oes = sym('0,70! 21,70! 20,100 17,122 18,146! 9,142.5 0,146!')
    sty = ribbon(curve('86,-118 78,-92 66,-66 56,-46'), lambda t: 9 - 3 * t)               # mięsień rylcowo-gardłowy
    P.add(1, slace(soft(U(base, sup, mid, inf, oes, both(sty)), 1).buffer(3.8), 11, 6.2, 1.4, 1.5))
    # nozdrza tylne
    ch = shape('6,-122 20,-124 27,-114 27,-98 20,-90 7,-90! 5,-106'); 
    P.add(4, cut(base, both(ch, *[circ(38 + i * 10, -113 + i * 2.4, 1.7) for i in range(3)], *[circ(42 + i * 9, -101 + i * 2.6, 1.3) for i in range(2)])), soft=.2)
    P.add(3, both(*[T(shape('0,0 7,-3.4 14,-1.4 13,2.4 5,3'), 9.6, y, 4) for y in (-117, -107.5, -98)]), soft=.1)   # małżowiny
    P.add(5, both(cut(sty, *[T(AF.translate(almond(9, 2.2), -4.5, 0), *Path(curve('86,-118 78,-92 66,-66 56,-46')).at(12 + i * 13)) for i in range(5)])), soft=.2)
    # przełyk
    P.add(5, cut(oes, both(T(drop0(26, 3.2, 1), 6, 108, 86), T(drop0(20, 2.8, 1), 13, 110, 86)), T(drop0(30, 3.4, 1), 0, 107, 90)), soft=.2)
    def fib(g, rows, w=3.0):
        """włókna: od brzegu bocznego wachlarzem do szwu"""
        H = []
        for (x0, y0), (cx, cy), (x1, y1), d in rows:
            c = curve('%f,%f %f,%f %f,%f' % (x0, y0, cx, cy, x1, y1)); p = Path(c); n = d
            for i in range(n):
                a, b = p.L * (i / n) + 1.6, p.L * ((i + 1) / n) - 1.6
                H.append(ribbon(p.sub(a, b, 16), lambda t: .3 + w * math.sin(PI * t) ** .8, cap=False, n=16))
        return cut(g, both(*H).intersection(g.buffer(-2.2)), ribbon([(0, g.bounds[1] + 8), (0, g.bounds[3] - 6)], lambda t: 1.7 * math.sin(PI * (.08 + .84 * t))))
    # zwieracz górny
    P.add(2, fib(sup, [((4, -88), (24, -78), (60, -84), 3), ((4, -76), (28, -66), (62, -71), 3), ((4, -64), (30, -54), (60, -58), 3), ((4, -52), (30, -42), (58, -45), 3)]), soft=.15)
    # zwieracz środkowy: wachlarz od rogu większego kości gnykowej
    P.add(3, fib(mid, [((4, -50), (28, -30), (64, -25), 3), ((4, -37), (28, -20), (62, -19), 3), ((4, -24), (28, -10), (60, -13), 3), ((4, -11), (28, 1), (57, -7), 3), ((4, 2), (26, 11), (54, 0), 3), ((4, 14), (24, 21), (50, 8), 2), ((4, 26), (20, 30), (44, 20), 2)]), soft=.15)
    P.add(6, both(ell(72, -30, 7.4, 5.2, 20)), soft=.1)
    # zwieracz dolny
    P.add(2, fib(inf, [((4, -8), (26, 16), (58, 21), 3), ((4, 5), (26, 28), (60, 31), 3), ((4, 18), (26, 40), (56, 41), 3), ((4, 31), (24, 52), (52, 53), 3), ((4, 44), (22, 63), (46, 65), 2), ((4, 57), (20, 73), (40, 77), 2)]), soft=.15)
    # część poprzeczna i trójkąt Killiana
    tr = inf.intersection(sym('0,86! 60,78! 60,130! 0,130!'))
    P.add(4, cut(tr.buffer(-1.4), both(T(AF.translate(almond(17, 2.6), -8.5, 0), 11.5, 93, -8), T(AF.translate(almond(15, 2.6), -7.5, 0), 10.5, 100, -6))), soft=.2)
    P.add(5, cut(sym('0,68! 11,80 16,86! 0,87.5!'), circ(0, 80.5, 1.8)), soft=.4)
    return P

def pieces():
    return [gardlo()]
