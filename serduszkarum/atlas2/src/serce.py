#!/usr/bin/env python3
"""Tablica 2 „serce”: serce od przodu i od tyłu, tętnice wieńcowe w bruzdach. Fakty: Bochenek t. V, s. 122–132, 171–177, 244."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T1_wspolne import *
from _T1_serce import *
H = 1150
FK, FX, FY = 1.2, 150, 36
def F_(p): return (p[0]*FK+FX, p[1]*FK+FY)
RK_, RX, RY = .80, -4, 638
def R_(p): return (p[0]*RK_+RX, p[1]*RK_+RY)
KP, KT = {}, {}
def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho='--naczynia' in sys.argv)
    KP.update(serce_przod(P, F_, FK)); KT.update(serce_tyl(P, R_, RK_))
    P.zapisz('serce')

def naczynia():
    T = Tablica('serce', 'Serce', H, 'klatka', 'cor', 'tętnice wieńcowe')
    T.widok('przod', 'Od przodu', 130, 0, 870, 900, 'powierzchnia mostkowo-żebrowa', (640, 880, 'l'))
    T.widok('tyl', 'Od tyłu', 0, 630, 700, 520, 'powierzchnia przeponowa i podstawa', (430, 1112, 'l'))
    N = T.naczynie; f = lambda *q: [F_(p) for p in q]; r = lambda *q: [R_(p) for p in q]
    # ================= przód
    W = dict(w='przod'); k = 1.10
    ao = N('aorta-wstepujaca', f((316, 352), (292, 306), (268, 246), (262, 178), (278, 128)), [52, 55, 48, 45, 43], z=4, pod=[KP['kom'], KP['pp'], KP['uszP']], poczatek='cienki', **W)
    la = N('luk-aorty', f((278, 128), (308, 92), (356, 80), (402, 98), (424, 124), (430, 152)), [43, 42, 41, 39, 38, 36], od=ao, z=4, klin=False, pod=[KP['tpl'], KP['pp']], **W)
    for i, q, rr in (('pien-ramienno-glowowy', ((284, 112), (262, 66), (244, 14)), (23, 21)), ('t-szyjna-wspolna', ((330, 84), (330, 50), (334, 10)), (15, 14)), ('t-podobojczykowa', ((376, 84), (388, 50), (402, 12)), (17, 16))):
        N(i, f(*q), rr, od=la, z=4, koniec='przeciety', tlo=False, **W)
    # t. wieńcowa prawa
    WP = 't-wiencowa-prawa'
    wp = N(WP, f((289, 304), (276, 326), (250, 354), (206, 404), (168, 458), (142, 500)), [7.6, 8.8, 9, 8.6, 8.2, 7.6], od=ao, z=6, klin=False, pod=[KP['uszP']], koniec='laczy', **W)
    b = lambda i, od, q, rr, **kw: N(i, f(*q), rr, od=od, z=6, **{**dict(kret=1.1, w='przod'), **kw})
    c1 = b(WP, wp, ((262, 344), (296, 344), (330, 356), (352, 366)), (4.2, 2.4))                       # gałązka stożka tętniczego
    v1 = b(WP, wp, ((226, 382), (268, 404), (312, 448), (336, 498)), (5, 1.8)); b(WP, v1, ((282, 416), (322, 420), (360, 444)), (2.8, 1.2), p=2)
    v2 = b(WP, wp, ((190, 426), (232, 466), (272, 516), (300, 552)), (4.8, 1.7), seed=2); b(WP, v2, ((238, 474), (256, 476), (288, 494)), (2.4, 1.), p=2)
    v3 = b(WP, wp, ((152, 484), (196, 522), (270, 558), (350, 584), (412, 600)), (5.2, 1.7), seed=3)          # wzdłuż brzegu prawego
    b(WP, wp, ((214, 396), (184, 398), (156, 376), (136, 340)), (3, 1.2), p=2, seed=4); b(WP, wp, ((176, 446), (146, 440), (118, 412)), (2.6, 1.1), p=3, seed=5)
    b(WP, wp, ((270, 336), (226, 316), (196, 284), (184, 256)), (3.2, 1.6), p=2, pod=[KP['uszP']], zakryte=[(0, .2)], seed=6)                                        # do węzła zatokowo-przedsionkowego (bruzda graniczna)
    # t. wieńcowa lewa
    wl = N('t-wiencowa-lewa', f((297, 312), (342, 300), (392, 298), (441, 304)), (10, 9.5), od=ao, z=3, klin=False, pod=[KP['pp'], KP['kom'], KP['uszL'], KP['uszP']], zakryte=[(0, F_((322, 303)))], **W)
    MP = 'g-miedzykomorowa-przednia'
    mp = N(MP, f((441, 304), (441, 336), (434, 378), (444, 432), (466, 500), (483, 562), (487, 618)), [9, 8.8, 8.4, 7.4, 6., 4.6, 3.2], od=wl, z=6, klin=False, pod=[KP['uszL']], kret=1.0, **W)
    go = N('g-okalajaca', f((441, 304), (462, 321), (490, 333), (512, 341), (527, 353)), [8.4, 8.2, 7.8, 7.2, 6.4], od=wl, z=6, klin=False, pod=[KP['uszL']], koniec='laczy', **W)
    b('g-okalajaca', go, ((519, 346), (538, 392), (554, 446), (560, 506)), (4.8, 1.8), seed=2); b('g-okalajaca', T.czesci[-1], ((545, 410), (538, 446), (542, 484)), (2.4, 1.), p=3)
    for j, (q, rr) in enumerate(((((434, 366), (466, 396), (502, 452), (524, 516), (532, 560)), (5.6, 1.8)), (((440, 416), (474, 454), (502, 512), (516, 566)), (4.8, 1.6)), (((453, 462), (484, 506), (504, 560), (510, 598)), (4., 1.4)), (((468, 508), (490, 546), (500, 590)), (3.2, 1.2)), (((479, 548), (493, 580), (500, 612)), (2.4, 1.)))):
        x = b(MP, mp, q, rr, seed=j+3)
        if j < 2:
            a = T.punkt(x, .4); a = ((a[0]-FX)/FK, (a[1]-FY)/FK); b(MP, x, (a, (a[0]+22, a[1]+18), (a[0]+36, a[1]+50)), (2.4, 1.), p=2, seed=j)
    b(MP, mp, ((436, 354), (408, 350), (378, 358), (352, 366)), (3.6, 2.2), do=c1, seed=8)                                 # gałązka stożka – zespolenie z prawą
    b(MP, mp, ((440, 420), (412, 432), (386, 460), (370, 494)), (3.2, 1.2), seed=9); b(MP, mp, ((456, 474), (426, 492), (402, 524)), (2.8, 1.1), seed=10); b(MP, mp, ((474, 528), (446, 544), (424, 572)), (2.3, 1.), p=2, seed=11)
    for y, L in ((396, 30), (448, 28), (504, 24)):                                                                    # gałęzie przegrodowe przednie – w głąb
        a = min(mp['c'], key=lambda q: abs(q[1]-F_((0, y))[1])); a = ((a[0]-FX)/FK, (a[1]-FY)/FK)
        b(MP, mp, (a, (a[0]-L*.6, a[1]+8), (a[0]-L*1.3, a[1]+26)), (2.4, 1.4), p=3, zakryte=[(.15, 1)], kret=0)
    # ================= tył
    W = dict(w='tyl'); b = lambda i, od, q, rr, **kw: N(i, r(*q), rr, od=od, z=6, **{**dict(kret=.8, w='tyl'), **kw})
    lt = N('luk-aorty', r((330, 150), (316, 100), (272, 70), (222, 78), (186, 112)), [27, 27, 26, 25, 24], z=5, poczatek='cienki', koniec='przeciety', pod=[KT['tpp'], KT['tpl']], **W)
    for i, q, rr in (('pien-ramienno-glowowy', ((306, 88), (322, 52), (330, 18)), (13, 12)), ('t-szyjna-wspolna', ((272, 70), (270, 40), (272, 10)), (9, 8.5)), ('t-podobojczykowa', ((236, 74), (226, 44), (216, 16)), (10, 9.5))):
        N(i, r(*q), rr, od=lt, z=5, koniec='przeciety', p=2, **W)
    go = N('g-okalajaca', r((111, 342), (152, 346), (194, 360), (216, 378), (224, 420), (224, 474), (216, 520)), [5.4, 5.2, 4.8, 4.2, 3.2, 2.2, 1.2], z=6, poczatek='laczy', kret=.7, **W)
    b('g-okalajaca', go, ((124, 343), (112, 400), (112, 466), (126, 526)), (3.4, 1.2)); b('g-okalajaca', go, ((168, 350), (162, 412), (166, 480), (182, 548)), (3.4, 1.2), seed=2); b('g-okalajaca', T.czesci[-1], ((163, 430), (180, 470), (194, 520)), (1.8, .8), p=3)
    b('g-okalajaca', go, ((148, 346), (156, 312), (182, 276), (204, 240)), (2.2, .9), p=2, seed=3); b('g-okalajaca', go, ((206, 366), (232, 330), (262, 306)), (1.8, .8), p=3, seed=4)
    wp = N(WP, r((460, 415), (424, 428), (372, 420), (322, 404)), (5.8, 5.2), z=6, poczatek='laczy', kret=.6, **W)
    N(WP, r((322, 404), (298, 395), (274, 389), (256, 396), (250, 424), (252, 474)), (4.6, 1.3), od=wp, z=6, klin=False, kret=.5, **W)              # druga gałąź – dalej w bruździe wieńcowej
    b(WP, wp, ((424, 428), (416, 466), (392, 512)), (2.8, 1.), seed=2); b(WP, wp, ((380, 422), (372, 458), (346, 508)), (2.6, 1.), seed=3)
    b(WP, wp, ((440, 422), (454, 384), (450, 344), (440, 312)), (2.2, .9), p=2, seed=4)
    mt = N('g-miedzykomorowa-tylna', r((322, 404), (304, 456), (272, 516), (238, 568), (212, 606)), [4.8, 4.4, 3.6, 2.7, 1.7], od=wp, z=6, klin=False, kret=.8, **W)
    for j, (q, rr) in enumerate(((((312, 436), (334, 470), (338, 522)), (2.3, .9)), (((290, 484), (310, 514), (308, 554)), (2., .8)), (((262, 530), (276, 556), (270, 580)), (1.6, .7)), (((306, 450), (280, 468), (262, 500)), (2.2, .9)), (((280, 502), (254, 516), (236, 542)), (1.8, .8)), (((250, 550), (224, 562), (204, 584)), (1.5, .7)))):
        b('g-miedzykomorowa-tylna', mt, q, rr, seed=j+1, p=1 if j in (0, 3) else 2)
    for y in (450, 500, 550):                                                                                         # gałęzie przegrodowe tylne
        a = min(mt['c'], key=lambda q: abs(q[1]-R_((0, y))[1])); a = ((a[0]-RX)/RK_, (a[1]-RY)/RK_); b('g-miedzykomorowa-tylna', mt, (a, (a[0]+10, a[1]-14), (a[0]+16, a[1]-34)), (1.6, 1.), p=3, zakryte=[(.15, 1)], kret=0)
    # ================= podpisy
    p = lambda i, x, y, k, c, w='przod', pr=1: T.podpis(i, x, y, k, (F_ if w == 'przod' else R_ if w == 'tyl' else (lambda q: q))(c), pr, w=w)
    p('aorta-wstepujaca', 222, 160, 'p', (252, 196)); p(WP, 196, 548, 'p', (182, 438)); p('t-wiencowa-lewa', 916, 226, 'l', (398, 299)); p('g-okalajaca', 916, 356, 'l', (526, 352)); p(MP, 916, 500, 'l', (442, 424))
    p('g-okalajaca', 48, 960, 'p', (112, 420), 'tyl'); p('g-miedzykomorowa-tylna', 432, 1020, 'l', (262, 532), 'tyl'); p(WP, 432, 916, 'l', (424, 427), 'tyl')
    p('luk-aorty', 700, 178, 'l', (404, 96), pr=2); p('pien-ramienno-glowowy', 390, 40, 'p', (252, 40), pr=2); p('t-szyjna-wspolna', 580, 30, 'l', (333, 26), pr=2); p('t-podobojczykowa', 680, 66, 'l', (396, 30), pr=2)
    t = lambda n, x, y, k, c, la=None, pr=2, TT=F_: T.napis_tla(n, x, y, k, TT(c), la, pr)
    t('żyła główna górna', 300, 110, 'p', (166, 110), 'vena cava superior'); t('uszko prawe', 240, 300, 'p', (200, 290), 'auricula dextra'); t('przedsionek prawy', 210, 480, 'p', (112, 420), 'atrium dextrum'); t('pień płucny', 700, 420, 'l', (380, 230), 'truncus pulmonalis')
    t('uszko lewe', 860, 420, 'l', (486, 300), 'auricula sinistra'); t('komora prawa', 480, 690, 's', (300, 470), 'ventriculus dexter'); t('komora lewa', 880, 660, 'l', (548, 520), 'ventriculus sinister'); t('koniuszek serca', 860, 820, 'l', (548, 622), 'apex cordis'); t('wcięcie koniuszka serca', 700, 836, 'p', (488, 627), 'incisura apicis cordis')
    t('przedsionek lewy', 20, 850, 'p', (180, 250), 'atrium sinistrum', TT=R_); t('żyła główna dolna', 400, 850, 'l', (386, 348), 'vena cava inferior', TT=R_); t('żyły płucne', 20, 790, 'p', (76, 208), 'venae pulmonales', TT=R_); t('bruzda wieńcowa', 400, 800, 'l', (280, 386), 'sulcus coronarius', 3, TT=R_)
    T.przejscie('aorta-piersiowa', 'luk-aorty', 745, 124, 'p', 'Łuk aorty')
    return T
if __name__ == '__main__':
    podklad(); naczynia().zapisz()
