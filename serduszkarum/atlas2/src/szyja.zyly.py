#!/usr/bin/env python3
"""Tablica „szyja”, warstwa ŻYŁ. Fakty: Bochenek t. V, s. 476–487 (szyjne, kręgowa, tarczowe), 491–493 (podobojczykowa); układ jak ryc. 235."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z2_wspolne import *
Z = otworz('szyja'); m = Z.m; K = m.K; U = m.U; u = U.l; OTW = t2.OTW; kr = t2.kr
t = lambda i, n=0: Z.tet.os(i, 'bok')[n]
V = lambda i, pts, r, **k: Z.zyla(i, u(pts), r, w='bok', **k)
MOSTEK = U.g(ksztalt([(-41, 205), (-31, 209), (-26, 219), (-30, 236), (-38, 262), (-70, 262), (-58, 232), (-50, 212)], 1))
MOS = U.g(ksztalt([(-39, 203), (-32, 190), (-27, 179), (-16, 183), (-21, 193), (-30, 206)], 1))
SUT = U.g(ksztalt([(9, 16), (13, 25), (17, 32), (37, 25), (33, 18), (27, 9)], 1))

# ================= PNIE: kąt żylny za stawem mostkowo-obojczykowym
rg = V('z-ramienno-glowowa-lewa', [(-10.4, 203), (-14, 212), (-19, 223), (-22.6, 234), (-24, 242)], (18.5, 19), z=8, pod=[K['ob1'], MOSTEK], poczatek='laczy')
sw = V('z-szyjna-wewnetrzna', [(3.4, 21), (3, 27), (1.6, 36), (-.6, 50), (-3, 68), (-5.4, 88), (-7.4, 108), (-8.6, 130), (-10, 152), (-11.4, 174), (-11.4, 190), (-10.6, 203)],
       [15, 16.5, 14.6, 14.4, 14.8, 15.6, 16.4, 16.8, 17, 17.2, 20.5, 18.5], do=rg, z=8, pod=[K['ob1']], zakryte=[(0, .035)], klin=False)
pb = V('z-podobojczykowa', [(43, 222), (35, 209.5), (25, 201.6), (13, 198.4), (1, 199.6), (-9.6, 205.4)], [15.6, 16, 16.6, 17, 17.4, 17.4], do=rg, z=8, poczatek='laczy', pod=[K['ob1']])
V('z-pachowa', [(52, 242), (48, 232), (43, 222)], (15.6, 15.6), do=pb, z=8, klin=False, poczatek='przeciety', tlo=True)

# ================= ŻYŁY POWIERZCHOWNE: szyjna zewnętrzna, przednia, łuk żylny
zt = V('z-twarzowa', [(-61, 40), (-58, 52), (-51.5, 65), (-43, 74.4), (-32, 80), (-19, 84.6), (-5.6, 91)], [8.6, 9, 9.4, 10, 11, 12, 12.4], do=sw, z=8, poczatek='przeciety')
zz = V('z-zazuchwowa', [(-6.8, -5), (-7.4, 8), (-9, 24), (-11.8, 40), (-16.6, 56), (-23, 69), (-31, 79.6)], [8.4, 9, 9.4, 9.4, 9.2, 9.2, 9.4], do=zt, z=8)
V('z-jezykowa', [(-46, 83), (-37, 88.6), (-27, 90.4), (-17, 86.6)], (6.4, 8), do=zt, z=8, tlo=False)
ez = V('z-szyjna-zewnetrzna', [(3.4, 57), (8.4, 74), (13.8, 95), (19.4, 119), (25.4, 144), (29.8, 164), (30.4, 178), (26, 189.6), (17, 198.4)], [9, 9.2, 9.6, 10, 10.6, 12, 12.4, 11.6, 11.4], do=pb, z=10, poczatek='laczy')
V('z-szyjna-zewnetrzna', [(-10.4, 32), (-7, 41), (-2, 49), (4, 60)], (7.4, 7.8), do=ez, zp=zz, z=10, poczatek='laczy', klin=False)                       # korzeń przedni
kt = V('z-szyjna-zewnetrzna', [(14, 41), (9, 48), (4, 60)], (7.4, 8.2), do=ez, z=10, poczatek='laczy', klin=False)                                       # korzeń tylny
V('z-potyliczna', [(52, 13), (42, 22), (30, 30.4), (20, 36.6), (13.6, 41.4)], (5.4, 6.8), do=kt, z=10, klin=False, kret=.6)
V('z-uszna-tylna', [(9.2, 12.6), (9.6, 20), (11, 30), (13, 42)], (4.6, 5.4), do=kt, z=10, kret=.5)
V('z-potyliczna', [(26, 36.6), (14, 44.4), (6.6, 50.6), (-.2, 56)], (3.4, 4.4), do=sw, z=9, kret=.5, p=2)                                              # częściowo do ż. szyjnej wewnętrznej
sp = V('z-szyjna-przednia', [(-80, 88), (-69, 95), (-60, 105), (-54.6, 121), (-50, 142), (-45, 163), (-41, 178), (-36, 187), (-26, 191), (-12, 190.4), (4, 191), (16, 193.4), (23.4, 192.6)],
       [4, 5, 5.6, 6, 6.4, 6.8, 7.2, 7.2, 7.2, 7.2, 7.2, 7.4, 7.6], do=ez, z=9, pod=[MOS], kret=.6)
V('z-szyjna-przednia', [(-64, 88), (-60, 96), (-57, 111)], (2.6, 3.6), do=sp, z=9, kret=.6)
V('z-luk-zylny-szyi', [(-48.2, 186.4), (-46.6, 189.4), (-43, 189), (-39.8, 181)], (6.4, 6.8), do=sp, z=9, poczatek='przeciety')
Z.galazki(ez, 3, 18, .15, .7, seed=3)

# ================= DOPŁYWY KOŃCA Ż. SZYJNEJ ZEWNĘTRZNEJ
nl = V('z-nadlopatkowa', [(67, 187.4), (58, 187.6), (46, 184.6), (37, 181.4), (30.4, 179.6)], (6.6, 7.6), do=ez, z=9, pod=[K['ob2']], poczatek='laczy')
for b, r in ((-1.5, 3.4), (1.9, 3.8)):
    V('z-nadlopatkowa', [(91+b*1.2, 205-b*.6), (86.4+b*.9, 196.4-b), (80+b*.5, 188.8-b*1.2), (73, 186.4-b*.9), (66.6, 187.4)], (r*.8, r+1), do=nl, z=9, pod=[K['ob2']])
for bok, y in ((-9.5, 155.4), (9.5, 162)):
    q = Z.wzdluz(t('t-poprzeczna-szyi'), bok, .42, 1.); Z.zyla('z-poprzeczne-szyi', q+u([(27.4, y)]), (4.4, 6), do=ez, z=9, w='bok', kret=.5)
V('z-poprzeczne-szyi', [(68.6, 95), (67.6, 108), (71, 121), (70.6, 133), (64, 139)], (2.4, 4.2), do='z-poprzeczne-szyi', z=9, pod=[K['czw']], kret=.6)

# ================= TARCZYCA I KRTAŃ
g1 = V('z-tarczowe-gorne', [(-34.4, 128), (-33.6, 115), (-33.4, 102), (-30.6, 94.6), (-24, 93.8), (-16, 96), (-6.6, 100)], [3.6, 5, 5.8, 6.4, 6.8, 7, 7.6], do=sw, z=8)
g2 = V('z-tarczowe-gorne', [(-27.4, 129), (-28.4, 116), (-28, 106), (-23.6, 101.6), (-16, 102.6), (-7.2, 106.6)], [3.6, 4.6, 5.4, 6, 6.2, 6.6], do=sw, z=8)
V('z-tarczowe-gorne', [(-33.6, 110.4), (-31, 111.6), (-28.4, 110.6)], 2.6, do=g2, zp=g1, z=8, poczatek='laczy', klin=False)
V('z-krtaniowa-gorna', [(-43.6, 96.6), (-39.6, 97.6), (-35.6, 99), (-32.8, 98.4)], (3.4, 4.2), do=g1, z=8)
for b, r in ((-1.2, 1.7), (1.5, 1.9)):
    V('z-mostkowo-obojczykowo-sutkowe', [(4+b, 152), (-.4+b*1.2, 137), (-7+b*1.2, 122.6), (-15+b*1.3, 109-b*.6), (-19.6+b, 97.6)], (r, r+.9), do=g1, z=10, kret=.6)
for q, c, r in (([(-38, 139), (-36.4, 133), (-34.4, 126.6)], g1, 3), ([(-31.4, 138), (-32.6, 131), (-34.2, 125.4)], g1, 2.6), ([(-25, 139), (-26, 133), (-27.6, 126.6)], g2, 2.8)): V('z-tarczowe-gorne', q, (1.4, r), do=c, z=8, kret=.7, klin=False)
V('z-tarczowa-srodkowa', [(-30, 146), (-25.6, 141.4), (-19, 139.4), (-9.4, 142)], (4, 6.2), do=sw, z=8)
td = V('z-tarczowa-dolna', [(-36.4, 172), (-32, 185), (-28.4, 198), (-24, 212), (-18.6, 222)], (5.2, 7), do=rg, z=7, pod=[K['ob1'], MOS], kret=.4)
Z.splot('z-splot-tarczowy', U.g(ksztalt([(-39, 138), (-31, 133), (-25.4, 141), (-24.6, 156), (-28, 168), (-32, 178), (-39, 178), (-43.6, 168), (-49, 157), (-48, 150.4), (-43, 149)], 1)), r=2.5, oczko=20, do=td, ujscie=U((-35.4, 174)), z=7, w='bok', seed=4)
for q, s in (([(-40, 176), (-37, 190), (-32.6, 205), (-27.6, 219), (-22, 230)], 1), ([(-33, 176), (-28.4, 188), (-24.6, 201), (-20, 210), (-15, 214)], 2)):
    V('z-tarczowe-najnizsze', q, (3, 4.4), do=rg, z=7, pod=[K['ob1'], MOS, MOSTEK], kret=.6, seed=s)

# ================= ŻYŁY GŁĘBOKIE KARKU: splot podpotyliczny, kręgowa, szyjna głęboka
pn = V('z-kregowa', [OTW[6], (9.6, 145), OTW[7], (12.6, 165), (9.4, 177), (3, 190), (-5, 200), (-12, 207)], [7.6, 8, 8.2, 8.6, 9, 9.4, 9.6, 9.6], do=rg, z=6, g=1, pod=[K['pp'], K['pop7'], K['pop6']], poczatek='laczy')
kg = []
for b in (-1, 1):
    q = [(OTW[6][0]+b*1.6, OTW[6][1]-1)]; tor = [OTW[5], OTW[4], OTW[3], (3.6, 71), OTW[2], (9.8, 56), (9, 49), OTW[1], (11, 38.4), (18.6, 36.4)]
    q = [(OTW[6][0]+.2, OTW[6][1]+1.6), (OTW[6][0]+b*2.4, OTW[6][1]-8)]+[(x+b*2.7, y+(b*1.6 if i > 7 else 0)) for i, (x, y) in enumerate(tor)]
    kg.append(V('z-kregowa', q[::-1], (3.8, 4.8), do=pn, z=3, g=1, pod=[K['pop%d' % i] for i in range(1, 7)]+[SUT]))
for y in (72.6, 90.4, 109, 126.6):
    a, b = (min(c['c'], key=lambda q: abs(q[1]-U((0, y+d))[1])) for c, d in zip(kg, (-1, 1.2))); Z.zyla('z-kregowa', [a, ((a[0]+b[0])/2, (a[1]+b[1])/2+2), b], 2.6, do=kg[1], zp=kg[0], z=3, g=1, w='bok', poczatek='laczy', klin=False)
for i, s_ in ((3, 1), (4, 2), (5, 3), (6, 4)):
    x, y = kr(i, 7.2, -6.6); V('z-kregowa--gg-miesniowe', [(x+21, y+1.6), (x+14, y+2.4), (x+7, y+.6), (x, y)], (1.5, 3.4), do=kg[1], z=3, g=1, kret=.8, seed=s_)
    x, y = kr(i, 7.2, -10.6); V('z-kregowa--gg-rdzeniowe', [(x+5, y-1.6), (x+3, y-1.2), (x, y)], (2.6, 3.2), do=kg[1], z=3, g=1)
zp = V('z-kregowa-przednia', [(-1.8, 60), (-.6, 74), (-1.6, 88), (-2, 104), (-1.4, 122), (0, 140), (3.4, 154), (9, 166), (11.6, 169.4)], [2.6, 3, 3.4, 3.8, 4.2, 4.6, 5, 5.2, 5.2], do=pn, z=6, pod=[K['pp']], kret=.6)
for q in ([(8, 58), (3.4, 60.6), (-.2, 66), (-.9, 72)], [(8.6, 70.6), (4, 69.4), (.4, 73), (-1.2, 79)], [(6.4, 87.6), (2.6, 87), (-.4, 90.6), (-1.9, 97)]):      # początek wokół wyrostków poprzecznych górnych kręgów
    V('z-kregowa-przednia', q, (1.7, 2.6), do=zp, z=6, kret=.5)
sg = V('z-szyjna-gleboka', [(26, 50), (32.6, 62), (34.4, 78), (34.6, 95), (37.6, 113), (41.8, 131), (43, 148), (39.4, 160), (31, 167.4), (21, 170.4), (11.4, 171)], [5, 6, 7, 7.6, 8.4, 9, 9.6, 10, 10.2, 10.2, 10], do=pn, z=4, g=1, pod=[K['pp']], kret=.5)
Z.galazki(sg, 6, 18, .15, .75, seed=5)
Z.splot('z-splot-podpotyliczny', U.g(ksztalt([(18, 33), (30, 29.6), (43, 33), (44, 45), (37, 55), (27, 56), (19, 47)], 1)), r=2.5, oczko=20, do=sg, ujscie=U((27, 52)), z=5, w='bok', seed=6, pod=[SUT])

# ================= PODPISY
def p(i, x, y, k, cel, pp=1): Z.podpis(i, x, y, k, U(cel), pp, w='bok')
XL, XR = 238, 806
p('z-szyjna-wewnetrzna', XL, 724, 'p', (-10.6, 164)); p('z-szyjna-zewnetrzna', XR, 380, 'l', (13, 106)); p('z-podobojczykowa', XR, 890, 'l', (27, 202.6)); p('z-szyjna-przednia', XL, 560, 'p', (-51, 137))
p('z-tarczowe-gorne', XL, 470, 'p', (-33.4, 104)); p('z-szyjna-gleboka', XR, 470, 'l', (39.6, 122)); p('z-splot-podpotyliczny', XR, 212, 'l', (40, 42)); p('z-kregowa', XR, 296, 'l', (6, 88))
p('z-splot-tarczowy', XL, 642, 'p', (-42, 158)); p('z-poprzeczne-szyi', XR, 562, 'l', (52, 149)); p('z-nadlopatkowa', XR, 652, 'l', (54, 187)); p('z-luk-zylny-szyi', XL, 806, 'p', (-45, 189.6)); p('z-ramienno-glowowa-lewa', XL, 890, 'p', (-18, 221))
p('z-twarzowa', XL, 300, 'p', (-54, 60.6)); p('z-zazuchwowa', XR, 128, 'l', (-9, 24))
p('z-tarczowa-srodkowa', 236, 600, 'p', (-22, 140), 2); p('z-tarczowa-dolna', 250, 850, 'p', (-31, 188), 2); p('z-tarczowe-najnizsze', 250, 920, 'p', (-35, 197), 2); p('z-krtaniowa-gorna', 250, 420, 'p', (-41, 97.2), 2)
p('z-mostkowo-obojczykowo-sutkowe', 600, 600, 'l', (0, 138), 2); p('z-kregowa--gg-miesniowe', 640, 430, 'l', (16, 93), 2); p('z-kregowa--gg-rdzeniowe', 640, 340, 'l', (9, 70), 2); p('z-kregowa-przednia', 470, 610, 'p', (-1.4, 126), 2)
p('z-jezykowa', 280, 380, 'p', (-40, 87), 2); p('z-potyliczna', 760, 70, 'l', (46, 18), 2); p('z-uszna-tylna', 600, 40, 'l', (9.4, 14), 2); p('z-pachowa', 760, 985, 'l', (47, 231), 2)
Z.przejscie('zatoki', 'z-szyjna-wewnetrzna', *U((17, 4.6)), 'g', 'Zatoki opony'); Z.przejscie('glowa-bok', 'z-twarzowa', *U((-64, 33)), 'g', 'Głowa z boku'); Z.przejscie('aorta-piersiowa', 'z-ramienno-glowowa-lewa', *U((-27, 246)), 'd', 'Żyła główna górna')
Z.przejscie('pacha', 'z-pachowa', *U((54, 246)), 'd', 'Pacha'); Z.przejscie('jezyk-gardlo', 'z-jezykowa', *U((-60, 80)), 'l', 'Język i gardło')
Z.zapisz()
