#!/usr/bin/env python3
"""Tablica 17 „reka”: ręka LEWA – strona dłoniowa, grzbiet, przekrój palca. Fakty: Bochenek t. V, s. 341–360 (ryc. 185–187, 189)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T5_wspolne import *
from _T5_wspolne import _tr
SZKIC = '--szkic' in sys.argv          # szybki, mniejszy podkład do prób
BEZ_TLA = '--naczynia' in sys.argv     # tylko naczynia i podpisy (podkład zostaje)
H = 1170

# ------------------------------------------------ układ współrzędnych
# układ własny: 55 jedn. = 1 cm, kciuk po lewej (x małe), nadgarstek ok. (368, 230); dwa ujęcia ręki lewej:
KD, KG = .90, .58
def D(p): return (40+(660-p[0])*KD, (p[1]-42)*KD)              # strona dłoniowa ręki lewej: kciuk po prawej
def G(p): return (612+p[0]*KG, (p[1]-42)*KG)                   # grzbiet ręki lewej: kciuk po lewej
D.u, G.u = KD, KG
def gT(g, T): return _tr(g, lambda q: np.array([T(p) for p in q]))

# ------------------------------------------------ szkielet ręki (układ własny)
SR = {1: ((228, 392), (120, 604)), 2: ((311, 398), (270, 757)), 3: ((372, 405), (374, 762)), 4: ((428, 399), (470, 724)), 5: ((472, 392), (551, 677))}
PAL = {1: [((112, 618), (66, 782)), ((62, 791), (40, 900))],
       2: [((262, 772), (240, 986)), ((237, 995), (227, 1118)), ((226, 1125), (221, 1208))],
       3: [((375, 777), (376, 1014)), ((376, 1023), (375, 1170)), ((375, 1178), (374, 1270))],
       4: [((474, 738), (500, 957)), ((501, 966), (511, 1101)), ((512, 1108), (515, 1197))],
       5: [((557, 691), (594, 862)), ((596, 870), (611, 966)), ((612, 973), (620, 1052))]}
NADG = {
 'lodeczkowata': [(256, 292), (264, 266), (290, 248), (322, 243), (343, 252), (347, 272), (334, 294), (314, 309), (299, 327), (280, 336), (261, 326)],
 'ksiezycowata': [(352, 252), (372, 243), (398, 243), (417, 254), (421, 274), (412, 291), (400, 287), (386, 282), (368, 285), (355, 279)],
 'trojgraniasta': [(428, 256), (450, 247), (476, 251), (488, 267), (482, 292), (464, 312), (442, 313), (428, 294)],
 'wieloboczna wieksza': [(221, 352), (234, 335), (258, 331), (279, 341), (290, 360), (284, 385), (264, 397), (239, 392), (222, 374)],
 'wieloboczna mniejsza': [(294, 344), (311, 333), (327, 339), (334, 360), (328, 385), (307, 393), (296, 374)],
 'glowkowata': [(353, 300), (368, 290), (390, 288), (405, 300), (411, 322), (413, 350), (407, 384), (389, 398), (359, 399), (342, 386), (339, 354), (343, 322)],
 'haczykowata': [(418, 312), (430, 304), (446, 320), (473, 335), (489, 353), (485, 377), (463, 392), (434, 395), (418, 387), (419, 350)]}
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
    k = T.u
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
    if dlon: L, R_ = [(250, 412), (214, 480), (186, 556), (204, 640), (240, 742)], [(302, 412), (300, 520), (286, 620), (272, 690), (258, 752)]
    else: L, R_ = [(252, 414), (216, 474), (192, 548), (212, 640), (244, 742)], [(302, 412), (300, 520), (286, 620), (272, 690), (258, 752)]
    q = mies(P, L, R_, T, n=26, sc=(.02, .10), cien=None, zaok=14*k, r=30*k, pal=MIES_G)
    if not dlon: K['im1'] = q
    for a, b in ((2, 3), (3, 4), (4, 5)):
        os_, hw = [], []
        for t0, f in ((.05, .30), (.16, .95), (.40, 1.12), (.62, 1.05), (.80, .72), (.93, .26), (1.0, .08)):
            p1, p2 = ((SR[i][0][0]+(SR[i][1][0]-SR[i][0][0])*t0, SR[i][0][1]+(SR[i][1][1]-SR[i][0][1])*t0) for i in (a, b))
            os_.append(((p1[0]+p2[0])/2, (p1[1]+p2[1])/2)); hw.append(max(3, (math.dist(p1, p2)/2-9)*f))
        brzusiec(P, os_, hw, T, n=20, sc=(0, .16), cien=None, pal=MIES_G)
        P.kreska(m(os_[:-1]), '#6a302c', 1.8*k, .5)      # szew między dwoma brzuścami
    # kości
    kosc(ksztalt(PROM), 30); kosc(ksztalt(LOKC), 24)
    if not dlon: P.kreska(m([(322, 120), (330, 170), (328, 214)]), sz=5*k, op=.3)
    for i in (1, 5, 2, 4, 3):
        a, b = SR[i]; kosc(kosc_dluga(a, b, 27 if i > 1 else 28, 13.5 if i < 5 else 12, 27 if i < 5 else 24, krzyw={1: 5, 2: 2, 3: 0, 4: -2, 5: -4}[i], seed=i), 17)
    wz = unary_union([ksztalt(q, 2) for q in NADG.values()]).buffer(16, 12).buffer(-13, 12)          # więzadła nadgarstka
    P.bryla(t(wz), ('#a99a80', '#dfd2b8', '#f6eedd', '#8a785a'), r=14*k, wyp=.5, kontur=.8*k, faktura=.2, ziarno=6*k, cien=(3*k, 5*k, 5*k, .25))
    for n, q in NADG.items():
        kosc(ksztalt(q, 2), 22, cien=(2.5*k, 4*k, 4*k, .45), wyp=1.1)
    if dlon:
        kosc(affinity.rotate(affinity.scale(Point(447, 362).buffer(1, 24), 12, 19), 12, origin=(447, 362)), 11, cien=(4, 6, 5, .5))   # haczyk
        kosc(affinity.scale(Point(467, 283).buffer(1, 24), 21, 25), 19, cien=(4, 6, 6, .5))                                 # grochowata
        kosc(affinity.scale(Point(277, 318).buffer(1, 20), 13, 11), 9, cien=(2, 3, 4, .3), kontur=.7)                                   # guzek łódeczkowatej
    for i in range(1, 6):
        F = PAL[i]
        for j, (a, b) in enumerate(F):
            last = j == len(F)-1; w = [(26, 16, 20), (21.5, 14.5, 17.5), (17, 9.5, 13)][j if not (i == 1 and j == 1) else 2]
            s = {1: 1.12, 2: 1., 3: 1.06, 4: 1., 5: .84}[i]*(1.15 if i == 1 and j == 1 else 1)
            kosc(kosc_dluga(a, b, *(q*s for q in w), klykcie=not last, seed=i*7+j), 14*s)

PX, PY = 790, 962; OBR = 60                              # środek i obrót przekroju palca
def PR(a, b): c, s = math.cos(math.radians(OBR)), math.sin(math.radians(OBR)); return PX+a*c-b*s, PY+a*s+b*c
K = {}      # kształty z podkładu, pod którymi przechodzą naczynia
def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA)
    d = lambda pts: [D(p) for p in pts]; g = lambda pts: [G(p) for p in pts]
    # ===== strona dłoniowa
    rysuj_reke(P, D, True)
    # m. nawrotny czworoboczny (gałęzie dłoniowe nadgarstka biegną wzdłuż jego dolnego brzegu)
    K['pq'] = mies(P, d([(484, -10), (400, -14), (330, -14), (262, -6)]), d([(484, 138), (420, 152), (330, 152), (262, 138)]), n=34, sc=(.06, .05), r=20, zaok=8, w=.8)
    # ścięgno zginacza promieniowego nadgarstka i odwodziciela długiego kciuka (pod nim t. promieniowa schodzi na grzbiet)
    K['fcr'] = sciegno(P, [(352, -40), (330, 70), (310, 170), (296, 256), (290, 330)], [10, 10, 9.5, 9, 7], D, cien=(3, 5, 4, .3))
    K['apl'] = sciegno(P, [(222, -40), (222, 110), (222, 236), (222, 330), (230, 396)], [10, 10, 8.5, 9, 9], D, cien=(3, 5, 4, .3))
    # ścięgno zginacza łokciowego nadgarstka -> kość grochowata
    K['fcu'] = brzusiec(P, [(520, -70), (506, 40), (489, 150), (474, 236), (468, 268)], [30, 25, 15, 11, 10], D, sc=(0, .55), n=18, cien=(3, 5, 5, .3))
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
    K['add'] = kikut(P, [(112, 634), (142, 625), (180, 606)], [6, 20, 27], D, gr=9, sc=(.18, 0), n=18, r=15)
    # kłąb kciuka: odwodziciel krótki (po nim zstępuje g. dłoniowa powierzchowna)
    K['apb'] = brzusiec(P, [(284, 314), (236, 388), (176, 490), (122, 592), (94, 652)], [14, 41, 46, 27, 5], D, sc=(.07, .10), n=36, r=24)
    # kłąb palca małego: zginacz krótki i odwodziciel – między nimi wnika g. dłoniowa głęboka
    K['fdm'] = brzusiec(P, [(449, 366), (482, 446), (522, 552), (552, 646), (565, 706)], [10, 31, 33, 19, 5], D, sc=(.05, .09), n=26, r=17)
    K['adm'] = brzusiec(P, [(474, 292), (516, 384), (556, 500), (577, 612), (583, 706)], [12, 31, 34, 22, 5], D, sc=(.05, .09), n=28, r=19)
    # troczek zginaczy – przejrzysty
    tr = ksztalt(d([(282, 300), (330, 296), (400, 300), (452, 306), (458, 372), (400, 384), (330, 384), (270, 372), (262, 330)]))
    P.bryla(tr, ('#b9ab86', '#efe7cd', '#fffef6', '#8d7d58'), r=5, op=.30, kontur=1.0, wlokna=[d([(268, y+4), (360, y-3), (456, y+3)]) for y in range(302, 384, 6)], w_moc=.7)
    # ===== grzbiet
    rysuj_reke(P, G, False)
    for i, x0, w in ((2, 350, 6), (3, 368, 6.5), (4, 388, 6), (5, 412, 5)):
        b = SR[i][1]; f = PAL[i]
        q = [(x0, -40), (x0, 180), ((x0+SR[i][0][0])/2, 330), ((SR[i][0][0]*.4+b[0]*.6), 580), b, f[0][1], f[1][0], f[2][0]]
        P.bryla(szereg(g(q), [w*.85, w*.85, w*.85, w*.9, w*1.15, w*.9, w*.8, w*.45]), 'sciegno', r=4, op=.5, cien=(1.5, 2.5, 3, .16), kontur=.8, konturop=.55)
    # prostownik długi kciuka (krzyżuje t. promieniową) i krótki
    K['epl'] = szereg(g([(336, -40), (330, 150), (296, 262), (232, 420), (124, 612), (66, 784), (58, 812)]), [4.5, 4.5, 4.4, 4.4, 4.8, 3.6, 2.4])
    P.bryla(K['epl'], 'sciegno', r=4, op=.95, cien=(2, 3.5, 3, .3), kontur=.9)
    K['epb'] = szereg(g([(262, -40), (250, 140), (228, 250), (200, 390), (104, 610)]), [4.2, 4.2, 4, 3.8, 3.4])
    P.bryla(K['epb'], 'sciegno', r=4, op=.95, cien=(2, 3.5, 3, .3), kontur=.9)
    tr = ksztalt(g([(244, 150), (330, 140), (430, 170), (512, 214), (508, 268), (430, 238), (330, 206), (246, 212)]))
    P.bryla(tr, ('#b9ab86', '#efe7cd', '#fffef6', '#8d7d58'), r=4, op=.42, kontur=.9, wlokna=[g([(246, y), (360, y+4), (510, y+62)]) for y in range(150, 212, 5)], w_moc=.7)
    # ===== przekrój palca przez podstawę członka bliższego (s. 359)
    x, y = PX, PY; O = lambda q: affinity.rotate(q, OBR, origin=(0, 0))                # obrócony, żeby nie przypominał twarzy
    sk = affinity.translate(O(ksztalt([(0, -112), (62, -98), (104, -48), (112, 14), (88, 78), (36, 116), (-36, 116), (-88, 78), (-112, 14), (-104, -48), (-62, -98)])), x, y)
    P.cien(sk, 7, 11, 12, .25)
    P.bryla(sk, 'skora', r=14, wyp=.5, kontur=2)
    P.bryla(sk.buffer(-9), 'tluszcz', r=8, wyp=.35, faktura=1.6, ziarno=5, kontur=.9, konturop=.4, plamy=1.6)
    k = affinity.translate(O(ksztalt([(0, -62), (44, -50), (60, -14), (44, 20), (0, 12), (-44, 20), (-60, -14), (-44, -50)])), x, y)
    P.bryla(k, 'kosc', r=7, wyp=.7, cien=(2, 3, 4, .3), kontur=1.8)
    P.bryla(k.buffer(-8), ('#b98f63', '#e7cfa0', '#f6e6c4', '#94703f'), r=4, wyp=.4, faktura=3.2, ziarno=3.2, kontur=.8, konturop=.5)
    P.bryla(affinity.translate(O(ksztalt([(-66, -44), (-40, -70), (0, -80), (40, -70), (66, -44), (40, -60), (0, -69), (-40, -60)])), x, y), 'sciegno', r=4, kontur=1.2)
    po = affinity.translate(O(ksztalt([(0, 22), (36, 28), (46, 54), (30, 82), (0, 90), (-30, 82), (-46, 54), (-36, 28)])), x, y)
    P.bryla(po, ('#9fb2b0', '#dfe9e6', '#fbfffd', '#5f7673'), r=6, wyp=.4, kontur=1.6)
    P.bryla(affinity.translate(O(affinity.scale(Point(0, 40).buffer(1, 24), 27, 13)), x, y), 'sciegno', r=7, faktura=1.2, ziarno=2.5, kontur=1.2, cien=(1, 2, 2, .3))
    P.bryla(affinity.translate(O(ksztalt([(-30, 60), (0, 56), (30, 60), (22, 78), (0, 81), (-22, 78)])), x, y), 'sciegno', r=6, faktura=1.2, ziarno=2.5, kontur=1.2, cien=(1, 2, 2, .3))
    P.wygas(gora=56)
    P.zapisz('reka')

def naczynia():
    T = Tablica('reka', 'Ręka', H, 'kg', 'manus', 'strona lewa')
    T.widok('dlon', 'Strona dłoniowa', 20, 0, 620, H, 'ręka lewa od\xa0przodu', (498, 1004, 'l'))
    T.widok('grzbiet', 'Grzbiet ręki', 612, 0, 388, 760, 'ta sama ręka od\xa0tyłu', (800, 768, 's'))
    T.widok('przekroj', 'Przekrój palca', 640, 830, 340, 300, 'podstawa członka bliższego; grzbiet u\xa0góry po\xa0prawej', (PX, 1108, 's'))
    d = lambda *p: [D(q) for q in p]; g = lambda *p: [G(q) for q in p]
    W = dict(w='dlon'); N = T.naczynie
    # --- pnie i łuk powierzchowny (z=6: najbliżej patrzącego)
    pr = N('t-promieniowa', d((298, 92), (294, 112), (284, 150), (262, 218), (234, 268), (214, 330), (226, 396), (268, 428)), (8.2, 6.4), z=6, zakryte=[(D((228, 290)), 1.)], pod=K['apl'], **W)
    lo = N('t-lokciowa', d((459, 92), (458, 115), (454, 160), (438, 236), (426, 300), (428, 356), (440, 404)), (8.6, 7.2), z=6, **W)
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
    w5b = N(Wl, d((434, 384), (472, 440), (520, 540), (566, 650), (594, 740), (616, 830), (632, 910), (637, 970), (637, 1012), (632, 1034)), (3.3, 1.5), od=lo, do=w5a, z=6, kret=1., seed=7, **W)
    # --- łuk głęboki i jego gałęzie (z=3, głębiej)
    lg = N('luk-dloniowy-gleboki', d((268, 428), (312, 448), (372, 458), (424, 446), (452, 424)), (6.0, 3.6), od=pr, z=3, g=1, klin=False, koniec='laczy', **W)
    N('g-dloniowa-gleboka', d((427, 340), (450, 336), (474, 350), (478, 384), (468, 412), (452, 424)), (3.3, 3.2), od=lo, do=lg, z=3, g=1, pod=[K['adm'], K['fdm']], **W)
    ms = [N('tt-dloniowe-srodrecza', d(*q), (3.2, 2.4), od=lg, do=ws[i], z=3, g=1, kret=.7, seed=i, **W) for i, q in enumerate((
        ((338, 454), (342, 540), (338, 640), (326, 716), (316, 748)), ((404, 452), (398, 530), (400, 620), (412, 696), (421, 738)), ((444, 432), (462, 510), (478, 580), (500, 650), (506, 694))))]
    for i, m in enumerate(ms):
        a = T.punkt(m, .10); N('luk-dloniowy-gleboki--gg-przeszywajace', [a, (a[0]+11, a[1]+7), (a[0]+17, a[1]+18)], (2.4, 1.7), od=m, z=3, g=1, p=2, zakryte=[(.55, 1)], **W)
    gk = N('t-glowna-kciuka', d((262, 426), (238, 486), (204, 560), (170, 622)), (4.6, 3.8), od=pr, z=3, g=1, pod=[K['add']], **W)
    N(Wl, d((170, 622), (146, 676), (126, 740), (101, 806), (80, 868), (64, 902), (44, 914), (26, 902)), (3.3, 1.5), od=gk, z=3, seed=8, kret=.8, pod=[K['add']], **W)
    N(Wl, d((180, 604), (138, 638), (84, 672), (48, 730), (28, 790), (15, 850), (17, 880), (26, 902)), (3.1, 1.6), od=gk, do=T.czesci[-1], z=3, seed=9, kret=.8, pod=[K['fpl'], K['add']], **W)
    N('t-promieniowa-wskaziciela', d((240, 480), (238, 560), (228, 660), (221, 770), (213, 860), (208, 985), (200, 1060), (195, 1118), (198, 1170), (205, 1200)), (3.5, 1.6), od=gk, do=w2, z=3, kret=.8, **W)
    # --- gałęzie nadgarstka (s. 343, 348): wzdłuż dolnego brzegu m. nawrotnego czworobocznego
    rn = N('t-promieniowa--g-dloniowa-nadgarstka', d((282, 156), (316, 166), (366, 164)), (2.7, 1.8), od=pr, z=6, g=1, p=2, kret=1, **W)
    ln = N('t-lokciowa--g-dloniowa-nadgarstka', d((453, 162), (416, 170), (366, 164)), (2.7, 1.8), od=lo, do=rn, z=6, g=1, p=2, kret=1, **W)
    N('t-promieniowa--g-dloniowa-nadgarstka', d((330, 165), (336, 214), (326, 262), (344, 318), (340, 380), (346, 454)), (1.7, 1.4), od=rn, do=lg, z=2, g=2, p=3, kret=1.6, **W)
    N('t-lokciowa--g-dloniowa-nadgarstka', d((396, 168), (400, 220), (414, 270), (406, 330), (410, 390), (404, 452)), (1.7, 1.4), od=ln, do=lg, z=2, g=2, p=3, kret=1.6, **W)
    N('t-lokciowa--g-grzbietowa-nadgarstka', d((450, 190), (482, 210), (512, 232), (526, 252)), (3.0, 2.2), od=lo, z=5, p=2, pod=K['fcu'], zakryte=[(.82, 1)], **W)
    N('t-miedzykostna-przednia', d((396, 92), (392, 116), (372, 158)), (3.2, 1.6), z=2, g=1, p=2, pod=K['pq'], tlo=True, **W)

    # ===== grzbiet
    W = dict(w='grzbiet')
    pr = N('t-promieniowa', g((262, 180), (236, 262), (222, 326), (238, 384), (262, 424), (280, 446)), (5., 4.4), z=5, zakryte=[(0, G((240, 246)))], pod=[K['epb'], K['epl'], K['im1']], poczatek='gałąź', **W)
    ra = N('t-promieniowa--g-grzbietowa-nadgarstka', g((224, 338), (272, 330), (326, 340), (376, 346), (424, 342)), (2.7, 2.1), od=pr, z=5, kret=1., **W)
    la = N('t-lokciowa--g-grzbietowa-nadgarstka', g((528, 246), (504, 286), (470, 322), (424, 342)), (2.6, 2.1), do=ra, z=5, kret=.8, poczatek='gałąź', zakryte=[(0, .16)], **W)
    N('t-promieniowa--g-grzbietowa-nadgarstka', g((262, 330), (300, 288), (356, 276), (416, 284), (474, 316)), (1.6, 1.4), od=ra, do=la, z=5, p=3, kret=1.4, seed=4, **W)
    N('t-miedzykostna-przednia', g((404, 118), (402, 140), (394, 210), (384, 346)), (2.3, 1.4), do=ra, z=3, g=1, p=2, tlo=True, kret=.8, **W)
    N('t-miedzykostna-tylna', g((432, 118), (430, 140), (424, 190), (420, 284)), (2., 1.2), z=3, g=1, p=2, tlo=True, kret=.8, seed=3, **W)
    Gp = 'tt-grzbietowe-palcow'; sm = []
    for i, q in enumerate((((334, 341), (330, 440), (322, 560), (317, 680), (320, 752)), ((398, 345), (402, 440), (412, 560), (421, 670), (422, 744)), ((452, 332), (460, 430), (482, 540), (504, 640), (512, 706)))):
        sm.append(N('tt-grzbietowe-srodrecza', g(*q), (2.5, 2.), od=ra if i < 2 else la, z=5, kret=1., seed=i+2, **W))
        a = T.punkt(sm[-1], .20); N('luk-dloniowy-gleboki--gg-przeszywajace', [(a[0]+9, a[1]-9), (a[0]+5, a[1]-3), a], (1.6, 1.6), do=sm[-1], z=5, g=1, p=3, poczatek='gałąź', zakryte=[(0, .5)], **W)
    for i, (l, r) in enumerate(((((320, 752), (298, 808), (284, 880), (274, 950)), ((320, 752), (342, 810), (348, 890), (349, 968))), (((422, 744), (406, 804), (402, 890), (401, 966)), ((422, 744), (446, 796), (460, 860), (470, 926))), (((512, 706), (514, 770), (522, 840), (529, 906)), ((512, 706), (538, 744), (555, 790), (566, 836))))):
        for j, q in enumerate((l, r)): N(Gp, g(*q), (1.8, 1.), od=sm[i], z=5, kret=.9, seed=i*2+j, **W)
    g1 = N('t-grzbietowa-i-srodrecza', g((243, 392), (226, 470), (212, 560), (206, 610)), (2.8, 2.3), od=pr, z=5, kret=.8, **W)
    N(Gp, g((206, 610), (166, 656), (136, 720), (112, 790)), (1.8, 1.), od=g1, z=5, kret=.8, **W)
    N(Gp, g((206, 610), (218, 690), (218, 780), (212, 860), (206, 930)), (1.8, 1.), od=g1, z=5, kret=.8, seed=2, **W)
    N(Gp, g((222, 330), (178, 440), (120, 550), (74, 660), (42, 770)), (1.7, 1.), od=pr, z=5, p=2, kret=.8, seed=5, **W)
    N(Gp, g((492, 300), (512, 420), (546, 560), (588, 690), (612, 800), (622, 846)), (1.7, 1.), od=la, z=5, p=2, kret=.8, seed=6, **W)
    # ===== przekrój palca
    x, y = PX, PY
    for s in (-1, 1):
        T.kropka(Wl, *PR(s*72, 40), 8.5, w='przekroj'); T.kropka(Gp, *PR(s*74, -52), 4.2, w='przekroj')

    # drobne gałązki
    for c, n, dl, a, b in ((w2, 4, 11, .25, .85), (w3a, 4, 11, .25, .85), (w4a, 4, 11, .25, .85), (w5a, 3, 9, .25, .8), (lp, 4, 26, .2, .7)):
        T.galazki(c, n, dl, a, b, seed=n, strona=-1 if c is lp else 0)

    # ===== podpisy: lewa kolumna na marginesie, środek między ujęciami, prawa kolumna przy grzbiecie
    p = T.podpis; ID = 'dlon'
    p('luk-dloniowy-powierzchowny', 92, 330, 'p', D((449, 480)), w=ID)
    p('luk-dloniowy-gleboki', 492, 211, 'l', D((300, 443)), w=ID)
    p('t-promieniowa', 470, 48, 'l', D((294, 112)), w=ID)
    p('t-lokciowa', 130, 60, 'p', D((458, 116)), w=ID)
    p('g-dloniowa-powierzchowna', 470, 142, 'l', D((254, 268)), w=ID)
    p('t-glowna-kciuka', 512, 326, 'l', D((236, 490)), w=ID)
    p('t-promieniowa-wskaziciela', 470, 885, 'l', D((211, 900)), w=ID)
    p('tt-dloniowe-wspolne-palcow', 84, 480, 'p', D((492, 652)), w=ID)
    p('tt-dloniowe-wlasciwe-palcow', 24, 700, 'p', D((632, 910)), w=ID)
    p('g-dloniowa-gleboka', 110, 235, 'p', D((452, 337)), p=2, w=ID)
    p('tt-dloniowe-srodrecza', 60, 590, 'p', D((485, 606)), p=2, w=ID)
    p('t-promieniowa--g-dloniowa-nadgarstka', 470, 90, 'l', D((316, 166)), p=2, w=ID)
    p('t-lokciowa--g-dloniowa-nadgarstka', 130, 115, 'p', D((432, 169)), p=2, w=ID)
    p('t-lokciowa--g-grzbietowa-nadgarstka', 130, 175, 'p', D((474, 205)), p=2, w=ID)
    p('t-miedzykostna-przednia', 460, 20, 'l', D((391, 96)), p=3, w=ID)
    p('luk-dloniowy-gleboki--gg-przeszywajace', 440, 470, 'l', T.punkt('luk-dloniowy-gleboki--gg-przeszywajace', .5, ID), p=3, w=ID)
    ID = 'grzbiet'
    p('t-promieniowa', 730, 88, 'p', G((228, 300)), w=ID)
    p('t-grzbietowa-i-srodrecza', 668, 272, 'p', G((226, 470)), w=ID)
    p('tt-grzbietowe-srodrecza', 972, 330, 'l', G((482, 540)), w=ID)
    p('tt-grzbietowe-palcow', 985, 470, 'l', G((559, 800)), w=ID)
    p('t-promieniowa--g-grzbietowa-nadgarstka', 930, 215, 'l', G((376, 346)), p=2, w=ID)
    p('t-lokciowa--g-grzbietowa-nadgarstka', 930, 140, 'l', G((504, 286)), p=2, w=ID)
    p('t-miedzykostna-przednia', 740, 45, 'p', G((403, 120)), p=3, w=ID)
    p('t-miedzykostna-tylna', 930, 65, 'l', G((430, 120)), p=2, w=ID)
    ID = 'przekroj'
    p('tt-grzbietowe-palcow', x+128, y-88, 'l', PR(-74, -52), w=ID); p('tt-dloniowe-wlasciwe-palcow', x+128, y+66, 'l', PR(72, 40), w=ID)

    b = T.napis_tla
    q = lambda n, U, c, la=None, pp=2: b(n, U(c)[0], U(c)[1], 's', la=la, p=pp)
    q('kość promieniowa', D, (318, 206), 'radius', 3); q('kość łokciowa', D, (470, 206), 'ulna', 3); q('m. nawrotny czworoboczny', D, (372, 118), 'm. pronator quadratus')
    b('kość grochowata', 100, 262, 'p', D((478, 284)), 'os pisiforme', 2)
    b('haczyk kości haczykowatej', 100, 300, 'p', D((450, 362)), 'hamulus ossis hamati', 3)
    q('m. odwodziciel krótki kciuka', D, (178, 480), 'm. abductor pollicis brevis'); q('m. przywodziciel kciuka (odcięty)', D, (150, 632), 'm. adductor pollicis', 3)
    b('m. odwodziciel palca małego', 62, 415, 'p', D((560, 510)), 'm. abductor digiti minimi', 2)
    q('mm. międzykostne', D, (322, 650), 'mm. interossei', 3)
    q('ścięgna zginaczy w pochewce', D, (376, 990))
    b('ścięgno prostownika długiego kciuka', 650, 200, 'p', G((214, 455)), 'tendo m. extensoris pollicis longi', 2)
    q('troczek prostowników', G, (390, 180), 'retinaculum extensorum', 3)
    b('rozcięgno grzbietowe', x-128, y-98, 'p', PR(-20, -76), None, 2); b('pochewka i ścięgna zginaczy', x-128, y+70, 'p', PR(0, 70), None, 2)
    b('członek bliższy', *PR(0, -20), 's', p=2)
    T.przejscie('przedramie', 't-promieniowa', D((378, 0))[0], 18, 'g', 'Przedramię')
    T.przejscie('przedramie', 't-miedzykostna-tylna', G((418, 0))[0], 18, 'g', 'Przedramię')
    return T

if __name__ == '__main__':
    podklad()
    T = naczynia(); T.zapisz()
