from wyc import *
from m_zoladek import twig
from m_watroba import lobule

def zolc(id='zolc'):
    """drzewo żółciowe: przewody wewnątrzwątrobowe jak korona leluji, pęcherzyk ze sfałdowaną śluzówką, przewód pęcherzykowy z zastawką spiralną, przewód żółciowy wspólny do dwunastnicy"""
    P = Piece(id, tol=.24)
    crown = sym('0,-104 30,-116 62,-108 86,-86 98,-54 88,-26 58,-18 30,-26 14,-14 0,-10')
    gb = shape('-34,18 -22,24 -22,40 -34,64 -46,92 -66,104 -84,94 -88,72 -78,50 -58,32')
    trunk = curve('0,-40 1,-14 2,12 4,40 10,68 20,92'); cys = curve('2,14 -10,8 -18,16 -28,18 -34,24')
    duo = curve('70,30 52,34 42,46 42,68 44,96 56,112 78,116 96,108')
    dg = ribbon(duo, lambda t: 27 - 2 * t)
    P.add(1, lace(soft(U(crown, gb, ribbon(trunk, 13), ribbon(cys, 12), dg), 1.5).buffer(3.8), 11, 6.2, 1.4, 1.5, start=(0, -110)))
    # miąższ wątroby jako korona drzewa
    B = [('0,-44 14,-56 30,-66 46,-84 52,-100', 7.4, 2), ('0,-44 -14,-56 -30,-66 -46,-84 -52,-100', 7.4, 2), ('30,-66 52,-66 72,-56 84,-42', 4.6, 1.8), ('-30,-66 -52,-66 -72,-56 -84,-42', 4.6, 1.8), ('16,-58 18,-78 14,-96', 4, 1.8), ('-16,-58 -18,-78 -14,-96', 4, 1.8), ('50,-66 66,-78 80,-82', 3.2, 1.6), ('-50,-66 -66,-78 -80,-82', 3.2, 1.6), ('22,-61 42,-48 54,-32', 3.6, 1.6), ('-22,-61 -42,-48 -54,-32', 3.6, 1.6)]
    tree = U([ribbon(curve(c), lambda t, a=a, b=b: a + (b - a) * t) for c, a, b in B])
    ls = [(52, -100, -80), (84, -42, 40), (14, -98, -95), (80, -82, -10), (54, -32, 55)]
    lv = U(*[T(leaf(10.5, 5.6, .5), x, y, a) for x, y, a in ls]); extra = U(*[T(leaf(9, 4.4, .5), x, y, a) for x, y, a in ((38, -75, -5), (39, -75, -105), (64, -61.5, -60), (62, -62.5, 80), (17.5, -77, -45), (17.5, -77, 215), (45, -45, 110), (33, -54, -5))])
    lob = [lo for x, y, r in ((31, -97, 7), (66, -95, 6), (88, -62, 6), (66, -45, 6.4), (31, -38, 6), (0, -80, 6.4), (0, -101, 0)) if r for lo in ([T(lobule(r), x, y), T(lobule(r), -x, y)] if x else [T(lobule(r), x, y)])]
    P.add(2, cut(crown, *lob, tree.buffer(1.5), both(lv, extra).buffer(1.3)), soft=.25)
    # dwunastnica z fałdami okrężnymi i brodawką
    dp = Path(duo); K = []
    for i in range(17):
        x, y, a = dp.at(4 + i * 9.2)
        if 4 + i * 9.2 > dp.L - 3: break
        for sd in (1, -1): K.append(T(drop(9.8, 2.9, 1), x + math.cos((a + 90 * sd) * D) * 12.2, y + math.sin((a + 90 * sd) * D) * 12.2, a - 90 * sd))
    P.add(3, cut(dg, *K), soft=.25)
    # pęcherzyk: siatka fałdów śluzówki
    inn = gb.buffer(-4.6); H = []; R = random.Random(4)
    for r in range(9):
        for c in range(7):
            x = -92 + c * 11.4 + (5.7 if r % 2 else 0); y = 28 + r * 9.8
            g = ell(x, y, 4.1, 3.5, 0).intersection(inn)
            if g.area > 24: H.append(g)
    P.add(4, cut(gb, *H), soft=.4)
    # drogi żółciowe: jasny papier
    tr = U(tree, both(lv, extra), ribbon(trunk, lambda t: 9.6 - .8 * t + 1.6 * math.sin(PI * t)), ribbon(cys, lambda t: 6.8 + 1.2 * math.sin(t * PI * 7)), circ(20.5, 93, 5.4), ribbon(curve('20,92 28,97 34,99'), 6))
    P.add(5, cut(tr, *[T(AF.translate(almond(9.6, 2.5), -4.8, 0), *Path(trunk).at(16 + i * 14.2)) for i in range(8)], circ(0, -45, 2)), soft=.35)
    P.add(6, cut(circ(35, 99, 5.6, 12), circ(35, 99, 2)), soft=0)
    return P

def pieces():
    return [zolc()]
