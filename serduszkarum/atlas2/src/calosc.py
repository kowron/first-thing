#!/usr/bin/env python3
"""Tablica 1 „calosc”: postać od przodu, szkielet, serce i zarys narządów, pnie tętnic, pola okolic."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T1_wspolne import *
from _T1_serce import serce_przod
H = 1500; k = 8.11
def B(p): return (500+p[0]*k, 1457-p[1]*k)
def bb(*q): return [B(p) for p in q]

def relief():
    r = []
    for s in (1, -1):
        bl = lambda x, h, sx, sy, kat, a: r.append(('b', *B((s*x, h)), sx*k, sy*k, kat*s, a*1.5))
        li = lambda pts, sz, a: r.append(('l', [B((s*x, h)) for x, h in pts], sz*k, a*1.5))
        bl(8.2, 131.5, 5.6, 3.6, 12, 13); li([(1.0, 126.9), (6, 125.4), (11, 126.2), (15, 130)], 1.1, -5)
        bl(20.8, 136.5, 2.6, 4.6, -14, 9); li([(12.5, 143), (15.2, 137), (17, 131.5)], 1.2, -4)
        li([(2.2, 143.0), (8, 144.2), (15, 144.6)], 1.0, 4); li([(4.5, 146), (9, 146.2), (13, 146)], 1.4, -4)
        li([(1.8, 143.8), (3.6, 148), (5.4, 153)], 1.3, 5)
        li([(1.5, 125.5), (6, 119.5), (11.5, 112.5)], 1.6, -4); li([(6.3, 122), (6.9, 113), (6.0, 103), (3.4, 94)], 1.5, -4)
        bl(3.3, 116, 2.4, 9, 0, 5)
        bl(21.4, 123.5, 1.9, 5.2, -14, 8); bl(28.4, 102.2, 1.8, 4.2, -20, 7); bl(24.4, 101.5, 1.5, 4.2, -20, 5)
        li([(12.8, 98.6), (8, 94.6), (3.0, 90.5)], 1.3, -6)
        bl(10.2, 71, 3.4, 10, -4, 9); bl(6.2, 56.5, 1.6, 3.2, 14, 8); bl(12.6, 60.5, 1.5, 5, -6, 6)
        bl(9.1, 51, 1.9, 2.0, 0, 9); bl(8.9, 45.2, 1.3, 1.8, 0, 5); li([(8.4, 43), (7.9, 30), (7.8, 13)], 1.2, 4)
        bl(5.0, 34.5, 1.2, 5, 0, 6); bl(12.8, 35, 1.1, 6, 0, 5); bl(5.6, 9.0, .8, 1.0, 0, 6); bl(11.8, 8.4, .7, 1.0, 0, 6)
        for x, h in ((6.0, -.9), (7.9, -1.1), (9.7, -.9), (11.35, -.45), (12.8, .2)): bl(x, h, .55, .7, 0, 4)
    r.append(('l', bb((0, 141.5), (0, 134), (0, 127)), 1.3*k, -5)); r.append(('l', bb((0, 124), (0, 114), (0, 106)), 1.0*k, -4)); r.append(('b', *B((0, 105.2)), .6*k, .7*k, 0, -9))
    return r

CIALO = GL = None; K = {}
def podklad():
    global CIALO, GL
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho='--naczynia' in sys.argv)
    c, g, uszy = obrys(); CIALO, GL = pkt(c, B), pkt(g, B)
    SK = ('#cfa88a', '#f3dcc7', '#fdf1e3', '#93694c')
    P.cien(CIALO, 9, 13, 16, .2)
    rzezba(P, CIALO, relief(), SK, H0=46, moc=.62)
    for u in uszy: P.bryla(pkt(u, B), SK, r=5, wyp=.6, kontur=1.4)
    rzezba(P, GL, (), SK, H0=46, moc=.62, cien=(3, 9, 8, .28))
    if not P.sucho:                                      # spokojny manekin: łuk brwi, nos, usta
        for s in (1, -1):
            P.plama(pkt(elipsa(s*3.0, 162.1, 1.7, .8, -4*s), B), '#a87a5e', .26, 5); P.kreska(bb((s*1.7, 161.9), (s*3.0, 161.5), (s*4.4, 162.0)), '#8a5c44', 2.0, .5)
        P.plama(pkt(elipsa(.75, 159.8, .5, 1.6, 4), B), '#a87a5e', .24, 3); P.plama(pkt(elipsa(-.35, 159.8, .4, 1.7), B), '#fff6ec', .5, 2.5)
        P.kreska(bb((-1.2, 158.9), (-.5, 158.4), (0, 158.55), (.5, 158.4), (1.2, 158.9)), '#8a5c44', 1.8, .5)
        P.plama(pkt(elipsa(0, 156.1, 1.9, .75), B), '#c98573', .3, 2.4); P.kreska(bb((-2.2, 156.2), (-.8, 156.25), (0, 156.05), (.8, 156.25), (2.2, 156.2)), '#8f5142', 1.8, .6); P.plama(pkt(elipsa(0, 154.6, 1.2, .3), B), '#a87a5e', .22, 2.5)
    mozgowie(P, B, k, .78)
    kosciec(P, B, k, .55)
    narzady(P, B, k, .5)
    ks = k/36.5; K.update(serce_przod(P, lambda p: B(((p[0]-95)/36.5-3.7, 122.9+(641-p[1])/36.5)), ks))
    P.wygas(dol=16); P.zapisz('calosc')
    return P

OKOLICE = [  # n, tablice, pole na postaci (cm: x0, h górne, x1, h dolne), obie strony?, id naczynia do przejścia
 ('Głowa', ['glowa-bok', 'mozg', 'oczodol', 'jama-nosowa', 'ucho', 'szczekowa', 'jezyk-gardlo'], (-9.5, 176, 9.5, 153.2), 0, 't-szyjna-zewnetrzna'),
 ('Szyja', ['szyja', 'rdzen'], (-7.5, 153, 7.5, 145.6), 0, 't-szyjna-wspolna'),
 ('Klatka piersiowa', ['serce', 'aorta-piersiowa', 'klatka-przod'], (-12, 145.4, 12, 122.6), 0, 'aorta-wstepujaca'),
 ('Bark i pacha', ['pacha'], (12.2, 146.5, 25.5, 128.6), 1, 't-pachowa'),
 ('Ramię', ['ramie'], (17.2, 128.4, 30.5, 106.6), 1, 't-ramienna'),
 ('Brzuch', ['aorta-brzuszna', 'pien-trzewny', 'krezkowe'], (-15.5, 122.4, 15.5, 101.8), 0, 'aorta-brzuszna'),
 ('Przedramię', ['przedramie'], (22.0, 106.4, 38, 84.6), 1, 't-promieniowa'),
 ('Miednica', ['miednica-meska', 'miednica-zenska', 'krocze'], (-5.9, 101.6, 5.9, 82.6), 0, 't-biodrowa-wspolna'),
 ('Pachwina', ['pachwina'], (6.1, 101.6, 18.5, 86.6), 1, 't-biodrowa-zewnetrzna'),
 ('Ręka', ['reka'], (29, 84.4, 44, 62.5), 1, 'luk-dloniowy-powierzchowny'),
 ('Udo', ['udo'], (.6, 82.4, 18.5, 59.6), 1, 't-udowa'),
 ('Kolano', ['kolano'], (2.6, 59.4, 16.5, 41.8), 1, 't-podkolanowa'),
 ('Podudzie', ['podudzie'], (2.6, 41.6, 16.5, 12.2), 1, 't-piszczelowa-przednia'),
 ('Stopa', ['stopa'], (3, 12, 17, -3.4), 1, 't-grzbietowa-stopy')]

def naczynia():
    T = Tablica('calosc', 'Całość', H, 'calosc', None, 'cała postać od przodu')
    T.widok('przod', 'Od przodu', 0, 0, 1000, H, 'strona lewa ciała jest po prawej stronie rysunku')
    N = T.naczynie; W = dict(w='przod')
    hs = lambda X, Y: ((X-95)/36.5-3.7, 122.9+(641-Y)/36.5)
    ser = [K['kom'], K['uszL'], K['pp'], K['tpl']]
    # ---- aorta i gałęzie łuku
    aw = N('aorta-wstepujaca', bb((2.0, 131.5), (.7, 133.6), (.1, 135.6), (.2, 137.0)), (12, 11), z=5, pod=[K['kom'], K['pp'], K['uszP']], poczatek='cienki', **W)
    la = N('luk-aorty', bb((.2, 137.0), (.9, 138.5), (2.2, 139.2), (3.4, 138.8), (3.95, 137.7)), (11, 10), od=aw, z=5, klin=False, pod=[K['pp'], K['tpl']], **W)
    ap = N('aorta-piersiowa', bb((3.95, 137.7), (3.95, 135.8), (3.3, 131), (2.4, 126.5), (1.5, 122.5), (.9, 119.4)), (10, 8.6), od=la, z=5, klin=False, pod=ser, **W)
    ab = N('aorta-brzuszna', bb((.9, 119.4), (1.0, 116.2), (.75, 113.6), (.85, 111.4), (.7, 108.6), (.6, 105.7)), (8.6, 7.4), od=ap, z=5, klin=False, **W)
    pr = N('pien-ramienno-glowowy', bb((.7, 138.1), (-.5, 140.4), (-2.0, 142.7)), (6.2, 5.8), od=la, z=5, **W)
    OB = pkt(KS['oboj'], B) if KS else None; OBP = pkt(lustro(KS['oboj']), B)
    psP = N('t-podobojczykowa-prawa', bb((-2.0, 142.7), (-3.6, 144.7), (-6.0, 145.6), (-8.7, 145.0), (-10.9, 143.3)), (5.2, 4.6), od=pr, z=5, klin=False, pod=OBP, **W)
    kwP = N('t-szyjna-wspolna-prawa', bb((-2.0, 142.7), (-2.5, 145.6), (-3.1, 148.5), (-3.7, 151.2)), (4.9, 4.5), od=pr, z=5, klin=False, **W)
    kwL = N('t-szyjna-wspolna', bb((2.0, 139.2), (2.2, 142.2), (2.7, 146.5), (3.7, 151.2)), (4.9, 4.5), od=la, z=5, **W)
    psL = N('t-podobojczykowa', bb((3.3, 138.6), (3.6, 141.8), (4.6, 144.4), (6.6, 145.6), (8.9, 145.0), (10.9, 143.3)), (5.4, 4.6), od=la, z=5, pod=OB, **W)
    # ---- naczynia parzyste: lewa strona żywa, prawa jako powtórzenie
    def strona(s):
        b = lambda *q: [B((s*x, h)) for x, h in q]; r = lambda *q: [B((s*RK(p)[0], RK(p)[1])) for p in q]
        ks = {n: pkt(g if s == 1 else lustro(g), B) for n, g in KS.items()}
        D = dict(W, tlo=s == -1); kw, ps = (kwL, psL) if s == 1 else (kwP, psP); sd = 1 if s == 1 else 1
        # głowa i szyja
        sz = N('t-szyjna-zewnetrzna', b((3.7, 151.2), (4.9, 153.4), (5.9, 156.4), (6.6, 160.0)), (3.4, 2.8), od=kw, z=6, **D)
        N('t-skroniowa-powierzchowna', b((6.6, 160.0), (6.95, 163.0), (6.75, 166.4), (6.0, 169.6)), (2.6, 1.3), od=sz, z=6, klin=False, kret=.9, **D)
        N('t-skroniowa-powierzchowna', b((6.85, 165.4), (5.9, 167.3), (4.4, 168.6)), (1.7, .9), od=T.czesci[-1], z=6, kret=.9, **D)
        N('t-twarzowa', b((4.6, 152.8), (4.9, 154.2), (4.1, 155.6), (2.9, 157.2), (1.95, 159.4), (1.55, 161.6)), (1.7, .8), od=sz, z=6, kret=1.0, p=2, **D)
        N('t-szyjna-wewnetrzna', b((3.7, 151.2), (3.6, 153.6), (3.3, 156.4), (2.9, 158.6)), (3.2, 2.8), od=kw, z=4, g=1, zakryte=[(.42, 1)], **D)
        N('t-kregowa', b((s*(4.2 if s == 1 else 3.2), 143.8 if s == 1 else 144.3), (2.7, 146.4), (2.2, 149.4), (2.1, 152.4)), (2.2, 1.9), od=ps, z=4, g=1, **D) if s == 1 else \
        N('t-kregowa', b((3.2, 144.3), (2.9, 146.6), (2.2, 149.4), (2.1, 152.4)), (2.2, 1.9), od=ps, z=4, g=1, **D)
        # kończyna górna
        pa = N('t-pachowa', b((10.9, 143.3), (13.6, 140.8), (15.9, 136.6), (17.4, 131.4)), (4.6, 4.2), od=ps, z=5, klin=False, **D)
        ra = N('t-ramienna', b((17.4, 131.4), (19.2, 124.2), (21.2, 116), (23.4, 109.4), (24.6, 105.8)), (4.2, 3.6), od=pa, z=5, klin=False, kret=.6, **D)
        gr = N('t-gleboka-ramienia', b((18.4, 127.4), (20.2, 123.4), (22.6, 118.6), (25.0, 113.4)), (2.3, 1.2), od=ra, z=4, g=1, p=2, pod=ks['kr'], kret=.8, **D)
        pm = N('t-promieniowa', b((24.6, 105.8), (27.2, 101.4), (30.6, 94.4), (33.6, 87.8))+r((250, 226), (226, 280), (214, 330), (226, 396), (268, 428)), [3.0, 2.9, 2.7, 2.5, 2.4, 2.1, 1.9, 1.8, 1.7], od=ra, z=5, zakryte=[(r((228, 290))[0], 1.)], kret=.6, **D)
        lo = N('t-lokciowa', b((24.6, 105.8), (25.4, 102.0), (27.4, 95.6), (30.4, 88.8))+r((438, 236), (426, 300), (428, 356), (440, 404)), [3.0, 2.9, 2.7, 2.5, 2.3, 2.1, 2., 1.9], od=ra, z=5, kret=.6, **D)
        lp = N('luk-dloniowy-powierzchowny', r((440, 404), (450, 456), (446, 512), (414, 556), (366, 575), (314, 562), (276, 520), (264, 478)), (1.9, 1.2), od=lo, z=5, klin=False, **D)
        N('luk-dloniowy-gleboki', r((268, 428), (312, 448), (372, 458), (424, 446), (452, 424)), (1.7, 1.1), od=pm, z=4, g=1, p=2, klin=False, **D)
        for a, x0, x1 in ((((330, 568), (318, 640), (314, 720), (321, 786)), (252, 1115), (345, 1160)), (((392, 568), (410, 650), (420, 710), (423, 772)), (405, 1160), (483, 1100)), (((440, 526), (474, 600), (500, 670), (513, 728)), (538, 1090), (590, 960))):
            c = N('tt-dloniowe-wspolne-palcow', r(*a), (1.3, 1.1), od=lp, z=5, **D)
            for x, zn in ((x0, -1), (x1, 1)): N('tt-dloniowe-wlasciwe-palcow', r(a[-1], (a[-1][0]+zn*24, a[-1][1]+60), ((a[-1][0]+x[0])/2+zn*8, (a[-1][1]+x[1])/2), x), (1.05, .6), od=c, z=5, p=2, **D)
        gk = N('t-glowna-kciuka', r((262, 426), (238, 486), (204, 560), (170, 622), (126, 740), (80, 868)), (1.4, .7), od=pm, z=4, g=1, p=2, **D)
        # tułów – gałęzie parzyste
        hn = .6 if s == 1 else -.6
        N('t-nerkowa', b((.7 if s == 1 else -.7, 115.3), (2.6, 115.0+hn*.4), (4.9, 111.9+hn)), (3.6, 3.0), od=ab, z=4, **D)
        bw = N('t-biodrowa-wspolna', b((.6 if s == 1 else -.6, 105.9), (1.9 if s == 1 else 1.1, 104.2), (3.4, 101.9), (4.2, 100.8)), (5.6, 5.1), od=ab, z=5, **D)
        N('t-biodrowa-wewnetrzna', b((4.2, 100.8), (4.5, 98.6), (4.0, 96.0), (3.3, 93.6)), (3.6, 1.9), od=bw, z=5, g=1, **D)
        bz = N('t-biodrowa-zewnetrzna', b((4.2, 100.8), (6.0, 98.4), (7.6, 95.4)), (4.8, 4.6), od=bw, z=5, klin=False, **D)
        # kończyna dolna
        ud = N('t-udowa', b((7.6, 95.4), (8.0, 90), (7.6, 82), (6.7, 73), (6.0, 65), (6.0, 60)), (4.8, 3.9), od=bz, z=5, klin=False, kret=.5, **D)
        gu = N('t-gleboka-uda', b((7.9, 91.4), (9.9, 87.6), (10.6, 80), (10.0, 71), (9.0, 62)), (3.5, 1.4), od=ud, z=4, g=1, pod=ks['udo'], **D)
        pk = N('t-podkolanowa', b((6.0, 60), (7.0, 56.4), (8.4, 51.6), (8.9, 47), (9.1, 43.2)), (3.9, 3.5), od=ud, z=5, klin=False, pod=[ks['udo'], ks['pisz'], ks['rzepka']], **D)
        pp = N('t-piszczelowa-przednia', b((9.1, 43.2), (10.3, 41.6), (11.0, 37.5), (10.7, 28), (9.9, 18), (9.2, 11.5)), (3.0, 2.3), od=pk, z=5, pod=ks['pisz'], kret=.5, **D)
        N('t-grzbietowa-stopy', b((9.2, 11.5), (8.5, 7.4), (7.6, 3.4)), (2.2, 1.5), od=pp, z=6, klin=False, **D)
        pt = N('t-piszczelowa-tylna', b((9.1, 43.2), (8.4, 38.6), (7.4, 30), (6.5, 20), (5.7, 11.5), (5.5, 7.2)), (3.1, 2.2), od=pk, z=4, g=1, pod=ks['pisz'], kret=.5, **D)
        N('t-strzalkowa', b((8.4, 38.9), (10.4, 35.6), (11.6, 29), (11.6, 19), (11.0, 10)), (2.3, 1.2), od=pt, z=4, g=1, pod=[ks['pisz'], ks['strz']], **D)
        return D
    strona(-1); strona(1)
    # ---- gałęzie trzewne nieparzyste
    pt = N('pien-trzewny', bb((.85, 118.3), (.3, 117.6), (-.4, 117.2)), (3.6, 3.3), od=ab, z=6, **W)
    N('t-watrobowa-wspolna', bb((-.4, 117.2), (-2.2, 116.8), (-3.6, 117.8), (-4.6, 119.6)), (2.6, 1.5), od=pt, z=6, p=2, **W)
    N('t-sledzionowa', bb((0, 117.4), (2.2, 118.3), (5.0, 117.5), (7.8, 118.2), (10.6, 116.6)), (2.7, 1.7), od=pt, z=6, p=2, kret=1.3, **W)
    N('t-zoladkowa-lewa', bb((.2, 117.6), (1.0, 119.6), (2.2, 120.8), (3.0, 119.4), (3.2, 117.2)), (1.9, 1.0), od=pt, z=6, p=2, **W)
    kg = N('t-krezkowa-gorna', bb((.8, 116.6), (.5, 113.4), (-.7, 109.6), (-3.2, 105.4), (-6.8, 101.4)), (3.4, 1.5), od=ab, z=6, **W)
    for a, c, e in (((.35, 112.2), (2.4, 109.6), (4.2, 106)), ((-.5, 110.2), (1.6, 106.8), (2.4, 102.6)), ((-1.9, 107.4), (-.4, 104), (-.2, 100.4)), ((-.2, 111), (-3.4, 109.6), (-7.2, 108.4)), ((-2.4, 106.8), (-5.4, 105.8), (-8.2, 105.4))):
        N('t-krezkowa-gorna', bb(a, c, e), (1.5, .8), od=kg, z=6, p=2, kret=.8, **W)
    kd = N('t-krezkowa-dolna', bb((.65, 110.2), (2.4, 107.0), (3.2, 103), (2.4, 99), (1.0, 95.4)), (2.4, 1.2), od=ab, z=6, **W)
    N('t-krezkowa-dolna', bb((1.7, 108.4), (5.2, 107.6), (9.0, 108.4)), (1.4, .8), od=kd, z=6, p=2, **W)
    # ---- podpisy (po prawej stronie rysunku)
    q = lambda i, x, y, c, p=1, k='l': T.podpis(i, x, y, k, B(c), p, w='przod')
    q('luk-aorty', 356, 196, (1.4, 139), 1, 'p'); q('pien-ramienno-glowowy', 330, 262, (-1, 141), 2, 'p')
    q('t-szyjna-wspolna', 640, 186, (3.0, 148)); q('t-podobojczykowa', 724, 268, (7.8, 145.5)); q('t-pachowa', 770, 352, (15.4, 137.6)); q('t-ramienna', 800, 452, (20.4, 119.5))
    q('aorta-brzuszna', 800, 552, (.65, 110)); q('t-promieniowa', 838, 652, (31.6, 92)); q('t-lokciowa', 880, 752, (28.8, 92.4))
    q('t-biodrowa-wspolna', 660, 690, (3.0, 102.6), 2); q('t-udowa', 672, 976, (6.4, 69)); q('t-gleboka-uda', 672, 900, (10.4, 78), 2)
    q('t-podkolanowa', 654, 1052, (8.6, 50.6)); q('t-piszczelowa-przednia', 652, 1172, (10.8, 32)); q('t-piszczelowa-tylna', 652, 1268, (6.6, 21)); q('t-grzbietowa-stopy', 652, 1392, (8.4, 7))
    q('aorta-wstepujaca', 356, 330, (.1, 135.8), 2, 'p'); q('aorta-piersiowa', 660, 400, (1.4, 122), 2); q('pien-trzewny', 330, 520, (0, 117.4), 2, 'p'); q('t-nerkowa', 660, 560, (3.2, 114.6), 2); q('t-krezkowa-gorna', 330, 600, (-.5, 110.2), 2, 'p'); q('t-krezkowa-dolna', 660, 630, (3, 104.6), 2)
    q('t-biodrowa-zewnetrzna', 680, 736, (6.4, 97.8), 2); q('t-biodrowa-wewnetrzna', 390, 730, (4.2, 97), 2, 'p'); q('t-szyjna-zewnetrzna', 640, 160, (6.2, 157.6), 2); q('t-skroniowa-powierzchowna', 640, 90, (6.8, 166), 2); q('t-twarzowa', 640, 126, (3, 157), 2)
    q('t-szyjna-wspolna-prawa', 360, 230, (-3, 148.4), 2, 'p'); q('t-podobojczykowa-prawa', 300, 290, (-7, 145.6), 2, 'p'); q('luk-dloniowy-powierzchowny', 880, 846, (37.6, 74.8), 2); q('t-strzalkowa', 652, 1330, (11.4, 18), 2)
    for i, x, y, c, k_ in (('t-kregowa', 380, 180, (2.4, 148.6), 'p'), ('t-szyjna-wewnetrzna', 380, 150, (3.5, 154.2), 'p'), ('t-sledzionowa', 650, 520, (7.8, 118), 'l'), ('t-watrobowa-wspolna', 340, 480, (-3.4, 117.6), 'p'), ('t-zoladkowa-lewa', 650, 480, (2.2, 120.8), 'l'),
        ('t-gleboka-ramienia', 760, 420, (21.4, 121), 'l'), ('luk-dloniowy-gleboki', 660, 880, (36.0, 79.4), 'p'), ('t-glowna-kciuka', 880, 800, (39.4, 77.4), 'l'), ('tt-dloniowe-wspolne-palcow', 720, 960, (37.4, 71), 'p'), ('tt-dloniowe-wlasciwe-palcow', 860, 960, (39.4, 68), 'l')): q(i, x, y, c, 3, k_)
    # ---- przyciski okolic (lewy brzeg)
    pola = []
    for j, (n, tt, (x0, h0, x1, h1), ob, i) in enumerate(OKOLICE):
        y = [96, 196, 300, 392, 484, 576, 668, 760, 866, 966, 1062, 1156, 1268, 1400][j]
        (X0, Y0), (X1, Y1) = B((x0, h0)), B((x1, h1)); T.przejscie(tt[0], i, 92, y, 'p', n)
        pola.append(dict(id=tt[0], n=n, t=tt[0], tt=tt, x=round(X0), y=round(Y0), w=round(X1-X0), h=round(Y1-Y0), np=[92, y, 's'], **({'oba': 1} if ob else {})))
    return T, pola

if __name__ == '__main__':
    podklad(); T, pola = naczynia(); T.zapisz()
    f = A+'/tablice/calosc.json'; d = json.load(open(f)); d['pola'] = pola; json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
