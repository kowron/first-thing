"""świat „Wątroba, trzustka, otrzewna”: pień drzewka = więzadło wątrobowo-dwunastnicze z triadą (przewód żółciowy wspólny, tętnica, żyła wrotna)"""
import os, sys
sys.path.insert(0, os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../../../gen'))
import stary
from wyc import *

def triada(id='triada'):
    """(0,0) = wnęka wątroby; na dole przewód żółciowy odchodzi w lewo (do dwunastnicy), żyła wrotna w prawo (za trzustkę), tętnica między nimi"""
    P = Piece(id, tol=.26)
    v = ribbon(curve('4,-6 5,20 6,46 10,74 18,100'), lambda t: 20 - 1.5 * t, cap=False)
    d = ribbon(curve('-16,-20 -10,2 -11,30 -16,58 -27,84 -42,106'), lambda t: 10.5 - 1.8 * t); d2 = ribbon(curve('6,-24 0,-12 -9,2'), 8)
    a = ribbon(curve('30,96 24,72 14,50 8,26 9,4 18,-14'), lambda t: 7.4 - 1.2 * t)
    cy = ribbon(curve('-40,-8 -30,6 -20,12 -12,24'), lambda t: 6.4)
    P.add(1, lace(soft(U(v, d, d2, a, cy), 2).buffer(3.8), 10.8, 6.1, 1.4, 1.5), soft=.2)
    pv = Path(curve('4,-6 5,20 6,46 10,74 18,100')); P.add(3, cut(v, *[T(AF.translate(almond(13, 3.4), -6.5, 0), *pv.at(u)) for u in np.arange(12, pv.L - 6, 18)]), soft=.2)
    pd = Path(curve('-16,-20 -10,2 -11,30 -16,58 -27,84 -42,106')); P.add(5, cut(U(d, d2, cy), *[T(AF.translate(almond(9, 2.6), -4.5, 0), *pd.at(u)) for u in np.arange(38, pd.L - 6, 14)]), soft=.25)
    P.add(6, a, soft=.2)
    return P

def pieces(): return [triada()]
