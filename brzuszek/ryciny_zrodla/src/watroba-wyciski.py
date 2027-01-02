# Wyciski na powierzchni dolnej wątroby (T11): ten sam kontur i ta sama litera H co watroba-dolna. python3 watroba-wyciski.py [rob] [bez]
from _T11_wspolne import *
from _P2_watroba import WAT, PECH, DOL_PEC, WNE, LP, LT, RYN, OGO, TYLN, DY, q_
from _P2_wspolne import bryla, wkleslosc, rysuj_rurki
YS = -44                     # przesunięcie całej wątroby w górę
Z = lambda L: [(x, y + DY + YS) for x, y in L]
pz = lambda x, y: (x, y + DY + YS)
mv = lambda g: affinity.translate(g, 0, YS)
WAT, PECH, DOL_PEC, WNE, LP, LT, RYN, OGO, TYLN = [mv(g) for g in (WAT, PECH, DOL_PEC, WNE, LP, LT, RYN, OGO, TYLN)]
S = Ry('watroba-wyciski', 470, 'Powierzchnia dolna wątroby widziana od dołu: siedem wycisków sąsiednich narządów i guz sieciowy')

# ---------------- pola wycisków
PRZ = W(Z([(266, 230), (257, 226), (254.5, 216), (257, 205), (263, 199), (271, 199), (277, 205), (276, 214), (272, 222)]))
ZOL = W(Z([(269.5, 198), (281, 192), (287.5, 180), (287.5, 164), (281, 151), (270, 143), (259, 139), (258.5, 128), (263, 118), (275, 110), (292, 104.5), (311, 104.5), (329, 111), (343, 124), (349, 135), (344, 146), (328, 156), (310, 166), (297, 180), (285, 195), (276, 203)]))
ODZ = W(Z([(240, 125), (241, 141), (239.5, 156), (232, 165), (218, 169.5), (203, 170.5), (191, 168), (185, 160), (187, 150), (197, 143), (212, 138.5), (227, 131)]))
DWU = W(Z([(168, 173), (161, 168), (152, 172), (145, 183), (139.5, 198), (138, 212), (144, 220), (153, 216), (160, 204), (165, 191), (169, 181)]))
OKR = W(Z([(152, 101), (138, 95.5), (116, 96), (92, 102), (70, 114), (54, 131), (45, 149), (50, 160), (66, 157), (88, 149), (112, 145), (136, 143), (153, 141), (159, 131), (157, 114)]))
NER = W(Z([(52, 186), (66, 175), (88, 168), (110, 167), (127, 174), (133, 188), (131, 206), (124, 224), (110, 240), (90, 249), (68, 247), (50, 234), (43, 216), (44, 198)]))
NAD = W(Z([(141, 244), (150, 245), (155, 253), (155.5, 265), (151, 275), (143, 277), (136, 270), (134, 257)]))
GUZ = W(Z([(262, 147.5), (270, 149), (277.5, 157), (281.5, 169), (279.5, 182), (271.5, 191.5), (263, 194), (258.6, 186), (258.2, 171), (258.6, 155)]))
# przełyk wcina brzeg tylny
WAT = gladz(WAT.difference(elipsa(*pz(269, 226), 8, 6.4, -50)), 1.5)
PRZ = PRZ.intersection(WAT)
KOL = {'1': ('ven', .5), '2': ('mix', .34), '3': ('mix', .68), '4': ('grn', .52), '5': ('hi', .72), '6': ('musc', .95), '7': ('yel', .55)}


def bruzda(name, g, op=.42, hi=.5):
    d = gd(g)
    S.ks(name, d)
    for w_, o in ((8, .04), (4, .07)):
        S.uz(name, stroke='cc', sw=w_, sop=o)
    S.uz(name, fill='art', fop=.45)
    S.uz(name, fill='cc', fop=op)
    S.wyt(name)
    S.path(gd(g.buffer(-3.4)), fill='hi', fop=hi)
    S.uz(name, stroke='cc', sw=5, sop=.16, tr=(1.4, 2))
    S.eg()
    S.uz(name, stroke='cc', sw=1, sop=.6)


# ================= WĄTROBA =================
bryla(S, 'wat', WAT, ton='musc', t0=.3, t1=.66, glebia=18, kontur=2, rzut=(2.4, 4), rzut_op=.12, blask=.45, ciemny=.045)
S.wyt('wat')
for n, x, y, r, o in (('w1', 84, 160, 80, .34), ('w2', 212, 112, 34, .4), ('w3', 300, 100, 50, .3)):
    g = S.radgrad(n, *pz(x, y), r, [(0, 'bg', o), (.55, 'bg', o * .4), (1, 'bg', 0)], units='userSpaceOnUse')
    S.circle(*pz(x, y), r, fill=g)
# powierzchnia tylna: szorstka, bez otrzewnej
S.path(gd(TYLN), fill='bg', fop=.5)
S.path(gd(TYLN), fill='soft', fop=.55)
P2.kropki(S, TYLN.difference(NAD.buffer(2)).buffer(-2.5), 80, .85, 'musc', .75, seed=5)
S.eg()
S.path(gd(TYLN.boundary.intersection(WAT.buffer(-3)).difference(RYN.buffer(2))), stroke='teal', sw=1.5, sop=.7)

# ================= litera H i to, co w niej leży – cicho =================
S.add('<g style="opacity:.62">')
bruzda('dpe', DOL_PEC, .26, .3)
bruzda('ryn', RYN, .26, .3)
bruzda('lp', unary_union([LP, LT, WNE]).buffer(1.5).buffer(-1.5), .34, .4)
bryla(S, 'ogo', OGO, ton='musc', t0=.3, t1=.6, glebia=9, kontur=0, rzut=(1.4, 2.4), rzut_op=.2, blask=.45)
S.path(gd(OGO.boundary.difference(box(0, 0, 166, 400))), stroke='cc', sw=1.3)
pol = S.lingrad('pol', 156, 0, 176, 0, [(0, 'musc', .55), (1, 'musc', 0)], 'userSpaceOnUse')
S.path(gd(OGO.intersection(box(150, 0, 178, 400))), fill=pol)
S.eg()
S.uz('wat', stroke='cc', sw=2)
S.add('<g style="opacity:.7">')
LV = pas(Z([(246, 200), (245, 224), (237, 243), (221, 259), (202, 270), (188, 276)]), 5.4, 4.4)
S.path(gd(LV), fill='bg')
S.path(gd(LV), fill='bone', stroke='cc', sw=1.1)
U_ = gladz(pas(Z([(173, 246), (177, 264), (183, 294)]), 25, 27).union(pas(Z([(186, 281), (196, 276.5), (205, 270)]), 9.5, 6)), 1.2)
S.path(gd(U_), fill='bg')
S.add('<g style="opacity:.62">')
bryla(S, 'zgd', U_, baza='ven', ton='cc', t0=0, t1=.14, glebia=8, kontur=1.6, rzut=None, blask=.4, lekka=True)
S.eg()
S.path(gd(elipsa(*pz(173, 245), 12.6, 7.2, -10)), fill='bg', stroke='cc', sw=1.5)
S.path(gd(elipsa(*pz(173, 245), 9.4, 4.7, -10)), fill='ven', fop=.7, stroke='cc', sw=.9)
S.path(gd(elipsa(*pz(182.8, 293.6), 13.4, 4.2, -11)), fill='bg', stroke='cc', sw=1.3)
S.path(gd(elipsa(*pz(182.8, 293.6), 10.4, 2.5, -11)), fill='ven', fop=.8)
# twory wnęki
S.add('<g %s>' % S.clip('grw', gd(unary_union([WNE.buffer(1.2), box(236, 200 + YS, 253, 218 + YS)]), .1)))
rysuj_rurki(S, [(Z([(208, 206), (196, 203.5), (180, 201), (160, 196)]), 13.5, 11), (Z([(208, 206), (224, 203.5), (240, 200), (249, 193), (262, 186)]), 9.4, 7)], 'mix', 1.2)
rysuj_rurki(S, [(Z([(214, 197), (202, 194.5), (190, 193.5), (178, 190), (166, 184)]), 3.8, 2.8), (Z([(214, 197), (226, 194.5), (240, 191), (262, 184)]), 3.4, 2.4)], 'art', 1)
rysuj_rurki(S, [(Z([(199, 190), (190, 187), (180, 184), (166, 176)]), 4.4, 3.4), (Z([(199, 190), (212, 187.5), (228, 186), (242, 184), (262, 178)]), 4, 2.8)], 'grn', 1)
S.eg()
for x, y, r, kk in ((208, 207, 8.6, 'mix'), (214.5, 197.6, 3.5, 'art'), (199, 191, 4.1, 'grn')):
    S.circle(*pz(x, y), r, fill=kk, stroke='cc', sw=1.2)
    S.circle(*pz(x, y), r * .6, fill='bg', fop=.7)
# więzadło obłe
LO = pas(Z([(252, 60), (250, 84), (248.5, 112), (249, 140), (248.5, 170), (247.5, 191)]), 8.6, 6.4)
S.path(gd(LO), fill='cc', fop=.2, attrs='transform="translate(1.4 2)"')
S.path(gd(LO), fill='bg')
S.path(gd(LO), fill='bone', stroke='cc', sw=1.3)
S.path(gd(LineString(Z([(249.6, 66), (247.6, 90), (246.6, 114), (247, 150), (246.6, 186)]))), stroke='bg', sw=1.8, sop=.8)
S.path(gd(elipsa(*pz(252.1, 60), 4.3, 2.2, 4)), fill='bg', stroke='cc', sw=1.1)
# pęcherzyk żółciowy
S.path(gd(PECH), fill='bg')
S.add('<g style="opacity:.72">')
bryla(S, 'pech', PECH, baza='bg', ton='grn', t0=.25, t1=.6, glebia=9, kontur=1.8, rzut=(2, 3), rzut_op=.2, blask=.55)
S.eg()
S.path(linia(Z([(160, 80), (158.5, 94), (160.5, 114)])), stroke='bg', sw=3.2, sop=.7)
rysuj_rurki(S, [(Z([(184, 175), (188.5, 178.5), (187.5, 183), (192, 186.5)]), 3.4, 3)], 'grn', 1.1)
S.eg()

# ================= WYCISKI =================
def wycisk(nr, g, gl=7):
    n = 'v' + nr
    kol, op = KOL[nr]
    d = gd(g, .1)
    S.ks(n, d)
    S.uz(n, stroke='bg', sw=2, sop=.42, tr=(.9, 1.2))       # jasna krawędź od strony światła
    S.uz(n, fill='bg', fop=.42)
    S.uz(n, fill=kol, fop=op)
    S.wyt(n)
    for w, o in ((3.4, .03), (2.7, .035), (2, .045), (1.4, .06), (.8, .08)):
        S.uz(n, stroke='cc', sw=round(gl * w, 1), sop=o, tr=(round(gl * .36, 1), round(gl * .46, 1)))
    for w, o in ((1.7, .06), (1.1, .09), (.6, .15)):
        S.uz(n, stroke='bg', sw=round(gl * w, 1), sop=o, tr=(round(-gl * .2, 1), round(-gl * .26, 1)))
    S.eg()
    S.uz(n, stroke='cc', sw=1.1, sop=.62)


wycisk('2', ZOL, 9)
wycisk('1', PRZ, 4.5)
wycisk('3', ODZ, 6)
wycisk('4', DWU, 5.5)
wycisk('5', OKR, 6)
wycisk('6', NER, 11)
wycisk('7', NAD, 4.5)
S.add('<g %s>' % S.clip('lb', 'M%s %sH380V%sH%sZ' % tuple(f(v) for v in (258, pz(0, 180)[1], pz(0, 270)[1], 230))))
S.uz('wat', stroke='cc', sw=2)
S.eg()
# grzebień między wyciskiem okrężniczym a nerkowym
GR = Z([(50, 171), (66, 166.5), (88, 158.5), (112, 156), (134, 157.5)])
S.ksztalt('gr', smooth(GR))
miekko(S, 'gr', 8, 4.4, .72, 'bg', (-.6, -1.4), 7)
miekko(S, 'gr', 4, 2.4, .16, 'cc', (1, 5), 4)
# guz sieciowy: wypukłość
S.ks('guz', gd(GUZ, .1))
for a, o in ((3.4, .07), (2.2, .1), (1.2, .12)):
    S.uz('guz', fill='cc', tr=(a, a * 1.25), fop=o)
S.uz('guz', fill='bg')
S.uz('guz', fill='musc', fop=.42)
S.wyt('guz')
miekko(S, 'guz', 11, 4, .6, 'musc', (-2.6, -3), 6)
S.ellipse(*pz(267, 160), 6, 8, fill='bg', fop=.4)
S.ellipse(*pz(266, 158.6), 3.4, 5, fill='bg', fop=.7)
S.eg()
S.uz('guz', stroke='cc', sw=1.3)

# ================= droga: żołądek -> dwunastnica =================
gm = S.marker('gr1', 'cc', 1)
DR = Z([(264, 216), (276, 203), (290, 186), (306, 167), (321, 151), (325, 136), (313, 125), (290, 124), (262, 135), (240, 147), (218, 156), (198, 158), (183, 159), (170, 166), (161, 176), (155.5, 189)])
S.path(smooth(DR), stroke='bg', sw=3.4, sop=.7)
S.path(smooth(DR), stroke='cc', sw=1.6, sop=.8, dash='5 4', attrs='marker-end="%s"' % gm)

if NAP:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T11_wyc_napisy.py'), encoding='utf-8').read())
S.zap3()
