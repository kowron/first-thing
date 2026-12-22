#!/usr/bin/env python3
"""Tablica 16 „przedramie”: przedramię od przodu (warstwa głęboka) i od tyłu (strona lewa). Fakty: Bochenek t. V, s. 340–351 (ryc. 181–184)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T5_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 1150
F = uklad(278, 0, 38, yc=29.6)
B = uklad(748, 42, 33, lustro=True, yc=29.6)
K = {}
SK = [(4.3, 26), (4.65, 28.5), (5.35, 32), (5.6, 35.5), (5.4, 40), (4.85, 45), (4.25, 50), (3.95, 54), (4.05, 57), (4.45, 60), (5.2, 65),
      (-4.0, 65), (-3.3, 60), (-2.95, 57), (-2.9, 54), (-3.35, 50), (-4.25, 45), (-5.0, 40), (-5.25, 35.5), (-4.95, 32), (-4.6, 29.5), (-4.4, 26)]
NADG = {'łódeczkowata': [(1.0, 58.0), (1.7, 57.6), (2.7, 57.9), (3.3, 58.8), (3.4, 60.2), (2.6, 60.4), (1.6, 59.6)], 'księżycowata': [(-.6, 57.6), (.2, 57.3), (.9, 57.7), (.95, 58.9), (.2, 59.4), (-.6, 58.9)],
        'trójgraniasta': [(-2.2, 58.0), (-1.5, 57.5), (-.75, 57.9), (-.8, 59.1), (-1.6, 59.9), (-2.3, 59.2)], 'główkowata': [(-.3, 60.0), (.5, 59.6), (1.3, 60.0), (1.5, 62), (-.3, 62)]}

def skora(P, T):
    g = gt(T, ksztalt(SK, .1)); k = T.u/31; P.cien(g, 9, 13, 15, .2)
    P.bryla(g, 'skora', r=34*k, wyp=.42, plamy=.6, faktura=.06, ziarno=3, kontur=1.6); P.plama(g.buffer(-22), '#e6bda4', .34, 13)

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA); t = Tlo(P); T = F; b = lambda *a, **k: brzusiec(P, *a, **k)
    # ================= PRZÓD
    skora(P, T); kosc(P, ksztalt(RAMIENNA, .1), T, 26)
    for q in NADG.values(): kosc(P, ksztalt(q, .1), T, 14)
    kosci_przedramienia(P, T)
    K['pq'] = mies(P, m(T, [(-1.7, 52.1), (-.6, 51.6), (1.2, 51.5), (2.85, 52.0)]), m(T, [(-1.8, 55.3), (-.4, 55.8), (1.3, 55.75), (2.95, 55.2)]), n=34, zaok=9, r=22, sc=(.07, .05), w=.8)
    K['fdp'] = b([(-1.7, 34.4), (-2.05, 37.2), (-1.95, 41), (-1.7, 46), (-1.1, 50.5), (-.45, 54), (-.3, 57), (-.3, 62)], [.2, 1.05, 1.25, 1.12, .8, .55, .5, .5], T, n=34, pal=MIES_G, sc=(0, .36))
    for x in (-.62, -.3, .02): P.kreska(m(T, [(x-.55, 50.5), (x-.05, 54), (x, 57), (x, 61)]), '#74684d', 2.4, .55)
    K['odwr'] = mies(P, m(T, [(-.6, 34.9), (.6, 35.3), (1.45, 36.8), (2.0, 39.4), (2.5, 41.2)]), m(T, [(2.3, 32.3), (3.05, 33.8), (3.15, 36.5), (2.95, 39.4), (2.62, 41.4)]), sc=(.06, .08), n=28, zaok=9, r=22)
    K['fpl'] = b([(2.05, 38.4), (2.4, 41.5), (2.35, 46), (1.95, 50.5), (1.45, 53.8), (1.25, 57), (1.5, 62)], [.12, .72, .86, .62, .24, .2, .2], T, n=28, pal=MIES_G, sc=(.03, .34))
    K['fcu'] = b([(-3.55, 29.8), (-4.25, 33.5), (-4.35, 38), (-3.95, 43), (-3.15, 48.5), (-2.3, 53), (-1.75, 56.4), (-1.65, 58.6)], [.3, .72, .95, .98, .72, .4, .2, .22], T, n=28, sc=(.04, .22), r=26)
    # ramię: m. ramienny i ścięgno m. dwugłowego
    K['ramienny'] = b([(.2, 24), (0, 28.6), (-.5, 32.2), (-1.0, 35.6)], [2.6, 2.4, 1.3, .3], T, n=40, sc=(0, .14), r=34)
    b([(1.1, 24), (.72, 29.0)], [1.0, .13], T, n=20, sc=(0, .2)); b([(0, 24), (.55, 29.0)], [1.0, .13], T, n=20, sc=(0, .2))
    sciegno(P, [(.6, 28.4), (.76, 31.2), (.82, 34), (.74, 36.4)], [.5, .42, .34, .3], T, cien=(3, 5, 5, .34))
    # m. nawrotny obły – kikuty: przyśrodkowy przy nadkłykciu, boczny na kości promieniowej
    K['nb'] = kikut(P, [(2.95, 44.8), (2.45, 43.6), (1.75, 42.1)], [.25, .62, .72], T, gr=.3, n=20, sc=(.3, 0))
    # boczne mięśnie przedramienia
    K['ecrl'] = b([(2.2, 26.5), (3.9, 29.8), (4.8, 33.5), (4.75, 38), (4.35, 43), (3.8, 48), (3.6, 52), (3.6, 56), (3.55, 63)], [.1, .72, .85, .82, .6, .25, .17, .18, .18], T, n=20, pal=MIES_G, r=20, sc=(.04, .44))
    K['apl'] = sciegno(P, [(3.25, 46.8), (3.72, 50.3), (3.85, 54), (3.65, 57), (3.35, 60), (3.3, 63)], [.1, .17, .2, .19, .18, .18], T)
    K['br'] = b([(1.55, 22.4), (2.9, 26.6), (4.05, 31.5), (4.2, 36), (3.95, 40.5), (3.45, 45), (3.15, 49), (3.12, 53), (3.2, 56.4)], [.08, .75, 1.05, 1.02, .92, .62, .27, .2, .24], T, n=30, r=24, sc=(.03, .34))
    # zginacz promieniowy nadgarstka – dalsze ścięgno (wyczuwalne przy tętnie)
    K['fcr'] = sciegno(P, [(.95, 49.2), (1.2, 52), (1.5, 55), (1.95, 58), (2.3, 60.5)], [.16, .19, .19, .18, .18], T, cien=(3, 5, 5, .34))
    kikut(P, [(1.18, 51.8), (1.02, 50.2), (.86, 48.7)], [.18, .34, .44], T, gr=.2, n=14, sc=(.35, 0))
    K['kikut'] = kikut(P, [(-3.75, 29.7), (-3.45, 31.2), (-3.0, 32.6)], [.28, .72, .9], T, gr=.36, sc=(.25, 0), n=20)
    kosc(P, affinity.scale(Point(-1.62, 58.6).buffer(1, 24), .42, .5), T, 13, cien=(3, 5, 5, .4))                      # grochowata
    # ================= TYŁ
    T = B; skora(P, T); kosc_ramienna(P, T, tyl=True)
    for q in NADG.values(): kosc(P, ksztalt(q, .1), T, 14)
    kosci_przedramienia(P, T, tyl=True)
    K['tbr'] = b([(1.6, 22.8), (3.2, 26.5), (4.4, 31), (4.75, 36), (4.4, 41), (3.9, 46), (3.55, 51)], [.1, .75, .85, .8, .62, .35, .15], T, n=20, pal=MIES_G, r=20, sc=(.04, .2))
    K['tecrb'] = b([(3.2, 30.3), (3.85, 34), (3.95, 38.5), (3.5, 43.5), (2.85, 48), (2.3, 52), (1.95, 56), (1.6, 60)], [.15, .65, .78, .62, .32, .19, .18, .18], T, n=22, r=20, sc=(.05, .42))
    K['tfcu'] = b([(-2.55, 31.0), (-3.4, 34), (-3.6, 38), (-3.35, 43), (-2.95, 48), (-2.5, 53), (-2.25, 57)], [.3, .95, 1.12, 1.0, .72, .38, .2], T, n=26, sc=(.05, .15), r=24)
    K['todwr'] = mies(P, m(T, [(-.4, 34.6), (.6, 36.0), (1.5, 38.0), (2.0, 40.4), (2.5, 42.4)]), m(T, [(2.6, 32.0), (2.8, 34), (3.05, 37), (3.0, 40.2), (2.62, 42.6)]), sc=(.05, .10), n=28, zaok=9, r=20)
    K['tepl'] = b([(-.75, 41.8), (-.45, 45), (.2, 49), (.85, 52.6), (1.35, 55.6), (2.3, 58.6), (3.1, 60.6)], [.12, .55, .62, .4, .18, .16, .16], T, n=20, r=16, sc=(.04, .36))
    K['tei'] = b([(-.95, 46.8), (-.75, 49.5), (-.3, 52.8), (.05, 56), (.3, 60.5)], [.1, .46, .45, .2, .18], T, n=16, r=14, sc=(.04, .34))
    K['tepb'] = b([(.9, 45.2), (1.75, 48.6), (2.65, 52), (3.2, 55), (3.4, 60.5)], [.12, .48, .42, .17, .15], T, n=16, r=13, sc=(.04, .42))
    K['tapl'] = b([(.0, 39.4), (.95, 42.3), (2.1, 46.2), (3.05, 50), (3.55, 54), (3.75, 57.5), (3.8, 60.5)], [.14, .74, .82, .55, .22, .19, .19], T, n=26, r=20, sc=(.04, .36))
    plat(P, m(T, [(-1.45, 30.7), (-.7, 31.1), (.1, 30.5)]), m(T, [(-1.75, 28.7), (-.8, 28.35), (.2, 28.7)]), pal=SCIEG, pal_c=SCIEG, sc=0, r=10, fala=1.2, gr=2.2, cien=(2, 4, 4, .3))
    K['tanc'] = mies(P, m(T, [(2.75, 29.6), (1.9, 29.9), (.9, 30.7), (.2, 32.0)]), m(T, [(3.0, 30.5), (2.75, 32.4), (1.7, 35.2), (.0, 38.0)]), sc=(.10, .03), n=24, zaok=10, r=18)
    K['ted'] = kikut(P, [(2.95, 29.8), (3.35, 31.4), (3.6, 32.9)], [.2, .55, .7], T, gr=.32, sc=(.2, 0), n=16)
    tr = ksztalt(m(T, [(3.4, 54.9), (1.5, 55.1), (-.8, 56.1), (-2.5, 57.2), (-2.35, 58.6), (-.6, 57.7), (1.6, 56.8), (3.5, 56.6)]))
    P.bryla(tr, SCIEG, r=4, op=.4, kontur=.9, wlokna=[m(T, [(3.5, 55+j), (.6, 55.5+j), (-2.6, 57.2+j)]) for j in np.linspace(-.2, 1.7, 12)], w_moc=.7)      # troczek prostowników
    P.wygas(gora=52, dol=58)
    t.znikaj(box(512, -40, 1040, 50), 12); t.znikaj(box(512, 1040, 1040, 1200), 13)
    P.zapisz('przedramie')

def naczynia():
    T = Tablica('przedramie', 'Przedramię', H, 'kg', 'antebrachium', 'strona lewa')
    T.widok('przod', 'Od przodu', 0, 0, 500, H, 'przedramię lewe od\xa0przodu', (78, 935, 'p'))
    T.widok('tyl', 'Od tyłu', 500, 0, 500, 1060, 'to samo przedramię od\xa0tyłu', (748, 1090, 's'))
    N = T.naczynie; W = dict(w='przod'); f = lambda *q: m(F, q)
    ra = N('t-ramienna', f((-1.75, 30.7), (-1.35, 31.8), (-.8, 33.2), (-.32, 34.5)), (11.4, 10.6), z=5, tlo=True, koniec='laczy', **W)
    pr = N('t-promieniowa', f((-.33, 34.4), (.35, 35.9), (1.15, 37.2), (1.75, 38.6), (2.3, 41.2), (2.55, 44.5), (2.5, 48.5), (2.3, 52), (2.12, 54.4), (2.2, 56.0), (2.75, 57.4), (3.45, 58.3), (3.9, 58.9)), [8.6, 8.4, 8.2, 8, 8, 7.8, 7.6, 7.4, 7.2, 7.1, 7, 6.6, 6.2], od=ra, z=5, koniec='laczy', pod=[K['apl']], **W)
    lo = N('t-lokciowa', f((-.33, 34.4), (-.75, 35.7), (-1.45, 37.0), (-2.2, 38.7), (-2.75, 41), (-2.88, 43.6), (-2.55, 47), (-1.95, 51), (-1.35, 54), (-1.08, 56), (-.98, 57.7), (-.85, 58.75)), [9.2, 9, 8.8, 8.6, 8.4, 8.2, 8, 7.8, 7.6, 7.5, 7.4, 7.3], od=ra, z=5, koniec='przeciety', pod=[K['fcu']], **W)
    mw = N('t-miedzykostna-wspolna', f((-1.85, 37.85), (-1.35, 38.5), (-.75, 39.0), (-.15, 39.4)), (6., 5.6), od=lo, z=5, koniec='laczy', **W)
    mp = N('t-miedzykostna-przednia', f((-.2, 39.35), (.25, 40.4), (.42, 42.5), (.48, 45.5), (.45, 48.5), (.38, 51.0), (.34, 52.1)), (5.0, 3.8), od=mw, z=5, g=1, koniec='laczy', pod=[K['nb'], K['pq']], **W)
    N('t-miedzykostna-przednia', f((.38, 51.0), (.75, 52.4), (.8, 54), (.62, 55.8), (.55, 57.3)), (2.4, 1.6), od=mp, z=5, g=1, p=2, pod=[K['pq']], koniec='laczy', **W)
    N('t-miedzykostna-tylna', f((-.3, 39.3), (.3, 39.2), (.8, 39.5), (1.05, 40.0)), (4.6, 4.2), od=mw, z=5, g=1, zakryte=[(.62, 1)], koniec='laczy', **W)
    for i, y in enumerate((42.6, 45.2, 47.8)):                              # gałązki przez błonę i odżywcze
        N('t-miedzykostna-przednia', f((.45, y), (.95 if i % 2 else -.05, y+.5), (1.3 if i % 2 else -.4, y+1.2)), (2.0, 1.0), od=mp, z=5, g=1, p=3, **W)
    # t. pośrodkowa: cienka, towarzyszy n. pośrodkowemu w rowku między zginaczem długim kciuka a głębokim palców (s. 348–349)
    N('t-posrodkowa', f((.12, 40.05), (-.35, 41.2), (-.42, 43.4), (-.2, 46.6), (-.12, 50), (.2, 53.4), (.32, 56.2), (.3, 57.6)), (2.9, 1.5), od=mp, z=6, kret=.9, seed=2, **W)
    # powtórzenia z sąsiednich tablic
    wr = N('t-wsteczna-promieniowa', f((.45, 36.05), (1.3, 36.5), (2.15, 35.9), (2.45, 34.4), (2.4, 32.8), (2.35, 31.0)), (5.6, 2.6), od=pr, z=5, tlo=True, pod=[K['br']], **W)
    wu = N('t-wsteczna-lokciowa', f((-.85, 35.95), (-1.75, 36.05), (-2.4, 35.5), (-2.45, 34.3), (-2.35, 32.8), (-2.6, 31.2)), (5., 2.4), od=lo, z=5, tlo=True, pod=[K['kikut']], **W)
    N('t-wsteczna-lokciowa', f((-2.25, 35.75), (-3.2, 35.5), (-3.9, 34.4), (-4.15, 32.8), (-4.0, 31.0)), (4.2, 2.8), od=wu, z=5, tlo=True, pod=[K['fcu'], K['kikut']], koniec='laczy', **W)
    rn = N('t-promieniowa--g-dloniowa-nadgarstka', f((2.14, 55.6), (1.6, 56.15), (.8, 56.3), (.1, 56.25)), (2.6, 1.8), od=pr, z=4, g=1, p=2, tlo=True, **W)
    N('t-lokciowa--g-dloniowa-nadgarstka', f((-1.1, 55.8), (-.7, 56.2), (.1, 56.25)), (2.6, 1.8), od=lo, do=rn, z=4, g=1, p=2, tlo=True, **W)
    N('g-dloniowa-powierzchowna', f((2.3, 56.4), (2.25, 57.4), (2.3, 58.6)), (3.4, 3.), od=pr, z=5, tlo=True, koniec='przeciety', **W)
    for c, n, d, s_ in ((pr, 7, 15, 0), (lo, 6, 15, 0)): T.galazki(c, n, d, .30, .82, s_, seed=3)

    # ================= tył
    W = dict(w='tyl'); f = lambda *q: m(B, q)
    mt = N('t-miedzykostna-tylna', f((.1, 37.0), (.35, 37.9), (.7, 38.9), (.62, 40.4), (.25, 42.5), (.05, 45), (.1, 48), (-.05, 51), (.05, 54), (.25, 56.8), (.35, 58.4)), [5.2, 5.2, 5.1, 4.8, 4.4, 4, 3.5, 3, 2.6, 2.2, 1.9], z=6, poczatek='gałąź', koniec='laczy', pod=[K['todwr'], K['tanc']], **W)
    mr = N('t-miedzykostna-wsteczna', f((.55, 38.5), (1.15, 37.4), (1.5, 35.8), (1.65, 33.8), (1.6, 31.6), (1.45, 30.2)), (3.8, 2.2), od=mt, z=6, tlo=True, pod=[K['tanc'], K['todwr']], **W)
    for i, q in enumerate(([(.3, 42.2), (1.1, 42.8), (1.9, 44.2)], [(.06, 44.4), (-.5, 45.2), (-.7, 46.6)], [(.08, 47), (.8, 48), (1.5, 49.6)], [(.02, 50), (-.5, 50.8), (-.7, 52)], [(.45, 41.2), (-.4, 41.6), (-1.4, 42.8)])):
        N('t-miedzykostna-tylna', f(*q), (2.3, 1.0), od=mt, z=6, p=2, kret=.8, seed=i+1, **W)
    pr = N('t-promieniowa', f((3.9, 57.2), (3.3, 57.9), (2.8, 58.7), (2.55, 59.4)), (5.4, 5.2), z=5, tlo=True, poczatek='gałąź', koniec='przeciety', pod=[K['tapl'], K['tepb'], K['tepl']], **W)
    gn = N('t-promieniowa--g-grzbietowa-nadgarstka', f((2.95, 58.4), (2.0, 58.35), (1.1, 58.5), (.2, 58.5), (-.9, 58.7)), (2.6, 1.8), od=pr, z=4, tlo=True, pod=[K['tepl']], **W)
    N('t-miedzykostna-przednia', f((.75, 51.2), (.72, 53), (.62, 55), (.7, 57), (.75, 58.45)), (3.2, 1.8), do=gn, z=4, g=1, poczatek='gałąź', koniec='laczy', pod=[K['tepl'], K['tei']], **W)

    # ================= podpisy
    p = T.podpis; ID = 'przod'
    p('t-promieniowa', 474, 640, 'l', F((2.54, 46)), w=ID)
    p('t-lokciowa', 78, 760, 'p', F((-2.2, 49.6)), w=ID)
    p('t-miedzykostna-wspolna', 78, 400, 'p', F((-1.0, 38.8)), w=ID)
    p('t-miedzykostna-przednia', 78, 590, 'p', F((.47, 45)), w=ID)
    p('t-posrodkowa', 78, 680, 'p', F((-.16, 47.4)), w=ID)
    p('t-miedzykostna-tylna', 78, 495, 'p', F((.2, 39.2)), w=ID)
    p('t-ramienna', 78, 100, 'p', F((-1.3, 31.9)), p=2, w=ID)
    p('t-wsteczna-lokciowa', 78, 225, 'p', F((-3.0, 35.6)), p=2, w=ID)
    p('t-wsteczna-promieniowa', 490, 250, 'l', F((2.3, 35.6)), p=2, w=ID)
    p('g-dloniowa-powierzchowna', 450, 1085, 'l', F((2.25, 57.6)), p=2, w=ID)
    ID = 'tyl'
    p('t-miedzykostna-tylna', 905, 470, 'l', B((.2, 42.8)), w=ID)
    p('t-miedzykostna-przednia', 880, 845, 'l', B((.72, 53)), w=ID)
    p('t-miedzykostna-wsteczna', 905, 330, 'l', B((1.0, 37.7)), w=ID)
    p('t-promieniowa', 580, 985, 'p', B((3.0, 58.4)), p=2, w=ID)
    p('t-promieniowa--g-grzbietowa-nadgarstka', 880, 1000, 'l', B((-.5, 58.6)), p=3, w=ID)
    b = T.napis_tla; q = lambda n, U, c, la, pp=2: b(n, U(c)[0], U(c)[1], 's', la=la, p=pp)
    q('m. ramienno-promieniowy', F, (4.05, 38.5), 'm. brachioradialis'); q('m. zginacz łokciowy nadgarstka (odciągnięty)', F, (-4.0, 41), 'm. flexor carpi ulnaris')
    q('m. zginacz głęboki palców', F, (-1.7, 44), 'm. flexor digitorum profundus'); q('m. zginacz długi kciuka', F, (2.1, 47.6), 'm. flexor pollicis longus'); q('m. nawrotny czworoboczny', F, (.4, 53.8), 'm. pronator quadratus')
    q('błona międzykostna', F, (.5, 49.6), 'membrana interossea antebrachii', 3); b('m. nawrotny obły (odcięty)', 474, 510, 'l', F((2.0, 42.6)), 'm. pronator teres', 2)
    b('ścięgno zginacza promieniowego nadgarstka', 450, 960, 'l', F((1.45, 54.4)), 'tendo m. flexoris carpi radialis', 2); b('kość grochowata', 120, 1040, 'p', F((-1.7, 58.4)), 'os pisiforme', 3)
    q('odwracacz', B, (2.2, 37.4), 'm. supinator'); q('m. łokciowy', B, (1.5, 33), 'm. anconeus'); q('m. odwodziciel długi kciuka', B, (2.0, 45.6), 'm. abductor pollicis longus'); q('m. prostownik długi kciuka', B, (.0, 48.4), 'm. extensor pollicis longus', 3)
    b('troczek prostowników', 880, 925, 'l', B((-1.6, 57.4)), 'retinaculum extensorum', 2); q('wyrostek łokciowy', B, (-.8, 31.6), 'olecranon', 3)
    b('mm. prostowniki powierzchowne (odcięte)', 588, 190, 'p', B((3.6, 33.0)), None, 2)
    T.przejscie('ramie', 't-ramienna', 330, 18, 'g', 'Ramię i łokieć')
    T.przejscie('reka', 't-promieniowa', 400, 1130, 'd', 'Ręka')
    T.przejscie('reka', 't-lokciowa', 160, 1130, 'd', 'Ręka')
    return T

if __name__ == '__main__':
    podklad(); naczynia().zapisz()
