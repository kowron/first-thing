from wyc import *

def zab(id='zab'):
    """ząb trzonowy na przekroju: szkliwo, zębina z kanalikami, komora z kanałami, ozębna jak grzebyk, dziąsło, kość zębodołu"""
    P = Piece(id, symm=True, tol=.22)
    crown = sym('0,-70 9,-74 22,-90 37,-92 52,-76 60,-50 60,-24 51,-2! 45,12 47,44 43,84 33,116 24,124 17,112 15,80 11,54 0,42')
    dent = sym('0,-52 10,-57 24,-70 36,-69 45,-52 49.5,-28 48.5,-2! 45,12 47,44 43,84 33,116 24,124 17,112 15,80 11,54 0,42')
    gum = sym('0,0! 40,0! 53,-13 64,-14 77,2 82,22! 60,28 40,28! 0,28!')
    bone = sym('0,24! 40,20! 62,14 82,18! 85,52 80,96 62,130 34,145 12,148 0,148')
    sil = U(crown, bone, gum.difference(box(-40, -20, 40, 40)))
    P.add(1, slace(soft(sil, .8).buffer(3.8), 11.2, 6.3, 1.4, 1.5))
    # kość: beleczki – owalne okienka
    root = crown.intersection(box(-70, -2, 70, 200)); sock = root.buffer(6.2)
    holes = []
    R = [(66, 37, 7.2, 5.2, 20), (73, 57, 6, 7, 0), (60, 58, 5.2, 7.4, 8), (71, 79, 6, 7.2, 10), (57.5, 82, 4.4, 7.6, 6), (62, 102, 6.4, 6.2, 30), (48.5, 107, 4, 6.2, 30), (47, 124, 7.4, 5, -30), (28, 137, 8, 4.6, -10), (9.5, 139, 7.4, 4.6, 0), (5.2, 92, 3.4, 9, 0), (5.4, 118, 4, 8.6, 0), (12, 128, 0, 0, 0)]
    for x, y, rx, ry, a in R:
        if rx: holes.append(ell(x, y, rx, ry, a))
    bn = bone.difference(sock)
    P.add(2, cut(bn, both(*[h.intersection(bn.buffer(-1.8)) for h in holes])), soft=.5)
    # ozębna: włókna między cementem a kością
    rr = halfring(root.buffer(3.1)); fib = []
    n = 44
    for i in range(n):
        x, y, a = rr.at(rr.L * (i + .5) / n)
        if y < 16 : continue
        fib.append(T(AF.translate(almond(5.4, 1.5), -2.7, 0), x, y, a - 90 + 18))
    P.add(5, both(*fib), soft=0)
    # dziąsło
    gl = gum.difference(box(-41, -40, 41, 60)); gs = []
    for i in range(5): gs.append(T(drop(12 - abs(i - 2) * 1.2, 3.2, 1), 47.5 + i * 7, 3 + abs(i - 2.2) * 2.2 + (i == 4) * 2, 90))
    P.add(3, both(cut(gl, *gs)), soft=.3)
    # szkliwo (biały papier) z prążkami Retziusa
    en = crown.intersection(box(-70, -120, 70, 0)).difference(dent.buffer(.2)); er = halfring(U(dent.buffer(5.6)).intersection(box(-90, -120, 90, -2))); es = []
    for i in range(13):
        t = .025 + i * .0555; x, y, a = er.at(er.L * t)
        if y > -8 and x < 40: continue
        es.append(T(AF.translate(almond(8.4, 2.1), -4.2, 0), x, y, a))
    P.add(6, cut(en, both(*es).intersection(crown.buffer(-2.4))), soft=.2)
    # zębina: kanaliki zębinowe
    pulp = sym('0,-24 7,-30 18,-45 23,-44 25,-28 23,-8 21,14 26,44 30,80 27.5,112 24.6,113 21,80 14,44 7,20 0,14')
    dn = halfring(dent.buffer(-4.6)); tb = []
    m = 41
    for i in range(m):
        t = (i + .5) / m; x, y, a = dn.at(dn.L * t)
        L = min(9.6, max(0, pulp.distance(Point(x, y)) - 2.6))
        if L > 3.2: tb.append(T(drop(L, 2.0, 1), x, y, a + 90))
    P.add(4, cut(dent, pulp.buffer(1.4), both(*tb)), soft=.15)
    # miazga: gałązka naczyń
    lf = [ribbon(curve('0,8 6,-6 15,-22 19.6,-36'), lambda t: 2.8 - 1.4 * t), ribbon(curve('8,-1 18,16 24,44 27,78 26,104'), lambda t: 2.8 - 1.8 * t), T(leaf(9.5, 4, .5), 6, -6, -78), T(leaf(9, 4, .5), 12, -17, -10), T(leaf(8.6, 3.6, .5), 11.6, 3, 150)]
    P.add(5, cut(pulp, both(*lf).intersection(pulp.buffer(-1.3)), circ(0, -14, 1.9)), soft=.15)
    return P


def pieces():
    return [zab()]
