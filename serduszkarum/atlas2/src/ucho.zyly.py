#!/usr/bin/env python3
"""Tablica „ucho”, warstwa ŻYŁ. Fakty: Bochenek t. V, s. 473 (żż. błędnika przeważnie do zatoki skalistej dolnej; ta tuż poniżej opuszki górnej do ż. szyjnej wewnętrznej), 478 (ż. rylcowo-sutkowa: odpowiada tętnicy,
wychodzi z otworu rylcowo-sutkowego, zespala się z żż. oponowymi środkowymi, uchodzi do zażuchwowej), 482–483 (opuszka górna w dole szyjnym), 485 (ż. kanalika ślimaka do opuszki górnej)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z2_wspolne import *
Z = otworz('ucho'); m = Z.m; K = m.K; U, W = m.U, m.W
t = lambda i, w, n=0: Z.tet.os(i, w)[n]
J = lambda i, q, r, **k: Z.zyla(i, U.l(q), r, w='jama', **k); P_ = lambda x, y: U((x, y))
F = lambda i, q, r, **k: Z.zyla(i, W.l(q), r, w='przekroj', **k); Q_ = lambda x, y: W((x, y))

# ================= JAMA BĘBENKOWA od strony bocznej
sw = J('z-szyjna-wewnetrzna', [(2.4, 14.6), (2.4, 18), (2, 23), (1.4, 29.2)], [40, 36, 28, 27], z=5, g=1, tlo=True, poczatek='cienki', koniec='przeciety')      # opuszka górna w dole szyjnym
zz = J('z-zazuchwowa', [(-6.2, 20.6), (-5.4, 24.6), (-5, 29.2)], (11, 12), z=8, tlo=True, poczatek='przeciety', koniec='przeciety')
om = Z.towarzyszace('z-oponowe-srodkowe', t('t-oponowa-srodkowa', 'jama'), (4.4, 5.4), a=.06, odst=.4, z=8, w='jama', tlo=True, koniec='przeciety', zakryte=[(P_(-17.4, -9.8), P_(-17.8, -4.4))], mostki=0)
rs = J('z-rylcowo-sutkowa', [(-1.6, -6), (1.4, -5.8), (4.6, -5), (7.2, -2.7), (8.2, .8), (8.5, 6), (8.6, 12), (8.6, 18.4), (8.2, 21.6), (5.4, 24.6), (.4, 26), (-5, 26.6)], [2.6, 3, 3.4, 3.8, 4.2, 4.4, 4.6, 4.8, 5, 5.2, 5.4, 5.6], do=zz, z=9, poczatek='laczy')
J('z-rylcowo-sutkowa', [(-16.4, -11.8), (-14.2, -12), (-11.8, -12.2), (-9.8, -11), (-7.4, -8.2), (-4.8, -6.5), (-1.6, -6)], (3.2, 2.6), do=rs, zp=om[1], z=9, klin=False, poczatek='laczy', kret=.3)          # zespolenie z żż. oponowymi środkowymi
for q, sd in (([(18.4, 9), (15.4, 10.4), (12.2, 9.6), (8.6, 11)], 1), ([(15.6, 5), (12.4, 3.8), (8.5, 5.2)], 2), ([(15, 18), (12, 16), (8.7, 16.2)], 3), ([(5, -.4), (5.6, 1.8), (6.6, 4), (8.5, 6.4)], 4)): J('z-rylcowo-sutkowa', q, (1.4, 2.8), do=rs, z=9, kret=.7, seed=sd)

# ================= PRZEKRÓJ CZOŁOWY: błędnik -> przewód słuchowy wewnętrzny -> zatoka skalista dolna -> poniżej opuszki górnej
iw = F('z-szyjna-wewnetrzna', [(-15.6, 14.6), (-16, 16.2), (-16.3, 17.7)], [30, 27, 23], z=5, tlo=True, poczatek='cienki', koniec='przeciety')
zs = F('z-zatoka-skalista-dolna', [(-46, -1), (-41.6, 3.4), (-36.6, 6.4), (-30.4, 9.4), (-24, 13), (-16.4, 17.6)], [8, 10, 11, 11.6, 12, 12.4], do=iw, z=6, tlo=True, poczatek='przeciety')
b1 = F('z-blednika', [(-10, 6.4), (-13.6, 6.2), (-16.6, 4.2), (-20.4, 2.7), (-25, 2.7), (-31, 2.9), (-35.6, 4.2), (-38.4, 5.4)], [2, 2.8, 3.4, 4, 4.4, 4.6, 4.8, 5], do=zs, z=7, kret=.4)
b2 = F('z-blednika', [(-6.4, -5.6), (-10, -6.2), (-15, -5.7), (-19.6, -3), (-24, -.6), (-31, -.8), (-37, .4), (-41.6, 3.4)], [1.8, 2.6, 3.2, 3.6, 4, 4.4, 4.6, 4.8], do=zs, z=7, kret=.4)
F('z-blednika', [(-8, -13.4), (-11.4, -13.4), (-14.4, -9.6), (-14.6, -5.8)], (1.5, 2.6), do=b2, z=7); F('z-blednika', [(-4.8, -9.2), (-7.4, -8.4), (-9.6, -6.2)], (1.3, 2.2), do=b2, z=7); F('z-blednika', [(-11.4, 1), (-13.8, 1.2), (-16, 3.8)], (1.4, 2.4), do=b1, z=7)
ks = F('z-kanalika-slimaka', [(-12.6, 3.6), (-10.6, 3.2), (-9, 5.4), (-10, 8.4), (-12.4, 10.6), (-14.6, 14)], [2.2, 3, 3.6, 4, 4.2, 4.6], do=iw, z=7, zakryte=[(Q_(-9.7, 8), Q_(-13, 11.2))])

# ================= PODPISY
def p(i, w, V, x, y, k, cel, pp=1): Z.podpis(i, x, y, k, V(cel), pp, w=w)
p('z-rylcowo-sutkowa', 'jama', U, 905, 640, 'l', (8.5, 19.6)); p('z-oponowe-srodkowe', 'jama', U, 226, 90, 'p', (-20.2, -15.6)); p('z-szyjna-wewnetrzna', 'jama', U, 668, 684, 'l', (3.6, 22.4)); p('z-zazuchwowa', 'jama', U, 420, 690, 'p', (-5.6, 23), 2)
p('z-blednika', 'przekroj', W, 210, 880, 's', (-33, -.6)); p('z-kanalika-slimaka', 'przekroj', W, 560, 1130, 'l', (-13.8, 12.6)); p('z-zatoka-skalista-dolna', 'przekroj', W, 130, 1100, 'l', (-33, 8.2)); p('z-szyjna-wewnetrzna', 'przekroj', W, 490, 1184, 'l', (-14.4, 17.6), 2)
q = lambda t, i, V, pt, k, n, d: Z.przejscie(t, i, V(pt)[0]+d[0], V(pt)[1]+d[1], k, n)
q('szczekowa', 'z-oponowe-srodkowe', U, (-20, 24), 'd', 'Splot skrzydłowy', (-116, 56)); q('glowa-bok', 'z-zazuchwowa', U, (18, 29.4), 'd', 'Głowa z boku', (60, 0)); q('szyja', 'z-szyjna-wewnetrzna', U, (1.4, 29), 'd', 'Szyja', (76, 2)); q('zatoki', 'z-zatoka-skalista-dolna', W, (-46, -1), 'g', 'Zatoki opony', (-6, 66))
Z.zapisz()
