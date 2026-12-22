from wyc import *

def przelyk(id='przelyk'):
    """przełyk jak łowicka tasiemka: u góry gwiozda – przekrój ze światłem w kształcie gwiazdy, niżej wstęga z trzema zwężeniami, oskrzela, przepona"""
    P = Piece(id, symm=True, tol=.22)
    cy = -92
    w = lambda y: np.interp(y, [-70, -40, -30, -20, -6, 8, 22, 46, 74, 92, 104, 122], [12, 10.5, 11, 16.5, 16.5, 11, 15.5, 20, 19.5, 11, 11, 23])
    Y = np.linspace(-74, 122, 80); f = np.array([w(y) for y in Y]); ker = np.ones(7) / 7; f = np.convolve(np.pad(f, 3, 'edge'), ker, 'valid')
    tube = Polygon(np.vstack([np.column_stack([f, Y]), np.column_stack([-f[::-1], Y[::-1]])])).buffer(0)
    disc = U(circ(0, cy, 52, 34), *around(12, lambda i: circ(0, 0, 14.5, 12), 50, -90 + 15, 0, cy))
    dia = sym('0,88 20,90 46,98 72,116 86,142! 66,134 44,130 22,132 0,138')                   # przepona
    # oskrzela główne jak dwa liście z żebrami chrząstek
    lf = shape('6,-22! 22,-30 48,-34 76,-26 96,-6! 76,8 50,12 26,6 8,-8!'); br = lf
    P.add(1, slace(soft(U(tube, disc, dia, both(br)), 1).buffer(3.8), 11, 6.2, 1.4, 1.5))
    ax = Path(curve('6,-15 30,-14 60,-11 92,-6.4')); H = [ribbon(ax.p, lambda t: 3.2 - 1.8 * t, cap=False)]
    for i in range(6):
        x, y, a = ax.at(20 + i * 11.4)
        for sd, k in ((1, 1), (-1, 1.0)):
            L = (11, 14, 14.5, 13, 10.5, 7)[i]; H.append(T(drop(L, 3.4, 1), x + math.cos((a + 62 * sd) * D) * 3.0, y + math.sin((a + 62 * sd) * D) * 3.0, a + 62 * sd))
    P.add(4, both(cut(br, *H)), soft=.3)
    # przepona: promieniste włókna
    dp = []
    for i in range(9):
        t = i / 8; x = 21 + t * 56; y0 = np.interp(x, [20, 46, 72, 86], [92, 100, 118, 142]); y1 = np.interp(x, [22, 44, 66, 86], [131, 129, 133, 141])
        if y1 - y0 > 9: dp.append(T(drop(y1 - y0 - 8, 4, 1), x, y0 + 4.2, 90 - 6 + t * 4))
    P.add(3, cut(dia, both(*dp)), soft=.3)
    # wstęga przełyku
    H = []
    for s0, s1, dx in ((-20, 2, .0), (22, 88, .46), (24, 86, 0)):
        yy = np.linspace(s0, s1, 24); xx = np.array([w(y) * dx for y in yy]); H.append(ribbon(np.column_stack([xx, yy]), lambda t: .5 + 3.6 * math.sin(PI * t) ** .8, cap=False))
    H.append(T(drop(18, 3.4, 1), 0, 102, 90)); H.append(T(drop(17, 3, 1), 7.6, 103, 78))
    P.add(2, cut(tube, both(*H)), soft=.2)
    # trzy zwężenia: pierścienie
    for y in (-30, 9, 98):
        k = w(y) + 5.5; r = sym('0,%f %f,%f %f,%f %f,%f 0,%f' % (y - 5, k * .7, y - 4.6, k, y, k * .7, y + 5.8, y + 6.6)); P.add(5, cut(r, both(*[circ(x, y + .7, 1.45) for x in np.arange(5.2, k - 3, 5.2)]), circ(0, y + .8, 1.45)), soft=.2)
    # gwiozda: przekrój ściany – kwiat o dwunastu płatkach
    P.add(3, cut(disc.buffer(-1), *around(12, lambda i: T(drop0(14.5, 7.2, 1.15), 0, 0, 0), 43.5, -75, 0, cy), *around(12, lambda i: circ(0, 0, 1.7, 6), 53, -90, 0, cy)), soft=.2)
    P.add(2, cut(circ(0, cy, 41, 30), *around(30, lambda i: T(drop0(7, 2.6, 1), 0, 0, 0), 32, -90 + 6, 0, cy)), soft=.15)
    P.add(4, circ(0, cy, 29.6, 24), soft=0)
    P.add(5, circ(0, cy, 24.6, 24), soft=0)
    P.add(1, T(star(6, 7, 21, -90, 1.8), 0, cy), soft=0)
    P.add(6, U(*around(6, lambda i: circ(0, 0, 1.9, 6), 16.6, -60, 0, cy)), soft=0)
    return P

def pieces():
    return [przelyk()]
