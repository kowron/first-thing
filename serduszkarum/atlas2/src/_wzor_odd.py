#!/usr/bin/env python3
"""WZÓR tablicy oddechowej (tylko przykład do KONTRAKT_2.md, nie trafia do atlasu): schemat chrząstki tarczowatej i pierścieniowatej od przodu."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/lib')
from atlaslib import *
H = 800; K = {}
odb = lambda q: [(1000-x, y) for x, y in q]                      # odbicie względem linii pośrodkowej x = 500
LEWA = [(503, 300), (560, 236), (640, 214), (700, 226), (706, 330), (694, 440), (640, 470), (560, 492), (503, 500)]
def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho='--naczynia' in sys.argv)
    K['l'] = Polygon(LEWA).buffer(-10).buffer(10); K['p'] = Polygon(odb(LEWA)).buffer(-10).buffer(10)
    K['rl'] = szereg([(694, 236), (712, 170), (708, 104)], [13, 10, 7]); K['rp'] = szereg(odb([(694, 236), (712, 170), (708, 104)]), [13, 10, 7])
    K['luk'] = ksztalt([(380, 560), (440, 582), (500, 588), (560, 582), (620, 560), (628, 610), (560, 640), (500, 646), (440, 640), (372, 610)])
    for k in ('rl', 'rp', 'luk', 'p', 'l'): P.bryla(K[k], 'kosc', r=16, faktura=.1, cien=(5, 8, 9, .3))
    P.zapisz('wzor')
def tablica():
    T = Tablica('wzor', 'Wzór tablicy oddechowej', H, 'krtan', skad='od przodu', uklad='o')
    T.widok('przod', 'Od przodu', 0, 0, 1000, H, 'krtań od przodu', (40, 760, 'l'))
    W = dict(w='przod')
    # ten sam kształt, który namalowano; części leżą na całości i mają większe z (ponowne dotknięcie schodzi do części)
    T.obszar('o-chrzastka-tarczowata', [K['l'], K['p'], K['rl'], K['rp']], z=5, **W)
    for k in 'lp': T.obszar('o-plytka-tarczowatej', K[k], z=6, **W)
    for k in ('rl', 'rp'): T.obszar('o-rog-gorny', K[k], z=6, pod=[K['l'], K['p']], **W)
    T.obszar('o-luk-pierscieniowatej', K['luk'], z=5, **W)       # o-chrzastka-pierscieniowata (rodzic) podświetli się jako suma części
    T.linia('o-brzeg-gorny-tarcz', [(503, 300), (560, 236), (640, 214), (700, 226)], **W); T.linia('o-brzeg-gorny-tarcz', odb([(503, 300), (560, 236), (640, 214), (700, 226)]), **W)
    T.znak('o-guzek-tarczowy-gorny', 690, 236, **W)
    T.podpis('o-chrzastka-tarczowata', 800, 400, 'l', w='przod'); T.podpis('o-rog-gorny', 800, 130, 'l', w='przod')
    T.podpis('o-chrzastka-pierscieniowata', 800, 600, 'l', w='przod'); T.podpis('o-brzeg-gorny-tarcz', 200, 230, 'p', w='przod'); T.podpis('o-guzek-tarczowy-gorny', 800, 230, 'l', w='przod', p=2)
    return T
if __name__ == '__main__':
    podklad(); tablica().zapisz()
