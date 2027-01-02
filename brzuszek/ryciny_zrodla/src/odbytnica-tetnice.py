import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T02_wspolne import *
S = Rys('odbytnica-tetnice', 660, 'Tętnice odbytnicy, widok od tyłu: nieparzysta tętnica odbytnicza górna, parzyste środkowe nad przeponą miednicy i parzyste dolne w dole kulszowo-odbytniczym')
CX, K, DY = 190, 1.08, -24
YA = 296 + DY
V = lambda P_, zn=-1: [((x if zn < 0 else 380 - x), y + DY) for x, y in P_]


def U(P_, zn=1):
    """(odległość od linii pośrodkowej, y wzorca) -> rysunek; zn=1 strona prawa rysunku (prawa ciała, bo patrzymy od tyłu)"""
    return [(CX + zn * d * K, YA + (y - 121 + (0 if zn > 0 else .8 * math.sin(y / 19))) * K) for d, y in P_]


GL = lambda P_, tol=.25: ring_d(list(LineString(P_).simplify(tol).coords), False)
# ---------------------------------------------------------------- kształty
FAS = [(101, -20), (98, 0), (94.5, 25), (91, 60), (87.5, 86), (84.5, 106), (81.5, 126), (78, 150), (74.5, 174), (71, 198), (69.5, 214)]
TUB = [(68, 226), (71, 214), (79, 206), (90, 203.5), (102, 208), (109, 221), (108.5, 240), (101, 256), (89, 263), (77, 260), (69, 249), (66.5, 237)]
OI = [(101, -20), (98, 0), (94.5, 25), (91, 60), (87.6, 84), (85, 104), (83, 116), (80, 138), (77, 162), (73.5, 190), (70, 214), (67, 230), (75, 225), (83, 226), (87, 212), (92, 185), (97, 155), (101, 125), (104, 90), (107, 50), (111, 15), (116, -20)]
LEV = [(81.4, 121), (73.5, 131.5), (62, 146), (50, 162), (40, 178), (33, 194), (29, 210), (27.2, 226), (26.4, 244)]
SKO = [(9, 291), (15, 296), (24, 304.5), (37, 315), (54, 323), (73, 326.5), (93, 325), (110, 319), (124, 312)]
ZW = [[(26.5, 221), (32, 215), (38.5, 218), (42, 227), (40, 236), (32, 239), (26.5, 236)], [(26.5, 238), (34, 240), (42, 238), (45.5, 247), (43.5, 258), (35, 262), (26, 259)], [(26, 262), (34, 264.5), (41, 262), (42, 271), (36.5, 282), (27, 287.5), (21, 285), (22.6, 272)]]
levw = lambda t: interp([(0, 5), (.12, 7.4), (.4, 10), (.75, 9), (1, 4.4)])(t) * K
# odbytnica od tyłu: lewy brzeg rysunku = lewy brzeg ciała
RL = [(116, 128), (128, 134), (139, 145), (145, 160), (145, 180), (142, 202), (142, 224), (148, 243), (153.5, 254), (148, 268), (140.5, 288), (139.5, 308), (145, 328), (153, 345), (158.5, 362), (162, 380), (164, 400), (164.5, 425), (165, 450), (167, 468), (173, 479)]
RP = [(128, 90), (148, 97), (170, 107), (190, 122), (206, 142), (219, 166), (230, 194), (237, 222), (239, 248), (237, 270), (230, 288), (224.5, 300), (229, 312), (234.5, 326), (231, 342), (224, 357), (218.5, 374), (216, 398), (215.5, 425), (215, 450), (213, 468), (207, 479)]
rl, rp = cr_pts(V(RL), 10), cr_pts(V(RP), 10)
ODB = Polygon(rl + rp[::-1]).buffer(0)

# ================= TŁO =================
fL, fP = U(cr_pts(FAS, 8), -1), U(cr_pts(FAS, 8))
lL, lP = U(cr_pts(LEV, 8), -1), U(cr_pts(LEV, 8))
nad = Polygon([q for q in fL if q[1] <= YA + 1] + lL + lP[::-1] + [q for q in fP if q[1] <= YA + 1][::-1]).buffer(0)
S.ks('nad', gd(nad))
S.uz('nad', fill=S.lingrad('nadg', 0, 128, 0, 200, [(0, 'soft2', 0), (1, 'soft2', 1)], 'userSpaceOnUse'))
S.wyt('nad')
D = ''
for zn in (1, -1):
    for P_ in ([(44, 30), (60, 26), (76, 32), (94, 29)], [(46, 62), (60, 58), (74, 64), (90, 61)], [(44, 92), (56, 88), (70, 94), (84, 92)]):
        D += linia(U(P_, zn))
S.path(D, stroke='oth', sw=1, sop=.28)
S.path('M80 120H300V210H80Z', fill=S.lingrad('nadw', 0, 132, 0, 205, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
S.eg()
# pośladki, podściółka tłuszczowa
sP, sL = U(cr_pts(SKO, 8)), U(cr_pts(SKO, 8), -1)
yb = U([(0, 200)])[0][1]
cialo = Polygon(sL[::-1] + sP + [(CX + 124 * K, yb), (CX - 124 * K, yb)]).buffer(0)
S.ks('cialo', gd(cialo))
S.uz('cialo', fill=S.lingrad('cg', 0, yb, 0, yb + 30, [(0, 'soft3', 0), (1, 'soft3', .7)], 'userSpaceOnUse'))
S.wyt('cialo')
S.path(gd(LineString(sL[::-1] + sP).buffer(4)), fill='musc', fop=.3)
S.eg()
wygas_g = S.lingrad('oig', 0, 128, 0, 206, [(0, 'musc', 0), (1, 'musc', .34)], 'userSpaceOnUse')
for zn in (1, -1):
    s = 'p' if zn > 0 else 'l'
    lg, lp = pas_zm(U(LEV, zn), levw)
    # powierzchnia górna przepony widoczna za cięciem (część przednia lejka)
    gora = [U([(81, 119)], zn)[0]] + U([(70, 113), (56, 112), (40, 118)], zn)
    lej = Polygon(cr_pts(gora, 8) + U([(30, 135), (22, 200)], zn) + U(cr_pts(LEV, 8), zn)[::-1]).buffer(0)
    y0_, y1_ = U([(0, 112), (0, 150)])[0][1], U([(0, 112), (0, 150)])[1][1]
    S.ks('lj' + s, gd(lej))
    S.uz('lj' + s, fill=S.lingrad('ljg', 0, y0_, 0, y1_, [(0, 'musc', .12), (.35, 'musc', .4), (1, 'musc', .72)], 'userSpaceOnUse'))
    S.wyt('lj' + s)
    S.path(''.join(linia(U([(81 - 5 * i, 118 - 1.6 * i), (64 - 5.2 * i, 134 - 2.4 * i), (44 - 4 * i, 158 - 3 * i), (30 - 2 * i, 186 - 3 * i)], zn)) for i in range(1, 8)), stroke='bg', sw=.9, sop=.6)
    S.path(''.join(linia(U([(81 - 5 * i, 119.6 - 1.6 * i), (64 - 5.2 * i, 135.6 - 2.4 * i), (44 - 4 * i, 159.6 - 3 * i), (30 - 2 * i, 187.6 - 3 * i)], zn)) for i in range(1, 8)), stroke='art', sw=.8, sop=.35)
    S.eg()
    S.path(linia(gora), stroke='art', sw=1, sop=.3)
    # dół kulszowo-odbytniczy
    dol = Polygon([q for q in U(cr_pts(FAS, 8), zn) if q[1] > YA - 1] + U([(68, 226), (69, 249), (77, 262), (90, 265), (103, 258), (111, 240), (124, 240), (124, 330), (16, 330), (17, 290), (26, 262)], zn) + U(cr_pts(LEV, 8), zn)[::-1]).buffer(0).intersection(cialo.buffer(-4.5).union(box(0, 0, 380, yb + 12)))
    S.path(gd(dol), fill='bg')
    S.path(gd(dol), fill='soft3')
    Z_ = [W(U(q, zn)) for q in ZW]
    tluszcz(S, dol.difference(lg.buffer(1.2)).difference(unary_union(Z_).buffer(2.4)).buffer(-1.4), 6, op=.36, sw=.8, seed=31 + zn, fill='bg', fop=.3)
    # ściana boczna: zasłaniacz wewnętrzny z powięzią, guz kulszowy
    oi = Polygon(U(cr_pts(OI, 6), zn)).buffer(0)
    S.path(gd(oi), fill=wygas_g)
    S.wyt_ = None
    S.add('<g %s>' % S.clip('oi' + s, gd(oi)))
    S.path(''.join(linia(U([(a, 0), (a - 5 - .1 * i, 60), (a - 13, 120), (a - 21, 180), (a - 26 + i, 222)], zn)) for i, a in enumerate((102, 106, 110, 114))), stroke='bg', sw=1, sop=.55)
    S.eg()
    d = linia(U(FAS, zn))
    fg = S.lingrad('fg', 0, 136, 0, 200, [(0, 'oth', 0), (1, 'oth', 1)], 'userSpaceOnUse')
    S.path(d, stroke=fg, sw=2.4)
    S.g('style="opacity:.58"')
    kosc(S, 'gu' + s, W(U(TUB, zn)), seed=6 + zn, gest=.8, kontur=1.2)
    S.eg()

# ================= NACZYNIA ZA ODBYTNICĄ I NA ŚCIANACH =================
OBR = 1.4
SCH = {}
for zn in (-1, 1):
    bio = V([(99.5, 150), (101, 180), (103.5, 206), (105, 224)], zn)
    sro = V([(104, 220), (100, 238), (96, 256)], zn)
    SCH[zn] = V([(96, 256), (91, 288), (92, 320), (99, 348), (108, 366)], zn)
    sr = V([(105, 222), (107, 250), (113, 280), (123, 302), (134, 315), (146, 322), (156, 323), (165, 327)], zn)
    prz = V([(125, 305), (134, 301), (146, 298)], zn)            # gałąź na przednią powierzchnię bańki – znika za odbytnicą
    d = linia(SCH[zn])
    S.path(d, stroke='cc', sw=5.6, sop=.55, dash='6 7')
    S.path(d, stroke='art', sw=4.2, dash='6 7')
    drzewo3(S, [(prz, 2.4, 1.8)], obrys=OBR)
    SCH[zn] = [(bio, 8.4, 7.6), (sro, 5.6, 5), (sr, 5, 1.7)]

# ================= ODBYTNICA OD TYŁU =================
S.path(gd(ODB), fill='cc', fop=.05, attrs='transform="translate(5 7)"')
S.path(gd(ODB), fill='cc', fop=.07, attrs='transform="translate(3 4.4)"')
bryla(S, 'odb', gd(ODB, .15), baza='soft', ton='musc', t0=.2, t1=.62, glebia=13, kontur=0, rzut=None, blask=.42, ciemny=.05, zostaw=True)
# włókna warstwy podłużnej: między brzegami
A_, B_ = [point_at(rl, arclen(rl)[-1] * i / 90) for i in range(91)], [point_at(rp, arclen(rp)[-1] * i / 90) for i in range(91)]
rnd = random.Random(5)
J, C = '', ''
for j in range(1, 17):
    u = j / 17
    u = .5 - .5 * math.cos(math.pi * u)
    a = rnd.randint(0, 5)
    while a < 86:
        b = min(90, a + rnd.randint(18, 40))
        q = [(A_[i][0] + (B_[i][0] - A_[i][0]) * (u + .008 * math.sin(i / 7 + j)), A_[i][1] + (B_[i][1] - A_[i][1]) * u) for i in range(a, b + 1, 4)]
        if len(q) > 2:
            if j % 2:
                J += lam(cr_pts(q, 3), .2)
            else:
                C += lam(cr_pts(q, 3), .2)
        a = b + rnd.randint(1, 5)
S.path(J, stroke='bg', sw=1.5, sop=.42)
S.path(C, stroke='musc', sw=.9, sop=.55)
# zagłębienia nad fałdami poprzecznymi (z boku na przemian)
for (x, y), z, l in (((153.5, 230), 1, 40), ((224.5, 276), -1, 40), ((151, 318), 1, 26)):
    pasmo(S, [(x - 6 * z, y - 1), (x + l * .25 * z, y + 1.5), (x + l * .6 * z, y + 2.5), (x + l * z, y)], 9, 'cc', .3, 2.2)
    pasmo(S, [(x + 1 * z, y + 9), (x + l * .4 * z, y + 11), (x + l * .9 * z, y + 9)], 7, 'bg', .6, 2.2)
# taśma okrężnicy esowatej rozchodzi się na odbytnicy
tl, tp = [], []
for i in range(0, 34):
    u, w_ = .42 + .1 * (i / 33), .055 + .16 * (i / 33) ** 1.6
    for q, L_ in ((u - w_, tl), (u + w_, tp)):
        L_.append((A_[i][0] + (B_[i][0] - A_[i][0]) * q, A_[i][1] + (B_[i][1] - A_[i][1]) * q))
S.path(ring_d(tl + tp[::-1]), fill=S.lingrad('ta', 0, 90, 0, 165, [(0, 'bone', .95), (.45, 'bone', .6), (1, 'bone', 0)], 'userSpaceOnUse'))
S.eg()
S.path(GL(rl[2:]), stroke='cc', sw=1.9)
S.path(GL(rp[2:]), stroke='cc', sw=1.9)
# przekrój okrężnicy esowatej
xo, yo = 122, 109 + DY
S.ellipse(xo, yo, 6.6, 20.2, fill='bg', rot=17)
S.ellipse(xo, yo, 6.6, 20.2, fill='musc', fop=.5, stroke='cc', sw=1.7, rot=17)
S.ellipse(xo - .3, yo, 3.6, 15, fill='cc', fop=.5, stroke='cc', sw=.8, rot=17)

# ================= PRZEPONA (cięcie), ZWIERACZ, ODBYT =================
for zn in (1, -1):
    s = 'p' if zn > 0 else 'l'
    lg, lp = pas_zm(U(LEV, zn), levw)
    miesien(S, 'le' + s, lg.union(Point(lp[-1]).buffer(2)), rownolegle(lp, levw, (-.32, -.11, .11, .32)), kontur=1.7, t0=.42, t1=.85, op=.55, rzut=(1.4, 2.6))
    zwieracz_zewn(S, 'zz' + s, [W(U(q, zn)) for q in ZW], 40 + zn)
    x, y = U([(80.6, 120.5)], zn)[0]
    S.ellipse(x, y, 4, 6.2, fill='bg', stroke='oth', sw=2.2, rot=-14 * zn)
    S.ellipse(x, y, 5.1, 7.3, stroke='cc', sw=1, rot=-14 * zn, sop=.8)
for A__ in (sP, sL):
    S.path(GL(A__), stroke='cc', sw=1.8)
S.ellipse(CX, 455.5, 13, 4.6, fill='bg')
S.ellipse(CX, 455.5, 13, 4.6, fill='musc', fop=.45, stroke='cc', sw=1.4)
S.ellipse(CX, 456, 6.5, 1.9, fill='cc', fop=.7)


# ================= POLA ZESPOLEŃ, NACZYNIA NA ODBYTNICY =================
S.wyt('odb')
for x, y, a, b in ((189, 338, 66, 25), (190, 417, 42, 23)):
    poswiata(S, x, y + DY, a, b, op=.9)
S.eg()
poswiata(S, 172, 91 + DY, 19, 16, op=.95)
# tętnica krzyżowa pośrodkowa
kp = V([(191, 200), (189, 222), (192, 250), (189, 280), (191, 312), (189.5, 344)])
S.g('style="opacity:.62"')
drzewo3(S, [(kp, 2.6, 1.3)], obrys=1.1, cien=0, swiatlo=0)
N = Nitki(S)
N.n(1, *[V(q) for q in ([(189, 222), (183, 228), (178, 238)], [(192, 248), (198, 256), (200, 266)], [(189, 280), (183, 288), (181, 298)], [(191, 308), (197, 316), (199, 326)])])
N.rys()
S.circle(191, 199 + DY, 1.9, fill='bg', stroke='cc', sw=1)
S.eg()
# siatka zespoleń (cienka)
N = Nitki(S)
N.n(1.05, *[V(q) for q in (
    [(161, 330), (168, 336), (175, 334), (181, 340), (188, 338)], [(166, 350), (173, 346), (177, 350), (186, 354), (192, 350)], [(188, 338), (195, 332), (203, 335), (212, 329)],
    [(192, 350), (199, 346), (206, 351), (215, 348)], [(175, 334), (172, 340), (173, 346)], [(203, 335), (204, 342), (199, 346)], [(181, 340), (184, 346), (186, 354)],
    [(170, 374), (177, 379), (184, 374), (191, 377)], [(191, 377), (197, 371), (203, 374), (209, 370)], [(186, 354), (182, 363), (184, 374)], [(199, 346), (201, 358), (197, 371)],
    [(173, 398), (179, 403), (186, 400), (193, 405)], [(193, 405), (199, 399), (207, 402)], [(177, 379), (181, 389), (179, 403)], [(203, 374), (200, 386), (203, 392), (199, 399)],
    [(175, 418), (183, 424), (190, 419), (197, 424), (206, 420)], [(186, 400), (188, 410), (190, 419)], [(207, 402), (204, 411), (206, 420)],
    [(173, 436), (180, 441), (187, 437), (194, 442), (202, 437), (208, 438)], [(183, 424), (181, 432), (180, 441)], [(197, 424), (199, 431), (194, 442)], [(187, 437), (188, 448), (185, 458)], [(202, 437), (201, 450), (204, 459)])])
N.rys(brzeg=0, op=.85)
# gałązki tętnicy górnej
gl_ = V([(189, 152), (178, 167), (165, 188), (157, 212), (156, 236), (162, 257), (156, 280), (153, 302), (157, 326), (163, 346), (168, 366), (172, 392), (174.5, 416)])
gp_ = V([(189, 152), (201, 166), (215, 188), (225, 212), (229, 240), (225, 266), (215, 290), (215, 306), (220, 326), (217, 345), (210.5, 368), (207.5, 394), (206, 418)])
N = Nitki(S)
N.n(1.3, *[V(q) for q in ([(174, 412), (175, 424), (173, 436)], [(206, 414), (206, 426), (208, 438)])])
N.n(1.7, *[V(q) for q in ([(171, 178), (170, 192), (175, 206), (174, 220)], [(157, 226), (165, 234), (173, 246), (174, 260)], [(155, 290), (164, 296), (170, 306)],
                          [(208, 176), (207, 192), (203, 206), (206, 220)], [(228, 228), (219, 236), (212, 248), (211, 262)], [(217, 286), (209, 292), (203, 304)])])
N.n(1.1, *[V(q) for q in ([(174, 202), (180, 208), (182, 216)], [(161, 200), (153, 204), (149, 212)], [(171, 243), (180, 248)], [(156, 245), (151, 250)], [(156, 276), (148, 280), (144, 288)],
                          [(204, 204), (198, 210), (197, 218)], [(220, 199), (228, 203), (232, 211)], [(214, 244), (206, 250)], [(229, 244), (234, 250), (234, 258)], [(217, 312), (226, 314), (230, 322)])])
N.rys()
for zn in (-1, 1):
    N = Nitki(S)
    N.n(1.7, *[V(q, zn) for q in ([(150, 322), (158, 316), (166, 313), (173, 317)], [(150, 323), (157, 330), (160, 341)], [(155, 323), (163, 325), (170, 331)])])
    N.n(1.1, *[V(q, zn) for q in ([(159, 316), (161, 307), (167, 302)], [(156, 329), (151, 336), (152, 344)])])
    N.rys()
for zn in (-1, 1):
    drzewo3(S, SCH[zn], obrys=OBR)
    gx, gy = SCH[zn][0][0][0]
    S.path('M%s %sh20v30h-20z' % (f(gx - 10), f(gy - 6)), fill=S.lingrad('big', 0, gy - 1, 0, gy + 24, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
ims = V([(187.5, 62), (187, 80), (185, 100), (184, 122), (186.5, 140), (189, 154)])
eso = V([(187, 78), (175, 71), (160, 71), (147, 80), (139, 94), (137, 106)])
esz = V([(163, 71), (170, 81), (175, 94), (184.5, 111)])
N = Nitki(S)
N.n(1.3, *[V(q) for q in ([(137, 104), (134, 114), (127, 120)], [(138, 100), (146, 108), (148, 118)], [(150, 77), (155, 88), (154, 100), (159, 110)], [(173, 90), (170, 101), (173, 112)])])
N.rys()
drzewo3(S, [(ims, 8, 7), (gl_, 5.6, 1.3), (gp_, 5.6, 1.3), (eso, 3.8, 2.2), (esz, 2.4, 2.2)], obrys=OBR)
S.path('M178 %sh20v18h-20z' % f(58 + DY), fill=S.lingrad('kdg', 0, 60 + DY, 0, 74 + DY, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
# tętnica sromowa wewnętrzna w dole i odbytnicza dolna
for zn in (-1, 1):
    w3 = .6 if zn > 0 else 0
    N = Nitki(S)
    N.n(1.2, *[V(q, zn) for q in ([(132, 387), (137, 380), (143, 377)], [(150, 402), (156, 412), (157, 420)], [(139, 419), (147, 424), (156, 430)], [(142, 446), (150, 447), (157, 450)], [(136, 430), (130, 440), (131, 450)],
                                  [(155, 467), (152, 476), (145, 482)], [(161, 473), (163, 481), (158, 487)], [(154, 405), (164, 410), (175, 416)], [(156, 430), (166, 432), (174, 436)])])
    N.n(1.2, *[V(q, zn) for q in ([(147, 401), (154, 403), (158, 408)], [(150, 436), (152, 443), (150, 450)])])
    N.rys()
    s_ = V([(108, 366), (112, 382), (115.5, 404), (117, 428)], zn)
    drzewo3(S, [(s_, 5, 4.2), (V([(111, 377), (122, 381), (136, 390), (147, 401), (154, 411)], zn), 3.4, 1.2), (V([(115, 397), (125, 404), (135, 416), (145, 431), (155, 440)], zn), 3.2, 1.2),
                (V([(130, 409), (133, 426), (140, 444), (149, 460), (159, 471), (170, 477)], zn), 2.6, 1.1)], obrys=OBR)
    x, y = s_[-1]
    S.ellipse(x, y + .6, 3, 1.7, fill='art', stroke='cc', sw=1.1)
    S.ellipse(x, y + .6, 1.4, .8, fill='bg', fop=.6)
for a, b, c in (('wl', 52, 84), ('wp', 328, 296)):
    S.path('M%s 330H%sV500H%sZ' % (f(min(b, c)), f(max(b, c)), f(min(b, c))), fill=S.lingrad(a, b + (2 if b < c else -2), 0, c, 0, [(0, 'bg', 1), (.25, 'bg', .8), (1, 'bg', 0)], 'userSpaceOnUse'))
if not NAP:
    zap3(S)
    sys.exit()

# ================= PODPISY =================
S.text(190, 14, 'widok od tyłu, kość krzyżowa i guziczna usunięte', 11.5, 500, 'middle', .8)
S.text(190, 31, 'linia przerywana: odcinek zakryty', 11.5, 500, 'middle', .8)
S.text(6, 31, 'strona lewa', 11.5, 500, op=.8)
S.text(374, 31, 'strona prawa', 11.5, 500, 'end', .8)
podpis(S, 0, 54, ['tętnica', 'okrężnicy', 'esowatej'], None, (160, 47.3))
podpis(S, 1, 52, ['tętnica', 'krezkowa dolna'], None, (187.6, 47.6))
podpis(S, 1, 107, 'odbytnica', None, (212, 126))
podpis(S, 1, 158, ['tętnica', 'biodrowa', 'wewnętrzna'], None, (278, 172))
podpis(S, 0, 198, ['tętnica', 'sromowa', 'wewnętrzna'], None, (100, 214))
podpis(S, 0, 274, ['przepona', 'miednicy'], None, (113, 286))
podpis(S, 1, 346, ['guz', 'kulszowy'], None, (292, 380), 1)
podpis(S, 1, 412, ['dół', 'kulszowo-', 'odbytniczy'], None, (263, 437))
podpis(S, 0, 418, ['zwieracz', 'odbytu', 'zewnętrzny'], None, (151, 424))
S.num(168, 104, 1, fill='hi')
for zn in (-1, 1):
    S.num(CX + zn * 59, 253, 2, fill='hi')
    S.num(CX + zn * 64, 337, 3, fill='hi')
S.num(190.5, 161, 4)
y = 512
S.path('M14 %sH366' % (y - 14), stroke='cc', sw=1, sop=.3)
for n, nm, d in ((1, 'tętnica odbytnicza górna', 'nieparzysta, główny dopływ; z krezkowej dolnej'), (2, 'tętnica odbytnicza środkowa', 'parzysta, nad przeponą miednicy; z biodrowej wewnętrznej'),
                 (3, 'tętnica odbytnicza dolna', 'parzysta, dół kulszowo-odbytniczy; ze sromowej wewnętrznej')):
    y += 5
    S.num(21.6, y, n, fill='hi', r=8)
    S.text(38, y + 4.4, [(nm, 13, 700), (d, 11.5, 500, .85)], size=13)
    y += 29
y += 5
S.num(21.6, y, 4, r=8)
S.text(38, y + 4.4, [('t. krzyżowa pośrodkowa', 12.5, 650), ('gałązki do tylnej ściany', 11.5, 500, .85)], size=12.5)
poswiata(S, 199, y + 2, 14, 14, op=1)
S.text(215, y + 4.4, [('zespolenia', 12.5, 650), ('1, 2, 3 i t. okrężnicy esowatej', 11.5, 500, .85)], size=12.5)
S.h = y + 30
zap3(S)
