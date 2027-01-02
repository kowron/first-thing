"""świat „Układ moczowy”: pęcherz jako wazon (moczowody = ucha), nefron jako kwiat na cewce zbiorczej"""
import os, sys
sys.path.insert(0, os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../../../gen'))
import stary
from wyc import *

B_ = '0,-92! 5,-74 20,-62 46,-54 68,-36 76,-8 70,22 52,48 31,67 16,84 11,104 10.5,126! 0,128!'

def pecherz_t(id='pecherz_t'):
    """spód cebulki: ciemny papier z koronką i jasne tło pod wycięciami"""
    P = Piece(id, symm=True, tol=.26)
    B = sym(B_)
    P.add(1, slace(soft(B, 1.2).buffer(3.8), 11, 6.2, 1.4, 1.5))
    P.add(4, B.buffer(-5).intersection(box(-100, -100, 100, 78)), soft=.2)
    return P

def pecherz(id='pecherz'):
    """pęcherz w przekroju czołowym, jak przecięta cebulka: ściana (wypieracz) w trzech warstwach nacięć, w środku światło z moczem, którego poziom
    rośnie z postępem, na dnie trójkąt pęcherza zbiegający się ku ujściu cewki"""
    P = Piece(id, symm=True, tol=.24)
    B = sym(B_); L_ = B.buffer(-16.5).intersection(box(-100, -100, 100, 66)); L_ = max(L_.geoms, key=lambda g: g.area) if L_.geom_type != 'Polygon' else L_
    lum = soft(U(L_, sym('0,38! 26,38! 15,53 7.4,63 3.4,76! 0,77!')), 2.4)
    H = []
    for d, st, l, w, a0 in ((4.6, 10.2, 6.6, 2.3, 5), (10.8, 9.0, 5.2, 1.9, 9.4)):
        r = halfring(B.buffer(-d)); u = a0 + 10
        while u < r.L:
            x, y, a = r.at(u)
            if y < 70: H.append(T(AF.translate(almond(l, w), -l / 2, 0), x, y, a))
            u += st
    P.add(2, cut(B, lum, both(*H)), soft=.3)
    # trójkąt pęcherza: gładkie pole na dnie, fałd międzymoczowodowy jako ząbkowany brzeg
    tr = sym('0,20! 12,22 24,21 33,14! 27,34 17,49 7,62! 0,68!').intersection(lum.buffer(1.4))
    P.add(3, cut(tr, *[T(drop(l, w, 1.1), 0, 60, -90 + q) for q, l, w in ((0, 30, 5.2), (-25, 31, 4.6), (25, 31, 4.6), (-46, 27, 3.8), (46, 27, 3.8))]), soft=.25)
    # szyjka i zwieracz, cewka
    P.add(3, cut(box(-19, 84, 19, 95).buffer(-2.4).buffer(4), both(circ(7.5, 89.5, 1.7), circ(15, 89.5, 1.7)), circ(0, 89.5, 1.7)), soft=.4)
    P.add(5, T(drop0(31, 6.6, 1.05), 0, 98, 90), soft=.2)
    # szczyt: więzadło pępkowe pośrodkowe
    P.add(3, cut(sym('0,-90! 4.6,-74 14,-64.6 21,-58! 9,-55 0,-50!'), T(drop0(22, 4.8, 1), 0, -78, 90)), soft=.2)
    return P

def nefron(id='nefron'):
    """nefron: kłębuszek w torebce, kanalik kręty bliższy, pętla, kanalik dalszy wracający do bieguna naczyniowego; łodyga = cewka zbiorcza (0,0 = jej dół)"""
    P = Piece(id, tol=.24)
    gx, gy, R = -36, -192, 29; va = 42                                      # biegun naczyniowy: prawy dolny
    V = (gx + R * math.cos(va * D), gy + R * math.sin(va * D)); Q = (gx - R * math.cos(va * D), gy - R * math.sin(va * D))
    pct = curve('%f,%f -68,-226 -58,-246 -37,-245 -20,-233 -3,-243 16,-238 22,-220 9,-208 13,-194 31,-195 41,-180 39,-160 39,-142' % (Q[0] + 3, Q[1] + 3))
    thin = curve('39,-146 38,-110 38,-70 36,-40 28,-26 20,-40 20,-60')
    asc = curve('20,-56 20,-90 21,-124 19,-146 8,-160 %f,%f' % (V[0] + 5, V[1] + 1))
    dct = curve('%f,%f -22,-160 -34,-148 -26,-134 -12,-140 -1,-134 0,-118' % (V[0] + 4, V[1] + 2))
    col = curve('0,-122 2,-88 -1,-52 0,0')
    g1, g2, g3, g4, g5 = ribbon(pct, 11.6), ribbon(thin, 5.4), ribbon(asc, lambda t: 8.6), ribbon(dct, 8.4), ribbon(col, lambda t: 10.5 + 1.5 * t)
    cp = Path(col); lf = [T(leaf(L, w, .46), *cp.at(cp.L * t)[:2], cp.at(cp.L * t)[2] + s) for t, L, w, s in ((.42, 31, 14, 138), (.70, 34, 15.5, 138))]
    caps = circ(gx, gy, R, 18)
    P.add(1, lace(soft(U(caps, g1, g2, g3, g4, g5, *lf), 1.6).buffer(4.0), 10.8, 6.1, 1.4, 1.5))
    P.add(2, U(*[cut(l, T(AF.translate(drop0(L * .5, 3.8, 1), L * .30, 0), *cp.at(cp.L * t)[:2], cp.at(cp.L * t)[2] + s)) for l, (t, L, s) in zip(lf, ((.42, 31, 138), (.70, 34, 138)))]), soft=.3)
    def seg(c, g, step, L, w, a0=8):
        p = Path(c); return cut(g, *[T(AF.translate(almond(L, w), -L / 2, 0), *p.at(u)) for u in np.arange(a0, p.L - 4, step)])
    P.add(4, g2, soft=.1)
    P.add(3, seg(asc, g3, 12.4, 7.6, 2.3), soft=.15)
    P.add(3, U(seg(pct, g1, 11.6, 0.1, .1)) if False else cut(g1, *[T(cres(4.6, 2.2, 190, .8), *(lambda q: (q[0], q[1], q[2] + (90 if i % 2 else -90)))(Path(pct).at(9 + i * 11.2))) for i in range(int((Path(pct).L - 14) / 11.2))]), soft=.15)
    P.add(5, U(cut(g5, *[T(AF.translate(almond(11, 3), -5.5, 0), *cp.at(u)) for u in np.arange(12, cp.L - 6, 17)]), seg(dct, g4, 11.6, 7, 2.2, 10)), soft=.2)
    # torebka kłębuszka: ciemniejsza obręcz, jasna przestrzeń moczowa, kłębuszek = płatki rozchodzące się od bieguna naczyniowego
    P.add(2, cut(caps, circ(gx, gy, R - 5.4, 18), *[circ(gx + (R - 2.6) * math.cos(a * D), gy + (R - 2.6) * math.sin(a * D), 1.1) for a in range(90, 360, 18)]), soft=.1)
    P.add(7, circ(gx, gy, R - 5.6, 18), soft=0)
    tuft = [T(cut(drop(L, w, 1.1), T(drop(L * .62, w * .30, 1), L * .26, 0)), V[0] - 7 * math.cos(va * D), V[1] - 7 * math.sin(va * D), 180 + va + a) for a, L, w in ((0, 45, 15.5), (-29, 42, 14.5), (29, 42, 14.5), (-57, 33, 13), (57, 33, 13), (-86, 21, 10), (86, 21, 10))]
    art = [ribbon(curve('%f,%f %f,%f %f,%f' % (V[0] - 7, V[1] - 6, V[0] + 6, V[1] - 6, V[0] + 17, V[1] - 13)), 4.6)]
    P.add(5, U(*tuft, *art), soft=.2)
    return P

def pieces(): return [pecherz_t(), pecherz(), nefron()]
def poziom():
    """półszerokości pęcherza co 8 jednostek od y=-60 (do rysowania poziomu moczu w JS)"""
    L = sym(B_).buffer(-3); out = []
    for y in range(-60, 85, 8):
        q = L.intersection(LineString([(-200, y), (200, y)])); out.append(round(q.bounds[2]) if not q.is_empty else 0)
    return out
if __name__ == '__main__': print(poziom())
