from wyc import *

def przekroj(id='przekroj', smirk=False):
    """przekrój poprzeczny prącia jak gwiozda: dwa ciała jamiste z tętnicami głębokimi, przegroda grzebieniasta, ciało gąbczaste z cewką, żyła, tętnice i nerwy grzbietowe
    smirk – wersja z przymrużeniem oka (Wiaderko z 😏): cewka układa się w półuśmiech"""
    P = Piece(id, symm=not smirk, tol=.22)
    S = sym('0,-98 30,-96 62,-82 86,-54 96,-18 92,22 76,58 48,86 20,99 0,101')
    P.add(1, slace(S.buffer(4), 11.2, 6.3, 1.5, 1.6))
    r1 = halfring(S.buffer(-4.4)); H = [T(drop(6.6, 2.4, 1), *r1.at(r1.L * (i + .5) / 40)[:2], r1.at(r1.L * (i + .5) / 40)[2] + 90) for i in range(40)]
    P.add(2, cut(S, both(*H)), soft=.15)                                            # skóra i błona kurczliwa
    P.add(4, S.buffer(-14), soft=.1)                                                 # powięź
    # pęczek grzbietowy: żyła, tętnice, nerwy
    P.add(1, U(ell(0, -71.5, 6.8, 5.4), both(circ(14.5, -69, 4.4, 10), circ(26, -64.5, 3.1, 10), circ(34.5, -59.5, 2.2, 8))), soft=0)
    P.add(5, U(ell(0, -71.5, 4.2, 3.0), both(circ(14.5, -69, 2.4, 10))), soft=0); P.add(6, both(circ(26, -64.5, 1.6), circ(34.5, -59.5, 1.1)), soft=0)
    # osłonka biaława ciał jamistych i gąbczastego
    cc = shape('0.8,-58! 16,-60 40,-54 62,-34 70,-6 60,20 38,30 20,24 8,8 0.8,-4!')
    sp = sym('0,8 14,14 32,30 38,50 28,70 12,79 0,80.5')
    P.add(6, U(both(cc.buffer(4.4)), Polygon([(-3, -56), (3, -56), (3, 0), (-3, 0)])), soft=.8)
    P.add(6, sp.buffer(3.0), soft=.3)
    # ciała jamiste: gąbka z beleczkami – krople ułożone promieniście wokół tętnicy głębokiej
    ax, ay = 33, -17
    cin = cc.difference(box(-2, -62, 3.6, 4))
    holes = []
    for r, n, L, w in ((14.6, 11, 9, 5.2), (27, 17, 10, 6), (39, 26, 9, 5.4)):
        for i in range(n):
            a = 360 * (i + (.5 if r > 20 else 0)) / n; g = T(drop(L, w, 1.1), ax + r * math.cos(a * D), ay + r * math.sin(a * D), a).intersection(cin.buffer(-3))
            if g.area > 12: holes.append(g)
    P.add(3, both(cut(cin, *holes, circ(ax, ay, 9.8, 16))), soft=.3)
    # przegroda: grzebień
    P.add(3, U(*[box(-3.4, -52 + i * 5.4, 3.4, -49.6 + i * 5.4) for i in range(9)]).buffer(.4), soft=0)
    # tętnica głęboka: oko
    P.add(5, both(cut(circ(ax, ay, 8.4, 16), circ(ax, ay, 4.2, 12))), soft=0)
    P.add(1, both(circ(ax, ay, 2.5, 10)), soft=0)
    # ciało gąbczaste i cewka
    H = []
    for r, n, L, w in ((21, 15, 9, 4.8), (31, 0, 7, 4)):
        for i in range(n):
            a = 360 * i / n + 90; X, Y = 27 / 21 * math.cos(a * D) * r * .86, 46 + math.sin(a * D) * r * .92
            g = T(drop(L, w, 1.1), X, Y, a).intersection(sp.buffer(-2.6))
            if g.area > 10: H.append(g)
    um = shape('-15,44.6! -6,47.4 6,46.6 16,40.6! 9,50.4 -2,53 -11,50.6') if smirk else sym('0,45.4 8,44.6 16,42.6! 10,49 4,51.4 0,52')
    P.add(5, cut(sp, *H, um.buffer(4.6)), soft=.3)
    P.add(2, um.buffer(4.0), soft=.3); P.add(7, um, soft=0)
    return P

def mina(id='mina'):
    """półuśmiech do przekroju (scena „Wiaderko z 😏”): cewka moczowa krzywi się w uśmiech, powieki w pół oka, spojrzenie w bok"""
    P = Piece(id, tol=.2); ax, ay = 33, -17
    P.add(5, ell(0, 48.6, 23.4, 11.5), soft=0)
    um = shape('-15.5,45.4! -8,49.6 2,50 11,46 19.5,37.4! 16.6,47.4 8,54.6 -2,56.4 -11,52.6')
    P.add(2, um.buffer(4.0), soft=.3); P.add(7, um, soft=0)
    P.add(2, ribbon(curve('19,33.6 23.6,35.6 24.8,40.4'), 2.1), soft=0)
    E = []; L = []; Q = []; B = []
    for s in (-1, 1):
        x = s * ax; E.append(circ(x, ay, 9.2, 16)); Q.append(circ(x + 3.5, ay + 1.6, 4.1, 12))
        L.append(circ(x, ay, 10.2, 16).intersection(box(x - 20, ay - 20, x + 20, ay - 1.7 + (0 if s > 0 else .9))))
        B.append(ribbon(curve('%f,%f %f,%f %f,%f' % (x - 11, ay - 15.6 - (5 if s > 0 else 0), x, ay - 20.4 - (6.4 if s > 0 else 0), x + 11, ay - 15.6 - (4 if s > 0 else 0))), lambda t: 1.4 + 3.6 * math.sin(PI * t)))
    P.add(6, U(E), soft=0); P.add(7, U(Q), soft=0); P.add(6, U(*[circ(s * ax + 4.7, ay + .6, 1.1, 6) for s in (-1, 1)]), soft=0); P.add(3, U(L), soft=0); P.add(2, U(B), soft=.2)
    return P

def pieces():
    return [przekroj(), mina()]
