#!/usr/bin/env python3
"""Tablica „mozg”, warstwa ŻYŁ. Fakty: Bochenek t. V, s. 463 (żż. mózgowia nie towarzyszą tętnicom, uchodzą do zatok), 465, 468–470 (zatoki), 472 (ż. środkowa powierzchowna mózgu → zatoka klinowo-ciemieniowa)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z1_wspolne import *
Z = zyly('mozg'); m = Z.m; K = m.K; V = Z.zyla

# ================= PÓŁKULA Z BOKU: górne żyły mózgu wstępują bruzdami do zatoki strzałkowej górnej; ż. środkowa powierzchowna w bruździe bocznej
W = dict(w='bok'); f = m.l_; tr = lambda q, n=9: K['p_bok'].trasa(f(q), rzadko=n)
BRZEG = [(-.12, 5.4), (.0, 4.0), (.85, 2.35), (2.45, .95), (4.85, .05), (7.5, -.33), (10.1, -.12), (12.55, .72), (14.85, 2.3), (16.5, 4.4), (17.32, 6.4), (17.25, 7.9)]
sb = V('z-zatoka-strzalkowa-gorna', f(BRZEG), [1.6, 2.2, 3, 3.8, 4.4, 5, 5.4, 5.8, 6.2, 6.4, 6.6, 6.6], z=4, tlo=True, **W)
za = V('z-zatoka-klinowo-ciemieniowa', f([(3.35, 8.35), (3.05, 8.75), (2.6, 9.0)]), (4, 4.2), z=4, tlo=True, **W)
sr = V('z-srodkowa-powierzchowna-mozgu', f([(11.9, 4.5), (11.2, 5.45), (10.3, 5.98), (9.2, 6.32), (8.0, 6.92), (6.9, 7.25), (5.7, 7.82), (4.75, 8.2), (4.0, 8.5), (3.3, 8.45)]), [1.6, 2.2, 2.6, 3., 3.4, 3.8, 4.1, 4.4, 4.6, 4.2], do=za, z=5, kret=.4, **W)
for q, r in (([(3.6, 5.6), (4.2, 6.7), (5.0, 7.85)], 2.), ([(6.3, 4.6), (6.6, 6.0), (7.1, 7.1)], 2.1), ([(8.3, 9.0), (7.7, 8.0), (7.4, 7.1)], 2.), ([(11.6, 7.6), (10.3, 7.0), (9.6, 6.2)], 2.), ([(13.4, 5.6), (12.4, 5.4), (11.3, 5.35)], 1.7), ([(5.6, 9.9), (5.3, 8.9), (5.4, 7.95)], 1.9)):
    c = V('z-srodkowa-powierzchowna-mozgu', tr(q), (.9, r), do=sr, z=5, kret=.3, **W); Z.galazki(c, 1, 11, .2, .7, seed=int(r*10))
for i, (q, r, dop) in enumerate((
        ([(3.1, 5.2), (2.5, 3.9), (1.9, 2.7), (1.45, 1.75)], 2.7, [[(1.2, 5.1), (1.7, 4.2), (2.2, 3.4)]]),
        ([(5.1, 4.3), (4.7, 3.0), (4.1, 1.7), (3.7, .45)], 2.9, [[(3.2, 3.9), (3.8, 2.8), (4.3, 2.0)]]),
        ([(6.4, 5.0), (6.75, 3.6), (6.7, 2.0), (6.5, .9), (6.2, -.18)], 3.1, [[(5.6, 2.6), (6.1, 1.9), (6.6, 1.3)]]),
        ([(7.7, 5.6), (8.0, 4.0), (8.75, 2.6), (8.7, 1.2), (8.5, -.25)], 3.4, [[(7.4, 2.9), (8.0, 2.2), (8.7, 1.7)], [(9.5, 3.6), (9.2, 2.6), (8.75, 2.1)]]),
        ([(9.6, 4.9), (10.2, 3.4), (10.2, 2.0), (10.6, .8), (10.6, .02)], 3.2, [[(11.6, 3.8), (11.0, 2.9), (10.25, 2.5)]]),
        ([(12.6, 3.9), (12.4, 2.7), (12.7, 1.7), (12.9, .92)], 2.9, [[(13.7, 3.4), (13.2, 2.6), (12.6, 2.1)]]),
        ([(14.7, 5.4), (14.8, 4.1), (15.0, 3.2), (15.1, 2.55)], 2.6, [[(15.6, 5.0), (15.3, 4.3), (14.9, 3.7)]]))):
    c = V('z-gorne-zyly-mozgu', tr(q[:-1])[:-1]+f(q[-2:]), (1.2, r), do=sb, z=5, kret=.3, seed=i, **W); Z.galazki(c, 2, 12, .15, .7, seed=i+2)
    for d in dop: V('z-gorne-zyly-mozgu', tr(d), (.9, r*.62), do=c, z=5, kret=.3, **W)

# ================= PÓŁKULA OD STRONY PRZYŚRODKOWEJ: ż. wielka mózgu pod płatem ciała modzelowatego -> zatoka prosta -> spływ zatok
W = dict(w='prz'); f = m.m_; tr = lambda q, n=9: K['p_prz'].trasa(f(q), rzadko=n)
sp = V('z-splyw-zatok', f([(17.3, 7.7), (17.28, 8.25), (17.0, 8.75)]), [7, 7.6, 7], z=5, tlo=True, **W)
ss = V('z-zatoka-strzalkowa-gorna', f(BRZEG[:-1]+[(17.32, 7.75)]), [1.6, 2.2, 3, 3.8, 4.4, 5, 5.4, 5.8, 6.2, 6.4, 6.6, 6.8], do=sp, z=4, tlo=True, **W)
pr = V('z-zatoka-prosta', f([(12.5, 6.05), (14.0, 6.85), (15.6, 7.65), (17.2, 8.25)]), (5, 5.6), do=sp, z=5, tlo=True, **W)
wm = V('z-wielka-mozgu', f([(10.35, 5.95), (11.0, 6.32), (11.75, 6.38), (12.3, 6.15), (12.62, 6.12)]), [4., 4.8, 5.2, 5.2, 5.], do=pr, z=6, poczatek='laczy', **W)
for q, r in (([(8.9, 5.35), (9.6, 5.42), (10.2, 5.75), (10.7, 6.15)], 3.), ([(9.4, 6.5), (10.0, 6.5), (10.7, 6.28)], 2.4), ([(11.2, 7.3), (11.4, 6.85), (11.65, 6.45)], 2.)):
    V('z-wielka-mozgu', f(q), (1.5, r), do=wm, z=6, g=1, **W)
V('z-zatoka-strzalkowa-dolna', f([(6.2, 2.62), (8.2, 2.5), (10.4, 2.95), (11.95, 3.95), (12.55, 5.1), (12.75, 6.1)]), (1.8, 3.4), do=pr, z=5, tlo=True, **W)
for i, (q, r) in enumerate((([(2.6, 4.9), (2.0, 3.7), (1.7, 2.6), (1.5, 1.8)], 2.3), ([(4.0, 3.2), (3.7, 2.1), (3.9, 1.2), (3.8, .42)], 2.4), ([(6.0, 2.5), (5.8, 1.6), (6.1, .7), (6.2, -.18)], 2.5), ([(8.6, 2.4), (8.4, 1.4), (8.7, .5), (8.8, -.25)], 2.6), ([(11.0, 2.9), (10.9, 1.7), (11.2, .7), (11.3, .25)], 2.5), ([(13.6, 4.0), (13.5, 2.8), (13.6, 1.9), (13.7, 1.45)], 2.3), ([(14.7, 5.5), (15.2, 4.3), (15.7, 3.7), (15.9, 3.55)], 2.1))):
    c = V('z-gorne-zyly-mozgu', tr(q[:-1])[:-1]+f(q[-2:]), (1., r), do=ss, z=5, kret=.3, seed=i, **W); Z.galazki(c, 2, 11, .1, .65, seed=i+5)

# ================= PODSTAWA: ż. środkowa powierzchowna wychodzi z bruzdy bocznej ku zatoce klinowo-ciemieniowej (zatoki blado, dla orientacji)
W = dict(w='podstawa')
for s, f in ((1, m.b), (-1, m.bl)):
    g = [m.g_skron] if s < 0 else []
    ja = V('z-zatoka-jamista', f([(1.12, 6.35), (1.02, 7.0), (1.0, 7.75), (1.12, 8.4)]), [6, 9, 9, 6], z=3, g=1, tlo=True, koniec='laczy', **W)
    kc = V('z-zatoka-klinowo-ciemieniowa', f([(5.3, 4.05), (4.3, 3.75), (3.2, 3.9), (2.2, 4.6), (1.55, 5.5), (1.12, 6.4)]), (3.6, 5.), do=ja, z=4, tlo=True, **W)
    if s < 0: V('z-srodkowa-powierzchowna-mozgu', f([(6.75, 6.7), (6.45, 5.6), (5.75, 4.55), (4.9, 3.98), (4.3, 3.78)]), (3., 4.4), do=kc, z=5, **W)
    else:
        c = V('z-srodkowa-powierzchowna-mozgu', f([(6.6, 7.2), (6.25, 6.4), (5.6, 5.7), (4.9, 5.1), (4.35, 4.4), (4.2, 3.8)]), (3., 4.6), do=kc, z=6, kret=.4, **W)
        for q in ([(5.2, 7.5), (5.3, 6.6), (5.55, 5.7)], [(3.6, 7.2), (4.2, 6.2), (4.95, 5.2)], [(5.9, 4.7), (5.3, 4.8), (4.75, 4.95)]): V('z-srodkowa-powierzchowna-mozgu', f(q), (1.3, 2.4), do=c, z=6, kret=.4, **W)

# ================= PODPISY
p = Z.podpis
p('z-srodkowa-powierzchowna-mozgu', 846, 215, 'l', m.B((5.3, 5.45)), w='podstawa'); p('z-srodkowa-powierzchowna-mozgu', 154, 300, 'p', m.B((-6.2, 5.2)), w='podstawa')
p('z-zatoka-klinowo-ciemieniowa', 154, 215, 'p', m.B((-2.6, 4.25)), w='podstawa'); p('z-zatoka-jamista', 154, 400, 'p', m.B((-1.0, 7.4)), w='podstawa')
p('z-gorne-zyly-mozgu', 40, 905, 'p', m.L((2.3, 3.3)), w='bok'); p('z-srodkowa-powierzchowna-mozgu', 250, 1176, 'l', m.L((8.2, 6.8)), w='bok'); p('z-zatoka-strzalkowa-gorna', 300, 850, 's', m.L((10, -.12)), w='bok'); p('z-zatoka-klinowo-ciemieniowa', 34, 1130, 'p', m.L((2.75, 8.93)), 2, w='bok')
p('z-wielka-mozgu', 622, 1162, 'l', m.M((11.7, 6.38)), w='prz'); p('z-gorne-zyly-mozgu', 985, 960, 'l', m.M((2.0, 3.6)), w='prz'); p('z-zatoka-prosta', 505, 1040, 'p', m.M((15.2, 7.5)), 2, w='prz')
p('z-zatoka-strzalkowa-gorna', 655, 850, 's', m.M((11.5, .2)), w='prz'); p('z-zatoka-strzalkowa-dolna', 720, 905, 'p', m.M((9.4, 2.7)), 2, w='prz'); p('z-splyw-zatok', 505, 1120, 'p', m.M((17.28, 8.3)), 2, w='prz')
Z.przejscie('zatoki', 'z-splyw-zatok', 500, 1176, 'd', 'Zatoki opony')
zapisz_gladko(Z, 'mozg.zyly')
