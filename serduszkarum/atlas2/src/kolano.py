#!/usr/bin/env python3
"""Tablica 26 „kolano”: dół podkolanowy (od tyłu) i sieć stawowa kolana (od przodu), kolano lewe. Fakty: Bochenek t. V, s. 430–440 (ryc. 219, 220)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T9_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 1000; U = 30; Y0 = 10-27.3*U
B = uklad(214, Y0, U, lustro=True); F = uklad(788, Y0, U)
K = {}
SK = [(6.6, 23), (6.2, 28), (5.5, 33), (4.95, 37.5), (4.9, 41), (5.05, 44), (5.15, 48), (5.3, 52), (5.3, 56), (5.1, 62),
      (-5.3, 62), (-5.75, 57), (-5.75, 52), (-5.7, 48), (-6.2, 44), (-6.45, 41), (-6.2, 37), (-6.3, 32), (-6.7, 27), (-7.0, 23)]

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA); b = lambda *a, **k: brzusiec(P, *a, **k); M = lambda *a, **k: mies(P, *a, **k)
    # ================= TYŁ – dół podkolanowy
    T = B; skora(P, T, SK)
    b([(5.4, 23), (5.0, 29), (3.9, 36.2)], [1.2, 1.2, .3], T, n=18, pal=MIES_G)
    K['kosc'] = kosc_udowa(P, T, tyl=True)
    # torebka stawowa z więzadłem podkolanowym skośnym; poboczne
    for q in ([(-4.6, 39.9), (-3.0, 39.2), (-1.5, 40.0), (-1.1, 42.0), (-1.4, 44.2), (-4.4, 44.4), (-5.0, 42.4)], [(3.4, 39.9), (2.2, 39.3), (.8, 40.0), (.3, 42.0), (.6, 44.2), (2.8, 44.4), (3.6, 42.4)]):
        P.bryla(gt(T, ksztalt(q, .1)), ('#a8b6b4', '#dfe6e0', '#fbfdf8', '#7f908c'), r=34, op=.62, wyp=.8, kontur=.8)
    K['piszcz'], K['strz'], K['blona'] = kosci_goleni(P, T, tyl=True)
    P.bryla(gt(T, ksztalt([(-4.5, 43.6), (-2.6, 44.1), (-1.0, 43.4), (1.0, 43.4), (2.7, 44.0), (2.9, 45.0), (1.0, 45.5), (-1.0, 45.6), (-2.6, 45.4), (-4.5, 45.0)], .1)), SCIEG, r=7, op=.7, kontur=.8)
    sciegno(P, [(-4.3, 45.7), (-2.4, 44.7), (-.4, 43.3), (1.7, 41.0)], [.3, .42, .46, .5], T, op=.85)
    sciegno(P, [(3.5, 40.9), (3.75, 43.4), (3.9, 46.6)], [.2, .19, .22], T); sciegno(P, [(-4.9, 40.8), (-4.85, 44), (-4.3, 48.8)], [.26, .24, .26], T)
    P.dolek(gt(T, ksztalt([(1.15, 51.3), (1.75, 50.4), (2.75, 50.2), (2.95, 51.1), (2.3, 51.8), (1.5, 51.9)], .1)), .75, 6)            # górny otwór błony międzykostnej
    # głębokie zginacze goleni i m. podkolanowy
    K['pt'] = b([(1.3, 52.4), (.95, 56), (.7, 63)], [.35, 1.0, 1.1], T, n=24, pal=MIES_G, sc=(.05, 0)); K['fdl'] = b([(-1.4, 52.9), (-1.9, 57), (-1.7, 63)], [.3, .75, .9], T, n=18, pal=MIES_G)
    K['fhl'] = b([(3.35, 53.6), (3.2, 57), (2.8, 63)], [.3, .8, .95], T, n=18, pal=MIES_G)
    K['pop'] = M([(3.0, 42.4), (1.5, 44.6), (-1.0, 46.2), (-3.7, 47.5)], [(3.15, 43.4), (2.0, 46.6), (.5, 49.5), (-2.0, 52.2)], T, n=40, sc=(.2, .06), zaok=6, r=28)
    # m. płaszczkowaty: odcięty – zostaje łuk ścięgnisty i kikuty przyczepów
    K['pl1'] = kikut(P, [(3.75, 47.2), (3.6, 49.6), (3.45, 52.0)], [.4, .72, .85], T, gr=.34, n=20, sc=(.14, 0)); K['pl2'] = plat(P, m(T, [(-.9, 51.6), (-1.9, 53.4), (-2.5, 56)]), m(T, [(-2.4, 51.0), (-3.5, 53), (-3.9, 55.8)]), sc=.12, r=12, n=20, gr=4)
    K['luk'] = sciegno(P, [(3.3, 49.2), (2.3, 51.3), (1.0, 52.3), (-.2, 52.3), (-1.3, 51.7)], [.2, .27, .3, .27, .16], T)
    # głowy m. brzuchatego odcięte i odsunięte na boki, m. podeszwowy
    K['gb'] = kikut(P, [(2.0, 39.6), (2.45, 41.8), (2.9, 43.9)], [.5, 1.05, 1.2], T, gr=.42, n=26, sc=(.10, 0)); K['pod'] = kikut(P, [(1.35, 38.9), (1.0, 40.4), (.75, 41.9)], [.2, .4, .4], T, gr=.2, n=12, sc=(.12, 0))
    K['gp'] = kikut(P, [(-3.2, 39.2), (-3.3, 42), (-3.55, 45.0)], [.6, 1.25, 1.4], T, gr=.46, n=30, sc=(.10, 0))
    # przywodziciel wielki z rozworem, zginacze uda
    K['mag'] = M([(-6.1, 20), (-5.7, 28), (-5.2, 33), (-4.8, 38.2)], [(2.4, 21), (1.2, 27.4), (-1.3, 30.6), (-3.5, 34.2), (-4.45, 38.3)], T, n=44, sc=(0, .2), zaok=3, pasma=3, pal=MIES_G, r=34)
    P.kreska(m(T, [(1.0, 27.9), (-1.2, 30.7), (-3.4, 34.2), (-4.4, 38)]), '#f3ecd8', 5, .85)
    nerw(P, [(-.2, 20), (.1, 26), (.15, 30.2)], [.42, .42, .42], T); ciecie(P, T((-.27, 30.3)), T((.57, 30.3)), 4.4, pal=('#b0913f', '#ecd98c', '#fbf0bd', '#7a6428'))
    K['smukly'] = b([(-6.3, 20), (-6.05, 30), (-5.8, 38), (-5.6, 44), (-4.8, 49.4), (-3.4, 51)], [.7, .6, .3, .2, .2, .25], T, n=18, pal=MIES_G, sc=(0, .5))
    K['pb'] = b([(-4.9, 20), (-4.85, 30), (-4.7, 37.4), (-4.5, 42), (-4.1, 45.6)], [1.3, 1.55, 1.35, .7, .36], T, n=32, sc=(0, .2))
    K['ps'] = b([(-3.7, 20), (-4.1, 28), (-4.7, 34), (-5.25, 41), (-5.2, 47), (-3.8, 51)], [1.0, .85, .36, .2, .2, .24], T, n=20, sc=(0, .62))
    K['dw'] = b([(1.9, 20), (2.4, 28), (2.95, 35), (3.55, 41.4), (3.95, 46.6)], [1.6, 1.6, 1.25, .6, .34], T, n=32, sc=(0, .16))
    nerw(P, [(.55, 28.6), (1.35, 33), (2.35, 38.4), (3.35, 43.2), (4.3, 47.6), (4.45, 48.8)], [.16, .17, .17, .17, .16, .1], T)
    # ================= PRZÓD – sieć stawowa
    T = F; skora(P, T, SK)
    K['fmag'] = M([(-6.1, 20), (-5.7, 28), (-5.2, 33), (-4.8, 38.2)], [(1.4, 21), (.4, 27.4), (-1.6, 30.6), (-3.7, 34.2), (-4.45, 38.3)], T, n=36, sc=(0, .2), zaok=3, pal=MIES_G, r=30)
    K['fkosc'] = kosc_udowa(P, T)
    K['fpiszcz'], K['fstrz'], K['fblona'] = kosci_goleni(P, T)
    P.dolek(gt(T, ksztalt([(1.35, 51.4), (1.8, 50.3), (2.75, 50.0), (2.95, 51.0), (2.2, 51.7)], .1)), .75, 6)
    for q in ([(-4.75, 43.6), (-3.0, 43.9), (-1.5, 43.9), (-1.7, 44.4), (-3.0, 44.7), (-4.7, 44.7)], [(3.0, 43.6), (1.6, 43.8), (.2, 43.7), (.4, 44.3), (1.6, 44.6), (3.0, 44.6)]): P.bryla(gt(T, ksztalt(q, .1)), 'chrzastka', r=8, cien=(1, 2, 3, .25), kontur=1.)
    P.bryla(gt(T, ksztalt([(-4.4, 38.6), (-2.6, 36.0), (-.6, 35.4), (1.5, 36.0), (3.2, 38.8), (3.4, 42), (2.6, 45.4), (.4, 46.4), (-1.7, 46.4), (-4.0, 45.6), (-4.9, 42)], .1)), ('#a8b6b4', '#dfe6e0', '#fbfdf8', '#7f908c'), r=22, op=.30, kontur=.7)      # torebka – przejrzysta
    K['fposr'] = M([(.9, 20), (.2, 27), (-1.0, 32), (-1.5, 36)], [(4.0, 20), (3.1, 27), (2.0, 32), (.5, 36)], T, n=26, pal=MIES_G, sc=(0, .15), zaok=4)
    K['fbocz'] = M([(3.9, 20), (3.2, 28), (2.1, 33), (1.35, 35.7)], [(7.0, 20), (5.7, 28.6), (4.7, 33), (3.85, 35.7)], T, n=36, zaok=0, pasma=3, r=32); przecznie(P, T, (1.35, 35.75), (3.85, 35.75), .17)
    K['fprz'] = M([(-.2, 20), (-2.2, 28.0), (-4.2, 32.4), (-4.95, 35.7)], [(1.7, 20), (-.2, 29), (-1.1, 33), (-1.5, 35.7)], T, n=36, zaok=0, pasma=3, r=32); przecznie(P, T, (-4.95, 35.75), (-1.5, 35.75), .17, seed=8)
    b([(1.9, 20), (1.3, 28), (.4, 32.6), (-.5, 37.7)], [1.7, 1.65, 1.25, 1.2], T, n=26, sc=(0, .42), r=26)
    K['fpl'] = sciegno(P, [(-.6, 40.6), (-.6, 44), (-.6, 48.8)], [1.3, 1.15, .95], T); K['frz'] = rzepka(P, T)
    K['mcl'] = sciegno(P, [(-4.7, 40.6), (-4.6, 43.6), (-4.1, 47), (-3.35, 50.6)], [.36, .46, .46, .36], T); K['lcl'] = sciegno(P, [(3.45, 40.9), (3.7, 43.6), (3.85, 46.8)], [.2, .21, .24], T)
    # goleń: mięśnie komory przedniej i bocznej odcięte poniżej początku
    K['fstrzl'] = ciety(P, [(4.35, 51.2), (4.5, 55), (4.3, 63)], [.5, .62, .7], T, n=18, gr=.24); K['fpdp'] = ciety(P, [(3.1, 52.4), (3.15, 56), (2.9, 63)], [.5, .62, .7], T, n=18, gr=.24)
    K['fpp'] = ciety(P, [(.55, 53.6), (.6, 57), (.5, 63)], [.8, .92, 1.0], T, n=24, gr=.32)
    K['fsm'] = b([(-6.2, 20), (-6.05, 30), (-5.8, 38), (-5.45, 45), (-4.3, 49.2), (-2.3, 51.6)], [.6, .5, .3, .22, .22, .12], T, n=14, pal=MIES_G, sc=(0, .5))
    K['fkr'] = b([(-5.0, 20), (-5.6, 29), (-5.75, 37), (-5.35, 44), (-4.2, 47.9), (-1.7, 50.4)], [1.3, 1.05, .85, .55, .4, .12], T, n=26, sc=(0, .24))
    P.wygas(gora=52, dol=56); P.zapisz('kolano')

def naczynia():
    T = Tablica('kolano', 'Kolano', H, 'kd', 'genu', 'strona lewa')
    T.widok('tyl', 'Od tyłu', 0, 0, 480, H, 'kolano lewe od\xa0tyłu', (426, 950, 'l'))
    T.widok('przod', 'Od przodu', 520, 0, 480, H, 'to samo kolano od\xa0przodu', (955, 950, 'l'))
    N = T.naczynie; W = dict(w='tyl'); f = lambda *q: m(B, q)
    ud = N('t-udowa', f((-3.07, 28.0), (-3.1, 29.4), (-3.0, 31.2), (-2.6, 33.4)), (11.6, 11), z=5, g=1, tlo=True, poczatek='laczy', koniec='laczy', pod=[K['mag'], K['pb'], K['ps']], **W)
    pk = N('t-podkolanowa', f((-2.62, 33.3), (-1.75, 35.8), (-1.15, 39), (-.8, 43), (-.45, 46.6), (.0, 49.4), (.2, 50.9)), (11, 9), od=ud, z=5, klin=False, poczatek='laczy', koniec='laczy', pod=[K['mag'], K['pb']], **W)
    pp = N('t-piszczelowa-przednia', f((.15, 50.4), (.75, 50.95), (1.45, 51.15), (2.2, 51.2)), (6.4, 5.4), od=pk, z=5, tlo=True, koniec='laczy', zakryte=[(.66, 1)], **W)
    pt = N('t-piszczelowa-tylna', f((.2, 50.8), (.2, 53), (.1, 55.6), (-.15, 58.4)), (8.4, 7.4), od=pk, z=5, klin=False, tlo=True, poczatek='laczy', koniec='przeciety', pod=[K['luk']], **W)
    N('t-strzalkowa', f((.1, 55.0), (.9, 56.4), (1.7, 57.6), (2.0, 58.6)), (5.4, 4.6), od=pt, z=5, tlo=True, koniec='przeciety', **W)
    N('t-gorna-przysrodkowa-kolana', f((-1.25, 38.1), (-2.3, 37.8), (-3.6, 37.7), (-4.9, 38.1)), (4.8, 3.4), od=pk, z=5, koniec='laczy', kret=.7, pod=[K['pb'], K['mag'], K['ps']], **W)
    gb = N('t-gorna-boczna-kolana', f((-1.15, 39.2), (0, 38.6), (1.5, 37.8), (2.8, 37.5), (3.7, 37.9)), (5.2, 3.6), od=pk, z=5, koniec='laczy', kret=.7, pod=[K['dw']], **W)
    N('t-srodkowa-kolana', f((-.95, 40.9), (-.35, 41.2), (-.1, 41.9), (-.25, 42.9)), (3.6, 2.2), od=pk, z=4, g=1, koniec='laczy', zakryte=[(.72, 1)], **W)
    lp = N('tt-lydkowe', f((-.9, 41.9), (-1.5, 42.8), (-2.2, 43.7), (-3.0, 44.6), (-3.4, 45.4)), (4.6, 2.6), od=pk, z=5, koniec='laczy', pod=[K['gp']], **W)
    lb = N('tt-lydkowe', f((-.8, 42.7), (.2, 43.0), (1.2, 43.4), (2.2, 43.7), (3.0, 44.0)), (4.4, 2.6), od=pk, z=5, koniec='laczy', pod=[K['gb']], **W)
    dp = N('t-dolna-przysrodkowa-kolana', f((-.62, 44.9), (-1.3, 45.9), (-2.4, 46.8), (-3.4, 47.35), (-4.35, 47.3), (-4.5, 46.8)), (4.6, 3.2), od=pk, z=5, kret=.6, zakryte=[(.92, 1)], koniec='laczy', pod=[K['ps'], K['smukly']], **W)
    db = N('t-dolna-boczna-kolana', f((-.5, 45.9), (.6, 45.8), (1.9, 45.4), (2.9, 45.0), (3.7, 44.9)), (4.4, 3.0), od=pk, z=5, kret=.6, koniec='laczy', pod=[K['gb'], K['dw']], **W)
    wt = N('t-wsteczna-piszczelowa-tylna', f((1.0, 51.3), (1.75, 50.0), (2.6, 48.4), (3.0, 46.8), (3.0, 45.0)), (3.0, 2.0), od=pp, do=db, z=5, kret=.6, pod=[K['pl1']], **W)
    N('g-okalajaca-strzalke', f((.2, 53.0), (1.3, 53.3), (2.6, 52.6), (3.6, 50.6), (4.3, 48.9)), (3.4, 2.2), od=pt, z=5, kret=.6, koniec='laczy', pod=[K['pl1'], K['luk']], **W)
    for q in ([(-2.1, 34.9), (-3.0, 35.0), (-3.9, 34.4)], [(-1.75, 36.0), (-.2, 35.4), (1.2, 34.4), (2.2, 32.6)]): N('t-podkolanowa', f(*q), (2.8, 1.5), od=pk, z=5, p=2, kret=.8, pod=[K['pb'], K['dw'], K['ps']], **W)
    T.galazki(dp, 2, 14, .35, .7, seed=2); T.galazki(db, 2, 12, .3, .6, seed=3, strona=1); T.galazki(gb, 2, 13, .3, .6, seed=4)

    # ================= przód
    W = dict(w='przod'); f = lambda *q: m(F, q); cz = [(0, 1)]
    uf = N('t-udowa', f((-3.05, 28.9), (-3.05, 30), (-2.95, 31.6), (-2.6, 33.4)), (9.6, 9.4), z=5, tlo=True, koniec='laczy', pod=[K['fprz']], **W)
    af = N('t-piszczelowa-przednia', f((1.1, 50.9), (1.8, 51.2), (2.1, 52.4), (2.0, 55), (1.95, 58.4)), (6.4, 6.2), z=5, tlo=True, koniec='przeciety', poczatek='gałąź', zakryte=[(0, .10)], **W)
    zk = N('t-zstepujaca-kolana', f((-3.05, 29.4), (-3.9, 30.4), (-4.35, 32.4)), (4.8, 4.2), od=uf, z=5, koniec='laczy', pod=[K['fkr']], **W)
    N('t-zstepujaca-kolana', f((-4.3, 32.0), (-4.9, 34.2), (-5.5, 38), (-5.3, 42.6), (-4.75, 46.4), (-4.45, 49.4), (-4.1, 52), (-3.7, 55)), (3.4, 1.6), od=zk, z=5, kret=.6, pod=[K['fkr'], K['fsm']], **W)
    Rz = lambda *q, r=(2.6, 2.4), **k: N(q[0], f(*q[1:]), r, z=5, **{**W, **k})
    gm = Rz('t-gorna-przysrodkowa-kolana', (-4.3, 39.0), (-4.95, 38.7), (-4.75, 38.0), (-4.0, 37.6), (-3.2, 37.6), (-2.4, 37.0), (-1.6, 36.5), r=(4.2, 2.6), poczatek='laczy', koniec='laczy', kret=.6, zakryte=[(0, .17)])
    zp = Rz('t-zstepujaca-kolana', (-4.35, 32.3), (-4.4, 34.6), (-4.35, 36.4), (-4.1, 37.65), od=zk, do=gm, r=(3.4, 2.4), kret=.7, pod=[K['fprz']])
    Rz('t-zstepujaca-kolana', (-4.1, 31.4), (-3.5, 33), (-3.0, 35), (-2.75, 37.25), od=zk, do=gm, r=(3.0, 2.2), kret=.8, pod=[K['fprz']])
    gl = Rz('t-gorna-boczna-kolana', (3.0, 38.9), (3.55, 38.7), (3.4, 37.9), (2.8, 37.45), (2.1, 37.3), (1.3, 36.6), (.0, 36.25), (-1.6, 36.5), do=gm, r=(4.4, 2.4), poczatek='laczy', kret=.6, zakryte=[(0, .12)])
    N('t-okalajaca-udo-boczna', f((3.6, 28.6), (3.2, 32), (2.75, 35), (2.55, 37.35)), (3.4, 2.4), do=gl, z=5, tlo=True, poczatek='laczy', kret=.7, pod=[K['fbocz']], **W)
    dm = Rz('t-dolna-przysrodkowa-kolana', (-3.7, 47.9), (-4.35, 47.6), (-4.2, 47.05), (-3.6, 46.6), (-2.9, 45.6), (-2.5, 43.8), (-2.9, 41.6), (-3.2, 39.6), (-3.0, 37.6), do=gm, r=(4.2, 2.4), poczatek='laczy', kret=.8, zakryte=[(0, .07)], pod=[K['mcl'], K['fkr'], K['fsm']])
    dl = Rz('t-dolna-boczna-kolana', (2.6, 45.9), (3.15, 45.6), (3.1, 45.0), (2.3, 44.6), (1.7, 43.2), (2.0, 41.2), (2.25, 39.4), (2.2, 37.4), do=gl, r=(4.0, 2.4), poczatek='laczy', kret=.8, zakryte=[(0, .09)], pod=[K['lcl']])
    pl_ = Rz('t-dolna-przysrodkowa-kolana', (-2.55, 44.2), (-1.8, 43.2), (-.6, 42.8), (.7, 42.9), (1.7, 43.4), od=dm, do=dl, r=(2.4, 2.2), kret=.7, pod=[K['fpl']])
    wa = Rz('t-wsteczna-piszczelowa-przednia', (2.1, 52.3), (2.55, 50.6), (2.6, 48.6), (2.3, 46.6), (2.3, 44.7), od=af, do=dl, r=(3.8, 2.4), kret=.8)
    Rz('t-wsteczna-piszczelowa-przednia', (2.55, 48.2), (1.6, 47.2), (.6, 46.4), (-.6, 46.0), (-2.95, 45.7), od=wa, do=dm, r=(2.2, 1.8), kret=.9, pod=[K['fpl']])
    N('t-wsteczna-piszczelowa-tylna', f((1.3, 51.0), (2.0, 49.6), (3.0, 47.6), (3.2, 45.15)), (2.8, 2.2), od=af, do=dl, z=2, g=2, zakryte=cz, **W)
    Rz('g-okalajaca-strzalke', (3.5, 49.9), (4.1, 49.5), (4.0, 48.7), (3.62, 47.6), (3.3, 46.6), (3.13, 45.5), do=dl, r=(3.2, 2.0), poczatek='laczy', kret=.4, zakryte=[(0, .16)])      # zespala się z t. dolną boczną kolana (s. 440)
    # sieć stawowa i sieć rzepki: nieregularna siatka drobnych połączeń
    gp_, gb_, dp_, db_ = 't-gorna-przysrodkowa-kolana', 't-gorna-boczna-kolana', 't-dolna-przysrodkowa-kolana', 't-dolna-boczna-kolana'
    siatka = [gm, gl, dm, dl, wa, zp, pl_]
    def s_(id_, *q, r=(1.9, 1.5), pp=2, kret=.6):
        pt_ = f(*q); naj = lambda x: min(siatka, key=lambda c: T._najbl(c, x)[1])
        siatka.append(N(id_, pt_, r, od=naj(pt_[0]), do=naj(pt_[-1]), z=5, p=pp, kret=kret, seed=len(siatka), **W))
    s_(gp_, (-3.7, 37.6), (-4.15, 39.3), (-3.8, 40.9), (-4.0, 42.7), (-3.4, 44.3), (-2.65, 44.9), r=(2.4, 2.0), pp=1)
    s_(gb_, (2.85, 37.5), (3.0, 39.2), (2.6, 41.0), (2.75, 42.8), (2.0, 44.2), r=(2.4, 2.0), pp=1)
    s_(dp_, (-3.15, 39.7), (-3.6, 40.0), (-3.85, 40.6)); s_(db_, (2.15, 40.2), (2.5, 40.0), (2.85, 40.0))
    # A(-1.9,38.2) B(-.7,37.8) C(.6,38.4) D(-1.4,39.6) E(-.1,39.2) G(.8,40.0) H(-1.1,40.7) I(.1,40.9) J(-.5,41.6)
    R1 = (1.9, 1.6); R2 = (1.6, 1.4)
    s_(gp_, (-3.0, 37.8), (-2.4, 38.3), (-1.9, 38.2), (-1.3, 37.8), (-.7, 37.8), (0, 38.2), (.6, 38.4), (1.4, 37.9), (2.2, 38.0), r=R1)
    s_(gb_, (-.1, 36.3), (-.45, 37.0), (-.6, 37.8), r=R1)
    s_(gp_, (-1.9, 38.2), (-1.75, 39.0), (-1.35, 39.6), (-.7, 39.55), (-.1, 39.2), (.25, 38.75), (.6, 38.4), r=R2)
    s_(gb_, (.75, 38.4), (1.0, 39.2), (.8, 40.0), (1.4, 40.5), (2.0, 40.6), r=R2)
    s_(dp_, (-3.0, 40.9), (-2.1, 40.4), (-1.1, 40.7), (-.6, 41.5), (-.45, 42.8), r=R1)
    s_(dp_, (-1.3, 39.6), (-1.35, 40.1), (-1.1, 40.7), r=R2); s_(db_, (.8, 40.0), (.5, 40.6), (.05, 40.9), (-.55, 41.5), r=R2)
    s_(gb_, (-.1, 39.2), (.1, 40.0), (.1, 40.85), r=R2)
    for c_, n in ((dm, 3), (dl, 3), (gm, 2), (gl, 2), (wa, 2)): T.galazki(c_, n, 13, .2, .8, seed=n)

    # ================= podpisy
    p = T.podpis; ID = 'tyl'
    p('t-podkolanowa', 424, 540, 'l', B((-.55, 45.6)), w=ID)
    p('t-gorna-boczna-kolana', 52, 330, 'p', B((1.1, 38.0)), w=ID)
    p('t-gorna-przysrodkowa-kolana', 424, 385, 'l', B((-2.6, 37.75)), w=ID)
    p('t-srodkowa-kolana', 52, 415, 'p', B((-.15, 41.6)), w=ID)
    p('tt-lydkowe', 424, 470, 'l', B((-1.9, 43.3)), w=ID)
    p('t-dolna-boczna-kolana', 52, 530, 'p', B((1.6, 45.5)), w=ID)
    p('t-dolna-przysrodkowa-kolana', 424, 630, 'l', B((-3.0, 47.2)), w=ID)
    p('t-wsteczna-piszczelowa-tylna', 52, 635, 'p', B((2.2, 49.1)), w=ID)
    p('g-okalajaca-strzalke', 52, 770, 'p', B((1.9, 53.1)), w=ID)
    p('t-piszczelowa-przednia', 52, 850, 'p', B((.8, 51.25)), p=2, w=ID)
    p('t-piszczelowa-tylna', 424, 800, 'l', B((.1, 55)), w=ID)
    p('t-udowa', 424, 100, 'l', B((-3.1, 30)), p=2, w=ID); p('t-strzalkowa', 52, 910, 'p', B((1.4, 57.2)), p=2, w=ID)
    ID = 'przod'
    p('t-zstepujaca-kolana', 585, 190, 'p', F((-4.35, 32.6)), w=ID)
    p('t-gorna-przysrodkowa-kolana', 585, 480, 'p', F((-3.6, 37.6)), w=ID) if 0 else None
    p('t-gorna-boczna-kolana', 955, 300, 'l', F((2.9, 37.45)), w=ID)
    p('t-dolna-boczna-kolana', 955, 470, 'l', F((2.4, 44.6)), w=ID)
    p('t-wsteczna-piszczelowa-przednia', 955, 590, 'l', F((2.6, 49.4)), w=ID)
    p('t-piszczelowa-przednia', 955, 800, 'l', F((2.0, 55)), w=ID)
    p('g-okalajaca-strzalke', 955, 690, 'l', F((3.98, 48.6)), w=ID)
    p('t-gorna-przysrodkowa-kolana', 585, 290, 'p', F((-3.6, 37.6)), w=ID)
    p('t-dolna-przysrodkowa-kolana', 585, 728, 'p', F((-3.3, 46.3)), w=ID)
    p('t-okalajaca-udo-boczna', 955, 170, 'l', F((2.9, 34)), p=2, w=ID)
    p('t-udowa', 585, 80, 'p', F((-3.05, 29.6)), p=2, w=ID)
    p('t-wsteczna-piszczelowa-tylna', 955, 530, 'l', F((3.0, 47.6)), p=2, w=ID)
    b = T.napis_tla; q = lambda n, U_, c, la, pp=2: b(n, U_(c)[0], U_(c)[1], 's', la=la, p=pp)
    b('sieć stawowa kolana', 955, 385, 'l', F((2.15, 40.2)), 'rete articulare genu', 1); b('sieć rzepki', 955, 235, 'l', F((.4, 38.45)), 'rete patellae', 2)
    b('rozwór ścięgnisty', 52, 190, 'p', B((-1.8, 33.2)), 'hiatus tendineus adductorius', 1); b('łuk ścięgnisty m. płaszczkowatego', 52, 700, 'p', B((1.6, 52.0)), 'arcus tendineus m. solei', 2)
    q('m. półbłoniasty', B, (-4.9, 33.5), 'm. semimembranosus'); q('m. dwugłowy uda', B, (2.7, 32), 'm. biceps femoris'); q('m. przywodziciel wielki', B, (-1.2, 28.8), 'm. adductor magnus')
    q('m. brzuchaty – głowa przyśrodkowa (odcięta)', B, (-3.4, 42.6), 'm. gastrocnemius, caput mediale'); q('głowa boczna (odcięta)', B, (2.6, 42.6), 'caput laterale'); q('m. podkolanowy', B, (-.9, 48.6), 'm. popliteus')
    q('n. kulszowy (odcięty)', B, (.1, 29.2), 'n. ischiadicus'); q('n. strzałkowy wspólny', B, (1.7, 35.4), 'n. peroneus communis', 3); q('m. płaszczkowaty (odcięty)', B, (3.6, 50.6), 'm. soleus', 3)
    q('więzadło podkolanowe skośne', B, (.7, 42.2), 'lig. popliteum obliquum', 3); q('głowa strzałki', B, (3.9, 47.6), 'caput fibulae', 3); q('powierzchnia podkolanowa', B, (.4, 36.4), 'facies poplitea', 3)
    q('rzepka', F, (-.6, 41.2), 'patella'); q('więzadło rzepki', F, (-.6, 45.2), 'lig. patellae'); q('m. krawiecki', F, (-5.7, 35), 'm. sartorius'); q('m. obszerny przyśrodkowy (odcięty)', F, (-2.6, 32.6), 'm. vastus medialis'); q('m. obszerny boczny (odcięty)', F, (3.6, 32), 'm. vastus lateralis')
    q('więzadło poboczne piszczelowe', F, (-4.3, 44.4), 'lig. collaterale tibiale', 3); q('więzadło poboczne strzałkowe', F, (3.7, 43), 'lig. collaterale fibulare', 3); q('błona międzykostna goleni', F, (2.1, 57), 'membrana interossea cruris', 3); q('m. piszczelowy przedni (odcięty)', F, (.4, 56.4), 'm. tibialis anterior')
    T.przejscie('udo', 't-udowa', B((-3.05, 0))[0], 18, 'g', 'Udo'); T.przejscie('udo', 't-udowa', F((-3.05, 0))[0], 18, 'g', 'Udo')
    T.przejscie('podudzie', 't-piszczelowa-tylna', B((.3, 0))[0], 982, 'd', 'Podudzie'); T.przejscie('podudzie', 't-piszczelowa-przednia', F((1.9, 0))[0], 982, 'd', 'Podudzie')
    return T

if __name__ == '__main__':
    podklad(); naczynia().zapisz()
