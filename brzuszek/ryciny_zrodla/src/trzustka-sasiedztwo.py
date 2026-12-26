# Co leży za trzustką: widok od przodu przez półprzezroczystą trzustkę + przekrój strzałkowy (T11). python3 trzustka-sasiedztwo.py [rob] [bez]
from _T11_wspolne import *
_rurka = rurka
def rurka(S, *a, **q):
    q.setdefault('co', 18)
    return _rurka(S, *a, **q)

S = Ry('trzustka-sasiedztwo', 760 if NAP else 372, 'Co leży za trzustką: żyła główna dolna i przewód żółciowy za głową, początek żyły wrotnej za szyjką, aorta i lewa nerka za trzonem, śledziona za ogonem')
u = Uk(1.06, -52, 92)
S.k = k = u.k
YD = u(0, 244)[1]                 # dolna krawędź głównego rysunku
MG = maska(S, 'mg', [(u(0, -42)[1], 0), (u(0, -6)[1], 1), (YD - 34, 1), (YD, 0)])
CZ = [('głowa', 107, 180), ('szyjka', 180, 206), ('trzon', 206, 314), ('ogon', 314, 357)]

# ================= granice części trzustki: ciche linie z tyłu =================
SEP = [(178, 88, 152), (207, 74, 146), (316, 48, 108)]
if NAP:
    for x, a, b in SEP:
        S.path('M%s 41V%s' % (f(u(x, 0)[0]), f(u(0, a)[1])), stroke='cc', sw=1, sop=.32, dash='2.5 3', cap='butt')

# ================= tło: kręgi i 12. żebro =================
S.add('<g %s>' % MG)
S.add('<g style="opacity:.62">')
for i in range(1, 4):                      # trzony L1–L3, tylko tło
    y = 23 + 56 * i
    S.path(smooth(u.L([(154, y + 2), (166, y), (190, y + .8), (214, y), (226, y + 2), (225.4, y + 8), (221.5, y + 23), (225.4, y + 39), (226, y + 45), (214, y + 47), (190, y + 46.2), (166, y + 47), (154, y + 45), (158.5, y + 23)]), True),
           fill='bone', stroke='cc', sw=1, sop=.45)
S.eg()

# ================= przepona: odnogi =================
def odnoga(name, P_, wl):
    d = smooth(u.L(P_), True)
    S.ks(name, d)
    S.uz(name, fill='cc', tr=(1.6, 2.2), fop=.1)
    S.uz(name, fill='bg')
    S.uz(name, fill='musc', fop=.62)
    S.wyt(name)
    S.path(''.join(smooth(u.L(q)) for q in wl), stroke='bg', sw=1, sop=.6)
    S.path(''.join(smooth([(x + 1.6, y) for x, y in u.L(q)]) for q in wl), stroke='musc', sw=1, sop=.8)
    miekko(S, name, 7, 3, .4, 'art', (-1.6, -1.6), 5)
    S.eg()
    S.uz(name, stroke='cc', sw=1.3, sop=.8)


# żyła główna dolna i aorta
rurka(S, u.L([(161, -44), (162, 20), (162, 90), (163, 160), (165, 250)]), 33 * k, 33 * k, 'ven', obrys=1.7, sw=.42, co=42)
rurka(S, u.L([(212, -10), (212, 60), (212, 130), (211, 190), (210, 250)]), 25 * k, 24 * k, 'art', obrys=1.7, sw=.42, co=42)
LEW = [(212, 14), (220, 18), (225.5, 30), (227, 52), (226.5, 86), (226, 124), (227, 160), (230, 186), (235, 187), (239, 160), (242, 124), (246, 90), (251, 58), (262, 30), (282, 6), (300, -14), (310, -48),
       (200, -48), (199, 0)]
PRA = [(212, 14), (204, 17), (198, 28), (196.5, 52), (196.5, 90), (195, 128), (192, 158), (186, 158), (184, 124), (182, 88), (178, 52), (166, 26), (150, 4), (138, -16), (130, -48), (226, -48), (225, 0)]
wl = lambda s: [[(212 + s * (4 + 78 * (i + .5) / 6), -46), (212 + s * (8 + 56 * (i + .5) / 6), -8), (212 + s * (15 + 34 * (i + .5) / 6), 30), (212 + s * (15.5 + 21 * (i + .5) / 6), 80), (212 + s * (16 + 13 * (i + .5) / 6), 128),
                 (212 + s * (19 + 7 * (i + .5) / 6), 176)] for i in range(6)]
odnoga('prz', PRA, wl(-1))
odnoga('lew', LEW, wl(1))
S.path(smooth(u.L([(199, 24), (204, 17), (212, 13.6), (220, 17.5), (225.4, 27)])), stroke='bg', sw=2.6, sop=.75)
S.path(smooth(u.L([(198, 28), (204, 17), (212, 14), (220, 18), (225.5, 30)])), stroke='cc', sw=1.3)
# żyła główna dolna przechodzi do przodu od prawej odnogi
S.eg()
S.add('<g %s>' % MG)
rurka(S, u.L([(160, -44), (161, 20), (162, 90), (163, 160), (165, 250)]), 33 * k, 33 * k, 'ven', obrys=1.7, sw=.42, co=42)
S.eg()

# ================= naczynia nerkowe =================
rurka(S, u.L([(216, 116), (232, 115), (246, 113), (274, 114)]), 7.6 * k, 6.6 * k, 'art')
S.add('<g %s>' % S.clip('oa', 'M%s %sH%sV%sH%sZ' % tuple(f(v) for v in (u(203, 0)[0], u(0, 106)[1], u(224.2, 0)[0], u(0, 126)[1], u(203, 0)[0]))))
rurka(S, u.L([(212, -10), (212, 60), (212, 130), (211, 190), (210, 250)]), 25 * k, 24 * k, 'art', obrys=0, sw=.42, co=42)
S.eg()
rurka(S, u.L([(150, 120), (138, 124), (124, 131), (113, 137)]), 7 * k, 6.2 * k, 'art')
rurka(S, u.L([(276, 128), (252, 126), (236, 129), (212, 135), (192, 138), (174, 139)]), 9.6 * k, 12 * k, 'ven')
rurka(S, u.L([(158, 138), (142, 141), (128, 146), (114, 151)]), 11 * k, 9 * k, 'ven')
# żyła główna dolna zakrywa ujścia
S.defs.append('<clipPath id="%s"><rect x="%s" y="%s" width="%s" height="60"/></clipPath>' % (S.id('uj'), f(u(147, 0)[0]), f(u(0, 108)[1]), f(31.6 * k)))
S.add('<g clip-path="%s">' % S.ref('uj'))
rurka(S, u.L([(161, -44), (162, 20), (162, 90), (163, 160), (165, 250)]), 33 * k, 33 * k, 'ven', obrys=0, sw=.42, co=42)
S.eg()

# ================= nerka lewa, nadnercze =================
NER = [(270, 47), (284, 37), (302, 41), (318, 57), (328, 84), (332, 115), (330, 147), (322, 176), (309, 199), (292, 208), (277, 203), (267, 189), (262, 171), (262, 152), (260.5, 138), (256, 126), (256, 113),
       (259, 100), (256.5, 84), (256, 66), (261, 54)]
narzad(S, 'ne', smooth(u.L(NER), True), (('soft', 1), ('musc', .5)), 'musc', w=26, r=9, moc=.75, jasno=.5, kontur=2, blysk=u.L([(276, 58), (289, 50), (302, 54)]))
S.add('<g clip-path="url(#%s)">' % S.id('ne-c'))
S.ksztalt('wn', smooth(u.L([(258, 104), (266, 112), (268, 122), (265, 134), (260, 142)])))
miekko(S, 'wn', 12, 4, .5, 'art', (-3, 0), 5)
S.eg()
NAD = [(263, 12), (271, 26), (274, 41), (268, 50), (260.5, 59), (257, 72), (256, 88), (253, 98), (247, 99), (243.5, 90), (244, 74), (247.5, 54), (252, 34), (257, 18)]
S.ks('na', smooth(u.L(NAD), True))
for q, o in ((3.4, .05), (2, .08)):
    S.uz('na', fill='cc', tr=(q, q * 1.3), fop=o)
S.uz('na', fill='bg')
S.uz('na', fill='hi', fop=.85)
S.wyt('na')
miekko(S, 'na', 12, 4, .7, 'yel', (-3, -3), 6)
S.eg()
S.path(smooth(u.L([(261, 24), (260, 42), (253, 60), (250.5, 82)])), stroke='yel', sw=1.5, sop=.7)
S.path(smooth(u.L([(259.5, 24), (258.5, 41), (251.6, 60), (249, 80)])), stroke='bg', sw=1.3, sop=.7)
S.uz('na', stroke='cc', sw=1.6)

# ================= śledziona =================
SL = [(341, -38), (358, -40), (371, -26), (379, 1), (381, 33), (377, 62), (367, 85), (353, 96), (341, 91), (333, 77), (332, 60), (337, 43), (341, 26), (336, 8), (328, -8), (330, -26)]
narzad(S, 'sl', smooth(u.L(SL), True), blysk=u.L([(362, -20), (368, 2), (369, 26)]))
S.path(smooth(u.L([(334, -14), (342, 0), (347, 18), (346, 33), (342, 45)])), stroke='cc', sw=1.2, sop=.5)

# ================= okrężnica: zgięcie śledzionowe =================
S.h, H0 = S.h, S.h
MO = maska(S, 'mo', [(u(0, 168)[1], 1), (u(0, 206)[1], 0)])
S.add('<g %s>' % MO)
O = Okreznica(u.L([(303, 151), (311, 134), (322, 117), (337, 108), (351, 116), (358, 138), (360, 168), (359, 214)]), lambda t: (28 - 5 * t) * k, lambda t: .9, seed=9, tas=-.05)
P2.bryla(S, 'ok', gd(O.g), ton='musc', t0=.12, t1=.5, glebia=7, kontur=1.7, rzut=(2, 3), rzut_op=.14)
S.wyt('ok')
O.faktura(S)
S.eg()
S.eg()
a, b = O.E[0][0], O.E[1][0]
K.rog2(S, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 5.4 * k, math.dist(a, b) / 2, math.degrees(math.atan2(b[1] - a[1], b[0] - a[0])) - 90, 1.7, .6)

# ================= żyły wrotne =================
PW = [(186, 252), (187, 216), (189, 182), (190, 150), (189, 124), (183.5, 101), (174, 78), (163.5, 54), (155, 30), (149, 6), (146, -14)]
SV = [(317, 55), (306, 65), (290, 76), (264, 87), (238, 92.5), (212, 95), (189, 102)]
IMV = [(269, 252), (268.5, 214), (268, 182), (265, 160), (255, 139), (243, 123), (232, 108), (222, 95)]
MP = maska(S, 'mp', [(u(0, -8)[1], 0), (u(0, 16)[1], 1), (YD - 34, 1), (YD, 0)])


def wrotna(S, clip=None):
    S.add('<g %s>' % MP)
    rurka(S, u.L(IMV), 6 * k, 6.6 * k, 'mix', obrys=1.4)
    S.eg()


wrotna(S)
S.add('<g %s>' % MP)
# jeden układ bez szwów: żyła krezkowa górna + wrotna + śledzionowa
def uklad(lista, kolor, obrys=1.6):
    Z = [vtube(cr_pts(u.L(p), 12), w)[0] for p, w in lista]
    U = gladz(unary_union(Z), 1.6)
    d = gd(U, .12)
    S.path(d, fill='cc', fop=.12, attrs='transform="translate(2.4 2.6)"')
    S.path(d, fill=kolor, stroke='cc', sw=obrys * 2, extra='paint-order:stroke')
    for p, w in lista:
        c = resample(cr_pts(u.L(p), 12), 1.5)
        n = len(c)
        o1 = [(x + nx * w(0, i / n) * .3 * (1 if nx * K.SW[0] + ny * K.SW[1] < 0 else -1), y + ny * w(0, i / n) * .3 * (1 if nx * K.SW[0] + ny * K.SW[1] < 0 else -1)) for i, ((x, y), (nx, ny)) in enumerate(zip(c, normals(c)))]
        o2 = [(x - nx * w(0, i / n) * .22 * (1 if nx * K.SW[0] + ny * K.SW[1] < 0 else -1), y - ny * w(0, i / n) * .22 * (1 if nx * K.SW[0] + ny * K.SW[1] < 0 else -1)) for i, ((x, y), (nx, ny)) in enumerate(zip(c, normals(c)))]
        w0 = w(0, .5)
        if w0 < 7:
            continue
        S.path(gladka(o1[4:-7], 10, False), stroke='cc', sw=round(w0 * .3, 1), sop=.16)
        S.path(gladka(o2[4:-7], 10, False), stroke='bg', sw=round(w0 * .2, 1), sop=.45)
    return U


wpw = lambda s, t: (15 + 4.5 * min(1, t / .55)) * k
wsv = lambda s, t: (9 + 3 * t) * k
S.radgrad('po', .5, .5, .5, [(0, 'hi', 1), (.55, 'hi', .85), (1, 'hi', 0)])
S.ellipse(*u(190, 104), 34 * k, 30 * k, fill=S.ref('po'), op=.95)
uklad([(PW, wpw), (SV, wsv)] + [(q, lambda s, t: (3 + 1.4 * t) * k) for q in (((343, -6), (337, 9), (331, 26), (324, 40), (316, 55)), ((347, 14), (341, 24), (333, 35), (325, 45), (315, 57)), ((348, 34), (340, 40), (330, 47), (314, 58)))], 'mix')
S.eg()

# przewód żółciowy wspólny
ZOL = [(137, 0), (134.5, 36), (130, 62), (126, 84), (122.5, 104), (120.5, 122), (116, 137), (109, 147), (105, 151)]
S.add('<g %s>' % MP)
rurka(S, u.L(ZOL), 8 * k, 7.4 * k, 'grn', obrys=1.5)
S.eg()
S.ellipse(*u(137, 0), 4.7 * k, 2 * k, fill='grn', stroke='cc', sw=1.3)
S.ellipse(*u(137, 0), 2.6 * k, 1 * k, fill='cc', fop=.5)

# ================= tętnice z przodu aorty =================
# pień trzewny: krótki pień i trzy odcięte gałęzie
for q, w0, w1 in (([(212, 62), (211, 54), (213, 47), (217, 41)], 4.6, 4.2), ([(213, 64), (222, 70.5), (232, 70), (241, 63), (250, 57)], 6.4, 6), ([(211, 64), (201, 70), (192, 72), (188, 71.5)], 6, 5.6)):
    rurka(S, u.L(q), w0 * k, w1 * k, 'art', obrys=1.4)
    a, b = u(*q[-1]), u(*q[-2])
    S.ellipse(a[0], a[1], w1 * k * .32, w1 * k * .5 + .5, fill='art', stroke='cc', sw=1.1, rot=math.degrees(math.atan2(a[1] - b[1], a[0] - b[0])))
    S.ellipse(a[0], a[1], w1 * k * .15, w1 * k * .28, fill='cc', fop=.5, rot=math.degrees(math.atan2(a[1] - b[1], a[0] - b[0])))
S.ellipse(*u(213, 65.5), 9 * k, 6.6 * k, fill='cc', fop=.28)
S.ellipse(*u(212, 63), 7.6 * k, 5.8 * k, fill='art', stroke='cc', sw=1.4)
S.ellipse(*u(210.4, 61.4), 3.4 * k, 2 * k, fill='bg', fop=.5)
# tętnica krezkowa górna
TK = [(210, 111), (207.5, 122), (205.5, 138), (205, 160), (205, 190), (204, 222), (203, 252)]
S.ellipse(*u(211, 110.5), 9 * k, 7 * k, fill='cc', fop=.25)
S.add('<g %s>' % MP)
rurka(S, u.L(TK), 9.6 * k, 9 * k, 'art')
S.eg()
S.ellipse(*u(210, 109), 6 * k, 4.8 * k, fill='art')
S.path(smooth(u.L([(204.2, 110), (205.6, 105.4), (210, 103.6), (214.4, 105.4), (216, 110)])), stroke='cc', sw=1.4)
S.path(smooth(u.L([(206.6, 108), (208.6, 106.2), (211, 106)])), stroke='bg', sw=1.4, sop=.55)

# ================= dwunastnica (półprzezroczysta) =================
wd = K.szer_dw2(k)
os_ = u.L([(160, 95.5)] + K.OS_DW2[2:])
pts = resample(cr_pts(os_, 16), 1.2)
wd = lambda s, t, w=wd: w(s, .075 + .925 * t)
gw = vtube(pts, wd)[0].buffer(1.5).buffer(-3).buffer(1.5)
gw = max(gw.geoms, key=lambda g: g.area) if hasattr(gw, 'geoms') else gw
Lb, Rb = vtube(pts, wd)[1:3]
S.ks('dw', K.geom_kont(gw, 5.4, [Lb[0], Rb[0], Lb[-1], Rb[-1]]))
S.ksztalt('dw-os', smooth(K.os_gladka(pts, 0, arclen(pts)[-1], 12)))
S.uz('dw', fill='cc', tr=(2, 3), fop=.08)
S.uz('dw', fill='bg', fop=.5)
S.uz('dw', fill='musc', fop=.3)
S.wyt('dw')
miekko(S, 'dw-os', 17 * k, 7 * k, .5, 'bg', (-3, -4), 6)
miekko(S, 'dw', 9 * k, 4 * k, .5, 'musc', (-2, -2.4), 6)
S.eg()
S.uz('dw', stroke='cc', sw=2)
for a, b, rx in ((Lb[0], Rb[0], 5.4), (Lb[-1], Rb[-1], 6)):
    K.rog2(S, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, rx * k, math.dist(a, b) / 2, math.degrees(math.atan2(b[1] - a[1], b[0] - a[0])) - 90, 1.8, .6)

# ================= trzustka (półprzezroczysta) =================
TR_ = [q for q in K.TRZ_P if q not in [(184, 147), (178.5, 152), (178, 158), (182, 163), (190, 165.5)]]
i_ = TR_.index((193, 145)) + 1
TR_[i_:i_] = [(188.5, 147.5), (186, 152), (186, 157.5), (188.5, 162), (193, 165.5)]        # wcięcie schowane pod żyłą krezkową górną
pg = u.pg(Polygon(cr_pts(TR_, 8, True)).buffer(0))
gk = K.guzkowaty(pg, .9 * k, 9.5 * k, 5)
dt = geom_g(gk, 3.4)
S.ks('tr', dt)
S.uz('tr', fill='hi', fop=.2)
S.uz('tr', fill='soft3', fop=.16)
_, PL = K.zraziki_platy(gk, lambda x, y, q: q.uniform(6.2, 10.5) * k, lambda x, y, q: q.uniform(22, 40) * k, 5, .16 * k, 1.5 * k, .3 * k, 2.2 * k)
S.wyt('tr')
S.path(''.join(gladka(list(g.exterior.coords), 10) for g in PL), stroke='yel', sw=.9, sop=.26)
miekko(S, 'tr', 11 * k, 4.4 * k, .45, 'yel', (-3, -3.6), 6)
miekko(S, 'tr', 3.4 * k, 1.8 * k, .55, 'bg', (1.6, 2), 4)
S.eg()
S.uz('tr', stroke='cc', sw=2.2)
if NAP:
    S.wyt('tr')
    for x, a, b in SEP:
        S.path('M%s %sV%s' % (f(u(x, 0)[0]), f(u(0, a)[1]), f(u(0, b)[1])), stroke='cc', sw=1.5, sop=.75, dash='4 3', cap='butt')
    S.eg()

# ================= naczynia krezkowe wychodzą spod szyjki do przodu =================
BS = [(263, 138), (242, 143.5), (222, 143.5), (206, 144.5), (193, 145), (184, 147), (178.5, 152)]
S.add('<g %s>' % S.clip('nkr', polyline(cr_pts(u.L(BS), 8)) + 'L%s %sL%s %sL380 %sL380 %sZ' % (f(u(170, 0)[0]), f(u(0, 160)[1]), f(u(170, 0)[0]), f(YD + 5), f(YD + 5), f(u(0, 138)[1]))))
S.add('<g %s>' % MP)
uklad([(PW, wpw)], 'mix')
rurka(S, u.L(TK), 9.6 * k, 9 * k, 'art')
S.ksztalt('bsz', smooth(u.L(BS)))
miekko(S, 'bsz', 8, 3, .3, 'cc', (1, 1), 5)
S.eg()
S.eg()
if NAP:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T11_trz_napisy.py'), encoding='utf-8').read())
S.zap3()
