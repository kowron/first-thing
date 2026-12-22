#!/usr/bin/env python3
"""Tablica „ramie”, warstwa ŻYŁ (głębokie ramienia; powierzchowne blado dla orientacji). Fakty: Bochenek t. V, s. 489–491, 496, 498–501."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z6_wspolne import *
Z = warstwa4('ramie'); K, F, B, m = Z.m.K, Z.m.F, Z.m.B, Z.m.m; f = lambda *q: m(F, q); b = lambda *q: m(B, q)
W = dict(w='przod'); t = lambda i, n=0, w='przod': Z.tet.os(i, w)[n]
ra = t('t-ramienna')
# ż. pachowa od dolnego brzegu m. piersiowego większego (linia przerywana na podkładzie), po stronie przyśrodkowej i do przodu od tętnicy
pa = Z.zyla('z-pachowa', f((-3.62, 9.75), (-3.75, 7.6), (-4.25, 5.2), (-4.65, 3.7), (-4.85, 3.0)), (10.5, 12), z=6, tlo=True, poczatek='laczy', koniec='przeciety', **W)
# żż. ramienne: boczna i przyśrodkowa, z poprzecznymi połączeniami, łączą się na dolnym brzegu m. piersiowego większego
vb = Z.zyla('z-ramienne', f((-.05, 34.0), (-.38, 31.6), (-1.12, 28.6), (-1.68, 25.2), (-1.92, 21), (-2.12, 17), (-2.33, 13), (-2.62, 11.2), (-3.3, 10.2), (-3.64, 9.45)), [4.6, 5, 5.3, 5.5, 5.6, 5.8, 6, 6.2, 6.6, 7], do=pa, z=6, poczatek='laczy', **W)
vp = Z.zyla('z-ramienne', f((-.75, 34.5), (-1.32, 31.8), (-2.08, 28.7), (-2.62, 25.2), (-2.88, 21), (-3.12, 17), (-3.4, 13), (-3.62, 11), (-3.62, 9.75)), [5, 5.4, 5.8, 6, 6.2, 7.2, 7.6, 7.8, 8.2], do=pa, z=6, poczatek='laczy', klin=False, **W)
for y in (12.6, 15.2, 19.3, 22.4, 26.0, 29.4, 31.6):                # krótkie poprzeczne zespolenia przed tętnicą
    q = min(vp['c'], key=lambda c: abs(c[1]-F((0, y))[1])); e = min(vb['c'], key=lambda c: abs(c[1]-F((0, y-.5))[1])); Z.zyla('z-ramienne', [e, ((q[0]+e[0])/2, (q[1]+e[1])/2+2.5), q], 2.6, do=vp, zp=vb, z=6, klin=False, **W)
# spływ w zgięciu łokciowym: żż. promieniowe i łokciowe (tablica Przedramię)
pr = t('t-promieniowa'); lo = t('t-lokciowa')
Z.zyla('z-promieniowe', f((2.0, 37.35), (1.65, 36.65), (.85, 35.35), (.25, 34.4), (-.06, 33.6)), (4, 4.6), do=vb, z=6, tlo=True, poczatek='przeciety', klin=False, **W)
r2 = Z.zyla('z-promieniowe', f((1.1, 38.15), (.7, 37.45), (0, 36.2), (-.35, 35.2), (-.62, 34.0)), (4, 4.6), do=vp, z=6, tlo=True, poczatek='przeciety', klin=False, **W)
l1 = Z.zyla('z-lokciowe', f((-2.42, 37.45), (-1.92, 36.75), (-1.25, 35.5), (-.85, 34.5), (-.8, 34.0)), (4.2, 5), do=vp, z=6, tlo=True, poczatek='przeciety', klin=False, **W)
Z.zyla('z-lokciowe', f((-1.45, 38.1), (-1.0, 37.35), (-.45, 36.1), (-.35, 35.4)), (4.2, 4.6), do=r2, z=6, tlo=True, poczatek='przeciety', klin=False, **W)
Z.zyla('z-ramienne', f((-.1, 34.0), (-.4, 33.75), (-.85, 33.9)), 3., do=vp, zp=vb, z=6, klin=False, **W)
# ż. głęboka ramienia (para) i żż. poboczne łokciowe
gl = t('t-gleboka-ramienia')
g1, g2 = Z.towarzyszace('z-gleboka-ramienia', gl, (3.2, 4), b=.98, a=.12, z=4, g=1, pod=[unary_union([K[k] for k in ('ramienny', 'kruczo', 'kr', 'tr_p', 'dw1', 'dw2')]).buffer(5).buffer(-5)], do=vp, mostki=0, **W)
ug = t('t-poboczna-lokciowa-gorna'); ud = t('t-poboczna-lokciowa-dolna')
u1, u2 = Z.towarzyszace('z-poboczne-lokciowe', ug, (2.4, 3.4), a=.06, z=6, do=vp, pod=[K['kikut']], mostki=4, **W)
d1, d2 = Z.towarzyszace('z-poboczne-lokciowe', ud, (2.2, 3.2), a=.05, z=5, do=vp, pod=[K['kikut']], mostki=2, **W)
for q, do in (([(-.75, 18.5), (-1.3, 17.4), (-2.05, 16.4)], vb), ([(-.6, 22.6), (-1.2, 21.3), (-1.9, 20.3)], vb), ([(-.75, 28.6), (-1.0, 27.4), (-1.5, 26.4)], vb), ([(-3.55, 24.4), (-3.3, 23.2), (-2.82, 22)], vp)): Z.zyla('z-ramienne', f(*q), (1.4, 2.6), do=do, z=6, p=2, kret=.6, **W)      # żż. mięśniowe
# powierzchowne: ż. odłokciowa przebija powięź w połowie ramienia i uchodzi do przyśrodkowej ż. ramiennej; ż. odpromieniowa w bruździe bocznej m. dwugłowego
ba = Z.zyla('z-odlokciowa', f((-4.35, 38), (-4.6, 34.5), (-4.45, 31), (-4.1, 27), (-3.95, 23), (-3.85, 19.6), (-3.55, 17.2), (-3.2, 15.4)), (8, 9), do=vp, z=7, tlo=True, poczatek='przeciety', **W)
ce = Z.zyla('z-odpromieniowa', f((4.35, 38), (4.35, 34.5), (4.0, 31), (3.5, 27), (3.25, 22.5), (3.0, 18.5), (2.5, 14.6), (2.0, 10.6), (2.5, 7.2), (2.6, 3.4)), (7.2, 7), z=8, tlo=True, poczatek='przeciety', koniec='przeciety', **W)
mu = Z.zyla('z-posrodkowa-lokcia', f((3.85, 33.4), (2.2, 32.2), (.2, 30.6), (-2.2, 29.0), (-4.05, 26.9)), (6.6, 7.8), do=ba, zp=ce, z=8, tlo=True, klin=False, **W)
Z.zyla('z-posrodkowa-gleboka-lokcia', f((-.35, 32.6), (.05, 31.7), (.15, 30.5)), (4, 4.2), do=mu, zp=vb, z=7, tlo=True, **W)
# ================= TYŁ
W = dict(w='tyl'); t2 = lambda i, n=0: t(i, n, 'tyl')
r0 = t2('t-ramienna'); vr = Z.zyla('z-ramienne', Z.wzdluz(r0, bok=17), (7, 8), z=2, g=2, poczatek='laczy', koniec='laczy', pod=[K['tdl'], K['tobly']], **W); vl = Z.zyla('z-ramienne', Z.wzdluz(r0, bok=-15), (5.6, 6), z=2, g=2, poczatek='laczy', koniec='laczy', pod=[K['tdl'], K['tobly']], **W)
G1, G2 = Z.towarzyszace('z-gleboka-ramienia', t2('t-gleboka-ramienia'), (3.4, 4.2), a=.05, z=6, pod=[K['tdl']], do=vl, mostki=2, **W)
for i, a in (('t-poboczna-srodkowa', .06), ('t-poboczna-promieniowa', .05)): Z.towarzyszace('z-gleboka-ramienia', t2(i), (2, 3), a=a, z=6, do='z-gleboka-ramienia', pod=[K['tanc'], K['tb2'], K['ted']], mostki=3, **W)
P1, P2 = Z.towarzyszace('z-poboczne-lokciowe', t2('t-poboczna-lokciowa-gorna'), (2.3, 3.4), z=6, mostki=4, koniec='laczy', **W)
Z.towarzyszace('z-poboczne-lokciowe', t2('t-poboczna-lokciowa-dolna'), (1.8, 2.4), a=.05, b=.93, z=5, do='z-poboczne-lokciowe', mostki=3, **W)
# ================= podpisy
p = Z.podpis; a = dict(w='przod')
p('z-ramienne', 118, 470, 'p', F((-2.9, 20.6)), **a); p('z-gleboka-ramienia', 118, 375, 'p', F((-3.6, 13.4)), **a); p('z-poboczne-lokciowe', 118, 610, 'p', F((-4.2, 22.4)), **a)
p('z-pachowa', 118, 150, 'p', F((-3.85, 7)), **a); p('z-odpromieniowa', 440, 560, 'l', F((3.2, 21.6)), **a); p('z-odlokciowa', 118, 740, 'p', F((-4.15, 27.6)), **a); p('z-posrodkowa-lokcia', 440, 860, 'l', F((1.9, 32)), p=2, **a)
p('z-promieniowe', 458, 1090, 'l', F((1.6, 36.6)), p=2, **a); p('z-lokciowe', 118, 1075, 'p', F((-1.8, 36.5)), p=2, **a); p('z-posrodkowa-gleboka-lokcia', 118, 985, 'p', F((0, 31.8)), p=2, **a)
a = dict(w='tyl')
p('z-gleboka-ramienia', 905, 300, 'l', B((-1.1, 12.3)), **a); p('z-poboczne-lokciowe', 905, 520, 'l', B((-4.2, 19)), **a); p('z-ramienne', 905, 215, 'l', B((-3.3, 9.6)), p=2, **a)
Z.przejscie('pacha', 'z-pachowa', 300, 20, 'g', 'Bark i dół pachowy'); Z.przejscie('przedramie', 'z-promieniowe', 425, 1150, 'd', 'Przedramię'); Z.przejscie('zyly-kg', 'z-odpromieniowa', 470, 120, 'p', 'Żyły powierzchowne')
if __name__ == '__main__': zapisz_gladko(Z, 'ramie.zyly')
