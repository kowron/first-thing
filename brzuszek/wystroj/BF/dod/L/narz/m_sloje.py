"""świat „Na preparatach”: słoje z preparatami w koronkowych czepkach jak przetwory, półka z papierową koronką, etykieta i szpilki z chorągiewkami"""
import os, sys
sys.path.insert(0, os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../../../gen'))
import stary
from wyc import *

JAR = '0,-80! 48,-80! 49,-72 56,-63 71,-51 77,-33 78,72 74,92 61,102 40,105 0,105!'
def czepek():
    """serwetka przykrywająca wieczko: brzeg w ząbki opada na ramiona słoja"""
    top = [(0, -121), (24, -120), (44, -114), (55, -103), (58, -93)]
    c = curve('0,-121 26,-120 46,-113 56,-101 58,-92 64,-78 72,-62')
    lo = Path(curve('72,-62 48,-57 24,-54.5 0,-54'))
    g = Polygon(np.vstack([c, lo.p, mir(Polygon(np.vstack([c, lo.p, [(0, -121)]]))).exterior.coords[:]])) if False else None
    half = Polygon(np.vstack([c, lo.p[1:], [(0, -121)]])).buffer(0); body = U(half, mir(half), box(-1, -120, 1, -55))
    n = 5; H = []; S = []
    for i in range(n):
        # ząbki: środkowy na osi, reszta symetrycznie
        u = lo.L - (i) * 15.6
        x, y, a = lo.at(max(4, u)); S.append(T(shape('0,-9! 8,-8 15,0 8,8 0,9!'), x, y - 1, 90 + (-x * .10)))
        H += [T(drop0(11, 6, 1.1), x, y + .5, 90 - x * .10), T(drop0(12, 3.4, 1), x + 7.8, y - 13, 96 - x * .12)]
    return U(body, both(*S)), H, lo

def sloj_t(id='sloj_t'):
    P = Piece(id, symm=True, tol=.28); J = sym(JAR); cz, H, lo = czepek()
    P.add(1, slace(soft(U(J, cz), 1.4).buffer(3.8), 11.2, 6.3, 1.4, 1.5))
    P.add(3, J.buffer(-1.6), soft=.2)
    ins = J.buffer(-7.4).intersection(box(-200, -50, 200, 200)); P.add(6, ins, soft=.2)
    P.add(4, ins.intersection(Polygon([(-120, -31)] + [(x, -31 + 2.4 * math.cos(x / 14 * PI)) for x in np.linspace(-100, 100, 130)] + [(120, 200), (-120, 200)])), soft=.2)
    return P

def sloj_p(id='sloj_p'):
    P = Piece(id, symm=False, tol=.28); cz, H, lo = czepek(); J = sym(JAR)
    # odblaski szkła
    gl = U(ribbon(curve('-62,-34 -66.5,-14 -67,18 -66.6,40'), lambda t: 5.4 * math.sin(PI * (.08 + .84 * t)) ** .6), circ(-66, 52, 2.7), ribbon(curve('62,64 60,80 50,90'), lambda t: 4.6 * math.sin(PI * (.08 + .84 * t)) ** .6))
    P.add(6, gl, soft=0, f='gl')
    rib = shape('-58,-97! -30,-92.6 0,-91.4 30,-92.6 58,-97! 60,-88! 30,-83.4 0,-82 -30,-83.4 -60,-88!')
    plis = [T(drop0(15, 3.2, 1), x, -99 - (1 - (x / 60) ** 2) * 2, -90 + x * .30) for x in (-39, -26, -13, 0, 13, 26, 39)]
    P.add(6, cut(cz, both(*H), *plis), soft=.3)
    # wstążka przewiązana z boku (bez pętelek kokardy – dwie obok siebie wyglądałyby jak oczy)
    tl = shape('0,0! 7,9 9,22 13,33! 5.4,30.6 1,36! -1,20 -4,8'); kx = 31
    P.add(5, cut(rib, *[T(AF.translate(almond(7, 2.4), -3.5, 0), x, -87.4 - abs(x) * .055, x * -.07) for x in (-50, -39, -28, -17, -6, 5, 16, 48)]), soft=.2)
    P.add(2, U(T(tl, kx - 2.6, -86, 22), T(tl, kx + 3, -86, -12)), soft=.2)
    P.add(5, ell(kx, -88.6, 6, 7, 4), soft=0)
    return P

def etyk(id='etyk'):
    """etykieta w ząbki; napis dokłada strona (łaciński albo angielski)"""
    P = Piece(id, symm=True, tol=.26)
    g = box(-50, -19, 50, 19); P.add(1, spinked(g.buffer(1.4), 6.6, 3.6), soft=.2); P.add(6, spinked(g, 6.6, 3.2), soft=.2)
    P.add(2, both(ribbon([(8, -11.5), (41, -11.5)], 1.7), *around(1, lambda i: T(leaf(9, 4, .5), 0, 0, 0), 0, 0, 0, 0)).difference(circ(0, 0, 12)) if False else both(ribbon([(9, -11), (40, -11)], 1.7)), soft=0)
    P.add(5, star(8, 2.4, 6.4, -90).buffer(.3) if False else U(*around(8, lambda i: T(drop0(5.6, 3.2, 1), 0, 0, 0), 1.6, -90, 0, -11)), soft=0)
    return P

def szpila(id='szpila'):
    """szpilka z chorągiewką (0,0 = ostrze): jak na szpilkach w prosektorium"""
    P = Piece(id, tol=.26)
    n = ribbon([(0, 0), (9, -38)], lambda t: 1.4 + 1.6 * t); f = Polygon([(8.4, -37), (37, -43), (32, -35.5), (39.6, -29.5), (11.4, -23.4)]).buffer(-1).buffer(1.8)
    P.add(1, U(n.buffer(.7), f.buffer(2.0), circ(9.4, -40, 5.4)), soft=.2); P.add(6, f, soft=.2); P.add(5, circ(9.4, -40, 3.7), soft=0)
    return P

def polka(id='polka', W=214):
    """półka z papierową koronką"""
    P = Piece(id, symm=True, tol=.28)
    n = 13; w = 2 * W / n; G = [box(-W, 6, W, 17)]; H = []
    for i in range(n):
        x = -W + w * (i + .5); G.append(T(shape('0,%f! 11,%f 21,-6 24.5,0 21,6 11,%f 0,%f!' % (-w / 2, -w / 2 + .8, w / 2 - .8, w / 2)), x, 15, 90))
        H += [T(drop0(15.5, 7.6, 1.1), x, 18.4, 90), T(drop0(9, 3.4, 1), x - 8.4, 19, 104), T(drop0(9, 3.4, 1), x + 8.4, 19, 76), circ(x, 11.6, 1.9)]
        if i: H.append(circ(x - w / 2, 14, 2.4))
    P.add(6, cut(U(*G), *H), soft=.3)
    P.add(1, box(-W - 5, -6, W + 5, 7.4).buffer(-2).buffer(3), soft=.2)
    P.add(2, cut(box(-W - 2, -3.6, W + 2, 4.6).buffer(-1).buffer(1.6), *[T(AF.translate(almond(13, 2.6), -6.5, 0), x, .5, 0) for x in np.arange(-W + 14, W - 8, 24.4)]), soft=.2)
    return P

def pieces(): return [sloj_t(), sloj_p(), etyk(), szpila(), polka()]
