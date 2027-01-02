from _T04_wspolne import *
S = Rys('wneka-twory', 652, 'Twory wnęki wątroby i więzadła wątrobno-dwunastniczego od przodu: przewód, tętnica i żyła wrotna; pod spodem przekrój poprzeczny więzadła')
KV = 1.08


def v_(P_):
    """rozciągnięcie w pionie poniżej wnęki"""
    return [(x, y if y <= 130 else 130 + (y - 130) * KV) for x, y in P_]


# ================= OSIE =================
VP = v_([(214, 385), (209, 320), (201, 255), (194, 195), (191, 128)])                       # pień żyły wrotnej (w górę)
VR = [(210, 126.5), (194, 126), (170, 125), (142, 124), (112, 120), (90, 114)]
VL = [(190, 126), (220, 124), (252, 118), (292, 106), (320, 97)]
AC = v_([(300, 318), (276, 317), (254, 314), (238, 308)])                       # t. wątrobowa wspólna
AW = v_([(238, 308), (230, 288), (224, 255), (219, 215), (215, 185), (214, 162)])                                   # właściwa
AR = v_([(214, 164), (203, 151), (184, 144), (164, 137), (142, 124), (112, 107), (96, 99)])
AL = v_([(214, 164), (221, 147), (240, 132), (264, 118), (296, 97), (314, 86)])
AP = v_([(151, 130), (138, 134), (124, 138), (108, 140)])                             # t. pęcherzykowa
AZ = v_([(238, 308), (222, 314), (203, 320), (185, 327), (169, 337), (159, 352), (155, 385)])                    # t. żołądkowo-dwunastnicza
DR = [(104, 82), (132, 91), (154, 99), (174, 109)]
DL = [(320, 74), (290, 80), (252, 90), (210, 101), (174, 109)]
DH = v_([(174, 107), (173, 140), (170, 180), (166, 214), (162, 240)])                             # przewód wątrobowy
DC = v_([(162, 236), (161, 270), (166, 305), (178, 340), (186, 385)])                    # żółciowy wspólny
DP = v_([(98, 142), (112, 141.5), (128, 147), (142, 162), (150, 184), (153.5, 208), (156, 226), (162, 242)])   # pęcherzykowy
PEC = [(27, 82), (42, 95), (62, 114), (80, 130.5), (99, 142.5)]
YD = -14
OD = [(308, 412 + YD), (270, 409 + YD), (230, 404 + YD), (190, 401 + YD), (158, 405 + YD), (134, 420 + YD), (122, 442 + YD), (120, 463 + YD)]
WNE = W([(106, 104), (122, 86), (150, 80), (190, 83), (232, 80), (270, 71), (296, 68), (303, 84), (301, 106), (288, 124), (262, 135), (236, 143), (200, 149), (160, 149), (128, 145), (109, 136), (102, 120)])


def rura(S, name, lista, kolor, kontur=1.6, obw=1.3, glebia=None, cien=.36, blask=.3, g_=1.2, smuga=.55):
    """drzewo naczyniowe jako gładka bryła z jasną obwódką (naczynie z przodu odcina się od tylnych)"""
    G, H = [], []
    for it in lista:
        pts, w0, w1 = it[:3]
        g = pas(pts, w0, w1)
        g = g.union(Point(cr_pts(pts, 4)[0]).buffer(w0 / 2)) if len(it) > 3 and 'a' in it[3] else g
        g = g.union(Point(cr_pts(pts, 4)[-1]).buffer(w1 / 2)) if len(it) > 3 and 'b' in it[3] else g
        G.append(g)
        c = resample(cr_pts(pts, 12), 2)
        a, b = c[0], c[-1]
        s = 1 if (-(b[1] - a[1]) * -.62 + (b[0] - a[0]) * -.78) > 0 else -1
        o = [(p[0] + n[0] * s * (w0 + (w1 - w0) * i / len(c)) * .2, p[1] + n[1] * s * (w0 + (w1 - w0) * i / len(c)) * .2) for i, (p, n) in enumerate(zip(c, normals(c)))]
        k = max(1, int(w0 * .45 / 2))
        k2 = it[4] if len(it) > 4 else k
        H.append((o[k:-k2], max(.8, (w0 + w1) * .075)))
    U = gladz(unary_union(G).buffer(.01), g_)
    if obw:
        S.path(gd(U), stroke='bg', sw=kontur + 2 * obw, fill='bg')
    w = max(it[1] for it in lista)
    bryla4(S, name, U, baza=kolor, ton='cc', t0=0, t1=.04, glebia=glebia or w * .62, kontur=0, rzut=None, blask=blask, cien=cien, n=6)
    for o, q in H:
        S.path(gd(LineString(o), .15), stroke='bg', sw=q, sop=smuga)
    S.uz(name, stroke='cc', sw=kontur)
    return U


def grot(S, os_, t, dl=8, sz=6, kolor='bg', op=.95):
    """mały grot przepływu na osi rurki (t – ułamek długości)"""
    c = cr_pts(os_, 12)
    L = arclen(c)[-1]
    p, q = point_at(c, L * t), point_at(c, min(L, L * t + dl))
    a = math.atan2(q[1] - p[1], q[0] - p[0])
    R_ = lambda u, w: (p[0] + u * math.cos(a) - w * math.sin(a), p[1] + u * math.sin(a) + w * math.cos(a))
    S.path(polyline([R_(-dl / 2, -sz / 2), R_(dl / 2, 0), R_(-dl / 2, sz / 2), R_(-dl * .22, 0)]) + 'Z', fill=kolor, fop=op)


def ujscie(S, name, x, y, rx, ry, rot):
    """przecięty koniec jelita: ściana i światło"""
    S.path(gd(elipsa(x, y, rx, ry, rot)), fill='bg')
    S.path(gd(elipsa(x, y, rx, ry, rot)), fill='musc', fop=.5, stroke='cc', sw=1.7)
    wkleslosc(S, name, elipsa(x, y, rx * .66, ry * .72, rot), dno='musc', op=.8, glebia=min(rx, ry) * .7, kontur=1, ciemny=.16)


# ================= WĄTROBA (powierzchnia dolna, uniesiona) =================
WAT = W([(-40, 0), (420, 0), (420, 150), (372, 160), (340, 170), (306, 179), (270, 188), (236, 192), (200, 193), (160, 194), (120, 195), (84, 190), (50, 180), (16, 170), (-40, 160)])
S.add('<g %s>' % S.clip('kadr', gd(box(6, 22, 374, 460))))
bryla4(S, 'wat', WAT, ton='musc', t0=.42, t1=.66, glebia=40, kontur=0, rzut=(0, 4), rzut_op=.12, blask=.1, cien=.24, n=12, zostaw=True)
plama(S, 'b1', 212, 52, 80, 28, op=.35)
plama(S, 'b2', 336, 96, 50, 50, op=.3)
plama(S, 'b3', 60, 166, 60, 20, op=.35)
kropki(S, WAT.intersection(box(14, 30, 366, 184)), 150, .75, 'cc', .12, seed=8)
S.eg()
S.uz('wat', stroke='cc', sw=2)
PE = vtube(cr_pts(PEC, 14), lambda s, t: 2 * (17.5 * math.sin(min(1, t / .3) * math.pi / 2) ** .55 if t < .3 else 17.5 - 12.8 * ((t - .3) / .7) ** 1.35))[0]
bruzda(S, 'dpe', affinity.scale(PE, 1.08, 1.12), .2, 0, kontur=.8)
bruzda(S, 'wn', WNE, .3, .2, wokol=(12, 8, 4))
# zanikanie wątroby ku brzegom ryciny
S.eg()
for nm, a, b, (x, y, w, h) in (('z1', (0, 21), (0, 41), (0, 17, 380, 24)), ('z2', (5, 0), (25, 0), (0, 17, 25, 190)), ('z3', (375, 0), (355, 0), (355, 17, 25, 190))):
    S.rect(x, y, w, h, fill=S.lingrad(nm, a[0], a[1], b[0], b[1], [(0, 'bg', 1), (.14, 'bg', 1), (.5, 'bg', .55), (1, 'bg', 0)], 'userSpaceOnUse'))

# ================= WIĘZADŁO WĄTROBNO-DWUNASTNICZE =================
LIG = W(v_([(103, 126), (118, 142), (160, 146), (210, 148), (262, 134), (298, 118), (312, 150), (314, 200), (316, 260), (318, 330), (318, 372), (240, 378), (180, 378), (146, 376), (141, 330), (139, 290), (137, 250), (131, 212), (118, 174), (105, 146)]))
OKNO = W(v_([(122, 146), (160, 150), (210, 152), (250, 143), (263, 158), (267, 205), (269, 262), (274, 322), (277, 372), (240, 378), (180, 378), (154, 376), (149.5, 330), (147.5, 290), (146, 250), (140.5, 210), (130, 174)]))
S.ks('lig', gd(LIG))
S.uz('lig', fill=S.lingrad('l1', 276, 0, 316, 0, [(0, 'bg', .9), (1, 'bg', 0)], 'userSpaceOnUse'))
S.uz('lig', fill=S.lingrad('l2', 276, 0, 316, 0, [(0, 'teal', .3), (1, 'teal', 0)], 'userSpaceOnUse'))
S.path(gd(OKNO), fill='bg', fop=.75)
S.path(gd(OKNO), fill='soft3', fop=.7)
S.wyt('lig')
tluszcz(S, OKNO.buffer(-3), 9, 'yel', .17, .8, seed=4)
S.path(gd(OKNO), stroke='cc', sw=5, sop=.08, attrs='transform="translate(1.2 1.4)"')
S.eg()
# wolny brzeg i odcięta blaszka przednia
WB = v_([(103, 126), (105, 146), (118, 174), (131, 212), (137, 250), (139, 290), (141, 330), (146, 376)])
S.path(linia(WB), stroke='cc', sw=3.6, sop=.85)
S.path(linia(WB), stroke='teal', sw=2.5)
ok = OKNO.exterior
S.path(gd(LineString(list(ok.coords)).intersection(box(0, 146, 380, 400)).difference(box(134, 0, 262, 175))), stroke='teal', sw=1.4)

# ================= NACZYNIA I PRZEWODY =================
S.add('<g %s>' % S.clip('wej', gd(unary_union([WNE.buffer(-.6), box(60, 137, 340, 600)]).buffer(2).buffer(-2))))
rura(S, 'vp', [(VP, 34, 33), (VR, 28, 26), ([(196, 126)] + VL[1:], 27.5, 16)], 'mix', kontur=1.9, glebia=26, g_=3, blask=.34, cien=.42)
S.add('<g id="%s">' % S.id('TA'))
rura(S, 'ta', [(AC, 12.5, 12.5), (AW, 11.5, 11, 'a'), (AR, 8, 7, 'a'), (AL, 8, 7, 'a'), (AP, 4.6, 4, 'ab'), (AZ, 9.5, 9, 'ab')], 'art', glebia=9)
S.eg()
S.eg()
REG = unary_union([WNE.buffer(-.6), box(60, 137, 340, 600)]).buffer(2).buffer(-2)
S.add('<g %s>' % S.clip('wej2', gd(REG.difference(pas(AZ, 9.5, 9).difference(box(196, 0, 400, 700)).buffer(2.1)))))
rura(S, 'dz', [(DP, 7, 7, '', 9), (DR, 8, 8.6), (DL, 7.5, 8.6), (DH, 9.4, 9.6), (DC, 11, 11)], 'grn', glebia=8, g_=.8)
S.eg()
bryla4(S, 'pe', PE, baza='bg', ton='grn', t0=.35, t1=.8, glebia=20, kontur=1.8, rzut=(2, 3), rzut_op=.18, blask=.5, cien=.3)
rysuj_rurki(S, [([(111, 140), (103, 136.5), (90, 131), (76, 123)], 3.2, 1.6), ([(108, 140), (100, 143.5), (90, 142)], 2.8, 1.6)], 'art', 1)
# krawędź wnęki nad końcami naczyń
S.add('<g %s>' % S.clip('wk', gd(WNE.intersection(unary_union([box(0, 0, 126, 128), box(284, 0, 400, 122), box(126, 0, 284, 94)])))))
S.uz('wn', stroke='cc', sw=9, sop=.16)
S.uz('wn', stroke='cc', sw=5, sop=.2)
S.eg()
S.path(gd(LineString(list(WNE.exterior.coords)).intersection(box(0, 0, 380, 137))), stroke='cc', sw=1.3, sop=.8)
S.path(gd(elipsa(300, v_([(300, 318)])[0][1], 2.7, 6.2, 2)), fill='art', stroke='cc', sw=1.3)
S.path(gd(elipsa(300, v_([(300, 318)])[0][1], 1.4, 3.7, 2)), fill='cc', fop=.5)
# kierunki przepływu
for o_, t_, d_, z_ in ((VP, .36, 13, 11), (VP, .72, 13, 11), (AW, .7, 7, 5.6), (AC, .55, 7, 5.6), (DH, .55, 7, 5.4), (DC, .4, 7.5, 6)):
    grot(S, o_, t_, d_, z_)

# ================= DWUNASTNICA =================
DW = vtube(cr_pts(OD, 14), lambda s, t: 46 + 3 * math.sin(t * 9))[0]
bryla4(S, 'dw', DW, ton='musc', t0=.3, t1=.5, glebia=30, kontur=2, rzut=(2, 3), blask=.45, cien=.3, n=14)
ujscie(S, 'dw1', 308, 412 + YD, 7.5, 23.6, 4)
ujscie(S, 'dw2', 120, 463 + YD, 24.4, 6.4, -2)
# ================= PANEL: PRZEKRÓJ POPRZECZNY WIĘZADŁA =================
PY = 484
RAM = box(18, PY + 10, 362, PY + 152).buffer(10)
S.ks('ram', gd(RAM))
S.uz('ram', fill='bg')
S.uz('ram', fill='teal', fop=.14)
S.wyt('ram')
r_ = lambda P_: [(x, y + PY) for x, y in P_]
# tylna ściana z żyłą główną dolną za otrzewną ścienną
TY = cr_pts(r_([(0, 124), (50, 122), (96, 118), (130, 112), (176, 109), (224, 112), (262, 118), (310, 121), (390, 122)]), 12)
g = Polygon(TY + [(390, PY + 180), (0, PY + 180)])
S.path(gd(g), fill='bg')
S.path(gd(g), fill='soft3', fop=.95)
tluszcz(S, g.intersection(RAM).difference(elipsa(178, 132 + PY, 40, 20)), 10, 'yel', .22, .8, seed=7)
S.path(gd(LineString(TY)), stroke='teal', sw=2.4)
ZG = nieregularna(178, 133 + PY, 37, 17.5, 0, .03, 4, 5)
bryla4(S, 'pzg', ZG, baza='ven', ton='cc', t0=0, t1=.05, glebia=9, kontur=1.6, rzut=None, blask=.4, cien=.3, n=4)
wkleslosc(S, 'pzg2', ZG.buffer(-4), dno='ven', op=.35, glebia=6, kontur=1)
# więzadło: owal z wolnym brzegiem po lewej, w prawo przechodzi w dalszą część sieci mniejszej
LG = W(r_([(107, 60), (113, 42), (132, 31), (164, 27), (200, 28), (228, 37), (252, 52), (290, 60), (340, 62), (392, 62), (392, 71), (340, 72), (290, 73), (252, 80), (226, 93), (190, 99), (152, 97), (122, 85), (109, 72)]))
S.path(gd(LG), fill='cc', fop=.1, attrs='transform="translate(1.6 2.6)"')
S.path(gd(LG), fill='bg')
S.path(gd(LG), fill='soft3', fop=.9)
tluszcz(S, LG.buffer(-3), 8, 'yel', .24, .8, seed=11)
S.path(gd(LG), stroke='teal', sw=2.6)


def swiatlo_n(name, x, y, r, kolor, sc):
    o = nieregularna(x, y, r, r * .97, 0, .025, 4, int(x))
    bryla4(S, name, o, baza=kolor, ton='cc', t0=0, t1=.05, glebia=max(4, sc * 1.6), kontur=1.6, rzut=(1, 1.6), rzut_op=.16, blask=.35, cien=.3, n=4)
    wkleslosc(S, name + 'w', o.buffer(-sc), dno=kolor, op=.32, glebia=r * .3, kontur=1)


swiatlo_n('p3', 184, 69 + PY, 22.5, 'mix', 3.2)
swiatlo_n('p1', 140, 51 + PY, 8, 'grn', 2.5)
swiatlo_n('p2', 211, 46 + PY, 8.6, 'art', 3.1)
# wejście do torby sieciowej
OT = cr_pts(r_([(112, 107), (130, 104.5), (150, 103.5), (196, 105), (232, 104), (262, 98)]), 10)
S.path(gd(LineString(OT)), stroke='bg', sw=5, sop=.9)
mk = S.marker('st', 'teal', 1.05)
S.path(gd(LineString(OT)), stroke='teal', sw=2.4, attrs='marker-end="%s"' % mk)
S.eg()
S.uz('ram', stroke='cc', sw=1.3, sop=.45)


def nrz(x, y, n, r=8.2):
    S.circle(x, y, r, fill='hi', stroke='cc', sw=1.4)
    S.add('<text x="%s" y="%s" style="font-size:12.5px;font-weight:750;fill:currentColor;text-anchor:middle">%s</text>' % (f(x), f(y + 4.5), n))


if NAP:
    Y = lambda y: v_([(0, y)])[0][1]
    S.text(190, 14, 'widok od przodu, wątroba uniesiona: strona prawa po lewej', 11.5, 500, 'middle', .8)
    podpis(S, 12, 44, ['tętnica', 'pęcherzykowa'], (103.5, 136.8), skad=(78, 64))
    podpis(S, 117, 44, ['gałąź', 'prawa'], (113, 125), strona='c', skad=(116, 78), sub='ż. wrotnej')
    nrz(158, 40, 1)
    podpis(S, 170, 44, ['przewód', 'wątrobowy'], (174, 118), skad=(182, 64))
    podpis(S, 277, 44, 'gałąź lewa', (236, 121), strona='c', skad=(262, 63), sub='ż. wrotnej')
    podpis(S, 368, 44, ['wnęka', 'wątroby'], (279, 75), strona='p', skad=(330, 62))
    podpis(S, 12, 150, ['pęcherzyk', 'żółciowy'], (48, 108), skad=(38, 139))
    # lewa kolumna
    podpis(S, 6, 214, ['przewód', 'pęcherzykowy'], (143.5, Y(166)), skad=(54, 209))
    podpis(S, 6, 254, ['przewód', 'żółciowy', 'wspólny'], (161, Y(268)), w=1)
    podpis(S, 6, 308, ['więzadło', 'wątrobno-', 'dwunastnicze'], (139.7, Y(306)), sub='wolny brzeg', w=0)
    podpis(S, 6, 378, ['tętnica', 'żołądkowo-', 'dwunastnicza'], (164.5, Y(343)), w=0)
    # prawa kolumna
    nrz(323, 200, 2)
    podpis(S, 374, 204, ['tętnica', 'wątrobowa', 'właściwa'], (223, Y(246)), strona='p', skad=(311, 216))
    S.text(374, 256, ['blaszka przednia', 'odcięta'], 11.5, 500, 'end', .8)
    S.leader([(287, 253), (268.4, Y(258))])
    podpis(S, 374, 292, ['tętnica', 'wątrobowa', 'wspólna'], (287, Y(317.5)), strona='p', skad=(312, 310))
    nrz(299, 360, 3)
    podpis(S, 374, 364.5, ['żyła wrotna'], (213, Y(341)), strona='p', skad=(290, 359.7))
    S.text(224, 400, 'dwunastnica', 13.5, 700, 'middle')
    # panel
    S.text(8, PY - 9, 'Przekrój poprzeczny więzadła', 13, 700)
    S.text(372, PY - 9, 'strona prawa po lewej', 11.5, 500, 'end', .8)
    S.text(178, PY + 17, 'przód', 11.5, 500, 'middle', .8)
    S.text(20, PY + 153, 'tył', 11.5, 500, op=.8)
    podpis(S, 18, PY + 20, ['przewód', 'żółciowy wspólny'], (138, PY + 50), skad=(94, PY + 39))
    podpis(S, 362, PY + 20, ['tętnica wątrobowa', 'właściwa'], (213, PY + 45), strona='p', skad=(306, PY + 31))
    podpis(S, 18, PY + 68, 'wolny brzeg', (107.4, PY + 64))
    podpis(S, 362, PY + 97, 'żyła wrotna', (192, PY + 74), strona='p')
    S.text(18, PY + 111, 'otwór sieciowy', 12.5, 650)
    podpis(S, 362, PY + 145, 'żyła główna dolna', (192, PY + 134), strona='p')
zap4(S)
