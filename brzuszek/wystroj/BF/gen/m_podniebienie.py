from wyc import *

def podniebienie(id='podniebienie'):
    """podniebienie od dołu w ramie górnego łuku zębowego: fałdy poprzeczne, szew, gruczoły, języczek, łuki i migdałki"""
    P = Piece(id, symm=True, tol=.22)
    arch = Path(curve('0,-103 16,-101 36,-91 52,-74 62,-52 67.5,-26 69,0 67,24'))
    # zęby widziane od strony zgryzu
    def inc(w, d): return cut(Polygon([(-w / 2, -d / 2), (w / 2, -d / 2), (w * .40, d / 2), (-w * .40, d / 2)]).buffer(-1.6).buffer(3.0, quad_segs=6), AF.translate(almond(w * .7, 2.2), -w * .35, 0))
    def can(w): return cut(shape('0,%f %f,-1 0,%f %f,-1' % (-w * .62, w * .55, w * .55, -w * .55)), circ(0, -.4, 1.6))
    def pre(w, d): return cut(ell(0, 0, w / 2, d / 2), AF.translate(almond(w * .62, 2.4), -w * .31, 0), T(circ(0, 0, 1.3), 0, -d * .27), T(circ(0, 0, 1.3), 0, d * .27))
    def mol(w): 
        g = box(-w / 2, -w / 2, w / 2, w / 2).buffer(-3.4).buffer(4.2, quad_segs=6)
        return cut(g, AF.translate(almond(w * .62, 2.6), -w * .31, 0), T(almond(w * .62, 2.6), 0, -w * .31, 90), *[circ(sx * w * .27, sy * w * .27, 1.25) for sx in (-1, 1) for sy in (-1, 1)])
    T_, u = [], .5
    for k, w in (('i', 15), ('i', 12), ('c', 13.4), ('p', 12.6), ('p', 12.8), ('m', 18.6), ('m', 18), ('m', 15.4)):
        x, y, a = arch.at(u + w / 2); g = {'i': lambda: inc(w - 3.4, 6), 'c': lambda: can(w - 1.4), 'p': lambda: AF.rotate(pre(16.4, w - 1.6), 90, origin=(0, 0)), 'm': lambda: mol(w - 2.4)}[k]()
        T_.append(T(g, x, y, a)); u += w
    gum = ribbon(arch.sub(0, arch.L - 1, 80), lambda t: 21 + 4.5 * t); gum = U(gum, mir(gum))
    soft_ = sym('0,-40 40,-40 57,-20 58,30 57,46 49,55 40,55 30,53 18,58 9.5,68 7,82 5,90 0,93')
    ton = T(shape('0,-15 8,-9 10,4 5,14 -2,15 -8.5,4 -7.5,-7'), 45.6, 79, -6)
    a1 = ribbon(curve('53,40 61,56 64,78 62,102'), lambda t: 11 + 3 * t); a2 = ribbon(curve('27,50 33,66 34,84 33,104'), lambda t: 7 + 3 * t)
    ton_J = sym('0,101 16,97 36,96 58,98 68,106 60,122 36,133 0,136')          # nasada języka zamyka cieśń gardzieli
    sil = U(gum, soft_, both(ton, a1, a2), ton_J, Polygon([(-50, -60), (50, -60), (56, 40), (-56, 40)]), Polygon([(-50, 40), (50, 40), (50, 110), (-50, 110)]))
    P.add(1, slace(soft(sil, 1.2).buffer(3.6), 11, 6.2, 1.4, 1.5))
    P.add(2, both(cut(a2, *[T(AF.translate(almond(8, 2), -4, 0), *Path(curve('27,50 33,66 34,84 33,104')).at(8 + i * 11.5)) for i in range(4)])), soft=.2)
    P.add(3, both(cut(ton, *[circ(45.6 + x, 79 + y, r) for x, y, r in ((0, -8, 1.6), (4.2, -1.5, 1.7), (-3.4, 0, 1.7), (2.6, 7, 1.5), (-2, 9, 1.3))])), soft=.2)
    P.add(2, both(cut(a1, *[T(AF.translate(almond(9, 2.4), -4.5, 0), *Path(curve('53,40 61,56 64,78 62,102')).at(10 + i * 12.5)) for i in range(4)])), soft=.2)
    P.add(5, cut(ton_J, both(*[T(cres(4.6, 2.2, 230, .8), x, y, 90) for x, y in ((9, 108), (24, 106), (39, 106), (53, 108), (16.5, 118), (31.5, 117), (45, 116.5), (9, 127), (23, 126))], *[circ(x, y, 1) for x, y in ((9, 108), (24, 106), (39, 106), (53, 108), (16.5, 118), (31.5, 117), (45, 116.5))])), soft=.2)
    # dziąsło
    P.add(2, gum, soft=.3)
    # podniebienie twarde: fałdy poprzeczne
    hard = sym('0,-89 14,-87 31,-78 44,-63 52,-44 56,-22 57,2! 30,8 0,5')
    H = [ribbon([(0, -70), (0, 2)], lambda t: 2.6 * math.sin(PI * (.1 + .8 * t)))]
    for i, (y, L) in enumerate(((-68, 22), (-57, 31), (-45.5, 37), (-34, 39), (-22.5, 40))):
        H.append(both(ribbon(curve('5.5,%f %f,%f %f,%f %f,%f' % (y, 5.5 + L * .33, y - 4.6, 5.5 + L * .66, y - 1.2, 5.5 + L, y - 5.4 + i * .8)), lambda t: 3.6 * math.sin(PI * (.06 + .9 * t)) ** .7, cap=False)))
    H += [both(circ(41, -8, 2.4), circ(46.5, -2.4, 1.6))] + [both(*[circ(9 + 8 * j + (i % 2) * 4, -11 + i * 7, 1.25) for i in range(2) for j in range(4)])]
    P.add(3, cut(hard, *H), soft=.15)
    P.add(5, cut(ell(0, -78.5, 4.4, 6.6), T(drop(6.5, 2.2, 1), 0, -82, 90)), soft=.1)
    # podniebienie miękkie z języczkiem
    S = soft_.difference(sym('0,-60! 70,-60! 70,4 30,10 0,7'))
    HS = []
    for r, (y, xs) in enumerate(((17, (9, 21, 33, 45)), (27.5, (15, 27, 39, 50)), (38.5, (9, 21, 33, 45)), (49, (39.5, 50.5)))):
        for x in xs: HS.append(circ(x, y, 1.5))
    HS += [T(AF.translate(almond(11, 2.4), -5.5, 0), x, y, a) for x, y, a in ((13.5, 53, -34), (22.5, 47.5, -20))]
    P.add(4, cut(S, both(*HS), ribbon([(0, 12), (0, 54)], lambda t: 2 * math.sin(PI * (.1 + .8 * t))), T(drop0(20, 5, 1.1), 0, 88, -90)), soft=.15)
    P.add(6, both(*T_), soft=.15)
    return P

def pieces():
    return [podniebienie()]
