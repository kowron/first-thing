from wyc import *

def jezyk(id='jezyk'):
    """grzbiet języka: nagłośnia, migdałek językowy, bruzda graniczna z otworem ślepym, brodawki okolone, liściaste, grzybowate; bruzda pośrodkowa = zagięcie papieru"""
    P = Piece(id, symm=True, tol=.22)
    J = sym('0,-100 24,-102 48,-95 63,-76 69,-46 72,-8 69,34 57,72 36,101 14,114 0,116')
    ep = sym('0,-141 15,-138 27,-126 28,-111 18,-99 0,-95')
    ton = T(shape('0,-21 10,-14 13,3 8,18 -2,21 -11,8 -10,-10'), 70, -84, 16)
    P.add(1, slace(soft(U(J, ep, both(ton)), 1).buffer(3.8), 11, 6.2, 1.4, 1.5))
    P.add(3, both(cut(ton, *[circ(70 + x, -84 + y, r) for x, y, r in ((0, -11, 1.5), (5.4, -3, 1.7), (-4.6, -1, 1.7), (3.4, 7.5, 1.6), (-3.2, 10, 1.4))])), soft=.2)
    # nasada (część gardłowa) i trzon
    st = curve('74,-24 52,-34 30,-46 12,-58 0,-66 -12,-58 -30,-46 -52,-34 -74,-24')      # bruzda graniczna
    root = J.intersection(Polygon(np.vstack([st, [(-90, -160), (90, -160)]])).buffer(0)); body = J.difference(root.buffer(.01))
    bumps = []
    for y, xs in ((-88, (12, 27, 41)), (-76, (6.5, 20, 34, 47.5)), (-64, (15, 28.5, 42, 54)), (-52, (37, 50)), (-41.5, (57,))):
        for x in xs: bumps.append((x, y))
    P.add(2, cut(root.buffer(-1.4), both(*[cres(5.0, 2.3, 210, .8) if False else T(cres(4.7, 2.3, 230, .8), x, y, 90) for x, y in bumps], *[circ(x, y, 1.1) for x, y in bumps])), soft=.15)
    # trzon: rzędy brodawek nitkowatych równolegle do bruzdy granicznej, listki przy bruździe pośrodkowej
    H = []
    for r in range(9):
        y0 = -22 + r * 14.2
        L = (22, 24, 25, 25, 24, 22, 19, 15, 10)[r]
        H.append(T(drop0(L, 3.8, 1), 4.6, y0 + 12, -31))
    for i in range(6): H.append(T(drop0(13.5 - abs(i - 2.5) * 1.6, 2.7, 1), 69.6 - i * .15, -15 + i * 6.4, 180 + 8))      # brodawki liściaste
    fun = [(40, -9, 1.8), (50, 4, 1.8), (42, 10, 1.5), (52, 26, 1.8), (42, 28, 1.5), (54, 43, 1.7), (40.5, 46, 1.6), (47, 58, 1.8), (35, 63, 1.6), (40, 76, 1.8), (28, 80, 1.6), (30, 93, 1.8), (17.5, 95, 1.6), (15, 106, 1.5)]
    H += [circ(x, y, r) for x, y, r in fun]
    P.add(3, cut(body.buffer(-1.2), both(*H), ribbon([(0, -30), (0, 104)], lambda t: 3.4 * math.sin(PI * (.08 + .86 * t)) ** .7)), soft=.15)
    # brodawki okolone w kształcie V + otwór ślepy
    vp = [(0, -46.5, 6.2), (14.5, -39.5, 6.0), (28.5, -31, 5.8), (42, -23, 5.5), (54.5, -15.5, 5.1)]
    P.add(1, both(*[circ(x, y, r + 1.7, 12) for x, y, r in vp]), soft=0)
    P.add(5, both(*[cut(circ(x, y, r, 12), circ(x, y, r * .30), *around(6, lambda i: T(drop0(r * .30, r * .20, 1), r * .5, 0), 0, -90, x, y)) for x, y, r in vp]), soft=.1)
    P.add(1, circ(0, -61.5, 2.6), soft=0)
    # nagłośnia
    P.add(5, cut(ep, both(T(drop0(19, 5, 1), 5, -104, -60), circ(20.5, -110, 1.6)), ribbon([(0, -134), (0, -103)], lambda t: 3.4 * math.sin(PI * (.1 + .8 * t)))), soft=.2)
    P.add(3, both(T(drop0(15, 7, 1.1), 5.5, -93.5, 20)), soft=.1) if False else None
    return P


def pieces():
    return [jezyk()]
