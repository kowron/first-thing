#!/usr/bin/env python3
"""Tablica 7 „jezyk-gardlo”: język i boczna ściana gardła z lewej strony po usunięciu lewej połowy żuchwy. Fakty: Bochenek t. V, s. 287–290, 292 (ryc. 162)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T2_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 970; U = Uklad(6.8, -125, 1); K = {}
u = U.l; k_ = lambda pts, s_=.8: ksztalt(pts, s_)
SLUZ = ('#b0625c', '#e0a096', '#f8d3c8', '#83403c')        # błona śluzowa
BL = ('#8f4f48', '#d09a8f', '#f3d0c4', '#6b332f')          # mięśnie tła – jaśniejsze, żeby tętnice wyszły naprzód
GABKA = ('#b98f63', '#e7cfa0', '#f6e6c4', '#94703f')

def przekroj_kostny(P, g, w=1.5):
    kosc(P, U, g, 1.2, cien=(3, 5, 5, .3))
    P.bryla(U.g(g.buffer(-w)), GABKA, r=5, wyp=.4, faktura=3.4, ziarno=4.4, kontur=.9, konturop=.5)

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA); f = U.f; M = lambda *a, **k: miesien(P, U, *a, **k)
    CIEM = ('#7a3d39', '#b9776b', '#e2ab9c', '#592724')
    sk = U.g(skora_glowy()); P.cien(sk, 9, 14, 18, .22); P.bryla(sk, 'skora', r=60, wyp=.42, plamy=.6, faktura=.06, ziarno=3, kontur=1.8)
    P.plama(sk.buffer(-34), '#e4b8a2', .36, 20)
    # ===== kark i podstawa czaszki
    M([(20, 160), (17, 110), (17, 70), (24, 30)], [(60, 160), (52, 110), (50, 70), (56, 24)], n=60, r=13, paleta=CIEM)
    kosc(P, U, k_(hd(*PUSZKA), 1.5), 16, faktura=.25, ziarno=20, wyp=.8)
    kregoslup(P, U, 1, 8, K)
    M([(-6, 30), (-12, 62), (-13.5, 96), (-13, 126), (-8, 160)], [(0, 32), (-4.5, 62), (-7, 96), (-6, 126), (1, 160)], (.03, .03), n=30, r=3)          # długi głowy
    kosc(P, U, k_(hd(*SUTEK), 1), 7, faktura=.4, cien=None, wtop=(U.g(k_(hd((-10, -16), (34, -16), (34, 9), (20, 11), (2, 9), (-10, 6)), 1)), 3.2*U.s))
    # ===== jama ustna i nosowa w przekroju: śluzówka, podniebienie, warga górna
    nos = k_(hd((-101, 2), (-70, -8), (-40, 0), (-38, 24), (-47, 27), (-72, 26), (-92, 30), (-100, 20)), 1); P.bryla(U.g(nos), SLUZ, r=8*U.s, op=.55, kontur=0, wyp=.5)
    jama = k_(hd((-95, 44), (-88, 33), (-74, 27), (-46, 28), (-30, 32), (-28, 60), (-38, 76), (-62, 80), (-80, 70), (-90, 57)), 1); P.bryla(U.g(jama), ('#8c4a45', '#bd766d', '#dba096', '#6b3431'), r=6*U.s, kontur=.8, wyp=.7)
    M([(-36, 3), (-33, 12), (-31, 19)], [(-16, 6), (-20, 13), (-27, 20)], n=20, r=4, paleta=CIEM)                                   # dźwigacz podniebienia
    pt = k_(hd((-48, -4), (-40, -4), (-37, 10), (-37, 24), (-40, 33), (-43, 34), (-44.5, 26), (-47, 14)), .8); kosc(P, U, pt, 2.6)      # wyrostek skrzydłowaty z haczykiem
    pg = k_(hd((-99, 22), (-92, 20), (-78, 21), (-60, 20.5), (-46, 21), (-44.5, 24.5), (-47, 27.4), (-60, 26.6), (-74, 27), (-84, 30.5), (-89, 38), (-93, 42), (-96.5, 40), (-94, 31)), .6); przekroj_kostny(P, pg, 1.3)
    P.bryla(U.g(k_(hd((-46.5, 27.6), (-60, 27), (-74, 27.6), (-83, 31.2), (-88, 38.6), (-86, 41), (-81, 34), (-73, 30), (-60, 29.2), (-46, 30), (-40, 30.6), (-40, 28)), .5)), SLUZ, r=1.4*U.s, kontur=1)
    zg = k_(hd((-96, 34), (-92.4, 35), (-91.6, 41), (-95, 48.5), (-98, 53), (-99.4, 52), (-98.6, 42)), .4); P.bryla(U.g(zg), ('#b9ae94', '#f3ecdc', '#fffef9', '#75674a'), r=1.8*U.s, kontur=1.3, cien=(2, 3, 3, .25))
    wg = k_(hd((-107.4, 25), (-106.6, 30), (-111, 37.5), (-110.5, 41.5), (-106, 44.4), (-101.6, 43), (-100.4, 37), (-98.6, 30), (-100, 24)), .5)
    P.bryla(U.g(wg), SLUZ, r=2.5*U.s, kontur=1.3); P.bryla(U.g(k_(hd((-105.4, 27), (-104.4, 32), (-107.4, 38), (-105, 41), (-103, 37), (-101.6, 28)), .5)), CIE, r=1.6*U.s, faktura=1.6, ziarno=5, kontur=.6, konturop=.4)
    # ===== spojenie żuchwy (przekrój), siekacz, warga dolna i bródka
    wd = k_(hd((-106, 45), (-109.5, 48), (-109, 53), (-102.6, 59), (-101.6, 65), (-104, 74), (-102.6, 86), (-95.6, 96.6), (-85, 101.6), (-79, 98), (-86, 93), (-90, 86), (-87.6, 74), (-91.6, 62), (-96, 55), (-99.6, 50), (-101.6, 46)), .6)
    P.bryla(U.g(wd), ('#c08a76', '#ecc0ad', '#fbe2d6', '#8a5648'), r=4*U.s, kontur=1.2); P.bryla(U.g(k_(hd((-105.4, 48.4), (-105, 53), (-98, 61), (-97, 72), (-99, 84), (-94, 92), (-93, 84), (-92.4, 74), (-94.6, 63), (-99.6, 55), (-103, 49)), .5)), CIE, r=2*U.s, faktura=1.6, ziarno=5, kontur=.6, konturop=.4)
    zd = k_(hd((-93.6, 63), (-90, 62.6), (-90, 55), (-93.4, 48), (-96, 45.6), (-97, 47), (-95.6, 55)), .4); P.bryla(U.g(zd), ('#b9ae94', '#f3ecdc', '#fffef9', '#75674a'), r=1.8*U.s, kontur=1.3, cien=(2, 3, 3, .25))
    sp = k_(hd((-93.6, 57.4), (-89.4, 60), (-86, 57.6), (-81, 64), (-75.6, 75), (-73.6, 86), (-76.6, 93.4), (-82, 95), (-87.6, 90.6), (-89.4, 84), (-86.6, 74), (-90.6, 65)), .6)
    # ===== język: bródkowo-językowy (wachlarz), grzbiet z błoną śluzową
    JEZ = [(-91, 40), (-87, 33.5), (-77, 26.5), (-64, 22.6), (-51, 23.6), (-39.5, 28.6), (-31, 38), (-27.5, 51), (-29, 66), (-35, 78), (-42, 86), (-52, 88), (-62, 82), (-72, 77), (-80, 73), (-80, 66), (-79, 56), (-83, 48.5), (-89, 45)]
    j = k_(JEZ, 1)
    P.bryla(U.g(j), SLUZ, r=8*U.s, cien=(5, 8, 9, .4), kontur=1.6, faktura=.9, ziarno=5); K['jez'] = U.g(j)
    w0 = [(-85, 42), (-76, 32.5), (-64, 28), (-51, 28.6), (-41, 33.6), (-34.6, 42), (-31.6, 54), (-33, 67), (-38, 78), (-46, 85.6)]
    gg = Polygon(krzywa(w0+[(-60, 80), (-79.4, 74), (-78, 62), (-79, 50)], 1., True)).buffer(0)
    lk = krzywa(w0, 1.); rnd = random.Random(4); wl = []
    for i in range(110):
        q = lk[int(rnd.random()*(len(lk)-1))]; a0 = (-79, 73+rnd.uniform(-1.6, 1.2)); m = ((a0[0]+q[0])/2+(q[1]-a0[1])*.12, (a0[1]+q[1])/2+2); s0 = rnd.uniform(0, .5); wl.append([tuple(a0[z]*(1-t)**2+2*m[z]*t*(1-t)+q[z]*t*t for z in (0, 1)) for t in [s0+(1-s0)*v/8 for v in range(9)]])
    P.bryla(U.g(gg), BL, r=7*U.s, wlokna=[u(l) for l in wl], w_moc=.75, kontur=.9, konturop=.5); K['gg'] = U.g(gg)
    M([(-81, 38.6), (-70, 40), (-60, 45), (-50, 54), (-43, 66)], [(-83, 44.6), (-70.6, 46.4), (-62, 51), (-54, 60), (-47, 70)], n=26, r=2.6, paleta=BL)                      # podłużny dolny
    # bródkowo-gnykowy, żuchwowo-gnykowy (odcięty), brzusiec przedni dwubrzuścowego
    M([(-79, 73.6), (-66, 78), (-53, 87)], [(-79.6, 78), (-67, 84.6), (-54, 93)], (.05, .05), n=26, r=3)
    K['mh'] = M([(-81, 80), (-67, 86.4), (-53.6, 94)], [(-81, 85), (-67, 90.4), (-54, 97.6)], n=22, r=2.6, paleta=CIEM)
    przekroj_kostny(P, sp, 1.7)
    # ===== gardło: zwieracz górny z okienkiem na migdałek, środkowy, dolny; krtań
    zga = k_([(-41.5, 21), (-30, 19), (-18, 15.4), (-9.6, 14), (-9.4, 30), (-11.4, 50), (-13.4, 66), (-24, 64), (-34, 60), (-41, 56), (-41.4, 40)], 1)
    P.bryla(U.g(k_([(-41, 8), (-24, 4), (-9, 6), (-9.6, 18), (-30, 22), (-41, 24)], 1)), 'blona', r=5*U.s, kontur=1)                    # błona gardłowo-podstawna
    okn = k_([(-39, 34), (-36, 28), (-32, 27), (-29, 31), (-29.2, 38), (-32, 42.6), (-36.6, 41.4)], .6)
    P.bryla(U.g(okn.buffer(1)), ('#7d3b39', '#a85d57', '#c98279', '#5e2a28'), r=3*U.s, kontur=0)
    mig = k_([(-37.6, 35), (-35.4, 30), (-32.4, 29.2), (-30.2, 32), (-30.4, 37.4), (-32.6, 41), (-36, 40)], .5); P.bryla(U.g(mig), ('#b06a5f', '#e6aea0', '#fbdcd0', '#83463f'), r=3*U.s, faktura=2.2, ziarno=8, kontur=1.2, cien=(2, 3, 4, .4)); K['mig'] = U.g(mig)
    zg_ = zga.difference(okn); K['zwg'] = U.g(zg_); wl = [u([(-41.4+rnd.uniform(-.3, 1), y), (-26, y+rnd.uniform(-.6, .6)-(y-38)*-.05), (-10, 15+(y-21)*1.42)]) for y in [21+i*.42 for i in range(84)]]
    P.cien(U.g(zg_), 2, 4, 4, .45, w=U.g(okn)); P.bryla(U.g(zg_), BL, r=7*U.s, wlokna=wl, w_moc=.75, cien=(4, 6, 7, .3), kontur=1.3)
    M([(-42, 85), (-30, 82), (-20, 72), (-13, 58)], [(-38, 91), (-27, 93), (-18, 98), (-13, 108)], n=34, r=6, paleta=BL, cien=(4, 6, 6, .35))
    krtan(P, U, K); M([(-42, 95), (-44, 106), (-41, 122)], [(-26, 92), (-28, 104), (-29, 119)], (.03, .03), n=32, r=5, paleta=BL); gnyk(P, U); M([(-23, 104), (-17, 99), (-12.5, 86)], [(-25, 146), (-17, 149), (-11, 146)], (.05, 0), n=30, r=5, paleta=BL)
    tarczyca(P, U, K)
    K['tvp'] = M([(-38.6, 5), (-39.6, 14), (-41, 24)], [(-20, 9), (-29, 16), (-39.6, 26.6)], (.0, .10), n=26, r=4)                     # napinacz podniebienia
    # ===== wyrostek rylcowaty i jego mięśnie
    ry = rylec(P, U)
    K['rgar'] = M([(-6.6, 25), (-13, 40), (-21, 56), (-27, 70)], [(-3.6, 27), (-9, 43), (-17, 60), (-24, 73)], (.05, .05), n=22, r=2)          # rylcowo-gardłowy
    K['gj_g'] = M([(-56, 47), (-55, 54), (-54, 61)], [(-35, 48), (-33.6, 56), (-32.4, 63)], n=36, r=3, ciecie='k')
    K['rjez'] = M([(-13.4, 36), (-24, 41), (-36, 45.6), (-47, 45.4), (-60, 40), (-75, 32.6)], [(-15, 40.4), (-25, 48), (-37, 53.6), (-49, 52.6), (-62, 45.6), (-76, 36.4)], (.03, 0), n=40, r=3, wtop=(U.g(box(-90, 20, -70, 50)), 5*U.s), cien=(3, 5, 5, .25))   # rylcowo-językowy
    K['rgn'] = M([(-10, 39), (-13, 46), (-15.4, 51)], [(-7, 40.6), (-9.6, 48), (-12, 53)], n=12, r=1.6, ciecie='k')
    K['dwt'] = M([(8, 30), (3, 37), (-1, 43)], [(17, 33), (11, 43), (7, 49)], (.03, 0), n=26, r=4, ciecie='k')
    # ===== m. gnykowo-językowy: dolna część na kości gnykowej (pod nią t. językowa) i kikut górny
    K['gj'] = M([(-54.4, 75), (-54, 83), (-52.6, 92)], [(-30, 74.6), (-28.6, 81), (-27, 90)], n=40, r=3, ciecie='p')
    gnyk(P, U, K)
    # ślinianka podjęzykowa
    sj = k_([(-80, 60), (-74, 54.6), (-66, 54.6), (-60.6, 60), (-60, 67), (-65, 71), (-73, 69.6), (-79, 66)], .8); P.bryla(U.g(sj), 'gruczol', r=4*U.s, faktura=2.2, ziarno=13, plamy=1.5, cien=(4, 6, 6, .32)); K['spj'] = U.g(sj)
    P.wygas(gora=80, dol=70, prawo=230)
    P.zapisz('jezyk-gardlo')

def naczynia():
    T = Tab('jezyk-gardlo', 'Język i gardło', H, 'glowa', 'lingua et pharynx', 'strona lewa, żuchwa odcięta')
    T.widok('bok', 'Język i gardło', 0, 0, 1000, H, 'strona lewa')
    N = lambda i, pts, r, **k: T.naczynie(i, u(pts), r, w='bok', **k)
    cc = N('t-szyjna-wspolna', [(-16.2, 136), (-14.6, 122), (-14.8, 106)], (19, 18), z=6)
    ci = N('t-szyjna-wewnetrzna', [(-14.8, 106), (-10.6, 97), (-8.2, 84), (-6, 66), (-3.6, 48), (-3.2, 34), (-4.5, 21)], [18, 17, 15, 14, 13.6, 13.4, 13], od=cc, z=6, klin=False, pod=[K['dwt'], K['rgar']], zakryte=[(.86, 1)])
    ce = N('t-szyjna-zewnetrzna', [(-14.8, 106), (-18.4, 97), (-20.8, 84), (-20, 66), (-15.5, 46), (-11.5, 26), (-9.6, 11)], [16.6, 15.6, 14.4, 13, 11.6, 10.4, 10], od=cc, z=8, klin=False, scal=[(ci, 0, 54)], koniec='przeciety')
    ce['czyst'] = unary_union([ce['czyst'], box(*U((-14.4, 99)), *U((-8, 112)))])
    N('t-tarczowa-gorna', [(-19.4, 94), (-25, 90.6), (-30, 94.5), (-31, 104), (-31, 119)], (8, 5.6), od=ce, z=8, tlo=True)
    N('t-potyliczna', [(-20.4, 72), (-12, 59), (-1, 47), (9, 41), (20, 36)], (8, 7), od=ce, z=8, tlo=True, pod=[K['dwt']])
    # ===== t. językowa
    li = N('t-jezykowa', [(-21, 85.4), (-24.6, 80.4), (-29, 79.6), (-35, 82), (-44, 82.6), (-51, 81.4), (-55.6, 77)], [9.6, 9.4, 9, 8.8, 8.4, 8, 7.6], od=ce, z=8, pod=[K['gj'], K['rgn']])
    N('g-nadgnykowa', [(-27, 79.6), (-31, 84.4), (-39, 87.6), (-48, 85.6), (-55, 88.6)], (3.6, 2), od=li, z=8, kret=.8)
    Gr = 'gg-grzbietowe-jezyka'
    N(Gr, [(-36, 82.2), (-35.4, 72), (-34.6, 62), (-37, 52), (-42, 42), (-45.6, 34), (-49, 28)], (4.6, 1.8), od=li, z=7, pod=[K['gj'], K['rjez'], K['gj_g'], K['zwg']], kret=1.)
    N(Gr, [(-43, 82.6), (-42.6, 72), (-42, 62), (-45.4, 50), (-51, 40), (-57, 30)], (4.4, 1.8), od=li, z=7, pod=[K['gj'], K['rjez'], K['gj_g']], kret=1., seed=3)
    N(Gr, [(-34.8, 64), (-32.8, 55), (-33.4, 46), (-34.6, 39)], (2.8, 1.5), od=T.os(Gr)[0], z=7, pod=[K['rjez'], K['gj_g'], K['zwg'].difference(box(*U((-60, 0)), *U((-20, 46))))], kret=.6)
    pj = N('t-podjezykowa', [(-55.6, 77), (-61, 76.6), (-68, 75), (-75, 71.6), (-81, 63), (-83.6, 54.6)], (6.4, 2.8), od=li, z=8, klin=False, kret=1.4)
    gl = N('t-gleboka-jezyka', [(-55.6, 77), (-56, 70), (-60, 65), (-58, 58), (-64, 54), (-63, 47.6), (-70, 46), (-71, 40), (-77.6, 41), (-80, 36.6), (-86, 38.6)], [7, 6.6, 6.2, 5.8, 5.4, 5, 4.6, 4.2, 3.6, 3, 2.4], od=li, z=8, klin=False, pod=[K['spj']])
    # ===== t. twarzowa i jej gałęzie szyjne
    tw = N('t-twarzowa', [(-21, 77), (-26, 69), (-31.5, 61.2), (-36, 58.8), (-39.4, 59.4)], (9.6, 8.8), od=ce, z=8, tlo=True, koniec='przeciety')
    N('t-podniebienna-wstepujaca', [(-26.4, 68.4), (-25, 58), (-23.6, 46), (-26, 34), (-31, 25), (-34.6, 17)], (4.8, 2.6), od=tw, z=7, pod=[K['rjez'], K['tvp']], kret=.8)
    N('g-migdalkowa', [(-32.4, 61.4), (-30.6, 55), (-31, 48), (-32.6, 41), (-33.6, 36)], (3.8, 2.2), od=tw, z=7, kret=.4, pod=[K['rjez']])
    # ===== t. gardłowa wstępująca
    gw = N('t-gardlowa-wstepujaca', [(-20, 89), (-15.4, 80), (-13, 68), (-12.4, 55), (-11, 42), (-10, 30), (-9.4, 21)], (5.4, 3.4), od=ce, z=5, pod=[K['rjez'], K['rgar'], K['rgn']], kret=.6)
    Gg = 'gg-gardlowe'
    for n_, q in enumerate(([(-15, 79), (-14.5, 87), (-14.6, 96)], [(-13, 68), (-18, 69), (-25, 73), (-28, 80)], [(-12.6, 59), (-17, 56), (-20.2, 46), (-20.4, 33)], [(-10.4, 33), (-16, 29), (-23, 28), (-29, 31)])):
        c = N(Gg, q, (3.2, 1.5), od=gw, z=5, kret=1., seed=n_, pod=[K['rjez'], K['rgar'], ry if False else K['rgn']])
    N('t-oponowa-tylna', [(-9.8, 27), (-7, 22.6), (-2, 20), (3, 17)], (3.2, 1.8), od=gw, z=7, zakryte=[(.62, 1)], kret=.4)
    N('t-bebenkowa-dolna', [(-9.6, 22.6), (-7.4, 17.4), (-6, 11.4)], (2.6, 1.5), od=gw, z=5, tlo=True, zakryte=[(.4, 1)])
    G = T.galazki; G(pj, 4, 17, .2, .85, strona=1); G(gl, 7, 15, .1, .95)
    def p(i, x, y, k, cel, pp=1): T.podpis(i, x, y, k, U(cel), pp, w='bok')
    X = 862
    p('t-jezykowa', 236, 862, 'p', (-27.4, 79.4)); p('t-gleboka-jezyka', 220, 782, 'p', (-56.4, 71)); p('t-podjezykowa', 176, 702, 'p', (-71, 74)); p('gg-grzbietowe-jezyka', 440, 48, 's', (-53, 37)); p('t-gardlowa-wstepujaca', X, 372, 'l', (-12.6, 61))
    p('t-podniebienna-wstepujaca', 640, 48, 's', (-24.6, 40)); p('g-migdalkowa', X, 212, 'l', (-32.4, 42)); p('gg-gardlowe', X, 292, 'l', (-19.6, 44)); p('t-szyjna-zewnetrzna', X, 540, 'l', (-20, 78)); p('t-szyjna-wewnetrzna', X, 456, 'l', (-6.6, 70)); p('t-oponowa-tylna', X, 118, 'l', (-6, 22))
    p('g-nadgnykowa', 440, 660, 'p', (-52, 86.8), 2); p('t-twarzowa', 560, 380, 's', (-35.6, 59), 2); p('t-szyjna-wspolna', X, 800, 'l', (-14.6, 118), 2); p('t-tarczowa-gorna', 560, 700, 'p', (-31, 106), 2); p('t-potyliczna', X, 330, 'l', (0, 46.4), 2); p('t-bebenkowa-dolna', 862, 60, 'l', (-6.9, 16), 2)
    b = lambda n, x, y, k, cel, la=None, pp=2: T.napis_tla(n, x, y, k, U(cel), la, pp)
    b('ślinianka podjęzykowa', 380, 420, 's', (-70, 62), 'glandula sublingualis'); b('m. gnykowo-językowy (wycięty)', 510, 560, 's', (-42, 79), 'm. hyoglossus'); b('m. bródkowo-językowy', 330, 250, 's', (-66, 34), 'm. genioglossus'); b('migdałek podniebienny', 600, 200, 'p', (-34, 35), 'tonsilla palatina')
    b('zwieracz górny gardła', 620, 150, 's', (-26, 24), 'm. constrictor pharyngis superior'); b('zwieracz środkowy gardła', 640, 600, 's', (-24.6, 75), 'm. constrictor pharyngis medius'); b('m. rylcowo-językowy', 500, 330, 's', (-44, 49), 'm. styloglossus'); b('m. rylcowo-gardłowy', 720, 420, 'l', (-23.6, 65.6), 'm. stylopharyngeus')
    b('wyrostek rylcowaty', 850, 170, 'l', (-3.6, 20), 'processus styloideus'); b('kość gnykowa', 420, 700, 'p', (-52, 93), 'os hyoideum'); b('chrząstka tarczowata', 380, 800, 'p', (-52, 116), 'cartilago thyreoidea'); b('żuchwa (przekrój)', 250, 620, 'p', (-86, 80), 'mandibula')
    b('podniebienie twarde (przekrój)', 330, 110, 's', (-70, 14), 'palatum durum'); b('m. bródkowo-gnykowy', 360, 580, 's', (-66, 81), 'm. geniohyoideus'); b('m. żuchwowo-gnykowy (odcięty)', 330, 640, 's', (-66, 89), 'm. mylohyoideus'); b('m. napinacz podniebienia', 600, 60, 's', (-34, 12), 'm. tensor veli palatini'); b('m. podłużny dolny', 330, 330, 's', (-68, 43), 'm. longitudinalis inferior')
    # ===== przejścia
    q = lambda t, i, x, y, k, n: T.przejscie(t, i, *U((x, y)), k, n)
    q('szyja', 't-szyjna-wspolna', -16, 141, 'd', 'Szyja'); q('glowa-bok', 't-szyjna-zewnetrzna', -8, 6, 'g', 'Głowa z boku'); q('ucho', 't-bebenkowa-dolna', 17, 9, 'g', 'Ucho')
    return T
podklad(); naczynia().zapisz()
