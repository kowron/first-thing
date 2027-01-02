#!/usr/bin/env python3
"""Tablica „stopa”, warstwa ŻYŁ. Fakty: Bochenek t. V, s. 513–515, 519–522."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z7_wspolne import *
Z = otworz('stopa'); K, D, G = Z.m.K, Z.m.D, Z.m.G; V = Z.zyla
PP, PT, GS, PM, PB, LU, SR, PZ = 'z-piszczelowe-przednie', 'z-piszczelowe-tylne', 'z-grzbietowe-stopy', 'z-podeszwowe-przysrodkowe', 'z-podeszwowe-boczne', 'z-luk-podeszwowy', 'z-podeszwowe-srodstopia', 'z-przeszywajace-stopy'
LG, SG = 'z-luk-grzbietowy-stopy', 'z-grzbietowe-srodstopia'
# ================= GRZBIET: głębokie przy tętnicy, nad nimi (blade) powierzchowne z łukiem grzbietowym
W = dict(w='grzbiet', z=5); f = lambda *q: m(D, q); t = lambda i, n=0: Z.tet.os(i, 'grzbiet')[n]; SC = [K['ehl'], K['ehb']]
pp = para(Z, PP, t('t-piszczelowa-przednia'), (5.6, 6), mostki=1, koniec='przeciety', poczatek='laczy', pod=SC, **W)
gs = para(Z, GS, t('t-grzbietowa-stopy'), (4.6, 5.6), mostki=3, a=.02, do=PP, poczatek='laczy', pod=SC, **W)
Q = {**W, 'z': 8, 'tlo': True}
od = V('z-odpiszczelowa', f((-2.65, 3.6), (-2.15, .6), (-2.3, -2.2), (-2.65, -4.8)), (8, 8.6), koniec='przeciety', poczatek='laczy', **Q)
bp = V('z-brzezna-przysrodkowa', f((-3.25, 14.4), (-3.72, 11.4), (-3.7, 8.8), (-3.35, 6), (-2.65, 3.6)), (4, 8), do=od, klin=False, **Q)
os_ = V('z-odstrzalkowa', f((3.5, 3.6), (3.62, 2.3), (3.45, .8), (3.2, -1)), (6.4, 6.2), koniec='laczy', zakryte=[(.3, 1)], **Q)
bb = V('z-brzezna-boczna', f((4.42, 14.2), (4.3, 10.6), (3.95, 7.6), (3.6, 5.2), (3.5, 3.6)), (4, 6.4), do=os_, klin=False, **Q)
lg = V(LG, f((4.25, 10.0), (3.5, 11.7), (2.1, 12.8), (.3, 13.3), (-1.4, 13.1), (-2.8, 12.3), (-3.72, 11)), (5.2, 6), do=bp, zp=bb, **Q)
sg = [V(SG, f(*q), (3.4, 4.4), do=lg, **Q) for q in ([(-1.62, 17), (-1.6, 14.9), (-1.35, 13.1)], [(.12, 16.6), (.12, 14.8), (.3, 13.3)], [(1.8, 16.4), (1.66, 14.4), (1.6, 13.0)], [(3.2, 15.6), (3.05, 13.6), (2.75, 12.4)])]
R = {**W, 'z': 9}
V(PZ, f((-1.18, 10.9), (-.92, 10.3), (-.82, 9.5), (-1.05, 8.75)), (4, 4.8), do=gs[1], poczatek='laczy', zakryte=[(0, .4)], **{**W, 'z': 6})                      # tylne: z podeszwy do żył głębokich…
for q in ([(-.2, 9.7), (-.3, 10.6), (-.3, 11.8), (-.05, 13.2)], [(1.05, 10.4), (1.0, 11.2), (1.05, 12.1), (1.2, 13.1)], [(2.2, 10.7), (2.1, 11.3), (2.15, 12), (2.35, 12.7)]): V(PZ, f(*q), (3.6, 4.2), do=lg, poczatek='laczy', zakryte=[(0, .28)], **{**W, 'z': 6})      # …i powierzchownych grzbietu
for i, (x, y) in enumerate(((-1.05, 16.0), (.6, 15.9), (2.1, 15.5), (3.45, 14.8))): V(PZ, f((x, y), (x+.03, y-.55), (x-.15, y-1.0), (x-.45, y-1.35)), (3, 3.4), do=sg[i], poczatek='laczy', zakryte=[(0, .4)], **{**W, 'z': 6})                      # przednie
# ================= PODESZWA
W = dict(w='podeszwa', z=6); f = lambda *q: m(G, q); t = lambda i, n=0: Z.tet.os(i, 'podeszwa')[n]
pt = para(Z, PT, t('t-piszczelowa-tylna'), (5.8, 6.4), mostki=1, a=.0, b=.96, koniec='przeciety', poczatek='laczy', **W)
tb = [t('t-podeszwowa-boczna'), t('luk-podeszwowy')]; fr = tb[0]['s'][-1]/(tb[0]['s'][-1]+tb[1]['s'][-1])
pb, lu = [], []                                                             # żż. podeszwowe boczne i podwójny łuk jako jeden gładki tor
for bok in (-14.6, 14.6):
    c = Z.wzdluz(tb, bok, .07, 1); n = round((len(c)-1)*(1-fr)/.93); d = min(pt, key=lambda q: Z._najbl(q, c[-1])[1])
    pb.append(V(PB, c[n:]+[Z.punkt(d, .01)], (4.8, 5.6), do=d, poczatek='laczy', **W)); lu.append(V(LU, c[:n+1], (3.8, 4.8), do=pb[-1], klin=False, poczatek='laczy', pod=[K['fdmb']], **W))
li = min(lu, key=lambda c: Z.punkt(c, .4)[1]); mostek(Z, pb, 6); mostek(Z, lu, 4)
pm = para(Z, PM, [t('t-podeszwowa-przysrodkowa'), t('t-podeszwowa-przysrodkowa--g-gleboka')], (2.8, 4.4), mostki=4, a=.12, b=1, do=PT, pod=[K['ah']], **W)
for i in range(4): para(Z, SR, t('tt-podeszwowe-srodstopia', i), (2.2, 3), mostki=1 if i in (1, 2) else 2, a=.10, b=.98, do=LU, pod=[K['addo'], K['addt']], seed=i, **W)
V(PZ, f((-1.36, 7.7), (-1.3, 8.4), (-1.05, 9.0))+[li['c'][-3]], (4, 4.4), klin=False, do=li, poczatek='laczy', zakryte=[(0, .5)], **W)
for x, y in ((-.02, 10.4), (1.12, 11.05), (2.2, 11.3)): q = min(li['c'], key=lambda v: math.dist(v, G((x-.15, y)))); V(PZ, [(q[0]+dx, q[1]+dy) for dx, dy in ((12, -34), (14, -20), (9, -8), (0, 0))], (3, 3.6), do=li, poczatek='laczy', zakryte=[(0, .45)], **W)
# ================= podpisy
p = Z.podpis; w = 'grzbiet'
p(GS, 84, 370, 'p', D((-.25, 3.4)), w=w); p(PP, 118, 80, 'p', D((.2, -3.6)), w=w); p(PZ, 444, 590, 'l', D((2.15, 11.5)), w=w); p(LG, 48, 780, 'p', D((-2.4, 12.6)), w=w); p('z-odpiszczelowa', 84, 230, 'p', D((-2.2, 0)), w=w); p('z-brzezna-przysrodkowa', 70, 560, 'p', D((-3.7, 8.4)), w=w)
p('z-brzezna-boczna', 440, 480, 'l', D((3.8, 6.6)), w=w); p('z-odstrzalkowa', 420, 330, 'l', D((3.6, 2.6)), w=w); p(SG, 452, 920, 'l', D((3.18, 15)), w=w); p(PZ, 48, 900, 'p', D((-1.05, 15.6)), p=2, w=w)
w = 'podeszwa'
p(PB, 606, 400, 'p', G((1.5, 5.4)), w=w); p(LU, 556, 760, 'p', G((2.3, 11.6)), w=w); p(PM, 900, 340, 'l', G((-2.7, 3.2)), w=w); p(SR, 944, 760, 'l', G((-1.8, 12.4)), w=w); p(PT, 900, 150, 'l', G((-3.2, -2)), w=w); p(PZ, 944, 560, 'l', G((-1.15, 8.8)), w=w)
b = Z.napis_tla; b('m. odwodziciel palucha', 944, 470, 'l', G((-3.4, 6.8)), 'm. abductor hallucis', 3) if 0 else None
j = Z.przejscie; j('podudzie', PP, D((.4, 0))[0], 18, 'g', 'Podudzie'); j('podudzie', PT, G((-3.0, 0))[0], 62, 'g', 'Podudzie'); j('zyly-kd', LG, -10, 690, 'l', 'Żyły powierzchowne')
zapisz_gladko(Z, 'stopa.zyly')
