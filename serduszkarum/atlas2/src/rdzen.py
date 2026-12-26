#!/usr/bin/env python3
"""Tablica 13 „rdzen”: rdzeń kręgowy od przodu (trzony zdjęte), od tyłu i przekrój w odcinku piersiowym. Fakty: Bochenek t. V, s. 305–307, 361–364."""
from _T4_wspolne import *
SZKIC, BEZ_TLA = '--szkic' in sys.argv, '--naczynia' in sys.argv
H = 1190
CX = 300; TX = 800; PX, PY = 780, 0
K = {'wyr': [], 'zeb': [], 'pop': []}
def s_(s, q, y=0, cx=CX): return [(cx+s*p[0], y+p[1]) for p in q]
CY = [232+i*88 for i in range(7)]              # C1–C7
TYv = [904, 1024, 1144]                          # kręgi piersiowe
GABKA = ('#b98f63', '#e7cfa0', '#f6e6c4', '#94703f')
PLYN = ('#8c8178', '#bfb3a8', '#ddd3c8', '#6b6058')
RP = [(74, 40), (150, 42), (190, 37), (232, 39), (320, 41), (470, 47), (590, 47), (700, 43), (806, 36)]   # rdzeń: y, pół szerokości

def os_rdzenia(a, b): 
    q = [(y, r) for y, r in RP if a <= y <= b]; return [(CX, y) for y, _ in q], [r for _, r in q]

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA)
    kz = lambda g, r, **kw: P.bryla(g, kw.pop('pal', 'kosc'), r=r, **{**dict(faktura=.34, ziarno=9, plamy=1.3, kontur=1.5, cien=(4, 6, 7, .32)), **kw})
    def ciecie(g):                                  # przekrojona kość: blaszka zbita + istota gąbczasta
        P.bryla(g, 'kosc', r=5, wyp=.6, kontur=1.4, cien=(2, 3, 4, .35)); P.bryla(g.buffer(-4), GABKA, r=3, wyp=.35, faktura=2.6, ziarno=3.2, kontur=.6, konturop=.4)
    # ================================================= OD PRZODU
    # ---- odcinek szyjny: tylna ściana kanału (łuki kręgów i więzadła żółte)
    kan = box(CX-76, 196, CX+76, 812)
    P.bryla(kan, ('#8a6f45', '#cdb27a', '#e6d3a4', '#6f5636'), r=30, wyp=-.6, kontur=0)
    for i, y in enumerate(CY): kz(ksztalt(s_(1, [(-80, -22), (0, -28), (80, -22), (82, 20), (0, 30), (-82, 20)], y)), 14, wyp=.6, cien=(2, 5, 6, .35))
    # kość potyliczna (brzeg otworu wielkiego)
    for s in (1, -1):
        g = ksztalt(s_(s, [(62, 96), (100, 74), (170, 78), (222, 108), (216, 150), (176, 176), (128, 188), (92, 184), (70, 160)])); K.setdefault('pot', []).append(g)
        kz(g, 26); ciecie(ksztalt(s_(s, [(66, 100), (100, 80), (166, 84), (212, 110), (180, 118), (130, 108), (92, 112), (76, 122)])))
    # wyrostki poprzeczne i nasady łuków
    for s in (1, -1):
        for i, y in enumerate(CY):
            if i == 0: q = [(74, -22), (104, -34), (146, -30), (188, -14), (196, 4), (172, 18), (132, 24), (100, 28), (76, 20)]
            elif i == 1: q = [(74, -26), (108, -30), (150, -16), (166, 2), (152, 18), (112, 28), (78, 24)]
            elif i == 6: q = [(74, -26), (110, -28), (160, -20), (198, -8), (200, 8), (164, 16), (112, 24), (78, 24)]
            else: q = [(74, -25), (106, -28), (140, -25), (166, -17), (172, -2), (160, 10), (172, 17), (152, 27), (122, 22), (100, 26), (78, 24)]
            g = ksztalt(s_(s, q, y)); kz(g, 17, wyp=.85)
            if i < 6: K['wyr'].append(g)
            if 1 < i < 6: P.kreska(s_(s, [(112, 4), (136, 1), (162, 4)], y), '#8a6f4a', 5, .35)       # rowek nerwu między guzkami
            ciecie(affinity.scale(Point(CX+s*90, y).buffer(1, 24), 12, 19))
    # ---- odcinek piersiowy
    kan2 = box(CX-54, 846, CX+54, 1190); P.bryla(kan2, ('#8a6f45', '#cdb27a', '#e6d3a4', '#6f5636'), r=24, wyp=-.6, kontur=0)
    for y in TYv: kz(ksztalt(s_(1, [(-58, -36), (0, -44), (58, -36), (60, 26), (0, 46), (-60, 26)], y)), 16, wyp=.6, cien=(2, 5, 6, .35))
    for s in (1, -1):
        for i, y in enumerate(TYv):
            kz(ksztalt(s_(s, [(52, -28), (92, -26), (128, -34), (158, -28), (160, -8), (132, 2), (92, 10), (56, 22)], y)), 16, wyp=.8)      # wyrostek poprzeczny
            g = szereg(s_(s, [(66, -46), (92, -40), (124, -28), (162, -16), (206, 4), (250, 30)], y), [15, 13, 11.5, 13.5, 13, 13])
            kz(g, 12, wyp=.95, cien=(4, 7, 7, .4)); K['zeb'].append(g)
            ciecie(affinity.scale(Point(CX+s*66, y+2).buffer(1, 24), 11, 24))
    for s in (1, -1):
        for y in TYv[:2]:
            q1 = [(104, -12), (150, -4), (180, 6), (212, 20), (246, 42)]; q2 = [(104, 76), (150, 84), (180, 92), (212, 104), (246, 124)]
            P.miesien(s_(s, q1, y), s_(s, q2, y), n=30, w_moc=.8, r=14, cien=None, op=.80, kontur=.4, wtop=(ksztalt(s_(s, [(60, -50), (142, -50), (150, 40), (142, 130), (60, 130)], y)), 11))
        for i, y in enumerate(TYv): kz(K['zeb'][i if s > 0 else i+3], 12, wyp=.95, cien=(3, 5, 5, .35))
    # ---- opona twarda rozcięta i odwinięta, przestrzeń podpajęczynówkowa
    for a, b_, w in ((186, 812, 64), (846, 1190, 45)):
        P.bryla(box(CX-w, a, CX+w, b_), PLYN, r=16, wyp=-.6, kontur=0, op=.94)
    rnd = random.Random(9)
    for s in (1, -1):
        for a, b_, w in ((168, 812, 60), (846, 1190, 42)):
            ys = np.arange(a, b_+20, 11); kor = [(CY[i]+CY[i+1])/2+2 for i in range(6)]+[y+44 for y in TYv]; rek = lambda y: max(math.exp(-((y-k)/13)**2) for k in kor)
            q = [(CX+s*(w-5+rnd.uniform(-2, 2)+9*rek(y)), y) for y in ys]+[(CX+s*(w+11+rnd.uniform(-2, 2)+13*rek(y)), y) for y in ys[::-1]]
            P.bryla(ksztalt(q).intersection(box(0, a, 1000, b_)), OPONA, r=5, wyp=.7, cien=(3, 4, 5, .35), kontur=1.2, op=.96)
    # ---- rdzeń przedłużony, most, rdzeń kręgowy
    L, r = os_rdzenia(0, 806); rd = szereg(L, r).intersection(box(0, 60, 1000, 808))
    wl = [[(CX+j*3.2, y) for y in range(64, 806, 40)] for j in range(-14, 15)]
    def rdzen(g, ya, yb, w):
        P.bryla(g, PIEN, r=w*.8, wyp=.85, cien=(5, 6, 7, .42), kontur=1.5, wlokna=wl if ya < 500 else [[(CX+j*3.2, y) for y in range(ya, yb, 40)] for j in range(-10, 11)], w_moc=.35)
        P.kreska([(CX, y) for y in np.linspace(ya+4, yb-4, 14)], '#5b4334', 3.2, .7)
    rdzen(rd, 74, 806, 44)
    for s in (1, -1):                              # piramidy, oliwki
        P.bryla(szereg(s_(s, [(14, 84), (18, 112), (15, 150), (9, 186)]), [10, 13, 10, 5]), PIEN, r=10, wyp=.7, kontur=.8, konturop=.4)
        P.bryla(affinity.scale(Point(CX+s*34, 118).buffer(1, 24), 7.5, 23), PIEN, r=8, wyp=.8, kontur=.8, konturop=.55)
    most = ksztalt(s_(1, [(-96, 20), (0, 14), (96, 20), (104, 44), (84, 66), (40, 76), (0, 78), (-40, 76), (-84, 66), (-104, 44)]))
    P.bryla(most, PIEN, r=26, wyp=.8, cien=(4, 6, 7, .4), kontur=1.5, wlokna=[[(x, y+(x-CX)**2*.0009) for x in range(CX-100, CX+101, 20)] for y in range(14, 80, 4)], w_moc=.9)
    rd2 = box(CX-33, 850, CX+33, 1190).intersection(szereg([(CX, 830), (CX, 1200)], [33, 33])); rdzen(rd2, 850, 1186, 33)
    P.bryla(affinity.scale(Point(CX, 808).buffer(1, 32), 36, 8), ISTOTA_B, r=3, wyp=.3, kontur=1.2); P.bryla(affinity.scale(Point(CX, 851).buffer(1, 32), 33, 8), ISTOTA_B, r=3, wyp=.3, kontur=1.2)
    for yy in (808, 851): P.bryla(gladko(unary_union([affinity.scale(Point(CX+s*11, yy).buffer(1, 16), 6, 4.4) for s in (1, -1)]+[box(CX-8, yy-1.2, CX+8, yy+1.2)]), .5), ISTOTA_S, r=2, wyp=.3, kontur=.4)
    # ---- nerwy rdzeniowe: korzenie przednie, zwoje, pień w otworze międzykręgowym
    def korzen(s, y, w, xg, n=5, dy=16):
        for j in range(n):
            P.bryla(szereg(s_(s, [(w*.52, y-26+j*7), (w*.9, y-20+j*6), (xg-22, y-3+j*1.2), (xg-8, y)]), [1.3, 1.5, 1.5, 1.6]), NERW, r=2, kontur=.7, konturop=.6, cien=(1, 2, 2, .3))
        P.bryla(szereg(s_(s, [(xg-14, y-1), (xg, y+1), (xg+14, y+5), (xg+36, y+dy)]), [5, 9, 7, 6.5]), NERW, r=7, wyp=.9, kontur=1.1, cien=(2, 4, 4, .35), wtop=(Point(CX+s*(xg+40), y+dy+3).buffer(12), 5))
    for s in (1, -1):
        for i in range(6): korzen(s, (CY[i]+CY[i+1])/2+2, 43, 92)
        for y in TYv[:2]: korzen(s, y+44, 33, 74, n=4, dy=10)
    # ================================================= OD TYŁU
    kan3 = ksztalt([(TX-92, 60), (TX+92, 60), (TX+98, 200), (TX+92, 400), (TX+94, 566), (TX-94, 566), (TX-92, 400), (TX-98, 200)])
    P.bryla(kan3, PLYN, r=22, wyp=-.6, kontur=0, wtop=(unary_union([box(600, 0, 1000, 62), box(600, 552, 1000, 700)]), 10))
    kon = (unary_union([box(600, 0, 1000, 56), box(600, 556, 1000, 700)]), 9)
    for s in (1, -1):
        for y in (262, 372, 482):                  # przecięte łuki kręgów
            ciecie(ksztalt(s_(s, [(96, -30), (118, -34), (132, -8), (130, 22), (112, 32), (96, 26), (92, 0)], y, TX)))
        ys = np.arange(150, 570, 11); rek = lambda y: max(math.exp(-((y-k)/14)**2) for k in (228, 338, 448))
        q = [(TX+s*(74+rnd.uniform(-2, 2)+9*rek(y)), y) for y in ys]+[(TX+s*(94+rnd.uniform(-2, 2)+13*rek(y)), y) for y in ys[::-1]]
        P.bryla(ksztalt(q), OPONA, r=5, wyp=.7, cien=(3, 4, 5, .35), kontur=1.2, wtop=kon)
    rt = szereg([(TX, 50), (TX, 96), (TX, 140), (TX, 200), (TX, 300), (TX, 420), (TX, 575)], [58, 60, 50, 44, 46, 51, 52])
    K['rt'] = rt; P.cien(rt.intersection(box(600, 66, 1000, 540)), 6, 8, 8, .42)
    P.bryla(rt, PIEN, r=40, wyp=.85, kontur=1.6, wtop=kon, wlokna=[[(TX+j*3.6, y) for y in range(60, 576, 40)] for j in range(-13, 14)], w_moc=.35)
    # dół równoległoboczny (dolny kąt), pęczki i guzki
    P.bryla(ksztalt([(TX-34, 40), (TX+34, 40), (TX+30, 70), (TX+12, 98), (TX, 112), (TX-12, 98), (TX-30, 70)]), ('#8b7063', '#c4a998', '#e4d0c1', '#64493d'), r=14, wyp=-.6, kontur=1.2, wtop=kon)
    for s in (1, -1):
        P.bryla(szereg(s_(s, [(8, 112), (12, 128), (9, 160), (6, 220)], 0, TX), [6, 10, 7, 3]), PIEN, r=8, wyp=.6, kontur=.7, konturop=.4)
        P.bryla(szereg(s_(s, [(30, 92), (28, 124), (22, 165), (18, 225)], 0, TX), [8, 11, 8, 3]), PIEN, r=8, wyp=.6, kontur=.7, konturop=.4)
        P.kreska(s_(s, [(13, 180), (15, 300), (17, 420), (17, 560)], 0, TX), '#7d6048', 1.8, .45)
        P.kreska(s_(s, [(36, 150), (31, 220), (33, 320), (37, 430), (37, 560)], 0, TX), '#5b4334', 2.6, .6)
    P.kreska([(TX, y) for y in range(118, 570, 30)], '#5b4334', 3, .7)
    K['kt'] = []
    for s in (1, -1):
        for y in (208, 318, 428):
            for j in range(6):
                g = szereg(s_(s, [(33, y-26+j*9), (46, y-20+j*8), (74, y+6+j*3), (98, y+20)], 0, TX), [1.5, 1.7, 1.7, 2]); K['kt'].append(g)
                P.bryla(g, NERW, r=2, kontur=.8, konturop=.6, cien=(1, 2, 2, .3))
            P.bryla(szereg(s_(s, [(94, y+18), (112, y+22), (132, y+28), (156, y+36)], 0, TX), [6, 10.5, 8, 7]), NERW, r=8, wyp=.9, kontur=1.1, cien=(2, 4, 4, .35), wtop=(Point(TX+s*160, y+38).buffer(12), 5))
    # ================================================= PRZEKRÓJ (Th; widok od dołu, przód u góry)
    x = PX; m = lambda s, q: [(x+s*a, b_) for a, b_ in q]
    # mięśnie grzbietu, skóra
    ob = ksztalt([(x-205, 985), (x-212, 1060), (x-180, 1140), (x-90, 1172), (x, 1178), (x+90, 1172), (x+180, 1140), (x+212, 1060), (x+205, 985), (x+120, 950), (x-120, 950)])
    pol = (box(x-400, 900, x-46, 1300), 9); P.cien(ob.intersection(box(x-20, 0, 1000, 1300)), 5, 8, 10, .25)
    P.bryla(ob, 'skora', r=16, wyp=.6, kontur=1.4, wtop=pol); P.bryla(ob.buffer(-8), ('#c9a676', '#eed9b0', '#faedd0', '#93703f'), r=8, wyp=.35, faktura=.9, ziarno=6, kontur=.6, konturop=.3, wtop=pol)
    MI = ('#8f4d47', '#cf9b8d', '#ebc3b4', '#6b3733')
    for s in (1,):
        for n, q in (('pol', [(16, 1000), (46, 990), (66, 1010), (62, 1070), (40, 1120), (18, 1138), (14, 1070)]), ('naj', [(76, 1002), (108, 992), (132, 1012), (134, 1070), (112, 1122), (62, 1140), (72, 1080)]), ('bio', [(142, 1008), (172, 1000), (192, 1030), (182, 1086), (150, 1118), (126, 1124), (144, 1070)])):
            g = ksztalt(m(s, q)); P.bryla(g, MI, r=12, wyp=.5, faktura=.9, ziarno=4, kontur=1.3, cien=(1, 2, 3, .3))
    # żebra i stawy
    for s in (1, -1):
        g = szereg(m(s, [(118, 868), (146, 896), (170, 930), (190, 942)]+([(204, 938)] if s > 0 else [])), [20, 14, 14, 16]+([16] if s > 0 else []))
        kz(g, 13, wyp=.8); K['zp%d' % s] = g
        ciecie(affinity.rotate(affinity.scale(Point(m(s, [(204 if s > 0 else 190, 938 if s > 0 else 942)])[0]).buffer(1, 24), 9, 15), -s*20))
    # łuk kręgu z wyrostkami (przekrój na poziomie otworów międzykręgowych)
    luk = unary_union([ksztalt([(x-14, 1000), (x+14, 1000), (x+9, 1060), (x+7, 1120), (x, 1132), (x-7, 1120), (x-9, 1060)])]+[ksztalt(m(s, [(4, 996), (40, 976), (62, 950), (84, 944), (100, 960), (140, 978), (152, 994), (140, 1006), (96, 996), (60, 1002), (20, 1020), (0, 1030)])) for s in (1, -1)])
    luk = gladko(luk, 3); K['luk'] = luk; kz(luk, 12, wyp=.7); P.bryla(luk.buffer(-7), GABKA, r=3, wyp=.35, faktura=2.6, ziarno=3.4, kontur=.6, konturop=.4)
    # trzon
    tr = ksztalt([(x, 728), (x+60, 734), (x+108, 764), (x+124, 812), (x+112, 860), (x+76, 884), (x+34, 880), (x, 872), (x-34, 880), (x-76, 884), (x-112, 860), (x-124, 812), (x-108, 764), (x-60, 734)])
    kz(tr, 14, wyp=.7); P.bryla(tr.buffer(-7), GABKA, r=5, wyp=.35, faktura=2.8, ziarno=4.2, kontur=.7, konturop=.4); K['tr'] = tr
    # kanał: opona, przestrzeń, rdzeń z istotą szarą
    P.bryla(affinity.scale(Point(x, 933).buffer(1, 40), 58, 47), ('#c9a676', '#eed9b0', '#faedd0', '#93703f'), r=8, wyp=.3, faktura=.8, ziarno=5, kontur=.8)
    P.bryla(affinity.scale(Point(x, 933).buffer(1, 40), 52, 42), OPONA, r=4, wyp=.6, kontur=1.2); P.bryla(affinity.scale(Point(x, 933).buffer(1, 40), 48, 38), PLYN, r=6, wyp=-.4, kontur=.8)
    rp = affinity.scale(Point(x, 933).buffer(1, 40), 35, 28).difference(ksztalt([(x-2.6, 900), (x+2.6, 900), (x+1, 922), (x, 925), (x-1, 922)]))
    P.bryla(rp, ISTOTA_B, r=5, wyp=.45, kontur=1.4, cien=(2, 3, 3, .3), faktura=.1, ziarno=3)
    sz = unary_union([ksztalt(m(s, [(1, 930), (6, 926), (8, 916), (14, 913), (18, 920), (13, 930), (11, 938), (17, 950), (20, 957), (15, 957), (7, 946), (1, 937)])) for s in (1, -1)]+[box(x-4, 929, x+4, 936)])
    P.bryla(gladko(sz, .8), ISTOTA_S, r=3, wyp=.4, kontur=.7); P.dolek(Point(x, 932.5).buffer(1.3), .7, 1)
    # korzenie i zwój
    for s in (1, -1):
        P.bryla(szereg(m(s, [(20, 912), (38, 908), (62, 912), (84, 922)]), [1.8, 2, 2.6, 3.2]), NERW, r=3, kontur=.9, cien=(1, 2, 2, .3)); P.bryla(szereg(m(s, [(21, 957), (38, 962), (60, 950), (80, 928)]), [1.8, 2.2, 3, 4]), NERW, r=3, kontur=.9, cien=(1, 2, 2, .3))
        P.bryla(szereg(m(s, [(66, 943), (80, 930), (96, 920), (114, 916), (136, 926)]), [4, 9, 8, 5.5, 5]), NERW, r=8, wyp=.9, kontur=1.1, cien=(2, 3, 4, .35), wtop=(Point(x+s*140, 930).buffer(10), 5))
    P.wygas(gora=34, dol=26); P.zapisz('rdzen')

def naczynia():
    T = Tablica4('rdzen', 'Rdzeń kręgowy', H, 'gs', 'medulla spinalis', 'od przodu, od tyłu i w przekroju')
    T.widok('przod', 'Rdzeń od przodu', 0, 0, 600, H, 'trzony kręgów zdjęte', (10, 28, 'l'))
    T.widok('tyl', 'Rdzeń od tyłu', 640, 10, 340, 590, 'lewa strona ciała po\xa0lewej', (TX, 592, 's'))
    T.widok('przekroj', 'Przekrój piersiowy', 560, 610, 440, 575, 'od\xa0dołu; lewa strona ciała po\xa0prawej', (722, 1128, 'p'))
    N = T.naczynie; W = dict(w='przod'); R = 'gg-rdzeniowe'
    sr = [(CY[i]+CY[i+1])/2+2 for i in range(6)]
    def kreg(s): return s_(s, [(154, 814), (146, 788), (133, 752), (130, 716), (131, 672), (130, 584), (131, 496), (130, 408), (133, 322), (152, 286), (164, 252), (164, 222), (150, 196), (120, 191), (84, 188), (62, 166), (47, 136), (28, 105), (0, 80)])
    va = {1: N('t-kregowa', kreg(1), (8.8, 7.6), z=6, pod=K['wyr']+K['pot'], koniec='laczy', **W)}
    ba = N('t-podstawna', [(CX, 80), (CX+2, 62), (CX, 38)], (8.8, 8.4), od=va[1], z=6, klin=False, koniec='przeciety', **W)
    va[-1] = N('t-kregowa', kreg(-1), (8.2, 7.2), do=ba, z=6, pod=K['wyr']+K['pot'], **W)
    A_ = 't-rdzeniowa-przednia'
    asa = N(A_, s_(1, [(38, 121), (25, 140), (9, 158), (0, 184), (1, 260), (-1, 340), (1, 430), (0, 520), (5, 558), (6, 590), (4, 622), (0, 658), (1, 730), (0, 802)]), [4.2, 4.1, 4., 4.]+[3.8]*4+[3., 3., 3.]+[3.6, 3.5, 3.4], od=va[1], z=6, koniec='przeciety', **W)
    N(A_, s_(-1, [(38, 121), (25, 140), (9, 158), (0, 184)]), (4.2, 4.), od=va[-1], do=asa, z=6, **W)
    N(A_, s_(-1, [(0, 522), (5, 558), (6, 590), (4, 622), (0, 656)]), (3., 3.), od=asa, do=asa, z=6, klin=False, **W)
    as2 = N(A_, [(CX, 853), (CX+1, 930), (CX-1, 1010), (CX+1, 1090), (CX, 1150)], (3.4, 3.), z=6, **W)
    for s in (1, -1):
        N('t-rdzeniowa-tylna', s_(s, [(56, 153), (55, 170), (46, 184), (34, 194)]), (2.8, 2.2), od=va[s], z=6, p=2, zakryte=[(.42, 1)], **W)
        for i, y in enumerate(sr):
            dalej = (s > 0 and i in (2, 5)) or (s < 0 and i in (1, 4))
            q = [(130, y+7), (114, y+3), (94, y-3), (74, y-7), (54, y-14)]+([(32, y-23), (2, y-33)] if dalej else [(40, y-18)])
            q[0] = min((c_ for c_ in va[s]['c'] if (c_[0]-CX)*s > 100), key=lambda c_: abs(c_[1]-y-7)); q[0] = ((q[0][0]-CX)*s, q[0][1])
            if i == 0: q[1] = (134, y+3)
            c = N(R, s_(s, q), (3.6 if dalej else 3., 2.4 if dalej else 1.2), od=va[s], z=6, kret=.5, seed=i+2, **({'do': asa} if dalej else {}), **W)
            a = c['c'][len(c['c'])//3]; N(R, [a, (a[0]-s*7, a[1]-9), (a[0]-s*14, a[1]-17)], (1.8, .9), od=c, z=6, p=2, **W)
        # odcinek piersiowy
        for i, y in enumerate(TYv):
            t = N('tt-miedzyzebrowe-tylne', s_(s, [(64, 6), (78, -8), (98, -20), (126, -12), (162, -1), (204, 18)]+([(244, 42)] if i < 2 else []), y), (5.2, 4.), z=6, koniec='przeciety', **W)
            if i == 2: continue
            g = N('g-grzbietowa', s_(s, [(97, -19), (99, -2), (103, 16), (112, 32), (126, 46)], y), (4.2, 3.2), od=t, z=6, zakryte=[(.66, 1)], **W)
            dalej = (s > 0 and i == 0) or (s < 0 and i == 1)
            q = [(102, 14), (90, 30), (72, 37), (52, 30)]+([(32, 18), (2, 4)] if dalej else [(37, 22)])
            r = N('g-rdzeniowa', s_(s, q, y), (3.4 if dalej else 2.8, 2.3 if dalej else 1.2), od=g, z=6, kret=.4, seed=i+3, **({'do': as2} if dalej else {}), **W)
            a = r['c'][len(r['c'])//3]; N('g-rdzeniowa', [a, (a[0]-s*6, a[1]-10), (a[0]-s*15, a[1]-17)], (1.8, .9), od=r, z=6, p=2, **W)
    # ================= OD TYŁU
    W = dict(w='tyl'); P_ = 't-rdzeniowa-tylna'; kt = unary_union(K['kt'])
    for s in (1, -1):
        f = lambda q: s_(s, q, 0, TX)
        v = N('t-kregowa', f([(128, 206), (112, 172), (86, 146), (66, 122), (54, 96), (44, 74)]), (8.2, 7.6), z=6, pod=K['rt'], **W)
        ps = N(P_, f([(72, 130), (58, 140), (47, 156), (39, 184), (37, 240), (39, 320), (43, 420), (43, 500), (43, 548)]), (4., 2.8), od=v, z=6, pod=kt, kret=.7, seed=s+4, **W)
        for y, sg in ((208, 1), (318, -1), (428, 1)):
            dalej = sg == s
            c = N(R, f([(150, y+20), (124, y+10), (98, y+6), (68, y-10), (42, y-20)] if dalej else [(150, y+20), (124, y+10), (98, y+7), (76, y+2)]), (3.2, 2.2 if dalej else 1.2), z=6, kret=.5, poczatek='przeciety', **({'do': ps} if dalej else {}), **W)
    # ================= PRZEKRÓJ
    W = dict(w='przekroj'); x = PX; f = lambda q: [(x+a, b_) for a, b_ in q]; M_ = 'tt-miedzyzebrowe-tylne'
    ao = T.kropka('aorta-piersiowa', x+84, 676, 45, z=7, tlo=True, **W)
    N(M_, f([(50, 712), (10, 720), (-62, 726), (-116, 752), (-138, 806), (-134, 850), (-150, 880), (-168, 906)]), (5.4, 4.4), z=5, tlo=True, poczatek='gałąź', koniec='przeciety', **W)
    t = N(M_, f([(112, 706), (132, 748), (141, 800), (140, 846), (158, 874), (182, 902), (206, 918)]), (5.8, 4.6), z=6, poczatek='gałąź', koniec='przeciety', **W)
    g = N('g-grzbietowa', f([(141, 836), (133, 868), (124, 902), (122, 940), (112, 976), (103, 1012)]), (5., 4.4), od=t, z=6, pod=K['luk'], koniec='laczy', **W)
    g1 = N('g-grzbietowa', f([(103, 1012), (80, 1024), (70, 1056), (62, 1100), (38, 1132), (12, 1146), (4, 1160)]), (3.6, 1.6), od=g, z=6, kret=.5, **W)
    g2 = N('g-grzbietowa', f([(103, 1012), (128, 1020), (138, 1048), (136, 1088), (120, 1128), (126, 1154)]), (3.4, 1.6), od=g, z=6, kret=.5, seed=4, **W)
    T.galazki(g1, 5, 15, .15, .85, seed=2); T.galazki(g2, 5, 15, .15, .85, seed=3)
    r = N('g-rdzeniowa', f([(126, 894), (108, 894), (88, 899), (68, 903)]), (3.6, 3.1), od=g, z=6, koniec='laczy', **W)
    a0 = T.kropka(A_, x, 902.5, 4.4, z=7, **W)
    N('g-rdzeniowa', f([(68, 903), (56, 893), (40, 889), (20, 886)]), (2., 1.), od=r, z=6, kret=.4, **W)
    N('g-rdzeniowa', f([(68, 903), (46, 902), (24, 899), (4, 901)]), (2.4, 2.), od=r, z=6, klin=False, **W)
    N('g-rdzeniowa', f([(74, 901), (72, 922), (62, 944), (46, 957), (31, 951)]), (2.4, 2.), od=r, z=6, **W)
    for s in (1, -1): T.kropka(P_, x+s*30, 950, 3.6, z=7, **W)

    # ================= PODPISY
    p = T.podpis; I = 'przod'; X = 88
    p(A_, X, 520, 'p', (CX, 505), w=I); p('t-kregowa', X, 412, 'p', (CX-130, 364), w=I); p(R, 496, 470, 'l', (CX+104, sr[2]), w=I); p('t-podstawna', 400, 14, 'l', (CX, 52), p=2, w=I)
    p('g-rdzeniowa', 40, 948, 'p', (CX-84, TYv[0]+33), w=I); p('g-grzbietowa', 40, 1090, 'p', (CX-101, TYv[1]+4), w=I); p(M_, 40, 880, 'p', (CX-126, TYv[0]-12), w=I); p('t-rdzeniowa-tylna', X, 230, 'p', (CX-56, 163), p=2, w=I)
    I = 'tyl'; p(P_, 966, 500, 'l', (TX+43, 500), w=I); p('t-kregowa', 966, 150, 'l', (TX+108, 168), w=I); p(R, 966, 385, 'l', (TX+110, 436), w=I)
    I = 'przekroj'; p('aorta-piersiowa', 960, 640, 'l', (x+84, 676), w=I); p(M_, 984, 780, 'l', (x+140, 800), w=I); p('g-rdzeniowa', 992, 860, 'l', (x+106, 894), w=I); p('g-grzbietowa', 1000, 990, 'l', (x+113, 972), w=I)
    p(A_, 600, 790, 'p', (x, 902), p=2, w=I); p(P_, 600, 1010, 'p', (x-30, 950), p=2, w=I)
    t = T.napis_tla
    t('most', CX-70, 48, 's', la='pons', p=2); t('rdzeń przedłużony', 470, 170, 'l', (CX+20, 150), 'medulla oblongata', 2); t('kość potyliczna', CX-160, 130, 's', la='os occipitale', p=2); t('rdzeń kręgowy', CX+2, 700, 's', la='medulla spinalis', p=2)
    t('C1', CX+152, CY[0], 's'); t('C6', CX+150, CY[5]+2, 's'); t('C7', CX+160, CY[6], 's'); t('opona twarda', 500, 690, 'l', (CX+66, 700), 'dura mater', 2); t('korzeń przedni', 492, 560, 'l', (CX+60, sr[3]-10), 'radix ventralis', 3)
    t('żebro', CX+212, TYv[1]+8, 's', la='costa'); t('wyrostek poprzeczny', 496, 400, 'l', (CX+160, CY[2]+4), 'processus transversus', 3); t('zwój rdzeniowy', 656, 330, 'p', (TX-112, 340), 'ganglion spinale', 2)
    t('korzenie tylne', 656, 440, 'p', (TX-66, 424), 'radices dorsales', 2); t('trzon kręgu', x, 800, 's', la='corpus vertebrae'); t('wyrostek kolczysty', 690, 1040, 'p', (x-2, 1090), 'processus spinosus', 2)
    t('m. półkolcowy', x+38, 1075, 's', la='m. semispinalis', p=2); t('m. najdłuższy', x+104, 1070, 's', la='m. longissimus', p=2); t('m. biodrowo-żebrowy', x+168, 1050, 's', la='m. iliocostalis', p=2); t('żebro', 640, 940, 'p', (x-150, 905), 'costa', 3)
    T.przejscie('mozg', 't-podstawna', CX, 14, 'g', 'Mózgowie'); T.przejscie('szyja', 't-kregowa', CX+190, 828, 'd', 'Szyja'); T.przejscie('aorta-piersiowa', M_, 700, 700, 'g', 'Aorta piersiowa')
    return T

if __name__ == '__main__':
    podklad()
    try: T = naczynia(); T.zapisz(); lekkie_osie('rdzen')
    except NameError as e: print('bez naczyń', e)
