"""w_wst – wstęga jak z łowickiej taśmy: zwisa z (0,0) w dół, trzy naklejane gwiazdki, pary listków, na końcu frędzle"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'gen'))
import stary
from wyc import *

def wst(id='w_wst', H=214, W=46):
    P = Piece(id, symm=True, tol=.3); w = W / 2
    body = Polygon([(-w, -6), (w, -6), (w, H - 30), (-w, H - 30)])
    # frędzle: siedem pasków zakończonych w szpic
    n = 7; fw = W / n; fr = []
    for i in range(n):
        x = -w + fw * (i + .5); L = 30 - 6 * (abs(i - (n - 1) / 2) / ((n - 1) / 2)) ** 2
        fr.append(Polygon([(x - fw * .40, H - 34), (x + fw * .40, H - 34), (x + fw * .40, H - 30 + L - 6), (x, H - 30 + L), (x - fw * .40, H - 30 + L - 6)]))
    base = U(body, fr)
    # drobne ząbki po bokach
    ed = both(*[circ(w, y, 3.6, 8) for y in np.arange(4, H - 36, 7.2)])
    P.add(1, cut(U(base, ed), both(*[circ(w + .4, y, 1.25, 6) for y in np.arange(4, H - 36, 7.2)])), soft=.3)
    seg = lambda g: shapely.segmentize(soft(g, .2), 5)      # gęsty obrys: sam prostokąt zapisywacz wziąłby za kółko
    P.add(2, seg(box(-w + 4.6, -4, w - 4.6, H - 39)), soft=0)
    ys = (26, 85, 144)
    # listki między gwiazdkami
    lv = []
    for y in (54.5, 113.5): 
        lv += [both(T(leaf(15.5, 8.4, .48), 1.4, y + 7, -52)), both(T(leaf(12.5, 7, .48), 1.4, y + 15, -40))]
        lv.append(ribbon([(0, y - 6), (0, y + 17)], 2.4))
    P.add(4, U(lv), soft=.2)
    for y in ys:
        P.add(5, cut(U(*around(8, lambda i: T(drop(15.6, 9.6, 1.1), 0, 0), 0, -90, 0, y)), circ(0, y, 3.0, 8), *around(8, lambda i: T(drop0(6.6, 2.4, 1), 7.0, 0), 0, -90, 0, y)), soft=.25)
    P.add(5, cut(seg(box(-w + 4.6, H - 47, w - 4.6, H - 40)), *[T(AF.translate(almond(4.4, 2.4), -2.2, 0), x, H - 43.5, 90) for x in np.arange(-13.5, 14, 4.5)]), soft=0)
    return P

def pieces(): return [wst()]
