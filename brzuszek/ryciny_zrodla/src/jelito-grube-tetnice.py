from _P2_wspolne import *
FINAL = 'final' in sys.argv
NAP = 'bez' not in sys.argv
S = Rys('jelito-grube-tetnice', 660, 'Tętnice jelita grubego od przodu: gałęzie tętnicy krezkowej górnej i dolnej połączone łukami wzdłuż okrężnicy')



def Y(y):
    """ściśnięcie środka, żeby rycina zmieściła się na ekranie telefonu"""
    return y - 6 if y < 140 else (134 + (y - 140) * .84 if y < 300 else y - 31.6)


V = lambda P_: [(x, Y(y)) for x, y in P_]

# ================= JELITO =================
OS_T = V([(97, 352), (91, 336), (89, 305), (88, 262), (88, 215), (89, 170), (90, 138), (97, 116), (114, 106), (134, 110), (156, 118), (182, 121), (208, 115), (234, 101), (258, 81), (275, 61), (287, 47), (296, 41)])
OS_D = V([(285, 44), (294, 40), (302, 46), (303.5, 62), (301, 90), (300, 130), (299, 175), (299, 220), (298, 262), (298, 292), (296, 320), (285, 344), (264, 356), (242, 350), (224, 336), (203, 329), (183, 337), (171, 357), (172, 380),
          (184, 398), (193, 416), (196, 440), (194, 462)])


def ip(t, tab):
    for (a, x), (b, y) in zip(tab, tab[1:]):
        if t <= b:
            u = (t - a) / (b - a)
            u = u * u * (3 - 2 * u)
            return x + (y - x) * u
    return tab[-1][1]


T_ = Okreznica(OS_T, lambda t: ip(t, [(0, 34), (.05, 41), (.12, 39), (.3, 34), (.55, 29), (1, 23)]), lambda t: 1, seed=5, tas=-.05)
D_ = Okreznica(OS_D, lambda t: ip(t, [(0, 22), (.1, 22), (.45, 20.5), (.6, 21), (.82, 21), (.9, 27), (1, 29)]), lambda t: ip(t, [(0, .9), (.36, .75), (.46, .4), (.54, .16), (.8, .1), (.85, 0), (1, 0)]), seed=9, tas=-.05)
KAT = Point(97, Y(349)).buffer(18.5)
GT = T_.g.union(KAT).buffer(2.5).buffer(-2.5)
GD = D_.g.intersection(box(0, 0, 380, Y(458)))
WSZ = GT.union(GD).buffer(1.2).buffer(-1.2)
WSZ = WSZ.union(WSZ.intersection(box(270, 20, 306, 48)).buffer(7).buffer(-7))
s_zp = min(range(len(T_.p)), key=lambda i: math.hypot(T_.p[i][0] - 97, T_.p[i][1] - Y(116)))
s_gr = s_zp + (T_.L - s_zp) * 2 / 3
print('dl T', round(T_.L), 'D', round(D_.L), 'granica', T_.p[int(s_gr)])
JK = pas(V([(100, 318), (118, 322), (134, 332), (147, 347)]), 17, 15)          # koniec jelita krętego
WYR = pas(V([(104, 360), (112, 372), (126, 377), (140, 372)]), 7.5, 6.5, cap=True)

# ================= KREZKI (tło) =================
MT = W(V([(100, 112), (134, 110), (182, 121), (234, 101), (290, 50), (296, 96), (284, 138), (252, 163), (210, 174), (172, 173), (136, 163), (110, 144)]))
MT0 = Polygon(V([(100, 116), (134, 110), (182, 121), (234, 101), (292, 50), (292, 108), (276, 142), (246, 164), (208, 174), (176, 172), (140, 162), (112, 150)])).buffer(6).buffer(-6)
MS = W(V([(294, 300), (272, 292), (246, 288), (226, 292), (212, 308), (202, 344), (196, 380), (193, 412), (172, 380), (171, 357), (183, 337), (203, 329), (224, 336), (242, 350), (264, 356), (285, 344), (296, 320)]))
MS0 = Polygon(V([(292, 296), (272, 296), (246, 288), (226, 290), (212, 306), (200, 344), (193, 412), (172, 380), (171, 357), (183, 337), (203, 329), (224, 336), (242, 350), (264, 356), (285, 344), (296, 320)])).buffer(4).buffer(-4)
for g_ in (MT, MS):
    S.path(gd(g_), fill='soft3', fop=.55, stroke='teal', sw=1, sop=.55)

# ================= NACZYNIA =================
AOR = pas(V([(193, 118), (193, 180), (193, 240), (193, 298)]), 17, 15.5).union(pas(V([(191, 292), (184, 310), (172, 328), (158, 344)]), 10, 8.5)).union(pas(V([(195, 292), (203, 312), (216, 332), (232, 350)]), 10, 8.5))
AOR = gladz(AOR, 1.6)
bryla(S, 'aor', AOR, baza='bg', ton='art', t0=.3, t1=.5, glebia=5, kontur=1.2, konturop=.6, rzut=None, blask=.5, ciemny=.04, lekka=True)

GKG = V([(193, 181), (196, 194), (196.5, 210), (194, 230), (188, 252), (179, 274), (171, 292), (165, 308), (161, 319), (154, 325)])
KIK = [((196, 203), (210, 209)), ((196, 218), (209, 226)), ((193, 236), (203, 245.5)), ((186, 257), (194, 267)), ((177, 278), (185, 288)), ((168, 296), (176, 305))]
ART_G = [(GKG, 7, 3, 1)] + [(V([a, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 1), b]), 3, 2.6) for a, b in KIK]
SR = V([(196, 193), (188, 185), (180, 172), (173, 162)])
ART_G += [(SR, 4.4, 3.8),
          (V([(173, 162), (160, 152), (144, 143), (130, 139), (124, 148), (122.5, 168)]), 3.2, 2.6),      # gałąź prawa -> łuk z okrężniczą prawą
          (V([(173, 162), (188, 156), (206, 151), (226, 140), (245, 126), (258, 110), (270, 99), (277.5, 110), (277, 138)]), 3.2, 2.4)]   # gałąź lewa
PR = V([(194, 226), (178, 221), (158, 219), (141, 217)])
ART_G += [(PR, 4.2, 3.6), (V([(141, 217), (129, 206), (123.5, 186), (122.5, 168)]), 3, 2.4), (V([(141, 217), (129, 228), (123.5, 246), (123, 264)]), 3, 2.4)]
KO = V([(186, 257), (174, 271), (160, 285), (147, 297)])
ART_G += [(KO, 4.6, 4), (V([(147, 297), (133, 293), (125, 280), (123, 264)]), 3, 2.4), (V([(147, 297), (142, 308), (145, 319), (154, 325)]), 2.8, 2.6)]
GKD = V([(199, 256), (207, 268), (213, 286), (215, 303), (211, 320), (205, 337), (200, 354), (197, 374), (194.5, 394), (194, 412)])
OL = V([(207.5, 269), (222, 262), (240, 258), (255, 257)])
ART_D = [(GKD, 5.2, 3.4, 1), (OL, 3.8, 3.4),
         (V([(255, 257), (266, 244), (272, 220), (276, 190), (277, 160), (277, 138)]), 3, 2.4),
         (V([(255, 257), (267, 268), (273, 286), (274, 304), (268, 320), (256, 328), (242, 322), (229, 310)]), 3, 2.2),
         (V([(213.5, 288), (228, 292), (246, 302), (263, 324)]), 2.9, 2.2), (V([(214.6, 304), (222, 305), (229, 310), (242, 322)]), 2.7, 2.2),
         (V([(202, 346), (192, 350), (186, 362), (187, 380), (194.6, 394)]), 2.6, 2.1)]


def galazki(luki, jel, krok, rzad2=(), w=1.7, seed=1, zapas=3.5, maks=26):
    """krótkie gałązki od łuku do ściany jelita; rzad2 – numery przęseł z drugim, mniejszym łukiem"""
    rnd = random.Random(seed)
    out = []
    k = 0
    for L__ in luki:
        c = resample(cr_pts(L__, 12), 1)
        Lc = len(c)
        poprz = None
        x = krok * .5
        while x < Lc - 2:
            p = Point(c[int(x)])
            q = jel.exterior.interpolate(jel.exterior.project(p))
            d = p.distance(q)
            if 2 < d < maks and not jel.contains(p):
                ux, uy = (q.x - p.x) / d, (q.y - p.y) / d
                kon = (q.x + ux * zapas, q.y + uy * zapas)
                m = (p.x + ux * d * .5 - uy * rnd.uniform(-1, 1), p.y + uy * d * .5 + ux * rnd.uniform(-1, 1))
                out.append(([(p.x, p.y), m, kon], w, w * .75))
                if poprz and k in rzad2:
                    a = poprz
                    mx, my = (a[0] + m[0]) / 2, (a[1] + m[1]) / 2
                    out.append(([a, (mx + ux * d * .2, my + uy * d * .2), m], w, w))
                poprz = m
            else:
                poprz = None
            k += 1
            x += krok * rnd.uniform(.85, 1.15)
    return out


PRZ2 = WSZ
GA_G = galazki([ART_G[8][0], ART_G[9][0][::-1], ART_G[11][0], ART_G[12][0][::-1], ART_G[14][0]], WSZ, 12.5, {1, 2, 5, 6, 9, 10, 14, 15, 18, 19}, seed=3)
GA_D = galazki([ART_D[2][0], ART_D[3][0]], WSZ, 12.5, {1, 2, 5, 6, 9, 13, 14, 17}, seed=6) + galazki([ART_D[6][0]], WSZ, 9, (), seed=7) + [(V([(271, 99), (272, 88), (265, 78)]), 1.8, 1.3), (V([(276, 104), (281, 92), (291, 84)]), 1.8, 1.3)]
JKW = JK.union(WSZ)
GA_G += galazki([V([(142, 306), (145, 319), (154, 325), (162, 317)])], JK, 7, (), 1.5, 4)
rysuj_rurki(S, ART_D + GA_D, 'art', 1.1, swiatlo=.45)
rysuj_rurki(S, ART_G + GA_G, 'art', 1.1, swiatlo=.45)
for a, b in KIK:
    x, y = V([b])[0]
    S.circle(x, y, 1.9, fill='art', stroke='cc', sw=.9)
    S.circle(x, y, .8, fill='bg', fop=.8)

# ================= BRYŁA JELITA =================
KRW = W(V([(112, 338), (134, 346), (143, 356), (143, 368), (128, 374), (112, 366), (106, 352)]))
S.path(gd(KRW), fill='soft3', stroke='teal', sw=1)
TW = V([(136, 332), (140, 345), (143, 356), (142, 368)])
rysuj_rurki(S, [(TW, 2, 1.5)], 'art', .9, swiatlo=0)
S.path(gd(WYR), fill='bg')
S.path(gd(WYR), fill='soft')
S.path(gd(WYR), fill='musc', fop=.2, stroke='cc', sw=1.4)
bryla(S, 'jk', JK, ton='musc', t0=.2, t1=.5, glebia=6, kontur=1.6)
kon_jk = Polygon(cr_pts([(147 + 6.4, Y(347) - 3.6), (149, Y(347) + 1.2), (147 - 6.4, Y(347) + 4.4), (145, Y(347) - .8)], 6, True))
S.path(gd(kon_jk), fill='musc', fop=.8, stroke='cc', sw=1.2)
bryla(S, 'kol', WSZ, ton='musc', t0=.12, t1=.42, glebia=11, kontur=1.9, rzut=(1.6, 2.4), rzut_op=.13)
i0 = int(s_gr)
czT = Polygon([T_.pkt(s, .75) for s in range(i0, int(T_.L) + 1, 2)] + [T_.pkt(s, -.75) for s in range(int(T_.L), i0 - 1, -2)]).buffer(0).union(Point(296, Y(41)).buffer(14))
S.wyt('kol')
S.path(gd(czT.union(GD.buffer(3)).difference(GT.difference(czT.buffer(.1)))), fill='mix', fop=.32)
D_.faktura(S, 16, D_.L * .83, tasma=False)
D_.tasma(S, 9, D_.L * .84, kon=.12)
nak = GT.boundary.intersection(GD.buffer(-1.5)).difference(Point(296, Y(41)).buffer(13))
S.path(gd(nak), stroke='cc', sw=5, sop=.12, attrs='transform="translate(1.5 1)"')
S.path(gd(nak), stroke='cc', sw=1.7)
T_.faktura(S, 6, T_.L - 8, tasma=False)
T_.tasma(S, 6, T_.L - 1)
S.eg()
# pas graniczny
pg = Polygon([T_.pkt(s_gr - 3.5, .5), T_.pkt(s_gr - 3.5, -.5), T_.pkt(s_gr + 3.5, -.5), T_.pkt(s_gr + 3.5, .5)]).buffer(1.5).intersection(GT)
S.path(gd(pg), fill='hi', stroke='cc', sw=1.1)
# tętnica do przedniej ściany jelita ślepego i (za jelitem krętym) do wyrostka
rysuj_rurki(S, [(V([(147, 297), (136, 307), (120, 316), (107, 328), (101, 341)]), 2.2, 1.3), (V([(119, 317), (105, 318), (96, 323)]), 1.6, 1.1)], 'art', .9, swiatlo=0)


def przerywana(pts, w=2.4):
    d = linia(pts)
    S.path(d, stroke='bg', sw=w + 1.4, sop=.75, dash='4.2 3.4')
    S.path(d, stroke='art', sw=w, dash='4.2 3.4')


przerywana(V([(145, 301), (141, 312), (137, 322), (136, 334)]), 1.7)
# odbytnicza górna: za odbytnicą
przerywana(V([(204, 337), (202, 346)]), 2.6)
przerywana(V([(194.6, 396), (195, 412), (196, 422)]), 2.8)
przerywana(V([(196, 422), (189, 430), (186, 442), (187, 452)]), 2.3)
przerywana(V([(196, 422), (203, 430), (206.5, 442), (206, 452)]), 2.3)
zan = S.lingrad('zan', 0, Y(438), 0, Y(460), [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse')
S.path('M170 %sh50v26h-50Z' % f(Y(438)), fill=zan)

# ================= RAMKA: tętnica krętniczo-okrężnicza =================
FY, FH = 455, 183
RM = box(6 + 12, FY + 12, 374 - 12, FY + FH - 12).buffer(12)
S.ks('ram', gd(RM))
S.uz('ram', fill='soft3', fop=.35)
S.wyt('ram')
Q = lambda P_: [(x - 9, FY + y) for x, y in P_]
KS2 = Okreznica(Q([(66, 140), (62, 118), (60, 90), (60, 60), (61, 30), (62, 0), (62, -30)]), lambda t: ip(t, [(0, 58), (.15, 74), (.4, 70), (1, 62)]), lambda t: .9, seed=21, lam=.62, amp=.12, tas=-.16)
K2 = KS2.g.union(Point(58, FY + 128).buffer(31)).buffer(3).buffer(-3)
J2 = pas(Q([(78, 84), (108, 88), (138, 98), (170, 114), (204, 128)]), 27, 25)
W2 = pas(Q([(84, 142), (98, 155), (120, 160), (146, 156), (164, 158)]), 11, 9.5, cap=True)
M2 = W(Q([(100, 100), (128, 108), (160, 124), (172, 138), (166, 154), (140, 156), (112, 158), (94, 144)]))
S.path(gd(M2), fill='bg')
S.path(gd(M2), fill='soft3', fop=.9, stroke='teal', sw=1.3)
PIEN = Q([(214, 44), (196, 50), (174, 55), (152, 62)])
ga_e = Q([(132, 114), (150, 121), (165, 133), (167, 148), (158, 154)])
rysuj_rurki(S, [(ga_e, 3, 2), (Q([(152, 122.5), (142, 134), (136, 150), (136, 158)]), 1.9, 1.4), (Q([(134, 115), (120, 128), (112, 142), (110, 156)]), 1.9, 1.4)], 'art', 1, swiatlo=.35)
bryla(S, 'wy2', W2, ton='musc', t0=.2, t1=.5, glebia=5, kontur=1.5, rzut=(1, 1.5), lekka=True)
ga_b = Q([(152, 62), (160, 76), (178, 88), (198, 97), (222, 104)])
TWB = [(Q([(165, 80), (160, 90), (158, 100)]), 1.9, 1.4), (Q([(180, 89), (177, 98), (175, 107)]), 1.9, 1.4), (Q([(196, 96), (193, 106), (190, 113)]), 1.9, 1.4)]
ga_a = Q([(152, 62), (134, 52), (118, 40), (110, 24), (108, -6)])
TWA = [(Q([(128, 48), (112, 50), (96, 52)]), 1.9, 1.4), (Q([(114, 34), (104, 35), (90, 36)]), 1.9, 1.4)]
rysuj_rurki(S, [(PIEN, 6.4, 5.4), (ga_a, 3.8, 3.2), (ga_b, 3.8, 3)] + TWA + TWB, 'art', 1.2, swiatlo=.45)
bryla(S, 'je2', J2, ton='musc', t0=.2, t1=.5, glebia=8, kontur=1.7, rzut=(1, 1.6))
c2 = nieregularna(195, FY + 128, 4.4, 12.4, 23, .02, 3, 3)
S.path(gd(c2), fill='bg')
S.path(gd(c2), fill='musc', fop=.75, stroke='cc', sw=1.4)
S.path(gd(affinity.scale(c2, .55, .62)), fill='cc', fop=.35)
bryla(S, 'ka2', K2, ton='musc', t0=.12, t1=.42, glebia=13, kontur=1.9, rzut=(1.5, 2))
S.wyt('ka2')
KS2.faktura(S, 24, KS2.L, tasma=False)
KS2.tasma(S, 14, KS2.L, w=.13)
S.eg()
przerywana(Q([(148, 65), (128, 76), (108, 88), (97, 106), (93, 126), (84, 140)]), 2.6)
przerywana(Q([(97, 108), (84, 114), (76, 122)]), 1.8)
przerywana(Q([(146, 68), (138, 82), (134, 98), (131, 113)]), 2.4)
rysuj_rurki(S, [(Q([(152, 62), (128, 66), (104, 70), (84, 82), (72, 102), (68, 122)]), 3.6, 1.8), (Q([(86, 81), (66, 82), (46, 90)]), 2.2, 1.3), (Q([(74, 98), (58, 106), (46, 118)]), 2, 1.2)], 'art', 1.1, swiatlo=.4)
S.eg()
S.uz('ram', stroke='cc', sw=1.3, sop=.45)
if not NAP:
    S.zap(FINAL)
    sys.exit()


# ================= PODPISY =================
def lewy(y, linie, cel, size=12, x=6):
    S.label(x, y, linie, size=size)
    w = max(szer(q, size, 650) for q in linie)
    yy = y + (len(linie) - 1) / 2 * size * 1.2 - size * .34
    S.leader([(x + w + 3, yy), cel])


def prawy(y, linie, cel, size=12, x=374):
    S.label(x, y, linie, anchor='end', size=size)
    w = max(szer(q, size, 650) for q in linie)
    yy = y + (len(linie) - 1) / 2 * size * 1.2 - size * .34
    S.leader([(x - w - 3, yy), cel])


def nr(n, x, y, cx, cy):
    S.leader([(x, Y(y)), (cx, Y(cy))])
    S.num(x, Y(y), n)


yw = lambda y, k=2: Y(y) + 12 * .34 - (k - 1) / 2 * 12 * 1.2
lewy(yw(74), ['zgięcie', 'prawe'], (93, Y(108)))
lewy(yw(222), ['okrężnica', 'wstępująca'], (77, Y(222)))
lewy(yw(348), ['jelito', 'ślepe'], (86, Y(348)))
prawy(yw(42), ['zgięcie', 'lewe'], (305, Y(46)))
prawy(yw(222), ['okrężnica', 'zstępująca'], (304, Y(222)))
prawy(yw(378), ['okrężnica', 'esowata'], (266, Y(357)))
prawy(yw(428, 1), ['odbytnica'], (205, Y(428)))
S.text(158, Y(74), 'okrężnica poprzeczna', 12, 650, 'middle')
S.leader([(158, Y(78)), (161, Y(108))])
# granica obszarów
gx, gy = min((T_.pkt(s_gr, .5), T_.pkt(s_gr, -.5)), key=lambda q: q[1])
pieczatka(S, 176, Y(34), 'prawe 2/3', 'yel')
pieczatka(S, 246, Y(34), 'lewa 1/3', 'mix')
S.path('M212.5 %sL%s %s' % (f(Y(44)), f(gx), f(gy)), stroke='bg', sw=4)
S.path('M212.5 %sL%s %s' % (f(Y(20)), 212.5, f(Y(44))), stroke='cc', sw=1.6)
S.path('M212.5 %sL%s %s' % (f(Y(44)), f(gx), f(gy)), stroke='cc', sw=1.6)
S.text(222, Y(171), 'aorta', 12)
S.leader([(219, Y(166.5)), (199, Y(166.5))])
nr(1, 226, 192, 197, 199)
nr(2, 152, 190, 181.5, 174)
nr(3, 158, 243, 160, 219.5)
nr(4, 150, 266, 165, 280)
nr(5, 151, 391, 142.5, 361)
nr(6, 236, 278, 211.5, 281)
nr(7, 238, 238, 237, 258.5)
nr(8, 254, 284, 241, 299)
nr(9, 230, 383, 197.5, 371)
S.text(8, Y(414), ['widok od przodu,', 'jelito cienkie usunięte,', 'okrężnica poprzeczna', 'lekko uniesiona'], 11.5, 500, op=.8, lh=14)

S.text(8, FY - 8, 'tętnica krętniczo-okrężnicza dzieli się na 5 gałęzi', 13, 700)


def lit(n, x, y, cx, cy):
    S.leader([(x - 9, FY + y), (cx - 9, FY + cy)])
    S.num(x - 9, FY + y, n)


lit('a', 146, 24, 113, 32)
lit('b', 216, 82, 199, 97.3)
lit('c', 36, 60, 88, 78.5)
lit('d', 40, 150, 91, 128)
lit('e', 186, 152, 167, 144)
S.text(122, FY + 177, 'wyrostek robaczkowy', 12, 650, 'middle')
S.leader([(122, FY + 167), (124, FY + 157)])
S.label(212 - 9, FY + 156, ['jelito', 'kręte'], size=12)
S.leader([(214 - 9, FY + 147), (196 - 9, FY + 127)])
yy = FY + 26
for n, t in (('a', 'gałąź okrężnicza'), ('b', 'gałąź jelita krętego'), ('c', 'gałąź przednia jelita ślepego'), ('d', 'gałąź tylna jelita ślepego'), ('e', 'tętnica wyrostka robaczkowego')):
    S.num(243, yy, n)
    L__ = lamana(t, 112, 12, 650)
    S.text(255, yy + 4.2, L__, 12, 650, lh=14)
    yy += 14 * len(L__) + 7.5

y0 = FY + FH + 17
KOL1 = [(1, 'tętnica krezkowa górna'), (2, 't. okrężnicza środkowa'), (3, 't. okrężnicza prawa'), (4, 't. krętniczo-okrężnicza'), (5, 't. wyrostka robaczkowego')]
KOL2 = [(6, 'tętnica krezkowa dolna'), (7, 't. okrężnicza lewa'), (8, 'tt. okrężnicy esowatej (2–3)'), (9, 't. odbytnicza górna')]
for x0, KL, fl in ((10, KOL1, 'soft'), (196, KOL2, 'soft4')):
    y = y0
    for n, t in KL:
        S.num(x0 + 7.6, y, n, fill=fl)
        S.text(x0 + 20, y + 4.3, t, 12.5, 650)
        y += 18.5
S.text(216, y0 + 4 * 18.5 + 4, ['linia przerywana: za jelitem'], 11.5, 500, op=.85)
S.h = y0 + 5 * 18.5 + 3
S.zap(FINAL)
