from wyc import *
from m_zoladek import twig

def meander_fan(R, A, n, a0, a1, w, cx=0, cy=0, k=1):
    """jelito ułożone w falbanę wokół krezki: krzywa r = R + A sin"""
    P = []; m = n * 40
    for i in range(m + 1):
        t = i / m; a = a0 + (a1 - a0) * t; ph = n * 2 * PI * t
        # zaokrąglone zakręty: składowa styczna przesunięta w fazie
        r = R - A * math.cos(ph); aa = a + (a1 - a0) / n * .155 * math.sin(2 * ph) * k
        P.append((cx + r * math.cos(aa * D), cy + r * math.sin(aa * D)))
    return np.array(P)

def cienkie(id='cienkie'):
    """jelito cienkie jako falbana na wachlarzu krezki: korzeń krezki, arkady tętnicze, tętnice proste; „krezka” = kryza"""
    P = Piece(id, symm=True, tol=.24)
    cx, cy = 0, -62; n = 11; a0, a1 = -26, 206
    mid = meander_fan(124, 20, n, a0, a1, 14, cx, cy, .62)
    # symetria: połowa z odbicia
    gut = ribbon(mid, 13.4, cap=True); gut = U(gut.intersection(box(0, -400, 400, 400)).buffer(.05), mir(gut.intersection(box(0, -400, 400, 400)).buffer(.05)))
    fan = Polygon([(cx, cy - 26)] + [(cx + 116 * math.cos(a * D), cy + 116 * math.sin(a * D)) for a in np.linspace(a0 - 2, a1 + 2, 90)]).buffer(0)
    P.add(1, slace(soft(U(gut, fan), 2.5).buffer(3.8), 11.2, 6.3, 1.4, 1.5))
    # krezka: jasna koronka z arkadami
    f2 = fan.buffer(-1.5); H = []
    def cells(r0, r1, m, shp, off=.5):
        st = (a1 - a0) / m
        for i in range(m):
            a = a0 + st * (i + off)
            if a > a1 - st * .3: continue
            H.append(shp(cx, cy, a, r0, r1, st))
    # tętnice proste: krople przy jelicie
    cells(80, 99, 44, lambda x, y, a, r0, r1, st: T(drop(r1 - r0, min(4.4, 2 * PI * r1 * st / 360 - 2.0), 1), x + r0 * math.cos(a * D), y + r0 * math.sin(a * D), a))
    # arkady: trzy piętra okienek łukowych
    def arch(x, y, a, r0, r1, st, m=2.4):
        P_ = []
        h0 = 2 * PI * r0 * st / 720 - m / 2; h1 = 2 * PI * r1 * st / 720 - m / 2
        g = shape('%f,%f! %f,%f %f,%f! %f,%f %f,0 %f,%f' % (r0, h0, r0 + .8, 0, r0, -h0, (r0 + r1 * 1.4) / 2.4, -h1 * .92, r1, (r0 + r1 * 1.4) / 2.4, h1 * .92), .6)
        return T(g, x, y, a)
    cells(61, 76, 22, arch); cells(44, 57.5, 16, arch); cells(27, 40.5, 11, arch)
    P.add(4, cut(f2, *H), soft=.25)
    # korzeń krezki: kwiat
    P.add(2, U(circ(cx, cy, 21, 20), *around(14, lambda i: circ(0, 0, 3.2, 6), 21, -90 + 90 / 7, cx, cy)), soft=.1)
    P.add(5, cut(circ(cx, cy, 16.5, 18), *around(8, lambda i: T(drop0(8.8, 4.4, 1.1), 0, 0, 0), 5, -90, cx, cy), circ(cx, cy, 2.2)), soft=.1)
    # jelito z fałdami okrężnymi
    p = Path(mid); K = []; m = int(p.L / 7.2)
    for i in range(m):
        x, y, a = p.at(p.L * (i + .5) / m); s = 1 if i % 2 else -1
        if x > 1.5: K.append(T(drop(8, 2.4, 1), x + math.cos((a + 90 * s) * D) * 6.4, y + math.sin((a + 90 * s) * D) * 6.4, a - 90 * s))
    P.add(2, cut(gut, both(*K)), soft=.2)
    return P

def pieces():
    return [cienkie()]
