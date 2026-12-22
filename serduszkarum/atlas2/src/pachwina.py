#!/usr/bin/env python3
"""Tablica 24 „pachwina”: lewa pachwina i dolna część przedniej ściany brzucha od przodu – warstwa głęboka (duża) i podskórna (mała).
Układ w cm: pępek = (0, 0), x+ = lewa strona ciała (na rysunku w prawo), y w dół. Fakty: Bochenek t. V, s. 414–423, ryc. 168, 214."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T8_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 1100
T = uklad(425, 220, 35.5); V = uklad(32, 150, 21)
K = {}
SYLW = [(-2.2, -7), (13.0, -7), (12.9, -4), (13.5, -1.2), (14.9, 1.6), (15.4, 5), (15.6, 9), (15.8, 13), (15.85, 18), (15.6, 25), (2.3, 25), (1.7, 22.6), (.9, 20.6), (0, 19.9), (-2.2, 19.9)]
WIEZ = [(12.0, 7.7), (10.6, 9.5), (9.0, 11.2), (7.4, 12.5), (5.2, 14.1), (2.8, 15.55)]
LONOWA = [(-1.6, 15.2), (0, 15.05), (1.6, 14.95), (2.75, 15.05), (4.4, 14.2), (6.2, 13.1), (7.2, 13.6), (6.4, 14.7), (4.7, 15.7), (3.5, 16.7), (2.9, 18.0), (1.7, 19.2), (.5, 19.3), (-1.6, 19.2)]
GRZEBIEN = [(13.9, 1.0), (14.25, 1.9), (14.35, 3.0), (13.95, 4.6), (13.2, 6.1), (12.35, 7.3), (11.95, 8.2)]
def cm(q, k=.1): return ksztalt(q, k)
def pol(U, q): return gt(U, Polygon(q).buffer(0))

def tulow(P, U, sc=1.):
    sy = gt(U, Polygon(krzywa(SYLW[1:10], .1)+krzywa(SYLW[10:14], .1)+[(-2.2, 19.9), (-2.2, -7)]).buffer(0))
    P.cien(sy, 9*sc, 13*sc, 14*sc, .2); P.bryla(sy, 'skora', r=34*sc, wyp=.5, plamy=.6, faktura=.06, ziarno=3, kontur=1.6*sc+.2)
    return sy

def podklad():
    P = start(H, SZKIC, BEZ_TLA); u = T.u
    # ================================================= UJĘCIE GŁÓWNE – warstwa głęboka
    sy = tulow(P, T)
    ok = gladko(pol(T, [(-3, -8), (12.0, -8), (12.0, -4.5), (12.4, -2.4), (13.3, -.4), (14.3, 1.4), (14.75, 4), (14.9, 8), (15.05, 13), (15.05, 18), (14.8, 26), (3.2, 26), (2.5, 22.6), (1.8, 20.9), (0, 20.4), (-3, 20.4)]), 5)
    P.bryla(ok.buffer(9), TLUSZCZ2, r=9, wyp=.8, faktura=1.5, ziarno=4.5, kontur=1.1, cien=(-2, -2, 3, .2))
    P.bryla(ok, ('#86503f', '#c89683', '#e6c2ae', '#6a3a30'), r=16, wyp=.4, kontur=1.2)
    # ---- udo (od najgłębszych)
    kosc(P, cm(LONOWA), T, 17); K['lonowa'] = gt(T, cm(LONOWA))
    P.bryla(gt(T, cm([(-.28, 15.0), (.28, 15.0), (.36, 17), (.2, 19.3), (-.2, 19.3), (-.36, 17)])), ('#96a5a2', '#dbe2da', '#fafcf6', '#64766f'), r=8, kontur=1.1)
    mies(P, [(2.0, 18.2), (3.2, 21), (4.2, 25.5)], [(1.3, 19.0), (1.9, 21.4), (2.6, 25.5)], T, sc=(.06, 0), n=16, pal=MIES_G)                                  # m. smukły
    K['grzeb'] = mies(P, [(3.2, 15.6), (4.6, 18.4), (6.9, 21.6)], [(6.9, 13.4), (8.1, 16.6), (9.0, 20.5)], T, sc=(.05, 0), n=34, pasma=3, zaok=7, cien=(4, 6, 6, .3))
    K['bl'] = mies(P, [(7.0, 11.0), (7.35, 13.6), (7.9, 17), (8.4, 20.6)], [(11.6, 8.8), (11.2, 12.6), (10.6, 16.5), (9.9, 20.6)], T, n=44, pasma=4, zaok=8)
    K['obsz'] = brzusiec(P, [(9.4, 17.6), (9.2, 21), (8.9, 26)], [.4, 1.5, 1.7], T, n=20, pal=MIES_G)
    K['pudaP'] = brzusiec(P, [(11.4, 10.6), (11.3, 14), (10.9, 19), (10.4, 26)], [.35, 1.05, 1.45, 1.5], T, sc=(.10, 0), n=30)
    K['przyw'] = mies(P, [(1.75, 16.2), (2.8, 19.8), (4.0, 25.8)], [(2.7, 15.8), (5.2, 20.2), (7.6, 25.8)], T, sc=(.08, 0), n=36, pasma=3, zaok=7, cien=(5, 7, 6, .34))
    brzusiec(P, [(13.6, 12.5), (13.4, 17), (13.0, 21), (12.7, 27)], [.8, 1.5, 1.75, 1.7], T, n=26, pal=MIES_G)                                                     # m. obszerny boczny
    mies(P, [(13.5, 2.6), (13.2, 5.5), (13.0, 9), (13.6, 13.5)], [(14.75, 3.6), (15.2, 6), (15.3, 10), (15.0, 13.5)], T, n=26, zaok=7, pal=MIES_G)                    # m. pośladkowy średni
    K['napin'] = mies(P, [(12.2, 7.6), (12.5, 12), (12.75, 16.5), (13.1, 20.8)], [(13.5, 6.2), (14.75, 10), (14.75, 15.5), (14.3, 20.8)], T, sc=(.04, 0), n=32, pasma=3, zaok=8)
    ps = gt(T, szereg([(13.7, 16), (13.7, 19), (13.6, 22), (13.45, 27)], [1.05, .85, .72, .7], .1))
    P.bryla(ps, POWIEZ, r=13, wyp=.7, wlokna=smugi(ps, 91, 200, 60), w_moc=1., kontur=1., wtop=(pol(T, [(12, 14), (13, 19.2), (13.5, 18.6), (14, 19.4), (15.5, 18.8), (15.5, 14)]), 7))      # pasmo biodrowo-piszczelowe
    K['kraw'] = mies(P, [(11.85, 7.9), (10.7, 13), (8.6, 18.8), (5.6, 25.8)], [(12.7, 8.2), (12.5, 13), (10.7, 19), (8.0, 25.8)], T, sc=(.04, 0), n=34, pasma=3, zaok=8, cien=(5, 8, 7, .36))
    # ---- okno w ścianie brzucha: dół biodrowy
    okno = pol(T, [(3.2, 1), (12.2, 1), (13.6, 4), (12.2, 7.6)]+WIEZ[1:]+[(2.8, 12), (3.0, 6)])
    P.bryla(okno, ('#6b3b36', '#a77568', '#cda294', '#4f2925'), r=24, wyp=.25, kontur=1.2, plamy=1.)
    K['biodrowy'] = wachlarz(P, okno.intersection(pol(T, [(7.2, 0), (14.5, 0), (14.5, 8), (11.8, 9.5), (9.0, 13.5), (7.6, 13), (7.7, 9)])), m(T, [(7.4, 1), (10.5, 1.5), (13.4, 3), (12.6, 7.4)]), m(T, [(8.2, 12.6), (8.7, 12.4), (9.3, 11.9), (10.2, 11)]), n=520, paleta=MIES_G, r=30)
    K['ledzw'] = mies(P, [(4.4, 0), (5.2, 4), (6.2, 8.2), (7.2, 13.2)], [(7.6, 0), (8.4, 4), (8.9, 8.2), (8.9, 13.0)], T, n=44, pasma=3, zaok=4, cien=(4, 6, 6, .34))
    nerw(P, [(8.6, 3.2), (8.95, 7), (8.85, 10.6), (8.75, 13.2), (8.9, 14.6)], .24, T)
    for q, r in (([(8.85, 14.0), (9.4, 15.6), (9.9, 17.6)], [.11, .11, .03]), ([(8.8, 14.2), (8.75, 16), (8.5, 18.2), (7.9, 21.4)], [.12, .12, .11, .04]), ([(8.8, 14.2), (9.05, 16), (9.3, 18.0)], [.1, .1, .03])): nerw(P, q, r, T)
    P.bryla(okno.difference(pol(T, [(0, 8.4), (15, 8.4), (15, 30), (0, 30)])), ('#5a2f2a', '#5a2f2a', '#5a2f2a', '#5a2f2a'), r=20, wyp=.1, kontur=0, op=.35, wtop=(pol(T, [(0, 5.0), (15, 5.0), (15, 30), (0, 30)]), 18))
    # nasieniowód: od pierścienia głębokiego nad początkiem t. nabrzusznej dolnej do miednicy
    K['nas'] = sciegno(P, [(8.0, 11.0), (7.5, 9.8), (6.4, 9.35), (5.3, 9.95), (4.3, 11.6), (3.3, 13.8)], .135, T, pal=('#b0a184', '#efe6cf', '#fffdf4', '#7d6d4f'), cien=(3, 4, 4, .38), w=.2)
    # ---- blaszka tylna pochewki (do kresy łukowatej) i powięź poprzeczna
    brz_ = [(5.75, -8), (5.8, -2), (5.65, 2), (5.2, 4.8), (4.55, 7.0), (4.05, 9.2), (3.75, 11.4), (3.5, 13.4), (3.3, 14.9)]
    pw = pol(T, [(-3, -8)]+krzywa(brz_, .1)+[(-3, 15.3)]); K['powiez'] = pw
    P.bryla(pw, ('#b3816f', '#e2bda9', '#f7dfd0', '#86564a'), r=30, wyp=.35, kontur=1.3, cien=(5, 8, 8, .4), wlokna=smugi(pw, 8, 900, 60), w_moc=.55, plamy=1.2)
    bt = pol(T, [(-3, -8)]+[p for p in krzywa(brz_, .1) if p[1] < 5.0]+krzywa([(4.9, 5.3), (3.4, 6.1), (1.8, 6.35), (.3, 6.0), (-3, 5.6)], .1)); K['blaszka'] = bt
    P.bryla(bt, POWIEZ, r=16, wyp=.45, kontur=1.3, cien=(3, 5, 5, .32), wlokna=smugi(bt, 2, 1900, 60), w_moc=1., plamy=.9)
    P.bryla(gt(T, szereg(brz_, [.1, .12, .1, .13, .1, .12, .1, .12, .08], .1)), POWIEZ, r=3, wyp=.8, kontur=1., cien=(2, 3, 3, .3))
    # przyczep m. prostego brzucha (odcięty) i kresa biała z pępkiem
    P.bryla(pol(T, [(-.35, -8), (.35, -8), (.33, 0), (.22, 9), (.15, 15), (-.15, 15), (-.22, 9), (-.33, 0)]), SCIEG, r=7, wyp=.8, kontur=1.1, cien=(3, 4, 5, .32), wlokna=smugi(pol(T, [(-.4, -8), (.4, -8), (.4, 15), (-.4, 15)]), 90, 200, 50), w_moc=.7)
    P.plama(gt(T, Point(0, 0).buffer(.6)), '#cbb48c', .35, 8); rnd = random.Random(4)
    for a in np.linspace(0, 6.28, 19)[:-1]:
        a += rnd.uniform(-.1, .1); l = rnd.uniform(.7, 1.1); P.kreska([T((.3*math.cos(a), .28*math.sin(a))), T((l*.75*math.cos(a+.12), l*math.sin(a+.12)))], '#8f7a58', 1.4, .2)
    P.dolek(gt(T, cm([(-.38, -.06), (-.05, -.3), (.36, -.16), (.38, .14), (.02, .3), (-.3, .2)])), .5, 4)
    K['kikut'] = mies(P, [(.35, 12.9), (.32, 14.2), (.3, 15.5)], [(3.35, 13.4), (3.0, 14.4), (2.55, 15.5)], T, sc=(0, .22), n=26, pasma=3, zaok=4, r=9, cien=(4, 6, 6, .36), obj=.12)
    przeciecie(P, m(T, [(.33, 12.95), (1.1, 12.8), (1.9, 13.05), (2.7, 13.1), (3.36, 13.45)]), .17*u)
    # ---- m. poprzeczny brzucha, skośny wewnętrzny i zewnętrzny – stopniowo odsłonięte
    dol = krzywa([(5.35, 4.3), (7.2, 5.0), (9.2, 5.9), (11.0, 6.7), (12.3, 7.0)], .1)
    gp = pol(T, [(5.78, -8), (5.82, -2), (5.66, 2)]+dol+[(13.6, 5), (14, 1), (13, -2), (13, -8)]).intersection(ok.union(okno)); K['poprz'] = gp
    wl = []; rnd = random.Random(3)
    for _ in range(1500):
        y = rnd.uniform(-7, 7); a = rnd.uniform(5.6, 13); b = a+rnd.uniform(.8, 2.6); f = lambda x: y+.02*(x-6)*max(0, y+2)*1.1-.02*max(0, x-6)**1.5; wl.append(m(T, [(a, f(a)), ((a+b)/2, f((a+b)/2)), (b, f(b))]))
    P.bryla(gp, MIES, r=24, wyp=.5, wlokna=wl, w_moc=1., kontur=1.2, cien=(4, 8, 8, .42), plamy=.9)
    P.bryla(gp, ROZC, r=24, wyp=.45, wlokna=wl, w_moc=.9, kontur=1.1, wtop=(pol(T, [(7.0, -8), (7.3, -5), (6.9, -3.6), (7.3, -2), (7.0, -.4), (7.4, 1), (7.1, 2.4), (7.7, 3.6), (8.0, 8), (16, 8), (16, -8)]), 4))
    przeciecie(P, m(T, [dol[0]]+dol[8::12]+[dol[-1]]), .16*u, cien=(3, 5, 5, .4))
    kosc(P, unary_union([szereg(GRZEBIEN, [.2, .36, .5, .52, .45, .42, .38], .1), cm([(12.6, 6.7), (12.75, 7.5), (12.35, 8.35), (11.75, 8.3), (11.6, 7.6), (12.0, 6.9)])]), T, 13); K['grzebien'] = gt(T, szereg(GRZEBIEN, .4, .1))
    K['skosw'] = wachlarz(P, pol(T, krzywa([(9.6, -8), (10.2, -4), (10.7, -1), (11.6, 2.0), (12.6, 4.6), (12.75, 6.6)], .1)+[(13.3, 5.7), (13.9, 4.2), (14.3, 2.6), (14.7, 1.2), (13.6, -.4), (12.6, -2.4), (13, -8)]).intersection(ok), m(T, [(9.4, -9), (10.4, -4), (11.0, 0), (12.4, 4.6)]), m(T, [(12.6, -5), (13.2, -1), (14.2, 1.6), (13.2, 6)]), n=420, paleta=MIES, r=18, cien=(-5, 5, 6, .42))
    przeciecie(P, m(T, [(9.6, -8), (10.2, -4), (10.7, -1), (11.6, 2.0), (12.6, 4.6), (12.7, 6.4)]), .13*u)
    K['skosz'] = wachlarz(P, pol(T, krzywa([(11.0, -8), (11.4, -5), (11.75, -2), (12.5, .4), (13.3, 1.6)], .1)+[(14.1, 2.3), (14.8, 1.6), (13.6, -.4), (12.6, -2.4), (13, -8)]).intersection(ok), m(T, [(13.2, -9), (13.2, -5), (13.4, -1)]), m(T, [(10.4, -4), (11.2, -1), (12.8, 2)]), n=260, paleta=MIES, r=15, cien=(-5, 5, 6, .42))
    przeciecie(P, m(T, [(11.0, -8), (11.4, -5), (11.75, -2), (12.5, .4), (13.2, 1.5)]), .13*u)
    # ---- więzadła: pachwinowe, rozstępowe (łonowo-pachwinowe), łuk biodrowo-łonowy
    sciegno(P, [(8.25, 11.9), (8.2, 12.9), (7.85, 13.9)], [.14, .15, .03], T)
    P.bryla(gt(T, cm([(2.8, 15.4), (3.9, 14.55), (4.8, 14.05), (4.75, 14.5), (4.2, 15.0), (3.2, 15.6)])), SCIEG, r=5, kontur=1., cien=(2, 3, 3, .3))
    K['wiez'] = sciegno(P, WIEZ, [.18, .24, .27, .29, .28, .2], T, cien=(3, 6, 5, .42))
    # powrózek nasienny
    po = [(8.05, 10.95), (7.3, 11.65), (5.9, 12.75), (4.4, 13.85), (3.1, 14.95), (2.35, 16.4), (2.0, 18.4), (1.85, 20.2)]
    K['powr'] = gt(T, szereg(po, [.3, .34, .36, .37, .38, .4, .42, .42], .1)); zanik = pol(T, [(0, 19.1), (5, 19.1), (5, 24), (0, 24)])
    lin = []
    c = krzywa(po, .2)
    for w in np.linspace(-.3, .3, 11):
        lin.append(m(T, [(x+w*.62, y+w*.78) for x, y in c]))
    P.bryla(K['powr'], ('#a06a52', '#dcab8f', '#f8dcc6', '#784a38'), r=15, wyp=1., wlokna=lin, w_moc=1., kontur=1.4, cien=(3, 4, 4, .2), plamy=.8, wtop=(zanik, 9))
    P.dolek(gt(T, affinity.rotate(affinity.scale(Point(8.05, 10.95).buffer(1), .2, .36), 40)), .45, 3)
    P.wygas(dol=70); zniknij(P, box(200, -80, 392, 1200), 13)
    # ================================================= UJĘCIE 2 – warstwa podskórna
    v = V.u; sy = tulow(P, V, .6)
    ok = gladko(pol(V, [(-3, -8), (12.0, -8), (11.9, -4.5), (12.3, -2.4), (13.1, -.4), (14.1, 1.4), (14.4, 5), (14.6, 9), (14.7, 13), (14.7, 18), (14.4, 26), (3.4, 26), (2.7, 22.6), (2.2, 20.4), (2.3, 19.5), (1.7, 20.0), (-3, 20)]), 4)
    P.bryla(ok.buffer(6), TLUSZCZ2, r=6, wyp=.8, faktura=1.2, ziarno=3.5, kontur=.9)
    gora = ok.intersection(pol(V, [(-3, -9), (15, -9), (15, 5), (12.0, 7.7)]+WIEZ[1:]+[(1.6, 17.5), (-3, 17.5)]))
    wl = []; rnd = random.Random(5)
    for _ in range(1300):
        x, y, l = rnd.uniform(-1, 14), rnd.uniform(-7, 16), rnd.uniform(.8, 2.4); wl.append(m(V, [(x, y), (x-l*.4, y+l*.33), (x-l*.8, y+l*.62)]))
    P.bryla(gora, ROZC, r=20, wyp=.5, wlokna=wl, w_moc=.7, kontur=1.1, plamy=.8)
    P.bryla(gora, MIES, r=20, wyp=.5, wlokna=wl, w_moc=.95, kontur=1.1, plamy=.8, wtop=(pol(V, krzywa([(8.2, -9), (8.0, -5), (8.3, -1), (8.9, 2.4), (10.4, 5.0), (12.3, 6.7)], .1)+[(16, 7), (16, 30), (-5, 30), (-5, -9)]), 2.2))
    P.kreska(m(V, [(5.9, -7), (6.0, -2), (5.6, 4), (4.4, 10), (2.9, 14.8)]), '#8a6c54', 3, .5); P.kreska(m(V, [(0, 1), (0, 8), (0, 15)]), '#8a6c54', 2.4, .55); P.kreska(m(V, [(0, -6), (0, -.8)]), '#8a6c54', 2.4, .5)
    P.dolek(gt(V, cm([(-.5, -.1), (0, -.6), (.55, -.05), (.1, .45), (-.4, .35)])), .6, 4)
    # powięź szeroka z rozworem odpiszczelowym
    ud = ok.intersection(pol(V, WIEZ+[(2.2, 16.4), (1.7, 17.4), (1.6, 27), (16, 27), (16, 5), (13, 6)]))
    P.bryla(ud, POWIEZ, r=22, wyp=.55, wlokna=smugi(ud, 84, 700, 40), w_moc=.7, kontur=1.1, plamy=.9, cien=(0, 2, 3, .2))
    for q in ([(12.2, 8.4), (11.0, 13), (8.8, 18.8), (6.2, 25)], [(4.2, 16.6), (5.4, 20), (6.6, 23.5)]): P.kreska(m(V, q), '#7a5a48', 7, .10)
    roz = [(7.9, 13.6), (8.35, 14.6), (8.25, 16.0), (7.5, 17.1), (6.3, 17.3), (5.5, 16.4), (5.35, 15.0), (5.9, 13.9), (6.9, 13.3)]
    K['rozwor'] = gt(V, cm(roz)); P.bryla(K['rozwor'], ('#a9804c', '#dcb887', '#f0d8b0', '#7a5630'), r=12, wyp=.3, faktura=1., ziarno=4, kontur=1.); P.dolek(K['rozwor'], .5, 4)
    K['fascia'] = ud.difference(K['rozwor'])
    P.bryla(gt(V, szereg([(6.9, 13.15), (7.95, 13.5), (8.5, 14.6), (8.35, 16.1), (7.6, 17.3), (6.4, 17.55)], [.08, .16, .2, .2, .17, .08], .1)), SCIEG, r=3, wyp=.9, kontur=1., cien=(2, 3, 3, .35))    # brzeg sierpowaty
    K['Vwiez'] = sciegno(P, WIEZ, [.2, .24, .25, .25, .24, .2], V, op=.95, cien=(1, 2, 2, .25))
    # powrózek przy pierścieniu pachwinowym powierzchownym + podbrzusze i korzeń prącia, moszna (skóra)
    pr = gt(V, szereg([(3.2, 14.0), (2.5, 15.6), (2.1, 17.2)], [.32, .42, .45], .1)); P.bryla(pr, ('#a06a52', '#dcab8f', '#f8dcc6', '#784a38'), r=8, wyp=.9, kontur=1.1, cien=(2, 3, 3, .3)); K['Vpowr'] = pr
    # węzły chłonne pachwinowe powierzchowne
    for x, y, a, b_, k in ((9.6, 11.9, .62, .34, -42), (8.4, 13.0, .5, .3, -40), (10.8, 10.6, .5, .3, -48), (5.9, 18.8, .34, .6, 8), (7.0, 19.6, .3, .55, -6), (5.2, 14.7, .5, .3, -30)):
        P.bryla(gt(V, affinity.rotate(affinity.scale(Point(x, y).buffer(1), a, b_), k)), ('#87804f', '#c9c08c', '#f0e9c4', '#5f5932'), r=6, wyp=.9, kontur=1., cien=(1.5, 2, 2, .3))
    gm = pol(V, krzywa([(-3, 16.9), (0, 16.7), (1.7, 16.9), (2.6, 17.6), (3.05, 19.4), (3.0, 21.6), (2.2, 23.2), (.6, 23.9), (-3, 23.9)], .1)); P.bryla(gm, SKORA3, r=22, wyp=.7, plamy=.8, faktura=.6, ziarno=4, kontur=1.2, wtop=(pol(V, [(-3, 15), (4, 15), (4, 18.2), (-3, 17.4)]), 9)); K['moszna'] = gm
    zniknij(P, pol(V, [(-6, 23.4), (18, 23.4), (18, 30), (-6, 30)]), 11); zniknij(P, box(-60, -60, 27, 720), 10)
    P.zapisz('pachwina')

def naczynia():
    B = Tablica('pachwina', 'Pachwina i przednia ściana brzucha', H, 'kd', 'regio inguinalis', 'strona lewa od przodu')
    B.widok('gleb', 'Warstwa głęboka', 370, 0, 630, H, 'lewa strona ciała od\xa0przodu; m. prosty brzucha usunięty', (372, 1010, 'p'))
    B.widok('pow', 'Warstwa podskórna', 0, 0, 400, 665, 'ta sama lewa pachwina, skóra zdjęta', (40, 676, 'l'))
    N = B.naczynie; W = dict(w='gleb'); t = lambda *q: m(T, q)
    wsp = N('t-biodrowa-wspolna', t((1.1, 2.0), (2.5, 3.5), (4.0, 5.0)), (12.5, 11.5), z=4, g=1, tlo=True, koniec='laczy', poczatek='laczy', pod=K['powiez'], **W)
    N('t-biodrowa-wewnetrzna', t((4.0, 5.0), (4.05, 7), (3.7, 9.2)), (9, 7.5), od=wsp, z=4, g=1, tlo=True, koniec='laczy', pod=K['powiez'], **W)
    bz = N('t-biodrowa-zewnetrzna', t((3.95, 4.95), (5.4, 6.6), (6.7, 8.9), (7.45, 11.0), (7.65, 12.5)), (11.5, 10.8), od=wsp, z=4, klin=False, koniec='laczy', pod=[K['powiez'], K['poprz'], K['nas'], K['powr'], K['wiez']], **W)
    ud = N('t-udowa', t((7.65, 12.4), (7.62, 14.5), (7.35, 17.5), (6.9, 20.5), (6.5, 22.9)), (10.8, 10), od=bz, z=4, klin=False, koniec='przeciety', pod=[K['wiez'], K['kraw']], **W)
    nd = N('t-nabrzuszna-dolna', t((7.3, 10.55), (6.55, 10.35), (5.4, 9.1), (4.5, 7.2), (3.95, 5.0), (3.6, 2.2), (3.5, -.6), (3.25, -3.2)), (6.0, 2.8), od=bz, z=4, kret=1.0, koniec='laczy', **W)
    ng = N('t-nabrzuszna-gorna', t((2.9, -5.5), (3.35, -4.6), (3.3, -3.9), (3.24, -3.1)), (4.0, 2.8), do=nd, z=4, tlo=True, poczatek='przeciety', kret=.4, **W)
    for q in ([(3.75, 3.6), (2.7, 2.9), (1.9, 1.6), (1.5, .2)], [(3.55, 1.4), (4.4, .2), (4.7, -1.6)], [(4.35, 6.7), (3.3, 7.6), (2.2, 7.7), (1.2, 8.3)], [(3.5, -1.2), (2.4, -2.0), (1.7, -3.4)], [(3.9, 4.6), (4.6, 3.4), (4.9, 2.1)]):
        N('t-nabrzuszna-dolna', t(*q), (2.6, 1.), od=nd, z=4, p=2, kret=1., **W)
    lo = N('t-nabrzuszna-dolna--g-lonowa', t((6.7, 10.42), (6.1, 11.4), (5.2, 12.35), (4.0, 13.35), (2.6, 14.35), (1.2, 15.2), (.55, 16.4)), (2.9, 1.5), od=nd, z=4, pod=[K['lonowa'], K['kikut'], K['powr']], **W)
    zs = N('t-nabrzuszna-dolna--g-lonowa', t((5.0, 12.5), (4.95, 13.4), (4.8, 14.6), (4.5, 15.7)), (2.2, 1.6), od=lo, z=4, p=2, pod=[K['lonowa'], K['powr'], K['wiez'], K['grzeb']], koniec='laczy', **W)
    dz = N('t-dzwigacza-jadra', t((6.95, 10.45), (7.2, 11.0), (6.9, 11.85), (5.8, 12.8), (4.3, 13.9), (3.05, 15.0), (2.35, 16.6), (2.05, 18.5), (1.95, 19.8)), (2.6, 1.4), od=nd, z=4, klin=False, kret=.8, **W)
    B.galazki(dz, 5, 15, .3, .95, r=1.1, p=2)
    go = N('t-okalajaca-biodro-gleboka', t((7.72, 11.75), (8.5, 11.05), (9.4, 10.2), (10.4, 9.05), (11.3, 7.85), (12.0, 6.95), (12.9, 5.6), (13.4, 3.9), (13.55, 2.2)), (4.8, 1.8), od=bz, z=4, pod=[K['powr'], K['wiez'], K['skosw'], K['grzebien']], **W)
    gw = N('t-okalajaca-biodro-gleboka', t((10.75, 8.6), (10.75, 7.4), (10.3, 5.4), (10.0, 3.2), (9.55, 1.0), (9.4, -1.4), (9.0, -3.4)), (3.6, 1.3), od=go, z=4, kret=1., **W)
    for q in ([(10.05, 3.6), (9.1, 2.6), (8.5, 1.2), (8.1, -.4)], [(9.5, .6), (10.1, -.6), (9.95, -2.2)], [(10.35, 5.6), (9.2, 4.9), (8.2, 4.2)]): N('t-okalajaca-biodro-gleboka', t(*q), (2.2, .9), od=gw, z=4, p=2, kret=.8, **W)
    for q in ([(9.0, 10.55), (8.7, 9.6), (9.0, 8.6)], [(9.9, 9.65), (9.7, 8.6), (9.3, 7.7)]): N('t-okalajaca-biodro-gleboka', t(*q), (1.9, .8), od=go, z=4, p=2, **W)
    # głęboka uda i przycięte gałęzie powierzchowne
    N('t-gleboka-uda', t((7.42, 16.9), (8.0, 18.2), (8.0, 20.4), (7.6, 22.4)), (8, 6.5), od=ud, z=3, g=1, tlo=True, koniec='laczy', pod=[K['kraw'], K['przyw']], **W)
    N('t-nabrzuszna-powierzchowna', t((7.65, 13.2), (7.75, 12.75), (8.1, 12.2)), (3., 2.5), od=ud, z=4, koniec='przeciety', **W)
    N('t-okalajaca-biodro-powierzchowna', t((7.65, 13.8), (8.5, 13.55), (9.5, 12.7)), (3., 2.5), od=ud, z=4, koniec='przeciety', **W)
    N('tt-sromowe-zewnetrzne', t((7.62, 14.3), (6.6, 14.35), (5.6, 14.85)), (3.1, 2.6), od=ud, z=4, koniec='przeciety', **W)
    N('tt-sromowe-zewnetrzne', t((7.55, 15.6), (6.5, 15.85), (5.4, 16.5)), (3.1, 2.6), od=ud, z=4, koniec='przeciety', **W)
    # ================= warstwa podskórna
    W = dict(w='pow'); t = lambda *q: m(V, q)
    u2 = N('t-udowa', t((7.65, 12.4), (7.62, 14.5), (7.35, 17.5), (6.9, 20.5), (6.6, 22.7)), (6.6, 6.2), z=3, tlo=True, poczatek='laczy', koniec='laczy', pod=[K['fascia'], K['Vwiez']], **W)
    b2 = N('t-biodrowa-zewnetrzna', t((3.95, 4.95), (5.4, 6.6), (6.7, 8.9), (7.45, 11.0), (7.65, 12.5)), (7, 6.6), do=u2, z=3, tlo=True, poczatek='laczy', koniec='laczy', zakryte=[(0, 1)], **W)
    ns = N('t-nabrzuszna-powierzchowna', t((7.63, 13.95), (7.35, 13.2), (7.2, 11.9), (6.8, 9.4), (6.1, 6.4), (5.0, 3.6), (3.6, 1.6), (2.2, .6)), (3.0, 1.2), od=u2, z=3, kret=1.2, **W)
    for q in ([(7.0, 10.5), (7.9, 8.8), (8.2, 7.0), (7.9, 5.2)], [(6.5, 8.0), (5.4, 7.0), (4.3, 6.6)], [(5.6, 4.8), (5.8, 3.0), (5.4, 1.2)]): N('t-nabrzuszna-powierzchowna', t(*q), (1.8, .8), od=ns, z=3, p=2, kret=1., **W)
    ob = N('t-okalajaca-biodro-powierzchowna', t((7.63, 14.5), (8.3, 14.0), (9.3, 13.0), (10.6, 11.4), (11.6, 9.8), (12.2, 8.3)), (2.9, 1.1), od=u2, z=3, kret=1., **W)
    for q in ([(10.0, 12.15), (9.9, 11.1), (9.5, 10.2)], [(11.2, 10.5), (12.2, 10.2), (13.2, 9.4)], [(9.1, 13.2), (10.0, 13.6), (10.6, 14.6)]): N('t-okalajaca-biodro-powierzchowna', t(*q), (1.7, .8), od=ob, z=3, p=2, kret=.8, **W)
    sg = N('tt-sromowe-zewnetrzne', t((7.6, 15.0), (6.7, 14.8), (5.5, 14.95), (4.4, 15.2), (3.3, 15.35)), (2.9, 2.0), od=u2, z=3, kret=.7, koniec='laczy', **W)
    N('tt-sromowe-zewnetrzne', t((3.7, 15.27), (2.9, 14.6), (1.9, 14.4), (.9, 14.7)), (1.9, .9), od=sg, z=3, kret=.7, **W)
    N('tt-sromowe-zewnetrzne', t((3.45, 15.33), (2.7, 16.2), (1.9, 17.6), (1.6, 19.2)), (1.9, .9), od=sg, z=3, kret=.7, **W)
    sd = N('tt-sromowe-zewnetrzne', t((7.45, 16.3), (6.5, 16.3), (5.2, 16.9), (3.9, 18.0), (2.7, 19.4), (2.1, 21.2)), (2.9, 1.1), od=u2, z=3, kret=.8, **W)
    N('tt-sromowe-zewnetrzne', t((3.3, 18.7), (2.2, 18.9), (1.2, 20.2)), (1.7, .8), od=sd, z=3, p=2, kret=.7, **W)
    # ================= podpisy
    p = B.podpis; ID = 'gleb'
    p('t-nabrzuszna-dolna', T((2.6, 3.9))[0]-60, 338, 'p', T((3.75, 3.6)), w=ID) if 0 else p('t-nabrzuszna-dolna', 985, 250, 'l', T((3.7, 3.0)), w=ID) if 0 else p('t-nabrzuszna-dolna', 560, 470, 'p', T((4.45, 7.1)), w=ID)
    p('t-biodrowa-zewnetrzna', 990, 560, 'l', T((6.9, 9.3)), w=ID)
    p('t-okalajaca-biodro-gleboka', 990, 445, 'l', T((10.9, 8.4)), w=ID)
    p('t-nabrzuszna-dolna--g-lonowa', 372, 760, 'p', T((2.9, 14.15)), w=ID)
    p('t-dzwigacza-jadra', 372, 850, 'p', T((2.1, 18.0)), w=ID)
    p('t-nabrzuszna-gorna', 640, 30, 'l', T((3.1, -5.0)), w=ID)
    p('t-udowa', 990, 900, 'l', T((7.0, 19.8)), w=ID)
    p('t-okalajaca-biodro-powierzchowna', 990, 660, 'l', T((9.2, 13.0)), p=2, w=ID)
    p('t-nabrzuszna-powierzchowna', 990, 610, 'l', T((8.0, 12.4)), p=2, w=ID)
    p('tt-sromowe-zewnetrzne', 372, 930, 'p', T((5.6, 16.4)), p=2, w=ID)
    p('t-gleboka-uda', 990, 840, 'l', T((8.05, 19.4)), p=2, w=ID)
    ID = 'pow'
    p('t-nabrzuszna-powierzchowna', 30, 235, 'p', V((5.0, 3.6)), w=ID)
    p('t-okalajaca-biodro-powierzchowna', 30, 330, 'p', V((10.4, 11.7)), w=ID)
    p('tt-sromowe-zewnetrzne', 30, 520, 'p', V((3.4, 18.6)), w=ID)
    p('t-udowa', 30, 610, 'p', V((7.4, 17)), p=2, w=ID)
    b = B.napis_tla; q = lambda *a, **k: (T if k.get('U') is None else V)(a)
    def nt(n, x, y, la, U=T, p=2, k='s'): X, Y = U((x, y)); b(n, X, Y, k, la=la, p=p)
    nt('więzadło pachwinowe', 9.9, 10.35, 'lig. inguinale'); nt('m. poprzeczny brzucha', 8.2, -4.6, 'm. transversus abdominis'); nt('tylna blaszka pochewki m. prostego', 2.6, -1.6, 'lamina posterior vaginae m. recti abdominis')
    nt('powięź poprzeczna', 2.2, 10.2, 'fascia transversalis'); nt('kresa łukowata', 2.0, 6.4, 'linea arcuata', p=3); nt('powrózek nasienny', 2.3, 17.4, 'funiculus spermaticus'); nt('nasieniowód', 5.6, 9.75, 'ductus deferens', p=3)
    nt('m. krawiecki', 10.9, 15.4, 'm. sartorius'); nt('m. przywodzący długi', 3.7, 20.4, 'm. adductor longus'); nt('m. grzebieniowy', 5.6, 17.6, 'm. pectineus', p=3); nt('m. lędźwiowo-udowy', 8.0, 7.4, 'm. iliopsoas'); nt('n. udowy', 8.85, 13.9, 'n. femoralis', p=3)
    nt('kolec biodrowy przedni górny', 12.2, 7.7, 'spina iliaca anterior superior'); nt('kość łonowa', .9, 17.0, 'os pubis'); nt('m. skośny wewnętrzny brzucha', 11.7, .2, 'm. obliquus internus abdominis', p=3); nt('m. skośny zewnętrzny brzucha', 12.4, -3.2, 'm. obliquus externus abdominis', p=3); nt('pępek', 0, 1.3, 'umbilicus')
    nt('rozwór odpiszczelowy', 6.7, 17.0, 'hiatus saphenus', V); nt('powięź szeroka', 11.4, 17.6, 'fascia lata', V); nt('m. skośny zewnętrzny brzucha', 10.4, -1.5, 'm. obliquus externus abdominis', V); nt('węzły chłonne pachwinowe', 9.6, 12.0, 'nodi lymphatici inguinales superficiales', V, 3); nt('moszna', 1.2, 21.0, 'scrotum', V, 2)
    B.przejscie('miednica-meska', 't-biodrowa-wspolna', 410, 318, 'l', 'Miednica'); B.przejscie('udo', 't-udowa', T((6.5, 0))[0], 1074, 'd', 'Udo'); B.przejscie('klatka-przod', 't-nabrzuszna-gorna', 405, 22, 'g', 'Klatka piersiowa')
    return B

if __name__ == '__main__':
    podklad(); naczynia().zapisz()
