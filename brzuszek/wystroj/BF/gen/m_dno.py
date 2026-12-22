from wyc import *

def dno(id='dno'):
    """dno miednicy od dołu: romb między spojeniem, guzami kulszowymi i kością guziczną; dźwigacz odbytu jak skrzydła, mięsień poprzeczny, opuszkowo-gąbczasty, kulszowo-jamisty, zwieracz odbytu"""
    P = Piece(id, symm=True, tol=.24)
    R = sym('0,-112! 14,-108 52,-62 92,-14 104,2! 96,18 58,68 22,108 0,118!')
    P.add(1, slace(R.buffer(4.4), 11.4, 6.4, 1.5, 1.6))
    # rama: gałęzie kości i więzadła krzyżowo-guzowe
    inn = sym('0,-88! 8,-84 42,-46 76,-4! 44,44 14,84 0,92!')
    H = []
    e1 = Path(curve('9,-99.5 44,-57 84,-9')); e2 = Path(curve('84,19 50,61 12,103'))
    for i in range(12): H.append(T(AF.translate(almond(8.6, 3), -4.3, 0), *e1.at(4 + i * 10.4)))
    for i in range(11): H.append(T(AF.translate(almond(8.6, 3), -4.3, 0), *e2.at(4 + i * 10.4)))
    P.add(2, cut(R, inn, both(*H)), soft=.2)
    P.add(5, both(cut(U(circ(91, 3, 11, 14), *around(9, lambda i: circ(0, 0, 3.6, 8), 10.4, -90, 91, 3)), *around(6, lambda i: T(drop0(5, 2.6, 1), 0, 0, 0), 3.2, -90, 91, 3))), soft=.2)
    P.add(6, U(sym('0,-107 9,-103 12,-95 7,-88 0,-86'), sym('0,86 8,90 9,99 5,108 0,111')), soft=.2)
    P.add(1, U(both(*[circ(4.6, y, 1.1) for y in (-100, -93)]), circ(0, -96.5, 1.3), circ(0, 95, 1.4), circ(0, 102, 1.2)), soft=0)
    # dźwigacz odbytu: wachlarz włókien do odbytu
    lev = shape('3,4! 34,-2 72,0! 44,40 14,82 3,88!'); F = []
    for i in range(8):
        t = i / 7; q = Path(curve('66,1 44,37 17,77 6,88')); x, y, a = q.at(q.L * (.03 + .94 * t)); d = math.hypot(x, y - 40); b = math.degrees(math.atan2(y - 40, x)); r0 = 25
        if d - r0 > 9: F.append(T(drop(d - r0 - 3.4, min(4.6 + 2.6 * math.sin(PI * t), 7), 1), r0 * math.cos(b * D), 40 + r0 * math.sin(b * D), b))
    P.add(3, both(cut(lev, *F)), soft=.25)
    # przepona moczowo-płciowa
    ug = sym('0,-84! 8,-80 40,-44 72,-3! 40,-5 0,-3!')
    P.add(4, cut(ug, both(*[circ(x, y, 1.35) for x, y in ((14, -66), (22, -56), (31, -45), (40, -34), (49, -23), (22, -44), (31, -33), (40, -22), (31, -21))])), soft=.2)
    # mięsień kulszowo-jamisty (wzdłuż ramy) i opuszkowo-gąbczasty
    ic = ribbon(curve('10,-73 34,-45 62,-10'), lambda t: 6 + 6 * math.sin(PI * t * .92)); P.add(3, both(cut(ic, *[T(AF.translate(almond(10, 2.8), -5, 0), *Path(curve('10,-73 34,-45 62,-10')).at(9 + i * 13)) for i in range(6)])), soft=.2)
    bs = shape('2.6,-62! 9,-52 16,-34 16,-14 8,0 2.6,2!'); P.add(2, both(cut(bs, *[T(drop(10 - abs(i - 2) * .9, 2.8, 1), 4.6, -47 + i * 10.4, 20) for i in range(5)])), soft=.2)
    # poprzeczny powierzchowny krocza
    tr = shape('0,-1.4! 30,-7 66,-7.4! 68,4! 30,4.4 0,7.4!'); P.add(5, U(both(cut(tr, *[T(AF.translate(almond(11, 2.8), -5.5, 0), 15 + i * 13, .4 - i * .4, -2) for i in range(4)]))), soft=.3)
    P.add(6, cut(circ(0, 2.8, 6.4, 14), T(star(6, 1.6, 4), 0, 2.8)), soft=0)
    # zwieracz zewnętrzny odbytu: koncentryczne kręgi
    P.add(2, cut(ell(0, 40, 20.4, 23.6), *around(18, lambda i: T(drop0(6.4, 2.4, 1), 0, 0, 0), 0, -90)) if False else ell(0, 40, 20.4, 23.6), soft=0)
    P.add(3, cut(ell(0, 40, 17.4, 20.4), *[T(drop0(6.6, 2.7, 1), 10.2 * math.cos(a * D), 40 + 12.4 * math.sin(a * D), a) for a in range(-80, 280, 20)]), soft=0)
    P.add(5, U(ell(0, 40, 8.6, 10.2)), soft=0); P.add(1, T(star(8, 2.0, 6.0, -90, .5), 0, 40), soft=0)
    return P

def pieces():
    return [dno()]
