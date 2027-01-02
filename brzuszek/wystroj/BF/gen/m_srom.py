from wyc import *
from m_zoladek import twig

def srom(id='srom'):
    """srom niewieści jak lelija: wzgórek z gałązką, wargi większe i mniejsze jak płatki, łechtaczka z napletkiem, przedsionek z ujściem cewki, brzeg pochwy z resztkami błony"""
    P = Piece(id, symm=True, tol=.22)
    O = sym('0,-116 28,-115 56,-104 70,-80 71,-42 69,0 61,42 46,78 25,104 8,117 0,120')
    P.add(1, slace(O.buffer(4), 11, 6.2, 1.4, 1.5))
    # wargi większe
    inn = sym('0,-72 12,-65 29,-38 37,0 33,42 20,77 7,95 0,99')
    H = []
    p1 = Path(curve('36,-70 51,-48 55,-8 50,36 37,72 17,101'))
    for i in range(13):
        x, y, a = p1.at(6 + i * 14.2)
        if 6 + i * 14.2 > p1.L - 3: break
        H.append(T(drop0(17.5 - abs(i - 6) * .9, 5.2, 1.05), x - 7 * math.cos((a - 78) * D), y - 7 * math.sin((a - 78) * D), a - 78 + 0))
    # wzgórek: gałązka
    tw = both(twig(curve('3,-74 8,-88 20,-98 38,-98'), 4, 11.5, 5.4, 3, (1, -1), 48, .16, .92, .5, .3)); 
    P.add(2, cut(O, inn, both(*H), tw, T(drop0(20, 6.4, 1.1), 0, -82, -90)), soft=.2)
    # wargi mniejsze: skrzydła
    lm = shape('0,-68! 11,-61 26,-36 33,0 29,42 16,74 0,88! 5,62 12,36 14,6 10,-20 0,-42!')
    K = []; p2 = Path(curve('10,-48 21,-28 25,2 22.4,34 12,62'))
    for i in range(10):
        x, y, a = p2.at(4 + i * 11.6); K.append(T(drop0(13.4 - abs(i - 4.6) * 1.0, 3.8, 1), x - 5.2 * math.cos((a - 70) * D), y - 5.2 * math.sin((a - 70) * D), a - 70))
    P.add(3, inn.buffer(3.4), soft=0)
    P.add(1, inn.buffer(-1), soft=0)
    P.add(3, sym('0,-42 9,-24 14.4,4 12.6,36 6,62 0,80'), soft=.1)
    P.add(4, both(cut(lm, *K)), soft=.2)
    # łechtaczka z napletkiem
    P.add(3, sym('0,-68 9,-60 11,-49 7,-40 0,-37.5'), soft=.2)
    P.add(5, U(sym('0,-58 5.4,-52 5.6,-46 3,-42 0,-41.4')), soft=.1)
    # ujście cewki moczowej i pochwy
    P.add(5, cut(U(circ(0, -11, 4.6, 12), *around(8, lambda i: circ(0, 0, 1.7, 6), 4.8, -90, 0, -11)), circ(0, -11, 1.8)), soft=0)
    va = sym('0,10 6.4,16 8.2,30 5,46 0,54')
    P.add(5, U(va.buffer(1.4), both(*[circ(*halfring(va.buffer(1)).at(halfring(va.buffer(1)).L * (i + .5) / 7)[:2], 3.0, 8) for i in range(7)])), soft=.2)
    P.add(1, va, soft=0)
    P.add(1, both(circ(7.6, 57, 1.3)), soft=0)
    return P

def pieces():
    return [srom()]
