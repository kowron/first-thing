#!/usr/bin/env python3
"""Tablica „podudzie”, warstwa ŻYŁ. Fakty: Bochenek t. V, s. 513–516, 522–526."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z7_wspolne import *
Z = otworz('podudzie'); K, F, B = Z.m.K, Z.m.F, Z.m.B; V = Z.zyla
PP, PT, ST, PG, OD, OS, GS = 'z-piszczelowe-przednie', 'z-piszczelowe-tylne', 'z-strzalkowe', 'z-przeszywajace-goleni', 'z-odpiszczelowa', 'z-odstrzalkowa', 'z-grzbietowe-stopy'
# ================= PRZÓD
W = dict(w='przod', z=5); f = lambda *q: m(F, q); t = lambda i, n=0: Z.tet.os(i, 'przod')[n]
pg = K['pi'].intersection(box(0, 0, 500, F((0, 9))[1]))
pk = V('z-podkolanowa', f((-.1, 6.3), (-.2, 4), (.0, 1.6), (.2, -2.9)), (10, 11), koniec='laczy', poczatek='laczy', **{**W, 'z': 2}, g=2, pod=[K['pi'], K['ud'], K['rz'], K['wr']])
pn = V(PP, f((1.98, 8.7), (1.8, 7.5), (1.0, 6.4), (-.12, 5.6)), (8.4, 9.4), do=pk, poczatek='laczy', koniec='laczy', pod=[pg, K['ta']], **W)               # pojedynczy, krótki, gruby pień
pp = para(Z, PP, t('t-piszczelowa-przednia'), (5, 6), mostki=5, a=.115, b=1, ujscie=F((1.98, 8.75)), do=pn, poczatek='laczy', pod=[pg, K['ehl'], K['ta']], **W)
para(Z, GS, t('t-grzbietowa-stopy'), (4.4, 5), mostki=1, a=.0, b=1, do=PP, poczatek='przeciety', pod=[K['ehl']]+K['edls'], **W)
od = V(OD, f((-1.7, 41.2), (-1.85, 38), (-2.1, 34.6), (-2.45, 29), (-2.9, 22), (-3.6, 14.5), (-4.3, 8), (-4.7, 3), (-4.6, -2.4)), (6, 7.4), koniec='przeciety', poczatek='przeciety', kret=.8, **{**W, 'z': 8})
for q, i in (([(-2.8, 23.4), (-1.6, 21.6), (-.4, 20.6), (1.05, 19.8)], 0), ([(-3.95, 11.2), (-2.4, 12.4), (-.6, 12.6), (1.4, 11.9)], 0), ([(-2.3, 31.4), (-1.5, 29.8), (-.6, 28.8), (.4, 28.2)], 0)):
    V(PG, f(*q)[::1], (3.8, 3.6), zp=od, do=pp[i], poczatek='laczy', pod=[K['ta']], kret=.4, **W)
# ================= TYŁ (mięsień brzuchaty i płaszczkowaty usunięte)
W = dict(w='tyl', z=6); f = lambda *q: m(B, q); t = lambda i, n=0: Z.tet.os(i, 'tyl')[n]
pk = V('z-podkolanowa', f((-.1, 5.6), (-.25, 3), (-.35, 0), (-.3, -1.9)), (11.4, 12), koniec='przeciety', poczatek='laczy', **{**W, 'z': 6.5})
pn = V(PT, f((.35, 9.9), (.1, 8.4), (-.1, 5.6)), (9.2, 10.4), do=pk, klin=False, poczatek='laczy', pod=[K['sol']], **{**W, 'z': 6.5})
V(PP, f((2.05, 8.1), (1.75, 7.45), (1.1, 6.6), (-.12, 4.9)), (8, 9), do=pk, poczatek='laczy', zakryte=[(0, .28)], pod=[K['sol']], **{**W, 'z': 6.5})
pt = para(Z, PT, t('t-piszczelowa-tylna'), (5, 6.4), mostki=6, a=.10, b=1, ujscie=B((.36, 9.95)), do=pn, poczatek='laczy', pod=[K['sol']], **W)
for i, a_ in (('z-podeszwowe-boczne', 't-podeszwowa-boczna'), ('z-podeszwowe-przysrodkowe', 't-podeszwowa-przysrodkowa')):
    q = Z.wzdluz(t(a_), 0, .62, 1); V(i, q+[Z.punkt(pt[0 if 'boczne' in i else 1], .004)], (4.2, 5), do=pt[0 if 'boczne' in i else 1], klin=False, poczatek='laczy', zakryte=[(0, .6)], **W)
sn = V(ST, f((1.72, 13.6), (1.25, 12.5), (.85, 11.5), (.7, 10.9)), (6, 6.4), do=pt[0], poczatek='laczy', **W)                                  # jeden bardzo krótki pień
para(Z, ST, t('t-strzalkowa'), (3.6, 5), mostki=4, a=.18, b=1, ujscie=B((1.72, 13.65)), do=sn, pod=[K['fhl']], **W)
od = V(OD, f((-3.2, 38.6), (-3.05, 34.4), (-3.2, 29), (-3.9, 22), (-4.75, 14.5), (-5.0, 8), (-4.7, 3), (-4.75, -1.8)), (6, 7.4), koniec='przeciety', poczatek='laczy', kret=.8, **{**W, 'z': 8})
sk = gt(B, ksztalt(Z.m.SK_B, .1)); n = LineString(od['c']).buffer(30).difference(sk.buffer(-.6)); od['czyst'] = n
for q in ([(-3.2, 29.2), (-2.6, 27.9), (-1.9, 27.2), (-1.3, 26.8)], [(-3.75, 23), (-2.9, 21.6), (-2.0, 20.8), (-1.2, 20.5)], [(-4.7, 15), (-3.4, 14.4), (-2.0, 14.6), (-.75, 14.9)]):
    V(PG, f(*q), (3.8, 3.8), zp=od, do=pt[1], poczatek='laczy', pod=[K['fdl']], kret=.4, **W)
os_ = V(OS, f((2.9, 43), (2.45, 41), (1.85, 38.6), (1.5, 36), (1.35, 32.6)), (5, 6), koniec='przeciety', poczatek='laczy', **{**W, 'z': 8})
V(PG, f((1.42, 34.4), (1.7, 33.6), (2.0, 33.0)), (3.6, 3.8), zp=os_, do=Z.os(ST, 'tyl')[2], poczatek='laczy', **W)
V(OS, f((1.5, 5.0), (1.35, 3.4), (.85, 1.4), (-.32, -.5)), (6.6, 7.6), do=pk, poczatek='przeciety', **{**W, 'z': 8})
# ================= podpisy
p = Z.podpis; w = 'przod'
p(PP, 402, 520, 'l', F((1.9, 18)), w=w); p(OD, 66, 330, 'p', F((-4.1, 10)), w=w); p(PG, 66, 560, 'p', F((-1.6, 21.6)), w=w); p(GS, 372, 1055, 'l', F((.2, 40.2)), w=w); p('z-podkolanowa', 400, 110, 'l', F((.1, 0)), p=2, w=w)
w = 'tyl'
p('z-podeszwowe-przysrodkowe', 866, 1100, 'l', B((-2.4, 41.2)), p=3, w=w); p('z-podeszwowe-boczne', 866, 1040, 'l', B((-1.8, 41.2)), p=3, w=w)
p(PT, 918, 560, 'l', B((-1.0, 22.4)), w=w); p(ST, 566, 600, 'p', B((2.7, 19.4)), w=w); p(PP, 566, 190, 'p', B((1.4, 7)), w=w); p('z-podkolanowa', 590, 60, 'p', B((-.2, 1)), w=w); p(PG, 918, 690, 'l', B((-2.7, 28)), w=w)
p(OD, 918, 300, 'l', B((-5, 9)), w=w); p(OS, 628, 985, 'p', B((1.75, 38)), w=w); p(OS, 566, 120, 'p', B((1.2, 2.6)), p=2, w=w); p(PG, 628, 860, 'p', B((1.7, 33.6)), p=2, w=w)
j = Z.przejscie; j('kolano', 'z-podkolanowa', F((0, 0))[0], 18, 'g', 'Kolano'); j('kolano', 'z-podkolanowa', B((-.3, 0))[0], 18, 'g', 'Kolano'); j('stopa', GS, F((-.6, 0))[0], 1130, 'd', 'Stopa'); j('stopa', PT, B((-1.6, 0))[0], 1165, 'd', 'Stopa'); j('zyly-kd', OD, 60, 690, 'l', 'Żyły powierzchowne')
zapisz_gladko(Z, 'podudzie.zyly')
