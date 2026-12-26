#!/usr/bin/env python3
"""Tablica „szczekowa”, warstwa ŻYŁ: splot skrzydłowy. Fakty: Bochenek t. V, s. 465 (żż. oponowe środkowe podwójne, przez otwór kolcowy), 478–479 (żż. szczękowe po stronie przyśrodkowej wyrostka kłykciowego), 481 (splot: od dołu skrzydłowo-podniebiennego do szyjki żuchwy; dopływy = gałęzie t. szczękowej; odpływ: żż. szczękowe i ż. głęboka twarzy)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z2_wspolne import *
from _Z1_wspolne import siec
Z = otworz('szczekowa'); Z.n = 'Splot skrzydłowy'; Z.la = 'plexus pterygoideus'; m = Z.m; K = m.K; U = m.U; u = m.u; HD = t2.HD; HU = m.HU; hd = t2.hd
t = lambda i, n=0: Z.tet.os(i, 'bok')[n]
V = lambda i, pts, r, **k: Z.zyla(i, u(pts), r, w='bok', **k)
ZU, CZ, SB = K['zuchwa'], K['czaszka'], K['skb']; PK = CZ.difference(box(*U((-60, -14)), *U((0, 9))))

# ================= ODPŁYW: ż. zażuchwowa i twarzowa (blado – z innych tablic), żż. szczękowe
tw = V('z-twarzowa', [(-86, 13), (-80, 23), (-71.6, 34), (-62.6, 44.4), (-54.2, 54.8), (-46.8, 65), (-40.4, 74), (-33.4, 80.4), (-24, 83.6), (-14, 87)], [7.4, 8.4, 9.4, 10, 10.6, 11.2, 12, 13, 14.6, 15.6], z=9, tlo=True, koniec='przeciety', poczatek='przeciety')
zz = V('z-zazuchwowa', [(-6.4, -18), (-4, -7), (-1.6, 4), (-.8, 16), (-1, 29), (-3, 43), (-7, 57), (-13, 69.6), (-23.4, 83)], [9.4, 9.6, 10, 11.4, 11.6, 11.6, 11.6, 11.8, 12], do=tw, z=9, poczatek='przeciety')
sz = [V('z-szczekowe', q, (6.4, 7.8), do=zz, z=7, pod=[ZU], poczatek='laczy') for q in ([(-21, 8.8), (-15, 7.8), (-8, 8.4), (-1.4, 11.4)], [(-21, 16), (-15, 16.4), (-8, 18.6), (-1, 23.6)])]

# ================= SPLOT SKRZYDŁOWY: na m. skrzydłowym bocznym i (w głębi) między oboma mm. skrzydłowymi; obwód = oś (tam wpadają dopływy)
OBW = [(-20.4, 8.8), (-22.6, 4.4), (-27, 1.4), (-32, .4), (-37, -.6), (-42, -.4), (-46.4, 1.8), (-48.8, 6), (-47.6, 11.6), (-44.8, 16.6), (-41.4, 21.6), (-36.6, 25.4), (-31.4, 24.8), (-27.4, 21), (-23.6, 17.4), (-20.4, 16)]
SR = [([(-27, 1.4), (-28.8, 6), (-26.4, 10.4), (-28, 15.6), (-27.4, 21)], 3.5), ([(-35, -.2), (-32.8, 4.6), (-35, 9.6), (-32.4, 15), (-34, 19.6), (-33, 25)], 3.7), ([(-42.4, -.4), (-40.4, 5.6), (-42, 10.6), (-39.6, 15.6), (-39.4, 23.4)], 3.3),
      ([(-20.6, 9.6), (-26.4, 10.4)], 3.4), ([(-26.4, 10.4), (-30.6, 8.4), (-35, 9.6)], 2.8), ([(-35, 9.6), (-38.6, 11.6), (-42, 10.6), (-47.8, 10.8)], 3.3), ([(-28, 15.6), (-32.4, 15)], 3), ([(-32.4, 15), (-36, 16.8), (-39.6, 15.6)], 2.6), ([(-28.8, 6), (-32.8, 4.6)], 2.7), ([(-40.4, 5.6), (-44.4, 6.4), (-48.6, 6.4)], 2.7)]
sp = siec(Z, 'z-splot-skrzydlowy', [(u(OBW), 4.4)]+[(u(q), r) for q, r in SR], r=4, do=sz[0], ujscie=HU(-20.6, 8.8), z=7, w='bok', zmien=.12, luz=.8, pole=U.g(ksztalt(hd(*OBW), 1)).buffer(6))
OS = lambda x, y: os_splotu(sp, HU(x, y))
Z.zyla('z-splot-skrzydlowy', [OS(-23.6, 17.4), HU(-21, 16)], (4.6, 6), do=sz[1], z=7, w='bok', poczatek='laczy')
siec(Z, 'z-splot-skrzydlowy', [(u(q), r) for q, r in (([(-31.4, 24.8), (-29.4, 30), (-31.6, 35.4), (-30, 40.6)], 3.2), ([(-26.4, 20), (-24.4, 26), (-26, 31.4), (-28.6, 36.4), (-31.4, 35.4)], 3), ([(-29.4, 30), (-25.4, 29.4)], 2.6), ([(-37, 25.4), (-35, 30.4), (-31.4, 34.4)], 2.6))], r=3, do=sp, ujscie=OS(-31.4, 24.8), z=5, g=1, w='bok', pod=[SB, K['skrz']], luz=.6)

# ================= DOPŁYWY (odpowiadają gałęziom t. szczękowej)
OP = 'z-oponowe-srodkowe'; om = t('t-oponowa-srodkowa'); F, C = 't-oponowa-srodkowa--g-czolowa', 't-oponowa-srodkowa--g-ciemieniowa'
pn = Z.towarzyszace(OP, om, (3.4, 4), do=sp, a=.17, odst=.6, z=5, w='bok', pod=[SB, PK], zakryte=[(HU(-25, -14), HU(-23.6, -4.6))], mostki=0)
gf = Z.towarzyszace(OP, t(F), (1.5, 3.2), do=OP, odst=.5, z=5, w='bok', pod=[CZ], mostki=3, kret=.6); gc = Z.towarzyszace(OP, t(C), (1.5, 3), do=OP, odst=.5, z=5, w='bok', pod=[CZ, K['tt']], mostki=3, kret=.6)
for i, n, c, b in ((F, 1, gf, -4), (F, 2, gf, 4), (F, 3, gf, -4), (C, 1, gc, 4), (C, 3, gc, -4), (C, 4, gc, 4)):
    q = Z.wzdluz(t(i, n), b, .06, .96); d = min(gf+gc, key=lambda v: Z._najbl(v, q[-1])[1]) if len(q) > 1 else None; Z.zyla(OP, q+[Z._najbl(d, q[-1]) and d['c'][Z._najbl(d, q[-1])[0]]], (1., 2.2), do=d, z=5, w='bok', pod=[CZ, K['tp'], K['tt']], kret=.6)
SG = 'z-skroniowe-glebokie'
t1 = V(SG, [(23, -41), (12, -34), (0, -28.6), (-12, -24.6), (-23, -18), (-29.6, -7), (-30.4, .2)], [2.2, 3, 3.6, 4, 4.4, 4.6, 5], do=sp, z=8, pod=[K['tt'], K['luk']], kret=.8)
V(SG, [(3, -35), (-6, -31.4), (-15, -24)], (1.4, 2.6), do=t1, z=8, kret=.7); V(SG, [(21, -22), (10, -20.6), (0, -22), (-9, -25.6)], (1.4, 2.6), do=t1, z=8, kret=.7, pod=[K['tt']])
t2_ = V(SG, [(-63.6, -59), (-62.8, -48), (-58, -35), (-52.6, -23), (-46, -12), (-40.4, -.4)], (1.8, 5), do=sp, z=8, pod=[K['tp']], kret=.8)
V(SG, [(-70, -44), (-66.6, -36), (-60, -29), (-53, -23)], (1.4, 2.6), do=t2_, z=8, pod=[K['tp']], kret=.6); V(SG, [(-54, -44), (-49, -34), (-50, -25), (-49.4, -18)], (1.4, 2.6), do=t2_, z=8, kret=.7)
Z.towarzyszace('z-zwaczowe', t('t-zwaczowa'), (1.8, 2.6), do=sp, a=.12, odst=.8, z=8, w='bok', mostki=2, kret=.4)
zd = V('z-zebodolowa-dolna', [(-67, 71.4), (-60, 68.2), (-52, 64), (-44, 58.4), (-37.6, 50.8), (-32.8, 41.6), (-30.2, 34.6), (-28.4, 25), (-26, 20)], [3.4, 4.2, 4.6, 5, 5.2, 5.6, 6, 6.2, 6.2], do=sp, z=6)
for x, y, dx in ((-41, 55.8, 0), (-46, 60, 0), (-50.6, 63, 0), (-55.4, 65.8, 0), (-60.6, 68.4, 0), (-65, 70.2, 0)): V('z-zebodolowa-dolna', [(x-1.4, y-5.2), (x-.6, y-2.4), (x+.6, y)], (1.2, 2), do=zd, z=6)
V('z-zebodolowa-dolna', [(-92, 81), (-84, 77), (-76, 75.6), (-69.4, 74.4), (-66.4, 71)], (1.6, 3.2), do=zd, z=8, klin=False, kret=.7); V('z-zebodolowa-dolna', [(-98, 60), (-89, 65.4), (-81, 70.4), (-75.6, 75.4)], (1.4, 2.6), do=Z.czesci[-1], z=8, kret=.7)
zg = V('z-zebodolowe-gorne', [(-83, 27), (-76, 31), (-69, 31.4), (-61, 32), (-54.4, 29.4), (-51, 21), (-48.6, 13.4), (-48, 9)], [2, 2.8, 3.2, 3.6, 4, 4.4, 4.6, 4.8], do=sp, z=8, kret=.4, zakryte=[(HU(-54.4, 26), HU(-51, 20.4))])
V('z-zebodolowe-gorne', [(-60, 37), (-54.6, 32.6), (-49.6, 23), (-47.4, 14)], (1.6, 3), do=sp, z=7, pod=[K['pol']], kret=.4)
for x, y in ((-59, 31.8), (-64.4, 31.8), (-70.6, 31.2), (-76, 31)): V('z-zebodolowe-gorne', [(x-1, y+4), (x-.4, y+2), (x+.6, y)], (1., 1.8), do=zg, z=8)
kp = V('z-klinowo-podniebienna', [(-48.4, -8.8), (-49.2, -5), (-47.6, 2.4)], (5, 5), do=sp, z=6, tlo=True, poczatek='przeciety')
V('z-oczna-dolna', [(-83, -.6), (-74, -2.6), (-65, -2.4), (-57, -.6), (-49, 3.4)], (3, 5), do=sp, z=8, tlo=True, kret=.5)
gt = V('z-gleboka-twarzy', [(-43, 19.4), (-47, 27), (-51.4, 34.4), (-57, 40.4), (-63.6, 43.2)], (6.4, 7.6), do=tw, zp=sp, z=8, poczatek='laczy')
for c, n in ((t1, 3), (t2_, 3)): Z.galazki(c, n, 15, .05, .6, seed=n)

# ================= SCHEMAT odpływu: numery dopływów te same co numery gałęzi t. szczękowej
W = dict(w='schemat'); S_ = lambda i, pts, r, **k: Z.zyla(i, pts, r, **W, **k); L_ = LineString(krzywa(m.SCH[2:], 2.))
g_, d_ = (L_.parallel_offset(14, s, join_style=1) for s in ('right', 'left'))
def bieg(g):
    n = int(g.length/12); q = [g.interpolate(i/n, normalized=True).coords[0] for i in range(n+1)]; return q if q[0][0] > q[-1][0] else q[::-1]
gora, dol = sorted((bieg(g_), bieg(d_)), key=lambda q: q[2][1])
sr = S_('z-zazuchwowa', [(955, 902), (953, 950), (954, 985), (959, 1030), (963, 1062)], (6.8, 8.6), z=7, poczatek='przeciety', koniec='przeciety')
s1 = S_('z-szczekowe', [(903, 974), (928, 968), (953, 968)], (4.6, 5.4), do=sr, z=7, poczatek='laczy'); s2 = S_('z-szczekowe', [(903, 1003), (928, 1000), (956, 1002)], (4.6, 5.4), do=sr, z=7, poczatek='laczy')
pr = [([gora[i], ((gora[i][0]+dol[j][0])/2+e, (gora[i][1]+dol[j][1])/2), dol[j]], 2.4) for i, j, e in ((1, 1, 3), (3, 2, -2), (3, 5, 2), (5, 6, -2), (7, 6, 2), (7, 9, -2), (9, 11, 2), (11, 12, 0)) if i < len(gora) and j < len(dol)]
ss = siec(Z, 'z-splot-skrzydlowy', [(gora+[((gora[-1][0]+dol[-1][0])/2-3, (gora[-1][1]+dol[-1][1])/2-4)]+dol[::-1], 3.2)]+pr, r=3, do=s1, ujscie=(903, 974), z=7, w='schemat', zmien=.1, pole=L_.buffer(18))
S_('z-splot-skrzydlowy', [os_splotu(ss, (893, 1004)), (903, 1003)], 4, do=s2, z=7, poczatek='laczy')
def q(i, pts, r, nr, x, y, **k): S_(i, pts[:-1]+[os_splotu(ss, pts[-1])], r, do=ss, z=7, **k); Z.podpis(i, x, y, 's', pts[0], 1, nr, 'schemat')
S_(OP, [(893, 910), (898, 948), os_splotu(ss, (900, 974))], (2.6, 3), do=ss, z=7, poczatek='przeciety'); q(OP, [(880, 912), (884, 948), (888, 978)], (2.6, 3), '3', 866, 900, poczatek='przeciety')
q('z-zebodolowa-dolna', [(914, 1064), (908, 1034), (894, 1006)], (3.4, 3.8), '4', 930, 1060, poczatek='przeciety'); q('z-zwaczowe', [(866, 1046), (872, 1030), (872, 1014)], (2, 2.8), '5', 862, 1066)
S_(SG, [(842, 926), (848, 958), os_splotu(ss, (858, 986))], (2.2, 3), do=ss, z=7); q(SG, [(804, 920), (814, 948), (820, 972)], (2.2, 3), '6', 830, 908)
q('z-zebodolowe-gorne', [(738, 1010), (754, 994), (768, 978)], (2.2, 3), '9', 722, 1006); q('z-klinowo-podniebienna', [(718, 884), (724, 900), (734, 920)], (3.6, 4), '13', 700, 893, tlo=True, poczatek='przeciety')
S_('z-gleboka-twarzy', [os_splotu(ss, (812, 1000)), (800, 1024), (772, 1036), (734, 1037), (700, 1030)], (4.6, 5.2), zp=ss, z=7, poczatek='laczy', koniec='przeciety')

# ================= PODPISY
def p(i, x, y, k, cel, pp=1): Z.podpis(i, x, y, k, HU(*cel), pp, w='bok')
p('z-splot-skrzydlowy', 112, 560, 'p', (-44.6, .6)); p('z-szczekowe', 850, 728, 'l', (-5, 9.6)); p(OP, 250, 196, 'p', (-46, -68)); p(SG, 238, 380, 'p', (-55.4, -29)); p('z-zebodolowe-gorne', 92, 660, 'p', (-66, 31.6)); p('z-gleboka-twarzy', 90, 765, 'p', (-54, 37.6))
p('z-zebodolowa-dolna', 300, 1092, 'p', (-50, 62.8)); p('z-zwaczowe', 850, 792, 'l', (-17, 38)); p('z-zazuchwowa', 850, 650, 'l', (-1.2, 8)); p('z-twarzowa', 128, 960, 'p', (-49, 62))
p('z-klinowo-podniebienna', 300, 500, 'p', (-48.8, -7), 2); p('z-oczna-dolna', 110, 480, 'p', (-73, -2.6), 2); Z.podpis('z-gleboka-twarzy', 752, 1062, 's', (752, 1038), 1, w='schemat'); Z.podpis('z-splot-skrzydlowy', 770, 905, 's', (800, 975), 2, w='schemat'); Z.podpis('z-szczekowe', 930, 1022, 's', (930, 1001), 2, w='schemat')
q = lambda t, i, pt, k, n, d=(0, 0): Z.przejscie(t, i, HU(*pt)[0]+d[0], HU(*pt)[1]+d[1], k, n)
q('szyja', 'z-twarzowa', (-12, 91), 'd', 'Szyja', (0, 10)); q('glowa-bok', 'z-zazuchwowa', (-11, -15), 'g', 'Głowa z boku', (212, 28)); q('jama-nosowa', 'z-klinowo-podniebienna', (-50.4, -8.6), 'l', 'Jama nosowa', (-390, -92))
Z.zapisz()
