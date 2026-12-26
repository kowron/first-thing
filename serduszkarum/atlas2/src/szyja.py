#!/usr/bin/env python3
"""Tablica 5 „szyja”: lewa strona szyi, warstwa głęboka. Fakty: Bochenek t. V, s. 256–259, 264, 280–287, 292–293, 302–306, 313–319."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T2_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 1060; U = Uklad(4.1, -125, -10); K = {}
u = U.l
ZEB1 = [(23, 170), (34, 173), (43, 181), (40, 191), (27, 200), (8, 207), (-14, 211), (-34, 212)]
ZEB2 = [(34, 191), (46, 194), (55, 202), (56, 213), (46, 225), (26, 237), (4, 247)]
ZEB3 = [(45, 213), (57, 216), (66, 224), (69, 238), (62, 256)]

def zebro(P, os_, w, n, cie=.4):
    g = szereg(os_, [w*.62, w*.8, w, w, w, w*.95, w*.9][:len(os_)]+[w*.9]*max(0, len(os_)-7), 1.)
    kosc(P, U, g, 2.6, cien=(4, 7, 7, cie)); K[n] = U.g(g)

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA); M = lambda *a, **k: miesien(P, U, *a, **k)
    sk = U.g(skora_glowy()); P.cien(sk, 8, 12, 16, .2); P.bryla(sk, 'skora', r=44, wyp=.40, plamy=.6, faktura=.06, ziarno=3, kontur=1.6)
    P.plama(sk.buffer(-26), '#e3b7a0', .36, 16)
    # --- więzadło karkowe (od guzowatości potylicznej do C7) i głębokie mięśnie karku
    kk = [(80, 8), (69, 46), (66, 84), (70, 120), (84, 152)]; pr_ = [(36, 46), (36, 70), (38, 98), (46, 126), (62, 162)]
    P.bryla(U.g(ksztalt(kk+[(76, 172)]+pr_[::-1]+[(42, 28)], 1.5)), ('#ab9676', '#e0d0b2', '#f8f1e0', '#86704f'), r=40, wyp=.35, kontur=1, w_moc=1.,
            wlokna=[u([(kk[j][0]*t+pr_[j][0]*(1-t), kk[j][1]*t+pr_[j][1]*(1-t)) for j in range(5)]) for t in [i/34 for i in range(35)]*2])
    M([(46, 214), (30, 178), (19, 150), (15, 118), (15, 88), (20, 58), (28, 34)], [(104, 226), (80, 182), (62, 150), (50, 118), (46, 90), (50, 56), (62, 22)], n=60, r=14, paleta=('#6d3431', '#ab675d', '#d79a8c', '#50221f'))
    czaszka(P, U)
    # --- kręgosłup, żebra 3 i 2
    kregoslup(P, U, 1, 11, K)
    # m. półkolcowy szyi – na wyrostkach kolczystych, po nim t. szyjna głęboka
    K['polk'] = M([(46, 216), (38, 186), (30.5, 158), (24, 130), (21, 104), (22, 80), (27, 63)], [(78, 222), (68, 190), (55, 156), (43, 126), (35, 102), (34, 82), (37, 66)], n=40, r=9, paleta=('#8a443e', '#c98378', '#ecbcae', '#642c29'))
    zebro(P, ZEB3, 3.5, 'z3'); zebro(P, ZEB2, 3.6, 'z2')
    # m. długi głowy i szyi
    M([(-6, 34), (-12, 62), (-13.5, 96), (-13, 126), (-8, 156), (3, 184)], [(0, 36), (-4.5, 62), (-7, 96), (-6, 126), (0, 154), (10, 182)], (.03, .03), n=24, r=3)
    # --- gardło: zwieracze; krtań
    M([(-30, 33), (-30, 50), (-30, 66), (-28, 82)], [(-9, 32), (-12, 56), (-14, 78), (-14.5, 92)], n=26, r=6)
    K['zw_g'] = M([(-38, 91), (-27, 88), (-17, 83)], [(-14, 106), (-12.5, 90), (-12, 68)], n=20, r=4)
    krtan(P, U, K)
    K['zw_d'] = M([(-23, 104), (-17, 99), (-12.5, 86)], [(-25, 146), (-17, 149), (-11, 146)], (.05, 0), n=26, r=5)      # zwieracz dolny – od kresy skośnej
    tarczyca(P, U, K)
    # --- osklepek opłucnej i żebro 1
    os_ = ksztalt([(-24, 208), (-14, 193), (2, 184), (18, 181), (31, 184), (36, 192), (24, 199), (4, 206)], 1)
    P.bryla(U.g(os_), ('#b9928c', '#e9d3cc', '#fdf4f0', '#8a6058'), r=26, op=.66, kontur=1.2, cien=(3, 5, 6, .2)); K['oplucna'] = U.g(os_)
    zebro(P, ZEB1, 3.5, 'z1')
    # --- łopatka: powierzchnia grzbietowa widziana z boku, więzadło poprzeczne nad wcięciem
    lop = ksztalt([(61, 193), (64, 187), (69, 187.5), (73, 191), (78, 187), (86, 179), (93, 172.5), (98, 173.5), (101, 187), (105, 210), (111, 236), (118, 264), (90, 264), (75, 238), (66, 216), (61, 204)], 1)
    kosc(P, U, lop, 8, faktura=.3, cien=(5, 8, 9, .35)); K['lop'] = U.g(lop)
    M([(96, 178), (87, 185), (77, 193)], [(102.5, 199), (91, 203), (78, 207)], (0, .06), n=26, r=7)
    kosc(P, U, ksztalt([(65, 211), (78, 209), (92, 205), (105, 201.5), (107, 206), (93, 211.5), (79, 216.5), (66, 218.5)], 1), 2.4, faktura=.3, cien=(4, 8, 6, .4))
    M([(101, 212), (90, 224), (78, 236)], [(110, 240), (102, 252), (94, 262)], n=26, r=8)
    P.bryla(U.g(szereg([(65, 187), (71.5, 186), (79, 187.6)], [1.7, 1.3, 1.8], .8)), 'sciegno', r=5, cien=(2, 3, 3, .3))
    # --- mm. pochyłe: środkowy (kikuty), przedni (cały)
    M([(7, 64), (10, 88), (12, 104), (15, 117)], [(13, 66), (18, 90), (21, 106), (23.5, 116)], (.05, 0), n=22, ciecie='k')
    K['ps'] = M([(30, 170), (33, 176), (38, 184)], [(41, 166), (45, 174), (49, 183)], (0, .08), n=20, ciecie='p')
    # m. dźwigacz łopatki – kikut górny i dolny
    M([(10, 46), (15, 62), (18, 74), (23, 84)], [(14, 44), (24, 58), (31, 68), (36, 77)], (.06, 0), n=22, ciecie='k')
    K['dzw'] = M([(64, 147), (75, 159), (88, 175)], [(74, 138), (86, 152), (98, 172)], (0, .05), n=26, ciecie='p')
    for a, b in ((3, -3.6), (4, -3.6), (5, -3.6), (6, -3.8)):          # ścięgna początkowe m. pochyłego przedniego na guzkach przednich
        x, y = kr(a, b+1, .5); P.bryla(U.g(szereg([(x, y), (x+.5, y+10), (x+4, y+22)], [1.5, 1.7, 2.4], 1)), 'sciegno', r=6, cien=(2, 3, 3, .25))
    K['pp'] = M([(-7.5, 96), (-6.6, 112), (-3, 132), (3, 152), (11.5, 176), (17, 198)], [(-3.6, 98), (-1, 113), (4.4, 132), (13, 151), (22, 174), (27, 197)], (.05, .05), n=34, r=4)
    # --- m. czworoboczny – odcięty przy przyczepie, zostaje pas przedniego brzegu
    K['czw'] = M([(65, 26), (60, 60), (60, 94), (65, 122), (79, 144), (102, 159), (132, 167)], [(82, 24), (72, 60), (70, 98), (76, 127), (90, 150), (108, 164), (132, 174)], n=44, r=5)
    # --- kikuty: m. mostkowo-obojczykowo-sutkowy, tylny brzusiec m. dwubrzuścowego
    M([(9, 16), (13, 25), (17, 32)], [(27, 9), (33, 18), (37, 25)], (.04, 0), n=26, ciecie='k')
    rylec(P, U)
    M(hd((8, 25), (3, 34), (-2, 41)), hd((13, 29), (9, 39), (4, 46)), (.05, 0), n=14, ciecie='k')
    zeby(P, U); zuchwa(P, U)
    # --- rękojeść mostka, obojczyk (część środkowa wycięta), przyczep dolny MOS
    kosc(P, U, ksztalt([(-41, 205), (-31, 209), (-26, 219), (-30, 236), (-38, 262), (-70, 262), (-58, 232), (-50, 212)], 1), 9)
    ob = ksztalt([(-37, 199), (-28, 194.5), (-18, 195), (-10, 195.8), (-8, 202.6), (-16, 206.5), (-26, 210), (-36, 209)], 1); kosc(P, U, ob, 5.5, cien=(4, 7, 7, .4)); K['ob1'] = U.g(ob)
    przekroj_kosci(P, U, -8.8, 199.3, 2.2, 4.0, -4)
    M([(-39, 203), (-32, 190), (-27, 179)], [(-30, 206), (-21, 193), (-16, 183)], (.1, 0), n=18, ciecie='k')
    ob = ksztalt([(85, 180), (96, 176.5), (114, 171), (132, 166), (132, 178), (114, 182.5), (98, 187), (85, 189.5)], 1); kosc(P, U, ob, 5, cien=(5, 9, 8, .42)); K['ob2'] = U.g(ob)
    przekroj_kosci(P, U, 85.4, 184.8, 2.4, 4.8, -8)
    P.wygas(gora=95, dol=60, prawo=60, lewo=40)
    P.zapisz('szyja')

def naczynia():
    T = Tab('szyja', 'Szyja', H, 'glowa', 'collum', 'strona lewa, z\xa0boku')
    T.widok('bok', 'Szyja z boku', 0, 0, 1000, H, 'strona lewa, warstwa głęboka')
    N = lambda i, pts, r, **k: T.naczynie(i, u(pts), r, w='bok', **k)
    # ===== tętnice szyjne
    cc = N('t-szyjna-wspolna', [(-11, 240), (-14.4, 222), (-16.6, 200), (-17.4, 176), (-16, 150), (-14.6, 126), (-14.8, 106)], (14.5, 14), z=6, pod=[K['ob1']])
    ci = N('t-szyjna-wewnetrzna', [(-14.8, 106), (-10.6, 97), (-8.2, 84), (-6, 66), (-3.6, 48), (-3.2, 34), (-4.5, 22)], [13.5, 13, 11, 10.4, 10.2, 10, 10], od=cc, z=6, klin=False, zakryte=[(.9, 1)])
    ce = N('t-szyjna-zewnetrzna', [(-14.8, 106), (-18.4, 97), (-20.8, 84), (-20, 66), (-15.5, 46), (-11.5, 26), (-9.6, 10)], [12.5, 12, 11, 9.8, 8.6, 7.6, 7.2], od=cc, z=7, klin=False, scal=[(ci, 0, 34)])
    ce['czyst'] = unary_union([ce['czyst'], box(*U((-14.4, 99)), *U((-8, 112)))])      # bez ostrej kreski w kącie rozwidlenia
    tg = N('t-tarczowa-gorna', [(-19.4, 94), (-25, 90.6), (-30, 94.5), (-31, 104), (-31, 115), (-31, 124)], (6.6, 5), od=ce, z=7)
    N('t-tarczowa-gorna', [(-31, 121), (-36.5, 128), (-40, 137), (-41, 147)], (3.6, 1.6), od=tg, z=7, kret=1)
    N('t-tarczowa-gorna', [(-31, 122), (-28, 132), (-28.5, 143)], (3.2, 1.4), od=tg, z=7, kret=1, seed=3)
    N('t-tarczowa-gorna', [(-31, 118), (-26, 124), (-24, 133)], (2.8, 1.3), od=tg, z=7, kret=1, seed=4)
    pg = N('g-podgnykowa', [(-28, 92.4), (-35, 94.6), (-43, 98.5), (-50, 101), (-54, 100.5)], (2.7, 1.6), od=tg, z=7, kret=.8)
    kg = N('t-krtaniowa-gorna', [(-30.6, 97), (-35, 100), (-39, 99.2), (-42.5, 98.4)], (4.4, 3.8), od=tg, z=7, zakryte=[(.86, 1)])
    N('g-pierscienno-tarczowa', [(-31, 110), (-36, 116), (-41, 126), (-45, 135), (-49, 138)], (3., 1.7), od=tg, z=7, kret=1)
    N('g-mostkowo-obojczykowo-sutkowa', [(-29, 92.6), (-24, 99), (-16, 110), (-8, 122), (-1, 136), (3, 150)], (3.3, 1.8), od=tg, z=8, kret=1)
    # ===== t. podobojczykowa
    sb = N('t-podobojczykowa', [(5, 240), (0, 222), (-2, 205), (0, 192), (7, 183.5), (17, 180.5), (28, 183.5), (37, 193), (45, 207)], [15.5, 15.5, 15.5, 15.5, 15, 14, 13.4, 13, 13], z=5, pod=[K['pp']])
    N('t-pachowa', [(45, 207), (53, 220), (61, 238)], (13, 12.6), od=sb, z=5, klin=False, tlo=True, koniec='przeciety')
    kr_ = N('t-kregowa', [(1, 189), (-.5, 176), (1.5, 162), (5.5, 148), OTW[6], OTW[5], OTW[4], OTW[3], (3.6, 71), OTW[2], (9.8, 56), (9, 49), OTW[1], (10.5, 39.5), (18.5, 37.6), (20, 33.5), (12, 31), (6, 32)],
            [8.6, 8.4, 8, 8, 8]+[7.8]*13, od=sb, z=3, g=1, pod=[K['pp']]+[K['pop%d' % i] for i in range(1, 7)], zakryte=[(U((19.5, 33.4)), 1.)])
    for i, s_ in ((3, 1), (4, 2), (5, 3), (6, 4)):
        x, y = kr(i, 4.6, -8.6); N('t-kregowa--gg-miesniowe', [(x, y), (x+7, y-1), (x+14, y+1), (x+21, y)], (2.7, 1.2), od=kr_, z=3, g=1, kret=1, seed=s_, p=1)
    pt = N('pien-tarczowo-szyjny', [(8, 183), (6.4, 176), (5.4, 169)], (9.4, 8.6), od=sb, z=5)
    td = N('t-tarczowa-dolna', [(5.4, 169), (1.5, 158), (-2.5, 147), (-7.5, 140), (-14, 140.5), (-20, 146), (-24.5, 153)], [7.4, 7, 6.8, 6.4, 6, 5.4, 4.6], od=pt, z=5, klin=False, pod=[K['tarczyca']])
    N('t-krtaniowa-dolna', [(-16.4, 142.6), (-19.6, 137.5), (-20.6, 130), (-20.8, 120), (-20, 111)], (3, 1.8), od=td, z=5, kret=.4, pod=[K['zw_d'].intersection(box(0, 0, 1000, U((0, 133))[1]))])
    sw = N('t-szyjna-wstepujaca', [(-2.2, 147.6), (-3, 138), (-3.8, 122), (-4.6, 102), (-3.7, 84), (-1.6, 66), (-.4, 50)], (3.8, 1.8), od=td, z=5, kret=.8)
    tp = N('t-poprzeczna-szyi', [(5.6, 171.5), (14, 164), (26, 157), (40, 151), (53, 146), (63, 141)], (6, 5), od=pt, z=5, kret=.8)
    N('t-poprzeczna-szyi--g-powierzchowna', [(63, 141), (69, 132), (69, 120), (66, 106), (67, 92)], (4.6, 2), od=tp, z=5, klin=False, kret=.9, pod=[K['czw']])
    N('t-poprzeczna-szyi--g-gleboka', [(63, 141), (72, 146), (84, 154), (94, 162), (101, 173), (104, 190), (107.6, 208), (112, 226)], (4.8, 3.4), od=tp, z=5, klin=False, pod=[K['dzw'], K['czw'], K['ob2'], K['lop']])
    nl = N('t-nadlopatkowa', [(6.6, 177), (15, 173.5), (26, 173), (38, 177), (50, 181), (61, 183), (71, 182.6), (79, 187.4), (86, 195.6), (90.6, 204)], (5.8, 4), od=pt, z=6, kret=.6, pod=[K['ob2']])
    pz = N('pien-zebrowo-szyjny', [(13, 180.8), (17, 171), (23, 165), (29, 164)], (7.6, 6.6), od=sb, z=4, g=1, pod=[K['pp']])
    sg = N('t-szyjna-gleboka', [(29, 164), (35, 158), (38, 148), (37, 132), (33, 114), (30, 96), (29.5, 78), (31, 68)], (5.2, 2.2), od=pz, z=4, g=1, klin=False, kret=1.)
    mn = N('t-miedzyzebrowa-najwyzsza', [(29, 164), (35, 169), (40, 179), (46, 189), (54, 203), (56, 213), (49, 226), (33, 237)], (4.8, 2.2), od=pz, z=4, g=1, klin=False, pod=[K['ps'], K['z1'], K['z2']])
    N('t-miedzyzebrowa-najwyzsza', [(46, 187), (46, 196), (36, 206), (20, 214), (2, 219)], (3.4, 1.8), od=mn, z=4, g=1, pod=[K['z1']])
    # ===== powtórzenia z innych tablic
    N('t-piersiowa-wewnetrzna', [(1, 196), (-4, 206), (-10, 216), (-16, 230), (-20, 240)], (7.6, 6.6), od=sb, z=5, tlo=True, pod=[K['z1'], K['ob1']], koniec='przeciety')
    N('t-jezykowa', [(-21.6, 82), (-28, 80), (-34, 84), (-41, 82), (-47, 76)], (6.4, 5), od=ce, z=7, tlo=True)
    N('t-twarzowa', [(-21, 73), (-27, 66), (-33, 58), (-38, 56)], (6.8, 6), od=ce, z=7, tlo=True)
    N('t-gardlowa-wstepujaca', [(-20.6, 91), (-15.6, 78), (-13.4, 60), (-11.5, 44), (-10.5, 34)], (3, 1.8), od=ce, z=4, g=1, tlo=True)
    N('t-potyliczna', [(-20.4, 70), (-12, 58), (-1, 46), (12, 40), (26, 33), (38, 24), (48, 16)], (6, 4.4), od=ce, z=7, tlo=True, kret=.6)
    N('t-uszna-tylna', [(-17, 52), (-9, 42), (0, 30), (6, 20)], (4.4, 3.4), od=ce, z=7, tlo=True, p=2)
    N('t-szczekowa', [(-9.8, 12), (-15, 9), (-22, 9.5)], (6.6, 6), od=ce, z=6, tlo=True, zakryte=[(.3, 1)])
    N('t-skroniowa-powierzchowna', [(-9.6, 10), (-8.6, 2), (-8, -4)], (6, 5.6), od=ce, z=7, klin=False, tlo=True)

    # drobne gałązki do mięśni i gruczołu
    G = T.galazki; G(sw, 5, 14, .2, .9, strona=-1); G(sg, 6, 16, .15, .95); G(tg, 2, 14, .5, .95, strona=1)
    # ===== podpisy
    def p(i, x, y, k, cel, pp=1): T.podpis(i, x, y, k, U(cel), pp, w='bok')
    XL, XR = 238, 806
    p('t-szyjna-wspolna', XL, 716, 'p', (-16.6, 160)); p('t-szyjna-zewnetrzna', XR, 128, 'l', (-12.4, 30)); p('t-szyjna-wewnetrzna', XR, 212, 'l', (-3.4, 42)); p('t-podobojczykowa', XL, 884, 'p', (-1.6, 200))
    p('t-kregowa', XR, 296, 'l', (3.4, 72)); p('t-tarczowa-gorna', XL, 470, 'p', (-31, 106)); p('t-szyjna-gleboka', XR, 386, 'l', (32, 110)); p('t-tarczowa-dolna', XL, 624, 'p', (-9, 139.6))
    p('t-poprzeczna-szyi', XR, 476, 'l', (52, 146.4)); p('pien-tarczowo-szyjny', XL, 800, 'p', (6, 174)); p('pien-zebrowo-szyjny', XR, 562, 'l', (24, 164.6)); p('t-nadlopatkowa', XR, 652, 'l', (40, 178))
    p('t-krtaniowa-gorna', 250, 440, 'p', (-39, 99), 2); p('g-podgnykowa', 262, 404, 'p', (-48, 100.6), 2); p('g-pierscienno-tarczowa', 236, 556, 'p', (-43, 130), 2); p('g-mostkowo-obojczykowo-sutkowa', 590, 590, 'l', (0, 138), 2)
    p('t-krtaniowa-dolna', 300, 590, 'p', (-20.4, 133), 2); p('t-szyjna-wstepujaca', 480, 660, 'p', (-3.6, 126), 2); p('t-kregowa--gg-miesniowe', 640, 430, 'l', (16, 91), 2)
    p('t-poprzeczna-szyi--g-powierzchowna', 830, 420, 'l', (69, 122), 2); p('t-poprzeczna-szyi--g-gleboka', 860, 600, 'l', (76, 148), 2); p('t-miedzyzebrowa-najwyzsza', 700, 940, 'l', (54, 203), 2)
    p('t-pachowa', 700, 1010, 'l', (56, 226), 2); p('t-piersiowa-wewnetrzna', 330, 990, 'p', (-14, 226), 2); p('t-twarzowa', 330, 300, 'p', (-30, 62), 2); p('t-jezykowa', 300, 336, 'p', (-38, 84), 2)
    p('t-potyliczna', 640, 130, 'l', (30, 30), 2); p('t-gardlowa-wstepujaca', 420, 250, 'p', (-12.6, 54), 2); p('t-skroniowa-powierzchowna', 440, 40, 'p', (-8.6, 0), 2); p('t-szczekowa', 420, 90, 'p', (-15, 9), 2); p('t-uszna-tylna', 560, 60, 'l', (4, 24), 2)
    b = lambda n, x, y, k, cel, la=None, pp=2: T.napis_tla(n, x, y, k, U(cel), la, pp)
    b('kość gnykowa', 250, 410, 'p', (-50, 92), 'os hyoideum'); b('chrząstka tarczowata', 236, 520, 'p', (-54, 116), 'cartilago thyreoidea'); b('gruczoł tarczowy', 236, 650, 'p', (-36, 152), 'glandula thyreoidea')
    b('tchawica', 250, 790, 'p', (-36, 184), 'trachea'); b('żuchwa', 300, 250, 's', (-50, 55), 'mandibula'); b('m. pochyły przedni', 600, 640, 'l', (7, 150), 'm. scalenus anterior'); b('żebro I', 480, 905, 'p', (0, 209), 'costa prima')
    b('obojczyk (odcięty)', 330, 860, 'p', (-24, 202), 'clavicula'); b('m. czworoboczny', 830, 350, 'l', (66, 80), 'm. trapezius'); b('łopatka', 900, 990, 'l', (100, 228), 'scapula'); b('wyrostki poprzeczne', 660, 380, 'l', (4, 99), 'processus transversi')
    b('m. półkolcowy szyi', 760, 560, 'l', (40, 128), 'm. semispinalis cervicis'); b('osklepek opłucnej', 560, 800, 'l', (12, 190), 'cupula pleurae'); b('wyrostek sutkowaty', 600, 20, 'l', (14, 16), 'processus mastoideus')
    b('więzadło poprzeczne łopatki', 800, 720, 'l', (72, 186), 'lig. transversum scapulae superius')
    # ===== przejścia
    q = lambda t, i, x, y, k, n: T.przejscie(t, i, *U((x, y)), k, n)
    q('aorta-piersiowa', 't-szyjna-wspolna', -6, 245, 'd', 'Łuk aorty'); q('pacha', 't-pachowa', 61, 245, 'd', 'Pacha'); q('glowa-bok', 't-twarzowa', -56, 58, 'l', 'Głowa z boku'); q('jezyk-gardlo', 't-jezykowa', -58, 79, 'l', 'Język i gardło')
    q('mozg', 't-szyjna-wewnetrzna', 6, 13, 'g', 'Mózg'); q('szczekowa', 't-szczekowa', -26, 8, 'l', 'T. szczękowa'); q('klatka-przod', 't-piersiowa-wewnetrzna', -22, 245, 'l', 'Klatka, przód')
    return T
podklad(); naczynia().zapisz()
