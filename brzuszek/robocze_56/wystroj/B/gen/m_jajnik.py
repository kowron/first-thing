from wyc import *
from m_zoladek import twig

def jajnik(id='jajnik'):
    """jajnik i jajowód: pęcherzyki dojrzewające po obwodzie, pęcherzyk dojrzały, ciałko żółte; jajowód obejmuje jajnik strzępkami, jajo w drodze"""
    P = Piece(id, tol=.24)
    ov = shape('-82,28 -72,-2 -40,-22 0,-24 38,-14 62,10 66,38 48,64 12,78 -30,76 -66,58')
    tc = curve('-126,-22 -98,-34 -66,-58 -26,-80 20,-92 64,-88 98,-64 108,-32'); tw = lambda t: 15 + 17 * max(0, (t - .22) / .78) ** 1.4
    tube = ribbon(tc, tw, cap=False)
    fx, fy, fa = 107, -34, 104; fim, fsl = [], []
    for da, L in ((-92, 24), (-70, 31), (-48, 36), (-26, 40), (-4, 42), (18, 43), (40, 47), (62, 46), (84, 30)):
        a = fa + da; q = leaf(L, 13.5, .62); fim.append(T(q, fx, fy, a)); fsl.append(T(drop(L * .54, 3.4, 1), fx + L * .30 * math.cos(a * D), fy + L * .30 * math.sin(a * D), a))
    fim = U(fim, circ(fx, fy, 17))
    lig = ribbon(curve('-80,26 -104,14 -128,10'), lambda t: 12 - 2 * t)
    meso = Polygon(np.vstack([Path(tc).sub(Path(tc).L * .05, Path(tc).L * .93, 60), np.array([(84, 10), (50, 8), (0, -16), (-50, -10), (-84, 14), (-116, 6)])])).buffer(0)
    P.add(1, lace(soft(U(ov, tube, fim, lig, meso), 1.4).buffer(3.9), 11.2, 6.3, 1.4, 1.5, start=(20, -110)))
    # krezka jajowodu: koronka
    core = meso.buffer(-2).difference(U(tube.buffer(4), ov.buffer(5.4), fim.buffer(3))); tp = Path(tc); H = []
    for u in np.arange(.17, .84, .066):
        x, y, a = tp.at(tp.L * u); k = tw(u) / 2 + 5; b = a + 90; X, Y = x + k * math.cos(b * D), y + k * math.sin(b * D)
        L = min(38, ray(core, X, Y, b, 60) - 1.4)
        if L > 7: H.append(T(drop0(L, 8.2, 1.0), X, Y, b).intersection(core.buffer(-.4)))
    P.add(4, cut(U(meso, lig), *H, *[circ(-94 - i * 11, 17.6 - i * 3.0, 1.6) for i in range(3)]), soft=.3)
    # jajowód: fałdy
    wv = []
    for i in range(17):
        t = .04 + .86 * i / 16; x, y, a = tp.at(tp.L * t); w = tw(t); s = 1 if i % 2 else -1
        wv.append(T(drop(w * .62, 3.4, 1), x + math.cos((a + 90 * s) * D) * w * .36, y + math.sin((a + 90 * s) * D) * w * .36, a - 90 * s + 14 * s))
    P.add(3, cut(tube, *wv), soft=.2)
    P.add(5, cut(fim, *fsl, circ(fx, fy - 1, 7.4, 12)), soft=.2); P.add(1, circ(fx, fy - 1, 7), soft=0)
    # jajnik: biały papier (osłonka biaława), kora z pęcherzykami, rdzeń z naczyniami
    P.add(6, ov, soft=.2)
    P.add(2, ov.buffer(-4.4), soft=.2)
    med = shape('-74,30 -56,18 -28,14 4,18 26,30 22,44 -2,52 -32,50 -58,42')
    P.add(3, cut(med, twig(curve('-70,31 -48,32 -20,33 14,36'), 5, 14, 5.4, 3.6, (1, -1), 44, .12, .86, .5, .3)), soft=.25)
    # pęcherzyki: coraz większe zgodnie z ruchem wskazówek
    op = ring(ov.buffer(-14.5), (-68, 38)); fo5, fo1, fo6 = [], [], []
    sizes = [2.6, 3.0, 3.4, 4.0, 4.8, 5.8, 7.0, 8.6]; u = 8
    for r in sizes:
        x, y, a = op.at(u); fo6.append(circ(x, y, r + 1.9, 10)); fo5.append(circ(x, y, r, 10))
        fo1.append(circ(x + r * .18, y + r * .1, r * (.42 if r < 4.4 else .55), 8)); u += r * 2 + 6.4 + r * .5
    P.add(6, U(fo6), soft=0); P.add(5, U(fo5), soft=0); P.add(2, U(fo1), soft=0)
    # pęcherzyk dojrzały (Graafa)
    gx, gy = 38, 26
    P.add(5, cut(circ(gx, gy, 19.5, 20), *around(22, lambda i: circ(0, 0, 1.15, 6), 16.6, -90, gx, gy)), soft=0); P.add(6, circ(gx, gy, 13.4, 18), soft=0)
    P.add(5, circ(gx - 6.4, gy + 6, 6.6, 14), soft=0); P.add(6, circ(gx - 6.4, gy + 6, 4.4, 12), soft=0); P.add(2, circ(gx - 6.4, gy + 6, 2.2, 10), soft=0)
    # ciałko żółte
    lx, ly = -8, 63.5
    P.add(5, cut(U(circ(lx, ly, 8, 14), *around(9, lambda i: circ(0, 0, 3.6, 8), 8, -90, lx, ly)), T(star(9, 2.2, 5.4, -90), lx, ly)), soft=.2)
    # jajo w drodze do ujścia
    ex, ey = 78, 9
    P.add(5, U(circ(ex, ey, 7.4, 14), *around(12, lambda i: circ(0, 0, 1.9, 6), 8, -90, ex, ey)), soft=0); P.add(6, circ(ex, ey, 5.2, 12), soft=0); P.add(2, circ(ex + .6, ey, 2.4, 10), soft=0)
    return P

def pieces():
    return [jajnik()]
