#!/usr/bin/env python3
"""Tablica „jama-nosowa”, warstwa ŻYŁ: ż. klinowo-podniebienna. Fakty: Bochenek t. V, s. 481 (przez otwór klinowo-podniebienny do splotu skrzydłowego), 478 (podniebienna zewnętrzna);
t. IV, s. 21 (sploty jamiste małżowin, najsilniejsze na dolnej), 23 (żyły śluzówki biegną drogą tętnic: przednie i górne przez żż. sitowe do ż. ocznej górnej, tylne i dolne do splotu skrzydłowego)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z2_wspolne import *
Z = otworz('jama-nosowa'); m = Z.m; K = m.K; V, V2, V3 = m.V, m.V2, m.V3
S = lambda i, q, r, **k: Z.zyla(i, V.l(q), r, w='sciana', **k)
P = lambda i, q, r, **k: Z.zyla(i, V2.l(q), r, w='przegroda', **k)
KP = 'z-klinowo-podniebienna'

# ================= ŚCIANA BOCZNA: odpływ przez otwór klinowo-podniebienny do splotu skrzydłowego (w otwartym dole)
ps = S('z-splot-skrzydlowy', [(8.6, -20.4), (6.2, -16), (3.4, -13.6), (1.4, -13)], (6.4, 7.4), z=6, tlo=True, koniec='przeciety', poczatek='laczy')
Z.splot('z-splot-skrzydlowy', V.g(ksztalt([(2, -22.4), (8.6, -22), (9.6, -16), (8.4, -9), (6.8, -4.6), (4, -7), (2.4, -14)], .8)), r=2, oczko=16, do=ps, z=6, w='sciana', tlo=True, seed=4)
kp = S(KP, [(17, -22.6), (14, -22.3), (11, -21.8), (8.4, -20.2)], [6.6, 7, 7.2, 7.4], do=ps, z=7, poczatek='laczy')
v1 = S(KP, [(44.6, -31.4), (38, -28.2), (30, -25.8), (23, -23.8), (17, -22.6)], [2, 3.2, 4.2, 5, 5.6], do=kp, z=7, klin=False, kret=.8, poczatek='cienki')
v2 = S(KP, [(48.6, -10.2), (39, -11.6), (29.4, -10.2), (21, -9.8), (16.8, -12.4), (15.4, -17), (14.6, -22)], [2, 3.4, 4.4, 5, 5.4, 5.6, 5.8], do=kp, z=7, kret=.8)
v3 = S(KP, [(44, -5), (32, -4.8), (21, -5), (16.4, -7.2), (15.6, -11.4), (16.2, -14)], (1.8, 3.8), do=v2, z=7, kret=.6, pod=[K['md']])
v4 = S(KP, [(44, -21), (36, -19), (26, -18), (19.4, -18), (15.4, -18.4)], (1.6, 3.4), do=v2, z=7, kret=.5, pod=[K['ms'], K['md']])
v5 = S(KP, [(29.4, -35.2), (23, -33), (20.4, -29.6), (20.2, -26), (21, -23.4)], (1.8, 3.4), do=v1, z=6, kret=.5, pod=[K['ms'].intersection(box(*V((0, -29.5)), *V((40, -20))))])
v6 = S(KP, [(-19.6, -12), (-13.4, -20.6), (-6, -25.4), (2, -26.8), (9, -26.2), (13.4, -22.6)], (1.8, 3.6), do=kp, z=7, kret=.5)
for kl, d, r, sd in (('md', v2, 1.9, 3), ('ms', v1, 1.6, 5)):          # sploty jamiste małżowin
    Z.splot(KP, K[kl].buffer(-9), r=r, oczko=19, do=d, z=6, w='sciana', seed=sd)
W_ = dict(w='sciana', z=6, tlo=True)
s1 = Z.zyla('z-sitowe', V.l([(73, -7.6), (66.4, -18), (58.6, -29.4), (52, -39), (47.4, -45.6), (45.6, -49.4), (42.4, -50), (36, -51.2), (30, -52.8)]), [1.8, 2.6, 3.4, 4, 4.4, 4.8, 5, 5.2, 5.2], koniec='przeciety', zakryte=[(V((47.4, -45.4)), V((45.2, -50)))], **W_)
Z.zyla('z-sitowe', V.l([(53.4, -8), (51, -18), (48, -28), (47.2, -38), (47.6, -45.2)]), (1.4, 3), do=s1, kret=.8, **W_); Z.zyla('z-sitowe', V.l([(62.4, -13), (59, -21), (54.6, -30), (52.6, -38)]), (1.4, 2.6), do=s1, kret=.6, **W_)
s2 = Z.zyla('z-sitowe', V.l([(17, -37.4), (20.8, -38.8), (24.6, -42), (24.2, -48), (20.6, -50.4), (14.4, -52)]), (1.6, 4.2), koniec='przeciety', zakryte=[(V((24.6, -45)), V((23.6, -49)))], **W_); Z.zyla('z-sitowe', V.l([(38, -39.4), (32, -41), (24.8, -41.8)]), (1.4, 2.6), do=s2, kret=.6, **W_)
for c, n in ((v1, 3), (v2, 3), (v3, 3), (v4, 2), (v6, 3)): Z.galazki(c, n, 15, .1, .75, seed=n)

# ================= PRZEGRODA: żyły biegną jak tt. nosowe tylne przegrody
np_ = P(KP, [(53.6, 6), (52.6, 2), (50.4, -2.6), (44.6, -6.2), (36.8, -11.4), (28, -18.6), (19, -26), (11.4, -30)], [2, 2.6, 3.2, 3.8, 4.4, 5, 5.6, 6], z=6, koniec='przeciety', kret=.8)
n1 = P(KP, [(49, -31.4), (40.6, -29.4), (32.6, -30.4), (25, -28.4), (18.4, -26.6)], (1.8, 3.6), do=np_, z=6, kret=1.1); P(KP, [(11, -3.6), (13, -8.4), (17.6, -14.4), (22.6, -22.6)], (1.6, 3.2), do=np_, z=6, kret=.7); n3 = P(KP, [(62, -11), (54, -14.4), (45, -15.4), (36.4, -18), (28.8, -18)], (1.5, 3.2), do=np_, z=6, kret=.9, seed=2)
P(KP, [(39.6, -37.4), (34.4, -35.4), (29.6, -29.8)], (1.3, 2.6), do=n1, z=6, kret=.6)
W2 = dict(w='przegroda', z=6, tlo=True)
a1 = Z.zyla('z-sitowe', V2.l([(72, -8), (65.6, -17.6), (58.4, -28.6), (51.4, -38.6), (46.6, -45.6), (45, -49), (41, -51)]), (1.6, 4), koniec='cienki', zakryte=[(.86, 1)], **W2); Z.zyla('z-sitowe', V2.l([(60, -11), (54.6, -18), (48.6, -28), (46.2, -38), (47, -45)]), (1.3, 2.8), do=a1, kret=.6, **W2)
Z.zyla('z-sitowe', V2.l([(31.6, -35.6), (27.4, -38.6), (25.4, -44), (24.6, -48.4), (22, -51)]), (1.3, 3), koniec='cienki', zakryte=[(.72, 1)], **W2)
for c, n in ((np_, 4), (n1, 2), (n3, 2)): Z.galazki(c, n, 11, .15, .75, seed=n)

# ================= PODNIEBIENIE MIĘKKIE: początek ż. podniebiennej zewnętrznej (ku migdałkowi)
pz = Z.zyla('z-podniebienna-zewnetrzna', V3.l([(1.4, 66), (4, 59), (9.6, 53.6), (16, 52), (22.4, 55), (26, 60)]), (1.8, 4.4), z=6, w='podniebienie', tlo=True, koniec='przeciety')
for q in ([(4, 47.6), (8.6, 49), (12, 52.4)], [(17, 45.6), (16, 48.6), (17.4, 52)], [(10.6, 61), (11.4, 57), (13, 53)]): Z.zyla('z-podniebienna-zewnetrzna', V3.l(q), (1.3, 2.6), do=pz, z=6, w='podniebienie', tlo=True, kret=.4)

# ================= PODPISY
def p(i, w, U, x, y, k, cel, pp=1, **kw): Z.podpis(i, x, y, k, U(cel), pp, w=w, **kw)
p(KP, 'sciana', V, 92, 300, 'p', (12.4, -22.2)); p('z-splot-skrzydlowy', 'sciana', V, 92, 470, 'p', (3.6, -13.8)); p('z-sitowe', 'sciana', V, 836, 170, 'l', (52, -39)); p('z-sitowe', 'sciana', V, 92, 130, 'p', (18.6, -51))
p(KP, 'sciana', V, 880, 430, 'l', (44, -11), n='ż. klinowo-podniebienna (sploty jamiste małżowin)') if False else p(KP, 'sciana', V, 880, 420, 'l', (45, -10.6))
p(KP, 'przegroda', V2, 470, 985, 'l', (17, -27)); p('z-sitowe', 'przegroda', V2, 90, 872, 'p', (54.4, -34)); p('z-podniebienna-zewnetrzna', 'podniebienie', V3, 922, 1100, 'l', (21, 54.2))
Z.napis_tla('sploty jamiste małżowin', 880, 560, 'l', V((38, -8)), 'plexus cavernosi concharum', 1)
q = lambda t, i, U, pt, k, n, d: Z.przejscie(t, i, U(pt)[0]+d[0], U(pt)[1]+d[1], k, n)
q('szczekowa', 'z-splot-skrzydlowy', V, (2.4, -17.4), 'l', 'Splot skrzydłowy', (-252, -20)); q('oczodol', 'z-sitowe', V, (30, -55), 'g', 'Oczodół', (-60, -44)); q('jezyk-gardlo', 'z-podniebienna-zewnetrzna', V3, (26, 60), 'd', 'Język i gardło', (10, 62))
Z.zapisz()
