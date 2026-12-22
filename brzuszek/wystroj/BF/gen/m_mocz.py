from wyc import *
from m_zoladek import twig
from m_nerka import nerka

def moczowody(id='moczowody', kid=(74, -92)):
    """drogi moczowe: moczowody z trzema zwężeniami, pęcherz na przekroju z trójkątem, cewka; nerki doklejane osobno (nerka L/P)"""
    P = Piece(id, symm=True, tol=.24)
    uc = curve('%f,%f 27,-70 25,-36 34,-2 47,26 44,48 27,64' % (kid[0] - 37, kid[1] + 6))
    uw = lambda t: np.interp(t, [0, .10, .17, .34, .52, .58, .66, .84, .93, 1], [12, 8.5, 5.4, 9.4, 8.6, 5.4, 9.2, 8.6, 5.0, 4.6])
    ur = ribbon(uc, uw)
    B = sym('0,28 24,30 48,40 62,60 62,84 48,106 28,122 13,132 9.5,146 10,164! 0,166')
    lv = [T(leaf(17, 7.4, .5), *Path(uc).at(Path(uc).L * t)[:2], Path(uc).at(Path(uc).L * t)[2] + s) for t, s in ((.27, -50), (.43, -48), (.72, -52), (.27, 52), (.44, 50))]
    P.add(1, slace(soft(U(both(ur.buffer(1.2), *lv), B), 1.6).buffer(3.8), 11, 6.2, 1.4, 1.5))
    P.add(3, both(*[cut(l, *[]) for l in lv]), soft=.3)
    # pęcherz: mięsień wypieracz z falą włókien
    lum = sym('0,42 20,43.5 38,51 48,66 47,82 36,98 20,111 7,119 4,126 3.4,150 3.6,164.5! 0,165')
    M = []
    r1, r2 = halfring(B.buffer(-4.2)), halfring(B.buffer(-9.6))
    for i in range(17):
        x, y, a = r1.at(5 + i * 10.4)
        if y < 128: M.append(T(AF.translate(almond(9.4, 2.5), -4.7, 0), x, y, a + (16 if i % 2 else -16)))
    for i in range(14):
        x, y, a = r2.at(9 + i * 10.4)
        if y < 104: M.append(T(AF.translate(almond(9, 2.3), -4.5, 0), x, y, a + (-16 if i % 2 else 16)))
    P.add(2, cut(B, lum, both(*M)), soft=.2)
    # mocz: żółty papier z falą
    wave = Polygon([(-60, 62)] + [(x, 62 + 2.6 * math.cos(x / 60 * PI * 6)) for x in np.linspace(-60, 60, 90)] + [(60, 180), (-60, 180)])
    P.add(4, lum.buffer(.6), soft=0)
    P.add(5, lum.buffer(-1.2).intersection(wave), soft=.2)
    # trójkąt pęcherza: tulipan
    tri_ = sym('0,72.5 12,74 27,71! 20,86 10,102 4,114 0,120!'); 
    P.add(3, cut(tri_, T(drop0(26, 7, 1.05), 0, 85, 90), both(T(drop0(17, 4.6, 1), 6.6, 82, 74), T(drop0(9.5, 3.4, 1), 14.6, 79, 62)), circ(0, 78.6, 1.7)), soft=.25)
    P.add(1, both(ell(26.6, 72.4, 3.8, 2.2, -24)), soft=0)
    P.add(5, both(cut(ur, *[T(AF.translate(almond(7.6, 2.4), -3.8, 0), *Path(uc).at(Path(uc).L * t)) for t in (.245, .33, .41, .49, .68, .76, .84)])), soft=.2)
    P.meta = {'use': [['nerka', kid[0], kid[1], 1, 0.62], ['nerka', -kid[0], kid[1], -1, 0.62]]}
    return P

def nadnercze(id='nadnercze'):
    P = Piece(id, tol=.24)
    return P

def pieces():
    return [moczowody(), nerka()]
