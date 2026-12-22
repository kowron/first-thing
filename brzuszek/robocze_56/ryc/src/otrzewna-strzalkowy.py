from _P2_wspolne import *
ETAP = 3 if len(sys.argv) < 2 else int(sys.argv[1])
FINAL = 'final' in sys.argv
S = Rys('otrzewna-strzalkowy', 676, 'Otrzewna na przekroju strzałkowym pośrodkowym jamy brzusznej i miednicy kobiety, widok od lewej')


def X(P_):
    return [(.93 * x + 21, y) for x, y in P_]


# ================= GEOMETRIA (współrzędne robocze -> X) =================
# ściana przednia: skóra i linia wewnętrzna (tu leży otrzewna ścienna)
SK = X([(72, 58), (66, 90), (58, 122), (49, 165), (42, 212), (38.5, 255), (39.5, 272), (45, 279), (46.5, 284), (41, 290), (39, 298), (41, 335),
        (48, 376), (58, 412), (63, 440), (62, 466), (66, 490), (80, 507), (98, 513)])
WE = X([(79, 104), (75, 124), (68, 165), (61, 212), (57.5, 255), (57, 284), (58.5, 320), (64, 362), (74, 398), (86, 424), (97, 438)])
# przepona (powierzchnia dolna)
PRZ = X([(79, 104), (85, 82), (101, 58), (132, 42), (170, 36), (206, 42), (238, 60), (259, 88), (268, 116), (269, 142), (265, 160)])
# przód kręgosłupa
KR = X([(299, 66), (296, 90), (291, 115), (285, 148), (276, 183), (268, 219), (264, 256), (264, 294), (268, 332), (272, 350)])
KRZ = X([(272, 350), (286, 374), (299, 398), (305, 424), (303, 449), (294, 470), (281, 486)])   # przód kości krzyżowej i guzicznej

krg = cr_pts(KR, 14)
krz = cr_pts(KRZ, 14)


def os_x(y, c=krg):
    for a, b in zip(c, c[1:]):
        if a[1] <= y <= b[1]:
            return a[0] + (b[0] - a[0]) * (y - a[1]) / ((b[1] - a[1]) or 1)
    return c[-1][0] if y > c[-1][1] else c[0][0]


# wnętrze: od ściany przedniej do kręgosłupa
wne = cr_pts(WE, 10)
przc = cr_pts(PRZ, 12)
SPOJ = X([(82, 446), (92, 441), (102, 447), (107, 464), (104, 484), (96, 494), (87, 489), (81, 470)])
DNO = X([(281, 486), (277, 500), (276, 509), (262, 510), (238, 507), (212, 509), (186, 513), (166, 510), (150, 514), (128, 512), (112, 506), (98, 513)])
OGON = X([(286, 507), (302, 495), (315, 474)])
CIALO = Polygon(cr_pts(SK, 10) + cr_pts(DNO[::-1], 8)[1:] + krz[::-1] + krg[::-1] + przc[::-1][60:]).buffer(0)
WNETRZE = Polygon(przc + [q for q in krg if q[1] > 214] + krz + X([(262, 505), (120, 500), (100, 470)]) + wne[::-1]).buffer(0)

# ---- narządy ----
LIV = W(X([(88, 189), (84, 160), (88, 122), (99, 90), (121, 65), (151, 52), (183, 49), (214, 57), (240, 77), (252, 102), (251, 126), (244, 144),
           (232, 153), (219, 151), (209, 141), (201, 139), (193, 148), (172, 156), (145, 165), (117, 179), (99, 192)]))
GAPp = LineString(przc)
ZOL = nieregularna(*X([(140, 214)])[0], 38, 29, -28, .07, 5, 4, 72)
TRZ = W(X([(232, 181), (241, 190), (243, 205), (240, 220), (230, 228), (219, 225), (213, 213), (214, 198), (221, 185)]))
DWU = nieregularna(*X([(231, 259)])[0], 12.5, 15, 8, .04, 4, 2)
OKR = W(X([(116, 262), (128, 259), (139, 264), (143, 277), (139, 291), (127, 297), (113, 294), (104, 284), (106, 270)]))
P1 = nieregularna(*X([(174, 286)])[0], 14, 13, 0, .05, 4, 7)
P2 = nieregularna(*X([(115, 328)])[0], 14.5, 15, 10, .05, 4, 8)
P3 = nieregularna(*X([(158, 350)])[0], 14.5, 13.2, 20, .05, 4, 10)
# esica -> odbytnica (jedna rura)
ESOS = X([(214, 389), (234, 377), (257, 377), (275, 391), (285, 414), (285, 440), (277, 463), (265, 480), (267, 496), (274, 509)])
esc = resample(cr_pts(ESOS, 14), 1.5)


def w_es(s, t):
    base = 27 - 2 * math.exp(-((t - .27) / .06) ** 2) + 10 * math.exp(-((t - .57) / .17) ** 2)
    if t > .78:
        base = base + (13 - base) * min(1, (t - .78) / .12)
    return base + 1.3 * math.sin(s / 7.5) * (1 if t < .75 else .2)


ESI = vtube(esc, w_es)[0].union(Point(esc[0]).buffer(13.3))
# macica z szyjką
MAC = W(X([(147, 377), (165, 380), (184, 393), (199, 410), (211, 425), (223, 436), (226, 446), (219, 455), (208, 456), (197, 450), (184, 441), (166, 432),
           (146, 422), (131, 410), (126, 394), (133, 381)]))
POCH = W(X([(205, 446), (228, 436), (233, 446), (226, 462), (208, 482), (190, 499), (176, 511), (160, 512), (166, 502), (181, 486), (196, 468), (203, 456)]))
PEC = W(X([(108, 434), (122, 428), (143, 433), (163, 444), (178, 456), (180, 466), (168, 474), (150, 480), (136, 486), (124, 482), (112, 470), (105, 450)]))
CEW = pas(X([(132, 478), (128, 494), (124, 511)]), 9, 7)

g_ot = 2.3   # odległość linii otrzewnej od konturu narządu
nar = [ZOL, OKR, P1, P2, P3, MAC, PEC]
# ---- pasma krezek ----
SM = pas(X([(203, 138), (188, 162), (172, 183), (158, 196)]), 8, 8)                      # sieć mniejsza
WZO = pas(X([(120, 232), (109, 246), (103, 262), (102, 278)]), 9, 12)                    # więzadło żołądkowo-okrężnicze
SW = pas(X([(108, 246), (95, 264), (86, 290), (80, 320), (78, 350), (82, 380), (88, 400)]), 10, 10).union(Point(X([(88, 400)])[0]).buffer(5))
KP = pas(X([(224, 219), (200, 238), (170, 252), (138, 268)]), 10, 10)                    # krezka okrężnicy poprzecznej
kor = (211, 289)
KJ = [pas(X([kor, (200, 288), (184, 286)]), 9, 6.5), pas(X([kor, (190, 309), (158, 321), (126, 327)]), 9, 6.5),
      pas(X([(214, 292), (201, 317), (186, 334), (168, 345)]), 9, 6.5)]
# tkanka zaotrzewnowa (przednia granica = otrzewna ścienna tylna)
TYL = X([(266, 112), (263, 132), (252, 150), (239, 160), (226, 170), (213, 185), (207, 206), (211, 226), (214, 237), (208, 250), (204, 268), (206, 284), (214, 300),
         (229, 316), (243, 333), (255, 350), (268, 366)])
ZAO = Polygon(cr_pts(TYL, 10) + X([(330, 364), (330, 112)])).buffer(0)
MIED = Polygon(X([(60, 520), (60, 432), (96, 441), (110, 440), (130, 470), (170, 470), (184, 464), (196, 460), (206, 470)]) + cr_pts(X([(214, 474), (224, 478), (238, 475), (250, 462), (260, 440)]), 8)
               + X([(275, 400), (330, 380), (330, 520)])).buffer(0)

SOL = unary_union([n_.buffer(g_ot) for n_ in nar] + [SM, WZO, SW, KP, ZAO] + KJ + [ESI.buffer(g_ot), POCH.buffer(g_ot), MIED])
# wątroba: otrzewna wszędzie poza polem bez otrzewnej
SOL = SOL.union(LIV.buffer(g_ot))
# pole bez otrzewnej: zrost wątroby z przeponą między blaszkami więzadła wieńcowego
POLE = Polygon(X([(212, 30), (208, 60), (230, 78), (242, 100), (246, 113), (252, 117), (300, 117), (300, 30)])).intersection(WNETRZE)
SOL = SOL.union(POLE)
LIV = gladz(LIV.union(POLE.buffer(.6).intersection(Polygon(przc)).difference(Polygon(X([(246, 110), (300, 100), (300, 200), (240, 200)])))), 1.2)
dol = box(0, 425, 380, 520)
SOL = SOL.union(SOL.intersection(dol).buffer(4.2).buffer(-4.2))
SOL = SOL.buffer(2.6).buffer(-2.6)          # łagodne przejścia blaszek
JAMA = WNETRZE.difference(SOL)
JAMA = JAMA.buffer(-1.2).buffer(1.2)
cz = sorted(JAMA.geoms, key=lambda q: -q.area)
if ETAP:
    print([(round(q.area), [round(v) for v in q.bounds]) for q in cz])
G = [q for q in cz if q.contains(Point(X([(66, 260)])[0]))][0]
L = [q for q in cz if q.contains(Point(X([(196, 200)])[0]))][0]

# ================= RYSUNEK =================
gor = S.lingrad('gor', 0, 56, 0, 98, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse')
# --- tkanki ciała: podkład ---
S.ks('cialo', gd(CIALO))
S.uz('cialo', fill='bg')
S.uz('cialo', fill='soft')
S.uz('cialo', fill='soft3', fop=.6)
S.wyt('cialo')
skora = cr_pts(SK, 10)
tl_przod = Polygon(skora + X([(98, 505), (90, 498)]) + offset_poly(wne, 6.5)[::-1]).buffer(0)
pol = Polygon(offset_poly(skora, -3.2) + wne[::-1])
# mięsień prosty brzucha w przekroju: pasmo tuż pod otrzewną
wne_d = cr_pts(X([(80, 84), (78, 104)]) + WE[1:] + X([(100, 446)]), 10)
mie = Polygon(offset_poly(wne_d, 2.6) + offset_poly(wne_d, 7.6)[::-1]).buffer(0).difference(Point(X([(52, 284)])[0]).buffer(6)).intersection(box(0, 60, 380, 446)).difference(W(SPOJ).buffer(1))
tl = CIALO.intersection(Polygon(skora + X([(100, 520)]) + wne[::-1]).buffer(0)).difference(mie.buffer(1.4)).difference(W(SPOJ).buffer(2)).buffer(-3.6)
tluszcz(S, tl, 3.6, op=.34, seed=4)
S.path(linia(SK), stroke='musc', sw=6, sop=.28)
S.path(gd(mie), fill='musc', fop=.75, stroke='cc', sw=.8, sop=.55)
kreski(S, mie, 96, 2.2, .6, 'bg', .5, seed=5)
# tkanka tłuszczowa miednicy
mt = CIALO.intersection(box(90, 420, 330, 520)).difference(unary_union([G, W(SPOJ), PEC, CEW, POCH, MAC, ESI]).buffer(3)).buffer(-1.5)
tluszcz(S, mt, 3.8, op=.26, seed=9)
S.eg()

S.path(gd(Polygon([DNO[2]] + OGON + [krz[-1], krz[-9]]).buffer(0)), fill='soft3', fop=.7)
# --- kręgosłup: trzony i krążki jako jedna kolumna ---
GR = [66, 93, 122, 155, 190, 226, 264, 303, 343]       # granice (środki krążków) Th10..L5
SZ = 31
sr = [(os_x(y), y) for y in range(60, 352, 3)]
kol_d = Polygon(sr + [(x + SZ + (2 if y > 200 else 0), y - 1) for x, y in sr[::-1]]).buffer(0)
S.path(gd(kol_d.buffer(-1.6)), fill='soft4')
S.path(gd(kol_d.buffer(-1.6)), fill='ven', fop=.16, stroke='cc', sw=.9, sop=.6)
nach = lambda y: math.atan2(os_x(y + 4) - os_x(y - 4), 8)
for i, (a, b) in enumerate(zip(GR, GR[1:] + [None])):
    if b is None:
        break
    y0, y1 = a + 3.4, b - 3.4
    x0, x1 = os_x(y0), os_x(y1)
    k0, k1 = -math.sin(nach(y0)) * SZ, -math.sin(nach(y1)) * SZ
    w_ = SZ + i * .35
    q = W([(x0, y0 + .6), (x0 + w_ * .5, y0 + k0 * .5 + 1.4), (x0 + w_, y0 + k0 + .4), (x0 + w_ - 2.2, (y0 + y1 + k0 + k1) / 2), (x1 + w_, y1 + k1 - .4), (x1 + w_ * .5, y1 + k1 * .5 - 1.4),
           (x1, y1 - .6), ((x0 + x1) / 2 + 2.4, (y0 + y1) / 2)], 8)
    bryla(S, 'kr%d' % i, q, baza='bone', ton='yel', t0=.02, t1=.22, glebia=5, kontur=1.3, rzut=None, blask=.5, ciemny=.045)
    kropki(S, q.buffer(-3.5), 13, .8, 'yel', .45, seed=20 + i)
# --- kość krzyżowa i guziczna ---
gr_k = lambda t: 34 * (1 - t) ** .8 + 7
kk = resample(krz, 2)
Lk = arclen(kk)[-1]
Nk = normals(kk)
tyl = [(a[0] - n_[0] * gr_k(s_ / Lk), a[1] - n_[1] * gr_k(s_ / Lk)) for a, n_, s_ in zip(kk, Nk, arclen(kk))]
KS = gladz(Polygon(kk + tyl[::-1]).buffer(0), 2.4)
bryla(S, 'krz', KS, baza='bone', ton='yel', t0=.02, t1=.24, glebia=6, kontur=1.4, rzut=None, blask=.5, ciemny=.045)
S.wyt('krz')
kropki(S, KS.buffer(-3), 48, .8, 'yel', .45, seed=77)
for t in (.25, .46, .63, .765, .86):
    i = int(t * (len(kk) - 1))
    a, b = kk[i], tyl[i]
    S.path('M%s %sQ%s %s %s %s' % (f(a[0]), f(a[1]), f((a[0] + b[0]) / 2), f((a[1] + b[1]) / 2 + 1.5), f(b[0]), f(b[1])), stroke='cc', sw=1.1 if t < .8 else 1.6, sop=.5)
S.eg()

# --- aorta (przed trzonami) ---
AO = [(os_x(y) - 11 + (0 if y < 300 else (y - 300) * .1), y) for y in range(62, 312, 14)]
AOR = pas(AO, 17).union(Point(AO[-1]).buffer(8.5))
bryla(S, 'aorta', AOR, baza='art', ton='cc', t0=0, t1=.1, glebia=5, kontur=1.4, rzut=(-1.5, 1.5), rzut_op=.12, blask=.4, ciemny=.09)

AG = [([(os_x(166) - 10, 167), (os_x(166) - 24, 163), (os_x(166) - 33, 166)], 6, 5)]
AG += [([(os_x(190) - 10, 189)] + X([(250, 194), (245, 212), (238, 230), (220, 241), (212, 254), (209, 270), (210, 283)]), 5.6, 4)]
AGn = [(X([(210, 281), (200, 286), (187, 286)]), 2.4, 1.3), (X([(210, 281), (188, 308), (158, 319.5), (130, 326)]), 2.6, 1.3), (X([(210, 281), (200, 315), (185, 332), (171, 343)]), 2.6, 1.3)]
S.path(linia(SK), stroke='cc', sw=2)
S.rect(60, 40, 40, 60, fill=gor)
S.rect(255, 40, 100, 60, fill=gor)
# --- przepona ---
prz_t = Polygon(offset_poly(przc, 0) + offset_poly(przc, 1)[::-1])
gora_p = offset_poly(przc, -6.2) if offset_poly(przc, -6.2)[60][1] < przc[60][1] else offset_poly(przc, 6.2)
prz_t = Polygon(przc + gora_p[::-1]).buffer(0)
S.path(gd(prz_t), fill='bg')
S.path(gd(prz_t), fill='musc', fop=.85, stroke='cc', sw=1.3)
D = []
for i in range(4, len(przc) - 4, 5):
    a, b = przc[i], gora_p[min(len(gora_p) - 1, i + 3)]
    D.append('M%s %sL%s %s' % (f(a[0] * .8 + b[0] * .2), f(a[1] * .8 + b[1] * .2), f(a[0] * .2 + b[0] * .8), f(a[1] * .2 + b[1] * .8)))
S.path(''.join(D), stroke='bg', sw=.8, sop=.55)

# --- jama otrzewnej, torba sieciowa ---
S.ks('jama', gd(G, .12))
S.uz('jama', fill='bg')
S.uz('jama', fill='teal', fop=.15)
S.wyt('jama')
for w_, o in ((9, .05), (5, .07)):
    S.uz('jama', stroke='cc', sw=w_, sop=o, tr=(1.6, 2.2))
S.eg()
S.ks('torba', gd(L, .12))
S.uz('torba', fill='bg')
S.uz('torba', fill='hi', fop=.95)
S.wyt('torba')
for w_, o in ((9, .05), (5, .08)):
    S.uz('torba', stroke='cc', sw=w_, sop=o, tr=(1.6, 2.2))
S.eg()

# --- krezki: tłuszcz i naczynia między blaszkami ---
krez = unary_union([SM, WZO, SW, KP] + KJ).difference(unary_union([ZOL, OKR, P1, P2, P3, LIV, TRZ]).buffer(1))
S.path(gd(krez.buffer(-1)), fill='soft3')
S.path(gd(krez.buffer(-1)), fill='yel', fop=.1)
tluszcz(S, SW.buffer(-1.4).difference(OKR.buffer(1)), 2.6, op=.5, sw=.7, seed=6)
tluszcz(S, KP.buffer(-1.4).difference(OKR.buffer(1)), 2.4, op=.42, sw=.6, seed=7)

S.path(linia(X([(98, 262), (89, 286), (81, 318), (79, 350), (82.5, 380), (87, 396)])), stroke='teal', sw=1.1, dash='1.6 2.6')
# --- tętnice: pień trzewny, krezkowa górna schodząca do krezki ---
rysuj_rurki(S, AG + AGn, 'art', 1, swiatlo=.35)
S.path(gd(AOR.intersection(box(0, 150, 380, 205)).buffer(-.6)), fill='art')
S.path(gd(AOR.intersection(box(0, 150, 380, 205)).buffer(-.6)), fill='cc', fop=.04)
S.path(linia([(os_x(y) - 15.5, y) for y in (152, 170, 188, 203)]), stroke='bg', sw=2.6, sop=.28)
S.path(linia([(os_x(y) - 14, y) for y in range(100, 304, 20)]), stroke='bg', sw=2.6, sop=.3)
# --- odbytnica + esica, pochwa, macica, pęcherz ---
def cewa_podluzna(S, name, g, sciana, fald, ton, os_):
    pass
bryla(S, 'esi', ESI, ton='musc', t0=.3, t1=.6, glebia=6, kontur=1.6, rzut=(1.5, 2.2))
sw_es = faldy(ESI.buffer(-3.6).intersection(box(0, 0, 380, 505)), 2.6, 12, 5)
wkleslosc(S, 'esiw', sw_es, op=.26, glebia=5, kontur=1)
S.wyt('esiw')
esp = resample(esc, 1)
for t, bok in ((.42, 1), (.52, -1), (.62, 1)):
    i = int(t * len(esp))
    a, b = esp[i], normals(esp)[i]
    r_ = 19 * bok
    S.path('M%s %sQ%s %s %s %s' % (f(a[0] + b[0] * r_), f(a[1] + b[1] * r_), f(a[0] + b[0] * r_ * .3), f(a[1] + b[1] * r_ * .3 + 3), f(a[0] - b[0] * r_ * .15), f(a[1] - b[1] * r_ * .15 - 3)), stroke='musc', sw=3.4)
    S.path('M%s %sQ%s %s %s %s' % (f(a[0] + b[0] * r_), f(a[1] + b[1] * r_ + 1.9), f(a[0] + b[0] * r_ * .3), f(a[1] + b[1] * r_ * .3 + 5), f(a[0] - b[0] * r_ * .15), f(a[1] - b[1] * r_ * .15 - 2)), stroke='cc', sw=.8, sop=.7)
S.eg()
# kanał odbytu
kan = [p_ for p_ in esc if p_[1] > 484]
S.path(linia(kan[::6] + [kan[-1]]), stroke='cc', sw=1.2)

bryla(S, 'poch', POCH, ton='musc', t0=.35, t1=.6, glebia=5, kontur=1.5, rzut=None)
bryla(S, 'pec', PEC, baza='soft4', ton='musc', t0=.2, t1=.5, glebia=6, kontur=1.6, rzut=(1.5, 2))
wkleslosc(S, 'pecw', faldy(PEC.buffer(-5), 1.4, 9, 3), dno='hi', op=.45, glebia=5, kontur=1)
S.path(gd(CEW.intersection(CIALO)), fill='soft', stroke='cc', sw=1.1)
S.path(linia(X([(133, 476), (128.5, 494), (124.5, 509)])), stroke='cc', sw=1.1, sop=.8)

bryla(S, 'mac', MAC, ton='musc', t0=.45, t1=.85, glebia=11, kontur=1.8, rzut=(1.5, 2.4), blask=.4)
S.wyt('mac')
osm = X([(148, 396), (172, 408), (196, 428), (214, 448)])
for d_ in (-13, -8.5, 8.5, 13):
    S.path(linia(offset_poly(cr_pts(osm, 10), d_)), stroke='bg', sw=.8, sop=.4)
S.eg()
JM = W(X([(144, 392), (156, 394), (174, 406), (192, 422), (204, 435), (215, 449), (212, 450), (200, 437), (187, 424), (170, 411), (153, 401)]))
S.path(gd(JM), fill='bg')
S.path(gd(JM), fill='art', fop=.6)
S.path(gd(JM), fill='cc', fop=.45, stroke='cc', sw=1)
S.path(linia(X([(209, 456), (222, 449), (227, 443)])), stroke='cc', sw=1)
S.path(linia(X([(214, 455), (200, 477), (184, 495), (168, 510)])), stroke='cc', sw=1.3, sop=.85)
# spojenie łonowe
bryla(S, 'spoj', W(SPOJ), baza='bone', ton='yel', t0=.05, t1=.3, glebia=6, kontur=1.6, rzut=(1, 1.5), blask=.5)
kropki(S, W(SPOJ).buffer(-4), 14, .8, 'yel', .5, seed=8)

# --- wątroba ---
bryla(S, 'wat', LIV, ton='musc', t0=.5, t1=1, glebia=17, kontur=1.8, rzut=None, blask=.4, ciemny=.05)
kropki(S, LIV.buffer(-7), 70, .7, 'cc', .16, seed=12)
for x, y, r_, k_ in ((150, 84, 4, 'ven'), (206, 84, 5, 'ven'), (128, 128, 2.6, 'mix'), (222, 128, 2.8, 'mix')):
    x, y = X([(x, y)])[0]
    przekroj_naczynia(S, x, y, r_, k_)

# --- trzustka, dwunastnica ---
bryla(S, 'trz', TRZ, baza='soft3', ton='yel', t0=.12, t1=.5, glebia=7, kontur=1.6, rzut=(1.5, 2))
zraziki(S, TRZ, 14, 4.2, 'yel', .8, seed=3, sw=1)
jelito(S, 'dwu', DWU, 2.8, 2, 5.5, 4)
# --- żołądek ---
bryla(S, 'zol', ZOL, ton='musc', t0=.3, t1=.65, glebia=9, kontur=1.8, rzut=(1.5, 2.4))
ZOW = faldy(ZOL.buffer(-6.2), 3.6, 11, 6)
S.path(gd(ZOL.buffer(-3.4)), stroke='bg', sw=1, sop=.55)
wkleslosc(S, 'zolw', ZOW, op=.2, glebia=6, kontur=1.1)
# --- okrężnica, pętle ---
OKW = jelito(S, 'okr', OKR, 2.8, 3, 17, 3)
for i, q in enumerate((P1, P2, P3)):
    jelito(S, 'p%d' % i, q, 2.6, 2.2, 5.6, 30 + i)

# --- otrzewna ---
S.uz('jama', stroke='bg', sw=4, sop=.55)
S.uz('jama', stroke='teal', sw=2.5)
S.uz('torba', stroke='teal', sw=2.5)
# --- dno miednicy ---
S.path(linia(DNO[1:]), stroke='cc', sw=2)
S.path(linia([DNO[2]] + OGON), stroke='cc', sw=2)
S.zap(FINAL)
