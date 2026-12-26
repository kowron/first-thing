#!/usr/bin/env python3
"""Tablica „przedramie”, warstwa ŻYŁ (głębokie). Fakty: Bochenek t. V, s. 489–491, 496–500."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z6_wspolne import *
Z = warstwa4('przedramie'); K, F, B, m = Z.m.K, Z.m.F, Z.m.B, Z.m.m; f = lambda *q: m(F, q); b = lambda *q: m(B, q)
W = dict(w='przod'); t = lambda i, n=0, w='przod': Z.tet.os(i, w)[n]
def dol(pts, *cel):
    q = min((c for z in cel for c in z['c']), key=lambda c: math.dist(c, pts[-1])); return list(pts)+([q] if math.dist(q, pts[-1]) > 3 else [])
def most(id_, v1, v2, ts, r, **k):
    """Krótkie poprzeczne zespolenia między żyłami pary."""
    for i, y in enumerate(ts):
        a = min(v1['c'], key=lambda c: abs(c[1]-F((0, y+(.45 if i % 2 else -.45)))[1])); q = min(v2['c'], key=lambda c: abs(c[1]-F((0, y))[1]))
        Z.zyla(id_, [a, ((a[0]+q[0])/2+1, (a[1]+q[1])/2+2.5), q], r, do=v2, zp=v1, klin=False, **{**W, 'z': 6, **k})
# żż. ramienne powstają ze spływu w zgięciu łokciowym
vb = Z.zyla('z-ramienne', f((-.12, 33.7), (-.42, 32.5), (-.9, 31.3), (-1.3, 30.3)), (7, 8), z=6, tlo=True, poczatek='laczy', koniec='przeciety', **W)
vp = Z.zyla('z-ramienne', f((-.92, 34.3), (-1.32, 33.1), (-1.8, 31.9), (-2.3, 30.8)), (8, 9), z=6, tlo=True, poczatek='laczy', koniec='przeciety', **W)
# żż. promieniowe i łokciowe: para po obu stronach tętnicy, 8–15 zastawek, liczne poprzeczne połączenia
q = Z.wzdluz(t('t-promieniowa'), bok=14, a=.10)+f((.3, 34.55)); p1 = Z.zyla('z-promieniowe', q+f((-.12, 33.75)), [3.6]+[4.2]*(len(q)-3)+[5.2, 5.6, 6], do=vb, z=6, poczatek='przeciety', pod=[K['apl']], **W)
q = Z.wzdluz(t('t-promieniowa'), bok=-14, a=.14); p2 = Z.zyla('z-promieniowe', q+f((-.1, 36.5), (-.55, 35.3), (-.92, 34.2)), [3.6]+[4.2]*(len(q)-2)+[4.8, 5, 5.2, 5.4], do=vp, z=6, poczatek='przeciety', pod=[K['apl']], **W)
q = Z.wzdluz(t('t-lokciowa'), bok=-14.5, a=.07); l1 = Z.zyla('z-lokciowe', q+f((-.98, 34.3)), [4]+[4.6]*(len(q)-2)+[5.6, 6.2], do=vp, z=6, poczatek='przeciety', pod=[K['fcu']], **W)
q = Z.wzdluz(t('t-lokciowa'), bok=14.5, a=.12); l2 = Z.zyla('z-lokciowe', q+f((-.42, 35.45)), [4]+[4.6]*(len(q)-2)+[5, 5.2], do=p2, z=6, poczatek='przeciety', pod=[K['fcu']], **W)
Z.zyla('z-ramienne', f((-.14, 33.8), (-.5, 33.6), (-1.05, 33.9)), 4., do=vp, zp=vb, z=6, tlo=True, klin=False, **W)
most('z-promieniowe', p2, p1, (37.9, 40.6, 43.9, 46.4, 49.8, 52.9), 2.8); most('z-lokciowe', l1, l2, (38.2, 41.2, 44.6, 47.4, 50.4, 53.0, 55.6), 3, pod=[K['fcu']])
for i, (a, do) in enumerate((([(3.25, 46.2), (3.05, 44.9), (2.85, 43.6)], p1), ([(1.5, 46.4), (1.85, 45), (2.15, 43.7)], p2), ([(1.35, 51), (1.65, 49.8), (2.0, 48.6)], p2), ([(-1.4, 44.2), (-1.9, 43), (-2.45, 41.6)], l2), ([(-1.2, 49.6), (-1.7, 48.2), (-2.1, 47)], l2), ([(-3.9, 48.4), (-3.5, 47), (-3.15, 45.6)], l1))): Z.zyla(do['id'], f(*a), (1.4, 2.8), do=do, z=6, p=2, kret=.6, seed=i, pod=[K['fcu']] if do is l1 else None, **W)
# żż. międzykostne: przednie wzdłuż tętnicy, wspólny pień uchodzi do spływu żż. łokciowych i promieniowych w zgięciu łokciowym
mw = Z.zyla('z-miedzykostne', f((.02, 39.7), (-.45, 38.7), (-.7, 37.6), (-.75, 36.6), (-.62, 35.5)), (5, 5.6), do=p2, z=5, poczatek='laczy', **W)
q = Z.wzdluz(t('t-miedzykostna-przednia'), bok=-8.5, a=.04); m1 = Z.zyla('z-miedzykostne', dol(q, mw), (2.6, 3.8), do=mw, z=5, g=1, pod=[K['nb'], K['pq']], **W)
q = Z.wzdluz(t('t-miedzykostna-przednia'), bok=8.5, a=.06); m2 = Z.zyla('z-miedzykostne', dol(q+f((.2, 39.75)), mw), (2.6, 3.8), do=mw, z=5, g=1, pod=[K['nb'], K['pq']], **W)
most('z-miedzykostne', m1, m2, (42.2, 45.2, 48.4), 2.2, z=5, g=1)
Z.zyla('z-miedzykostne', f((1.15, 40.0), (.85, 39.15), (.3, 38.75), (-.35, 38.85)), (3.6, 4), do=mw, z=5, g=1, poczatek='laczy', zakryte=[(0, .4)], **W)       # z tylnej strony błony międzykostnej
# żż. wsteczne do tego samego spływu
r = Z.zyla('z-promieniowe', Z.wzdluz(t('t-wsteczna-promieniowa'), bok=7.5, a=.14, b=.95)+f((1.0, 35.75)), (2.6, 4), do=p1, z=6, pod=[K['br']], p=2, **W); Z.zyla('z-lokciowe', Z.wzdluz(t('t-wsteczna-lokciowa'), bok=-7, a=.10, b=.95)+f((-1.75, 36.65)), (2.6, 4), do=l1, z=6, pod=[K['kikut']], p=2, **W)
# powierzchowne: ż. pośrodkowa głęboka łokcia
Z.zyla('z-posrodkowa-gleboka-lokcia', f((-.2, 33.4), (.25, 32.4), (.4, 31.2)), (4.2, 4.4), do=None, zp=vb, z=7, tlo=True, koniec='przeciety', **W)
# ================= TYŁ
W = dict(w='tyl'); mt = t('t-miedzykostna-tylna', 0, 'tyl')
v1, v2 = Z.towarzyszace('z-miedzykostne', mt, (2, 4), a=.0, z=6, pod=[K['todwr'], K['tanc']], koniec='laczy', mostki=6, **W)
for n, do, bo, a0 in ((1, v2, 0, .12), (2, v2, 0, .12), (3, v1, 0, .12), (4, v2, 0, .12), (5, v1, 0, .12)):
    q = Z.wzdluz(t('t-miedzykostna-tylna', n, 'tyl'), bok=4.6, a=.24); d = min((v1, v2), key=lambda v: min(math.dist(c, q[-1]) for c in v['c'])); Z.zyla('z-miedzykostne', dol(q, d), (1.2, 2.3), do=d, z=6, p=2, **W)
Z.zyla('z-miedzykostne', dol(Z.wzdluz(t('t-miedzykostna-wsteczna', 0, 'tyl'), bok=7, a=.12), v1, v2), (2.2, 3.4), do=min((v1, v2), key=lambda v: min(math.dist(c, B((.8, 38.4))) for c in v['c'])), z=6, pod=[K['tanc'], K['todwr']], **W)
Z.towarzyszace('z-miedzykostne', t('t-miedzykostna-przednia', 0, 'tyl'), (1.8, 2.6), z=4, g=1, pod=[K['tepl'], K['tei']], koniec='laczy', mostki=2, **W)
Z.towarzyszace('z-promieniowe', t('t-promieniowa', 0, 'tyl'), (2.6, 3), z=5, poczatek='przeciety', koniec='laczy', pod=[K['tapl'], K['tepb'], K['tepl']], mostki=1, **W)
# ================= podpisy
p = Z.podpis; a = dict(w='przod')
p('z-promieniowe', 474, 640, 'l', F((2.88, 46)), **a); p('z-lokciowe', 78, 700, 'p', F((-2.75, 48)), **a); p('z-miedzykostne', 78, 480, 'p', F((.22, 44.4)), **a)
p('z-ramienne', 78, 110, 'p', F((-1.8, 32)), **a); p('z-posrodkowa-gleboka-lokcia', 450, 70, 'l', F((.35, 31.9)), p=2, **a)
a = dict(w='tyl'); p('z-miedzykostne', 905, 470, 'l', B((-.1, 42.8)), **a); p('z-promieniowe', 580, 985, 'p', B((3.0, 58.4)), p=2, **a)
Z.przejscie('ramie', 'z-ramienne', 330, 18, 'g', 'Ramię i łokieć'); Z.przejscie('reka', 'z-promieniowe', 400, 1130, 'd', 'Ręka'); Z.przejscie('reka', 'z-lokciowe', 160, 1130, 'd', 'Ręka'); Z.przejscie('zyly-kg', 'z-posrodkowa-gleboka-lokcia', 512, 118, 'p', 'Żyły powierzchowne')
if __name__ == '__main__': zapisz_gladko(Z, 'przedramie.zyly')
