#!/usr/bin/env python3
"""Tablica 17 „reka”: dłoń od strony dłoniowej, grzbiet ręki, przekrój palca. Fakty: Bochenek t. V, s. 341–360."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/lib')
from atlaslib import *
SZKIC = '--szkic' in sys.argv          # szybki, mniejszy podkład do prób
BEZ_TLA = '--naczynia' in sys.argv     # tylko naczynia i podpisy (podkład zostaje)
H = 1360

# ------------------------------------------------ układ współrzędnych
# rysuję rękę raz, w układzie własnym (dłoń prawa, kciuk po lewej, nadgarstek ok. (368, 230)); potem dwa ujęcia
def D(p): return (p[0]*.95+18, p[1]*.95)                       # strona dłoniowa
def G(p): return (633+(660-p[0])*.535, p[1]*.535-6)            # grzbiet – odbicie, mniejszy
def gT(g, T):
    from shapely import transform
    return transform(g, lambda q: np.array([T(p) for p in q]))

# ------------------------------------------------ szkielet ręki (układ własny)
SR = {1: ((228, 392), (120, 604)), 2: ((311, 398), (270, 757)), 3: ((372, 405), (374, 762)), 4: ((428, 399), (470, 724)), 5: ((472, 392), (551, 677))}
PAL = {1: [((112, 618), (66, 782)), ((62, 791), (40, 900))],
       2: [((262, 772), (240, 986)), ((237, 995), (227, 1118)), ((226, 1125), (221, 1208))],
       3: [((375, 777), (376, 1014)), ((376, 1023), (375, 1170)), ((375, 1178), (374, 1270))],
       4: [((474, 738), (500, 957)), ((501, 966), (511, 1101)), ((512, 1108), (515, 1197))],
       5: [((557, 691), (594, 862)), ((596, 870), (611, 966)), ((612, 973), (620, 1052))]}
NADG = {
 'lodeczkowata': [(270, 268), (298, 246), (336, 249), (351, 268), (340, 296), (314, 324), (284, 320), (268, 294)],
 'ksiezycowata': [(354, 249), (392, 243), (418, 252), (420, 282), (396, 299), (364, 295), (351, 272)],
 'trojgraniasta': [(428, 250), (462, 247), (484, 266), (474, 300), (444, 313), (424, 292)],
 'wieloboczna wieksza': [(232, 326), (266, 318), (290, 334), (293, 368), (270, 390), (236, 384), (221, 354)],
 'wieloboczna mniejsza': [(298, 336), (322, 331), (337, 348), (334, 382), (306, 391), (294, 368)],
 'glowkowata': [(346, 312), (378, 301), (406, 313), (411, 350), (403, 390), (370, 400), (342, 390), (339, 348)],
 'haczykowata': [(415, 308), (446, 317), (478, 326), (490, 354), (480, 382), (446, 392), (414, 388), (411, 345)]}
PROM = [(272, -40), (274, 40), (262, 120), (244, 185), (243, 222), (262, 244), (300, 240), (345, 236), (405, 230), (419, 212), (414, 180), (384, 110), (358, 40), (352, -40)]
LOKC = [(442, -40), (444, 60), (436, 140), (427, 190), (438, 216), (470, 222), (492, 224), (507, 234), (513, 205), (508, 170), (492, 110), (488, 40), (490, -40)]
SKORA = unary_union([
    ksztalt([(226, -80), (222, 60), (214, 170), (206, 250), (180, 340), (190, 480), (225, 640), (222, 790), (380, 815), (520, 770), (600, 700), (574, 560), (545, 420), (532, 300), (536, 200), (540, 60), (545, -80)]),
    szereg([(236, 330), (170, 470), (110, 614), (64, 785), (42, 885), (36, 912)], [52, 62, 44, 40, 35, 26]),
    szereg([(272, 700), (262, 800), (240, 985), (226, 1125), (220, 1205)], [50, 47, 40, 35, 27]),
    szereg([(374, 700), (375, 820), (376, 1015), (375, 1175), (374, 1268)], [50, 48, 42, 37, 28]),
    szereg([(462, 680), (478, 780), (500, 960), (511, 1105), (516, 1195)], [48, 45, 39, 34, 27]),
    szereg([(545, 620), (560, 730), (595, 868), (611, 970), (620, 1048)], [44, 41, 34, 30, 24])])
SKORA = gladko(SKORA.buffer(9).buffer(-9), 5)

def brzeg(a, b, w, t0=0., t1=1.):
    """Linia równoległa do kości a–b, w bok o w (+ = w prawo na rysunku dłoniowym), od t0 do t1 długości."""
    L = math.dist(a, b); nx, ny = -(b[1]-a[1])/L, (b[0]-a[0])/L
    if nx < 0: nx, ny = -nx, -ny
    return [(a[0]+(b[0]-a[0])*t+nx*w, a[1]+(b[1]-a[1])*t+ny*w) for t in (t0, (t0*2+t1)/3, (t0+t1*2)/3, t1)]

def rysuj_reke(P, T, dlon):
    k = .95 if dlon else .535
    t = lambda g: gT(g, T)
    m = lambda pts: [T(p) for p in pts]
    def kosc(g, r, **kw):
        a = dict(faktura=.34, ziarno=9*k, plamy=1.3, kontur=1.5*k+.2, cien=(3*k, 5*k, 5*k, .34)); a.update(kw); P.bryla(t(g), 'kosc', r=r*k, **a)
    # skóra – cicha, miękka sylwetka
    P.cien(t(SKORA), 9*k, 14*k, 16*k, .22)
    P.bryla(t(SKORA), 'skora', r=30*k, wyp=.42, plamy=.6, kontur=1.5*k+.2, konturop=.8, faktura=.06, ziarno=3)
    P.plama(t(SKORA.buffer(-26)), '#e9c3ab', .32, 14*k)
    if not dlon:                                     # paznokcie
        for (a, b), w in [(PAL[1][1], 22), (PAL[2][2], 19), (PAL[3][2], 20), (PAL[4][2], 19), (PAL[5][2], 16)]:
            L = math.dist(a, b); u = ((b[0]-a[0])/L, (b[1]-a[1])/L); c = (b[0]-u[0]*14, b[1]-u[1]*14)
            q = affinity.rotate(affinity.scale(Point(c).buffer(1, 24), w, 30), math.degrees(math.atan2(-u[0], u[1])), origin=c)
            P.bryla(t(q), ('#d9a994', '#f7dfd0', '#fffaf4', '#a87660'), r=9*k, wyp=.5, kontur=1.2*k)
    # mięśnie międzykostne – głębsza warstwa
    mi = [(1, 2), (2, 3), (3, 4), (4, 5)]
    for a, b in mi:
        if a == 1:
            L = [(236, 402), (206, 480), (178, 560), (232, 700), (246, 752)] if not dlon else [(240, 410), (212, 470), (190, 540), (214, 640), (244, 745)]
            R = [(300, 415), (296, 520), (282, 620), (268, 690), (256, 756)]
        else:
            L = brzeg(*SR[a], 8, .10, .97); R = brzeg(*SR[b], -8, .10, .97)
            # zbieżność ku ścięgnu przy głowach
            L[-1] = (L[-1][0]+8, L[-1][1]); R[-1] = (R[-1][0]-8, R[-1][1])
        q = P.miesien(m(L), m(R), n=22, sciegna=(0, .07), cien=None, w_moc=.9, r=17*k)
        if a == 1 and not dlon: K['im1'] = q
        if a > 1:                                    # szew między dwoma brzuścami
            P.kreska(m([((L[i][0]+R[i][0])/2, (L[i][1]+R[i][1])/2) for i in range(4)]), '#6a302c', 1.6*k, .45)
    # kości
    kosc(ksztalt(PROM), 30); kosc(ksztalt(LOKC), 24)
    if not dlon: P.kreska(m([(322, 120), (330, 170), (328, 214)]), sz=5*k, op=.3)
    for i in (1, 5, 2, 4, 3):
        a, b = SR[i]; kosc(kosc_dluga(a, b, 27 if i > 1 else 28, 13.5 if i < 5 else 12, 27 if i < 5 else 24, krzyw={1: 5, 2: 2, 3: 0, 4: -2, 5: -4}[i], seed=i), 17)
    P.bryla(t(ksztalt([(250, 236), (340, 238), (420, 232), (506, 236), (500, 330), (496, 402), (430, 412), (330, 412), (246, 404), (218, 350)])), ('#a99a80', '#dfd2b8', '#f6eedd', '#8a785a'), r=22*k, wyp=.5, kontur=.8*k, faktura=.2, ziarno=6*k, cien=(3*k, 5*k, 5*k, .25))
    for n, q in NADG.items():
        kosc(affinity.scale(ksztalt(q, 2), 1.07, 1.07), 17, cien=(2.5*k, 4*k, 4*k, .45))
    if dlon:
        kosc(affinity.rotate(affinity.scale(Point(447, 362).buffer(1, 24), 12, 19), 12, origin=(447, 362)), 11, cien=(4, 6, 5, .5))   # haczyk
        kosc(affinity.scale(Point(463, 281).buffer(1, 24), 23, 27), 19, cien=(4, 6, 6, .5))                                 # grochowata
        kosc(affinity.scale(Point(281, 312).buffer(1, 20), 13, 11), 9, cien=(2, 3, 4, .3), kontur=.7)                                   # guzek łódeczkowatej
    for i in range(1, 6):
        F = PAL[i]
        for j, (a, b) in enumerate(F):
            last = j == len(F)-1; w = [(26, 16, 20), (21.5, 14.5, 17.5), (17, 9.5, 13)][j if not (i == 1 and j == 1) else 2]
            s = {1: 1.12, 2: 1., 3: 1.06, 4: 1., 5: .84}[i]*(1.15 if i == 1 and j == 1 else 1)
            kosc(kosc_dluga(a, b, *(q*s for q in w), klykcie=not last, seed=i*7+j), 14*s)

K = {}      # kształty z podkładu, pod którymi przechodzą naczynia
def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA)
    d = lambda pts: [D(p) for p in pts]; g = lambda pts: [G(p) for p in pts]
    # ===== strona dłoniowa
    rysuj_reke(P, D, True)
    # m. nawrotny czworoboczny (gałęzie dłoniowe nadgarstka biegną wzdłuż jego dolnego brzegu)
    K['pq'] = P.miesien(d([(478, 28), (400, 34), (290, 40)]), d([(476, 146), (400, 152), (272, 146)]), n=26, sciegna=(.05, .04), r=16, w_moc=.9)
    # ścięgno odwodziciela długiego kciuka – pod nim t. promieniowa schodzi na grzbiet
    K['apl'] = szereg(d([(236, -40), (232, 120), (226, 236), (218, 330), (226, 400)]), [11, 10, 8.5, 9, 10])
    P.bryla(K['apl'], 'sciegno', r=8, cien=(3, 5, 4, .3), kontur=1.2, wlokna=[d([(230+j, -40), (228+j, 120), (221+j, 236), (212+j, 330)]) for j in range(0, 14, 3)], w_moc=.6)
    # ścięgno zginacza łokciowego nadgarstka -> kość grochowata
    K['fcu'] = P.miesien(d([(478, -40), (474, 100), (462, 200), (452, 262)]), d([(530, -40), (516, 100), (492, 200), (476, 264)]), n=14, sciegna=(0, .5), w_moc=.9)
    # ścięgna długich zginaczy: na dłoni tylko jako delikatny ślad (odsłaniają łuk głęboki), na palcach pełniejsze
    for i, x0, xm in ((2, 356, 322), (3, 374, 374), (4, 392, 432), (5, 408, 486)):
        a, b = SR[i]; q = [(x0, 150), (x0, 262), (xm*.55+x0*.45, 380), ((a[0]+b[0])/2+(a[0]-b[0])*.12, (a[1]+b[1])/2), b]
        P.bryla(szereg(d(q), [9, 9, 8.5, 9, 10]), 'sciegno', r=7, op=.27, kontur=1.0, konturop=.8)
        c = [b]+[p for s in PAL[i][:2] for p in s]+[PAL[i][2][0]]; w = 10 if i < 5 else 8
        P.bryla(szereg(d([(b[0], b[1]-20)]+c[1:]), [w, w+1, w, w-.5, w-1.5, w-3]), 'sciegno', r=8, op=.80, cien=(2, 3, 3, .25), kontur=1.1)
        for (p, q2) in PAL[i][:2]:                   # troczki pochewki – poprzeczne pasma
            for t0 in ((.38, .62) if p[1] < 800 else (.45,)):
                c0 = (p[0]+(q2[0]-p[0])*t0, p[1]+(q2[1]-p[1])*t0)
                P.kreska(d([(c0[0]-w-1, c0[1]-2), (c0[0], c0[1]+3), (c0[0]+w+1, c0[1]-2)]), '#8c7c5a', 2.2, .4)
    K['fpl'] = szereg(d([(236, 420), (180, 530), (118, 618), (74, 760), (60, 800)]), [7, 8, 8.5, 7.5, 5])
    P.bryla(K['fpl'], 'sciegno', r=7, op=.72, cien=(2, 3, 3, .2), kontur=1.1)
    # przywodziciel kciuka – odcięty kikut przy przyczepie
    P.miesien(d([(196, 560), (160, 586), (128, 612)]), d([(204, 636), (168, 640), (118, 640)]), n=16, sciegna=(0, .12), r=16, w_moc=.9)
    # kłąb kciuka: odwodziciel krótki (po nim zstępuje g. dłoniowa powierzchowna)
    K['apb'] = P.miesien(d([(262, 306), (190, 380), (128, 500), (92, 618)]), d([(304, 330), (262, 430), (176, 560), (108, 640)]), n=34, sciegna=(.03, .05), r=22, op=.96, w_moc=.9)
    # kłąb palca małego: zginacz krótki i odwodziciel – między nimi wnika g. dłoniowa głęboka
    K['fdm'] = P.miesien(d([(438, 372), (462, 470), (510, 590), (548, 694)]), d([(468, 380), (520, 480), (558, 590), (568, 696)]), n=26, sciegna=(.02, .05), r=17, op=.96, w_moc=.9)
    K['adm'] = P.miesien(d([(460, 304), (506, 420), (544, 560), (570, 700)]), d([(492, 296), (556, 420), (590, 570), (584, 706)]), n=26, sciegna=(.02, .05), r=17, op=.97, w_moc=.9)
    # troczek zginaczy – przejrzysty
    tr = ksztalt(d([(282, 300), (330, 296), (400, 300), (452, 306), (458, 372), (400, 384), (330, 384), (270, 372), (262, 330)]))
    P.bryla(tr, ('#b9ab86', '#efe7cd', '#fffef6', '#8d7d58'), r=5, op=.30, kontur=1.0, wlokna=[d([(268, y+4), (360, y-3), (456, y+3)]) for y in range(302, 384, 6)], w_moc=.7)
    # ===== grzbiet
    rysuj_reke(P, G, False)
    for i, x0, w in ((2, 350, 6), (3, 368, 6.5), (4, 388, 6), (5, 412, 5)):
        b = SR[i][1]; f = PAL[i]
        q = [(x0, -40), (x0, 180), ((x0+SR[i][0][0])/2, 330), ((SR[i][0][0]*.4+b[0]*.6), 580), b, f[0][1], f[1][0], f[2][0]]
        P.bryla(szereg(g(q), [w*.8, w*.8, w*.8, w*.85, w*1.15, w*.9, w*.8, w*.45]), 'sciegno', r=4, op=.62, cien=(1.5, 2.5, 3, .22), kontur=.9)
    # prostownik długi kciuka (krzyżuje t. promieniową) i krótki
    K['epl'] = szereg(g([(336, -40), (330, 150), (296, 262), (232, 420), (124, 612), (66, 784), (58, 812)]), [4.5, 4.5, 4.4, 4.4, 4.8, 3.6, 2.4])
    P.bryla(K['epl'], 'sciegno', r=4, op=.95, cien=(2, 3.5, 3, .3), kontur=.9)
    K['epb'] = szereg(g([(262, -40), (250, 140), (228, 250), (200, 390), (104, 610)]), [4.2, 4.2, 4, 3.8, 3.4])
    P.bryla(K['epb'], 'sciegno', r=4, op=.95, cien=(2, 3.5, 3, .3), kontur=.9)
    tr = ksztalt(g([(244, 150), (330, 140), (430, 170), (512, 214), (508, 268), (430, 238), (330, 206), (246, 212)]))
    P.bryla(tr, ('#b9ab86', '#efe7cd', '#fffef6', '#8d7d58'), r=4, op=.42, kontur=.9, wlokna=[g([(246, y), (360, y+4), (510, y+62)]) for y in range(150, 212, 5)], w_moc=.7)
    # ===== przekrój palca przez podstawę członka bliższego (s. 359)
    x, y = 812, 1130
    sk = affinity.translate(ksztalt([(0, -112), (62, -98), (104, -48), (112, 14), (88, 78), (36, 116), (-36, 116), (-88, 78), (-112, 14), (-104, -48), (-62, -98)]), x, y)
    P.cien(sk, 7, 11, 12, .25)
    P.bryla(sk, 'skora', r=14, wyp=.5, kontur=2)
    P.bryla(sk.buffer(-9), 'tluszcz', r=8, wyp=.35, faktura=1.6, ziarno=5, kontur=.9, konturop=.4, plamy=1.6)
    k = affinity.translate(ksztalt([(0, -62), (44, -50), (60, -14), (44, 20), (0, 12), (-44, 20), (-60, -14), (-44, -50)]), x, y)
    P.bryla(k, 'kosc', r=7, wyp=.7, cien=(2, 3, 4, .3), kontur=1.8)
    P.bryla(k.buffer(-8), ('#b98f63', '#e7cfa0', '#f6e6c4', '#94703f'), r=4, wyp=.4, faktura=3.2, ziarno=3.2, kontur=.8, konturop=.5)
    P.bryla(affinity.translate(ksztalt([(-66, -44), (-40, -70), (0, -80), (40, -70), (66, -44), (40, -60), (0, -69), (-40, -60)]), x, y), 'sciegno', r=4, kontur=1.2)
    po = affinity.translate(ksztalt([(0, 22), (36, 28), (46, 54), (30, 82), (0, 90), (-30, 82), (-46, 54), (-36, 28)]), x, y)
    P.bryla(po, ('#9fb2b0', '#dfe9e6', '#fbfffd', '#5f7673'), r=6, wyp=.4, kontur=1.6)
    P.bryla(affinity.translate(affinity.scale(Point(0, 40).buffer(1, 24), 27, 13), x, y), 'sciegno', r=7, faktura=1.2, ziarno=2.5, kontur=1.2, cien=(1, 2, 2, .3))
    P.bryla(affinity.translate(ksztalt([(-30, 60), (0, 56), (30, 60), (22, 78), (0, 81), (-22, 78)]), x, y), 'sciegno', r=6, faktura=1.2, ziarno=2.5, kontur=1.2, cien=(1, 2, 2, .3))
    P.wygas(gora=62)
    P.zapisz('reka')

def naczynia():
    T = Tablica('reka', 'Ręka', H, 'kg', 'manus', 'ręka prawa')
    T.widok('dlon', 'Strona dłoniowa', 0, 0, 650, 1240, 'ręka prawa od\xa0przodu', (14, 1216, 'l'))
    T.widok('grzbiet', 'Grzbiet ręki', 636, 0, 364, 720, 'ta sama ręka od tyłu', (842, 742, 'l'))
    T.widok('przekroj', 'Przekrój palca', 676, 990, 290, 300, 'podstawa członka bliższego; grzbiet u góry', (812, 1294, 's'))
    d = lambda *p: [D(q) for q in p]; g = lambda *p: [G(q) for q in p]
    W = dict(w='dlon'); N = T.naczynie
    # --- pnie i łuk powierzchowny (z=6: najbliżej patrzącego)
    pr = N('t-promieniowa', d((299, 40), (296, 80), (284, 150), (262, 218), (234, 268), (214, 330), (226, 396), (268, 428)), (8.2, 6.4), z=6, zakryte=[(D((228, 290)), 1.)], pod=K['apl'], **W)
    lo = N('t-lokciowa', d((457, 40), (459, 90), (454, 160), (438, 236), (426, 300), (428, 356), (440, 404)), (8.6, 7.2), z=6, **W)
    lp = N('luk-dloniowy-powierzchowny', d((440, 404), (450, 456), (446, 512), (414, 556), (366, 575), (314, 562), (276, 520), (264, 478)), [7.2, 6.8, 6.4, 6., 5.4, 4.6, 3.8, 3.2], od=lo, z=6, klin=False, koniec='laczy', **W)
    N('g-dloniowa-powierzchowna', d((264, 214), (256, 262), (250, 330), (256, 410), (264, 478)), (3.6, 3.1), od=pr, do=lp, z=6, kret=1.4, **W)
    ws = [N('tt-dloniowe-wspolne-palcow', d(*q), (4.6, 4.), od=lp, z=6, kret=.8, **W) for q in
          (((330, 568), (318, 640), (314, 720), (321, 786)), ((392, 568), (410, 650), (420, 710), (423, 772)), ((440, 526), (474, 600), (500, 670), (513, 728)))]
    Wl = 'tt-dloniowe-wlasciwe-palcow'
    w2 = N(Wl, d((321, 786), (298, 834), (281, 900), (270, 985), (259, 1050), (252, 1115), (243, 1180), (232, 1206), (218, 1212), (205, 1200)), (3.4, 1.5), od=ws[0], z=6, kret=.8, **W)
    w3a = N(Wl, d((321, 786), (340, 838), (345, 910), (343, 1010), (345, 1090), (348, 1170), (351, 1232), (361, 1260), (376, 1267), (391, 1256)), (3.5, 1.5), od=ws[0], z=6, kret=.8, seed=2, **W)
    w3b = N(Wl, d((423, 772), (411, 830), (406, 910), (408, 1010), (406, 1090), (403, 1170), (399, 1230), (391, 1256)), (3.5, 1.6), od=ws[1], do=w3a, z=6, kret=.8, seed=3, **W)
    w4a = N(Wl, d((423, 772), (446, 816), (458, 880), (469, 960), (478, 1040), (485, 1105), (491, 1160), (501, 1188), (516, 1195), (530, 1184)), (3.4, 1.5), od=ws[1], z=6, kret=.8, seed=4, **W)
    w4b = N(Wl, d((513, 728), (516, 790), (522, 860), (531, 952), (538, 1030), (541, 1100), (538, 1158), (530, 1184)), (3.3, 1.6), od=ws[2], do=w4a, z=6, kret=.8, seed=5, **W)
    w5a = N(Wl, d((513, 728), (538, 754), (556, 800), (569, 868), (582, 920), (589, 966), (598, 1018), (608, 1042), (621, 1046), (632, 1034)), (3.1, 1.4), od=ws[2], z=6, kret=.7, seed=6, **W)
    w5b = N(Wl, d((434, 384), (472, 440), (520, 540), (566, 650), (594, 740), (616, 830), (632, 910), (637, 970), (637, 1012), (632, 1034)), (3.3, 1.5), od=lo, do=w5a, z=7, kret=1., seed=7, **W)
    # --- łuk głęboki i jego gałęzie (z=3, głębiej)
    lg = N('luk-dloniowy-gleboki', d((268, 428), (312, 448), (372, 458), (424, 446), (452, 424)), (6.0, 3.6), od=pr, z=3, g=1, klin=False, koniec='laczy', **W)
    N('g-dloniowa-gleboka', d((427, 340), (450, 336), (474, 350), (478, 384), (468, 412), (452, 424)), (3.3, 3.2), od=lo, do=lg, z=3, g=1, pod=[K['adm'], K['fdm']], **W)
    ms = [N('tt-dloniowe-srodrecza', d(*q), (3.2, 2.4), od=lg, do=ws[i], z=3, g=1, kret=.7, seed=i, **W) for i, q in enumerate((
        ((338, 454), (342, 540), (338, 640), (326, 716), (316, 748)), ((404, 452), (398, 530), (400, 620), (412, 696), (421, 738)), ((444, 432), (462, 510), (478, 580), (500, 650), (506, 694))))]
    for i, m in enumerate(ms):
        a = T.punkt(m, .10); N('luk-dloniowy-gleboki--gg-przeszywajace', [a, (a[0]+11, a[1]+7), (a[0]+17, a[1]+18)], (2.4, 1.7), od=m, z=3, g=1, p=2, zakryte=[(.55, 1)], **W)
    gk = N('t-glowna-kciuka', d((262, 426), (238, 486), (204, 560), (170, 622)), (4.6, 3.8), od=pr, z=3, g=1, **W)
    N(Wl, d((170, 622), (146, 676), (126, 740), (101, 806), (80, 868), (64, 902), (44, 914), (26, 902)), (3.3, 1.5), od=gk, z=3, seed=8, kret=.8, **W)
    N(Wl, d((180, 604), (138, 638), (84, 672), (48, 730), (28, 790), (15, 850), (17, 880), (26, 902)), (3.1, 1.6), od=gk, do=T.czesci[-1], z=3, seed=9, kret=.8, pod=K['fpl'], **W)
    N('t-promieniowa-wskaziciela', d((240, 480), (238, 560), (228, 660), (221, 770), (213, 860), (208, 985), (200, 1060), (195, 1118), (198, 1170), (205, 1200)), (3.5, 1.6), od=gk, do=w2, z=3, kret=.8, **W)
    # --- gałęzie nadgarstka (s. 343, 348): wzdłuż dolnego brzegu m. nawrotnego czworobocznego
    rn = N('t-promieniowa--g-dloniowa-nadgarstka', d((282, 156), (316, 166), (366, 164)), (2.7, 1.8), od=pr, z=6, g=1, p=2, kret=1, **W)
    ln = N('t-lokciowa--g-dloniowa-nadgarstka', d((453, 162), (416, 170), (366, 164)), (2.7, 1.8), od=lo, do=rn, z=6, g=1, p=2, kret=1, **W)
    N('t-promieniowa--g-dloniowa-nadgarstka', d((330, 165), (336, 214), (326, 262), (344, 318), (340, 380), (346, 454)), (1.7, 1.4), od=rn, do=lg, z=2, g=2, p=3, kret=1.6, **W)
    N('t-lokciowa--g-dloniowa-nadgarstka', d((396, 168), (400, 220), (414, 270), (406, 330), (410, 390), (404, 452)), (1.7, 1.4), od=ln, do=lg, z=2, g=2, p=3, kret=1.6, **W)
    N('t-lokciowa--g-grzbietowa-nadgarstka', d((450, 190), (482, 210), (512, 232), (526, 252)), (3.0, 2.2), od=lo, z=5, p=2, pod=K['fcu'], zakryte=[(.82, 1)], **W)
    N('t-miedzykostna-przednia', d((397, 40), (396, 60), (390, 100), (372, 158)), (3.2, 1.6), z=2, g=1, p=2, pod=K['pq'], tlo=True, **W)

    # ===== grzbiet
    W = dict(w='grzbiet')
    pr = N('t-promieniowa', g((262, 180), (236, 262), (222, 326), (238, 384), (262, 424), (280, 446)), (5., 4.4), z=5, zakryte=[(0, G((240, 246)))], pod=[K['epb'], K['epl'], K['im1']], poczatek='gałąź', **W)
    ra = N('t-promieniowa--g-grzbietowa-nadgarstka', g((224, 338), (272, 330), (326, 340), (376, 346), (424, 342)), (2.7, 2.1), od=pr, z=4, kret=1., **W)
    la = N('t-lokciowa--g-grzbietowa-nadgarstka', g((528, 246), (504, 286), (470, 322), (424, 342)), (2.6, 2.1), do=ra, z=4, kret=.8, poczatek='gałąź', zakryte=[(0, .16)], **W)
    N('t-promieniowa--g-grzbietowa-nadgarstka', g((262, 330), (300, 288), (356, 276), (416, 284), (474, 316)), (1.6, 1.4), od=ra, do=la, z=4, p=3, kret=1.4, seed=4, **W)
    N('t-miedzykostna-przednia', g((404, 76), (402, 120), (394, 210), (384, 346)), (2.3, 1.4), do=ra, z=3, g=1, p=2, tlo=True, kret=.8, **W)
    N('t-miedzykostna-tylna', g((432, 76), (430, 120), (424, 190), (420, 284)), (2., 1.2), z=3, g=1, p=2, tlo=True, kret=.8, seed=3, **W)
    Gp = 'tt-grzbietowe-palcow'; sm = []
    for i, q in enumerate((((334, 341), (330, 440), (322, 560), (317, 680), (320, 752)), ((398, 345), (402, 440), (412, 560), (421, 670), (422, 744)), ((452, 332), (460, 430), (482, 540), (504, 640), (512, 706)))):
        sm.append(N('tt-grzbietowe-srodrecza', g(*q), (2.5, 2.), od=ra if i < 2 else la, z=4, kret=1., seed=i+2, **W))
        a = T.punkt(sm[-1], .20); N('luk-dloniowy-gleboki--gg-przeszywajace', [(a[0]+9, a[1]-9), (a[0]+5, a[1]-3), a], (1.6, 1.6), do=sm[-1], z=4, g=1, p=3, poczatek='gałąź', zakryte=[(0, .5)], **W)
    for i, (l, r) in enumerate(((((320, 752), (298, 808), (284, 880), (274, 950)), ((320, 752), (342, 810), (348, 890), (349, 968))), (((422, 744), (406, 804), (402, 890), (401, 966)), ((422, 744), (446, 796), (460, 860), (470, 926))), (((512, 706), (514, 770), (522, 840), (529, 906)), ((512, 706), (538, 744), (555, 790), (566, 836))))):
        for j, q in enumerate((l, r)): N(Gp, g(*q), (1.8, 1.), od=sm[i], z=4, kret=.9, seed=i*2+j, **W)
    g1 = N('t-grzbietowa-i-srodrecza', g((243, 392), (226, 470), (212, 560), (206, 610)), (2.8, 2.3), od=pr, z=4, kret=.8, **W)
    N(Gp, g((206, 610), (166, 656), (136, 720), (112, 790)), (1.8, 1.), od=g1, z=4, kret=.8, **W)
    N(Gp, g((206, 610), (218, 690), (218, 780), (212, 860), (206, 930)), (1.8, 1.), od=g1, z=4, kret=.8, seed=2, **W)
    N(Gp, g((222, 330), (178, 440), (120, 550), (74, 660), (42, 770)), (1.7, 1.), od=pr, z=4, p=2, kret=.8, seed=5, **W)
    N(Gp, g((492, 300), (512, 420), (546, 560), (588, 690), (612, 800), (622, 846)), (1.7, 1.), od=la, z=4, p=2, kret=.8, seed=6, **W)
    # ===== przekrój palca
    x, y = 812, 1130
    for s in (-1, 1):
        T.kropka(Wl, x+s*72, y+40, 8.5, w='przekroj'); T.kropka(Gp, x+s*74, y-52, 4.2, w='przekroj')

    # drobne gałązki
    for c, n, dl, a, b in ((w2, 4, 11, .25, .85), (w3a, 4, 11, .25, .85), (w4a, 4, 11, .25, .85), (w5a, 3, 9, .25, .8), (lp, 4, 26, .2, .7)):
        T.galazki(c, n, dl, a, b, seed=n, strona=1 if c is lp else 0)
    for c in sm + [g1]: T.galazki(c, 2, 13, .35, .8)

    # ===== podpisy: wolne pola to lewy brzeg nad i pod kciukiem, pas między ujęciami i prawy dół
    # (x, y) = koniec napisu BLIŻSZY rysunkowi: lewa kolumna k='p' (tekst rośnie w lewo, na margines), prawa k='l'
    p = T.podpis; ID = 'dlon'
    p('luk-dloniowy-powierzchowny', 118, 392, 'p', D((276, 520)), w=ID)
    p('luk-dloniowy-gleboki', 168, 300, 'p', D((300, 443)), w=ID)
    p('t-promieniowa', 190, 74, 'p', D((294, 100)), w=ID)
    p('t-lokciowa', 548, 84, 'l', D((459, 96)), w=ID)
    p('g-dloniowa-powierzchowna', 184, 204, 'p', D((254, 268)), w=ID)
    p('t-glowna-kciuka', 84, 482, 'p', D((222, 522)), w=ID)
    p('t-promieniowa-wskaziciela', 186, 958, 'p', D((211, 900)), w=ID)
    p('tt-dloniowe-wspolne-palcow', 600, 664, 'l', D((492, 652)), w=ID)
    p('tt-dloniowe-wlasciwe-palcow', 676, 884, 'l', D((634, 940)), w=ID)
    p('g-dloniowa-gleboka', 548, 226, 'l', D((452, 337)), p=2, w=ID)
    p('tt-dloniowe-srodrecza', 600, 590, 'l', D((485, 606)), p=2, w=ID)
    p('t-promieniowa--g-dloniowa-nadgarstka', 190, 140, 'p', D((316, 166)), p=2, w=ID)
    p('t-lokciowa--g-dloniowa-nadgarstka', 548, 128, 'l', D((432, 169)), p=2, w=ID)
    p('t-lokciowa--g-grzbietowa-nadgarstka', 548, 176, 'l', D((474, 205)), p=2, w=ID)
    p('t-miedzykostna-przednia', 350, 100, 'p', D((391, 96)), p=3, w=ID)
    p('luk-dloniowy-gleboki--gg-przeszywajace', 300, 500, 'p', T.punkt('luk-dloniowy-gleboki--gg-przeszywajace', .5, ID), p=3, w=ID)
    ID = 'grzbiet'
    p('t-promieniowa', 912, 86, 'l', G((236, 268)), w=ID)
    p('t-grzbietowa-i-srodrecza', 944, 172, 'l', G((232, 440)), w=ID)
    p('tt-grzbietowe-srodrecza', 556, 318, 'l', G((464, 440)), w=ID)
    p('tt-grzbietowe-palcow', 968, 566, 'l', G((213, 850)), w=ID)
    p('t-promieniowa--g-grzbietowa-nadgarstka', 925, 128, 'l', G((286, 331)), p=2, w=ID)
    p('t-lokciowa--g-grzbietowa-nadgarstka', 688, 128, 'p', G((504, 286)), p=3, w=ID)
    p('t-miedzykostna-przednia', 800, 62, 'l', G((403, 120)), p=3, w=ID)
    p('t-miedzykostna-tylna', 724, 84, 'p', G((430, 120)), p=2, w=ID)
    ID = 'przekroj'
    p('tt-grzbietowe-palcow', 930, 1040, 'l', (x+74, y-52), w=ID); p('tt-dloniowe-wlasciwe-palcow', 942, 1186, 'l', (x+72, y+40), w=ID)

    b = T.napis_tla
    b('kość promieniowa', 300, 205, 's', p=2, la='radius'); b('kość łokciowa', 452, 188, 's', p=3, la='ulna')
    b('m. nawrotny czworoboczny', 372, 78, 's', p=2, la='m. pronator quadratus')
    b('kość grochowata', 552, 268, 'l', D((470, 284)), 'os pisiforme', 2)
    b('haczyk kości haczykowatej', 552, 372, 'l', D((450, 360)), 'hamulus ossis hamati', 3)
    b('m. odwodziciel krótki kciuka', 150, 505, 's', p=2, la='m. abductor pollicis brevis')
    b('m. odwodziciel palca małego', 600, 520, 'l', D((556, 500)), 'm. abductor digiti minimi', 2)
    b('mm. międzykostne', D((322, 650))[0], D((322, 650))[1], 's', p=3, la='mm. interossei')
    b('ścięgna zginaczy w pochewce', 376, 990, 's', p=2)
    b('ścięgno prostownika długiego kciuka', 996, 268, 'p', G((210, 460)), 'tendo m. extensoris pollicis longi', 2)
    b('troczek prostowników', 830, 82, 's', p=3, la='retinaculum extensorum')
    b('rozcięgno grzbietowe', 690, 1030, 'p', (x-20, y-78), None, 2); b('pochewka i ścięgna zginaczy', 690, 1206, 'p', (x-34, y+62), None, 2)
    b('członek bliższy', x, y-20, 's', p=2)
    T.przejscie('przedramie', 't-promieniowa', 376, 18, 'g', 'Przedramię')
    T.przejscie('przedramie', 't-miedzykostna-tylna', 786, 18, 'g', 'Przedramię')
    return T

if __name__ == '__main__':
    podklad()
    T = naczynia(); T.zapisz()
