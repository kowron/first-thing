#!/usr/bin/env python3
"""Tablica „jezyk-gardlo”, warstwa ŻYŁ. Fakty: Bochenek t. V, s. 485–486 (splot gardłowy, ż. językowa i dopływy, ryc. 237), 478 (podniebienna zewnętrzna), 487 (wspólny pień do ż. szyjnej wewnętrznej)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z2_wspolne import *
from _Z1_wspolne import siec
Z = otworz('jezyk-gardlo'); m = Z.m; K = m.K; U = m.U; u = U.l
t = lambda i, n=0: Z.tet.os(i, 'bok')[n]
V = lambda i, pts, r, **k: Z.zyla(i, u(pts), r, w='bok', **k)

# ================= PNIE: szyjna wewnętrzna tylno-bocznie od t. szyjnej wewnętrznej, niżej bocznie od wspólnej; wspólny pień twarzowo-językowy na wysokości rogu większego
sw = V('z-szyjna-wewnetrzna', [(4.6, 24), (3.4, 36), (1.4, 50), (-.8, 68), (-3.6, 88), (-6, 108), (-7.4, 126), (-7.6, 136)], [19, 19.6, 19.6, 20, 21, 22, 23, 23], z=9, pod=[K['dwt']], zakryte=[(0, .05)], poczatek='cienki')
tw = V('z-twarzowa', [(-46.4, 67), (-38, 72.6), (-28.4, 79), (-17, 85.4), (-3.8, 91)], [12, 12.6, 13.4, 15, 16.4], do=sw, z=10, poczatek='przeciety')
ln = V('z-jezykowa', [(-32, 85.4), (-26, 86.6), (-19, 88), (-9, 89)], [10, 11, 11.6, 12], do=tw, z=10, poczatek='laczy')

# ================= JĘZYK
tn = V('z-towarzyszaca-n-podjezykowemu', [(-60, 72), (-54.4, 76.6), (-47, 82), (-39.6, 85), (-30.6, 85.8)], [7.6, 8.4, 9, 9.4, 9.8], do=ln, z=10, klin=False, poczatek='laczy')
pj = V('z-podjezykowa', [(-88.4, 40.6), (-85.6, 46), (-81.6, 52), (-77.4, 59), (-70, 66.4), (-60, 72)], [3, 4.4, 5.4, 6.2, 7, 7.6], do=tn, z=10, klin=False, pod=[K['spj']])
V('z-podjezykowa', [(-79.6, 41.4), (-81.6, 46), (-81.4, 52)], (2, 3.2), do=pj, z=10, kret=.4)
V('z-podjezykowa', [(-66, 56), (-65.6, 62), (-63.6, 67), (-60.8, 71.4)], (2, 3.6), do=pj, z=10, kret=.4, pod=[K['spj']])
pb = V('z-podbrodkowa', [(-79, 90), (-71, 94.4), (-62, 97.4), (-54, 98.6)], (4.4, 6), z=10, tlo=True, koniec='przeciety')
V('z-towarzyszaca-n-podjezykowemu', [(-56, 75.4), (-59, 82), (-59.6, 89), (-61.6, 97.4)], (4, 4), do=pb, zp=tn, z=9, pod=[K['mh']], poczatek='laczy', kret=.4)
par = [t('t-jezykowa'), t('t-gleboka-jezyka')]
gl = Z.towarzyszace('z-gleboka-jezyka', par, (2.6, 5.4), do=ln, a=.125, b=.985, odst=.2, z=8, w='bok', pod=[K['gj'], K['rgn'], K['spj']], mostki=9)
for q, d in (([(-61.4, 44), (-64.6, 45), (-66, 47)], 1), ([(-52, 63), (-54.6, 63.6), (-57, 64.4)], 1), ([(-71, 35), (-73.4, 37), (-74, 39.4)], 0)): V('z-gleboka-jezyka', q, (1.4, 2.8), do=min(gl, key=lambda c: Z._najbl(c, U(q[-1]))[1]), z=8, pod=[K['spj']], kret=.4)
Gr = 'z-grzbietowe-jezyka'
g1 = V(Gr, [(-46, 27.6), (-43, 34), (-39.4, 42), (-34, 52), (-31.6, 62), (-32, 72), (-31.4, 79), (-29.4, 86)], [2.4, 3.2, 3.8, 4.4, 5, 5.4, 5.8, 6], do=ln, z=7, pod=[K['gj'], K['rjez'], K['gj_g'], K['zwg']], kret=.8)
g2 = V(Gr, [(-54, 27), (-48.4, 38), (-42.6, 50), (-39.4, 62), (-39.6, 72), (-40, 80)], (2.2, 4.8), do=min(gl, key=lambda c: Z._najbl(c, U((-40, 80)))[1]), z=7, pod=[K['gj'], K['rjez'], K['gj_g']], kret=.8, seed=2)
V(Gr, [(-52, 32), (-47, 31.6), (-43.6, 33)], (2, 2.6), do=g1, zp=g2, z=7, poczatek='laczy', kret=.4)                                  # sieć podśluzowa nasady języka
V(Gr, [(-50.6, 34), (-45.4, 38.6), (-41, 38.8)], (1.8, 2.4), do=g1, zp=g2, z=7, poczatek='laczy', kret=.4)
V(Gr, [(-38, 27.6), (-40.6, 32), (-42, 36.4)], (1.6, 2.6), do=g1, z=7, kret=.4, pod=[K['zwg']])

# ================= GARDŁO: splot gardłowy na powierzchni zewnętrznej; odpływ na wysokości kości gnykowej
gd = V('z-gardlowe', [(-21.6, 78), (-15, 79), (-8, 80.6), (-2.4, 81.6)], (5.6, 7.4), do=sw, z=5, g=1, poczatek='laczy')
gd2 = V('z-gardlowe', [(-18, 97.6), (-12, 97.8), (-4.8, 97.4)], (4.6, 6.2), do=sw, z=5, g=1, poczatek='laczy')
OBW = [(-21.6, 78), (-24.6, 71), (-23, 63), (-25.4, 55), (-23.4, 46), (-25, 37), (-22.6, 28.6), (-17, 23), (-12, 26.6), (-13, 36), (-12.4, 46), (-14.4, 56), (-14, 66), (-16.4, 73), (-21, 77.6)]
SR = [([(-23, 63), (-18, 61.6), (-14.2, 62)], 2.8), ([(-25.2, 54), (-19.6, 52), (-13.6, 52)], 3), ([(-23.6, 44.6), (-18, 43), (-12.6, 42.4)], 2.7), ([(-24.8, 36), (-18.6, 34.4), (-12.6, 32)], 2.9), ([(-18.6, 34.4), (-18.8, 28), (-17, 23)], 2.5), ([(-18, 43), (-20, 48), (-19.6, 52)], 2.4), ([(-18, 61.6), (-20, 66.6), (-24, 69)], 2.6),
      ([(-25, 37), (-29.6, 40), (-31.6, 46.4), (-30.4, 53), (-25.4, 55)], 2.5), ([(-22.6, 28.6), (-28, 24.4), (-33.6, 24.6)], 2.3), ([(-24.6, 71), (-29.6, 76), (-28.8, 83.4), (-23, 86)], 2.6),
      ([(-21.6, 78), (-23, 86), (-20.4, 92.6), (-18, 97.6)], 3.4), ([(-18, 97.6), (-19.4, 104), (-17.4, 111)], 2.6), ([(-23, 86), (-17.6, 86.4), (-15, 80)], 2.4)]
sg = siec(Z, 'z-gardlowe', [(u(OBW), 3.6)]+[(u(q), r) for q, r in SR], r=3.4, do=gd, ujscie=U((-21.6, 78)), z=5, g=1, w='bok', zmien=.12, luz=.9, pod=[K['rjez'], K['rgar'], K['rgn'], K['mig']], pole=U.g(ksztalt(OBW, 1)).buffer(5))
Z.zyla('z-gardlowe', [os_splotu(sg, U((-20.6, 77))), U((-20.6, 88)), U((-17.6, 97.6))], (3, 4), do=gd2, z=4, g=1, w='bok')
OS = lambda x, y: os_splotu(sg, U((x, y)))
Z.zyla('z-kanalu-skrzydlowego', u([(-34, 10), (-31.4, 14), (-28, 18), (-24, 21.6)])+[OS(-20.6, 26)], (3.4, 4.6), do=sg, z=6, w='bok', pod=[K['tvp']], kret=.4)
Z.zyla('z-gardlowe--oponowe', u([(3.4, 14.6), (-1.6, 17.4), (-6, 19.8), (-9.4, 23)])+[OS(-12.4, 29)], (3, 4.2), do=sg, z=7, w='bok', zakryte=[(0, .36)], kret=.4)
pz = V('z-podniebienna-zewnetrzna', [(-46, 28.8), (-41, 28), (-37.6, 31), (-34.6, 37), (-33.6, 45), (-32.6, 54), (-33.6, 64), (-35.6, 74)], [2.8, 3.6, 4.2, 4.6, 5, 5.4, 5.8, 6], do=tw, z=8, pod=[K['rjez']], kret=.5)
V('z-podniebienna-zewnetrzna', [(-42, 24.6), (-38.4, 26), (-36.6, 31.6)], (2, 3), do=pz, z=8, kret=.4); V('z-podniebienna-zewnetrzna', [(-30.8, 34), (-32.4, 37.4), (-34, 40.6)], (1.8, 2.8), do=pz, z=8, kret=.4)
G = Z.galazki; G(pj, 2, 14, .1, .5, seed=3); G(tn, 2, 15, .2, .8, seed=2)

# ================= PODPISY
def p(i, x, y, k, cel, pp=1): Z.podpis(i, x, y, k, U(cel), pp, w='bok')
X = 862
p('z-jezykowa', 236, 862, 'p', (-26, 86.6)); p('z-towarzyszaca-n-podjezykowemu', 220, 778, 'p', (-50, 80)); p('z-podjezykowa', 176, 690, 'p', (-82.6, 50.4)); p('z-gleboka-jezyka', 330, 48, 's', (-62.4, 47)); p(Gr, 500, 48, 's', (-49.4, 36))
p('z-podniebienna-zewnetrzna', 640, 48, 's', (-37, 32)); p('z-szyjna-wewnetrzna', X, 700, 'l', (-4.6, 97)); p('z-gardlowe', X, 292, 'l', (-19.6, 51)); p('z-twarzowa', X, 540, 'l', (-24, 81.6)); p('z-gardlowe--oponowe', X, 118, 'l', (-6, 19.8)); p('z-kanalu-skrzydlowego', X, 200, 'l', (-26.6, 19.4))
p('z-podbrodkowa', 440, 720, 'p', (-62, 98), 2)
q = lambda t, i, x, y, k, n: Z.przejscie(t, i, *U((x, y)), k, n)
q('szyja', 'z-szyjna-wewnetrzna', -7.8, 141, 'd', 'Szyja'); q('glowa-bok', 'z-twarzowa', -52, 59.4, 'l', 'Głowa z boku')
Z.zapisz()
