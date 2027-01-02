#!/usr/bin/env python3
"""Tablica „oczodol”, warstwa ŻYŁ. Fakty: Bochenek t. V, s. 473–474 (żż. oczne górna i dolna, dopływy, zespolenia), s. 472 (zatoka jamista), s. 476–478 (ż. kątowa i jej dopływy)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z1_wspolne import *
Z = zyly('oczodol'); m = Z.m; K = m.K; V = Z.zyla; o, f = m.o, m.f_; G = K['galka']

# ================= OD GÓRY
W = dict(w='gora')
ja = V('z-zatoka-jamista', o([(662, 884), (664, 930), (672, 980), (694, 1026), (712, 1050)]), [11, 17, 20, 19, 13], z=5, tlo=True, pod=[K['wyr']], koniec='laczy', **W)
# ż. oczna górna: na granicy ściany przyśrodkowej i górnej, nad n. wzrokowym w bok, szczelina oczodołowa górna (pod skrzydłem mniejszym), zatoka jamista
og = V('z-oczna-gorna', o([(664, 250), (669, 320), (671, 400), (660, 470), (630, 528), (598, 576), (577, 628), (580, 682), (602, 744), (632, 806), (655, 862), (664, 912)]),
       [6.8, 7.2, 7.8, 8.4, 8.8, 9.2, 9.6, 9.8, 10, 10.2, 10.4, 10.6], do=ja, z=7, pod=[K['wyr'], K['sob_s']], **W)
nc = V('z-nosowo-czolowa', o([(634, 96), (640, 140), (650, 196), (664, 250)]), (5., 6.6), do=og, z=7, klin=False, pod=K['pas'], poczatek='przeciety', **W)
V('z-nosowo-czolowa', o([(716, 98), (700, 152), (684, 204), (667, 258)]), (4.2, 4.6), do=og, z=7, pod=K['pas'], poczatek='przeciety', **W)
# żż. sitowe przednia i tylna – jak tętnice tej samej nazwy
sp = V('z-sitowe', o([(812, 256), (814, 292), (794, 312), (768, 338), (738, 362), (708, 376), (671, 388)]), [3, 3.6, 4, 4.4, 4.8, 5, 5.2], do=og, z=5, pod=[K['sob'], K['mrm']], kret=.3, **W)
V('z-sitowe', o([(756, 280), (760, 312), (764, 340)]), (1.3, 2.4), do=sp, z=5, kret=.3, **W); V('z-sitowe', o([(756, 392), (752, 372), (744, 358)]), (1.3, 2.2), do=sp, z=5, kret=.3, **W); V('z-sitowe', o([(846, 288), (836, 276), (816, 286)]), (1.2, 2.), do=sp, z=5, **W)
st = V('z-sitowe', o([(792, 500), (768, 518), (742, 530), (712, 532), (684, 520), (648, 500)]), [2.6, 3.2, 3.8, 4.2, 4.4, 4.6], do=og, z=5, pod=[K['sob'], K['mrm']], kret=.3, **W)
V('z-sitowe', o([(786, 590), (766, 570), (750, 550), (738, 531)]), (1.4, 2.6), do=st, z=5, kret=.4, **W)
# ż. łzowa – wzdłuż m. prostego bocznego, jak t. łzowa
lz = V('z-lzowa', o([(312, 226), (318, 262), (338, 296), (366, 338), (396, 390), (432, 452), (486, 540), (534, 604), (579, 646)]), [3, 3.8, 4.6, 5, 5.4, 5.8, 6.2, 6.6, 7], do=og, z=7, pod=K['gl'], kret=.3, **W)
for q, r in (([(404, 262), (404, 306), (396, 352), (394, 388)], 2.8), ([(366, 250), (366, 296), (366, 336)], 2.6), ([(312, 326), (340, 352), (376, 358)], 2.4)): V('z-lzowa', o(q), (1.3, r), do=lz, z=7, kret=.5, **W)
# gałęzie mięśniowe – z mięśni prostych i skośnego
M_ = 'z-oczna--gg-miesniowe'
m1 = V(M_, o([(566, 250), (590, 288), (620, 330), (644, 372), (668, 410)]), (1.8, 4.2), do=og, z=7, kret=.5, **W)
V(M_, o([(596, 254), (606, 284), (618, 326)]), (1.1, 2.2), do=m1, z=7, kret=.4, **W); V(M_, o([(552, 292), (582, 298), (606, 310)]), (1.1, 2.), do=m1, z=7, kret=.4, **W)
V(M_, o([(720, 396), (714, 430), (694, 452), (664, 462)]), (1.6, 3.4), do=og, z=7, kret=.5, **W)
V(M_, o([(690, 650), (672, 612), (646, 580), (606, 566)]), (1.8, 3.6), do=og, z=7, kret=.5, **W)
V(M_, o([(664, 710), (640, 714), (612, 712), (586, 700)]), (1.8, 3.4), do=og, z=7, kret=.4, **W)
V(M_, o([(474, 604), (510, 640), (546, 676), (582, 690)]), (1.8, 3.6), do=og, z=7, kret=.5, **W)
# ż. oczna dolna – przy dnie oczodołu, pod gałką i n. wzrokowym; dwie gałęzie
KO = K['kosc'].difference(K['jama'])
od = V('z-oczna-dolna', o([(430, 420), (446, 470), (470, 524), (498, 584), (524, 650), (556, 716), (596, 780), (634, 846), (664, 930)]), [4.4, 5, 5.6, 6.2, 6.6, 6.6, 6.6, 6.8, 7], do=ja, z=3, g=1, pod=[G, K['mrl'], K['wyr']], **W)
for q, r in (([(340, 330), (380, 368), (430, 420)], 3.), ([(420, 316), (420, 368), (433, 426)], 2.8), ([(520, 330), (492, 384), (447, 462)], 3.), ([(372, 420), (408, 446), (450, 478)], 2.6), ([(600, 420), (556, 470), (482, 548)], 2.8)): V('z-oczna-dolna', o(q), (1.5, r), do=od, z=3, g=1, pod=[G, K['mrl'], K['n2']], kret=.6, **W)
V('z-oczna-dolna', o([(524, 648), (492, 646), (456, 654), (420, 676), (392, 706)]), [5.4, 5, 5, 5, 5], z=3, g=1, zp=od, pod=[KO, K['mrl']], koniec='przeciety', **W)
# ż. środkowa siatkówki – wychodzi z nerwu nieco do przodu od tętnicy i sama dąży do zatoki jamistej
cr = V('z-srodkowa-siatkowki', o([(518, 438), (529, 466), (539, 492), (536, 516), (530, 552), (540, 606), (556, 668), (582, 726), (612, 784), (644, 850), (666, 940)]), [3, 3.4, 3.6, 3.8, 4, 4.2, 4.2, 4.2, 4.2, 4.2, 4.2], do=ja, z=6, pod=[G, K['wyr'], ksztalt([tuple(q) for q in o([(505, 450), (575, 450), (585, 506), (512, 506)])])], **W)
for q in ([(396, 372), (432, 412), (474, 424), (518, 438)], [(476, 304), (512, 350), (506, 396), (518, 438)], [(612, 326), (602, 376), (562, 412), (518, 438)]): V('z-srodkowa-siatkowki', o(q), (1.5, 2.6), do=cr, z=6, pod=G, kret=.5, **W)

# ================= POWIEKI OD PRZODU: ż. kątowa i jej związek z ż. nosowo-czołową
W = dict(w='przod')
tw = V('z-twarzowa', f([(97, 1004), (96, 1036), (102, 1074), (112, 1112)]), [6, 6.2, 6.4, 6.4], z=5, tlo=True, koniec='przeciety', poczatek='laczy', **W)
ka = V('z-katowa', f([(128, 896), (116, 924), (104, 956), (98, 990), (97, 1008)]), [5.4, 5.6, 5.8, 6, 6.1], do=tw, z=5, klin=False, tlo=True, **W)
nb = V('z-nadbloczkowa', f([(98, 778), (104, 812), (114, 850), (128, 896)]), (2.6, 4.8), do=ka, z=5, klin=False, tlo=True, kret=.4, **W); V('z-nadbloczkowa', f([(134, 780), (126, 816), (116, 852)]), (1.6, 2.6), do=nb, z=5, tlo=True, kret=.4, **W)
no = V('z-nadoczodolowa', f([(292, 846), (250, 850), (206, 860), (162, 878), (128, 898)]), (2.6, 4.6), do=ka, z=5, klin=False, tlo=True, kret=.4, **W)
for q in ([(240, 784), (228, 818), (214, 857)], [(198, 782), (200, 820), (196, 863)], [(300, 796), (282, 824), (262, 849)]): V('z-nadoczodolowa', f(q), (1.4, 2.6), do=no, z=5, tlo=True, kret=.5, **W)
V('z-nosowo-czolowa', f([(120, 916), (140, 912), (160, 906), (184, 898), (206, 890)]), [4.6, 4.6, 4.6, 4.6, 4.6], z=4, zp=ka, koniec='laczy', zakryte=[(.36, 1)], **W)
pg = V('z-powiekowe', f([(322, 930), (290, 932), (250, 930), (204, 926), (164, 926), (112, 938)]), (1.6, 3.), do=ka, z=5, tlo=True, kret=.3, **W)
pd = V('z-powiekowe', f([(318, 966), (280, 986), (236, 994), (190, 992), (146, 1004), (98, 1036)]), (1.6, 3.2), do=tw, z=5, tlo=True, kret=.3, **W)
Z.galazki(pg, 5, 12, .1, .8, strona=1, seed=2); Z.galazki(pd, 5, 12, .1, .8, strona=-1, seed=3)

# ================= PODPISY
p = Z.podpis; I = 'gora'; X = 880; Y = 150; c = lambda x, y: m.O((x, y)); c1 = m.F_
p('z-oczna-gorna', X, 640, 'l', c(655, 482), w=I); p('z-nosowo-czolowa', 540, 70, 'p', c(638, 124), w=I); p('z-sitowe', X, 330, 'l', c(790, 316), w=I); p('z-sitowe', X, 545, 'l', c(772, 516), 2, w=I)
p('z-lzowa', Y, 480, 'p', c(404, 404), w=I); p('z-oczna-dolna', Y, 590, 'p', c(500, 590), w=I); p('z-oczna--gg-miesniowe', X, 440, 'l', c(708, 440), w=I); p('z-srodkowa-siatkowki', X, 850, 'l', c(560, 678), w=I)
p('z-zatoka-jamista', 560, 1090, 'p', c(676, 994), w=I)
I = 'przod'; p('z-nosowo-czolowa', 392, 1010, 'l', c1((150, 909)), w=I); p('z-katowa', 40, 975, 'p', c1((103, 962)), w=I); p('z-twarzowa', 40, 1080, 'p', c1((99, 1056)), w=I); p('z-nadbloczkowa', 96, 742, 'p', c1((104, 812)), w=I); p('z-nadoczodolowa', 204, 740, 'l', c1((232, 810)), w=I); p('z-powiekowe', 290, 1086, 'l', c1((230, 994)), w=I)
Z.przejscie('zatoki', 'z-zatoka-jamista', 690, 1122, 'd', 'Zatoki opony'); Z.przejscie('szczekowa', 'z-oczna-dolna', 236, 692, 'l', 'Splot skrzydłowy'); Z.przejscie('glowa-bok', 'z-twarzowa', 130, 1140, 'd', 'Głowa z boku')
zapisz_gladko(Z, 'oczodol.zyly')
