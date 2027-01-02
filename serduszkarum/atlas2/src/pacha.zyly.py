#!/usr/bin/env python3
"""Tablica „pacha”, warstwa ŻYŁ. Fakty: Bochenek t. V, s. 489–493, 496–497 (ryc. 263, 265)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z6_wspolne import *
Z = warstwa4('pacha'); M = Z.m; K, T, R, L, LR, m = M.K, M.T, M.R, M.Z, M.ZR, M.m
W = dict(w='przod'); t = lambda i, n=0, w='przod': Z.tet.os(i, w)[n]
def dol(pts, *cel):
    """Dociąga koniec dopływu do osi żyły (najbliższej z podanych)."""
    q = min((c for z in cel for c in z['c']), key=lambda c: math.dist(c, pts[-1])); return list(pts)+([q] if math.dist(q, pts[-1]) > 3 else [])
# --- ż. podobojczykowa: płaski łuk za obojczykiem (nie wystaje ponad jego górny brzeg, s. 492) do kąta żylnego za stawem mostkowo-obojczykowym
# --- ż. pachowa: pojedyncza, przyśrodkowo i do przodu od tętnicy; od dolnego brzegu m. piersiowego większego do I żebra, dalej ż. podobojczykowa
sc = Z.zyla('z-podobojczykowa', m(T, [(-11.2, -1.2), (-12.4, -1.8), (-13.7, -1.75), (-15.2, -1.25), (-16.6, -.65), (-17.5, -.15)]), (14.5, 15), z=6, tlo=True, poczatek='laczy', koniec='przeciety', pod=K['obojczyk'], **W)
pa = Z.zyla('z-pachowa', m(R, [(-3.75, 9.9), (-3.95, 7.4)])+m(T, [(-4.05, 4.7), (-5.1, 2.7), (-6.8, 1.0), (-8.6, -.1), (-10.2, -.75), (-11.4, -1.35)]), (13.2, 14.8), do=sc, z=6, poczatek='laczy', klin=False, pod=[K['obojczyk'], K['podob'], K['pm']], **W)
rt = t('t-ramienna')
r1 = Z.zyla('z-ramienne', m(R, [(-3.05, 25.2), (-3.2, 21), (-3.42, 17), (-3.65, 13), (-3.8, 11), (-3.75, 9.9)]), (7.4, 9.2), do=pa, z=6, tlo=True, poczatek='przeciety', klin=False, **W)
r2 = Z.zyla('z-ramienne', m(R, [(-1.6, 25.2), (-1.85, 21), (-2.05, 17), (-2.28, 13), (-2.55, 11.3), (-3.2, 10.5), (-3.7, 9.6)]), (6.6, 8), do=pa, z=6, tlo=True, poczatek='przeciety', **W)
for y in (12.6, 15.6, 18.8, 22.3): Z.zyla('z-ramienne', m(R, [(-2.25+.09*(y-13)*.6, y), (-2.75+.05*(y-13), y+.35), (-3.6+.045*(y-13), y+.2)]), 3.2, do=r1, zp=r2, z=6, tlo=True, klin=False, **W)
Z.zyla('z-odlokciowa', m(R, [(-4.15, 25), (-4.05, 21.5), (-3.75, 18), (-3.45, 15.6)]), (9, 9), do=r1, z=7, tlo=True, poczatek='przeciety', **W)
# --- ż. odpromieniowa: bruzda boczna m. dwugłowego -> bruzda naramienno-piersiowa -> łuk przez trójkąt i powięź obojczykowo-piersiową do ż. pachowej (2,5–3 cm poniżej obojczyka)
ce = Z.zyla('z-odpromieniowa', m(R, [(3.0, 25), (2.95, 21), (2.75, 17.6), (2.15, 13.8), (1.75, 10.5), (1.2, 7.4), (.4, 5.0)])+m(T, [(-1.6, 2.8), (-3.6, .9), (-5.3, -.45), (-6.7, -1.05), (-7.7, -.75), (-8.15, .1)]), (7, 7.6), do=pa, z=8, tlo=True, poczatek='przeciety', **W)
# --- ż. piersiowo-barkowa: gałęzie jak tętnicy, wpada do łuku ż. odpromieniowej przy jej ujściu
I = 'z-piersiowo-barkowa'
pb = Z.zyla(I, m(T, [(-5.45, -2.3), (-5.9, -2.0), (-6.3, -1.55), (-6.5, -1.02)]), (4., 5.4), do=ce, z=8, poczatek='laczy', **W)
a = lambda i, bok, r, n=0, a0=.0, do=pb, **k: Z.zyla(I, Z.wzdluz(t(i, n), bok=bok, a=a0)+([k.pop('uj')] if 'uj' in k else []), r, do=do, z=8, **{**W, **k})
gb = Z.zyla(I, Z.wzdluz(t('g-barkowa'), bok=-5.5, a=.16)+m(T, [(-5.45, -2.3)]), (1.9, 4), do=pb, z=8, klin=False, **W)
for n, b_ in ((1, 3.4), (2, -3.4)): Z.zyla(I, dol(Z.wzdluz(t('g-barkowa', n), bok=b_, a=.3), gb), (1.1, 1.9), do=gb, z=8, p=2, **W)
Z.zyla(I, [p for p in Z.wzdluz(t('g-naramienna'), bok=-6, a=.16)]+m(T, [(-5.2, -1.75), (-5.85, -1.95)]), (1.7, 3.6), do=pb, z=9, **W)
gp = Z.zyla(I, [p for p in Z.wzdluz(t('g-piersiowa'), bok=6.5, a=.12)]+m(T, [(-7.4, -1.55), (-6.75, -1.6), (-6.2, -1.6)]), (1.8, 3.6), do=pb, z=8, **W)
Z.zyla(I, dol(Z.wzdluz(t('g-piersiowa', 1), bok=5, a=.10), gp), (1.3, 2.6), do=gp, z=8, **W); Z.zyla(I, dol(Z.wzdluz(t('g-piersiowa', 2), bok=4, a=.10), gp), (1.2, 2.3), do=gp, z=8, **W)
Z.zyla(I, Z.wzdluz(t('g-podobojczykowa'), bok=5, a=.12)+m(T, [(-7.3, -2.1), (-6.4, -1.85)]), (1.4, 2.7), do=pb, z=8, **W)
# --- ż. piersiowa boczna (skóra piersi: splot otoczki; ku dołowi żż. piersiowo-nabrzuszne)
bo = Z.zyla('z-piersiowa-boczna', Z.wzdluz(t('t-piersiowa-boczna'), bok=-7.5, a=.12, b=.9)+m(T, [(-4.75, 2.55)]), (3.4, 6), do=pa, z=6, **W)
for n, b_ in ((1, 4), (2, -4), (3, 4), (4, -4)): Z.zyla('z-piersiowa-boczna', Z.wzdluz(t('t-piersiowa-boczna', n), bok=b_, a=.02), (1.2, 2.5), do=bo, z=6, p=2, **W)
Z.zyla('z-piersiowo-nabrzuszne', m(T, [(-10.0, 12.7), (-9.2, 12.3), (-8.3, 11.6), (-7.65, 10.6), (-7.3, 9.4)]), (3.2, 3.4), do=bo, z=6, tlo=True, poczatek='laczy', **W)
# --- pozostałe dopływy odpowiadają gałęziom tętnicy pachowej (id pnia)
I = 'z-pachowa'; po = t('t-podlopatkowa'); D_ = lambda i, do, r, w=W, p=1, z=5, **k: Z.towarzyszace(i, k.pop('t'), r, do=do, z=z, p=p, **{**w, **k})
v1 = Z.zyla(I, m(T, [(-4.55, 8.0), (-4.6, 6.6), (-4.4, 5.4), (-4.0, 4.6)]), (5, 6), do=pa, z=6, poczatek='laczy', **W); v2 = Z.zyla(I, m(T, [(-3.66, 7.8), (-3.72, 6.6), (-3.6, 5.6), (-3.85, 4.9)]), (4.4, 5), do=pa, z=6, poczatek='laczy', **W)
D_(I, I, (2.4, 3.8), t=t('t-piersiowo-grzbietowa'), z=6, mostki=3); D_(I, I, (2.8, 3.6), t=t('t-okalajaca-lopatke'), a=.1, z=6, pod=K['podlopatkowy'], mostki=0)
D_(I, pa, (1.7, 2.4), t=t('t-okalajaca-ramie-przednia'), z=4, a=.07, mostki=0, pod=[K['kruczo'], K['dw_krotka'], K['dw_dluga'], K['naramienny']]); D_(I, pa, (2.2, 3.6), t=t('t-okalajaca-ramie-tylna'), z=3, g=1, a=.05, mostki=0, pod=[K['kruczo'], K['dw_krotka'], K['dw_dluga'], K['ramienna'], K['pw'], K['naramienny'], K['podl2']])
Z.zyla(I, dol(Z.wzdluz(t('t-piersiowa-najwyzsza'), bok=5, a=.32), pa), (2, 3.2), do=pa, z=5, **W)
for n in (1, 2): Z.zyla(I, dol(Z.wzdluz(t('gg-podlopatkowe', n), bok=3.6, a=.45), pa), (1.2, 2.4), do=pa, z=4, p=2, pod=[K['pm']], **W)
# ================= łopatka od tyłu: dopływy ż. pachowej przy gałęziach t. pachowej
W = dict(w='tyl'); t2 = lambda i, n=0: t(i, n, 'tyl')
za = [K['zlopatka'], K['zobly'], K['ztriceps'], K['zmniejszy']]
pt = Z.zyla(I, Z.wzdluz(t2('t-pachowa'), bok=17, b=.72), (9, 10), z=2, g=2, poczatek='laczy', koniec='laczy', pod=za, **W)
s1 = Z.zyla(I, dol(Z.wzdluz(t2('t-podlopatkowa'), bok=8.5), pt), (4.4, 5.4), do=pt, z=2, g=2, pod=[K['zlopatka'], K['zmniejszy'], K['ztriceps']], **W)
def para(i, bok, a, r, do, **k):
    """Przy ujściu jedna żyła, dalej para po obu stronach tętnicy."""
    q = {**W, **{x: k[x] for x in ('z', 'g', 'pod') if x in k}}; c = Z.wzdluz(t2(i), bok=0, a=a, b=min(1, a+.05)); st = Z.zyla(I, dol([c[-1]]+Z.wzdluz(t2(i), bok=bok, a=.03, b=a-.05), do), (r+1, r+1.6), do=do, poczatek='laczy', zakryte=k.get('zk', ()), **q)
    for s_ in (-1, 1): e = Z.wzdluz(t2(i), bok=s_*(r+3.6), a=a+.07, b=.96); v = Z.zyla(I, e+[c[-1]], (r*.7, r), do=st, **q)
    return v
para('t-okalajaca-lopatke', 6, .34, 2.8, s1, z=5, pod=[K['zmniejszy'], K['zobly']]); para('t-piersiowo-grzbietowa', 6, .62, 2.6, s1, z=5, pod=[K['zlopatka'], K['zobly'], K['zmniejszy']])
o1 = para('t-okalajaca-ramie-tylna', 6, .40, 3.2, pt, z=4, zk=[(.62, 1)], pod=[K['zmniejszy'], K['ztriceps']])
Z.towarzyszace(I, t2('t-okalajaca-ramie-tylna', 1), (1.5, 2.1), do=o1, z=5, a=.03, b=.96, mostki=2, **W); Z.towarzyszace('z-nadlopatkowa', t2('t-nadlopatkowa'), (2.2, 3.4), z=6, tlo=True, koniec='przeciety', zakryte=[(.42, .56)], mostki=2, **W)
# ================= podpisy
p = Z.podpis; a = dict(w='przod')
p('z-pachowa', 345, 40, 'l', T((-10.0, -.7)), **a); p('z-piersiowo-barkowa', 600, 40, 's', T((-5.8, -1.95)), **a); p('z-odpromieniowa', 876, 330, 'l', R((1.75, 10.5)), **a)
p('z-piersiowa-boczna', 150, 470, 'p', T((-6.9, 7.8)), **a); p('z-podobojczykowa', 52, 172, 'p', T((-16.9, -.5)), **a); p('z-piersiowo-nabrzuszne', 150, 590, 'p', T((-9.0, 12.2)), p=2, **a)
p('z-ramienne', 880, 840, 'l', R((-1.95, 19)), **a); p('z-odlokciowa', 480, 900, 'p', R((-4.0, 21)), p=2, **a)
a = dict(w='tyl'); p('z-nadlopatkowa', 480, 690, 'l', L((-9.0, -6.4)), p=2, **a); p('z-pachowa', 480, 850, 'l', L((-6.4, 3.8)), n='dopływy ż. pachowej', **a)
Z.przejscie('szyja', 'z-podobojczykowa', 62, 272, 'l', 'Szyja'); Z.przejscie('ramie', 'z-ramienne', 770, 1078, 'd', 'Ramię'); Z.przejscie('zyly-kg', 'z-odpromieniowa', 905, 1010, 'd', 'Żyły powierzchowne'); Z.przejscie('klatka-przod', 'z-piersiowo-nabrzuszne', 255, 625, 'l', 'Klatka od przodu')
if __name__ == '__main__': zapisz_gladko(Z, 'pacha.zyly')
