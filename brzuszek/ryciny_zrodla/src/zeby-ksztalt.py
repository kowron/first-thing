# Cztery rodzaje zębów stałych: korona i korzenie (zęby strony lewej)
from _T15_wspolne import *
import _K6_zeby as K
NAP = 'bez' not in sys.argv
S = Svg('zeby-ksztalt', 650, 'Cztery rodzaje zębów stałych szczęki i żuchwy: siekacz, kieł, przedtrzonowy i trzonowy; korona, korzenie i powierzchnia żucia')
SK = 5.4
KOL_ = [('ven', 26, 72), ('art', 100, 70), ('grn', 172, 84), ('yel', 258, 116)]
X = [x + w / 2 for _, x, w in KOL_]
YG, YD, ZG, ZD = 268, 437, 310, 396
# panele kolumn
for (k, x, w) in KOL_:
    S.rect(x, 44, w, S.h - 52, 9, fill=k, fop=.07, stroke=k, sw=1.1, sop=.45)
    S.path('M%s 44H%s' % (f(x + 10), f(x + w - 10)), stroke='cc', sw=5, sop=.85)
    S.path('M%s 44H%s' % (f(x + 10), f(x + w - 10)), stroke=k, sw=3.2)
DX = {'gI1': 0, 'gC': 0, 'gP1': 0, 'gM1': -3, 'dI1': 0, 'dC': 0, 'dP1': 2, 'dM1': -2}
for y0, zn, ty in ((YG, -1, ('gI1', 'gC', 'gP1', 'gM1')), (YD, 1, ('dI1', 'dC', 'dP1', 'dM1'))):
    for x, t in zip(X, ty):
        rysuj_zab(S, ZabBok(t, x + DX[t], y0, SK, zn), t, kontur=1.6)
# powierzchnie żucia: policzek u góry (szczęka) albo u dołu (żuchwa)
if 'biale' in sys.argv:
    for q in 'ICPM':
        K.KOL[q] = 'ven'
R_ = K.Zeby(tol=.45, hp=.66)
for x, t in zip(X, ('gI1', 'gC', 'gP1', 'gM1')):
    R_.zab(t, x, ZG, 1, 0, 5.2, strona=-1)
for x, t in zip(X, ('dI1', 'dC', 'dP1', 'dM1')):
    R_.zab(t, x, ZD, 1, 0, 5.2, strona=1)
R_.rysuj(S, kontur=1.5, dziaslo=False)
if NAP:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T15_zeby_napisy.py'), encoding='utf-8').read())
zapis3(S, 'final' in sys.argv)
