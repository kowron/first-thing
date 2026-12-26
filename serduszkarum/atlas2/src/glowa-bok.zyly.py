#!/usr/bin/env python3
"""Tablica „glowa-bok”, warstwa ŻYŁ. Fakty: Bochenek t. V, s. 476–480 (ryc. 235, 236): ż. twarzowa prostolinijnie i ku tyłowi od tętnicy, zażuchwowa bocznie od t. szyjnej zewnętrznej, skroniowa powierzchowna od tyłu tętnicy."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z2_wspolne import *
Z = otworz('glowa-bok'); Z.skad = 'strona lewa, żyły powierzchowne'; m = Z.m; K = m.K; U = m.U; u = U.l; hd = t2.hd
t = lambda i, n=0: Z.tet.os(i, 'bok')[n]
V = lambda i, pts, r, **k: Z.zyla(i, u(pts), r, w='bok', **k)
OO = U.g(ksztalt(hd(*[(-86.5+16.5*math.cos(a), -14+19*math.sin(a)) for a in [i*math.pi/14 for i in range(28)]]), .8).intersection(t2.skora_glowy().buffer(-1.6)))
OO_b = OO.difference(U.g(box(-120, -60, -86.4, 10)))                        # część boczna i górna mięśnia okrężnego (przyśrodkowo żyła leży na wierzchu)

# ================= PNIE: szyjna wewnętrzna, twarzowa z kątową, zażuchwowa, szyjna zewnętrzna
sw = V('z-szyjna-wewnetrzna', [(2, 29), (.6, 40), (-.6, 52), (-3, 68), (-5.4, 88), (-7.4, 107), (-9, 124)], [12, 12.4, 12.6, 13.4, 14, 14.6, 14.8], z=8, pod=[K['dwt'], K['mos']], poczatek='cienki', zakryte=[(0, .115)])
zt = V('z-twarzowa', [(-83.4, 4), (-78.6, 13), (-71.6, 24.6), (-64, 36), (-56.8, 47.6), (-50.6, 58.6), (-46.2, 68), (-39.6, 75.4), (-30.6, 79.6), (-19, 84.6), (-5.6, 91)], [5.6, 6, 6.6, 7, 7.4, 7.8, 8.2, 8.8, 9.6, 10.6, 11.2], do=sw, z=9, pod=[K['jw']], poczatek='laczy')
zk = V('z-katowa', [(-90, -28.4), (-89.4, -20), (-87.4, -8), (-83.4, 4)], (4.8, 5.6), do=zt, z=9, klin=False, poczatek='laczy')
zz = V('z-zazuchwowa', [(-6.8, -5), (-6.8, 4), (-7.4, 15), (-9.2, 28), (-12.4, 42), (-17, 55), (-23, 68), (-30.4, 79.4)], [7.4, 7.6, 8, 8.2, 8.4, 8.4, 8.4, 8.8], do=zt, z=9, poczatek='laczy')
ez = V('z-szyjna-zewnetrzna', [(3.6, 61), (8.2, 76), (13.4, 96), (18, 114), (20.4, 124)], [8.4, 8.6, 9, 9.4, 9.6], z=10, poczatek='laczy')
V('z-szyjna-zewnetrzna', [(-10.8, 35), (-7.4, 45), (-2, 53.6), (3.8, 62.6)], (6.6, 7.2), do=ez, zp=zz, z=10, poczatek='laczy', klin=False)
kt = V('z-szyjna-zewnetrzna', [(15, 44.6), (9.6, 51.6), (3.8, 62.6)], (6.8, 7.4), do=ez, z=10, poczatek='laczy', klin=False)

# ================= OKOLICA OKA, NOSA, WARG
nb = V('z-nadbloczkowa', [(-85.4, -84), (-88.4, -72), (-90.6, -58), (-91, -45), (-90.6, -35), (-90, -26.4)], (2.4, 4.2), do=zk, z=9, kret=.7)
no = V('z-nadoczodolowa', [(-62, -45.4), (-69, -43), (-77, -39), (-84, -34.4), (-89.6, -25.6)], (3.2, 4.4), do=zk, z=9, pod=[OO_b], kret=.5, poczatek='laczy')
nn = V('z-nadoczodolowa', [(-79.6, -76), (-79, -64), (-77.6, -52), (-79, -39)], (1.8, 3), do=no, z=9, pod=[OO_b], kret=1.)
V('z-nosowo-czolowa', [(-79, -31.6), (-84, -31), (-89.4, -23.8)], (3, 3.6), do=zk, z=8, tlo=True, pod=[OO_b], poczatek='cienki')
V('z-powiekowe', hd((-79, -21.6), (-85, -24.8), (-91, -23.4), (-96.4, -17.4)), (1.4, 2.6), do=zk, z=9, kret=.4)
V('z-powiekowe', hd((-78.6, -3.4), (-82.6, .6), (-86, 6), (-87.4, 17.6)), (1.4, 2.6), do=zt, z=9, kret=.4)
for q, s in (([(-106, -14.6), (-99, -15.4), (-88.6, -13)], 1), ([(-111, -6), (-103, -8.4), (-95, -6.6), (-86.6, -4.6)], 2), ([(-104.4, 3), (-98, 1), (-91.6, 1.6), (-83.6, 3.6)], 3), ([(-102, 9.6), (-94.6, 10.2), (-87, 11.6), (-79.4, 11.6)], 4)):
    c = V('z-nosowe-zewnetrzne', q, (1.2, 2.5), do=zk if s < 3 else zt, z=9, kret=.7, seed=s); Z.galazki(c, 1, 9, .1, .5, seed=s)
wg = V('z-wargowe', [(-104, 18.4), (-96, 19.8), (-87.6, 22), (-79, 24.4), (-69, 28.6)], (1.8, 3.8), do=zt, z=9, pod=[K['jw'], K['dzw_w']], kret=.7)
wd = V('z-wargowe', [(-101, 41.6), (-93, 46), (-83, 47.6), (-71, 47), (-61, 49), (-54, 52.6)], (1.8, 4), do=zt, z=9, pod=[K['okm']], kret=.7)
for g, c, uj, s in ((hd((-107, 27.6), (-98, 27.8), (-89.6, 33.6), (-88, 40.6), (-97, 40.8), (-108, 37)), wg, (-98, 19.4), 7), (hd((-106, 46), (-97, 46.4), (-88, 46), (-90, 55), (-98, 58), (-106, 53)), wd, (-95, 45), 9)):
    Z.splot('z-wargowe', U.g(ksztalt(g, .6)), r=.85, oczko=13, do=c, ujscie=U(uj), z=9, w='bok', seed=s)

# ================= POLICZEK: głęboka twarzy, przyusznicze, poprzeczna twarzy, podbródkowa
V('z-gleboka-twarzy', [(-8, 19), (-20, 18.6), (-34, 22), (-47, 28), (-56, 34.4), (-61.6, 40)], (5.4, 6.4), do=zt, zp=zz, z=8, pod=[K['zuchwa'], K['zwacz']], poczatek='laczy')
for q, s in (([(-22, 36), (-32, 41), (-42, 47.6), (-52.6, 55)], 1), ([(-20, 49), (-30, 54), (-40, 59.4), (-48.8, 62.6)], 2)): c = V('z-twarzowa--gg-przyusznicze', q, (1.4, 3), do=zt, z=9, kret=.9, seed=s); Z.galazki(c, 2, 12, .1, .7, seed=s)
pt_ = Z.towarzyszace('z-poprzeczna-twarzy', t('t-poprzeczna-twarzy'), (1.7, 2.8), do=zz, z=9, b=.94, odst=1., w='bok', mostki=2)
pb = V('z-podbrodkowa', [(-97, 70), (-95.4, 80), (-88, 86.6), (-76, 85.6), (-64, 79.4), (-53, 74), (-43.4, 71.6)], (2., 4.8), do=zt, z=9, kret=.6)
for q, s in (([(-52, 82), (-54.4, 78), (-53.6, 74.4)], 1), ([(-44, 82), (-47, 77.6), (-48.6, 73)], 2), ([(-68, 88), (-67.6, 84), (-64.6, 79.8)], 3)): V('z-podbrodkowa', q, (1.4, 2.4), do=pb, z=9, kret=.4, seed=s)

# ================= DOPŁYWY Ż. ZAŻUCHWOWEJ
sp = V('z-skroniowe-powierzchowne', [(-6, -44), (-8, -32), (-8.2, -20), (-7, -10), (-6.8, -3.4)], [6.6, 6.6, 6.8, 7, 7.4], do=zz, z=9, poczatek='laczy', klin=False)
Sk = 'z-skroniowe-powierzchowne'
fr = V(Sk, [(-50, -116), (-58, -106), (-58.6, -92), (-52, -80), (-42, -71), (-31, -62), (-18, -55), (-6, -44)], [1.8, 2.6, 3.2, 3.8, 4.2, 4.6, 5, 5.4], do=sp, z=9, klin=False, kret=1.2)
pa = V(Sk, [(38, -113), (27, -104), (22.6, -90), (12, -78), (8, -64), (-.6, -54), (-6, -44)], [1.8, 2.8, 3.6, 4.2, 4.8, 5.2, 5.6], do=sp, z=9, klin=False, kret=1.2, seed=2)
f1 = V(Sk, [(-79.4, -58), (-69, -63), (-58, -66.6), (-45, -73.4)], (2.4, 3.4), do=fr, zp=nn, z=9, kret=1., seed=3, poczatek='laczy')          # zespolenie z ż. nadoczodołową
f2 = V(Sk, [(-24, -114), (-29, -102), (-38, -92), (-47, -84), (-53, -81.6)], (1.8, 3), do=fr, z=9, kret=1.2, seed=4)
p1 = V(Sk, [(-4, -114), (-6, -102), (-3, -90), (2, -78), (7.4, -66)], (2, 3.6), do=pa, z=9, kret=1.2, seed=5)
V(Sk, [(-24, -114), (-14, -117), (-4, -113)], (1.6, 1.8), do=p1, zp=f2, z=9, poczatek='laczy', kret=.8)                                      # sieć żylna sklepienia
V(Sk, [(-5, -98), (6, -101), (16, -99), (25.6, -99.6)], (1.7, 2), do=pa, zp=p1, z=9, poczatek='laczy', kret=.9, seed=7)
V(Sk, [(-66, -64), (-68, -76), (-63, -86), (-57.6, -90)], (1.8, 2.2), do=fr, zp=f1, z=9, poczatek='laczy', kret=.9, seed=8)
ss = V('z-skroniowa-srodkowa', [(-62, -45.4), (-53, -44.6), (-41, -42.4), (-29, -39.4), (-19.6, -32.6), (-14, -22.4), (-10, -13), (-6.9, -5.4)], (3.4, 5.6), do=zz, zp=no, poczatek='laczy', z=8, g=1, pod=[K['pow'].difference(U.g(box(-15, -21, 0, 4)))], kret=.7)
V('z-skroniowa-srodkowa', [(-25, -58), (-24.4, -50), (-20.6, -42), (-20, -33.6)], (1.8, 3), do=ss, z=8, g=1, pod=[K['pow']], kret=.7)
Z.splot('z-stawowe-zuchwy', U.g(ksztalt([(-23, -4), (-17, -8), (-11, -5), (-10.4, 2), (-13, 6.4), (-20, 5), (-24, 1)], .8)), r=1.3, oczko=12.5, do=zz, ujscie=U((-8, 2.4)), z=8, w='bok', seed=2)
for q, s in (([(5, -5.4), (1.4, -3), (-2.4, -2.4), (-6.6, .6)], 1), ([(3.6, 8.4), (-.4, 8), (-3.4, 9.4), (-7, 11.4)], 2)): V('z-przeduszne', q, (1.2, 2.4), do=zz, z=9, kret=.4, seed=s)
for q, s in (([(-26, 30.4), (-19, 27.4), (-9, 30.6)], 1), ([(-24, 38), (-19, 37.4), (-11, 39.6)], 2), ([(-1.6, 30), (-4, 27.4), (-8.8, 27)], 3)): c = V('z-przyusznicze', q, (1.3, 2.6), do=zz, z=9, kret=.6, seed=s); Z.galazki(c, 1, 9, .1, .5, seed=s)

# ================= TYŁ GŁOWY: uszna tylna i potyliczna -> korzeń tylny ż. szyjnej zewnętrznej; głęboka odnoga potylicznej -> szyjna wewnętrzna
ut = V('z-uszna-tylna', [(40.4, -86), (43, -77), (47, -65), (48.4, -50), (44, -36), (38.6, -23), (36, -10), (32.6, 3), (26, 15.6), (20, 27), (16.6, 37), (14.4, 45.6)], [1.6, 2.1, 2.7, 3.1, 3.6, 4, 4.2, 4.4, 4.6, 4.8, 5, 5.2], do=kt, z=10, kret=.8)
V('z-uszna-tylna', [(56, -56), (51.6, -46), (45, -37.6)], (1.8, 2.6), do=ut, z=10, kret=.9)
po = V('z-potyliczna', [(66.4, -42), (67.4, -26), (66, -10), (61.6, 6), (53.6, 20.6), (42.6, 32.6), (29, 40), (18, 43.4), (12, 48)], [2.6, 3.6, 4.4, 4.8, 5, 5.2, 5.6, 5.8, 6], do=kt, z=10, klin=False, kret=.8)
g1 = V('z-potyliczna', [(47, -98), (54, -88), (62, -76), (62.6, -58), (66.4, -42)], (1.8, 3), do=po, z=10, klin=False, kret=1.4)
V('z-potyliczna', [(82, -60), (79.6, -46), (74.4, -32), (66.4, -21)], (1.8, 3), do=po, z=10, kret=1.2, seed=2)
V('z-potyliczna', [(84, -2), (76, .6), (69, 2.4), (61.4, 7)], (1.5, 2.6), do=po, z=10, kret=1., seed=3)
V('z-potyliczna', [(43.8, -75), (48.6, -72.4), (53.6, -72.6), (58.2, -75.6), (61.6, -78.6)], (1.5, 1.9), do=g1, zp=ut, z=10, poczatek='laczy', kret=.8)
p2 = V(Sk, [(52.6, -90.4), (43, -93), (32, -91.4), (22.6, -89.6)], (2.4, 3.2), do=pa, zp=g1, z=9, kret=1., seed=6, poczatek='laczy')
V('z-potyliczna', [(58, -8), (54, 4), (47.4, 14), (37, 25), (24.6, 34.6), (10, 40.4), (-1.6, 46.6), (-1.4, 56)], [1.8, 2.8, 3.4, 3.8, 4, 4.2, 4.4, 4.4], do=sw, z=7, pod=[K['dwt'], K['mos_k'], K['czw']], kret=.6, p=1)
for c, n in ((fr, 4), (pa, 4), (g1, 3), (ut, 3), (po, 3), (f2, 2), (p1, 2), (p2, 2), (nb, 2)): Z.galazki(c, n, 13, .1, .75, seed=n+3)

# ================= PODPISY
def p(i, x, y, k, cel, pp=1): Z.podpis(i, x, y, k, U(cel), pp, w='bok')
p('z-twarzowa', 335, 862, 'p', (-43, 72)); p('z-zazuchwowa', 640, 690, 'l', (-12, 41)); p(Sk, 565, 345, 'l', (-8, -34)); p('z-szyjna-zewnetrzna', 836, 830, 'l', (11, 86)); p('z-szyjna-wewnetrzna', 400, 925, 'p', (-8, 113))
p('z-potyliczna', 836, 640, 'l', (47, 28)); p('z-uszna-tylna', 898, 512, 'l', (34, -2)); p('z-katowa', 128, 424, 'p', (-86.8, -5)); p('z-wargowe', 96, 610, 'p', (-96, 45)); p('z-podbrodkowa', 170, 842, 'p', (-84, 87)); p('z-gleboka-twarzy', 220, 720, 'p', (-58, 36.4))
p('z-nadbloczkowa', 160, 150, 'p', (-90.4, -60)); p('z-nadoczodolowa', 300, 250, 'l', (-68, -43.4)); p('z-nosowe-zewnetrzne', 96, 490, 'p', (-98, 1))
p('z-poprzeczna-twarzy', 400, 612, 's', (-38, 12.4), 2); p('z-skroniowa-srodkowa', 330, 300, 's', (-26, -38), 2); p('z-powiekowe', 260, 440, 'l', (-85, -13), 2); p('z-twarzowa--gg-przyusznicze', 420, 700, 's', (-36, 57), 2); p('z-stawowe-zuchwy', 380, 440, 'p', (-19, -2), 2)
p('z-przeduszne', 590, 420, 'l', (0, -3), 2); p('z-przyusznicze', 400, 590, 'p', (-19, 27.6), 2); p('z-nosowo-czolowa', 240, 380, 'l', (-84, -31), 2)
q = lambda t, i, x, y, k, n: Z.przejscie(t, i, *U((x, y)), k, n)
q('szyja', 'z-szyjna-wewnetrzna', -9, 129, 'd', 'Szyja'); q('szczekowa', 'z-gleboka-twarzy', -34, 32, 'l', 'Splot skrzydłowy'); q('oczodol', 'z-nosowo-czolowa', -121, -37, 'l', 'Oczodół')
Z.zapisz()
