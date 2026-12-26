#!/usr/bin/env python3
"""Tablica 25 „udo”: udo lewe od przodu i od tyłu. Fakty: Bochenek t. V, s. 418–431 (ryc. 214, 216–218)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T9_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 1170; U = 20.5
F = uklad(262, 205, U); B = uklad(738, 205, U, lustro=True)
K = {}
SK = [(6.6, -11), (7.6, -5), (8.9, 1), (9.0, 6), (8.7, 11), (7.8, 19), (6.4, 27), (5.3, 34), (4.9, 39), (5.0, 43), (4.95, 47), (5.1, 52),
      (-5.5, 52), (-5.9, 47), (-6.4, 42.5), (-6.15, 37), (-6.3, 31), (-6.9, 22), (-7.7, 12), (-8.1, 7), (-8.35, 5.2), (-8.8, 4.7), (-8.8, -11)]

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA); T = F; st = Tlo(P); b = lambda *a, **k: brzusiec(P, *a, **k); M = lambda *a, **k: mies(P, *a, **k)
    # ================= PRZÓD
    skora(P, T, SK)
    K['magnus'] = M([(-5.6, 5.4), (-6.5, 13), (-6.1, 23), (-5.3, 31), (-4.8, 38.2)], [(-3.0, 6.6), (1.6, 8), (2.4, 15), (1.3, 23), (.3, 27.6), (-1.7, 30.4), (-3.7, 34), (-4.45, 38.3)], T, n=40, sc=(.04, .16), zaok=3, pal=MIES_G, r=30)
    K['miednica'] = miednica(P, T)
    K['zasl'] = b([(-5.6, 3.2), (-3.0, 3.2), (0, 2.9), (3.6, 1.8)], [1.5, 1.35, .8, .3], T, n=20, pal=MIES_G)
    K['kosc'] = kosc_udowa(P, T)
    kosci_goleni(P, T)
    K['gracilis'] = b([(-7.9, 3.4), (-7.45, 11), (-6.65, 21), (-5.95, 31), (-5.65, 39), (-5.2, 47)], [.4, .85, .9, .7, .35, .25], T, n=20, sc=(.05, .22))
    K['brevis'] = M([(-7.0, 2.4), (-3.2, 5.2), (1.4, 8.2), (3.0, 9.0)], [(-7.3, 4.3), (-4.6, 8.4), (-.8, 13), (2.3, 15.6)], T, n=30, sc=(.05, .06), zaok=5)
    K['lonowy'] = M([(-2.9, -1.3), (-.7, 2.6), (1.2, 5.6), (3.0, 7.4)], [(-6.3, .1), (-4.4, 3.4), (-1.4, 7.2), (2.7, 10.4)], T, n=34, sc=(.05, .06), zaok=5)
    K['biodrowo'] = M([(-2.3, -11), (-2.0, -5), (-1.4, 0), (.3, 4), (1.4, 6.7)], [(3.4, -11), (3.0, -5), (2.7, 0), (2.4, 4), (2.05, 7.0)], T, n=34, sc=(0, .10), zaok=4)
    # mięsień czworogłowy bez m. prostego
    K['posr'] = M([(2.7, 7.4), (1.6, 14), (.5, 23), (-1.2, 32), (-1.7, 36.8)], [(5.6, 4.6), (5.5, 13), (4.2, 23), (2.2, 32), (.5, 36.8)], T, n=36, sc=(.03, .14), zaok=5, pal=MIES_G, r=30)
    K['boczna'] = M([(5.7, 3.2), (4.7, 10), (4.0, 20), (3.1, 28), (1.7, 34.5), (1.1, 38.4)], [(7.3, 3.0), (8.0, 10), (7.1, 20), (5.6, 28.6), (4.1, 35), (1.7, 39.6)], T, n=40, sc=(.03, .07), zaok=6, pasma=4, r=34)
    K['przysr'] = M([(2.3, 8.6), (.9, 15), (-.4, 22), (-2.3, 28.6), (-4.7, 33.6), (-5.35, 37), (-4.2, 39.4), (-2.6, 40.4)], [(2.75, 8.6), (2.5, 15), (1.5, 22.5), (-.2, 30), (-1.3, 34), (-1.8, 36.4), (-2.0, 37.6), (-2.2, 38.8)], T, n=40, sc=(.03, .05), zaok=4, pasma=3, r=34)
    # przywodziciel długi – odcięty: kikut przy kości łonowej i brzeg przyczepu przy kresie chropawej
    K['longus1'] = kikut(P, [(-7.3, 1.5), (-6.0, 3.4), (-4.7, 5.6)], [.35, .75, 1.05], T, gr=.42, n=22, sc=(.12, 0))
    K['longus2'] = plat(P, m(T, [(2.1, 14.6), (1.2, 18.5), (.5, 22.6)]), m(T, [(.95, 13.6), (.15, 17.6), (-.75, 22.4)]), sc=.12, r=10, n=20, gr=3.2, fala=1.4)
    # blaszka międzymięśniowa: przednia ściana kanału przywodzicieli – przejrzysta
    bl = gt(T, ksztalt([(-.5, 23.0), (-1.5, 26.4), (-2.9, 30.0), (-4.3, 32.6), (-5.2, 31.4), (-5.5, 27), (-5.4, 23.4), (-3, 22.9)], .1)); K['blaszka'] = bl
    P.bryla(bl, SCIEG, r=5, op=.55, kontur=1.1, wlokna=[m(T, [(-.2, y), (-3, y+.5), (-5.8, y+1.9)]) for y in np.arange(21, 33, .32)], w_moc=.9)
    P.dolek(affinity.scale(Point(T((-3.72, 29.35))).buffer(1, 20), 7, 9), .6, 3)                                             # otwór w przedniej ścianie kanału: t. zstępująca kolana i n. udowo-goleniowy
    # m. prosty uda: kikut u góry, ścięgno u dołu
    K['prosty1'] = kikut(P, [(1.9, -4.3), (2.3, -2.4), (2.7, -.6)], [.35, .8, 1.05], T, gr=.42, n=20, sc=(.18, 0))
    K['prosty2'] = ciety(P, [(2.0, 28.2), (1.2, 31), (.3, 34), (-.5, 37.6)], [1.6, 1.5, 1.05, 1.15], T, n=24, sc=(0, .42), r=20)
    rz = ksztalt([(-4.0, 39.4), (-2.4, 39.6), (-1.6, 41.6), (-.9, 44), (-.7, 47.6), (-2.4, 47.2), (-3.9, 45)], .1); P.bryla(gt(T, rz), SCIEG, r=8, op=.45, kontur=.8)
    rz = ksztalt([(2.7, 39.0), (1.2, 39.8), (.4, 41.6), (-.2, 44), (-.3, 47.6), (1.4, 47), (2.7, 44.6)], .1); P.bryla(gt(T, rz), SCIEG, r=8, op=.45, kontur=.8)
    sciegno(P, [(-.6, 40.6), (-.6, 44), (-.6, 48.4)], [1.25, 1.1, .95], T); K['rzepka'] = rzepka(P, T)
    # krawiecki: kikut i część dolna; napinacz powięzi szerokiej z pasmem
    K['kraw1'] = kikut(P, [(3.7, -7.1), (3.2, -5.6), (2.5, -3.7)], [.3, .72, .9], T, gr=.36, n=18, sc=(.12, 0))
    K['kraw2'] = ciety(P, [(-5.0, 30.8), (-5.6, 35.4), (-5.75, 40), (-5.3, 44.6), (-4.2, 49)], [1.05, 1.0, .85, .65, .5], T, n=22, sc=(0, .10))
    P.bryla(szereg(m(T, [(7.6, 4.6), (7.95, 13), (7.1, 23), (5.6, 32), (4.3, 39), (3.2, 45.4)]), [9, 14, 12, 10, 8, 8]), SCIEG, r=6, op=.55, kontur=.9, wlokna=[m(T, [(7.75+d, 6), (7.95+d, 13), (7.1+d, 23), (5.6+d*.8, 32), (4.3+d*.6, 39), (3.2+d*.5, 45.4)]) for d in np.linspace(-.7, .7, 9)], w_moc=.8)
    K['tfl'] = b([(4.7, -7.2), (6.1, -3), (7.2, 1.6), (7.75, 6.4)], [.45, 1.2, 1.25, .75], T, n=24, sc=(.04, .16), r=20)
    nerw(P, [(-.35, -9), (-.45, -4.5), (-.35, -2.2)], [.28, .28, .3], T)
    for q in ([(-.35, -2.4), (.1, -.8), (1.0, .9)], [(-.35, -2.4), (-.3, -.6), (.1, 1.4)], [(-.35, -2.4), (-.65, -.8), (-.75, .6)]): nerw(P, q, [.13, .11, .05], T)
    K['wiez'] = sciegno(P, [(3.75, -7.2), (.7, -4.9), (-2.8, -2.0), (-6.5, .2)], [.26, .3, .3, .34], T)

    # ================= TYŁ
    T = B; skora(P, T, SK)
    K['tboczna'] = b([(5.9, 4.5), (6.7, 11), (6.3, 19), (5.0, 28), (3.6, 36.4)], [.8, 1.55, 1.6, 1.3, .4], T, n=28, pal=MIES_G, r=26)
    K['tmiednica'] = miednica(P, T)
    K['tkosc'] = kosc_udowa(P, T, tyl=True); kosci_goleni(P, T, tyl=True)
    K['tgracilis'] = b([(-7.9, 4), (-7.45, 11), (-6.65, 21), (-5.95, 31), (-5.65, 39), (-5.2, 47)], [.4, .8, .85, .65, .35, .25], T, n=18, pal=MIES_G)
    K['tmagnus'] = M([(-5.2, 5.6), (-6.6, 13), (-6.1, 23), (-5.3, 31), (-4.8, 38.2)], [(-2.3, 6.6), (2.4, 8.6), (3.75, 11.6), (3.05, 17.4), (2.2, 23.4), (1.1, 28), (-1.4, 30.6), (-3.6, 34.2), (-4.45, 38.3)], T, n=56, sc=(.05, .15), zaok=3, pasma=4, r=34)
    # krótkie rotatory, czworoboczny uda, pośladkowe
    K['tzasl'] = M([(-3.2, -.9), (1.4, -.9), (5.0, .1)], [(-3.0, 2.3), (1.4, 2.4), (4.9, 1.7)], T, n=24, sc=(.02, .16), zaok=5, pasma=3, pal=MIES_G)
    K['tczwor'] = M([(-3.2, 3.7), (.8, 3.5), (4.9, 3.3)], [(-2.9, 6.9), (.8, 7.2), (4.7, 7.4)], T, n=30, sc=(.05, .06), zaok=5)
    K['tgrusz'] = M([(-6.0, -6.6), (0, -4.3), (5.3, -.9)], [(-5.6, -2.9), (0, -1.7), (5.2, .0)], T, n=26, sc=(0, .14), zaok=4)
    K['tsredni'] = M([(-3.4, -11), (.5, -6.0), (4.9, -1.2)], [(8.0, -11), (7.6, -4.6), (6.85, .9)], T, n=34, sc=(0, .08), zaok=5, r=34)
    K['tnerw'] = nerw(P, [(-1.7, -2.3), (-1.4, 2.6), (-1.15, 9), (-1.05, 16), (-.95, 22), (-.9, 27.4)], [.36, .42, .42, .42, .42, .42], T); ciecie(P, T((-1.32, 27.5)), T((-.48, 27.5)), 3.6, pal=('#b0913f', '#ecd98c', '#fbf0bd', '#7a6428'))
    K['tpos1'] = plat(P, m(T, [(-9.4, -9), (-9.4, -2), (-9.4, 3.6)]), m(T, [(-4.9, -8), (-5.0, -2.4), (-6.2, 3.0)]), sc=0, r=26, n=34, gr=4.6)
    K['tpos2'] = plat(P, m(T, [(6.3, 3.9), (5.2, 7.6), (4.45, 11.6)]), m(T, [(8.4, 2.6), (8.35, 7.4), (7.2, 12.0)]), sc=.10, r=18, n=28, gr=4.2)
    # zginacze: półbłoniasty cały; głowa długa dwugłowego z półścięgnistym odcięte
    K['tpb'] = b([(-3.7, 7.0), (-4.5, 13), (-4.95, 21), (-4.75, 30), (-4.55, 37.6), (-4.3, 45)], [.35, .5, 1.25, 1.55, 1.4, .5], T, n=30, sc=(.26, .10))
    K['tkik'] = kikut(P, [(-3.1, 6.7), (-2.6, 8.6), (-1.9, 10.8)], [.45, .85, 1.15], T, gr=.42, n=22, sc=(.14, 0))
    K['tps'] = ciety(P, [(-3.7, 25.4), (-4.0, 30), (-4.75, 36), (-5.2, 42), (-4.9, 48)], [1.05, .85, .35, .22, .22], T, n=20, sc=(0, .5))
    K['tkrotka'] = M([(3.5, 15.5), (4.0, 22), (4.2, 30), (4.0, 38), (3.8, 46)], [(2.95, 15.5), (2.15, 23.4), (1.75, 30), (2.6, 38), (3.2, 46)], T, n=26, sc=(.03, .08), zaok=4, pal=MIES_G)
    K['tdluga'] = ciety(P, [(2.3, 29.7), (2.85, 35), (3.45, 41), (3.7, 46.3)], [1.2, 1.15, .6, .34], T, n=22, sc=(0, .2))
    K['tbrz1'] = b([(-3.3, 39.4), (-2.9, 43), (-2.4, 50)], [.6, 1.35, 1.7], T, n=22, sc=(.08, 0)); K['tbrz2'] = b([(1.9, 39.6), (1.9, 43), (1.5, 50)], [.5, 1.2, 1.6], T, n=22, sc=(.08, 0))
    for x, y in ((3.25, 12.2), (2.65, 17.2), (1.75, 24.0)):                                   # łuki ścięgniste nad otworami dla tt. przeszywających
        sciegno(P, [(x-.95, y+1.0), (x-.62, y-.2), (x-.05, y-.62), (x+.55, y-.25), (x+.7, y+.9)], [.05, .2, .24, .2, .05], T, w=.3); P.dolek(gt(T, affinity.scale(Point(x, y+.25).buffer(1, 20), .45, .6)), .7, 4)
    for q in ([(-8.8, -12), (-8.8, 5.4)],):
        for T in (F, B): st.znikaj(Polygon(m(T, [(-12, -12), (-8.2, -12), (-8.2, 4.4), (-12, 5.4)])), 9)
    P.wygas(gora=54, dol=58); P.zapisz('udo')

def naczynia():
    T = Tablica('udo', 'Udo', H, 'kd', 'femur', 'strona lewa')
    T.widok('przod', 'Od przodu', 0, 0, 500, H, 'udo lewe od\xa0przodu', (90, 1120, 'p'))
    T.widok('tyl', 'Od tyłu', 500, 0, 500, H, 'to samo udo od\xa0tyłu', (900, 1120, 'l'))
    N = T.naczynie; W = dict(w='przod'); f = lambda *q: m(F, q)
    bz = N('t-biodrowa-zewnetrzna', f((-2.0, -7.6), (-1.75, -5.6), (-1.6, -3.0)), (10.4, 10), z=5, koniec='laczy', pod=[K['wiez']], **W)
    ud = N('t-udowa', f((-1.6, -3.2), (-1.75, 0), (-2.2, 5), (-2.55, 11), (-2.7, 17), (-2.85, 23), (-3.1, 28), (-3.05, 31), (-2.5, 33.4)), (10, 8), od=bz, z=5, klin=False, koniec='laczy', pod=[K['wiez'], K['przysr'], K['blaszka']], **W)      # w kanale przykrywa ją jego przednia ściana (s. 419–420)
    pk = N('t-podkolanowa', f((-2.5, 33.3), (-1.7, 35.8), (-1.1, 39), (-.75, 43), (-.6, 46.6)), (8, 7), od=ud, z=5, klin=False, koniec='laczy', poczatek='laczy', zakryte=[(0, 1)], **W)
    gl = N('t-gleboka-uda', f((-1.8, .8), (-1.15, 2.6), (-.55, 6), (-.1, 10), (.1, 14.5), (-.05, 18.6), (-.2, 21)), (7.6, 4.6), od=ud, z=3, g=1, koniec='laczy', pod=[K['longus2']], **W)
    bo = N('t-okalajaca-udo-boczna', f((-1.1, 2.7), (0, 2.75), (1.4, 2.9), (2.5, 3.6)), (5.4, 4.8), od=gl, z=3, koniec='laczy', **W)
    zs = N('t-okalajaca-udo-boczna', f((2.4, 3.5), (3.2, 5.2), (3.7, 9), (4.0, 14), (3.65, 19.5), (2.9, 25.6), (2.6, 30), (2.9, 35), (3.05, 38)), (4.4, 2.0), od=bo, z=3, kret=1., koniec='laczy', pod=[K['boczna'], K['prosty2']], **W)
    ws = N('t-okalajaca-udo-boczna', f((2.0, 3.2), (3.1, 2.2), (4.2, .6), (5.2, -1.2), (6.2, -2.8)), (3.6, 2.0), od=bo, z=3, kret=.8, koniec='laczy', pod=[K['tfl']], **W)
    N('t-okalajaca-udo-boczna', f((2.95, 4.5), (4.2, 5.2), (5.6, 5.6), (7.2, 6.2)), (3.2, 1.8), od=zs, z=3, kret=.7, koniec='laczy', pod=[K['boczna'], K['tfl']], **W)
    pr = N('t-okalajaca-udo-przysrodkowa', f((-1.35, 2.1), (-2.3, 2.0), (-3.3, 2.5)), (4.6, 3.1), od=gl, z=3, g=1, koniec='laczy', **W)
    N('t-okalajaca-udo-przysrodkowa', f((-3.2, 2.45), (-4.0, 3.9), (-4.4, 6.4), (-5.0, 9.4), (-5.4, 12)), (3.0, 1.5), od=pr, z=3, kret=1.1, pod=[K['longus1']], **W)
    N('t-okalajaca-udo-przysrodkowa', f((-2.75, 2.2), (-2.2, 3.2), (-1.0, 4.2), (.6, 4.9), (2.2, 4.9)), (3.6, 2.6), od=pr, z=2, g=2, koniec='laczy', zakryte=[(.12, 1)], **W)
    Pz = 'tt-przeszywajace'; ko = [K['kosc'], K['posr'], K['przysr']]
    for q in (((-.15, 9.4), (.6, 10.6), (1.6, 11.6), (3.2, 12.2)), ((.1, 14.6), (.8, 15.8), (1.6, 16.6), (2.65, 17.2)), ((-.2, 20.9), (0, 22.4), (.7, 23.5), (1.75, 24.0))):
        N(Pz, f(*q), (4.2 if q[0][1] < 20 else 4.6, 2.8), od=gl, z=3, g=1, koniec='laczy', pod=ko+[K['longus2']], klin=q[0][1] < 20, **W)
    zk = N('t-zstepujaca-kolana', f((-3.1, 28.4), (-4.0, 29.8), (-4.55, 32.4), (-5.1, 36), (-5.0, 39.6)), (3.4, 1.8), od=ud, z=5, tlo=True, kret=.8, koniec='laczy', zakryte=[(0, .1)], pod=[K['kraw2']], **W)
    N('t-zstepujaca-kolana', f((-4.05, 30.2), (-3.7, 32.2), (-3.6, 35), (-3.2, 38)), (2.2, 1.4), od=zk, z=5, tlo=True, kret=.9, pod=[K['przysr']], koniec='laczy', **W)
    N('t-nabrzuszna-powierzchowna', f((-1.65, -2.4), (-2.5, -3.6), (-3.3, -5.6), (-3.7, -7.2)), (2.6, 1.8), od=ud, z=5, tlo=True, kret=.8, koniec='laczy', **W)
    N('t-okalajaca-biodro-powierzchowna', f((-1.65, -1.9), (-.4, -2.4), (1.2, -3.9), (3.2, -5.9)), (2.4, 1.3), od=ud, z=5, tlo=True, kret=.8, **W)
    N('tt-sromowe-zewnetrzne', f((-1.7, -1.0), (-3.4, -1.0), (-5.6, -.6), (-7.6, .6)), (2.6, 1.3), od=ud, z=5, tlo=True, kret=.9, **W)
    N('tt-sromowe-zewnetrzne', f((-1.85, .9), (-3.6, 1.1), (-5.6, 1.9), (-7.7, 3.2)), (2.4, 1.2), od=ud, z=5, tlo=True, kret=.9, seed=3, **W)
    T.galazki(zs, 5, 20, .15, .8, seed=2, strona=-1); T.galazki(ud, 4, 22, .35, .75, seed=4); T.galazki(gl, 2, 18, .35, .7, seed=6, strona=1)

    # ================= tył
    W = dict(w='tyl'); f = lambda *q: m(B, q)
    gl2 = N('t-gleboka-uda', f((-.9, 3.6), (-.35, 7), (.0, 11), (.15, 15), (.0, 18.6), (.1, 21)), (7., 4.6), z=2, g=2, poczatek='laczy', koniec='laczy', zakryte=[(0, 1)], **W)
    ud2 = N('t-udowa', f((-3.0, 23.5), (-3.15, 28), (-3.0, 31), (-2.5, 33.4)), (8.6, 8), z=3, g=1, poczatek='laczy', koniec='laczy', pod=[K['tmagnus'], K['tpb'], K['tps']], **W)
    pk2 = N('t-podkolanowa', f((-2.5, 33.3), (-1.75, 35.8), (-1.1, 39), (-.75, 43), (-.6, 46.2)), (8, 7), od=ud2, z=3, g=1, klin=False, koniec='przeciety', poczatek='laczy', pod=[K['tpb'], K['tbrz1'], K['tbrz2']], **W)
    gb = N('t-gorna-boczna-kolana', f((-1.0, 39.4), (.2, 38.8), (1.6, 38.0), (3.3, 37.8)), (3.4, 2.4), od=pk2, z=3, g=1, koniec='laczy', pod=[K['tdluga'], K['tkrotka']], **W)
    p1 = N(Pz, f((-.05, 9.6), (1.4, 11.2), (3.2, 12.2), (3.9, 11.2), (4.3, 9.6), (4.15, 8.3)), (4.8, 2.6), od=gl2, z=4, koniec='laczy', zakryte=[(0, .55)], **W)
    p2 = N(Pz, f((.1, 14.6), (1.4, 16.2), (2.65, 17.2), (3.2, 18.6), (3.3, 20.6)), (4.4, 2.2), od=gl2, z=4, koniec='laczy', zakryte=[(0, .50)], pod=[K['tkrotka']], **W)
    p3 = N(Pz, f((.1, 20.8), (.7, 22.8), (1.75, 24.0), (2.0, 26), (1.7, 29), (1.55, 32), (1.7, 35), (1.75, 37.9)), (4.8, 2.0), od=gl2, do=gb, z=4, kret=.8, koniec='laczy', zakryte=[(0, .17)], pod=[K['tdluga']], **W)
    a12 = N(Pz, f((3.35, 12.4), (3.2, 13.8), (2.7, 15.4), (2.65, 17.2)), (2.8, 2.6), od=p1, do=p2, z=4, kret=.7, **W)
    N(Pz, f((2.75, 17.6), (2.2, 19.4), (1.75, 21.6), (1.75, 24.0)), (2.8, 2.6), od=p2, do=p3, z=4, kret=.7, seed=3, **W)
    N(Pz, f((2.2, 11.9), (1.3, 12.4), (.5, 13.8), (-.6, 15.6), (-2.0, 17.6)), (0, 0), od=p1, z=4, **W) if 0 else None
    N(Pz, f((3.4, 12.6), (4.4, 13.6), (5.4, 15.4), (5.9, 17.6)), (2.6, 1.2), od=p1, z=4, kret=.8, **W)
    N(Pz, f((2.65, 17.3), (1.7, 18.2), (.8, 20.0), (.4, 22)), (2.4, 1.1), od=p2, z=4, kret=.8, seed=5, **W)
    N(Pz, f((2.0, 25.6), (2.7, 27.0), (3.1, 28.8), (3.0, 31)), (2.4, 1.2), od=p3, z=4, kret=.8, seed=6, pod=[K['tdluga']], **W)
    # skrzyżowanie zespoleń pod krętarzem: okalające przyśrodkowa i boczna, pośladkowa dolna, przeszywająca I
    pr = N('t-okalajaca-udo-przysrodkowa', f((-2.9, 1.6), (-1.5, 2.9), (.2, 4.6), (2.4, 5.6), (3.0, 7.4), (3.6, 8.2), (4.15, 8.4)), (4.0, 2.4), z=4, do=p1, poczatek='laczy', koniec='laczy', pod=[K['tczwor'], K['tzasl'], K['tnerw']], **W)
    N('t-okalajaca-udo-przysrodkowa', f((2.3, 5.55), (3.2, 4.4), (3.7, 3.0), (4.35, 1.3)), (3.0, 1.6), od=pr, z=4, koniec='laczy', pod=[K['tczwor'], K['tzasl']], **W)
    N('t-okalajaca-udo-boczna', f((7.3, 6.6), (6.3, 7.9), (5.2, 8.4), (4.15, 8.4)), (3.0, 2.4), do=p1, z=4, kret=.6, poczatek='laczy', koniec='laczy', pod=[K['tpos2'], K['tboczna']], **W)
    zs = N('t-okalajaca-udo-boczna', f((4.9, 27), (4.4, 31.6), (3.9, 35.2), (3.4, 37.8)), (2.4, 1.9), do=gb, z=2, g=2, p=2, poczatek='laczy', koniec='laczy', zakryte=[(0, 1)], **W)
    pd = N('t-posladkowa-dolna', f((-2.5, -2.5), (-2.3, -.4), (-2.6, 1.4), (-3.6, 2.9), (-5.2, 3.8)), (4.6, 2.2), z=6, tlo=True, poczatek='laczy', pod=[K['tgrusz'], K['tpos1']], kret=.8, **W)
    N('t-posladkowa-dolna', f((-2.35, .2), (-.2, 1.2), (1.6, 3.0), (2.6, 5.6), (3.4, 7.4), (4.1, 8.3)), (3.0, 1.9), od=pd, do=p1, z=6, tlo=True, kret=.9, koniec='laczy', **W)
    T.galazki(p3, 3, 16, .35, .7, seed=3); T.galazki(p1, 1, 14, .7, .95, seed=2)
    # ================= podpisy
    p = T.podpis; ID = 'przod'
    p('t-udowa', 74, 560, 'p', F((-2.7, 17)), w=ID)
    p('t-gleboka-uda', 74, 450, 'p', F((-.2, 9)), w=ID)
    p('t-okalajaca-udo-boczna', 425, 400, 'l', F((3.85, 11)), w=ID)
    p('t-okalajaca-udo-przysrodkowa', 74, 330, 'p', F((-4.3, 6)), w=ID)
    p('tt-przeszywajace', 430, 520, 'l', F((.9, 16)), w=ID)
    p('t-biodrowa-zewnetrzna', 74, 90, 'p', F((-1.9, -6)), p=2, w=ID)
    p('t-zstepujaca-kolana', 74, 860, 'p', F((-3.95, 30.0)), w=ID)
    p('t-podkolanowa', 74, 1000, 'p', F((-1.2, 38.5)), p=2, w=ID)
    p('t-okalajaca-biodro-powierzchowna', 430, 90, 'l', F((1.2, -3.9)), p=2, w=ID)
    p('t-nabrzuszna-powierzchowna', 74, 30, 'p', F((-3.4, -6)), p=2, w=ID); p('tt-sromowe-zewnetrzne', 74, 210, 'p', F((-5.6, -.6)), p=2, w=ID)
    ID = 'tyl'
    p('tt-przeszywajace', 942, 520, 'l', B((2.7, 15.6)), w=ID)
    p('t-okalajaca-udo-przysrodkowa', 942, 400, 'l', B((3.3, 7.9)), w=ID)
    p('t-okalajaca-udo-boczna', 560, 300, 'p', B((5.4, 8.3)), w=ID)
    p('t-posladkowa-dolna', 942, 260, 'l', B((-2.4, .6)), w=ID)
    p('t-podkolanowa', 942, 960, 'l', B((-1.3, 38)), w=ID)
    p('t-udowa', 942, 775, 'l', B((-3.1, 29)), w=ID)
    p('t-gorna-boczna-kolana', 590, 1000, 'p', B((1.2, 38.2)), p=2, w=ID)
    p('t-gleboka-uda', 942, 640, 'l', B((0, 19)), p=2, w=ID)
    b = T.napis_tla; q = lambda n, U, c, la, pp=2: b(n, U(c)[0], U(c)[1], 's', la=la, p=pp)
    b('kanał przywodzicieli', 74, 700, 'p', F((-3.9, 24.4)), 'canalis adductorius', 1)
    b('rozwór ścięgnisty', 942, 865, 'l', B((-1.7, 33.4)), 'hiatus tendineus adductorius', 1)
    b('więzadło pachwinowe', 74, 150, 'p', F((-4.4, -1.0)), 'lig. inguinale', 2)
    q('m. biodrowo-lędźwiowy', F, (1.3, -2.6), 'm. iliopsoas'); q('m. łonowy', F, (-3.6, 1.6), 'm. pectineus'); q('m. przywodziciel długi (odcięty)', F, (-6.0, 4.6), 'm. adductor longus')
    q('m. przywodziciel krótki', F, (-4.0, 7.2), 'm. adductor brevis'); q('m. przywodziciel wielki', F, (-4.3, 19.5), 'm. adductor magnus'); q('m. smukły', F, (-6.8, 21), 'm. gracilis', 3)
    q('m. krawiecki (odcięty)', F, (-5.5, 36.5), 'm. sartorius'); q('m. krawiecki (odcięty)', F, (2.9, -5.4), 'm. sartorius', 3); q('m. prosty uda (odcięty)', F, (1.2, 31), 'm. rectus femoris')
    q('m. obszerny przyśrodkowy', F, (-3.3, 35.4), 'm. vastus medialis'); q('m. obszerny pośredni', F, (2.4, 21.5), 'm. vastus intermedius'); q('m. obszerny boczny', F, (6.0, 17), 'm. vastus lateralis')
    q('m. napinacz powięzi szerokiej', F, (6.6, -1), 'm. tensor fasciae latae'); q('n. udowy', F, (-.1, -5.4), 'n. femoralis', 3); q('rzepka', F, (-.6, 39.4), 'patella')
    q('m. pośladkowy wielki (odcięty)', B, (-7.2, -2.6), 'm. gluteus maximus'); q('m. pośladkowy średni', B, (4.2, -5.4), 'm. gluteus medius'); q('m. gruszkowaty', B, (1, -2.9), 'm. piriformis', 3)
    q('m. czworoboczny uda', B, (1.6, 6.3), 'm. quadratus femoris'); q('m. przywodziciel wielki', B, (-.0, 18.6), 'm. adductor magnus'); q('m. półbłoniasty', B, (-5.0, 22), 'm. semimembranosus')
    q('m. półścięgnisty (odcięty)', B, (-4.0, 28.2), 'm. semitendinosus'); q('m. dwugłowy uda – głowa długa (odcięta)', B, (2.9, 34.2), 'm. biceps femoris, caput longum'); q('głowa krótka', B, (3.0, 25), 'caput breve', 3)
    b('n. kulszowy (odcięty)', 942, 460, 'l', B((-1.1, 11)), 'n. ischiadicus', 2); q('kość udowa', B, (.4, 34.6), 'femur'); q('m. brzuchaty łydki', B, (-2.8, 44.4), 'm. gastrocnemius', 3)
    T.przejscie('pachwina', 't-biodrowa-zewnetrzna', F((-2.0, 0))[0], 20, 'g', 'Pachwina')
    T.przejscie('kolano', 't-podkolanowa', F((-.6, 0))[0], 1150, 'd', 'Kolano')
    T.przejscie('kolano', 't-podkolanowa', B((-.6, 0))[0], 1150, 'd', 'Kolano')
    return T

if __name__ == '__main__':
    podklad(); naczynia().zapisz()
