#!/usr/bin/env python3
"""Żyły tablicy „krezkowe”: ż. krezkowa górna i dolna z dopływami (Bochenek t. V, s. 538–540). Punkty od obwodu do ujścia.
Ujęcie „gorna” – jednostki tablicy, „dolna” – cm (V) jak w krezkowe.py."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z3_wspolne import *
import atlaslib; _d0 = atlaslib._d; atlaslib._d = lambda g, tol=.14: _d0(g, tol*1.9)      # lżejszy plik (jak przy tętnicach)
Z, K = warstwa('krezkowe', 'Żyły krezkowe'); m = Z.m; V, vv, siec, NT = m.V, m.vv, m.siec, m.NT
blisko = lambda os_: (lambda c: (lambda p: min(c, key=lambda q: math.dist(p, q))))(krzywa(os_, 4))
def proste(cz, ts, kier, dl, r=(.8, 2.0), **kw):
    """Żyłki ze ściany jelita grubego do żyły brzeżnej cz."""
    for j, a in enumerate(ts):
        p = Z.punkt(cz, 1-a); q = kier(p); l = math.dist(p, q) or 1; ux, uy = (q[0]-p[0])/l, (q[1]-p[1])/l; d = min(l, dl)*(1+.12*math.sin(j*2.3)); o = (1 if j % 2 else -1)*.12
        Z.zyla(cz['id'], [(p[0]+ux*d, p[1]+uy*d), (p[0]+(ux-uy*o)*d*.5, p[1]+(uy+ux*o)*d*.5), p], r, do=cz, z=cz['z'], w=cz['w'], **kw)
# ================= ż. krezkowa górna: po prawej stronie tętnicy i nieco do przodu od niej
W = 'gorna'; N = lambda i, q, r, **kw: Z.zyla(i, q, r, **{**dict(z=5.5, w=W), **kw}); do1 = blisko(m.OK1)
zak = [K['trz'].intersection(box(0, 0, 600, 289)), K['mk'].intersection(box(0, 0, 600, 283))]
sm = N('z-krezkowa-gorna', [(204, 628), (222, 640), (244, 625), (264, 582), (279, 524), (284, 455), (277, 382), (267, 316), (262, 268), (262, 236)], [4, 5, 7, 9.5, 12, 13.5, 14.5, 15.5, 16, 16], z=6.5, koniec='cienki', pod=zak)
osm = sm['c']; gdzie = lambda y: min(osm[:int(len(osm)*.9)], key=lambda q: abs(q[1]-y))
# jelito czcze i kręte: żyły przy tętnicach, łuki tuż pod łukami tętniczymi
J = 'z-jelita-czczego-i-kretego'
for i in range(NT):
    u = i+.27; p0 = siec(i+.2, .05); e = gdzie(p0[1]-(13 if i < 9 else 6)); N(J, [siec(u+.03, .56), siec(u, .38), siec(u, .19), p0, e], (4.2-.1*i, 6.2-.14*i), do=sm)
luk = lambda us, a, b: [q for u in us for q in (siec(u+.27, a), siec(u+.42, a+(b-a)*.72), siec(u+.72, b), siec(u+1.06, a+(b-a)*.72))]
L1 = N(J, ([siec(-.42, .61), siec(-.12, .66)]+luk(range(NT-1), .548, .668)+[siec(NT-.75, .555), siec(NT-.5, .69), siec(NT-.35, .74)])[::-1], (2.8, 3.4), koniec='laczy', poczatek='laczy')
L2 = N(J, (luk([x+.5 for x in range(-1, NT-1)], .668, .785)+[siec(NT-.35, .70)])[::-1], (2.4, 2.8), koniec='laczy', poczatek='laczy')
for j in range(34):
    u = -.60+(NT-.1)*j/33; tp = (u-.27+.5) % 1; v0 = .672+.112*math.sin(math.pi*tp)**.8
    N(J, [siec(u+.02, 1.035), siec(u+.04, (v0+1)/2), siec(u, v0+.003)], (.9, 1.6), p=1 if j % 2 else 2, koniec='laczy')
# okrężnicza środkowa
MC = 'z-okreznicza-srodkowa'
mc = N(MC, [(242, 230), (238, 262), (243, 297), (268, 334)], (7, 8.4), do=sm)
ml = N(MC, [(452, 224), (428, 202.5), (388, 190), (338, 192), (294, 208), (262, 226), (241, 238)], (3.4, 6), do=mc); mr = N(MC, [(170, 243), (184, 212), (207, 198.5), (231, 211), (241, 236)], (4, 5.4), do=mc)
m2 = N(MC, [(410, 189), (381, 172.5), (347, 168.5), (311, 175), (289, 191), (284, 212)], (2.8, 3.8), do=ml)
# okrężnicza prawa
RC = 'z-okreznicza-prawa'; rc = N(RC, [(200, 398), (226, 393.5), (256, 395), (281, 397)], (6.4, 8), do=sm)
ra = N(RC, [(170, 243), (164, 270), (166, 309), (179, 358), (200, 398)], (3.6, 5.2), do=rc, zp=mr); rd = N(RC, [(160, 500), (164, 459), (180, 421), (204, 396)], (3.6, 5.2), do=rc)
# krętniczo-okrężnicza
IC = 'z-kretniczo-okreznicza'; ic = N(IC, [(204, 569), (232, 546), (266, 506), (284, 468)], (7, 8.8), do=sm)
ico = N(IC, [(160, 500), (165, 536), (182, 562), (206, 567)], (3.6, 5), do=ic, zp=rd); icj = N(IC, [(204, 628), (192, 606), (196, 584), (207, 566)], (4, 5), do=ic, zp=sm)
ica = N(IC, [(96, 639), (116, 623), (142, 611), (172, 586), (196, 575)], (1.4, 4.8), do=ic); icp = N(IC, [(116, 678), (142, 656), (158, 628), (170, 590)], (1.8, 4.4), do=ica, zakryte=[(0, .4)])
wy = N('z-wyrostka-robaczkowego', [(185, 747), (167.5, 722), (161, 690), (161, 660), (157, 631)], (1.8, 3.8), do=icp, pod=[K['kret']])
for a, d in ((.2, (-14, 14)), (.4, (-13, 20))): p = Z.punkt(wy, a); N('z-wyrostka-robaczkowego', [(p[0]+d[0], p[1]+d[1]), (p[0]+d[0]*.6, p[1]+d[1]*.4), p], (.9, 1.8), do=wy)
for cz, ts in ((mr, (.36, .6)), (m2, (.3, .52, .7, .9)), (ml, (.76, .9)), (ra, (.3, .5, .7, .88)), (rd, (.4, .62, .85)), (ico, (.35, .6))): proste(cz, ts, do1, 54)
p = Z.punkt(ica, .35); N(IC, [(p[0]-15, p[1]-26), (p[0]-8, p[1]-12), p], (.9, 2), do=ica)
# ================= ż. krezkowa dolna: na lewo od tętnicy, wyżej oddala się od niej i kryje za trzustką
W = 'dolna'; N = lambda i, q, r, **kw: Z.zyla(i, vv(*q), r, **{**dict(z=5.5, w=W), **kw}); do2 = blisko(vv(*(m.OK2+m.ODB[1:])))
gd = N('z-glowna-dolna', ((-1.35, 104.6), (-1.7, 107), (-1.8, 111), (-1.95, 116.3)), [21, 22, 22.5, 23], koniec='przeciety', z=3.5, pod=[K['dwu2']], tlo=True)
bl = N('z-biodrowa-wspolna', ((3.6, 100.5), (2.5, 101.9), (1.1, 103.2), (-.3, 104.1), (-1.4, 105.0)), (14.5, 17), do=gd, z=3.5, tlo=True, poczatek='przeciety', pod=[K['mocz']]); N('z-biodrowa-wspolna-prawa', ((-3.75, 100.9), (-3.2, 102.1), (-2.4, 103.4), (-1.45, 105.1)), (14.5, 17), do=gd, z=3.5, tlo=True, poczatek='przeciety')
kd = N('z-krezkowa-dolna', ((2.33, 101.6), (2.62, 103.7), (2.85, 105.6), (3.5, 107.3), (4.55, 108.8), (5.25, 110.2), (5.45, 112.0), (5.2, 113.9), (4.4, 115.4), (3.2, 116.2)), [7.6, 8.2, 8.6, 9, 9.4, 9.8, 10, 10, 10, 10], koniec='przeciety')
og = N('z-odbytnicza-gorna', ((.65, 96.9), (1.12, 98.45), (1.75, 99.85), (2.33, 101.6)), (6.4, 7.6), do=kd, pod=[K['odb'], K['okr2']])
for s, q in ((1, ((1.2, 90.6), (1.52, 92.2), (1.45, 94.0), (1.1, 95.7), (.65, 96.9))), (-1, ((-1.25, 90.6), (-1.58, 92.2), (-1.38, 94.1), (-.55, 95.9), (.6, 96.95)))):
    c = N('z-odbytnicza-gorna', q, (2.4, 5), do=og, pod=[K['odb'].buffer(-7)])
    for a in (.5, .32, .14): p = ((Z.punkt(c, a)[0]-600)/m.k-4.6, 121.5-(Z.punkt(c, a)[1]-34)/m.k); N('z-odbytnicza-gorna', ((p[0]-s*.95, p[1]-.95), (p[0]-s*.45, p[1]-.5), p), (1.0, 2.0), do=c, z=5.5)
LC = 'z-okreznicza-lewa'; lc = N(LC, ((6.0, 108.75), (5.3, 108.75), (4.45, 108.65)), (6, 7), do=kd)
la = N(LC, ((6.1, 117.05), (7.35, 116.6), (7.85, 115.6), (7.25, 114.1), (6.3, 112.4), (6.05, 110.6), (5.75, 108.8)), (3.2, 5.6), do=lc); ld = N(LC, ((7.7, 104.0), (8.0, 105.6), (7.6, 107.35), (6.75, 108.35), (5.9, 108.75)), (3.4, 5), do=lc)
lm = N(LC, ((7.45, 107.7), (8.3, 109.0), (8.55, 110.5), (8.1, 111.9), (6.8, 113.25)), (2.8, 3.6), do=la, zp=ld)
ES = 'z-esicze'; e1 = N(ES, ((6.7, 102.45), (5.45, 103.6), (4.3, 104.6), (2.75, 105.1)), (4.8, 6), do=kd); e2 = N(ES, ((4.95, 100.05), (4.3, 101.0), (3.45, 102.2), (2.6, 103.5)), (4.4, 5.6), do=kd); e3 = N(ES, ((2.95, 99.95), (2.75, 100.8), (2.37, 101.9)), (4, 5), do=kd)
l1 = N(ES, ((7.7, 104.0), (7.45, 103.3), (6.7, 102.45)), (3.2, 4), do=e1, zp=ld); l2 = N(ES, ((4.95, 100.05), (5.45, 99.95), (6.2, 99.95), (6.95, 100.4), (7.3, 101.35), (6.7, 102.45)), (3, 3.6), do=e1, zp=e2)
l3 = N(ES, ((2.95, 99.95), (3.55, 99.1), (4.35, 99.05), (4.95, 100.05)), (2.8, 3.4), do=e2, zp=e3); l4 = N(ES, ((1.35, 98.95), (1.95, 99.45), (2.95, 99.95)), (2.6, 3.4), do=e3, zp=og)
for cz, ts in ((la, (.52, .68, .82, .95)), (lm, (.3, .5, .7)), (ld, (.5, .7, .9)), (l1, (.5,)), (l2, (.33, .5, .68, .86)), (l3, (.4, .6)), (l4, (.5,))): proste(cz, ts, do2, 52)
# ================= podpisy
p = lambda i, x, y, kk, c, pr=1: Z.podpis(i, x, y, kk, c, pr, w='gorna'); q = lambda i, x, y, kk, c, pr=1: Z.podpis(i, x, y, kk, V(c), pr, w='dolna')
p('z-krezkowa-gorna', 34, 455, 'p', (283, 440)); p(MC, 34, 215, 'p', (239, 256)); p(RC, 34, 360, 'p', (236, 394)); p(IC, 34, 550, 'p', (234, 544)); p('z-wyrostka-robaczkowego', 34, 712, 'p', (161, 690)); p(J, 450, 790, 'l', siec(8.27, .40))
q('z-krezkowa-dolna', 1000, 260, 'l', (5.45, 112.2)); q(LC, 1000, 345, 'l', (6.2, 111.8)); q(ES, 1000, 470, 'l', (5.3, 103.7)); q('z-odbytnicza-gorna', 640, 690, 'p', (1.5, 99.35)); q('z-glowna-dolna', 640, 420, 'p', (-1.7, 107.6), 2); q('z-biodrowa-wspolna', 640, 600, 'p', (.6, 103.55), 2)
Z.przejscie('pien-trzewny', 'z-krezkowa-dolna', 800, 142, 'g', 'Trzustka'); Z.przejscie('wrotna', 'z-krezkowa-gorna', 70, 96, 'g', 'Żyła wrotna'); Z.przejscie('miednica-meska', 'z-odbytnicza-gorna', 640, 800, 'd', 'Miednica')
Z.zapisz()
