#!/usr/bin/env python3
"""Tablica „kolano”, warstwa ŻYŁ. Fakty: Bochenek t. V, s. 513–516, 522–525."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z7_wspolne import *
Z = otworz('kolano'); K, F, B = Z.m.K, Z.m.F, Z.m.B; V = Z.zyla
KO, LY, PP, PT, ST = 'z-kolana', 'z-lydkowe', 'z-piszczelowe-przednie', 'z-piszczelowe-tylne', 'z-strzalkowe'
# ================= TYŁ (x dodatnie = bocznie, na rysunku w lewo). Żyła podkolanowa ku tyłowi od tętnicy: na dole przyśrodkowo, u góry bocznie
W = dict(w='tyl', z=6); f = lambda *q: m(B, q); t = lambda i, n=0: Z.tet.os(i, 'tyl')[n]
ud = V('z-udowa', f((-2.0, 33.4), (-2.4, 31.2), (-2.55, 29.4), (-2.55, 28)), (12.4, 12.8), koniec='laczy', poczatek='laczy', g=1, pod=[K['mag'], K['pb'], K['ps']], **W)
pk = V('z-podkolanowa', f((-.5, 50.3), (-.62, 49.2), (-.95, 46.6), (-.85, 43), (-.7, 39), (-1.15, 35.8), (-2.0, 33.3)), [10.6, 11.4, 12, 12.2, 12.2, 12.2, 12.2], do=ud, klin=False, poczatek='laczy', pod=[K['mag'], K['pb']], **W)
pt = V(PT, f((-.35, 54.9), (-.5, 53), (-.5, 50.3)), (8.6, 9.8), do=pk, klin=False, poczatek='laczy', pod=[K['luk']], **W)
V(PP, f((2.2, 51.75), (1.5, 51.8), (.55, 51.3), (-.55, 49.9)), (7, 8.4), do=pk, poczatek='laczy', zakryte=[(0, .30)], **W)              # krótki, gruby, pojedynczy pień
pp = para(Z, PT, t('t-piszczelowa-tylna'), (5.4, 6), do=pt, a=.62, b=1, mostki=1, poczatek='przeciety', **W)
V(ST, f((1.72, 58.5), (1.35, 57.6), (.75, 56.7), (.5, 56.2)), (4.2, 5), do=pp[0], poczatek='przeciety', **W)
V(ST, f((2.3, 58.2), (1.95, 57.4), (1.35, 56.5), (.75, 56.35)), (4, 4.6), do=Z.os(ST, 'tyl')[0], poczatek='przeciety', **W)               # para łączy się w bardzo krótki pień
kol = lambda i, bok, r, n=0, id_=KO, **k: obok(Z, id_, t(i, n), bok, r, pk, poczatek='laczy', **{**W, **k})
kol('t-gorna-przysrodkowa-kolana', 9, (3.8, 5), pod=[K['pb'], K['mag'], K['ps']]); kol('t-gorna-boczna-kolana', 10, (4, 5.4), a=.12, pod=[K['dw']])
kol('t-srodkowa-kolana', -7, (2.8, 4), a=.2, z=5.5, g=1, zakryte=[(0, .28)]); kol('t-dolna-przysrodkowa-kolana', 9, (3.6, 4.8), a=.2, zakryte=[(0, .08)], pod=[K['ps'], K['smukly']]); kol('t-dolna-boczna-kolana', 9, (3.4, 4.6), a=.2, pod=[K['gb'], K['dw']])
kol('tt-lydkowe', 9, (3.2, 5), id_=LY, a=.12, pod=[K['gp']]); kol('tt-lydkowe', 9, (3.2, 5), 1, LY, a=.2, pod=[K['gb']])
os_ = V('z-odstrzalkowa', f((1.0, 48.6), (.95, 47), (.7, 45.2), (.1, 43.4), (-.78, 41.6)), [6.6, 6.8, 7, 7.8, 7.2], do=pk, poczatek='przeciety', **{**W, 'z': 8})
V('z-udowo-podkolanowa', f((.95, 35.4), (.85, 38), (1.0, 41), (1.15, 43.4), (.82, 45.8)), (4, 4.8), do=os_, poczatek='przeciety', kret=.6, **{**W, 'z': 8})
# ================= PRZÓD
W = dict(w='przod', z=6); f = lambda *q: m(F, q); t = lambda i, n=0: Z.tet.os(i, 'przod')[n]
V('z-udowa', f((-2.1, 33.4), (-2.45, 31.6), (-2.55, 30), (-2.5, 28.9)), (10.6, 11), koniec='przeciety', poczatek='laczy', pod=[K['fprz']], **{**W, 'z': 4})
para(Z, PP, t('t-piszczelowa-przednia'), (4.6, 5.2), a=.17, b=1, mostki=2, koniec='laczy', poczatek='przeciety', **{**W, 'z': 5})
gm = obok(Z, KO, t('t-gorna-przysrodkowa-kolana'), -7, (2.4, 4), poczatek='cienki', koniec='laczy', zakryte=[(.84, 1)], **W)
gl = obok(Z, KO, t('t-gorna-boczna-kolana'), -7, (2.4, 4), b=.62, poczatek='cienki', koniec='laczy', zakryte=[(.84, 1)], **W)
obok(Z, KO, t('t-dolna-przysrodkowa-kolana'), 7, (2.2, 4), b=.72, koniec='laczy', zakryte=[(.9, 1)], pod=[K['mcl'], K['fkr'], K['fsm']], **W)
obok(Z, KO, t('t-dolna-boczna-kolana'), 7, (2.2, 4), b=.7, koniec='laczy', zakryte=[(.88, 1)], pod=[K['lcl']], **W)
V('z-odpiszczelowa', f((-3.9, 58), (-4.6, 54), (-5.6, 49), (-6.1, 44.5), (-6.25, 40), (-6.1, 35), (-5.9, 28.8)), (6.4, 7), koniec='przeciety', poczatek='przeciety', kret=.6, **{**W, 'z': 8})
# ================= podpisy
p = Z.podpis; w = 'tyl'
p('z-podkolanowa', 424, 540, 'l', B((-.95, 45.6)), w=w); p(KO, 52, 330, 'p', B((1.1, 38.3)), w=w); p(LY, 424, 470, 'l', B((-1.9, 43.6)), w=w); p('z-odstrzalkowa', 52, 600, 'p', B((.95, 47.4)), w=w); p('z-udowo-podkolanowa', 52, 430, 'p', B((.95, 40.4)), w=w)
p(PT, 424, 800, 'l', B((-.55, 56.4)), w=w); p(PP, 52, 740, 'p', B((1.3, 51.7)), w=w); p(ST, 52, 900, 'p', B((1.9, 57.4)), w=w); p('z-udowa', 424, 100, 'l', B((-2.6, 30)), p=2, w=w); p(KO, 424, 385, 'l', B((-2.6, 38)), p=2, w=w); p(KO, 424, 630, 'l', B((-3.0, 47.4)), p=2, w=w); p(KO, 52, 510, 'p', B((1.9, 45.7)), p=2, w=w)
w = 'przod'
p('z-odpiszczelowa', 585, 440, 'p', F((-6.2, 41)), w=w); p(KO, 955, 300, 'l', F((2.9, 37.2)), w=w); p(PP, 955, 800, 'l', F((2.2, 55)), w=w); p('z-udowa', 585, 90, 'p', F((-2.5, 29.8)), w=w); p(KO, 955, 470, 'l', F((2.4, 44.8)), p=2, w=w); p(KO, 585, 290, 'p', F((-3.6, 37.4)), p=2, w=w); p(KO, 585, 728, 'p', F((-3.3, 46.5)), p=2, w=w)
j = Z.przejscie; j('udo', 'z-udowa', B((-2.6, 0))[0], 18, 'g', 'Udo'); j('udo', 'z-udowa', F((-2.6, 0))[0], 18, 'g', 'Udo'); j('podudzie', PT, B((.3, 0))[0], 982, 'd', 'Podudzie'); j('podudzie', PP, F((1.9, 0))[0], 982, 'd', 'Podudzie'); j('zyly-kd', 'z-odpiszczelowa', 520, 640, 'p', 'Żyły powierzchowne')
zapisz_gladko(Z, 'kolano.zyly')
