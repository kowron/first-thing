#!/usr/bin/env python3
"""Żyły tablicy „pien-trzewny”: dopływy ż. wrotnej z żołądka, śledziony i trzustki (Bochenek t. V, s. 537–542). Punkty od obwodu do ujścia (cm jak w pien-trzewny.py)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z3_wspolne import *
Z, K = warstwa('pien-trzewny', 'Żyły żołądka, śledziony i trzustki'); m = Z.m; k = m.k; B1, B2 = m.B1, m.B2
i1 = lambda q: ((q[0]-500)/k+.5, 127.7-(q[1]-8)/k); i2 = lambda q: ((q[0]-500)/k+3.1, 122.7-(q[1]-655)/k)
# ================= żołądek na miejscu
N = lambda i, q, r, **kw: Z.zyla(i, [B1(p) for p in q], r, **{**dict(z=6.5, w='zoladek'), **kw}); D = lambda v, ts, n, dl, r=(.9, 2.6), **kw: doplywy(Z, v, ts, n, dl, B1, i1, m.bok, r, **kw)
za = [K['zol'], K['zol1'], K['dwu1'], K['trz1']]
wr = N('z-wrotna', ((.05, 113.6), (-.3, 115.1), (-.85, 116.5), (-1.55, 117.9), (-2.05, 119.1), (-2.3, 120.1)), [21, 22, 22, 22, 21, 19], koniec='laczy', pod=za)
N('z-wrotna--g-prawa', ((-5.6, 121.4), (-4.4, 120.95), (-3.2, 120.5), (-2.3, 120.1)), [5, 9, 13, 15], do=wr, pod=[K['zol1']]); N('z-wrotna--g-lewa', ((-.35, 122.4), (-.85, 121.6), (-1.5, 120.8), (-2.3, 120.1)), [4.5, 8, 11, 13], do=wr, pod=[K['zol1']])
sm = N('z-krezkowa-gorna', ((-.05, 112.05), (-.05, 112.7), (.05, 113.6)), (17, 18), do=wr, pod=za)
sl = N('z-sledzionowa', ((10.0, 117.55), (8.2, 116.9), (5.2, 115.7), (2.2, 114.5), (.15, 113.9)), [12, 13, 14, 14.5, 15], do=wr, pod=za)
H_ = [((11.4, 121.45), (10.8, 120.6), (10.3, 119.1), (9.95, 117.6)), ((11.5, 120.05), (10.95, 119.4), (10.35, 118.75)), ((11.6, 118.5), (10.8, 118.2), (9.9, 117.55)), ((11.6, 117.05), (10.7, 117.3), (9.9, 117.5)), ((11.4, 115.75), (10.65, 116.5), (9.95, 117.5))]
ho = []
for j, q in enumerate(H_): ho.append(N('z-sledzionowa', q, (4.4, 7.4 if j != 1 else 5.4), do=ho[0] if j == 1 else sl, pod=[K['zol']]))
# krzywizna mniejsza: ż. żołądkowa lewa i prawa
zl = N('z-zoladkowa-lewa', ((1.45, 115.55), (2.35, 116.05), (2.86, 117.1), (2.85, 118.45), (2.5, 119.8), (2.1, 121.05), (1.5, 121.2), (1.05, 120.0), (.45, 118.5), (.0, 116.9), (-.35, 115.4)), [4.6, 5.4, 6, 6.6, 7, 7.4, 7.8, 8.2, 8.6, 9, 9.4], do=wr, pod=[K['zol'], K['trz1']])
zp = N('z-zoladkowa-prawa', ((1.45, 115.55), (.45, 115.42), (-.4, 115.75), (-.75, 116.4), (-1.2, 117.15)), (4.2, 6), do=wr, zp=zl, pod=[K['zol'], K['trz1']])
for q, r in ((((1.8, 124.6), (1.55, 123.4), (1.6, 122.2), (1.55, 121.35)), (1.4, 4.2)), (((3.4, 124.0), (2.95, 123.0), (2.35, 122.0), (1.95, 121.35)), (1.4, 4))): D(N('z-zoladkowa-lewa', q, r, do=zl), (.1, .4), 0, .7, (.8, 1.8), wid=False, p=2)       # żyły przełykowe dolne
D(zl, (.06, .15, .24, .33, .42), -1, 1.9); D(zp, (.12, .3), 1, 1.5)
N('z-przedodzwiernikowa', ((-1.72, 113.5), (-1.68, 114.5), (-1.6, 115.6), (-1.35, 117.3)), (3, 5), do=wr); 
for q in (((-2.5, 114.1), (-2.1, 114.6), (-1.68, 114.9)), ((-.9, 113.9), (-1.3, 114.3), (-1.7, 114.4))): N('z-przedodzwiernikowa', q, (1.2, 2.4), do='z-przedodzwiernikowa', p=2)
pc = N('z-pecherzykowa', ((-6.75, 115.7), (-6.0, 117.4), (-5.2, 118.8), (-4.55, 119.9), (-3.9, 120.65)), (1.6, 4.4), do='z-wrotna--g-prawa'); N('z-pecherzykowa', ((-7.1, 117.1), (-6.2, 118.4), (-5.1, 119.1)), (1.3, 2.8), do=pc)
# krzywizna większa: łuk żż. żołądkowo-sieciowych (między tętnicą a żołądkiem)
sp = N('z-zoladkowo-sieciowa-prawa', ((5.0, 110.13), (3.45, 110.12), (1.2, 110.98), (-.45, 111.98), (-1.35, 112.75), (-.7, 113.25), (.0, 113.05)), [5, 5.6, 6.4, 7.2, 8, 8.6, 9], do=sm, pod=za)
sw = N('z-zoladkowo-sieciowa-lewa', ((5.0, 110.13), (6.7, 110.58), (8.3, 111.8), (9.7, 113.6), (10.38, 115.5), (10.2, 117.05)), [4.8, 5.2, 5.8, 6.4, 7, 7.4], do=ho[4], zp=sp, pod=[K['zol']])
D(sp, (.12, .26, .4, .53), -1, 1.5); D(sw, (.2, .36, .52, .68), 1, 1.5); D(sp, (.06, .2, .34, .47), 1, 1.75); D(sw, (.12, .28, .44, .6), -1, 1.75)
for j, q in enumerate((((8.1, 120.55), (9.2, 120.55), (10.0, 120.15), (10.38, 119.4)), ((7.7, 122.35), (9.0, 122.2), (10.0, 121.55), (10.62, 120.2)), ((7.4, 123.9), (9.0, 123.75), (10.1, 122.95), (10.95, 120.95)))): D(N('z-zoladkowe-krotkie', q, (1.6, 4.8), do=ho[0]), (.25, .5), -1, .85, (.8, 2), wid=False, p=2)
# ================= trzustka i dwunastnica
N = lambda i, q, r, **kw: Z.zyla(i, [B2(p) for p in q], r, **{**dict(z=6.5, w='trzustka'), **kw}); D = lambda v, ts, n, dl, r=(.9, 2.6), **kw: doplywy(Z, v, ts, n, dl, B2, i2, m.bok, r, **kw)
trz = [K['trz2']]; szyja = [K['trz2a']]; dg = [K['dg2']]
wr = N('z-wrotna', ((-.05, 113.4), (-.35, 114.8), (-.85, 116.4), (-1.5, 117.9), (-2.0, 119.2), (-2.25, 120.6)), [20.5, 22, 22.5, 22.5, 22, 21.5], pod=szyja+dg+[K['zol2']], koniec='przeciety')
sm = N('z-krezkowa-gorna', ((.35, 105.75), (.0, 107.6), (-.28, 109.8), (-.28, 111.6), (-.05, 113.4)), [15, 16, 17, 18, 18.5], do=wr, poczatek='przeciety', pod=szyja)
sl = N('z-sledzionowa', ((9.85, 117.35), (8.0, 116.65), (5.6, 115.6), (2.7, 114.4), (.0, 113.65)), [12, 13, 14, 14.5, 15], do=wr, pod=trz)
ho = []
for j, q in enumerate(H_): ho.append(N('z-sledzionowa', [(x, y-.2) for x, y in q], (4.4, 7.4 if j != 1 else 5.4), do=ho[0] if j == 1 else sl, pod=trz))
kd = N('z-krezkowa-dolna', ((5.95, 105.9), (6.05, 108.6), (6.1, 111.0), (5.75, 112.9), (4.7, 114.2), (3.5, 114.75)), [8, 8.4, 9, 9.4, 9.8, 10], do=sl, poczatek='przeciety', pod=trz)
N('z-zoladkowa-lewa', ((1.7, 121.7), (1.2, 120.1), (.5, 118.4), (.0, 116.9), (-.4, 115.6)), (7.6, 9.4), do=wr, poczatek='przeciety', pod=szyja)
N('z-zoladkowa-prawa', ((-.1, 118.5), (-.35, 118.0), (-.75, 117.5), (-1.3, 117.3)), (5, 5.6), do=wr, poczatek='przeciety')
N('z-zoladkowo-sieciowa-lewa', ((9.15, 113.75), (9.9, 114.7), (10.2, 115.9), (9.95, 117.2)), (6, 7), do=ho[4], poczatek='przeciety')
# głowa trzustki: łuk przedni i tylny
gp = N('z-zoladkowo-sieciowa-prawa', ((-1.35, 113.25), (-1.75, 112.65), (-1.6, 111.9), (-.95, 111.5), (-.28, 111.55)), [7.4, 7.8, 8.2, 8.6, 9], do=sm, z=7.5, poczatek='przeciety')
tp = N('z-tdg-przednia', ((-2.2, 108.85), (-3.05, 108.95), (-3.95, 109.65), (-4.33, 111.0), (-4.0, 112.25), (-3.1, 112.85), (-2.3, 112.75), (-1.72, 112.35)), [3.8, 4.2, 4.6, 5, 5.4, 5.8, 6, 6.2], do=gp, z=7.5)
tt = N('z-tdg-tylna', ((-2.35, 110.35), (-3.4, 110.9), (-4.3, 112.0), (-4.05, 113.1), (-3.15, 114.3), (-2.15, 115.4), (-1.2, 117.2)), [3.6, 4.2, 4.8, 5.2, 5.6, 6, 6.4], do=wr, z=5, g=1, pod=trz+dg)
di = N('z-trzustkowo-dwunastnicza-dolna', ((-1.35, 110.55), (-.85, 110.6), (-.28, 110.75)), (5, 6), do=sm, z=6.5)
N('z-trzustkowo-dwunastnicza-dolna', ((-2.2, 108.85), (-1.55, 109.3), (-1.3, 110.0), (-1.1, 110.57)), (3.8, 4.6), do=di, zp=tp); N('z-trzustkowo-dwunastnicza-dolna', ((-2.35, 110.35), (-1.8, 110.45), (-1.35, 110.55)), (3.6, 4.6), do=di, zp=tt, z=5, g=1, pod=trz)
D(tp, (.12, .3, .48, .64), 1, .8, (.9, 2.2), wid=False); D(tp, (.2, .4, .58), -1, .7, (.9, 2.2), wid=False)
for q in (((-1.3, 109.0), (-.9, 109.3), (-.25, 109.6)), ((-1.5, 111.4), (-1.0, 111.05), (-.28, 111.15))): N('z-km-g--trzustkowe', q, (1.4, 3), do=sm)
for x, y in ((8.3, 116.8), (6.6, 116.05), (4.9, 115.3), (3.2, 114.6), (1.6, 114.1)): D(N('z-sl--trzustkowe', ((x+.55, y+1.0+.12*math.sin(x*3)), (x+.32, y+.55), (x, y)), (1.6, 3.4), do=sl), (.3,), 1, .6, (.8, 1.9), wid=False, p=2)
# ================= podpisy
p = lambda i, x, y, kk, c, pr=1, w='zoladek': Z.podpis(i, x, y, kk, (B1 if w == 'zoladek' else B2)(c), pr, w=w)
p('z-wrotna', 120, 432, 'p', (-1.75, 118.4)); p('z-zoladkowa-lewa', 880, 40, 'l', (1.35, 121.0)); p('z-zoladkowa-prawa', 120, 512, 'p', (-.55, 115.95)); p('z-zoladkowe-krotkie', 905, 120, 'l', (9.2, 122.1)); p('z-sledzionowa', 930, 335, 'l', (10.7, 117.32))
p('z-zoladkowo-sieciowa-lewa', 900, 450, 'l', (10.3, 114.9)); p('z-zoladkowo-sieciowa-prawa', 700, 640, 'l', (3.4, 110.12)); p('z-wrotna--g-prawa', 110, 170, 'p', (-4.4, 120.95)); p('z-wrotna--g-lewa', 330, 60, 'p', (-.85, 121.6)); p('z-pecherzykowa', 110, 330, 'p', (-5.6, 118.1)); p('z-przedodzwiernikowa', 120, 590, 'p', (-1.68, 114.4), 2)
q = lambda i, x, y, kk, c, pr=1: p(i, x, y, kk, c, pr, 'trzustka')
q('z-wrotna', 250, 745, 'p', (-1.3, 117.5)); q('z-sledzionowa', 640, 700, 'l', (10.0, 119.0-.6)); q('z-tdg-przednia', 150, 930, 'p', (-4.33, 111.0)); q('z-tdg-tylna', 150, 840, 'p', (-1.7, 116.2)); q('z-trzustkowo-dwunastnicza-dolna', 150, 1080, 'p', (-1.35, 109.8)); q('z-sl--trzustkowe', 860, 900, 'l', (6.95, 116.7)); q('z-krezkowa-gorna', 330, 1130, 'p', (.05, 107.2), 2); q('z-krezkowa-dolna', 800, 1130, 'l', (6.05, 108.4))
q('z-zoladkowo-sieciowa-prawa', 400, 940, 'l', (-1.5, 111.8), 2); q('z-km-g--trzustkowe', 330, 1040, 'p', (-1.0, 109.25), 2); q('z-zoladkowa-lewa', 520, 700, 'l', (1.35, 120.6), 2); q('z-zoladkowo-sieciowa-lewa', 760, 980, 'l', (10.1, 115.3), 2)
Z.przejscie('wrotna', 'z-wrotna', 270, 120, 'l', 'Żyła wrotna'); Z.przejscie('krezkowe', 'z-krezkowa-gorna', 455, 1192, 'd', 'Żyły krezkowe'); Z.przejscie('nieparzyste', 'z-zoladkowa-lewa', 610, 20, 'g', 'Żyły nieparzyste')
Z.zapisz()
