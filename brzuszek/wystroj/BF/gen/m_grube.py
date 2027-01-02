from wyc import *
from m_zoladek import twig

def haustra(c, step, W, k=.60):
    """wypuklenia okrężnicy: rząd zachodzących na siebie poduszek wzdłuż krzywej"""
    p = Path(c); n = max(2, round(p.L / step)); s = p.L / n; G = []; f = W if callable(W) else (lambda t: W)
    for i in range(n):
        x, y, a = p.at(s * (i + .5), 5); G.append(ell(x, y, s * k, f((i + .5) / n) / 2, a))
    return U(G, ribbon(c, lambda t: f(t) * .74, cap=False)), p, n, s

def grube(id='grube'):
    """jelito grube jako rama: jelito ślepe z wyrostkiem (dla patrzącego z lewej), zagięcia, esica, odbytnica; taśma, wypuklenia, przyczepki sieciowe"""
    P = Piece(id, tol=.24)
    c = curve('-84,78 -88,50 -90,14 -87,-26 -78,-58 -52,-66 -20,-52 14,-50 48,-66 78,-88 95,-72 98,-36 96,6 92,44 78,70 50,80 26,70 8,78 0,98')
    W = lambda t: 35 - 9 * t
    g, p, n, s = haustra(c, 21, W)
    cec = ell(-83, 86, 21, 19, 0); g = U(g, cec)
    app = ribbon(curve('-78,100 -68,116 -50,118 -44,106 -54,100'), lambda t: 9.5 - 2 * t)      # wyrostek robaczkowy
    ile = ribbon(curve('-64,68 -46,62 -30,68'), 13)                                              # koniec jelita krętego
    rec = shape('-15,92! -17,108 -13,124 -8,138! 0,140.5 8,138! 13,124 17,108 15,92! 0,88')
    P.add(1, lace(soft(U(g, app, ile, rec), 1.6).buffer(3.8), 11, 6.2, 1.4, 1.5, start=(0, -60)))
    # przyczepki sieciowe: listki na zewnętrznym brzegu
    P.add(3, cut(ile, *[T(AF.translate(almond(8.6, 2.2), -4.3, 0), -53 + i * 9, 64.4 - 1.4 * (i == 1), 90 + (i - 1) * 12) for i in range(3)]), soft=.2)
    P.add(5, cut(app, *[circ(x, y, 1.3) for x, y in ((-75, 106), (-68, 114), (-58, 117.6), (-49, 115))]), soft=.2)
    H = []
    for i in range(1, n):     # fałdy półksiężycowate – na przemian z obu stron
        x, y, a = p.at(s * i, 5); w = W(i / n) / 2 * .80
        for sd in (1, -1):
            L = w * (.86 if (i % 2) == (sd > 0) else .55); b = a + 90 * sd
            H.append(T(drop0(L, 3.3, 1), x + math.cos(b * D) * (w - L + 1.6), y + math.sin(b * D) * (w - L + 1.6), b))
    P.add(2, cut(g, *H, *[T(drop0(9, 3, 1), -83 + 12 * math.cos(b * D), 88 + 11 * math.sin(b * D), b) for b in (60, 95, 130, 165)]), soft=.25)
    P.add(3, cut(rec, *[T(drop(26, 3.6, 1), x, 102 + abs(x) * .3, 90 - x * .9) for x in (-7.6, 0, 7.6)]), soft=.2)
    # taśma wolna: wstążka ze ściegiem
    tp = Path(c); th = [T(AF.translate(almond(8, 2.1), -4, 0), *tp.at(10 + i * 14.2, 4)) for i in range(int((tp.L - 16) / 14.2) + 1)]
    P.add(5, cut(ribbon(p.sub(4, p.L - 3, 160), lambda t: 6.8 - 1.4 * t), *th), soft=.2)
    # kwiat pośrodku: zakończenie tętnic krezkowych
    return P

def pieces():
    return [grube()]
