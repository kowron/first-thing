#!/usr/bin/env python3
"""Żyły tablicy „aorta-brzuszna”: ż. główna dolna i jej dopływy (Bochenek t. V, s. 526–532). Punkty od obwodu do ujścia, cm jak w aorta-brzuszna.py."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z3_wspolne import *
from _T1_wspolne import pkt, elipsa
Z, K = warstwa('aorta-brzuszna', 'Żyła główna dolna'); B, bb, cm, xa = Z.m.B, Z.m.bb, Z.m.cm, Z.m.xa; H_L = Z.m.H_L
N = lambda i, q, r, **kw: Z.zyla(i, bb(*q), r, **{**dict(z=5.5, w='przod'), **kw}); art = lambda i: Z.tet.os(i, 'przod')
mocz = [K['mocz1'], K['mocz-1']]
# ---- pień: spływ żż. biodrowych na wysokości krążka L4/L5, 1–2 cm poniżej rozdwojenia aorty; przez otwór w środku ścięgnistym
otw = pkt(elipsa(-2.5, 125.6, 1.15, .82, 8), B); nad = box(*B((-6, 129)), *B((1, 125.6))).difference(otw)          # wychodzi przez otwór ż. głównej w przeponie
gd = N('z-glowna-dolna', ((-1.68, 107.4), (-1.75, 110.5), (-1.85, 113.6), (-2.1, 117.4), (-2.4, 121.4), (-2.5, 126.0)), [28, 28.5, 30, 31, 32, 30], z=6.5, koniec='cienki', pod=nad)
gs = N('z-glowna-dolna', ((-1.4, 104.5), (-1.57, 106.2), (-1.72, 108.6)), [27, 27.6, 28.2], do=gd)                     # początek – za t. biodrową wspólną prawą
Z.zlej(gd, gs, 0, 200); gd['rdzen'] = None
for s in (1, -1):
    bw = N('z-biodrowa-wspolna' if s > 0 else 'z-biodrowa-wspolna-prawa', ((3.6, 100.4), (2.5, 101.9), (1.1, 103.2), (-.3, 104.0), (-1.45, 104.9)) if s > 0 else ((-3.8, 100.6), (-3.25, 102.0), (-2.5, 103.3), (-1.9, 104.3), (-1.5, 105.3)), (17, 21), do=gs, pod=mocz)
    be = N('z-biodrowa-zewnetrzna', ((s*7.35, 90.6), (s*6.6, 93.0), (s*5.45, 95.7), (s*4.45, 98.2), (s*(3.65 if s > 0 else 3.85), 100.3)), (14.5, 16.5), do=bw, poczatek='przeciety', pod=mocz)
    bi = N('z-biodrowa-wewnetrzna', ((s*3.2, 96.5), (s*3.3, 98.3), (s*(3.55 if s > 0 else 3.8), 100.2)), (11, 13), do=bw, poczatek='przeciety', pod=mocz)
    if s > 0: bl = bw
# ---- żż. nerkowe: bardziej z przodu i nieco niżej niż tętnice; lewa przed aortą, tuż poniżej t. krezkowej górnej
f = K['ku1']; w = f((-2.35, -.35)); nl = N('z-nerkowa-lewa', (w, (2.9, 114.85), (1.4, 115.0), (-.2, 114.95), (-1.85, 114.7)), [14, 15, 15.5, 16, 17], do=gd, z=6.5)
f_ = K['ku-1']; w_ = f_((-2.3, -.35)); np_ = N('z-nerkowa-prawa', (w_, (-3.6, 113.95), (-2.7, 114.3), (-1.9, 114.6)), [13.5, 14, 15, 16], do=gd, z=6.5)
for g, ww, nk, zz in ((f, w, nl, 6.5), (f_, w_, np_, 5.5)):
    i_ = 'z-nerkowa-lewa' if nk is nl else 'z-nerkowa-prawa'
    for e, m in (((-.42, 1.3), (-1.35, .7)), ((-.1, .25), (-1.1, .1)), ((-.2, -.85), (-1.2, -.6)), ((-.55, -1.6), (-1.45, -1.2))): N(i_, (g(e), g(m), ww), (4.6, 8.4), do=nk, z=6.5)
# ---- żż. nadnerczowe: lewa do ż. nerkowej, prawa wprost do ż. głównej dolnej
nd = N('z-nadnerczowa-lewa', ((4.5, 120.0), (4.15, 118.7), (3.75, 117.0), (3.45, 114.85)), [3.4, 5.2, 6.2, 6.8], do=nl, z=6.5)
for q in (((5.2, 120.4), (4.75, 119.7), (4.3, 119.2)), ((3.75, 120.6), (3.95, 119.8), (4.25, 119.0)), ((4.9, 118.8), (4.5, 118.5), (4.1, 118.5))): N('z-nadnerczowa-lewa', q, (1.8, 3), do=nd, z=6.5)
nq = N('z-nadnerczowa-prawa', ((-4.75, 119.7), (-4.0, 119.6), (-3.1, 119.5), (-2.25, 119.4)), [3.6, 5, 6, 6.6], do=gd, z=6.5)
for q in (((-5.5, 119.35), (-5.0, 119.5), (-4.5, 119.65)), ((-4.6, 120.9), (-4.5, 120.2), (-4.2, 119.65)), ((-4.0, 118.3), (-4.05, 119.0), (-3.85, 119.55))): N('z-nadnerczowa-prawa', q, (1.8, 3), do=nq, z=6.5)
# ---- żż. jądrowe: lewa pod kątem prostym do dolnego obwodu ż. nerkowej lewej, prawa skośnie do przodu ż. głównej dolnej
jl = N('z-jadrowa-lewa', ((9.95, 90.6), (9.8, 92.9), (8.85, 96.1), (7.35, 99.9), (6.05, 103.5), (5.0, 106.7), (4.1, 109.6), (3.35, 112.4), (3.1, 114.8)), [5, 5, 5, 5, 5.2, 5.5, 5.8, 6.2, 6.8], do=nl, z=6.5, poczatek='przeciety')
jp = N('z-jadrowa-prawa', ((-9.95, 90.6), (-9.8, 92.9), (-8.85, 96.1), (-7.35, 99.9), (-6.05, 103.3), (-4.85, 106.6), (-3.4, 109.4), (-2.4, 111.2), (-1.8, 112.7)), [5, 5, 5, 5, 5.2, 5.5, 5.8, 6.2, 6.8], do=gd, z=6.5, poczatek='przeciety')
for s, j in ((1, jl), (-1, jp)):          # niżej dwie żyły towarzyszące tętnicy, połączone poprzecznie
    i_ = 'z-jadrowa-lewa' if s > 0 else 'z-jadrowa-prawa'; b = N(i_, ((s*9.35, 90.6), (s*9.2, 92.7), (s*8.2, 95.9), (s*6.65, 99.75), (s*5.35, 103.3), (s*4.95, 105.4), (s*5.05, 106.6)), (3.8, 4.4), do=j, z=j['z'], poczatek='przeciety', p=1)
    for t in (.2, .42, .62): p, q = cm(Z.punkt(b, t)), cm(Z.punkt(j, t*.68)); N(i_, (p, ((p[0]+q[0])/2, (p[1]+q[1])/2+.18), q), (2.4, 2.4), do=j, zp=b, z=j['z'], p=2)
# ---- żż. wątrobowe (wątroba usunięta): tuż pod przeponą; żyły płata ogoniastego niżej
for q, r in ((((-5.0, 122.9), (-3.8, 123.7), (-2.5, 124.6)), (14, 15.5)), (((-.35, 123.0), (-1.1, 123.8), (-2.45, 124.6)), (12, 13.5)), (((-.55, 121.3), (-1.3, 121.55), (-2.35, 122.0)), (4, 5)), (((-4.2, 120.9), (-3.4, 121.3), (-2.35, 121.8)), (4, 5))): N('z-watrobowe', q, r, do=gd, poczatek='przeciety', z=6.5)
# ---- żż. przeponowe dolne: po dwie przy każdej tętnicy, uchodzą pojedynczo do przodu ż. głównej dolnej przy otworze
PP = {1: [[(10.75, 119.0), (9.55, 121.3), (7.7, 123.05), (5.6, 123.85), (4.1, 124.0), (2.6, 125.15), (.7, 125.65), (-1.1, 125.35), (-2.45, 125.0)], [(10.15, 118.3), (9.0, 120.5), (7.4, 122.1), (5.6, 122.75), (4.45, 122.9), (3.75, 124.35)], [(3.6, 126.9), (4.35, 125.8), (4.65, 124.6), (4.3, 123.95)]],
      -1: [[(-10.85, 118.9), (-9.45, 121.3), (-7.2, 123.2), (-5.2, 123.95), (-3.9, 124.5), (-2.5, 125.0)], [(-10.2, 118.2), (-8.85, 120.4), (-6.9, 122.2), (-5.0, 122.95), (-4.35, 123.6), (-4.15, 124.4)], [(-4.45, 127.1), (-4.85, 126.0), (-4.35, 124.9), (-3.9, 124.55)]]}
for s in (1, -1):
    a = N('z-przeponowe-dolne', PP[s][0], (2.4, 7), do=gd, z=6.6, pod=[K['przel']]); b = N('z-przeponowe-dolne', PP[s][1], (2.2, 4), do=a, z=6.6); c = N('z-przeponowe-dolne', PP[s][2], (2, 3.6), do=a, z=6.6)
    for v, n in ((a, 3), (b, 2)): Z.galazki(v, n, 26, od=.03, do=.42, strona=0, r=1.6, p=2, seed=s+4)
# ---- żż. lędźwiowe: wzdłuż górnego brzegu tętnic; lewe za aortą; obie strony łączy pionowo ż. lędźwiowa wstępująca (za m. lędźwiowym)
odn = [K['odn'], K['przep']]; LW = {}
for s in (1, -1):
    LW[s] = N('z-ledzwiowa-wstepujaca-lewa' if s > 0 else 'z-ledzwiowa-wstepujaca-prawa', ((s*3.75, 101.2), (s*3.35, 103.6), (s*3.15, 107), (s*3.2, 111), (s*3.25, 114.6), (s*2.9, 118.2)), (5, 5.6), z=3.3, zp=bl if False else None, koniec='cienki', pod=[K['led%d' % s], K['nad%d' % s], K['ner%d' % s], K['mocz%d' % s]]+odn)
for i in range(1, 5):
    h = H_L(i)+.42
    for s in (1, -1):
        q = [(s*12.0, h-3.2), (s*(10.0+.25*i), h-2.1), (s*8.2, h-1.2), (s*5.4, h-.35), (s*3.2, h+.1), (s*2.05, h+.05), (-1.75, h+.35)]
        if i == 4: q[:4] = [(s*12.0, 108.12), (s*10.2, 108.52), (s*8.2, 107.92), (s*5.4, 107.42)]
        v = N('z-ledzwiowe', q, (3.0, 6.0), do=gd, z=3.4, pod=[K['led%d' % s], K['ql%d' % s], K['ner%d' % s], K['nad%d' % s], K['mocz%d' % s]]+odn)
        if i > 1: Z.galazki(v, 2, 18, od=.02, do=.2, seed=i*2+s)
# ---- ż. krzyżowa pośrodkowa: dwie żyły towarzyszące łączą się w jedną, uchodzi do ż. biodrowej wspólnej lewej
kp = N('z-krzyzowa-posrodkowa', ((-.32, 90.6), (-.35, 93.6), (-.15, 96.6), (.0, 99.6), (.42, 101.6), (.72, 103.4)), (2.6, 4.6), do=bl, z=3.8); k2 = N('z-krzyzowa-posrodkowa', ((.4, 90.6), (.32, 93.6), (.55, 96.6), (.45, 99.4), (.42, 101.4)), (2.4, 3.4), do=kp, z=3.8)
for h in (92.4, 95.2, 98.0): N('z-krzyzowa-posrodkowa', ((-.32 if h < 95 else -.2, h), (.05, h+.12), (.36 if h < 95 else .5, h)), (1.7, 1.7), do=k2, zp=kp, z=3.8, p=2)
for s in (1, -1):
    for h, x in ((98.75, 1.8), (96.35, 1.5), (93.95, 1.15)): N('z-krzyzowa-posrodkowa', ((s*x, h+.42), (s*x*.6, h+.3), (.5 if s > 0 else -.2, h+.35)), (1.3, 2.2), do=k2 if s > 0 else kp, z=3.8, p=2)
# ---- podpisy
p = lambda i, x, y, kk, c, pr=1: Z.podpis(i, x, y, kk, B(c), pr, w='przod')
p('z-glowna-dolna', 150, 545, 'p', (-1.75, 110.6)); p('z-watrobowe', 150, 160, 'p', (-4.4, 123.3)); p('z-przeponowe-dolne', 846, 110, 'l', (5.6, 123.85)); p('z-nadnerczowa-prawa', 150, 260, 'p', (-3.4, 119.55)); p('z-nadnerczowa-lewa', 846, 235, 'l', (4.0, 118.1))
p('z-nerkowa-prawa', 150, 440, 'p', (-3.4, 114.0)); p('z-nerkowa-lewa', 850, 400, 'l', (2.6, 114.9)); p('z-jadrowa-prawa', 150, 800, 'p', (-6.9, 101.0)); p('z-jadrowa-lewa', 850, 640, 'l', (5.1, 106.4)); p('z-ledzwiowe', 150, 655, 'p', (-10.6, 108.45))
p('z-biodrowa-wspolna-prawa', 150, 900, 'p', (-3.55, 101.1)); p('z-biodrowa-wspolna', 850, 745, 'l', (2.2, 102.3)); p('z-biodrowa-zewnetrzna', 850, 900, 'l', (6.2, 94.0), 1); p('z-biodrowa-wewnetrzna', 850, 985, 'l', (3.25, 97.4), 2); p('z-krzyzowa-posrodkowa', 150, 990, 'p', (-.3, 94.6), 1)
p('z-ledzwiowa-wstepujaca-prawa', 330, 700, 'p', (-3.15, 107), 2); p('z-ledzwiowa-wstepujaca-lewa', 690, 610, 'l', (3.16, 109.4), 2)
Z.przejscie('serce', 'z-glowna-dolna', 415, 60, 'g', 'Serce'); Z.przejscie('nieparzyste', 'z-ledzwiowa-wstepujaca-lewa', 640, 60, 'g', 'Żyły nieparzyste'); Z.przejscie('wrotna', 'z-watrobowe', 170, 95, 'l', 'Żyła wrotna')
Z.przejscie('miednica-meska', 'z-biodrowa-wewnetrzna', 565, 1108, 'd', 'Miednica'); Z.przejscie('pachwina', 'z-biodrowa-zewnetrzna', 870, 1108, 'd', 'Pachwina')
Z.zapisz()
