# Naczynia całej trzustki: tętnice od przodu, żyły od tyłu. python3 trzustka-naczynia.py [bryla]
from _T01_wspolne import *
NAP = 'bryla' not in sys.argv
FIG = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), 'data/notatka/fig/')
S = Ryc2('trzustka-naczynia', 634, 'Naczynia trzustki: tętnice w widoku od przodu, żyły w widoku od tyłu')
KK = .93
UA = Uk(KK, 37, 22)
UB = UkM(KK, 341, 326)

# ---------------- układ wzorcowy (15 j. = 1 cm; prawa strona ciała = mniejszy x)
OS_D = [(131, 86), (119, 87.5), (104, 94), (95, 108), (93, 128), (93.5, 152), (95, 176), (99, 196), (109, 210), (125, 217), (148, 219), (172, 218.5), (195, 214.5), (214, 205), (227, 190), (235, 174), (243, 159.5)]
AO = [(211, -6), (210, 40), (209, 100), (208, 170), (207, 262)]
PT = [(210, 47), (209, 54), (208, 60)]
HEP = [(208, 60), (198, 72), (186, 83), (173, 90), (160, 93)]
WLA = [(160, 93), (155.5, 85), (154, 75), (155, 66)]
GDA = [(160, 93), (158, 102), (155, 112), (151, 121)]
TYL = [(158, 101), (149, 108), (137, 113), (127, 121), (122.5, 132), (126, 143), (136, 151), (150, 156)]
TYLd = [(186, 156), (176, 163), (163, 162.5), (150, 156)]
PRZ = [(151, 121), (138, 119.5), (125, 121.5), (115, 129), (111, 143), (111, 159), (113.5, 173)]
PRZd = [(186, 156), (184, 167), (178, 179), (165, 189), (149, 194.5), (131, 192), (120, 185), (113.5, 173)]
TK = [(211, 98), (211, 118), (208, 140), (204, 160), (201, 185), (200, 215), (200, 252)]
DOL = [(205.5, 150), (196, 152.5), (186, 156)]
LIE = [(208, 60), (215, 70), (224, 74), (232, 68), (239, 72), (243, 86), (251, 93), (259, 85), (263, 73), (271, 68), (279, 75), (285, 85), (293, 82), (298, 68), (305, 53), (313, 51), (319, 60),
       (326, 66), (334, 61), (341, 51), (351, 45), (362, 38)]
WIEL = [(224, 74), (228, 86), (231, 98), (236, 108)]
WL = [(236, 108), (252, 113), (270, 109), (290, 99), (310, 86), (328, 73), (339, 64)]
WP = [(236, 108), (224, 113), (208, 115), (192, 118), (177, 123), (165, 131)]
GT = [[(253, 92.5), (258, 101), (256, 112), (248, 121), (247, 133)], [(286, 85), (291, 94), (288, 105), (278, 113), (276, 125)], [(319, 60), (320, 71), (314, 80), (311, 91), (301, 101)]]
GTb = [[(256, 112), (263, 120), (264, 129)], [(289, 101), (297, 104), (299, 110)], [(257, 98), (266, 97), (273, 90)], [(317, 76), (327, 80), (333, 80)],
       [(236, 108), (230, 120), (231, 133)], [(328, 73), (337, 74), (344, 69)], [(210, 115), (212, 125), (206, 135)], [(229, 91), (219, 95), (210, 93)]]
GW = [[(195, 76), (199, 86), (198, 94), (202, 102)], [(178, 88), (180, 97), (177, 104), (180, 112)]]

# ---------------- żyły
WRO = [(200, 112), (194, 99), (184, 80), (173, 58), (163, 34), (157, 12)]
SLE = [(359, 47), (351, 55), (333, 65), (312, 77), (288, 90), (262, 100), (236, 106), (214, 109), (200, 112)]
VK = [(200, 112), (199, 130), (197, 152), (194, 180), (191, 215), (190, 252)]
KD = [(247, 104), (254, 118), (262, 138), (266, 165), (267, 200), (265, 252)]
VT = [[(305, 60), (299, 68), (300, 77), (294, 87)], [(268, 82), (263, 89), (264, 96), (258, 102)], [(232, 84), (236, 93), (231, 101), (231, 107)], [(337, 87), (328, 83), (326, 74), (321, 72)], [(294, 117), (289, 107), (279, 101), (277, 94)], [(258, 134), (252, 126), (244, 117), (243, 105)]]
VTb = [[(316, 67), (308, 70), (300, 76)], [(346, 74), (337, 73), (326, 76)], [(275, 118), (281, 111), (283, 103)], [(270, 124), (260, 123), (249, 122)], [(236, 134), (239, 125), (244, 118)], [(244, 90), (240, 96), (233, 98)]]
VGT = [(149, 157), (137, 152), (127, 143), (123.5, 131), (128, 119), (139, 109), (156, 99), (172, 88), (184, 80)]
VDT = [(149, 157), (162, 163), (175, 163), (186, 157), (197, 150)]
VGP = [(113.5, 173), (111, 159), (111, 143), (115, 130), (126, 123), (141, 122), (157, 126), (171, 133)]
VDP = [(113.5, 173), (120, 185), (131, 192), (149, 194.5), (165, 189), (178, 179), (184, 167), (187, 157)]
SIE = [(236, 116), (215, 121), (194, 121), (177, 124), (171, 133), (180, 141), (198, 141)]


def galaz(P_, w0, w1, kolor='art', op=1):
    """drobna, zwężająca się gałąź w miąższu"""
    c = cr_pts(P_, 8)
    d, _, _ = tube(c, w0 + 1.3, w1 + 1)
    d = K.tasma_d(*tube(c, w0 + 1.3, w1 + 1)[1:], 6)
    S.path(d, fill='cc', op=.8 * op)
    S.path(K.tasma_d(*tube(c, w0, w1)[1:], 6), fill=kolor, op=op)


def dwunastnica(u):
    G = K.jelito(S, 'dw', u.L(OS_D), lambda s, t: (40 - 3 * t + 1.4 * math.sin(s / 17)) * u.k, 40 * u.k, fill='soft', ton='musc', ton_op=.2, cien_op=.3, wl=4, k=u.k, kontur=0, cc=.08)
    S.use('dw', stroke='cc', sw=1.5, sop=.7)
    for i, r in ((0, 5.6), (-1, 6)):
        p0, p1 = G['L'][i], G['R'][i]
        K.rog2(S, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, r * u.k, math.dist(p0, p1) / 2, math.degrees(math.atan2(p1[1] - p0[1], p1[0] - p0[0])) - 90, 1.5, .6)
    return G


def gruczol(u, seed):
    pg = u.pg(Polygon(cr_pts(K.TRZ_P, 8, True)).buffer(0))
    return K.gruczol(S, 'tr', pg, seed=seed, k=KK, kontur=1.9, r=(8, 12.5), platy=(20, 34), co=1.6, cichy=.8)


def poza(name, g):
    S.defs.append('<clipPath id="%s"><path clip-rule="evenodd" d="M0 0H380V%sH0Z%s"/></clipPath>' % (S.id(name), f(S.h), geom_g(g, 5)))
    return '<g clip-path="url(#%s)">' % S.id(name)


def aorta(u, y0, y1):
    a, b = u(0, y0)[1], u(0, y1)[1]
    S.defs.append('<linearGradient id="%s" x1="0" y1="%s" x2="0" y2="%s" gradientUnits="userSpaceOnUse">' % (S.id('ag'), f(a), f(b)) + ''.join(
        '<stop offset="%s" style="stop-color:var(--fig-bg,#fdfbf2);stop-opacity:%s"/>' % q for q in ((0, 0), (.12, 1), (.86, 1), (1, 0))) + '</linearGradient><mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="%s"><rect x="0" y="0" width="380" height="%s" style="fill:url(#%s)"/></mask>' % (S.id('am'), f(S.h), f(S.h), S.id('ag')))
    S.add('<g mask="url(#%s)" style="opacity:.42">' % S.id('am'))
    K.rurka(S, u.L(AO), 25 * KK, 24 * KK, 'art', sw=.4)
    S.eg()


def tetnice(u):
    S.pref = 'a'
    L = u.L
    aorta(u, -6, 262)
    P.drzewo(S, [(L(LIE), 6.4, 5), (L(PT), 9, 8), (L(HEP), 6, 5.4), (L(WLA), 4.8, 4.4), (L(GDA), 4.8, 4.4)], 'art', gesto=6, bez_konca=(0, 3))
    dwunastnica(u)
    gk = gruczol(u, 5)
    # obszary: z pnia trzewnego ciepły, z krezkowej górnej zielony (głowa ma oba)
    S.lingrad('ob', *u(190, 106), *u(160, 190), [(0, 'art', .22), (.35, 'art', .2), (.75, 'grn', .3), (1, 'grn', .42)], 'userSpaceOnUse')
    S.use('tr', fill='#' + S.id('ob'))
    S.use('tr', stroke='cc', sw=1.9)
    # t. śledzionowa ukryta za górnym brzegiem
    S.add('<g clip-path="url(#%s)">' % S.id('tr-c'))
    przeswit(S, L(LIE[:17]), 6, 5.6, op=.42, kop=.6, sw=1, dash='2.8 2.4')
    przeswit(S, L(TK[:4]), 8.4, 8, op=.42, kop=.65, sw=1, dash='3 2.5')
    przeswit(S, L(TYL), 3.4, 2.8, op=.55, kop=.7, sw=1, dash='2.6 2.2')
    przeswit(S, L(TYLd), 3, 2.8, op=.55, kop=.7, sw=1, dash='2.6 2.2')
    S.eg()
    # gałęzie w miąższu
    for q in GTb:
        galaz(L(q), 1.5, .7)
    for q in GT:
        galaz(L(q), 2.6, 1)
    for q in GW:
        galaz(L(q), 2, .8)
    P.drzewo(S, [(L(WL), 2.8, 1.4), (L(WP), 2.6, 1.3), (L(WIEL), 3.8, 3.2)], 'art', gesto=6, bez_konca=(2,))
    # ogon: tętnica przechodzi na powierzchnię przednią
    P.drzewo(S, [(L(LIE[16:]), 5.3, 5)], 'art', gesto=6, bez_konca=(0,))
    kikut(S, *u(362, 38), 3, kat=60)
    # łuk przedni
    galazki_luku(S, L(PRZ), (.25, .95), 6, (12, 13), 1.3)
    galazki_luku(S, L(PRZd), (.3, .9), 6, (12, 11), 1.3, faza=1)
    P.drzewo(S, [(L(GDA), 4.8, 4.4), (L(PRZ), 3.5, 3), (L(PRZd), 3.2, 3), (L(DOL), 3.9, 3.7)], 'art', gesto=6, bez_konca=(0,))
    # krezkowa górna przed wyrostkiem haczykowatym i częścią dolną dwunastnicy
    trz = gk.intersection(Polygon(L([(180, 60), (300, 60), (300, 150), (180, 150)])))
    S.add(poza('ps', trz))
    d, _, _ = tube(cr_pts(L(TK), 6), 8.6, 8.4)
    S.path(d, fill='cc', fop=.13, attrs='transform="translate(3 2.6)"')
    K.rurka(S, L(TK), 8.4, 8, 'art')
    S.eg()
    kikut(S, *u(200, 252), 4.3)
    P.drzewo(S, [(L([(204.5, 150.3), (199, 151.6), (194, 153)]), 3.9, 3.8)], 'art', gesto=6, bez_konca=(0,))
    kikut(S, *u(155, 66), 2.9, kat=8)
    # pień trzewny – wychodzi z aorty ku przodowi
    S.ellipse(*u(210, 46), 5.6, 3.8, fill='art', stroke='cc', sw=1.2)
    P.drzewo(S, [(L([(208, 60), (209, 53), (210, 47)]), 8, 8.6)], 'art', gesto=3, bez_konca=(0,))


def zyly(u):
    S.pref = 'b'
    L = u.L
    # z przodu: krezkowa górna przed dwunastnicą, rysowana najpierw
    K.rurka(S, L(VK), 11, 10.6, 'mix')
    kikut(S, *u(190, 252), 5.5, 'mix')
    G = dwunastnica(u)
    gk = gruczol(u, 11)
    S.add('<g clip-path="url(#%s)">' % S.id('dw-c'))
    przeswit(S, L(VK[2:]), 10.4, 10.4, 'mix', op=.3, kop=.5, sw=1)
    S.eg()
    S.add('<g clip-path="url(#%s)">' % S.id('tr-c'))
    przeswit(S, L(VK[2:]), 10.4, 10.4, 'mix', op=.42, kop=.6, sw=1)
    przeswit(S, L(SIE), 4.4, 4.4, 'mix', op=.42, kop=.6, sw=1, dash='2.8 2.4')
    przeswit(S, L(VGP), 3, 3.4, 'mix', op=.5, kop=.65, sw=1, dash='2.6 2.2')
    przeswit(S, L(VDP), 3, 3.2, 'mix', op=.5, kop=.65, sw=1, dash='2.6 2.2')
    S.eg()
    # miąższowe dopływy
    for q in VTb:
        galaz(L(q[::-1]), 1.5, .8, 'mix')
    for q in VT:
        galaz(L(q[::-1]), 2.7, 1.2, 'mix')
    galazki_luku(S, L(VGT[:7]), (.08, .62), 5, (10, 9), 1.3, 'mix')
    d, _, _ = tube(cr_pts(L(KD), 6), 6.6, 6.2)
    S.path(d, fill='cc', fop=.12, attrs='transform="translate(2.4 2.4)"')
    P.drzewo(S, [(L(VDT), 3.2, 4), (L(VGT), 3.2, 4.2), (L(KD), 6, 6), (L(SLE), 7.6, 9.4), (L(VK[:3]) + [u(196.4, 157)], 11, 11), (L(WRO), 12.6, 12.4)], 'mix', gesto=6, bez_konca=(2, 3, 4, 5))
    kikut(S, *u(157, 12), 6.6, 'mix', kat=-12)
    kikut(S, *u(359, 47), 4.4, 'mix', kat=-60)
    kikut(S, *u(265, 252), 3.5, 'mix')


tetnice(UA)
zyly(UB)
if NAP:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_trzustka-naczynia_napisy.py'), encoding='utf-8').read())
S.save(FIG + S.fid + '.svg')
