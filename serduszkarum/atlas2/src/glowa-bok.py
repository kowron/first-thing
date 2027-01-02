#!/usr/bin/env python3
"""Tablica 6 „glowa-bok”: głowa z lewej strony, powierzchownie. Fakty: Bochenek t. V, s. 282–284, 289–295 (ryc. 162, 163)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T2_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 960; U = Uklad(3.6, -147, -133); K = {}
u = U.l
def wach(A0, B0, n=40):
    """Włókna wachlarza od łuku A0 do łuku B0."""
    a, b = krzywa(A0, 1.), krzywa(B0, .5); rnd = random.Random(3); out = []
    for i in range(n*3):
        t = rnd.random(); p = a[int(t*(len(a)-1))]; q = b[int(t*(len(b)-1))]; s0 = max(0, rnd.uniform(-.2, .6)); s1 = min(1, s0+rnd.uniform(.3, .7))
        out.append([(p[0]+(q[0]-p[0])*s, p[1]+(q[1]-p[1])*s) for s in (s0, (s0+s1)/2, s1)])
    return out

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA); f = U.f; M = lambda *a, **k: miesien(P, U, *a, **k)
    sk = U.g(skora_glowy()); P.cien(sk, 8, 12, 16, .22); P.bryla(sk, 'skora', r=44, wyp=.45, plamy=.6, faktura=.06, ziarno=3, kontur=1.7)
    P.plama(sk.buffer(-22), '#e6bda6', .34, 14)
    # ===== szyja: karku, kręgosłup zasłonięty mięśniami, krtań
    M([(26, 146), (22, 110), (22, 74), (26, 40), (30, 24)], [(66, 150), (62, 110), (62, 70), (66, 40), (70, 20)], n=60, r=13, paleta=('#7a3d39', '#b9776b', '#e2ab9c', '#592724'))        # półkolcowy głowy
    czaszka(P, U)
    M([(2, 46), (3, 80), (6, 112), (12, 146)], [(14, 46), (20, 80), (27, 112), (38, 146)], (.05, 0), n=34, r=7)              # dźwigacz łopatki i pochyłe
    M([(-6, 34), (-12, 62), (-13.5, 96), (-12, 146)], [(4, 36), (4, 62), (4, 96), (8, 146)], n=30, r=6, paleta=('#7a3d39', '#b9776b', '#e2ab9c', '#592724'))
    M([(-30, 33), (-30, 50), (-30, 66), (-28, 82)], [(-9, 32), (-12, 56), (-14, 78), (-14.5, 92)], n=26, r=6)
    K['zw_g'] = M([(-38, 91), (-27, 88), (-17, 83)], [(-14, 106), (-12.5, 90), (-12, 68)], n=20, r=4)
    krtan(P, U, K); M([(-23, 104), (-17, 99), (-12.5, 86)], [(-25, 146), (-17, 149), (-11, 146)], (.05, 0), n=26, r=5)
    tarczyca(P, U, K)
    M([(-46, 97), (-52, 112), (-50, 128), (-46, 150)], [(-36, 95), (-36, 112), (-34, 130), (-30, 150)], (.05, 0), n=26, r=5)        # mm. podgnykowe
    K['czw'] = M([(64, 24), (60, 60), (59, 98), (64, 124), (80, 150)], [(82, 22), (72, 60), (70, 98), (76, 127), (92, 150)], n=40, r=6)
    # m. mostkowo-obojczykowo-sutkowy: górna część wycięta, kikut na wyrostku sutkowatym
    K['mos'] = M([(2, 86), (-2, 110), (-10, 146)], [(24, 80), (22, 108), (14, 146)], n=40, r=8, ciecie='p')
    K['mos_k'] = M([(9, 16), (12, 24), (15, 31)], [(28, 8), (33, 16), (36, 23)], (.04, 0), n=26, r=7, ciecie='k')
    # ===== głowa: m. skroniowy pod powięzią (z okienkiem), m. potyliczno-czołowy
    luk = hd((-79, -34), (-75, -52), (-58, -74), (-28, -86), (4, -84), (27, -69), (38, -44), (34, -21), (20, -10)); dno = hd((-47, 2), (-40, 4), (-33, 5))
    tm = Polygon(krzywa(luk, 1.)+krzywa([luk[-1]]+hd((2, -6), (-18, -4))+dno[::-1]+hd((-58, -6), (-70, -20))+[luk[0]], 1.)).buffer(0)
    P.bryla(U.g(tm), MI, r=6*U.s, wlokna=[u(l) for l in wach(luk, dno, 60)], w_moc=1.3, cien=(3, 5, 6, .25))
    ok = ksztalt(hd((-27, -26), (-16, -28), (-8, -40), (-10, -58), (-20, -68), (-32, -62), (-36, -46)), 1); K['okno'] = U.g(ok)
    pw = tm.buffer(1).difference(ok); K['pow'] = U.g(pw)
    P.cien(U.g(pw), 2, 3, 3, .3, w=U.g(ok))
    P.bryla(U.g(pw), ('#b3a288', '#e9e0cf', '#fffcf4', '#8d7456'), r=5*U.s, op=.58, wyp=.6, wlokna=[u(l) for l in wach(luk, dno, 50)], w_moc=.7, kontur=1.2)
    # czepiec ścięgnisty i m. potyliczno-czołowy (brzuśce przechodzą miękko w czepiec)
    cz = ksztalt(hd((-86, -84), (-66, -103), (-36, -117), (-2, -121), (34, -113), (62, -94), (80, -66), (80, -42), (52, -36), (42, -58), (28, -78), (4, -93), (-28, -95), (-56, -82), (-68, -72)), 1.5)
    P.bryla(U.g(cz), ('#b9a98c', '#e9dfc8', '#fdf9ee', '#8d7a56'), r=8*U.s, op=.42, wyp=.4, kontur=.9, konturop=.45, wtop=(U.g(cz.buffer(4).difference(cz.buffer(-5))), 3*U.s))
    M(hd((-102, -37), (-99.5, -58), (-89, -81), (-70, -101)), hd((-80, -33), (-77, -52), (-65, -73), (-47, -92)), (0, 0), n=50, r=6, cien=None, wtop=(U.g(ksztalt(hd((-96, -84), (-78, -70), (-60, -70), (-40, -86), (-60, -112), (-84, -104)), 1)), 5*U.s))
    M(hd((40, 8), (47, -14), (47, -44)), hd((76, 6), (82, -18), (77, -52)), (.02, 0), n=50, r=7, cien=None, wtop=(U.g(ksztalt(hd((40, -34), (62, -28), (86, -40), (86, -60), (40, -60)), 1)), 4*U.s))
    # ===== dół twarzy
    zeby(P, U)
    M(hd((-42, 30), (-60, 28), (-80, 38)), hd((-46, 56), (-64, 58), (-82, 50)), (.05, 0), n=34, r=7)                  # policzkowy
    zuchwa(P, U)
    g = ksztalt(hd((-107, 25.5), (-98, 26), (-88, 32), (-81, 42), (-85, 54), (-94, 60.5), (-101.5, 60.5), (-108.5, 53), (-109, 47.5), (-106, 44), (-110, 41), (-110.6, 37), (-106.5, 30)), .6).buffer(-.5)
    P.bryla(U.g(g), ('#a8685c', '#dca291', '#f6d3c4', '#8a5548'), r=6*U.s, op=.86, kontur=.8, konturop=.4, wlokna=[u(hd(*q)) for e in range(14) for q in ([(-108, 27+e*.9), (-98, 28+e*.95), (-88+e*.12, 34+e*.62), (-83-e*.3, 43)], [(-83-e*.3, 44), (-87+e*.1, 53-e*.5), (-97, 59-e*.95), (-107, 56-e*.7)])], w_moc=.9)
    P.bryla(U.g(ksztalt(hd((-110.6, 38.4), (-107.6, 38.6), (-103, 40.4), (-97, 42.6), (-92, 43.8), (-98, 44.3), (-105.6, 44.2), (-110, 41.8)), .5)), WARGI, r=1.8*U.s, kontur=.8, konturop=.45)
    P.bryla(U.g(ksztalt(hd((-105.8, 44.6), (-99, 44.6), (-92, 44.2), (-97.6, 47.4), (-104, 50), (-109, 50.4), (-109.4, 47.6)), .5)), WARGI, r=1.9*U.s, kontur=.8, konturop=.45)
    P.kreska(u(hd((-106.4, 44.3), (-99, 44.5), (-90, 43.9))), '#6d2f2c', 2.6, .8)
    # nos: skrzydełko i nozdrze
    P.bryla(U.g(ksztalt(hd((-108, 11), (-102, 9.5), (-97.6, 14), (-98.6, 20.5), (-104, 22), (-110, 20.4), (-111, 15)), .5)), SKW, r=3*U.s, kontur=1.1, konturop=.6)
    P.plama(U.g(ksztalt(hd((-113, 19.4), (-107.6, 19.8), (-106, 21.6), (-110.6, 21.9)), .4)), '#5a3022', .75, 1.2)
    # dno jamy ustnej: żuchwowo-gnykowy, brzusiec przedni dwubrzuścowego, ślinianka podżuchwowa
    M([(-42, 64), (-56, 70), (-70, 78), (-82, 85)], [(-44, 94), (-54, 96), (-66, 96), (-82, 90)], n=30, r=6)
    K['dwp'] = M([(-41, 87), (-56, 86), (-72, 87), (-83, 86)], [(-42, 92), (-57, 94), (-72, 95), (-85, 91)], (.05, 0), n=20, r=3.6)
    rylec(P, U)
    M([(-13, 50), (-24, 68), (-40, 88)], [(-10, 52), (-20, 72), (-38, 92)], (.05, .05), n=14, r=2)
    K['dwt'] = M([(8, 30), (-4, 46), (-20, 67), (-38, 86)], [(17, 33), (5, 52), (-13, 74), (-37, 91)], (.02, .06), n=34, r=4.4)
    gnyk(P, U)
    sp = ksztalt([(-60, 76), (-54, 70), (-42, 65), (-29, 63), (-25, 69), (-28, 78), (-36, 85), (-47, 86), (-57, 82)], 1); K['sp'] = U.g(sp)
    P.bryla(U.g(sp), 'gruczol', r=6*U.s, faktura=1.6, ziarno=9, plamy=1.5, cien=(4, 6, 6, .32))
    zuchwa(P, U); K['zuchwa'] = U.g(ksztalt(hd(*ZUCHWA), .8))
    M(hd((-76, 92), (-82, 80), (-90, 66)), hd((-87, 90), (-93, 80), (-104, 62)), n=22, r=3.6)              # obniżacz wargi dolnej
    K['okm'] = M(hd((-60, 83), (-74, 68), (-83, 48)), hd((-79, 93), (-85, 74), (-88, 49)), n=28, r=3.6)     # obniżacz kąta ust
    # żwacz, łuk jarzmowy, przewód ślinianki przyusznej, m. jarzmowy większy
    K['zwacz'] = M(hd((-61, 10), (-56, 34), (-49, 56), (-43, 72)), hd((-24, 3), (-18, 24), (-14, 44), (-15, 61)), (.04, 0), n=60, r=9)
    kosc(P, U, ksztalt(hd(*JARZMO), .8), 3.4, cien=(3, 6, 6, .4))
    # m. okrężny oka i powieki
    oo = [(-88, -16)]; el = lambda a, b, dx=0, dy=0: [(-86.5+dx+a*math.cos(t), -14+dy+b*math.sin(t)) for t in [i*math.pi/14 for i in range(28)]]
    g = ksztalt(hd(*el(16.5, 19)), .8).intersection(skora_glowy().buffer(-1.6))
    P.bryla(U.g(g), MI, r=4*U.s, wlokna=[u(hd(*(el(16.5*k_, 19*k_)+el(16.5*k_, 19*k_)[:1]))) for k_ in [.4+.03*i for i in range(20)]]*2, w_moc=1.2, kontur=1, konturop=.5, cien=(2, 4, 4, .25))
    P.bryla(U.g(ksztalt(hd((-97, -13), (-93, -19), (-86, -20.5), (-79.5, -15.5), (-77.6, -11.4), (-83, -8), (-91, -7), (-96, -9.4)), .5)), SKW, r=4*U.s, kontur=1)
    P.kreska(u(hd((-96.4, -11.6), (-91, -9.4), (-84, -9.6), (-77.8, -11.8))), '#5b3626', 3, .85); P.kreska(u(hd((-95, -16), (-88, -18), (-80.6, -14.8))), '#8d5f47', 1.8, .5)
    P.bryla(U.g(szereg(hd((-27, 27), (-38, 24.5), (-52, 25), (-60, 28), (-63.5, 32)), [2, 1.9, 1.8, 1.7, 1.2], .8)), 'gruczol', r=1.8*U.s, cien=(2, 3, 3, .3)); K['przew'] = 1
    przekroj_kosci(P, U, *HD((-27, 27)), 1.1, 2., 0)
    K['jw'] = M(hd((-60, 14), (-70, 29), (-84, 45)), hd((-68, 19), (-78, 31), (-88, 41)), n=22, r=2.8)
    K['dzw_w'] = M(hd((-84, 7), (-91, 18), (-99, 29)), hd((-93.5, -2), (-98, 13), (-105, 26)), n=22, r=3)              # dźwigacz wargi górnej
    ucho(P, U, K)
    P.wygas(dol=70)
    P.zapisz('glowa-bok')

def naczynia():
    T = Tab('glowa-bok', 'Głowa z boku', H, 'glowa', 'caput', 'strona lewa, tętnice powierzchowne')
    T.widok('bok', 'Głowa z boku', 0, 0, 1000, H, 'strona lewa')
    N = lambda i, pts, r, **k: T.naczynie(i, u(pts), r, w='bok', **k)
    # ===== pnie (powtórzenia z tablicy szyja)
    cc = N('t-szyjna-wspolna', [(-15.4, 124), (-14.8, 106)], (12.5, 12), z=6)
    ci = N('t-szyjna-wewnetrzna', [(-14.8, 106), (-10.6, 97), (-8.2, 84), (-6, 66), (-3.6, 48), (-3.4, 36)], [11.6, 11, 9.6, 9, 9, 8.8], od=cc, z=6, klin=False, pod=[K['dwt']])
    ce = N('t-szyjna-zewnetrzna', [(-14.8, 106), (-18.4, 97), (-20.8, 84), (-20, 66), (-15.5, 46), (-11.5, 26), (-9.6, 10)], [10.8, 10.4, 9.8, 8.8, 7.8, 7, 6.6], od=cc, z=7, klin=False, scal=[(ci, 0, 30)], pod=[K['dwt']])
    ce['czyst'] = unary_union([ce['czyst'], box(*U((-14.4, 99)), *U((-8, 112)))])
    tg = N('t-tarczowa-gorna', [(-19.4, 94), (-25, 90.6), (-30, 94.5), (-31, 104), (-31, 119)], (5.4, 3.6), od=ce, z=7, tlo=True)
    # ===== t. twarzowa
    tw = N('t-twarzowa', [(-20.8, 77), (-26, 70), (-31, 62), (-37, 60), (-43, 66), (-46.5, 72), (-49.6, 71), (-51.4, 64), (-55, 54), (-62, 46), (-68, 40), (-74, 35), (-79, 27)],
           [6.8, 6.8, 6.6, 6.6, 6.6, 6.6, 6.4, 6.2, 5.8, 5.4, 5.2, 5, 4.6], od=ce, z=7, pod=[K['dwt'].difference(K['sp']), K['zuchwa'].intersection(box(*U((-46, 0)), *U((0, 100)))), K['sp'].intersection(box(*U((-42, 60)), *U((0, 100)))), K['jw']], kret=1.)
    gn = N('t-grzbietowa-nosa', [(-87, -25), (-94, -20), (-100, -10), (-107, -4)], (2.8, 1.4), z=7, tlo=True, poczatek='laczy')
    ka = N('t-katowa', [(-79, 27), (-83, 17), (-88, 6), (-88, -4), (-86.4, -14), (-87, -25)], (4.4, 2.8), od=tw, do=gn, z=7, klin=False, kret=1., pod=[K['jw'], K['dzw_w']])
    N('t-wargowa-dolna', [(-70, 38), (-78, 42), (-88, 44), (-98, 42), (-106, 37.6)], (3.6, 1.8), od=tw, z=7, kret=1.4, pod=[K['okm']])
    N('t-wargowa-gorna', [(-77.6, 30), (-86, 25), (-94, 24.6), (-101, 22), (-108, 22)], (3.8, 1.8), od=tw, z=7, kret=1.6, seed=2, pod=[K['jw'], K['dzw_w']])
    pb = N('t-podbrodkowa', [(-46.4, 72.4), (-52, 77), (-62, 82), (-74, 89), (-85, 91.5), (-94, 86), (-98, 76), (-99, 66)], (4.6, 1.8), od=tw, z=7, kret=.8, pod=[K['sp']])
    for q, sd in (([(-45.4, 70.6), (-42, 74), (-40, 80)], 1), ([(-47.6, 72.6), (-49.4, 77), (-48, 81.6)], 2), ([(-44, 68), (-38, 71), (-32, 72)], 3)):
        N('gg-gruczolowe', q, (2.4, 1.2), od=tw, z=7, seed=sd, kret=.6)
    # ===== t. potyliczna
    po = N('t-potyliczna', [(-20.6, 75), (-14, 63), (-3, 52), (10, 44), (25, 38), (39, 29), (50, 18), (57, 6), (62, -8), (61, -22)], [6.4, 6.2, 6, 5.8, 5.6, 5.4, 5.2, 5, 4.4, 4], od=ce, z=7, pod=[K['dwt'], K['mos_k'], K['czw']], kret=.8)
    N('t-potyliczna--g-mostkowo-obojczykowo-sutkowa', [(-6, 54.4), (0, 66), (8, 80), (11, 94)], (3, 1.6), od=po, z=7, pod=[K['dwt'], K['mos']], kret=.8)
    N('t-potyliczna--g-mostkowo-obojczykowo-sutkowa', [(12, 43), (15, 56), (19, 70), (20, 84)], (2.8, 1.5), od=po, z=7, pod=[K['mos']], kret=.8, seed=2)
    N('g-sutkowa', [(30, 35.4), (34, 26), (37, 14), (37, 5)], (2.8, 1.8), od=po, z=7, pod=[K['mos_k']], zakryte=[(.92, 1)])
    N('t-potyliczna--g-uszna', [(24, 38.4), (28, 28), (29.5, 14), (27, 2), (22, -8)], (2.6, 1.4), od=po, z=6, pod=[K['mos_k'], K['ucho']])
    gz = N('g-zstepujaca', [(38, 29.8), (43, 42), (44, 58), (41, 76), (42, 94), (46, 114)], (4., 2), od=po, z=7, kret=1.4)
    N('g-zstepujaca', [(44, 56), (51, 68), (53, 82), (52, 98)], (2.8, 1.5), od=gz, z=7, kret=1.2, seed=3)
    Gp = 'gg-potyliczne'
    g1 = N(Gp, [(61, -22), (63, -38), (59, -54), (60, -70), (54, -84)], (3.8, 1.6), od=po, z=7, klin=False, kret=2.2)
    g2 = N(Gp, [(61.6, -12), (70, -24), (75, -38), (74, -54), (76, -66)], (3.2, 1.4), od=po, z=7, kret=2., seed=2)
    g3 = N(Gp, [(58.6, 2), (68, -4), (78, -8), (85, -18)], (2.8, 1.3), od=po, z=7, kret=1.6, seed=3)
    # ===== t. uszna tylna
    ut = N('t-uszna-tylna', [(-16.6, 50.6), (-9, 40), (0, 31), (10, 25), (21, 15), (30, 0), (33, -12)], (4.8, 3.6), od=ce, z=8, kret=.6, pod=[K['ucho'], K['mos_k'].intersection(box(*U((8, 0)), *U((30, 27))))])
    N('t-uszna-tylna--g-uszna', [(32.6, -10), (27, -20), (18, -25), (9, -23)], (2.8, 1.4), od=ut, z=8, pod=[K['ucho'].intersection(box(*U((13, -80)), *U((60, 60))))], kret=.6)
    go = N('g-potyliczna', [(33, -12), (38, -24), (43, -38), (44, -52), (40, -64)], (3.2, 1.5), od=ut, z=8, klin=False, kret=1.6)
    # ===== t. skroniowa powierzchowna
    ss = N('t-skroniowa-powierzchowna', [(-9.6, 10), (-9.6, 0), (-11.4, -12), (-12.4, -26), (-11, -42)], (6.4, 5.4), od=ce, z=7, klin=False, kret=.4)
    N('t-szczekowa', [(-10, 13), (-16, 10), (-24, 10)], (6, 5.4), od=ce, z=6, tlo=True, pod=[K['zuchwa'], K['zwacz']])
    N('t-poprzeczna-twarzy', [(-9.8, 5), (-18, 9), (-32, 10), (-46, 11), (-59, 15), (-67, 21)], (3.6, 1.7), od=ss, z=7, kret=1.)
    for q, sd in (([(-10.6, 17), (-17, 20), (-23, 27)], 1), ([(-9.8, 7.6), (-15, 13), (-22, 17)], 2)):
        c = N('gg-przyusznicze', q, (2.4, 1.1), od=ce if sd == 1 else ss, z=7, seed=sd, kret=.6)
    N('t-jarzmowo-oczodolowa', [(-11.6, -14), (-24, -19), (-40, -18.4), (-54, -22), (-67, -24), (-74, -30)], (3.4, 1.6), od=ss, z=7, kret=1.4)
    N('t-skroniowa-srodkowa', [(-11.4, -10), (-15, -20), (-17.6, -32), (-17, -46), (-22, -58), (-26, -72)], (3.4, 1.8), od=ss, z=6, g=1, pod=[K['pow']], kret=.7)
    N('t-skroniowa-srodkowa', [(-17, -44), (-12.6, -54), (-10, -62)], (2.2, 1.3), od=T.czesci[-1], z=6, g=1, pod=[K['pow']], kret=.7)
    for i, q in enumerate(([(-9.8, 2), (-5, 1), (0, 4)], [(-11.2, -8), (-5, -9), (1, -8)], [(-12.2, -20), (-5, -22), (2, -22)])):
        N('gg-uszne-przednie', q, (2.2, 1.1), od=ss, z=8, seed=i, kret=.4)
    fr = N('t-skroniowa-powierzchowna--g-czolowa', [(-11, -42), (-20, -52), (-33, -58), (-44, -68), (-54, -76), (-62, -88), (-60, -102), (-50, -112)], (4.6, 1.8), od=ss, z=7, klin=False, kret=2.4)
    pa = N('t-skroniowa-powierzchowna--g-ciemieniowa', [(-11, -42), (-5, -56), (4, -66), (8, -80), (18, -92), (22, -106), (32, -114)], (4.8, 1.8), od=ss, z=7, klin=False, kret=2.4, seed=2)
    F, C = fr['id'], pa['id']
    f1 = N(F, [(-46, -70), (-58, -70), (-70, -75), (-80, -72), (-88, -64)], (3, 1.4), od=fr, z=7, kret=1.8, seed=3)
    N(F, [(-61.4, -86), (-70, -92), (-78, -90)], (2.2, 1.1), od=fr, z=7, kret=1.2, seed=4); N(F, [(-56, -78), (-50, -90), (-38, -98), (-30, -110)], (2.3, 1.1), od=fr, z=7, kret=1.6, seed=5)
    N(C, [(2, -64), (-8, -78), (-10, -94), (-6, -110)], (2.8, 1.2), od=pa, z=7, kret=1.8, seed=6); p2 = N(C, [(7, -78), (22, -80), (34, -88), (46, -92)], (2.8, 1.2), od=pa, z=7, kret=1.8, seed=7)
    N(C, [(16, -89), (10, -102), (12, -116)], (2, 1), od=pa, z=7, kret=1.2, seed=8)
    # ===== zespolenia z tętnicami oczodołu (powtórzenia)
    N('t-nadoczodolowa', [(-83, -38), (-84, -52), (-82, -62), (-86, -76)], (2.8, 1.4), z=7, tlo=True, kret=1.4, poczatek='cienki')
    N('t-nadbloczkowa', [(-90, -36), (-94, -48), (-93, -62)], (2.6, 1.3), z=7, tlo=True, kret=1.2, poczatek='cienki')
    G = T.galazki
    for c, n in ((fr, 5), (pa, 5), (g1, 4), (g2, 3), (go, 3), (f1, 3)): G(c, n, 13, .25, .95, seed=n)
    G(ka, 4, 12, .15, .85, strona=-1); G(tw, 3, 13, .6, .92, strona=-1)

    def p(i, x, y, k, cel, pp=1): T.podpis(i, x, y, k, U(cel), pp, w='bok')
    p('t-twarzowa', 330, 880, 'p', (-50.6, 67)); p('t-skroniowa-powierzchowna', 452, 352, 'p', (-12.2, -28)); p('t-potyliczna', 836, 640, 'l', (46, 23)); p('t-uszna-tylna', 898, 512, 'l', (31, 2))
    p(F, 190, 118, 'p', (-62, -88)); p(C, 700, 70, 'l', (26, -110)); p('t-katowa', 128, 424, 'p', (-83.6, 15)); p('t-wargowa-gorna', 96, 568, 'p', (-100, 22)); p('t-wargowa-dolna', 96, 652, 'p', (-100, 41)); p('t-podbrodkowa', 170, 842, 'p', (-84, 91))
    p(Gp, 872, 236, 'l', (74.6, -56)); p('t-poprzeczna-twarzy', 400, 612, 's', (-38, 10.4)); p('t-szyjna-zewnetrzna', 806, 800, 'l', (-18, 58)); 
    p('t-jarzmowo-oczodolowa', 330, 430, 's', (-46, -20), 2); p('t-skroniowa-srodkowa', 430, 250, 'p', (-17, -44), 2); p('gg-uszne-przednie', 560, 380, 'l', (-4, -22), 2); p('gg-przyusznicze', 420, 560, 'p', (-20, 23), 2); p('gg-gruczolowe', 420, 800, 's', (-41, 77), 2)
    p('t-potyliczna--g-mostkowo-obojczykowo-sutkowa', 560, 760, 'l', (14, 50), 2); p('g-sutkowa', 690, 520, 'l', (36.4, 12), 2); p('t-potyliczna--g-uszna', 610, 600, 'l', (27, 32), 2); p('g-zstepujaca', 720, 700, 'l', (42.6, 74), 2)
    p('t-uszna-tylna--g-uszna', 560, 330, 'l', (12, -24), 2); p('g-potyliczna', 700, 330, 'l', (43, -42), 2); p('t-szyjna-wspolna', 590, 900, 'l', (-15, 118), 2); p('t-szyjna-wewnetrzna', 590, 850, 'l', (-9.4, 90), 2); p('t-tarczowa-gorna', 380, 850, 'p', (-31, 106), 2)
    p('t-grzbietowa-nosa', 130, 420, 'p', (-98, -14), 2); p('t-nadoczodolowa', 250, 190, 'l', (-83.6, -52), 2); p('t-nadbloczkowa', 140, 300, 'p', (-94, -50), 2); p('t-szczekowa', 380, 520, 'p', (-15, 10), 2)
    b = lambda n, x, y, k, cel, la=None, pp=2: T.napis_tla(n, x, y, k, U(cel), la, pp)
    b('m. żwacz', 380, 660, 's', (-32, 44), 'm. masseter'); b('powięź skroniowa', 330, 330, 's', (-44, -40), 'fascia temporalis'); b('m. skroniowy (okienko w powięzi)', 470, 200, 's', (-22, -54), 'm. temporalis'); b('przewód ślinianki przyusznej', 330, 560, 's', (-46, 18), 'ductus parotideus')
    b('ślinianka podżuchwowa', 420, 830, 's', (-36, 76), 'glandula submandibularis'); b('m. dwubrzuścowy, brzusiec tylny', 560, 720, 'l', (-6, 58), 'm. digastricus, venter posterior'); b('m. mostkowo-obojczykowo-sutkowy (odcięty)', 660, 860, 'l', (12, 100), 'm. sternocleidomastoideus')
    b('m. czworoboczny', 800, 760, 'l', (66, 90), 'm. trapezius'); b('m. policzkowy', 270, 640, 's', (-62, 36), 'm. buccinator'); b('m. okrężny ust', 150, 620, 'p', (-98, 38), 'm. orbicularis oris'); b('m. okrężny oka', 260, 370, 'l', (-75, -20), 'm. orbicularis oculi')
    b('m. potyliczno-czołowy, brzusiec czołowy', 170, 250, 'p', (-90, -60), 'm. occipitofrontalis, venter frontalis'); b('brzusiec potyliczny', 860, 420, 'l', (72, -10), 'venter occipitalis'); b('łuk jarzmowy', 400, 480, 's', (-34, -2), 'arcus zygomaticus'); b('żuchwa', 250, 740, 's', (-62, 62), 'mandibula'); b('kość gnykowa', 330, 850, 'p', (-50, 92), 'os hyoideum')
    # ===== przejścia
    q = lambda t, i, x, y, k, n: T.przejscie(t, i, *U((x, y)), k, n)
    q('szyja', 't-szyjna-wspolna', -15.6, 129, 'd', 'Szyja'); q('szczekowa', 't-szczekowa', -36, -2.4, 'l', 'T. szczękowa'); q('oczodol', 't-grzbietowa-nosa', -121, -37, 'l', 'Oczodół')
    return T
podklad(); naczynia().zapisz()
