#!/usr/bin/env python3
"""Tablica 12 „oczodol”: lewy oczodół od góry (sklepienie zdjęte) i okolica powiek od przodu. Fakty: Bochenek t. V, s. 269–274, 278, 280 (ryc. 157, 158)."""
from _T4_wspolne import *
SZKIC, BEZ_TLA = '--szkic' in sys.argv, '--naczynia' in sys.argv
H = 1190
def O(p): return (p[0]-60, p[1]+52)                      # od góry: skala 118 jedn./cm; linia pośrodkowa surowe x=860; przód u góry, strona boczna po lewej
o = lambda q: [O(p) for p in q]
def F_(p): return (p[0]+6, p[1]+10)                      # powieki od przodu: lewe oko, nos po lewej stronie rysunku
f_ = lambda q: [F_(p) for p in q]
K = {}
OKO = (494, 330); RO = 142

KOSC = [(930, 98), (860, 96), (760, 104), (640, 124), (500, 150), (370, 178), (270, 206), (205, 246), (196, 300), (232, 390), (292, 500), (372, 610), (440, 700), (470, 770), (520, 850), (580, 930), (640, 1010), (720, 1060), (860, 1075), (930, 1072)]
JAMA = [(262, 262), (300, 232), (400, 206), (520, 192), (640, 190), (706, 200), (724, 260), (732, 380), (736, 520), (730, 640), (716, 735), (690, 770), (640, 764), (560, 690), (440, 580), (340, 448), (276, 330)]
NERW_W = [(520, 455), (545, 520), (588, 600), (640, 690), (690, 780), (722, 838), (790, 892), (862, 930)]
prawo = lambda: (box(*O((912, -60)), 1100, 1300), 11)

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA)
    kz = lambda g, r, **kw: P.bryla(g, kw.pop('pal', 'kosc'), r=r, **{**dict(faktura=.34, ziarno=11, plamy=1.4, kontur=1.6, wtop=prawo()), **kw})
    # ===== skóra i tkanka podskórna czoła (przekrój)
    sk = Polygon(o([(930, 40), (860, 40), (740, 52), (600, 74), (450, 104), (320, 138), (220, 176), (160, 232), (146, 300), (190, 330), (240, 300), (930, 160)])).buffer(0)
    sk = gladko(sk, 14)
    lewo = box(-100, -100, O((868, 0))[0], 1300)
    P.cien(sk.intersection(lewo), 6, 9, 12, .22)
    P.bryla(sk, 'skora', r=14, wyp=.7, wtop=prawo(), kontur=1.6)
    P.bryla(sk.buffer(-9), ('#c9a676', '#eed9b0', '#faedd0', '#93703f'), r=8, wyp=.35, faktura=.9, ziarno=7, kontur=.6, konturop=.3, plamy=1.2, wtop=(box(*O((900, -60)), 1100, 1300), 11))
    # ===== kość: podstawa czaszki (przedni dół), brzeg cięcia
    kosc = ksztalt(o(KOSC)); K['kosc'] = kosc
    P.cien(kosc.intersection(lewo), 7, 12, 14, .28); kz(kosc, 34, wyp=.6)
    # przekrój łuski czołowej ze śródkościem + zatoka czołowa
    pas_ = K['pas'] = ksztalt(o([(930, 104), (860, 103), (760, 111), (640, 131), (500, 157), (370, 185), (278, 214), (222, 250), (232, 282), (290, 246), (400, 214), (520, 194), (640, 176), (760, 168), (860, 176), (930, 176)]))
    P.bryla(pas_, 'kosc', r=6, wyp=.6, kontur=1.4, wtop=prawo())
    P.bryla(pas_.buffer(-7), ('#b98f63', '#e7cfa0', '#f6e6c4', '#94703f'), r=4, wyp=.35, faktura=3.0, ziarno=4, kontur=.8, konturop=.5, wtop=prawo())
    zc = ksztalt(o([(848, 116), (780, 120), (712, 130), (700, 148), (740, 160), (800, 157), (850, 160)]))
    P.bryla(zc, ('#8f5b4e', '#c69183', '#e6bfae', '#6d4036'), r=9, wyp=-.6, kontur=1.6)
    # przedni dół czaszki: blaszka sitowa, grzebień koguci
    bs = ksztalt(o([(800, 232), (850, 224), (900, 232), (904, 380), (898, 520), (850, 532), (802, 518), (794, 380)]))
    P.bryla(bs, ('#94794f', '#d8c6a0', '#f1e5cb', '#6f5636'), r=12, wyp=-.45, faktura=.3, ziarno=7, kontur=1.2, wtop=prawo())
    rnd = random.Random(11)
    for _ in range(64):
        s_ = rnd.choice((-1, 1)); y = rnd.uniform(246, 512); x = 862+s_*rnd.uniform(15, 44+6*math.sin((y-240)/88))
        if x < 906: P.dolek(Point(O((x, y))).buffer(rnd.uniform(1.8, 3.4)), .55, 1.6)
    kg = szereg(o([(862, 206), (863, 240), (862, 300), (861, 360), (861, 430)]), [5, 11, 12, 8, 3])
    kz(kg, 9, cien=(5, 6, 6, .4), faktura=.2)
    K['opona'] = ksztalt(o([(742, 184), (800, 178), (912, 180), (912, 222), (890, 216), (862, 204), (834, 218), (806, 232), (770, 238), (744, 226)]))
    P.bryla(K['opona'], OPONA, r=6, wyp=.4, op=.62, kontur=1.1, konturop=.6, wtop=prawo(), faktura=.1, ziarno=6)
    # ===== wejście do oczodołu: jama z tkanką tłuszczową
    jama = ksztalt(o(JAMA)); K['jama'] = jama
    kz(jama.buffer(9), 6, wyp=.7, plamy=0, cien=None)
    P.bryla(jama, ('#5d4030', '#a98768', '#cdb08c', '#4b3222'), r=26, wyp=-.7, kontur=1.8)
    P.bryla(jama.buffer(-7), ('#a07d4c', '#d6bb88', '#eedcb2', '#8a6a3a'), r=24, wyp=.45, faktura=3.4, ziarno=15, kontur=.8, konturop=.3, plamy=1.2)
    P.plama(jama.difference(jama.buffer(-20)), '#6b4a34', .42, 8)
    # ===== komórki sitowe (otwarte od góry)
    for q in ([(744, 250), (786, 244), (790, 300), (762, 320), (742, 300)], [(745, 330), (788, 312), (788, 372), (748, 378)], [(748, 392), (786, 384), (788, 446), (750, 452)], [(748, 464), (786, 458), (786, 520), (752, 528)], [(752, 540), (800, 532), (812, 590), (760, 606)]):
        g = ksztalt(o(q)); P.bryla(g, ('#8a564a', '#c99b8c', '#e8c8b9', '#6d4036'), r=11, wyp=-.8, kontur=1.6)
    # ===== kość klinowa: skrzydło mniejsze, wyrostek pochyły przedni, siodło, środkowy dół czaszki
    dol = ksztalt(o([(450, 742), (540, 800), (640, 850), (690, 910), (700, 985), (730, 1040), (690, 1052), (630, 1000), (560, 905), (500, 830)]))
    P.bryla(dol, ('#7a5f44', '#b89c78', '#d9c3a0', '#6f5636'), r=26, wyp=-.7, kontur=1.2, faktura=.3, ziarno=9)
    K['wyr'] = ksztalt(o([(430, 690), (500, 722), (576, 762), (640, 792), (677, 832), (689, 880), (682, 914), (666, 910), (652, 880), (622, 852), (560, 822), (490, 778), (440, 730)]))
    K['zat'] = ksztalt(o([(664, 872), (690, 884), (704, 906), (706, 940), (712, 985), (730, 1040), (706, 1058), (668, 1030), (640, 985), (632, 930), (642, 890)]))
    P.bryla(K['zat'], ('#5f6f80', '#b3bcc4', '#e2e5e6', '#4d5b69'), r=22, wyp=.75, kontur=1.3, cien=(4, 6, 7, .3), faktura=.12, ziarno=8)
    kz(K['wyr'], 16, wyp=.9, cien=(5, 8, 8, .42))
    si = ksztalt(o([(772, 958), (830, 940), (900, 940), (904, 1030), (840, 1040), (780, 1022)]))
    P.bryla(si, ('#7a5f44', '#b89c78', '#d9c3a0', '#6f5636'), r=20, wyp=-.7, kontur=1.2, faktura=.25, ziarno=9, wtop=prawo())
    # ===== mięśnie głębsze: prosty przyśrodkowy i boczny (od wspólnego pierścienia ścięgnistego do gałki)
    galka = Point(O(OKO)).buffer(RO, 48)
    K['mrl'] = P.miesien(o([(652, 742), (560, 676), (450, 560), (368, 440), (352, 345), (372, 290)]), o([(664, 726), (590, 655), (490, 545), (408, 440), (384, 380), (392, 300)]), n=34, sciegna=(.05, .12), w_moc=.9, r=17, cien=(5, 8, 8, .35))
    K['mrm'] = P.miesien(o([(682, 738), (690, 640), (690, 540), (672, 430), (640, 350), (612, 290)]), o([(700, 738), (718, 640), (716, 530), (698, 420), (662, 340), (622, 276)]), n=30, sciegna=(.05, .14), w_moc=.9, r=12, cien=(5, 8, 8, .35))
    # ===== n. wzrokowy (ze szczeliną, w której widać t. środkową siatkówki)
    K['n2'] = szereg(o(NERW_W), [21, 21, 21, 22, 22, 23, 26, 30])
    P.bryla(K['n2'], ISTOTA_B, r=20, wyp=.95, cien=(7, 11, 10, .45), kontur=1.8, wtop=prawo(), wlokna=[[(x+j*.9, y-j*.5) for x, y in krzywa(o(NERW_W), 20)] for j in range(-20, 21, 3)], w_moc=.35)
    skrz = ksztalt(o([(812, 902), (862, 896), (912, 902), (912, 958), (862, 966), (820, 948)])); P.bryla(skrz, ISTOTA_B, r=20, wyp=.7, kontur=1.4, wtop=prawo(), cien=(6, 9, 9, .4))
    K['szcz'] = szereg(o([(523, 468), (541, 512), (566, 560), (584, 592)]), [6, 9, 8.5, 3])
    P.bryla(K['szcz'], ('#8a6a44', '#c9ae82', '#e4d0a8', '#75582f'), r=6, wyp=-.8, kontur=1.3)
    # ===== gałka oczna
    P.cien(galka, 9, 15, 16, .42)
    rog = ksztalt(o([(424, 216), (450, 186), (494, 172), (538, 186), (564, 216), (494, 226)]))
    P.bryla(rog, ('#7d93a0', '#c7d6da', '#f4fafa', '#5a7180'), r=22, wyp=.9, kontur=1.4)
    P.bryla(galka, ('#ab9d92', '#ebe4da', '#fffefa', '#756a62'), r=RO*.9, wyp=.62, kontur=1.8, faktura=.05, ziarno=8)
    P.plama(galka.buffer(-46), '#fffdf6', .35, 22)
    P.kreska(o([(420, 214), (456, 231), (494, 236), (532, 231), (568, 214)]), '#8a8f92', 3, .5)      # rąbek rogówki
    K['galka'] = galka
    # m. skośny górny: wzdłuż ściany przyśrodkowej do bloczka; ścięgno zawraca na gałkę
    K['sob_s'] = szereg(o([(708, 236), (672, 262), (620, 300), (566, 338), (528, 360)]), [5, 5.5, 6.5, 9, 15])
    P.bryla(K['sob_s'], 'sciegno', r=6, wyp=.8, cien=(4, 7, 6, .35), kontur=1.3)
    K['sob'] = P.miesien(o([(700, 742), (716, 640), (720, 520), (716, 400), (706, 300), (704, 236)]), o([(714, 742), (738, 640), (742, 520), (736, 400), (722, 300), (714, 236)]), n=30, sciegna=(.05, .16), w_moc=.9, r=12, cien=(5, 8, 7, .4))
    P.bryla(affinity.rotate(affinity.scale(Point(O((708, 232))).buffer(1, 24), 15, 10), -30), 'chrzastka', r=8, cien=(3, 5, 4, .4), kontur=1.3)
    # kikuty: m. prosty górny i dźwigacz powieki górnej
    K['srt'] = P.miesien(o([(660, 752), (640, 716), (618, 672)]), o([(692, 748), (686, 706), (668, 655)]), n=26, sciegna=(.12, 0), w_moc=.9, r=12, cien=(5, 8, 7, .42))
    K['srp'] = P.miesien(o([(446, 262), (452, 300), (458, 344)]), o([(546, 262), (540, 300), (530, 338)]), n=40, sciegna=(.16, 0), w_moc=.9, r=15, cien=(5, 8, 7, .4))
    K['lps'] = P.miesien(o([(398, 184), (430, 226), (462, 280), (470, 312)]), o([(612, 176), (570, 222), (536, 270), (524, 304)]), n=50, sciegna=(.30, 0), w_moc=.9, r=14, cien=(5, 8, 8, .4))
    # gruczoł łzowy
    gl = ksztalt(o([(286, 262), (308, 232), (360, 212), (404, 216), (420, 244), (404, 284), (372, 322), (336, 344), (306, 326)])); K['gl'] = gl
    P.bryla(gl, ('#a8745a', '#dcaa8e', '#f5d8c6', '#7d5040'), r=20, wyp=.9, faktura=1.7, ziarno=6.5, cien=(5, 8, 8, .4), kontur=1.6)

    # ===== POWIEKI OD PRZODU
    pl = ksztalt(f_([(30, 800), (90, 756), (200, 742), (320, 764), (392, 830), (412, 930), (396, 1030), (330, 1096), (220, 1126), (110, 1120), (36, 1072), (12, 980), (12, 880)]))
    mgla = (pl.buffer(60).difference(pl.buffer(-16)), 13)
    P.bryla(pl, 'skora', r=60, wyp=.25, kontur=0, plamy=.9, wtop=mgla)
    cie = lambda q, r, kol='#b98667', op=.30, roz=9: P.plama(szereg(f_(q), r).intersection(pl.buffer(-14)), kol, op, roz)
    cie([(108, 1090), (112, 1020), (116, 960), (120, 910), (134, 876), (170, 862)], [8, 13, 15, 13, 9, 5], op=.42)       # rowek między nosem a okiem
    P.plama(ksztalt(f_([(38, 800), (70, 806), (78, 880), (66, 960), (60, 1050), (46, 1090), (26, 1040), (22, 900)])), '#fffaf0', .95, 10)   # grzbiet nosa
    cie([(150, 868), (200, 852), (262, 856), (322, 888), (344, 926)], [6, 9, 10, 9, 5], op=.34)                     # zagłębienie pod łukiem brwiowym
    cie([(150, 978), (196, 1006), (250, 1008), (304, 984), (330, 954)], [4, 8, 9, 7, 4], op=.24)                   # fałd pod powieką dolną
    # powieki zamknięte: łuk gałki pod skórą, bruzda powieki górnej, szpara, rzęsy
    gt = ksztalt(f_([(148, 938), (168, 906), (212, 884), (264, 886), (304, 910), (320, 940), (276, 957), (226, 965), (178, 957)]))
    dt = ksztalt(f_([(150, 944), (180, 958), (226, 966), (276, 958), (318, 944), (300, 972), (252, 992), (204, 990), (168, 970)]))
    P.bryla(dt, 'skora', r=16, wyp=.6, kontur=.7, konturop=.25, wtop=(ksztalt(f_([(150, 990), (230, 1002), (320, 985), (320, 1030), (150, 1030)])), 8))
    P.bryla(gt, 'skora', r=30, wyp=.75, cien=(1, 4, 4, .22), kontur=.8, konturop=.3)
    P.kreska(f_([(156, 918), (184, 892), (224, 877), (268, 880), (306, 902), (322, 926)]), '#9a6a50', 3.2, .7)
    P.kreska(f_([(162, 905), (196, 882), (240, 870), (286, 880), (316, 902)]), '#b98667', 2.2, .4)
    P.kreska(f_([(144, 938), (160, 948), (188, 959), (226, 966), (270, 959), (322, 940)]), '#4d2d20', 4.2, .9)
    rnd = random.Random(3)
    for i in range(34):                                                     # rzęsy: gęste, wygięte w dół i na zewnątrz
        t = (i+rnd.uniform(-.3, .3))/33; x = 176+t*142; y = 957+9*math.sin(math.pi*(.12+.8*t))-13*max(0, t-.62)
        dx = -6+t*24; l_ = 13+5*math.sin(math.pi*t)
        P.kreska(f_([(x, y), (x+dx*.35, y+l_*.62), (x+dx, y+l_)]), '#3d251a', 1.7, .85)
    # więzadło powiekowe przyśrodkowe (prześwituje)
    K['wpp'] = szereg(f_([(100, 930), (124, 935), (150, 940)]), [6.5, 5.5, 3.5])
    P.bryla(K['wpp'], 'sciegno', r=4, kontur=1., op=.8)
    # gruczoł łzowy (prześwituje pod brzegiem oczodołu)
    K['gl2'] = ksztalt(f_([(292, 872), (316, 862), (342, 876), (350, 902), (336, 916), (312, 902)]))
    P.bryla(K['gl2'], ('#a8745a', '#dcaa8e', '#f5d8c6', '#7d5040'), r=9, wyp=.8, faktura=1.3, ziarno=4.5, op=.62, kontur=1.)
    for i in range(330):                                                    # brew
        t = rnd.random()**.9; sz = 13*(1-.55*t)*(.55+.45*min(1, t*6)); x = 118+t*218; y = 846-46*math.sin(math.pi*(t*.80+.10))+rnd.gauss(0, .42)*sz
        w = 13+rnd.uniform(-2, 5); ka = -1.15*(1-t)**2.2+.42*t
        P.kreska(f_([(x, y), (x+w*.5*math.cos(ka), y+w*.5*math.sin(ka)-1), (x+w*math.cos(ka+.15), y+w*math.sin(ka+.15))]), rnd.choice(('#5f3f2d', '#7a553d', '#4e3224')), 1.5, .55)
    P.zapisz('oczodol')

def naczynia():
    T = Tablica4('oczodol', 'Oczodół', H, 'gs', 'orbita', 'oczodół lewy')
    T.widok('gora', 'Oczodół od góry', 40, 40, 860, 1130, 'lewy; sklepienie zdjęte, przód u\xa0góry', (16, 60, 'l'))
    T.widok('przod', 'Powieki od przodu', 0, 750, 430, 430, 'lewe oko; nos po\xa0lewej stronie rysunku', (20, 1166, 'l'))
    N = T.naczynie; W = dict(w='gora'); n2 = K['n2']; pas_ = K['pas']
    ic = N('t-szyjna-wewnetrzna', o([(694, 1026), (676, 1000), (666, 960), (676, 922), (706, 902), (738, 922), (752, 962), (762, 996)]), (20, 19), z=6, poczatek='gałąź', pod=[K['wyr'], K['zat']], koniec='przeciety', **W)
    o1 = N('t-oczna', o([(712, 904), (708, 872), (694, 838), (668, 800), (640, 762)]), (10.5, 9.6), od=ic, z=6, pod=[n2, K['wyr']], koniec='laczy', **W)
    o2 = N('t-oczna', o([(640, 762), (608, 718), (576, 676), (553, 634), (558, 598), (592, 574), (640, 562), (682, 532), (699, 482), (702, 420), (698, 350), (693, 296), (688, 250)]), [9.6, 9.4, 9.2, 9., 8.8, 8.6, 8.3, 8., 7.6, 7.2, 6.8, 6.4, 6.], od=o1, z=6, klin=False, koniec='laczy', **W)
    # 1) t. środkowa siatkówki – od dołu w głąb nerwu, w jego osi do gałki
    sr = N('t-srodkowa-siatkowki', o([(632, 750), (634, 712), (612, 656), (586, 606), (566, 562), (541, 512), (523, 468), (512, 438)]), (4.2, 3.4), od=o2, z=6, klin=False, pod=[n2.difference(K['szcz']), K['galka']], koniec='laczy', **W)
    for q in ([(512, 438), (470, 414), (424, 402), (384, 366)], [(512, 438), (498, 396), (504, 350), (484, 300)], [(512, 438), (556, 404), (594, 372), (606, 320)]):
        N('t-srodkowa-siatkowki', o(q), (2.6, 1.4), od=sr, z=6, pod=K['galka'], kret=.8, **W)
    # 2) t. łzowa
    lz = N('t-lzowa', o([(566, 660), (528, 614), (478, 550), (420, 466), (380, 398), (350, 336), (322, 284), (304, 250), (300, 226)]), (6.2, 3.8), od=o2, z=6, pod=K['gl'], kret=.7, **W)
    for q, r in (([(384, 405), (392, 360), (396, 306), (388, 270)], 2.6), ([(362, 362), (330, 336), (312, 308)], 2.4), ([(346, 330), (352, 290), (344, 250)], 2.4)):
        N('t-lzowa', o(q), (r, 1.2), od=lz, z=6, kret=.6, **W)
    N('t-lzowa', o([(312, 262), (326, 230), (352, 208)]), (2.6, 1.6), od=lz, z=6, pod=K['gl'], **W)
    N('t-lzowa', o([(520, 604), (490, 610), (462, 634), (446, 664)]), (2.4, 1.6), od=lz, z=6, p=2, kret=.8, pod=K['kosc'].difference(K['jama']), **W)
    # 3) tt. rzęskowe tylne: pień boczny i przyśrodkowy, wężowato dokoła nerwu
    R = 'tt-rzeskowe-tylne-dlugie-i-krotkie'; G = K['galka']
    b1 = N(R, o([(554, 616), (532, 584), (524, 548), (506, 520), (498, 490)]), (4., 3.), od=o2, z=6, kret=1.2, **W)
    for q in ([(500, 498), (484, 482), (476, 460)], [(506, 520), (512, 494), (504, 472), (500, 456)], [(524, 550), (504, 540), (470, 500), (452, 470)]): N(R, o(q), (2.2, 1.4), od=b1, z=6, kret=1., pod=G.buffer(-7), **W)
    N(R, o([(502, 508), (466, 480), (424, 452), (384, 404), (368, 340), (376, 276), (400, 238)]), (2.6, 1.5), od=b1, z=6, kret=.6, pod=G.buffer(-7), **W)
    b2 = N(R, o([(626, 566), (606, 538), (592, 512), (572, 494), (558, 480)]), (4., 2.8), od=o2, z=6, kret=1.2, seed=3, **W)
    for q in ([(566, 488), (552, 474), (546, 456)], [(592, 512), (596, 488), (584, 466), (580, 448)]): N(R, o(q), (2.2, 1.4), od=b2, z=6, kret=1., pod=G.buffer(-7), **W)
    N(R, o([(600, 526), (612, 494), (608, 452), (618, 400), (626, 330), (612, 270), (588, 236)]), (2.6, 1.5), od=b2, z=6, kret=.6, seed=4, pod=G.buffer(-7), **W)
    # 4) gałęzie mięśniowe
    M_ = 'gg-miesniowe'
    N(M_, o([(604, 712), (574, 706), (540, 672), (504, 624), (474, 588)]), (3.2, 1.5), od=o2, z=6, kret=.8, **W)
    N(M_, o([(650, 558), (668, 588), (668, 628), (654, 668)]), (3., 1.7), od=o2, z=6, kret=.8, **W)
    m1 = N(M_, o([(702, 440), (684, 410), (668, 374), (648, 332), (626, 290), (604, 262)]), (3.6, 1.8), od=o2, z=6, kret=.6, **W)
    N(M_, o([(618, 280), (596, 288), (574, 282)]), (1.6, .9), od=m1, z=6, p=2, **W); N(M_, o([(608, 266), (590, 250), (578, 232)]), (1.6, .9), od=m1, z=6, p=2, **W)
    N(M_, o([(700, 470), (722, 452), (730, 416), (724, 376)]), (2.8, 1.4), od=o2, z=6, kret=.6, **W)
    # 5) t. nadoczodołowa – najwyżej, tuż pod sklepieniem, nad dźwigaczem powieki
    no = N('t-nadoczodolowa', o([(616, 567), (606, 510), (588, 430), (560, 340), (532, 262), (512, 206), (502, 160), (494, 122)]), (6., 4.4), od=o2, z=6, kret=.8, pod=pas_, koniec='przeciety', **W)
    for q in ([(556, 330), (526, 306), (504, 270)], [(540, 284), (556, 250), (562, 222)]): N('t-nadoczodolowa', o(q), (2., 1.), od=no, z=6, kret=.6, **W)
    # 6, 7) tt. sitowe – jedyne gałęzie strony przyśrodkowej
    st = N('t-sitowa-tylna', o([(692, 512), (720, 520), (748, 512), (772, 494), (786, 484)]), (4., 2.2), od=o2, z=6, pod=K['sob'], kret=.6, **W)
    N('t-sitowa-tylna', o([(746, 512), (764, 540), (778, 566), (796, 584)]), (2.6, 1.3), od=st, z=6, kret=.8, **W); N('t-sitowa-tylna', o([(766, 500), (774, 516), (776, 532)]), (1.6, .9), od=st, z=6, **W)
    sp = N('t-sitowa-przednia', o([(699, 362), (722, 352), (748, 346), (776, 330), (806, 316), (824, 296), (830, 268), (826, 246)]), (5., 3.), od=o2, z=6, pod=K['sob'], kret=.4, **W)
    N('t-sitowa-przednia', o([(828, 256), (842, 262), (850, 280)]), (1.8, .9), od=sp, z=6, p=2, **W); N('t-sitowa-przednia', o([(772, 332), (764, 356), (770, 374)]), (2., 1.), od=sp, z=6, kret=.6, **W); N('t-sitowa-przednia', o([(776, 330), (770, 300), (764, 270)]), (2., 1.), od=sp, z=6, kret=.6, **W)
    op = N('t-oponowa-przednia', o([(829, 284), (812, 262), (800, 236), (796, 210), (782, 194)]), (2.8, 1.3), od=sp, z=6, kret=.6, **W)
    N('t-oponowa-przednia', o([(798, 224), (822, 206), (850, 192)]), (1.8, .9), od=op, z=6, kret=.6, **W)
    # 8) tt. powiekowe przyśrodkowe, 9) nadbloczkowa, 10) grzbietowa nosa
    P_ = 'tt-powiekowe-przysrodkowe'
    pp = N(P_, o([(691, 274), (668, 244), (650, 222)]), (4., 3.4), od=o2, z=6, koniec='laczy', **W)
    N(P_, o([(650, 222), (624, 204), (590, 186), (556, 174)]), (2.8, 2.), od=pp, z=6, pod=pas_, **W); N(P_, o([(650, 222), (640, 198), (632, 170)]), (2.6, 2.), od=pp, z=6, pod=pas_, **W)
    N('t-nadbloczkowa', o([(688, 250), (684, 214), (678, 170), (672, 128), (668, 98)]), (5.4, 4.6), od=o2, z=6, klin=False, pod=pas_, koniec='przeciety', **W)
    N('t-grzbietowa-nosa', o([(688, 250), (708, 208), (744, 164), (780, 118), (800, 84)]), (4.8, 4.), od=o2, z=6, klin=False, pod=pas_, koniec='przeciety', **W)

    # ================= POWIEKI OD PRZODU
    W = dict(w='przod'); f = f_
    oc = N('t-oczna', f([(152, 896), (142, 900), (132, 907)]), (5., 5.), z=5, poczatek='gałąź', koniec='laczy', zakryte=[(0, .45)], **W)
    nb = N('t-nadbloczkowa', f([(132, 907), (124, 886), (126, 852), (116, 814), (112, 782)]), (4.6, 2.4), od=oc, z=5, klin=False, kret=.6, **W)
    N('t-nadbloczkowa', f([(125, 844), (138, 816), (146, 786)]), (2.6, 1.4), od=nb, z=5, kret=.6, **W); T.galazki(nb, 3, 13, .4, .95)
    ka = N('t-katowa', f([(104, 1112), (94, 1080), (88, 1048), (88, 1020)]), (4.2, 3.6), z=5, tlo=True, koniec='laczy', **W)
    gn = N('t-grzbietowa-nosa', f([(132, 907), (112, 926), (98, 958), (90, 990), (88, 1020)]), (4.2, 3.4), od=oc, do=ka, z=5, klin=False, kret=.5, **W)
    N('t-grzbietowa-nosa', f([(97, 962), (76, 980), (62, 1012), (56, 1048)]), (2.4, 1.2), od=gn, z=5, kret=.8, **W); T.galazki(gn, 3, 12, .3, .9, strona=1)
    n1 = N('t-nadoczodolowa', f([(212, 874), (208, 850), (214, 816), (226, 782)]), (4.4, 2.), z=5, poczatek='gałąź', zakryte=[(0, .10)], kret=.8, **W)
    N('t-nadoczodolowa', f([(208, 846), (190, 816), (186, 782)]), (3., 1.4), od=n1, z=5, kret=.8, **W); N('t-nadoczodolowa', f([(212, 826), (246, 804), (276, 790)]), (2.4, 1.2), od=n1, z=5, kret=.8, **W); T.galazki(n1, 3, 13, .3, .95)
    z1 = N('t-lzowa', f([(326, 886), (330, 912), (330, 932)]), (3.6, 3.2), z=5, poczatek='gałąź', koniec='laczy', pod=K['gl2'], **W)
    zg = N('t-lzowa', f([(330, 930), (316, 930), (296, 940)]), (2.6, 2.2), od=z1, z=5, klin=False, **W); zd = N('t-lzowa', f([(330, 930), (326, 952), (306, 964)]), (2.6, 2.2), od=z1, z=5, klin=False, **W)
    pm = N(P_, f([(134, 906), (142, 918), (148, 930)]), (3.6, 3.4), od=oc, z=5, koniec='laczy', **W)
    a1 = N(P_, f([(144, 922), (162, 930), (192, 940), (228, 946), (264, 945), (296, 940)]), (3., 2.2), od=pm, do=zg, z=5, kret=.4, **W)
    a2 = N(P_, f([(148, 930), (150, 950), (166, 968), (196, 980), (236, 982), (276, 975), (306, 964)]), (3., 2.2), od=pm, do=zd, z=5, klin=False, kret=.4, pod=K['wpp'], **W)
    T.galazki(a1, 6, 14, .15, .92, strona=-1, seed=2); T.galazki(a2, 5, 12, .15, .92, strona=1, seed=2)

    # ================= PODPISY
    p = T.podpis; I = 'gora'; X = 880; Y = 150
    c = lambda x, y: O((x, y))
    p('t-oczna', X, 625, 'l', c(700, 480), w=I); p('t-nadoczodolowa', 440, 130, 'p', c(497, 136), w=I); p('t-nadbloczkowa', 560, 60, 'p', c(670, 112), w=I); p('t-grzbietowa-nosa', X, 80, 'l', c(790, 102), w=I)
    p('t-lzowa', Y, 560, 'p', c(420, 466), w=I); p('t-sitowa-przednia', X, 330, 'l', c(812, 312), w=I); p('t-sitowa-tylna', X, 540, 'l', c(772, 494), w=I); p('t-oponowa-przednia', X, 215, 'l', c(797, 222), w=I)
    p(R, Y, 660, 'p', c(515, 536), w=I); p('t-srodkowa-siatkowki', X, 830, 'l', c(566, 562), w=I); p(M_, X, 440, 'l', c(690, 420), w=I)
    p('t-szyjna-wewnetrzna', 520, 1130, 'p', c(752, 965), w=I); p(P_, Y, 200, 'p', c(660, 234), p=2, w=I)
    I = 'przod'; f1 = F_
    p(P_, 336, 1050, 'l', f1((240, 982)), w=I); p('t-nadoczodolowa', 250, 742, 'l', f1((222, 792)), w=I); p('t-nadbloczkowa', 104, 742, 'p', f1((116, 814)), w=I); p('t-grzbietowa-nosa', 52, 960, 'p', f1((92, 982)), w=I); p('t-lzowa', 392, 930, 'l', f1((330, 915)), p=2, w=I); p('t-katowa', 40, 1100, 'p', f1((92, 1070)), p=2, w=I)
    t = T.napis_tla
    t('gałka oczna', *c(470, 380), 's', la='bulbus oculi'); t('n. wzrokowy', 760, 870, 'l', c(724, 836), 'n. opticus', 2); t('m. prosty boczny', *c(420, 560), 'p', c(470, 560), 'm. rectus lateralis', 2)
    t('m. skośny górny', 830, 620, 'l', c(729, 590), 'm. obliquus superior', 2); t('m. prosty przyśrodkowy', 560, 760, 'p', c(700, 600), 'm. rectus medialis', 2); t('bloczek', 770, 270, 'l', c(712, 230), 'trochlea', 3)
    t('m. prosty górny (odcięty)', 690, 830, 'l', c(664, 710), 'm. rectus superior', 3); t('dźwigacz powieki górnej (odcięty)', *c(500, 225), 's', la='m. levator palpebrae superioris', p=2)
    t('gruczoł łzowy', 110, 380, 'p', c(300, 300), 'glandula lacrimalis', 2); t('wyrostek pochyły przedni', 480, 960, 'p', c(676, 880), 'processus clinoideus anterior', 2); t('skrzyżowanie wzrokowe', X, 985, 'l', c(866, 932), 'chiasma opticum', 2)
    t('zatoka jamista', 560, 1030, 'p', c(672, 990), 'sinus cavernosus', 2); t('kość czołowa', *c(560, 158), 's', la='os frontale', p=2); t('blaszka sitowa', X, 490, 'l', c(880, 420), 'lamina cribrosa', 2); t('zatoka czołowa', X, 145, 'l', c(820, 138), 'sinus frontalis', 3); t('opona twarda', X, 270, 'l', c(890, 210), 'dura mater', 3)
    t('więzadło powiekowe przyśrodkowe', 30, 905, 'p', f1((110, 932)), 'lig. palpebrale mediale', 2)
    T.przejscie('mozg', 't-szyjna-wewnetrzna', 752, 1108, 'd', 'Mózgowie'); T.przejscie('jama-nosowa', 't-sitowa-przednia', 806, 735, 'd', 'Jama nosowa'); T.przejscie('glowa-bok', 't-katowa', 130, 1130, 'd', 'Głowa z boku')
    return T

if __name__ == '__main__':
    podklad()
    try: T = naczynia(); T.zapisz(); lekkie_osie('oczodol')
    except NameError as e: print('bez naczyń', e)
