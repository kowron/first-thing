from wyc import *
from m_zoladek import twig
from m_grube import haustra

def siec(id='siec'):
    """otrzewna: sieć większa jak koronkowa zapaska zwisająca z okrężnicy poprzecznej; oczka sieci, naczynia, falbanka u dołu"""
    P = Piece(id, symm=True, tol=.24)
    top = curve('-84,-60 -56,-48 -28,-41 0,-39 28,-41 56,-48 84,-60')
    A = sym('0,-42! 40,-44 76,-56! 82,-14 91,34 100,82 104,104! 0,112!'); A = U(A.intersection(box(-200, -100, 200, 96)), *[circ(x, 96 + (1 - abs(x) / 90) * 5, 14.2, 12) for x in (-90, -64.5, -38.7, -12.9, 12.9, 38.7, 64.5, 90)])
    P.add(1, slace(soft(U(A, ribbon(top, 34)), 1).buffer(4), 11.2, 6.3, 1.4, 1.5))
    # sieć: romby malejące ku brzegom, w węzłach dziurki
    H = []; dx, dy = 17.6, 21.5
    inn = A.buffer(-9).intersection(box(-200, -100, 200, 84))
    for r in range(-3, 14):
        for c in range(-7, 8):
            x = c * dx + (dx / 2 if r % 2 else 0); y = -34 + r * dy / 2 + 6
            k = 1 - .16 * abs(x) / 90
            g = Polygon([(x - dx * .36 * k, y), (x, y - dy * .36 * k), (x + dx * .36 * k, y), (x, y + dy * .36 * k)]).buffer(-.6).buffer(1.1, quad_segs=3)
            if inn.contains(g) and abs(x) > 3: H.append(g)
            elif inn.contains(g): H.append(g)
    keep = H
    P.add(4, cut(A.buffer(-.6), *keep), soft=.25)
    # falbanka u dołu: osiem płatków z tulipanem w środku
    hem = A.difference(sym('0,-90! 140,-90! 140,84! 0,89!')); fr = []
    for x in (12.9, 38.7, 64.5, 90):
        y = 96 + (1 - x / 90) * 5; fr += [T(drop0(13, 6, 1.1), x, y - 5.4, 90), T(drop0(9, 3.6, 1), x - 5, y - 1.4, 118), T(drop0(9, 3.6, 1), x + 5, y - 1.4, 62)]
    fr += [circ(x, 90 + (1 - x / 90) * 4, 1.8) for x in (25.8, 51.6, 77.2)] + [circ(0, 95, 1.8)]
    P.add(3, cut(hem, both(*fr)), soft=.4)
    # naczynia żołądkowo-sieciowe: gałązki
    st = [twig(curve('0,-30 0,0 0,34 0,70'), 6, 13, 6, 3.4, (1, -1), 42, .12, .92, .5, .35)]
    st += [both(twig(curve('42,-36 46,-8 50,24 56,56'), 5, 11, 5.4, 3, (1, -1), 42, .14, .9, .5, .3))]
    P.add(2, U(st), soft=.2)
    # okrężnica poprzeczna
    g, p, n, s = haustra(top, 19.5, 33); K = []
    for i in range(1, n):
        x, y, a = p.at(s * i, 5)
        for sd in (1, -1): K.append(T(drop0(12, 3.4, 1), x + math.cos((a + 90 * sd) * D) * 3.4, y + math.sin((a + 90 * sd) * D) * 3.4, a + 90 * sd))
    P.add(2, cut(g, *K), soft=.25)
    tp = Path(top); P.add(5, cut(ribbon(top, 7.4), *[T(AF.translate(almond(8.4, 2.3), -4.2, 0), *tp.at(tp.L * (i + .5) / 13)) for i in range(13)]), soft=.2)
    return P

def pieces():
    return [siec()]
