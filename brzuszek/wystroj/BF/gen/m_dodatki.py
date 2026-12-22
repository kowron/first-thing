from wyc import *
from m_zoladek import twig
from m_watroba import lobule

def rura(id='rura'):
    """kawałek przełyku łączący gardło z żołądkiem (scena wiaderka)"""
    P = Piece(id, symm=True, tol=.28)
    g = shape('-9,-40! -10,-20 -8,0 -10,22 -10,46! 0,49 10,46! 10,22 8,0 10,-20 9,-40!')
    P.add(1, soft(g.buffer(4.2), .5)); P.add(3, cut(g, *[T(drop(26, 3.2, 1), x, -32, 90) for x in (-4.8, 4.8)], *[T(drop(26, 3.2, 1), x, 8, 90) for x in (-4.8, 4.8)], T(drop0(20, 3, 1), 0, -12, 90)), soft=.2)
    return P

def egg(w=43, h=58): return sym('0,%f %f,%f %f,%f %f,%f %f,%f 0,%f' % (-h, w * .56, -h * .82, w * .93, -h * .22, w, h * .22, w * .66, h * .78, h))

def pisanka_j(id='pisanka_j'):
    """pisanka pierwsza: jądro – zraziki rozchodzące się od śródjądrza, najądrze jak wstążka"""
    P = Piece(id, tol=.26); E = egg()
    ep = ribbon(curve('4,-62 -20,-56 -38,-34 -44,-4 -40,26 -26,50 -6,62'), lambda t: np.interp(t, [0, .14, .34, .6, .85, 1], [15, 20, 15, 11, 12, 10]))
    P.add(1, lace(soft(U(E, ep), 1).buffer(3.4), 10.4, 5.8, 1.3, 1.4, start=(0, -62)))
    P.add(6, E, soft=.2); core = E.buffer(-4.4); hx, hy = -31, 4; H, L = [], []
    A = [-92, -70, -50, -31, -13, 5, 23, 41, 60, 82]
    for a, b in zip(A, A[1:]):
        m = (a + b) / 2; r1 = ray(core, hx, hy, m, 160) - 2.2; w = (b - a) * D; r0 = 13
        c = T(shape('%f,0! %f,%f %f,%f %f,0 %f,%f %f,%f' % (r0, r1 * .62, -w * r1 * .28, r1 * .91, -w * r1 * .36, r1, r1 * .91, w * r1 * .36, r1 * .62, w * r1 * .28), .6), hx, hy, m).intersection(core.buffer(-1))
        H.append(c.buffer(1.1)); q = [T(cres(3.6, 1.7, 200, .8), hx + r * math.cos(m * D), hy + r * math.sin(m * D), m + 90 * (1 if j % 2 else -1)) for j, r in enumerate(np.arange(27, r1 - 5, 7.6))]; L.append(cut(c.buffer(-.4), *q))
    P.add(2, cut(core, *H), soft=.2); P.add(3, U(L), soft=.15)
    ec = Path(curve('4,-62 -20,-56 -38,-34 -44,-4 -40,26 -26,50 -6,62')); K = []
    for i in range(14):
        x, y, a = ec.at(5 + i * 10.2); s = np.interp(i, [0, 3, 6, 13], [5, 5.2, 3.6, 3.4])
        if 5 + i * 10.2 < ec.L - 3: K.append(T(AF.translate(almond(s * 2.1, 2.3), -s * 1.05, 0), x, y, a + 58))
    P.add(5, cut(ep, *K), soft=.2)
    return P

def pisanka_o(id='pisanka_o'):
    """pisanka druga: jajnik – pęcherzyki po obwodzie i pęcherzyk dojrzały"""
    P = Piece(id, tol=.26); E = egg(41, 55)
    P.add(1, lace(E.buffer(3.6), 10.4, 5.8, 1.3, 1.4, start=(0, -58))); P.add(6, E, soft=.2); P.add(3, E.buffer(-4.4), soft=.2)
    p = ring(E.buffer(-12.5)); f6, f5, f2 = [], [], []; u = 0; R = [2.6, 3, 3.5, 4.1, 4.8, 5.6, 6.6, 7.8, 0, 2.8, 3.3, 3.9, 4.6, 5.4, 4.4, 3.4]
    for r in R:
        x, y, a = p.at(u)
        if r: f6.append(circ(x, y, r + 1.8, 10)); f5.append(circ(x, y, r, 10)); f2.append(circ(x + r * .15, y + r * .12, r * .48, 8))
        u += r * 2 + 6.2
        if u > p.L - 7: break
    gx, gy = 0, 6
    P.add(6, U(f6, circ(gx, gy, 17, 18)), soft=0); P.add(5, U(f5, cut(circ(gx, gy, 14.8, 18), *around(16, lambda i: circ(0, 0, 1.1, 6), 12.4, -90, gx, gy))), soft=0); P.add(2, U(f2), soft=0)
    P.add(6, circ(gx, gy, 9.8, 16), soft=0); P.add(5, circ(gx - 3, gy + 3.4, 5, 12), soft=0); P.add(2, circ(gx - 3, gy + 3.4, 2.2, 10), soft=0)
    P.add(2, U(*around(5, lambda i: T(drop0(5, 3, 1), 0, 0, 0), 3, -90, 0, -26)), soft=0)
    return P

def ksiazka(id='ksiazka'):
    """otwarta księga: karty jak liście, zakładka, koronkowy brzeg okładki"""
    P = Piece(id, symm=True, tol=.26)
    cov = sym('0,-14! 20,-26 60,-30 118,-20! 124,48! 66,38 24,42 0,56!')
    P.add(1, slace(cov.buffer(3.6), 11, 6.2, 1.4, 1.5))
    P.add(2, cov, soft=.2)
    pg = lambda d, e: sym('0,%f! 20,%f 58,%f %f,%f! %f,%f! 62,%f 22,%f 0,%f!' % (-8 - d, -22 - d, -27 - d, 112 - e, -18 - d, 116 - e, 38 - d, 30 - d, 34 - d, 46 - d))
    P.add(4, pg(0, 0), soft=.2); P.add(6, pg(5, 3), soft=.2)
    P1 = pg(10, 7); H = []
    for i in range(5):       # wiersze pisma: nacięcia z rozetką zamiast ryciny
        y = -19 + i * 8.6; f = lambda x, y=y: y - 8 * math.sin(min(1, x / 60) * PI / 2) + (x > 60) * (x - 60) * .10 + 6 * (x < 20) * (1 - x / 20) ** 2
        a, b = (12, 52) if i < 4 else (12, 38); H.append(both(ribbon([(x, f(x)) for x in np.linspace(a, b, 16)], 2.5)))
        if i in (0, 4): H.append(both(ribbon([(x, f(x)) for x in np.linspace(62, 100, 14)], 2.5)))
    P.add(6, cut(P1, *H), soft=.12)
    fx, fy = 81, -8.6; P.add(3, both(U(*around(8, lambda i: T(drop0(9.4, 5.6, 1.1), 0, 0, 0), 2.6, -90, fx, fy))), soft=.1); P.add(5, both(circ(fx, fy, 3)), soft=0)
    rb = Polygon([(-5.4, 30), (5.4, 30), (5.4, 78), (0, 71), (-5.4, 78)]); P.add(5, cut(rb, circ(0, 62, 1.6), circ(0, 55.4, 1.6)), soft=.2)
    return P

def sloj(id='sloj'):
    """słój z preparatem: szlif, korek, etykieta z gwiazdką; w środku płyn i miejsce na narząd (doklejany osobno)"""
    P = Piece(id, symm=True, tol=.26)
    jar = sym('0,-104! 42,-104! 44,-96 41,-88 48,-80 72,-68 80,-46 80,96 74,112 58,118 0,118!')
    lid = sym('0,-142! 16,-142 24,-134 20,-124 26,-119 54,-117! 56,-104! 0,-104!')
    P.add(1, slace(soft(U(jar, lid), 1).buffer(4), 11.4, 6.4, 1.5, 1.6))
    P.add(2, cut(lid, *[T(drop(10, 4, 1), x, -113, 90) for x in (-40, -26, -13, 0, 13, 26, 40)] if False else [circ(x, -111, 2) for x in range(-48, 49, 12)], T(drop0(9, 4, 1), 0, -136, 90), both(T(drop0(8, 3.4, 1), 6, -134, 60))), soft=.3)
    glass = cut(jar, jar.buffer(-6.4).intersection(box(-200, -84, 200, 200)))
    P.add(3, jar.buffer(-3), soft=.2)
    liq = jar.buffer(-6.4).intersection(Polygon([(-120, -58)] + [(x, -58 + 2.4 * math.cos(x / 13.4 * PI)) for x in np.linspace(-100, 100, 120)] + [(120, 200), (-120, 200)]))
    P.add(6, jar.buffer(-6.4), soft=.2); P.add(4, liq, soft=.2)
    n = []
    for i in range(12): n.append(both(T(drop(7, 2.8, 1), 76.4, -44 + i * 12, 180)))
    P.add(2, glass.difference(U(n)), soft=.3)
    return P

def etykieta(id='etykieta'):
    P = Piece(id, symm=True, tol=.26)
    g = Polygon([(-46, 0), (46, 0), (46, 34), (-46, 34)]); P.add(6, spinked(g, 6.6, 3.4), soft=.2)
    P.add(2, U(ribbon([(-26, 22.5), (26, 22.5)], 2.6), ribbon([(-15, 28), (15, 28)], 2.2), *around(8, lambda i: T(drop0(6, 3.4, 1), 0, 0, 0), 1.8, -90, 0, 10.6)), soft=0)
    return P

def pieces():
    return [rura(), pisanka_j(), pisanka_o(), ksiazka(), sloj(), etykieta()]
