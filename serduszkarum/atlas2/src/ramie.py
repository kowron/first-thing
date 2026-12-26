#!/usr/bin/env python3
"""Tablica 15 „ramie”: ramię i łokieć od przodu oraz od tyłu (strona lewa). Fakty: Bochenek t. V, s. 331–345, 348–351 (ryc. 178, 179, 183, 184)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T5_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 1170
F = uklad(285, 0, 31, yc=1.6)
B = uklad(735, 0, 31, lustro=True, yc=1.6)
K = {}
SK = [(5.1, -3), (5.3, 3), (4.9, 8), (4.35, 12.5), (4.4, 17), (4.3, 21), (4.05, 25), (4.65, 28.5), (5.35, 32), (5.55, 35.5), (5.3, 40), (4.9, 45),
      (-4.7, 45), (-5.0, 40), (-5.2, 35.5), (-4.95, 32), (-4.6, 29.5), (-4.45, 26), (-4.75, 21), (-5.05, 16), (-5.1, 11.5), (-5.2, 8), (-5.7, 3), (-6.1, -3)]

def skora(P, T):
    g = gt(T, ksztalt(SK, .1)); P.cien(g, 9, 13, 15, .2)
    P.bryla(g, 'skora', r=34, wyp=.42, plamy=.6, faktura=.06, ziarno=3, kontur=1.6); P.plama(g.buffer(-22), '#e6bda4', .34, 13)

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA); T = F; b = lambda *a, **k: brzusiec(P, *a, **k)
    # ================= PRZÓD
    skora(P, T)
    K['tr_dl'] = b([(-3.6, -2), (-3.55, 6), (-3.5, 13), (-3.25, 20), (-2.7, 27), (-2.2, 30)], [1.2, 1.3, 1.4, 1.3, .95, .3], T, n=30, pal=MIES_G)
    b([(2.0, 8), (2.75, 14), (3.0, 20), (2.7, 26.5), (2.2, 29)], [.3, .95, 1.1, .8, .3], T, n=18, pal=MIES_G, r=22)
    K['obly'] = plat(P, m(T, [(-.3, 4.8), (-.2, 6.6), (-.1, 9.0)]), m(T, [(-5.0, 3.0), (-5.15, 5.6), (-4.9, 8.4)]), sc=.12, r=22, n=34, gr=4)     # najszerszy grzbietu z obłym większym, odcięte
    K['kr'] = kosc_ramienna(P, T, szyjka=False)
    kosci_przedramienia(P, T, blona=True)
    K['tr_p'] = b([(-1.4, 14.5), (-2.6, 18.5), (-3.15, 23), (-3.0, 27), (-2.3, 29.6)], [.25, .95, 1.2, .85, .25], T, n=24, pal=MIES_G)
    # przedramię: warstwa głęboka dołu łokciowego
    K['fdp'] = b([(-1.7, 33.9), (-2.1, 36.5), (-2.0, 40), (-1.7, 46)], [.2, 1.25, 1.6, 1.5], T, n=22, pal=MIES_G)
    K['odwr'] = mies(P, m(T, [(-.6, 34.9), (.6, 35.3), (1.5, 36.6), (1.9, 38.4)]), m(T, [(2.3, 32.3), (3.05, 33.8), (3.1, 36), (2.7, 38.9)]), sc=(.06, .04), n=26, zaok=9, r=20)     # odwracacz
    b([(1.5, 38.6), (1.9, 42), (1.9, 46)], [.35, .9, 1.0], T, n=16, pal=MIES_G)                                                                            # zginacz długi kciuka
    K['fcu'] = b([(-3.6, 30.2), (-4.2, 33.5), (-4.3, 37.5), (-3.8, 42), (-3.4, 46)], [.35, .62, .72, .75, .7], T, n=18, sc=(.05, 0))
    # ramię
    K['ramienny'] = b([(1.0, 13.6), (.75, 18.5), (.45, 24), (0, 29), (-.5, 32.6), (-1.0, 35.4)], [.75, 2.35, 2.75, 2.45, 1.35, .45], T, n=40, sc=(0, .12), r=34)
    K['kruczo'] = b([(-3.0, -2), (-2.75, 2.5), (-2.35, 6.6), (-1.85, 11), (-1.1, 16.4)], [.55, .68, .76, .72, .25], T, sc=(0, .08), n=22)
    K['dw_sc'] = sciegno(P, [(.4, 24.5), (.6, 28), (.76, 31.2), (.82, 34), (.74, 36.4)], [.3, .62, .42, .34, .3], T, cien=(3, 5, 5, .34))
    K['dw1'] = b([(.76, -2), (.75, 2.2), (.74, 5.2), (1.1, 9), (1.6, 14), (1.62, 19), (1.2, 24), (.72, 28.8)], [.2, .2, .24, .72, 1.34, 1.5, 1.0, .13], T, sc=(.17, .09), n=30, r=20)
    K['dw2'] = b([(-2.2, -2), (-1.75, 2.5), (-1.4, 6), (-1.1, 10.5), (-.8, 14.5), (-.65, 19.5), (-.05, 24.6), (.55, 28.9)], [.45, .6, .62, 1.05, 1.34, 1.46, 1.0, .13], T, sc=(.04, .09), n=30, r=20)
    # m. naramienny i odcięty piersiowy większy
    K['naramienny'] = mies(P, m(T, [(2.9, -3), (2.75, 1.5), (2.65, 6), (2.15, 11), (1.55, 15.0)]), m(T, [(5.1, -3), (5.0, 1.5), (4.75, 6), (3.7, 11), (1.75, 15.7)]), sc=(0, .06), n=34, pasma=4, zaok=2, r=26)
    K['pw'] = plat(P, m(T, [(1.15, 4.6), (.72, 6.0), (.7, 8.0), (1.1, 9.8)]), m(T, [(2.85, 5.0), (3.35, 6.3), (3.3, 7.8), (2.7, 9.3)]), sc=.10, r=16)
    # łokieć: boczne prostowniki i ramienno-promieniowy, kikuty mięśni od nadkłykcia przyśrodkowego
    K['ecrl'] = b([(2.2, 26.5), (3.9, 29.8), (4.75, 33.5), (4.7, 38), (4.3, 43)], [.1, .72, .85, .8, .7], T, n=18, pal=MIES_G, r=18, sc=(.05, 0))
    K['br'] = b([(1.55, 22.4), (2.9, 26.6), (4.05, 31.5), (4.2, 36.5), (3.8, 43)], [.08, .75, 1.05, 1.0, .85], T, n=24, r=22, sc=(.05, 0))
    K['kikut'] = kikut(P, [(-3.75, 29.7), (-3.45, 31.2), (-3.0, 32.6)], [.28, .72, .9], T, gr=.36, sc=(.25, 0), n=20)
    # rozcięgno m. dwugłowego (krzyżuje tętnicę od przodu) – odcięte przy ścięgnie, żeby odsłonić dół łokciowy
    K['rozc'] = plat(P, m(T, [(.42, 28.6), (.62, 29.8), (.72, 31.3)]), m(T, [(-.62, 30.3), (-.55, 31.3), (-.18, 32.5)]), pal=SCIEG, pal_c=SCIEG, sc=0, r=5, fala=1.8, gr=1.8, cien=(3, 5, 5, .36), n=16)
    c = krzywa(m(T, [(.85, 9.75), (-1.0, 9.95), (-3.0, 9.9), (-4.9, 9.6)]), 2)
    for i in range(0, len(c)-6, 9): P.kreska(c[i:i+5], '#6b4a3a', 2.0, .75, gladka=False)

    # ================= TYŁ
    T = B; skora(P, T)
    K['tbr'] = b([(1.6, 22.8), (3.2, 26.5), (4.3, 31), (4.6, 36), (4.2, 43)], [.3, .75, .85, .8, .7], T, n=20, pal=MIES_G, r=20)
    K['tobly'] = plat(P, m(T, [(-.4, 4.8), (-.3, 6.2), (-.1, 7.7)]), m(T, [(-5.2, 2.6), (-5.35, 4.8), (-5.1, 7.4)]), sc=.12, r=20, n=28, gr=4)
    K['tram'] = b([(1.2, 14.5), (2.1, 18.5), (2.35, 23), (1.9, 27)], [.3, 1.0, 1.05, .4], T, n=18, pal=MIES_G, r=18)
    K['tkr'] = kosc_ramienna(P, T, tyl=True)
    kosci_przedramienia(P, T, tyl=True)
    K['tdelt'] = mies(P, m(T, [(2.5, -3), (2.5, 2), (2.4, 7), (1.95, 11.5), (1.5, 15.0)]), m(T, [(5.1, -3), (5.0, 2), (4.65, 7), (3.6, 11.5), (1.7, 15.7)]), sc=(0, .06), n=30, pasma=4, zaok=2, r=26)
    # głowa przyśrodkowa – od dołu odcięta, odsłania dół wyrostka i sieć
    K['tprz'] = mies(P, m(T, [(.05, 13.0), (.95, 16.6), (1.95, 20.5), (2.3, 24), (2.0, 26.4)]), m(T, [(-.35, 13.0), (-1.9, 16.6), (-3.05, 21), (-3.2, 24.6), (-2.75, 26.7)]), n=46, zaok=3, r=34, pasma=5, sc=(.05, 0))
    c = krzywa(m(T, [(1.95, 26.3), (.6, 26.65), (-1.0, 26.8), (-2.7, 26.6)]), 3); rnd = random.Random(4)
    P.bryla(szereg([(x, y+rnd.uniform(-1.6, 1.6)) for x, y in c[::3]], 4.2), CIECIE, r=4, faktura=1., ziarno=3, kontur=1., wyp=.6, cien=(2, 5, 5, .4))
    # n. promieniowy w bruździe, głowa boczna odcięta i odłożona, głowa długa
    nerw(P, [(-2.9, 9.4), (-1.5, 11.6), (.2, 13.4), (1.5, 15.6), (2.3, 18.2), (2.95, 21.6), (3.3, 24.4)], [.17]*7, T)
    K['tb1'] = kikut(P, [(1.25, 3.6), (1.45, 6.5), (1.75, 9.4)], [.25, .62, .8], T, gr=.4, n=22, sc=(.08, 0))
    K['tdl'] = b([(-3.0, -2), (-3.1, 5), (-3.05, 11), (-2.8, 16.5), (-2.3, 21.0)], [.95, 1.2, 1.35, 1.3, 1.05], T, n=30, r=28)
    ciecie(P, (-3.3, 21.75), (-1.15, 21.2), .5, T)
    K['tb2'] = b([(2.45, 18.4), (2.3, 20.4), (1.7, 23), (.9, 25.6)], [.95, 1.0, .72, .3], T, n=22, r=20, sc=(0, .12))        # głowa boczna – dolna część
    ciecie(P, (1.6, 17.55), (3.35, 17.85), .42, T)
    # ścięgno m. trójgłowego przy wyrostku (kikut), m. łokciowy, odwracacz, prostowniki, zginacz łokciowy
    K['todwr'] = mies(P, m(T, [(-.4, 34.6), (.6, 36.0), (1.5, 38.0), (1.9, 39.6)]), m(T, [(2.6, 32.0), (2.75, 34), (2.9, 37), (2.8, 40.2)]), sc=(.05, 0), n=26, zaok=9, r=20, pal=MIES_G)
    K['tapl'] = b([(-.4, 38.4), (.8, 41), (1.8, 44)], [.4, .9, .9], T, n=16, pal=MIES_G)
    K['tfcu'] = b([(-2.55, 31.0), (-3.3, 34), (-3.4, 38), (-3.0, 44)], [.45, .95, 1.15, 1.0], T, n=24, sc=(.05, 0), r=22)
    0 and P.bryla(gt(T, ksztalt([(-1.6, 27.9), (-.1, 27.9), (.05, 29.4), (.1, 30.4), (-.7, 30.9), (-1.5, 30.4), (-1.6, 29.3)], .1)), SCIEG, r=8, cien=(2, 4, 4, .3), w_moc=.8, wlokna=[m(T, [(-1.6+i*.1, 27.8), (-1.5+i*.09, 30.8)]) for i in range(17)])
    plat(P, m(T, [(-1.45, 30.7), (-.7, 31.1), (.1, 30.5)]), m(T, [(-1.75, 28.7), (-.8, 28.35), (.2, 28.7)]), pal=SCIEG, pal_c=SCIEG, sc=0, r=10, fala=1.2, gr=2.2, cien=(2, 4, 4, .3))      # kikut ścięgna m. trójgłowego
    K['tanc'] = mies(P, m(T, [(2.75, 29.6), (1.9, 29.9), (.9, 30.7), (.2, 32.0)]), m(T, [(3.0, 30.5), (2.75, 32.4), (1.7, 35.2), (.0, 38.0)]), sc=(.10, .03), n=24, zaok=10, r=18)
    K['ted'] = kikut(P, [(2.95, 29.8), (3.35, 31.4), (3.6, 32.9)], [.2, .55, .7], T, gr=.32, sc=(.2, 0), n=16)
    nerw(P, [(-4.0, 13.5), (-3.75, 17), (-3.55, 22), (-3.2, 27), (-2.75, 30.4), (-2.65, 32.4)], [.16]*6, T)
    P.wygas(gora=56, dol=56); P.zapisz('ramie')

def naczynia():
    T = Tablica('ramie', 'Ramię i łokieć', H, 'kg', 'brachium et cubitus', 'strona lewa')
    T.widok('przod', 'Od przodu', 0, 0, 500, H, 'ramię lewe od\xa0przodu', (60, 1130, 'p'))
    T.widok('tyl', 'Od tyłu', 500, 0, 500, H, 'to samo ramię od\xa0tyłu', (930, 1130, 'l'))
    N = T.naczynie; W = dict(w='przod'); f = lambda *q: m(F, q)
    pa = N('t-pachowa', f((-4.3, 2.9), (-4.02, 3.9), (-3.2, 7.4), (-2.98, 9.9)), (11.2, 10.4), z=5, tlo=True, koniec='laczy', pod=K['kruczo'], **W)
    ra = N('t-ramienna', f((-2.98, 9.85), (-2.85, 13), (-2.62, 17), (-2.4, 21), (-2.15, 25.2), (-1.6, 28.6), (-.85, 31.6), (-.3, 34.5)), (10.4, 8.6), od=pa, z=5, klin=False, koniec='laczy', **W)
    pr = N('t-promieniowa', f((-.33, 34.4), (.35, 35.9), (1.15, 37.2), (1.55, 37.9)), (6.9, 6.6), od=ra, z=5, tlo=True, koniec='przeciety', **W)
    lo = N('t-lokciowa', f((-.33, 34.4), (-.75, 35.7), (-1.45, 37.0), (-1.95, 37.8)), (7.4, 7.0), od=ra, z=5, tlo=True, koniec='przeciety', **W)
    mw = N('t-miedzykostna-wspolna', f((-1.2, 36.6), (-.75, 37.3), (-.25, 38.2)), (4.4, 3.8), od=lo, z=5, g=1, tlo=True, koniec='przeciety', **W)
    gl = N('t-gleboka-ramienia', f((-2.92, 11.5), (-3.45, 12.7), (-3.2, 14.2), (-2.2, 15.7), (-.8, 17.0), (.7, 18.2), (1.8, 19.8)), (6.6, 4.6), od=ra, z=4, g=1, koniec='laczy', pod=[unary_union([K[k] for k in ('ramienny', 'kruczo', 'kr', 'tr_p', 'dw1', 'dw2')]).buffer(5).buffer(-5)], **W)
    cr = N('t-poboczna-promieniowa', f((1.75, 19.7), (2.6, 21.6), (3.0, 24.2), (2.95, 26.8), (2.6, 29.2), (2.35, 31.2)), (4.4, 2.6), od=gl, z=5, pod=[K['ramienny'], K['br']], zakryte=[(0, .16)], koniec='laczy', **W)
    ug = N('t-poboczna-lokciowa-gorna', f((-2.8, 13.9), (-3.6, 15.4), (-3.95, 18.4), (-4.1, 22), (-4.2, 26), (-4.25, 29), (-3.95, 31.0)), (4.8, 2.8), od=ra, z=5, kret=1., zakryte=[(.93, 1)], koniec='laczy', **W)
    ud = N('t-poboczna-lokciowa-dolna', f((-2.0, 26.4), (-2.7, 27.2), (-3.05, 28.4), (-2.95, 30.0), (-2.45, 31.6), (-2.3, 33.0)), (4.6, 2.6), od=ra, z=5, kret=.8, koniec='laczy', pod=[K['kikut']], **W)
    N('t-poboczna-lokciowa-dolna', f((-2.75, 27.25), (-3.45, 27.3), (-4.1, 27.7), (-4.5, 28.4)), (3.4, 2.4), od=ud, z=4, koniec='laczy', zakryte=[(.62, 1)], **W)
    wu = N('t-wsteczna-lokciowa', f((-.85, 35.95), (-1.75, 36.05), (-2.4, 35.5), (-2.45, 34.3), (-2.3, 33.0)), (4.4, 2.7), od=lo, do=ud, z=5, pod=[K['kikut']], **W)
    N('t-wsteczna-lokciowa', f((-2.25, 35.75), (-3.2, 35.5), (-3.9, 34.4), (-4.15, 32.8), (-3.95, 31.0)), (3.8, 2.8), od=wu, do=ug, z=5, pod=[K['fcu'], K['kikut']], **W)
    wr = N('t-wsteczna-promieniowa', f((.45, 36.05), (1.3, 36.5), (2.15, 35.9), (2.45, 34.4), (2.4, 32.8), (2.35, 31.2)), (5.2, 2.7), od=pr, do=cr, z=5, pod=[K['br']], **W)
    N('t-wsteczna-promieniowa', f((2.4, 34.9), (3.0, 34.2), (3.6, 32.8), (3.9, 31.0)), (3., 2.), od=wr, z=5, koniec='laczy', pod=[K['br']], **W)
    for q in ([(-2.65, 16.5), (-1.7, 17.2), (-.8, 18.6)], [(-2.45, 20.2), (-1.5, 21.0), (-.7, 22.6)], [(-2.0, 26.0), (-1.2, 27.2), (-.9, 28.6)]):
        N('t-ramienna', f(*q), (2.4, 1.1), od=ra, z=5, p=2, kret=.8, **W)
    T.galazki(ug, 3, 13, .2, .8, seed=2); T.galazki(wr, 2, 11, .4, .8, seed=4)

    # dodane: g. naramienna (pod m. kruczo-ramiennym i dwugłowym, w poprzek przed kością; s. 336), t. powierzchowna fałdu łokciowego (s. 338)
    gn = N('t-gleboka-ramienia--g-naramienna', f((-3.38, 12.55), (-2.3, 12.15), (-.8, 12.2), (.9, 12.5), (2.2, 12.6), (2.85, 12.1), (3.25, 11.1)), (3.4, 1.7), od=gl, z=4, koniec='cienki', pod=[K['kruczo'], K['dw1'], K['dw2']], **W)
    N('t-gleboka-ramienia--g-naramienna', f((2.3, 12.6), (2.75, 13.6), (2.8, 14.9), (2.55, 16.2)), (2.0, 1.1), od=gn, z=4, p=2, kret=.6, pod=[K['dw1']], **W)
    N('t-powierzchowna-faldu-lokciowego', f((-1.2, 30.3), (-1.75, 31.6), (-2.0, 33.2), (-2.65, 35.0), (-2.95, 36.6), (-3.0, 37.7)), (3.0, 1.3), od=ra, z=6, kret=.8, seed=4, **W)

    # ================= tył
    W = dict(w='tyl'); f = lambda *q: m(B, q)
    ra = N('t-ramienna', f((-3.08, 8.6), (-2.98, 10.2), (-2.88, 12.4)), (8.8, 8.6), z=2, g=2, tlo=True, poczatek='laczy', koniec='laczy', pod=[K['tdl'], K['tobly']], **W)
    gl = N('t-gleboka-ramienia', f((-2.93, 11.0), (-2.1, 11.75), (-1.0, 12.7), (.05, 13.9), (.85, 15.4), (1.25, 16.6)), (6.4, 4.8), od=ra, z=5, koniec='laczy', pod=[K['tdl']], **W)
    N('t-odzywcza-kosci-ramiennej', f((-.45, 13.25), (-.55, 14.2), (-.3, 15.1), (-.15, 15.9)), (2.4, 1.6), od=gl, z=5, koniec='laczy', zakryte=[(.82, 1)], **W)      # do kanału odżywczego, górna połowa trzonu (s. 336)
    sr = N('t-poboczna-srodkowa', f((.55, 14.8), (.42, 16.6), (.25, 19), (.55, 21.6), (.7, 24), (1.0, 26.4), (1.35, 28.6), (1.62, 30.4), (1.55, 32.0)), (4.6, 2.6), od=gl, z=5, kret=1., zakryte=[(.44, .70)], koniec='laczy', pod=[K['tanc'], K['tb2']], **W)
    cr = N('t-poboczna-promieniowa', f((1.2, 16.5), (1.75, 18.4), (2.35, 20.4), (2.72, 23), (2.8, 25.6), (2.95, 28.2), (3.15, 30.2), (3.2, 31.6)), (4.5, 2.5), od=gl, z=5, kret=.8, koniec='laczy', pod=[K['ted'], K['tb2']], **W)
    N('t-poboczna-promieniowa', f((2.7, 22.6), (3.2, 23.4), (3.5, 24.6), (3.5, 26)), (2.8, 2.), od=cr, z=5, koniec='laczy', zakryte=[(.52, 1)], **W)
    ug = N('t-poboczna-lokciowa-gorna', f((-4.35, 12.6), (-4.25, 15), (-3.95, 19), (-3.75, 23), (-3.45, 27), (-3.05, 29.8), (-2.85, 31.6)), (4.4, 2.8), z=5, kret=1., poczatek='gałąź', koniec='laczy', **W)
    ud = N('t-poboczna-lokciowa-dolna', f((-3.55, 26.9), (-2.9, 27.65), (-1.7, 27.55), (-.4, 27.25), (.6, 27.35), (1.12, 27.4)), (3.6, 2.6), do=sr, z=4, kret=.6, poczatek='laczy', zakryte=[(0, .09)], **W)
    N('t-poboczna-lokciowa-dolna', f((-2.8, 27.7), (-2.95, 28.8), (-2.95, 30.3)), (2.4, 1.8), od=ud, do=ug, z=5, **W)
    N('t-wsteczna-lokciowa', f((-2.15, 36.4), (-2.55, 35.0), (-2.8, 33.4), (-2.85, 31.6)), (3.8, 2.8), do=ug, z=5, pod=[K['tfcu']], poczatek='gałąź', **W)
    N('t-wsteczna-promieniowa', f((3.55, 35.9), (3.75, 34.8), (3.5, 33.2), (3.2, 31.6)), (3., 2.4), do=cr, z=5, pod=[K['ted'], K['tbr']], poczatek='gałąź', **W)
    mt = N('t-miedzykostna-tylna', f((.25, 37.2), (.5, 37.7), (.95, 38.4)), (4.4, 4.0), z=5, tlo=True, koniec='przeciety', poczatek='gałąź', pod=[K['todwr'], K['tanc']], **W)
    mr = N('t-miedzykostna-wsteczna', f((.5, 37.7), (.95, 36.9), (1.4, 35.6), (1.62, 33.8), (1.55, 32.0)), (3.8, 2.6), od=mt, do=sr, z=5, pod=[K['tanc'], K['todwr']], **W)
    # drobna sieć na wyrostku łokciowym
    N('t-poboczna-srodkowa', f((1.55, 29.6), (.6, 30.3), (-.5, 30.7), (-1.6, 30.8), (-2.75, 30.6)), (1.7, 1.5), od=sr, do=ug, z=5, p=3, kret=1.4, **W)
    N('t-poboczna-lokciowa-dolna', f((.6, 27.35), (.3, 28.6), (0, 30.4)), (1.5, 1.1), od=ud, z=4, p=3, kret=1.2, **W)
    for c, n, d in ((gl, 2, 15), (cr, 3, 12), (ug, 3, 12)): T.galazki(c, n, d, .3, .8, seed=5)

    # ================= podpisy
    p = T.podpis; ID = 'przod'
    p('t-ramienna', 118, 300, 'p', F((-2.75, 12.6)), w=ID)
    p('t-gleboka-ramienia', 118, 375, 'p', F((-3.35, 13.3)), w=ID)
    p('t-poboczna-lokciowa-gorna', 118, 520, 'p', F((-3.97, 18.4)), w=ID)
    p('t-poboczna-lokciowa-dolna', 118, 790, 'p', F((-2.9, 27.9)), w=ID)
    p('t-wsteczna-lokciowa', 118, 990, 'p', F((-3.9, 34.4)), w=ID)
    p('t-poboczna-promieniowa', 440, 630, 'l', F((2.95, 23.4)), w=ID)
    p('t-wsteczna-promieniowa', 458, 960, 'l', F((2.4, 34.6)), w=ID)
    p('t-gleboka-ramienia--g-naramienna', 440, 420, 'l', F((2.85, 12.1)), p=2, w=ID)
    p('t-powierzchowna-faldu-lokciowego', 118, 1035, 'p', F((-2.95, 36.8)), p=2, w=ID)
    p('t-pachowa', 118, 120, 'p', F((-3.7, 5.2)), p=2, w=ID)
    p('t-promieniowa', 458, 1090, 'l', F((1.2, 37.3)), p=2, w=ID)
    p('t-lokciowa', 118, 1075, 'p', F((-1.6, 37.3)), p=2, w=ID)
    ID = 'tyl'
    p('t-gleboka-ramienia', 905, 300, 'l', B((-1.1, 12.6)), w=ID)
    p('t-poboczna-lokciowa-gorna', 905, 520, 'l', B((-3.95, 19)), w=ID)
    p('t-poboczna-srodkowa', 905, 610, 'l', B((.4, 20.5)), w=ID)
    p('t-poboczna-lokciowa-dolna', 905, 780, 'l', B((-2.2, 27.7)), w=ID)
    p('t-wsteczna-lokciowa', 905, 1000, 'l', B((-2.7, 34)), w=ID)
    p('t-miedzykostna-wsteczna', 575, 1062, 'p', B((1.0, 36.8)), w=ID)
    p('t-poboczna-promieniowa', 575, 750, 'p', B((2.8, 25)), w=ID)
    p('t-odzywcza-kosci-ramiennej', 575, 420, 'p', B((-.45, 14.6)), p=2, w=ID)
    p('t-wsteczna-promieniowa', 575, 880, 'p', B((3.6, 33.4)), p=2, w=ID)
    b = T.napis_tla; q = lambda n, U, c, la, pp=2: b(n, U(c)[0], U(c)[1], 's', la=la, p=pp)
    q('m. dwugłowy ramienia', F, (.4, 18), 'm. biceps brachii'); q('m. ramienny', F, (1.9, 27), 'm. brachialis', 3); q('m. kruczo-ramienny', F, (-1.9, 10.6), 'm. coracobrachialis', 3)
    q('m. naramienny', F, (3.8, 5), 'm. deltoideus'); q('m. ramienno-promieniowy', F, (4.0, 34), 'm. brachioradialis'); q('odwracacz', F, (2.2, 37), 'm. supinator', 3)
    b('rozcięgno m. dwugłowego (odcięte)', 118, 900, 'p', F((-.2, 31.0)), 'aponeurosis m. bicipitis brachii', 2)
    q('m. trójgłowy – głowa długa', B, (-2.9, 14), 'm. triceps brachii, caput longum'); q('głowa boczna (odcięta)', B, (2.2, 20.4), 'caput laterale'); q('głowa przyśrodkowa', B, (-.6, 23.4), 'caput mediale')
    b('n. promieniowy', 575, 480, 'p', B((1.75, 16.4)), 'n. radialis', 2); b('n. łokciowy', 905, 700, 'l', B((-3.35, 25)), 'n. ulnaris', 2)
    q('wyrostek łokciowy', B, (-.8, 31.4), 'olecranon'); q('m. łokciowy', B, (1.5, 33), 'm. anconeus', 2); q('m. obły większy', B, (-3.0, 5.4), 'm. teres major', 3)
    b('nadkłykieć przyśrodkowy', 905, 890, 'l', B((-3.7, 30.2)), 'epicondylus medialis', 2); b('nadkłykieć boczny', 575, 830, 'p', B((2.9, 30.0)), 'epicondylus lateralis', 3)
    T.przejscie('pacha', 't-pachowa', 300, 20, 'g', 'Bark i dół pachowy')
    T.przejscie('przedramie', 't-promieniowa', 425, 1150, 'd', 'Przedramię')
    T.przejscie('przedramie', 't-miedzykostna-tylna', 612, 1150, 'd', 'Przedramię')
    return T

if __name__ == '__main__':
    podklad(); naczynia().zapisz()
