#!/usr/bin/env python3
"""Tablica 27 „podudzie”: podudzie lewe od przodu i od tyłu. Fakty: Bochenek t. V, s. 436–444 (ryc. 221, 222)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T10_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 1180
F = uklad2(235, 84, 28.5, 23.6)
B = uklad2(738, 84, 28.5, 23.6, lustro=True)
K = {}
SK_F = [(4.9, -6), (5.2, -2), (5.2, 1), (5.5, 5), (5.85, 10), (5.6, 15), (4.95, 21), (4.25, 27), (3.8, 32), (3.95, 36), (4.3, 38.5), (4.2, 41), (4.5, 45), (4.6, 50),
        (-4.6, 50), (-4.2, 45), (-3.7, 41), (-3.85, 38), (-3.55, 35), (-3.3, 31), (-3.8, 26), (-4.9, 19), (-5.5, 13), (-5.5, 8), (-5.0, 3), (-5.0, -1), (-5.3, -6)]
SK_B = SK_F[:9]+[(3.95, 36), (4.2, 38.4), (3.7, 40.6), (3.35, 43), (2.3, 44.7), (.1, 45.2), (-2.1, 44.7), (-3.0, 43), (-3.3, 40.6), (-3.85, 38)]+SK_F[17:]

def skora(P, T, sk):
    g = gt(T, ksztalt(sk, .1)); P.cien(g, 9, 13, 15, .2)
    P.bryla(g, 'skora', r=32, wyp=.42, plamy=.6, faktura=.06, ziarno=3, kontur=1.6); P.plama(g.buffer(-20), '#e6bda4', .34, 12)

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA); t = Tlo(P); b = lambda *a, **k: brzusiec(P, *a, **k)
    # ================= PRZÓD
    T = F; skora(P, T, SK_F)
    b([(-3.2, 1.5), (-4.1, 6), (-4.35, 11), (-3.95, 16), (-3.2, 22), (-2.7, 28), (-2.4, 33)], [.3, .85, 1.0, .95, .7, .4, .25], T, n=24, pal=MIES_G, sc=(.04, .2))          # łydka zza piszczeli
    K['ud'] = kosc(P, ksztalt(UDOWA, .1), T, 40)
    # stęp widziany od przodu (stopa opuszczona)
    kosteczka(P, T, [(1.0, 38.6), (2.4, 38.7), (3.1, 39.9), (3.0, 41.3), (2.0, 41.8), (1.1, 40.9)])                           # piętowa
    kosteczka(P, T, [(-1.55, 37.3), (0, 37.15), (1.6, 37.3), (1.85, 38.3), (1.3, 39.3), (.75, 40.5), (-.3, 41.0), (-1.4, 40.6), (-1.75, 39.2), (-1.85, 38.2)], 24)     # skokowa
    kosteczka(P, T, [(-2.2, 41.3), (-1.4, 40.8), (-.2, 41.1), (.55, 40.9), (.7, 41.8), (-.3, 42.4), (-1.6, 42.4), (-2.3, 42.1)], 15)
    kosteczka(P, T, [(.95, 41.4), (1.9, 41.95), (2.9, 41.6), (3.1, 43.2), (2.3, 44.3), (1.2, 44.1), (.85, 42.8)], 18)
    for x0, x1 in ((-2.75, -1.55), (-1.45, -.55), (-.45, .75)): kosteczka(P, T, [(x0, 42.6), ((x0+x1)/2, 42.5), (x1, 42.6), (x1+.05, 44.0), ((x0+x1)/2, 44.2), (x0-.05, 44.0)], 12)
    for i, x in enumerate((-2.35, -1.05, .15, 1.35, 2.5)): kosc(P, gt(T, kosc_dluga((x, 44.4), (x*1.35, 52), .62, .34, .6)), None, 11)
    K['str'] = kosc(P, ksztalt(STRZALKA, .1), T, 14)
    K['bl'] = blona(P, T, ksztalt(BLONA_G, .1), 5, 35)
    K['pi'] = kosc(P, ksztalt(PISZCZEL, .1), T, 30)
    P.kreska(m(T, [(-.4, 5.6), (-.75, 9), (-.8, 15), (-.95, 21), (-1.2, 27), (-1.7, 32)]), '#7b6040', 2.2, .28)               # brzeg przedni
    for q in ([(-1.7, .9), (-2.6, 1.2), (-3.5, 1.1)], [(1.6, .9), (2.5, 1.2), (3.4, 1.1)]): P.kreska(m(T, q), '#7b6040', 1.8, .35)
    # łąkotki, więzadło rzepki, rzepka
    for z in (-1, 1): P.bryla(gt(T, ksztalt([(z*3.9, .15), (z*3.0, .35), (z*1.5, .3), (z*1.5, -.1), (z*3.0, -.3), (z*3.95, -.45)], .1)), 'chrzastka', r=5, kontur=1)
    K['rz'] = kosc(P, ksztalt(RZEPKA, .1), T, 30)
    b([(-3.5, -6), (-3.1, -4.6), (-2.2, -3.2)], [1.4, 1.0, .2], T, n=20, sc=(0, .2)); b([(3.4, -6), (2.9, -5), (2.1, -4.0)], [1.2, .7, .2], T, n=20, sc=(0, .2))
    K['wr'] = sciegno(P, [(0, -1.5), (-.1, 1), (-.3, 3.2), (-.45, 5.4)], [1.15, 1.0, .85, .6], T, cien=(3, 5, 5, .34))
    # mm. strzałkowe, prostownik długi palców, prostownik długi palucha, piszczelowy przedni
    K['strz'] = b([(4.2, 2.6), (4.75, 6.5), (4.95, 11), (4.6, 17), (4.1, 23), (3.65, 29), (3.45, 33), (3.4, 36.5), (3.05, 38.6)], [.35, .72, .8, .78, .62, .38, .2, .2, .18], T, n=24, pal=MIES_G, sc=(.05, .3))
    P.bryla(gt(T, ksztalt(STRZALKA, .1)), 'kosc', r=13, faktura=.32, ziarno=9, plamy=1.2, kontur=1.6, wtop=(box(300, T((0, 35.6))[1], 420, 1100), 7))      # kostka boczna przykrywa ścięgna
    K['edl'] = b([(3.5, 2.7), (3.55, 6), (3.55, 11), (3.35, 17), (3.0, 23), (2.55, 28), (2.1, 32), (1.75, 34.6), (1.55, 36.4)], [.25, .66, .82, .78, .62, .44, .36, .34, .3], T, n=26, sc=(.03, .24))
    K['edls'] = [sciegno(P, [(1.98+d*.19, 32.4), (1.62+d*.27, 35.8), (1.45+d*.6, 39.4), (a, 43.5), (a*1.35, 51)], [.05, .11, .15, .14, .14], T, cien=(2, 3, 3, .28), kontur=.9) for d, a in ((-.9, -.75), (-.3, .3), (.3, 1.4), (.9, 2.45))]
    K['ehl'] = b([(2.5, 14.5), (2.42, 18), (2.32, 22), (2.05, 26), (1.68, 30), (1.22, 33), (.6, 35.3), (-.25, 38), (-1.0, 41.5), (-1.9, 45), (-2.9, 51)], [.1, .36, .46, .46, .34, .2, .17, .17, .17, .17, .17], T, n=20, sc=(.03, .5))
    K['ta'] = b([(2.35, 1.6), (1.35, 4.6), (.35, 9), (-.05, 14), (-.3, 19), (-.5, 24), (-.85, 29), (-1.35, 34), (-1.9, 38), (-2.5, 41.6), (-3.0, 43.6)], [.4, .92, 1.12, 1.15, .92, .5, .25, .22, .22, .24, .3], T, n=34, sc=(.03, .46))
    troczek(P, T, [(-2.9, 30.6), (-1, 30.9), (1.5, 30.9), (3.6, 30.4), (3.7, 33.2), (1.5, 33.6), (-1, 33.5), (-3.0, 33.1)], [[(-3, 30.6+j), (0, 31+j), (3.7, 30.4+j)] for j in np.arange(.1, 2.8, .3)], .24)
    for q in ([(3.4, 38.2), (2.2, 38.0), (.5, 37.2), (-1.4, 36.4), (-2.9, 36.4), (-2.95, 37.4), (-1.5, 37.5), (.4, 38.5), (2.2, 39.6), (3.5, 39.7)], [(.7, 38.7), (-.7, 39.6), (-2.2, 40.6), (-3.2, 41.2), (-2.7, 42.0), (-1.6, 41.4), (-.1, 40.3), (1.2, 39.5)]):
        troczek(P, T, q, [], .26)
    # ================= TYŁ
    T = B; skora(P, T, SK_B); kosc(P, ksztalt(UDOWA, .1), T, 40)
    P.dolek(gt(T, ksztalt([(-.75, -2.9), (0, -3.6), (.75, -2.9), (.75, -.9), (0, -.7), (-.75, -.9)], .1)), .4, 7)               # dół międzykłykciowy
    kosteczka(P, T, [(-1.6, 37.3), (0, 37.1), (1.65, 37.3), (1.7, 38.6), (1.1, 39.6), (0, 39.5), (-1.1, 39.7), (-1.75, 38.6)], 20)       # skokowa
    K['pieta'] = kosteczka(P, T, [(-1.25, 39.4), (0, 39.0), (1.35, 39.4), (1.85, 40.6), (1.95, 42.4), (1.55, 43.7), (.2, 44.2), (-1.3, 43.9), (-1.75, 42.6), (-1.75, 40.9), (-2.35, 40.2), (-2.1, 39.4)], 26)
    blona(P, T, ksztalt(BLONA_G, .1), 5, 35); kosc(P, ksztalt(STRZALKA, .1), T, 14); kosc(P, ksztalt(PISZCZEL, .1), T, 30)
    for q in ([(-1.7, .95), (-2.6, 1.25), (-3.5, 1.1)], [(1.6, .95), (2.5, 1.25), (3.4, 1.1)]): P.kreska(m(T, q), '#7b6040', 1.8, .35)
    P.kreska(m(T, [(1.6, 5.4), (.2, 7.4), (-1.2, 9.6), (-2.3, 12)]), '#7b6040', 2.6, .4)                                        # kresa m. płaszczkowatego
    for q in ((-1.12, 13.9), (2.98, 19.5)): P.dolek(affinity.scale(Point(T(q)).buffer(1, 16), 3.4, 6), .6, 1.6)                    # otwory odżywcze
    P.dolek(affinity.scale(Point(T((1.62, 32.9))).buffer(1, 16), 5, 8), .55, 2)                                                 # otwór w błonie
    for z in (-1, 1): P.bryla(gt(T, ksztalt([(z*3.9, .15), (z*3.0, .4), (z*1.3, .35), (z*1.3, -.1), (z*3.0, -.25), (z*3.95, -.45)], .1)), 'chrzastka', r=5, kontur=1)
    K['pop'] = mies(P, m(T, [(3.3, -1.6), (2.6, .1), (1.2, 1.5), (-.6, 2.7), (-2.7, 3.7)]), m(T, [(3.75, -.7), (3.1, 1.4), (1.9, 3.6), (.1, 6.2), (-2.35, 9.8)]), n=30, sc=(.22, .05), zaok=8, pal=MIES_G)
    # mm. strzałkowe
    K['tstrz'] = b([(4.4, 2.8), (4.85, 7), (4.85, 12), (4.5, 18), (4.0, 24), (3.55, 29), (3.3, 33), (3.05, 37), (3.0, 39.6), (3.2, 41)], [.35, .72, .85, .8, .62, .42, .24, .22, .22, .2], T, n=26, sc=(.05, .28))
    # głębokie zginacze
    K['tp'] = b([(1.75, 7.6), (1.55, 11), (1.4, 15), (1.05, 20), (.4, 25), (-.75, 30), (-1.95, 34), (-2.5, 37), (-2.55, 39.4), (-2.45, 40.6)], [.3, .95, 1.08, 1.0, .75, .42, .22, .2, .2, .18], T, n=30, sc=(.03, .34), pal=MIES_G)
    K['fdl'] = b([(-2.1, 11), (-1.95, 14.5), (-1.72, 19), (-1.62, 24), (-1.72, 29), (-1.95, 33), (-2.1, 36.5), (-2.08, 39), (-1.95, 40.6)], [.12, .5, .66, .66, .45, .22, .18, .18, .17], T, n=22, sc=(.04, .34))
    # zginacz długi palucha – górna połowa brzuśca wycięta, by odsłonić t. strzałkową
    K['fhl'] = kikut(P, [(-.95, 40.6), (-.55, 39.2), (-.1, 37), (.35, 34.6), (.95, 31.8), (1.45, 29), (1.95, 26), (2.25, 23.8)], [.18, .2, .22, .42, .74, .95, 1.0, .9], T, gr=.34, n=30, sc=(.3, 0))
    # m. płaszczkowaty – odcięty pas z łukiem ścięgnistym; m. brzuchaty – kikuty głów
    gor = [(4.35, 3.2), (3.5, 5.3), (2.3, 6.9), (1.3, 7.6), (.3, 7.75), (-.8, 8.4), (-1.8, 9.8), (-2.55, 12.0)]
    dol = [(4.6, 7.0), (3.7, 9.0), (2.4, 10.0), (1.35, 10.2), (.3, 10.2), (-.9, 10.9), (-2.0, 12.4), (-2.6, 14.0)]
    K['sol'] = plat(P, gor, dol, T, fala=1.6, sc=.22, n=30, r=10, gr=3.4)
    P.kreska(m(T, gor[1:-1]), '#fffbe9', 3.2, .8)                                                                          # łuk ścięgnisty
    kikut(P, [(-2.75, -5.5), (-2.75, -3.4), (-2.6, -1.4)], [1.1, 1.15, 1.05], T, gr=.34, n=26); kikut(P, [(2.75, -5.5), (2.75, -3.6), (2.6, -1.9)], [1.05, 1.05, .95], T, gr=.32, n=26)
    # ścięgno Achillesa – odcięte
    K['ach'] = sciegno(P, [(.1, 36.4), (.1, 38.6), (.1, 40.6), (.1, 42.4), (.1, 43.2)], [.5, .52, .66, .98, 1.0], T, r=11, cien=(4, 6, 6, .36)); ciecie(P, (-.4, 36.4), (.6, 36.4), .22, T, pal=SCIEG)
    P.wygas(gora=56); t.znikaj(box(-40, 1105, 505, 1200), 14)
    P.zapisz('podudzie')

def naczynia():
    T = Tablica('podudzie', 'Podudzie', H, 'kd', 'crus', 'strona lewa')
    T.widok('przod', 'Od przodu', 0, 0, 500, H, 'podudzie lewe od\xa0przodu', (96, 960, 'p'))
    T.widok('tyl', 'Od tyłu', 500, 0, 500, H, 'to samo podudzie od\xa0tyłu', (850, 1140, 'l'))
    N = T.naczynie; W = dict(w='przod'); f = lambda *q: m(F, q)
    PA, PT = 't-piszczelowa-przednia', 't-piszczelowa-tylna'
    kost = [K['pi'], K['ud'], K['rz'], K['wr']]
    pk = N('t-podkolanowa', f((.05, -2.9), (.3, 1.6), (.5, 4), (.6, 5.9)), (9.5, 9), z=2, g=2, tlo=True, poczatek='gałąź', koniec='laczy', pod=kost, **W)
    pa = N(PA, f((.6, 5.9), (1.2, 6.5), (1.85, 7.4), (2.02, 9), (1.85, 12), (1.62, 16), (1.42, 20), (1.2, 24), (.88, 28), (.52, 31.5), (.3, 34.4), (.3, 37.3)), [8.2, 8.2, 8.2, 8.2, 8, 7.9, 7.8, 7.6, 7.4, 7.2, 7, 6.8], z=5, poczatek='gałąź', koniec='laczy', pod=[K['pi'].intersection(box(0, 0, 500, F((0, 9))[1])), K['ehl'], K['ta']], **W)
    N('t-grzbietowa-stopy', f((.3, 37.3), (.12, 39), (-.25, 41), (-.75, 43.2)), (6.8, 6), od=pa, z=5, klin=False, tlo=True, koniec='przeciety', pod=[K['ehl']]+K['edls'], **W)
    N('t-wsteczna-piszczelowa-przednia', f((2.0, 8.0), (2.35, 6.8), (2.45, 5), (2.75, 3.2), (3.1, 1.5), (2.8, .2)), (3.6, 2), od=pa, z=5, tlo=True, pod=[K['edl'], K['ta']], **W)
    G = PA+'--gg-miesniowe'
    for i, (y, s, d) in enumerate(((9.6, 1, 1.5), (11.4, -1, 1.5), (15, 1, 1.5), (17, -1, 1.7), (20.6, 1, 1.3), (23, -1, 1.5), (26.6, 1, 1.1))):
        x = float(np.interp(y, [9, 12, 16, 20, 24, 28], [2.02, 1.85, 1.62, 1.42, 1.2, .95]))
        q = N(G, f((x, y), (x+s*d*.4, y+.5), (x+s*d*.8, y+1.3), (x+s*d*1.15, y+2.6)), (2.8, 1.3), od=pa, z=5, p=1 if i in (0, 2, 3) else 2, kret=.8, seed=i+1, pod=[K['ta'], K['edl'], K['ehl']], **W)
    kb = N('t-kostkowa-przednia-boczna', f((.42, 34.0), (1.1, 34.6), (1.9, 35.6), (2.55, 36.8), (2.95, 38.1), (2.9, 39.0)), (3.6, 1.8), od=pa, z=5, pod=[K['ehl'], K['edl']]+K['edls'], **W)
    kp = N('t-kostkowa-przednia-przysrodkowa', f((.32, 35.6), (-.5, 36.0), (-1.4, 36.3), (-2.3, 37.0), (-2.75, 38.0)), (3.2, 1.6), od=pa, z=5, pod=[K['ta'], K['ehl']], **W)
    pe = N('g-przeszywajaca', f((1.55, 32.3), (1.85, 33.2), (2.3, 34.6), (2.5, 35.8), (2.55, 36.8)), (3.2, 2.4), do=kb, z=5, poczatek='gałąź', zakryte=[(0, .12)], pod=[K['edl']]+K['edls'], **W)
    for c, q in ((kb, [(2.75, 37.4), (3.25, 37.5), (3.5, 38.1)]), (kb, [(2.93, 38.0), (2.55, 38.5), (2.5, 39.1)]), (kp, [(-1.9, 36.65), (-2.1, 37.3), (-2.0, 38.1)]), (kp, [(-2.45, 37.25), (-3.0, 37.3), (-3.15, 37.9)]), (kp, [(-1.9, 36.65), (-2.5, 36.3), (-2.9, 35.6)])):
        N(c['id'], f(*q), (1.6, .8), od=c, z=5, p=3, **W)

    # ================= tył
    W = dict(w='tyl'); f = lambda *q: m(B, q)
    pk = N('t-podkolanowa', f((.05, -1.9), (.15, 0), (.35, 3), (.5, 6.2)), (10.5, 9.6), z=6, tlo=True, koniec='laczy', **W)
    pt = N(PT, f((.5, 6.2), (.52, 8.4), (.45, 11), (.05, 13.6), (-.42, 17), (-.6, 21), (-.68, 26), (-.9, 30.5), (-1.25, 34), (-1.55, 36.8), (-1.72, 38.6), (-1.98, 40.1)), [9, 8.9, 8.8, 8.4, 8.2, 8, 7.8, 7.6, 7.4, 7.2, 7, 6.6], od=pk, z=6, klin=False, koniec='laczy', pod=[K['sol']], **W)
    N(PA, f((.5, 6.2), (1.1, 6.5), (1.7, 7.05), (2.05, 7.7)), (8, 7.4), od=pk, z=6, koniec='laczy', zakryte=[(.72, 1)], pod=[K['sol']], **W)
    N('g-okalajaca-strzalke', f((.52, 8.5), (1.6, 8.7), (2.7, 7.9), (3.45, 6.4), (3.75, 4.8), (4.1, 3.4)), (2.8, 1.6), od=pt, z=5, tlo=True, pod=[K['sol']], **W)
    st = N('t-strzalkowa', f((.45, 11.2), (1.1, 12.5), (1.8, 14.2), (2.28, 16.6), (2.38, 20), (2.36, 25), (2.25, 30), (2.2, 34), (2.35, 37), (2.42, 38.8)), [7, 7, 7, 6.8, 6.6, 6.2, 5.8, 5.2, 4.6, 4], od=pt, z=6, koniec='laczy', pod=[K['fhl']], **W)
    N('t-odzywcza-piszczeli', f((.1, 13.2), (-.35, 12.9), (-.8, 13.2), (-1.12, 13.95)), (2.8, 2.0), od=pt, z=6, **W)
    N('t-odzywcza-strzalki', f((2.34, 17.6), (2.62, 18.1), (2.85, 18.7), (2.98, 19.5)), (2.6, 1.9), od=st, z=6, **W)
    N('g-przeszywajaca', f((2.23, 31.3), (2.0, 31.8), (1.78, 32.3), (1.62, 32.95)), (3.3, 2.8), od=st, z=6, koniec='laczy', pod=[K['fhl']], **W)
    la = N('g-laczaca', f((2.2, 34.4), (1.4, 35.1), (.4, 35.4), (-.6, 35.4), (-1.42, 35.2)), (3.4, 3.0), od=st, do=pt, z=6, pod=[K['fhl']], **W)
    kb = N('g-kostki-bocznej', f((2.24, 35.3), (2.7, 35.9), (3.05, 36.9), (3.2, 38.2), (2.95, 39.2)), (2.8, 1.4), od=st, z=6, pod=[K['tstrz']], **W)
    kp = N('g-kostki-przysrodkowej', f((-1.33, 34.7), (-1.9, 35.2), (-2.5, 36.1), (-2.85, 37.2), (-2.75, 38.2)), (2.8, 1.4), od=pt, z=6, pod=[K['tp'], K['fdl']], **W)
    N('g-kostki-przysrodkowej', f((-1.5, 36.2), (-2.05, 36.6), (-2.5, 37.3)), (2.1, 1.1), od=pt, z=6, p=2, pod=[K['tp'], K['fdl']], **W)
    N('t-podeszwowa-boczna', f((-1.98, 40.1), (-1.8, 41.2), (-1.35, 42.2)), (5.4, 4.8), od=pt, z=6, tlo=True, koniec='laczy', zakryte=[(.45, 1)], **W)
    N('t-podeszwowa-przysrodkowa', f((-1.98, 40.1), (-2.4, 41.1), (-2.5, 42.2)), (4.4, 3.8), od=pt, z=6, tlo=True, koniec='laczy', zakryte=[(.45, 1)], **W)
    SP, TPi = 't-strzalkowa--gg-pietowe', 't-piszczelowa-tylna--gg-pietowe'
    c1 = N(SP, f((2.42, 38.8), (2.62, 40.2), (2.35, 41.7), (1.75, 42.6), (.95, 43.0), (.1, 43.0), (-.62, 42.6), (-1.0, 41.9)), (3.6, 1.6), od=st, z=6, klin=False, kret=1.1, **W)
    c3 = N(TPi, f((-1.65, 38.2), (-1.15, 39.1), (-.92, 40.2), (-.95, 41.1), (-1.0, 41.9)), (3., 2.0), od=pt, do=c1, z=6, kret=.6, **W)
    c2 = N(SP, f((2.55, 39.6), (1.95, 40.1), (1.45, 40.9), (.9, 41.5), (.2, 41.5), (-.45, 41.1), (-.93, 40.6)), (2.4, 1.3), od=c1, do=c3, z=6, kret=.8, **W)
    N(TPi, f((-.97, 41.4), (-1.42, 42.2), (-1.35, 43.4), (-.6, 44.0)), (1.7, .8), od=c3, z=6, p=2, **W)
    N(SP, f((2.1, 42.1), (1.95, 43.2), (1.3, 43.9), (.5, 44.1)), (1.8, .8), od=c1, z=6, p=2, **W)
    N(SP, f((1.15, 41.25), (1.5, 41.8), (1.55, 42.7)), (1.3, 1.1), od=c2, do=c1, z=6, p=3, **W)
    G = PT+'--gg-miesniowe'
    for i, q in enumerate(([(-.35, 16.4), (-.85, 16.9), (-1.4, 18.2), (-1.55, 19.6)], [(-.5, 18.6), (.1, 19.2), (.7, 20.6), (.8, 22)], [(-.63, 23.2), (-1.1, 23.8), (-1.6, 25.2)], [(-.7, 26.8), (-.1, 27.4), (.7, 28.8), (.95, 30)], [(-.85, 29.6), (-1.3, 30.1), (-1.7, 31.4)])):
        N(G, f(*q), (2.6, 1.2), od=pt, z=6, kret=.8, seed=i+1, p=1 if i < 3 else 2, **W)
    T.galazki(st, 3, 16, .34, .52, seed=2)

    # ================= podpisy
    p = T.podpis; ID = 'przod'
    p(PA, 402, 520, 'l', F((1.52, 18)), w=ID)
    p('t-kostkowa-przednia-boczna', 372, 960, 'l', F((2.2, 36.1)), w=ID)
    p('t-kostkowa-przednia-przysrodkowa', 116, 870, 'p', F((-1.0, 36.15)), w=ID)
    p('g-przeszywajaca', 372, 860, 'l', F((2.0, 33.7)), w=ID)
    p(G.replace('tylna', 'przednia'), 66, 470, 'p', F((.35, 18.9)), p=2, w=ID)
    p('t-grzbietowa-stopy', 372, 1055, 'l', F((-.1, 40.2)), p=2, w=ID)
    p('t-wsteczna-piszczelowa-przednia', 66, 200, 'p', F((2.42, 5.6)), p=2, w=ID)
    ID = 'tyl'
    p(PT, 918, 600, 'l', B((-.65, 24.6)), w=ID)
    p('t-strzalkowa', 566, 640, 'p', B((2.37, 21.4)), w=ID)
    p(PA, 566, 150, 'p', B((1.5, 6.85)), w=ID)
    p('t-podkolanowa', 912, 110, 'l', B((.3, 2)), w=ID)
    p('g-laczaca', 628, 800, 'p', B((1.0, 35.2)), w=ID)
    p('t-strzalkowa--gg-pietowe', 616, 1110, 'p', B((2.45, 41.4)), w=ID)
    p('t-piszczelowa-tylna--gg-pietowe', 866, 1050, 'l', B((-1.05, 41.4)), w=ID)
    p('t-podeszwowa-przysrodkowa', 866, 1100, 'l', B((-2.4, 41.2)), p=3, w=ID)
    p('g-kostki-przysrodkowej', 866, 950, 'l', B((-2.8, 37)), w=ID)
    p('g-kostki-bocznej', 628, 1035, 'p', B((3.15, 38)), p=2, w=ID)
    p('g-przeszywajaca', 628, 740, 'p', B((1.8, 32.2)), p=2, w=ID)
    p('t-odzywcza-piszczeli', 918, 330, 'l', B((-.8, 13.2)), w=ID)
    p('t-odzywcza-strzalki', 566, 720, 'p', B((2.85, 18.7)), p=2, w=ID)
    p(G, 918, 480, 'l', B((-1.4, 18.2)), p=2, w=ID)
    p('g-okalajaca-strzalke', 566, 90, 'p', B((3.4, 4.9)), p=2, w=ID)
    b = T.napis_tla; q = lambda n, U, c, la, pp=2: b(n, U(c)[0], U(c)[1], 's', la=la, p=pp)
    q('m. piszczelowy przedni', F, (-.1, 13), 'm. tibialis anterior'); b('m. prostownik długi palców', 408, 300, 'l', F((3.5, 9)), 'm. extensor digitorum longus', 2); b('m. prostownik długi palucha', 396, 660, 'l', F((2.2, 23.6)), 'm. extensor hallucis longus', 2)
    q('piszczel', F, (-1.8, 22), 'tibia'); q('błona międzykostna', F, (2.2, 10.4), 'membrana interossea cruris', 3); b('mm. strzałkowe', 408, 400, 'l', F((4.9, 13)), 'mm. peronei', 2); q('więzadło rzepki', F, (-.2, 2), 'lig. patellae', 3)
    b('troczek dolny prostowników', 116, 950, 'p', F((-2.4, 37)), 'retinaculum mm. extensorum inferius', 2); q('kostka boczna', F, (3.0, 38.8), 'malleolus lateralis', 3)
    q('m. podkolanowy', B, (-1.2, 5), 'm. popliteus'); q('m. płaszczkowaty (odcięty)', B, (2.4, 8.6), 'm. soleus'); q('m. piszczelowy tylny', B, (1.0, 16.5), 'm. tibialis posterior'); q('m. zginacz długi palców', B, (-1.8, 21.5), 'm. flexor digitorum longus')
    q('m. zginacz długi palucha (odcięty)', B, (1.6, 27.6), 'm. flexor hallucis longus'); q('ścięgno Achillesa (odcięte)', B, (.1, 40), 'tendo calcaneus'); q('guz piętowy', B, (0, 43.4), 'tuber calcanei', 3); q('mm. strzałkowe', B, (4.6, 14), 'mm. peronei')
    q('strzałka', B, (3.0, 21.6), 'fibula', 3)
    T.przejscie('kolano', 't-podkolanowa', F((0, 0))[0], 18, 'g', 'Kolano'); T.przejscie('kolano', 't-podkolanowa', B((0, 0))[0], 18, 'g', 'Kolano')
    T.przejscie('stopa', 't-grzbietowa-stopy', F((-.6, 0))[0], 1130, 'd', 'Stopa'); T.przejscie('stopa', 't-podeszwowa-boczna', B((-1.6, 0))[0]+0, 1165, 'd', 'Stopa')
    return T

if __name__ == '__main__':
    podklad(); naczynia().zapisz()
