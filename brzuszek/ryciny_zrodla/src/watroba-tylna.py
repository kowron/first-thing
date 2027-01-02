from _T04_wspolne import *
S = Rys('watroba-tylna', 560, 'Wątroba widziana od tyłu: powierzchnia tylna bez otrzewnej, przyczepy więzadła wieńcowego, żyła główna dolna i płat ogoniasty; obok przekrój strzałkowy')
Y0 = 34
q_ = lambda P_: [(x, y + Y0) for x, y in P_]
# ================= KSZTAŁTY (widok od tyłu: strona prawa ciała po prawej) =================
KON = q_([(165, 90), (188, 85), (214, 77), (244, 72), (274, 77), (303, 94), (324, 122), (335, 156), (338, 194), (335, 236), (326, 274), (311, 298), (292, 303), (268, 293), (244, 277), (226, 265), (214, 261.5),
          (202, 258), (184, 253), (168, 250), (158, 246), (151, 235), (145, 235), (138, 242), (124, 241), (106, 229), (90, 208), (72, 187), (52, 170), (37, 157), (31, 144), (35, 129), (50, 117), (76, 107), (106, 99), (138, 93)])
WAT = Polygon(cr_pts(KON, 10, True)).buffer(0)
KG = gd(WAT)
PRA, LEW = (350, 189), (24, 143)       # wolne końce więzadeł trójkątnych
# przyczepy blaszek
A_P = q_([(169, 84), (169.3, 94), (174, 101), (190, 102), (212, 102.5), (240, 106.5), (268, 116), (295, 132), (317, 154), (332, 176), PRA])     # blaszka przednia, strona prawa
A_L = q_([(162, 84), (162, 94), (158, 104), (147, 114), (126, 122.5), (98, 130), (68, 136), (44, 139.5), LEW])        # blaszka przednia, strona lewa
T_L = q_([LEW, (44, 145), (68, 141.8), (98, 135.4), (122, 128.5), (137, 126), (144, 133), (146, 150), (145, 176), (144.5, 200), (146, 218), (152, 230), (166, 233), (184, 232.5), (200, 232)])   # blaszka tylna: lewy brzeg -> szczelina -> przedni brzeg wnęki
T_S = q_([(200, 222), (187, 224.5), (177, 219.5), (168, 221), (160, 226), (153, 221), (150.5, 207), (150.5, 188), (151, 165), (152.5, 146), (158, 134.5), (168, 130.5), (177, 137), (181, 152), (182, 176), (183, 198), (190, 211), (206, 215), (228, 212), (256, 208), (284, 206), (311, 203), (330, 198), PRA])  # tylny brzeg wnęki -> w górę, nad płatem ogoniastym, pod żyłą główną i w prawo
TYL = Polygon(cr_pts(A_P[2:], 12) + cr_pts(T_S[6:], 12)[::-1] + cr_pts(T_L[:10], 12)[::-1] + cr_pts(A_L[2:], 12)[::-1]).buffer(0).intersection(WAT)
OGO = W(q_([(153, 208), (152, 190), (153, 166), (155, 147), (160, 137), (168, 133.5), (175, 139), (178.5, 153), (180, 176), (182, 199), (190, 212), (196, 219), (186, 223), (176, 217), (168, 219), (160, 224), (154, 219)]))
SZC = W(q_([(149, 130), (153, 134), (153.5, 150), (153, 172), (153, 196), (155, 214), (152, 240), (147, 240), (144, 216), (143.5, 190), (144.5, 164), (145, 142)])).intersection(WAT.buffer(-1.2))
WNE = W(q_([(146, 214), (156, 218), (168, 215), (182, 217), (200, 216), (214, 218), (216, 224), (206, 229), (188, 230), (168, 230), (152, 229)]))
RYN = W(q_([(182, 100), (196, 98), (213, 100), (217, 120), (219, 150), (219, 180), (220, 206), (216, 222), (190, 220), (183, 200), (181, 170), (180, 130)]))

# ================= WIĘZADŁO SIERPOWATE: krótki rąbek nad zarysem =================
blaszka(S, 'si', q_([(157, 96), (166, 95), (174, 93)]), q_([(151, 71), (164, 68), (177, 68)]), n=6, op=.3, podklad=.6, zwis=0, brzegB=False)
S.path(linia(q_([(157, 96), (155, 84), (151, 71)])) + linia(q_([(174, 93), (175.5, 80), (177, 68)])), stroke='teal', sw=1)
b_ = linia(q_([(151, 71), (164, 68), (177, 68)]))
S.path(b_, stroke='cc', sw=4.4)
S.path(b_, stroke='teal', sw=3.3)
S.path(b_, stroke='bg', sw=1)
# ================= WĄTROBA =================
bryla4(S, 'wat', KG, ton='musc', t0=.6, t1=1, glebia=38, kontur=0, rzut=(3, 5), rzut_op=.14, blask=.46, cien=.34, n=10, zostaw=True)
plama(S, 'b1', 268, 100 + Y0, 60, 22, op=.55, rot=14)
plama(S, 'b2', 86, 116 + Y0, 46, 11, op=.5, rot=-14)
plama(S, 'c1', 92, 178 + Y0, 62, 30, 'cc', .16, rot=40)        # powierzchnia dolna płata lewego
plama(S, 'c2', 262, 232 + Y0, 54, 24, 'cc', .24, rot=-4, sr=.7)   # wycisk nerkowy
plama(S, 'b4', 300, 276 + Y0, 34, 20, op=.25, rot=-30)
kropki(S, WAT.buffer(-8).difference(unary_union([TYL, SZC, WNE, OGO]).buffer(4)), 150, .75, 'cc', .12, seed=12)
# powierzchnia tylna
d = gd(TYL)
S.path(d, fill='bg', fop=.55)
S.path(d, fill='soft', fop=.6)
plama(S, 't1', 300, 188 + Y0, 60, 40, 'musc', .3)
plama(S, 't2', 226, 158 + Y0, 26, 56, 'cc', .12)
kropki(S, TYL.buffer(-3), 210, .85, 'musc', .75, seed=5)
# żyły wątrobowe prześwitujące w miąższu
for k_, (w0, w1, P_) in enumerate(((14, 8.5, [(204, 108), (220, 113), (235, 122), (249, 135)]), (12, 7, [(197, 107), (180, 107), (160, 111), (138, 113)]))):
    c = cr_pts(q_(P_), 12)
    g, L_, R_, _, _ = vtube(c, lambda s, t: w0 + (w1 - w0) * t)
    G = S.lingrad('zw%d' % k_, c[0][0], c[0][1], c[-1][0], c[-1][1], [(0, 'ven', .9), (.45, 'ven', .7), (1, 'ven', .1)], 'userSpaceOnUse')
    S.path(gd(g), fill=G)
    S.path(gd(LineString(L_[:int(len(L_) * .86)])) + gd(LineString(R_[:int(len(R_) * .86)])), stroke='cc', sw=1, sop=.6, dash='3 2.6')
S.eg()
S.uz('wat', stroke='cc', sw=2)
bruzda(S, 'wn', unary_union([SZC, WNE]).buffer(1).buffer(-1), .45, .4)
bruzda(S, 'ry', RYN.intersection(WAT), .22, 0, kontur=.9)
bryla4(S, 'og', OGO, ton='musc', t0=.5, t1=.9, glebia=13, kontur=1.4, rzut=(1.6, 2.6), rzut_op=.2, blask=.5, cien=.3)
# wycisk nadnerczowy
NAD = W(q_([(224, 168), (232, 176), (241, 190), (242, 200), (232, 204), (224, 202), (221.5, 186)]))
for k_ in range(5):
    S.path(gd(NAD.buffer(1 - 1.5 * k_)), fill='musc', fop=.12)
    S.path(gd(affinity.translate(NAD, -.8, -1).difference(affinity.translate(NAD, 1 + k_ * .8, 1.4 + k_ * .9)).intersection(NAD)), fill='cc', fop=.05)
# ================= PRZYCZEPY =================
for nm, P_ in (('tp', [(322, 171), (337, 183), PRA, (337, 196), (322, 199)]), ('tl', [(48, 139), (34, 141), LEW, (34, 146), (48, 145)])):
    g = Polygon(q_(P_)).buffer(0)
    S.path(gd(g), fill='bg', fop=.7)
    S.path(gd(g), fill='teal', fop=.3)
linia_otrz(S, A_P)
linia_otrz(S, T_S)
linia_otrz(S, cr_pts(A_L, 12) + cr_pts(T_L, 12)[1:], surowe=True)
# ================= ŻYŁA GŁÓWNA DOLNA =================
zg = pas(q_([(201, 60), (199.5, 90), (199.5, 130), (201, 180), (203, 243)]), 27, 29)
Z = zg
bryla4(S, 'zg', Z, baza='ven', ton='cc', t0=0, t1=.1, glebia=16, kontur=1.8, rzut=(2, 3), rzut_op=.2, blask=.6, cien=.4)
S.path(gd(elipsa(201, 60 + Y0, 13.6, 5.2, -2)), fill='ven', stroke='cc', sw=1.7)
wkleslosc(S, 'zgo', elipsa(201, 60 + Y0, 10.6, 3.4, -2), dno='ven', op=.5, glebia=3.5, kontur=.9)
S.path(gd(elipsa(203, 243 + Y0, 14.4, 4.6, 0)), fill='ven', stroke='cc', sw=1.7)
S.path(gd(elipsa(203, 243 + Y0, 11.4, 2.9, 0)), fill='cc', fop=.45)
# ================= PANEL: PRZEKRÓJ STRZAŁKOWY =================
PY = 424
S.ks('ram', gd(box(18, PY + 12, 362, PY + 178).buffer(12)))
S.uz('ram', fill='soft3', fop=.35, stroke='cc', sw=1.3, sop=.45)
r_ = lambda P_: [(x, y + PY) for x, y in P_]
PO = r_([(82, 190), (79, 150), (81, 108), (92, 66), (116, 34), (152, 17), (190, 17), (222, 36), (242, 72), (250, 112), (252, 150), (253, 190)])     # oś przepony
prz = pas(PO, 8.5, 8.5)
# jama otrzewnej: ścienna od przodu po przeponie, zawinięcie u góry zrostu, wątroba dookoła, zawinięcie na nerkę
SC = r_([(89, 190), (86, 150), (88, 110), (98, 71), (120, 41.5), (153, 25), (178, 23.5), (191, 27), (192, 31), (184, 32.5)])
TR = r_([(184, 32.5), (156, 34), (127, 49), (107, 76), (97.5, 111), (96, 141), (100, 152), (108, 151), (128, 138), (154, 124), (180, 116), (200, 117), (216, 122), (224.5, 124), (224, 129), (214, 131)])
NE = r_([(214, 131), (203, 138), (196, 152), (194, 170), (195, 190)])
c1, c2, c3 = cr_pts(SC, 12), cr_pts(TR, 12), cr_pts(NE, 12)
JAMA = Polygon(c1 + c2[1:] + c3[1:]).buffer(0)
WA = W(r_([(184, 33.5), (157, 36), (129, 51), (109, 78), (100, 112), (98.5, 140), (102, 149), (108, 148), (127, 135.5), (153, 121.5), (180, 113.5), (201, 114.5), (217, 119.5), (228, 121), (234, 112), (233, 90), (226, 64), (214, 44), (200, 34)]))
KADR = S.clip('kadr', gd(box(12, PY + 2, 368, PY + 188)))
S.add('<g %s>' % KADR)
# tkanka za otrzewną: u góry zrost bez otrzewnej, niżej tłuszcz wokół nerki
RES = Polygon(cr_pts(PO, 12)).difference(prz).difference(WA.buffer(.4)).difference(JAMA.buffer(.6))
ZR = RES.intersection(box(188, PY, 300, PY + 119))
ZR = max(ZR.geoms, key=lambda g: g.area) if hasattr(ZR, 'geoms') else ZR
S.path(gd(RES.intersection(box(188, PY + 116, 300, PY + 190)).buffer(.5)), fill='soft3')
S.path(gd(JAMA), fill='bg')
S.path(gd(JAMA), fill='teal', fop=.14)
S.path(gd(prz), fill='bg')
S.path(gd(prz), fill='musc', fop=.72, stroke='cc', sw=1.3)
pz = cr_pts(PO, 12)
S.path(''.join(gd(LineString(offset_poly(pz, o))) for o in (-2, 0, 2)), stroke='bg', sw=.8, sop=.55)
# zrost bez otrzewnej
S.path(gd(ZR), fill='bg')
S.path(gd(ZR), fill='hi', stroke='cc', sw=1)
kropki(S, ZR.buffer(-1.6), 26, .7, 'cc', .4, seed=4)
bryla4(S, 'pw', WA, ton='musc', t0=.6, t1=1, glebia=22, kontur=1.6, rzut=None, blask=.35, cien=.28, n=8)
kropki(S, WA.buffer(-7), 50, .75, 'cc', .2, seed=3)
for x, y, r in ((150, 66, 4.2), (196, 72, 5), (134, 104, 2.6)):
    S.circle(x, y + PY, r, fill='ven', stroke='cc', sw=1)
    S.circle(x, y + PY, r * .62, fill='bg', fop=.65)
# nerka prawa
NK = W(r_([(219, 137), (231, 133), (242, 141), (246, 158), (244, 178), (236, 194), (222, 197), (211, 188), (207, 172), (206, 154), (210, 142)]))
bryla4(S, 'nk', NK, ton='art', t0=.3, t1=.65, glebia=14, kontur=1.6, rzut=None, blask=.45, cien=.3, n=6)
for q in (c1 + c2[1:] + c3[1:],):
    d = gd(LineString(q), .12)
    S.path(d, stroke='teal', sw=2.4)
S.eg()
S.uz('ram', stroke='cc', sw=1.3, sop=.45)

if NAP:
    S.text(190, 15, 'widok od tyłu: strona prawa po prawej', 13.5, 700, 'middle')
    S.text(6, 15, 'lewa', 11.5, 500, op=.8)
    S.text(374, 15, 'prawa', 11.5, 500, 'end', .8)
    S.text(86, 204, 'płat lewy', 14, 700, 'middle')
    S.text(297, 290, 'płat prawy', 14, 700, 'middle')
    S.text(272, 192, ['powierzchnia', 'tylna', ('bez otrzewnej', 11.5, 500, .8)], 12.5, 650, 'middle')
    podpis(S, 6, 40, ['więzadło', 'wieńcowe'], (124, 159.6), sub=['obie blaszki', 'razem'], skad=(70, 74))
    podpis(S, 6, 108, ['więzadło', 'trójkątne lewe'], (30, 176.6), skad=(20, 128))
    podpis(S, 118, 40, ['więzadło', 'sierpowate'], (164, 110), strona='c', skad=(130, 60))
    podpis(S, 192, 40, ['żyła główna', 'dolna'], (200, 114), strona='c', skad=(196, 60))
    podpis(S, 258, 40, ['żyły', 'wątrobowe'], (231, 153), strona='c', skad=(254, 60))
    podpis(S, 374, 40, ['blaszka', 'przednia'], (293, 164.5), strona='p', sub=['więzadło', 'wątrobno-', 'przeponowe'], skad=(312, 88))
    podpis(S, 6, 240, 'sieć mniejsza', (145, 224), sub='przyczep')
    podpis(S, 6, 276, 'płat ogoniasty', (165, 216))
    podpis(S, 6, 300, 'wnęka wątroby', (174, 260))
    podpis(S, 160, 338, ['wycisk', 'nadnerczowy'], (232, 228), strona='c', skad=(185, 334), przez=[(224, 312)])
    podpis(S, 238, 358, 'blaszka tylna', (251, 243), strona='c', sub=['więzadło', 'wątrobno-nerkowe'], skad=(246, 346))
    podpis(S, 374, 358, ['więzadło', 'trójkątne prawe'], (344, 224.5), strona='p', skad=(358, 346))
    # panel
    S.text(8, PY - 9, 'Przekrój strzałkowy przez płat prawy', 13, 700)
    S.text(160, PY + 92, 'wątroba', 14, 700, 'middle')
    S.text(146, PY + 164, 'jama otrzewnej', 11.5, 500, 'middle', .8)
    S.text(20, PY + 180, 'przód', 11.5, 500, op=.8)
    S.text(360, PY + 180, 'tył', 11.5, 500, 'end', .8)
    podpis(S, 18, PY + 62, 'przepona', (90, PY + 70))
    podpis(S, 264, PY + 26, 'blaszka przednia', (190, PY + 28), skad=(260, PY + 22))
    podpis(S, 264, PY + 66, 'zrost z przeponą', (239, PY + 84), sub='bez otrzewnej', skad=(260, PY + 62))
    podpis(S, 264, PY + 112, 'blaszka tylna', (223.5, PY + 127), skad=(260, PY + 108))
    podpis(S, 264, PY + 146, 'nerka prawa', (232, PY + 160), skad=(260, PY + 142))
S.h = PY + 196
zap4(S)
