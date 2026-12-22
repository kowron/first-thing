import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T05_wspolne import *

H = 640
S = Rys('przymacicze-moczowod', H, 'Lewe przymacicze w przekroju czołowym od przodu: tętnica maciczna przechodzi nad moczowodem około 2 cm od szyjki macicy; niżej to samo skrzyżowanie w przekroju poziomym')
K, XM, YC = 36.0, 66, 206


def U(*p):
    """cm: x od linii pośrodkowej macicy ku stronie lewej ciała (w prawo), y jak w rycinie macica-czesci (0 = dno macicy)"""
    if len(p) == 2 and not isinstance(p[0], (list, tuple)):
        return (XM + p[0] * K, YC + (p[1] - 5.2) * K)
    p = p[0] if len(p) == 1 else p
    return [(XM + x * K, YC + (y - 5.2) * K) for x, y in p]


GOR, DOL = 72, 392
# ================================================================ ściana miednicy: mięsień z powięzią, kość wygaszona ku bokowi
WI = [(289, 60), (289, 120), (287.5, 180), (285, 235), (283, 275), (285, 320), (290, 392)]
wi = cr_pts(WI, 8)
bn = Polygon([(x + 13, y) for x, y in wi] + [(312, 392), (312, 60)]).buffer(0)
S.path(gd(bn), fill='bone')
jamki(S, bn.buffer(-1.5), n=60, L=3, w=1.8, op=.36, seed=4, odst=5)
ms = Polygon(wi + [(x + 13, y) for x, y in wi][::-1]).buffer(0)
bryla(S, 'ms', ms, baza='musc', ton='art', t0=.05, t1=.35, glebia=5, kontur=1.2, rzut=None, blask=.3, lekka=True)
S.path(''.join(lam([(x + d, y) for x, y in wi][4 * i % 7::3]) for i, d in enumerate((3.4, 6.6, 9.8))), stroke='bg', sw=1, sop=.5)

# ================================================================ dno miednicy: dźwigacz odbytu
DG = [(284.5, 268), (262, 290), (232, 313), (200, 332), (170, 347), (144, 359), (116, 370)]
DD = [(286, 283), (266, 306), (236, 329), (204, 348), (174, 362), (146, 374), (116, 386)]
dz = Polygon(cr_pts(DG, 8) + cr_pts(DD, 8)[::-1]).buffer(0)

# ================================================================ tkanka przymacicza
BRZ = [(a, b) for a, b in MAC_PR if 1.1 < b < 7.4]
brz = cr_pts(U(BRZ), 8)
POCH_Z = U([(1.62, 6.95), (1.63, 7.9), (1.6, 9), (1.58, 9.6), (1.6, 10.4)])
KRG = [(U(2.0, 1.55)[0] - 2, U(2.0, 1.55)[1]), (150, 72), (166, 79), (184, 73), (202, 78), (220, 72), (238, 78), (256, 72), (274, 77), (289, 73)]
tk = Polygon([p for p in brz if p[1] < U(0, 6.6)[1]] + cr_pts(POCH_Z, 6) + cr_pts(DG, 8)[::-1] + [p for p in wi if 73 < p[1] < 268][::-1] + cr_pts(KRG, 6)[::-1]).buffer(0)
tk = max(tk.geoms, key=lambda q: q.area) if hasattr(tk, 'geoms') else tk
S.ks('tk', gd(tk, .15))
S.uz('tk', fill='bg')
S.uz('tk', fill='teal', fop=.14)
S.uz('tk', fill=S.lingrad('tkg', 0, 72, 0, 200, [(0, 'soft3', 0), (.35, 'soft3', .35), (1, 'soft3', 1)], 'userSpaceOnUse'))
S.uz('tk', fill=S.lingrad('tkh', 0, 130, 0, 380, [(0, 'yel', 0), (.4, 'yel', .13), (1, 'yel', .2)], 'userSpaceOnUse'))

if __name__ == '__main__':
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T05_przym_tresc.py'), encoding='utf-8').read())
