# Podstawa mózgowia od dołu. Zakręty: połowa lewa rysunku, piksele kadru 1400 × 1700 (158 mm, oś x = 694), druga połowa odbita i lekko poruszona.
# Pień: piksele kadru 1600 × 1700 (75 mm, oś x = 787). Sprawdzane z naszym atlasem.
from _wspolne import *

CZOLO = [(692, 620), (690, 470), (688, 250), (687, 130), (679, 98), (662, 82), (628, 74), (576, 80), (528, 94), (498, 110), (482, 126), (450, 129), (408, 146), (354, 186), (328, 230), (302, 252), (278, 296), (272, 322),
         (244, 354), (226, 394), (221, 432), (206, 482), (199, 520), (200, 545), (214, 590), (330, 640), (480, 640), (600, 640)]
SKRON = [(523, 592), (516, 545), (498, 502), (478, 475), (450, 455), (420, 444), (388, 440), (345, 444), (300, 462), (262, 494), (230, 526), (204, 560), (187, 590), (181, 617), (163, 645), (140, 700), (121, 765), (106, 820), (97, 862), (94, 950),
         (90, 1002), (92, 1060), (101, 1128), (114, 1170), (130, 1202), (141, 1236), (166, 1286), (192, 1322), (211, 1338), (220, 1364), (229, 1388), (246, 1420), (270, 1455), (300, 1486), (340, 1520), (376, 1543), (395, 1572), (430, 1600),
         (470, 1620), (510, 1641), (552, 1655), (604, 1661), (636, 1650), (658, 1618), (679, 1588), (689, 1550), (691, 1450), (690, 1200), (640, 1000), (560, 900), (516, 860), (536, 830), (546, 790), (560, 753), (584, 730), (592, 704), (585, 676), (562, 640), (538, 612)]
BR_CZ = [([(636, 215), (632, 275), (627, 340), (621, 405), (608, 470), (592, 530), (580, 566)], 7),
         ([(376, 296), (386, 346), (412, 350), (440, 362), (461, 388), (474, 420), (492, 452)], 9), ([(386, 346), (364, 380), (340, 420), (316, 450)], 7),
         ([(482, 250), (474, 290), (452, 324), (440, 360)], 7), ([(432, 176), (434, 216), (446, 250)], 5), ([(566, 180), (560, 214), (534, 236)], 4.5), ([(520, 126), (566, 110), (612, 108)], 4),
         ([(246, 404), (262, 444), (270, 486)], 5), ([(276, 320), (300, 336)], 4), ([(200, 538), (224, 534)], 5), ([(536, 330), (552, 380), (548, 440)], 4), ([(330, 232), (352, 252)], 4), ([(400, 420), (430, 412), (458, 424)], 3), ([(520, 470), (540, 500), (536, 545)], 4), ([(420, 250), (400, 270), (396, 296)], 4), ([(596, 190), (600, 240), (590, 290)], 4), ([(300, 410), (316, 380), (322, 346)], 3.5)]
BR_SK = [([(424, 532), (404, 562), (380, 574), (358, 602), (300, 624), (262, 655), (236, 690), (207, 724), (198, 766), (182, 788)], 9),
         ([(484, 640), (478, 692), (468, 742), (448, 788), (430, 832), (424, 880), (440, 930)], 8), ([(436, 756), (384, 772), (344, 794), (324, 832), (318, 880), (314, 925), (324, 975), (302, 1020), (280, 1056), (264, 1090)], 9),
         ([(122, 812), (148, 840), (152, 890), (146, 940)], 6), ([(122, 1020), (136, 1072), (140, 1130), (162, 1184)], 5), ([(226, 826), (248, 860), (236, 920), (230, 980)], 5), ([(300, 520), (262, 528), (226, 552)], 4),
         ([(244, 1306), (232, 1348)], 6), ([(600, 1536), (604, 1566), (614, 1608)], 7), ([(470, 1530), (520, 1572), (530, 1620)], 5), ([(330, 1440), (360, 1490), (400, 1520)], 4.5), ([(190, 1190), (200, 1250), (226, 1290)], 5), ([(385, 870), (378, 930), (392, 985)], 4), ([(340, 690), (400, 672), (440, 640)], 5), ([(290, 740), (262, 776), (256, 812)], 5), ([(206, 850), (186, 900), (190, 940)], 4.5), ([(210, 1000), (196, 1050), (206, 1110)], 5), ([(262, 960), (244, 1010)], 4), ([(470, 470), (488, 500), (492, 530)], 4), ([(170, 1260), (196, 1276)], 4), ([(540, 840), (500, 880), (486, 940)], 4), ([(410, 1500), (440, 1530)], 4), ([(640, 1540), (646, 1590)], 4), ([(356, 470), (330, 486), (318, 506)], 4)]
BL_CZ = [[(470, 140), (500, 160), (510, 190)], [(390, 210), (404, 250), (412, 290)], [(300, 290), (312, 330), (308, 370)], [(500, 300), (512, 350), (508, 400)], [(590, 130), (604, 180), (600, 230)], [(560, 470), (556, 520), (540, 560)], [(400, 400), (424, 400), (440, 420)], [(656, 130), (664, 180)]]
BL_SK = [[(330, 500), (380, 490), (420, 484)], [(400, 610), (440, 580), (476, 560)], [(300, 660), (350, 660), (390, 650)], [(170, 740), (180, 700), (206, 662)], [(540, 660), (566, 690), (568, 720)], [(120, 900), (118, 960), (116, 1010)], [(500, 740), (506, 800), (490, 850)], [(260, 1400), (300, 1436), (330, 1466)], [(420, 1560), (460, 1580), (500, 1600)], [(200, 900), (190, 950), (196, 1000)], [(370, 820), (360, 880), (356, 940)]]
MOZDZEK = [(622, 1040), (580, 1060), (540, 1076), (480, 1080), (420, 1076), (340, 1084), (290, 1108), (254, 1140), (234, 1172), (223, 1205), (221, 1250), (229, 1292), (250, 1338), (290, 1386), (332, 1416), (380, 1440), (412, 1462), (460, 1483), (510, 1502), (560, 1513), (600, 1511),
           (636, 1495), (660, 1464), (669, 1430), (664, 1380), (672, 1300), (680, 1200), (660, 1100)]
MIGDAL = [(640, 1120), (590, 1116), (552, 1136), (528, 1172), (521, 1222), (535, 1278), (570, 1320), (610, 1336), (642, 1326), (661, 1292), (668, 1240), (668, 1180)]
KLACZEK = [(556, 1052), (544, 1038), (518, 1034), (470, 1040), (420, 1050), (372, 1070), (388, 1082), (430, 1080), (490, 1090), (540, 1082), (556, 1068)]
OPUSZKA = [(630, 330), (634, 290), (640, 252), (654, 235), (668, 240), (674, 270), (674, 310), (664, 336), (645, 344)]
PASMO_W = [(652, 332), (634, 400), (614, 480), (594, 558)]
TROJKAT = [(601, 540), (606, 556), (620, 580), (640, 596), (656, 596), (650, 603), (626, 602), (604, 588), (590, 584), (566, 590), (530, 606), (534, 596), (562, 578), (580, 562), (584, 540)]
IST_PRZ = [(528, 610), (560, 594), (592, 588), (618, 604), (646, 608), (650, 622), (620, 640), (580, 660), (548, 640)]
PRZYS_L = [(787, 246), (745, 262), (690, 286), (630, 318)]          # lejek, odchylony razem z przysadką na bok
PRZYS = [(655, 272), (610, 262), (545, 276), (500, 312), (484, 356), (500, 398), (548, 422), (610, 416), (656, 388), (680, 344), (676, 300)]
# pień (kadr pnia)
MOST_D = [(787, 500), (760, 482), (715, 462), (655, 456), (590, 468), (530, 498), (480, 545), (437, 612), (402, 690), (370, 780), (342, 860), (304, 930), (284, 1000), (306, 1052), (370, 1074), (440, 1078), (500, 1092), (545, 1086), (600, 1066), (650, 1010), (700, 966), (745, 948), (787, 958)]
RDZ_D = [(787, 940), (700, 950), (600, 1040), (545, 1095), (516, 1160), (506, 1230), (520, 1310), (553, 1390), (586, 1460), (602, 1540), (606, 1640), (787, 1652)]
PIRAM = [(785, 1480), (785, 990), (764, 956), (718, 958), (668, 1000), (628, 1070), (609, 1140), (612, 1210), (630, 1290), (652, 1360), (676, 1430), (716, 1490), (760, 1540)]
OLIWKA = [(603, 1092), (580, 1086), (550, 1108), (531, 1160), (528, 1220), (542, 1288), (574, 1342), (612, 1364), (632, 1336), (618, 1272), (606, 1204), (602, 1140)]
ODNOGA_D = [(752, 500), (728, 440), (704, 388), (676, 345), (640, 312), (590, 285), (520, 280), (440, 320), (390, 380), (370, 450), (395, 560), (450, 620), (530, 530), (640, 480), (720, 480)]
DOL = [(787, 510), (752, 498), (730, 440), (712, 398), (712, 350), (740, 330), (787, 326)]
SUT = (742, 330, 44, 40)
GUZ_D = [(787, 300), (735, 300), (700, 282), (690, 250), (706, 215), (745, 196), (787, 192)]
SKRZ_D = [(787, 92), (752, 88), (722, 98), (694, 118), (678, 150), (690, 180), (722, 196), (756, 190), (787, 186)]
PASMO_WZR = [(712, 156), (640, 184), (560, 220), (480, 270), (400, 345), (340, 440), (305, 540)]
N_WZR = [(736, 124), (694, 74), (652, 16), (622, -40)]


class Podstawa:
    def __init__(s, S, T, k, barwy=None):
        """T: kadr zakrętów → rysunek, k: skala; pień przeliczany do tego samego kadru"""
        s.S, s.T, s.k = S, T, k; s.n = 0
        s.B = dict(kora=('soft', 'musc', .34), bial=('soft', 'musc', .06), mozdzek=('soft4', 'mix', .22), szara=('soft', 'musc', .22), most=('bone', 'musc', .05), guz=('soft', 'cc', .13), przys=('soft', 'musc', .62)); s.B.update(barwy or {})

    def p(s, q):
        """punkt pnia → kadr zakrętów"""
        return (694 + (q[0] - 787) * .415, 642 + (q[1] - 200) * .415)

    def z(s, pts, z=1, pien=False, los=0):
        """połowa: z=1 lewa, z=-1 prawa (odbita, minimalnie inna – żeby nie wyglądała jak stempel)"""
        out = []
        for x, y in pts:
            if pien:
                x, y = s.p((x, y))
            if z < 0:
                x = 1388 - x
                if los:
                    x += los * math.sin(y / 47 + 1.3) + los * .6 * math.sin(x / 31); y += los * math.sin(x / 53 + .4) + los * .5 * math.cos(y / 29)
            out.append(s.T((x, y)))
        return out

    def bryla(s, d, czesc, kontur=1.4, rzut=(1.4, 2), moc=.4, sw=(.34, .22, .85), nm=None):
        S = s.S; pod, bar, op = s.B[czesc]; s.n += 1; nm = nm or 'b%d' % s.n; S.ks(nm, d)
        if rzut:
            S.uz(nm, tr=rzut, fill='cc', fop=.12)
        S.uz(nm, fill='bg'); S.uz(nm, fill=pod); S.uz(nm, fill=bar, fop=op)
        S.uz(nm, fill=S.radgrad(nm + 'g', *sw, [(0, 'bg', .5), (.42, 'bg', .04), (.5, bar, 0), (1, bar, moc)]))
        if kontur:
            S.uz(nm, stroke='cc', sw=kontur)
        return nm

    def w(s, nm):
        s.S.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (s.S.id('c' + nm), s.S.id(nm))); s.S.g('clip-path="url(#%s)"' % s.S.id('c' + nm))

    def plat(s, obr, br, bl, z, los=5, kontur=1.9, grub=1.0, wyp=14):
        S = s.S; d = kr(s.z(obr, z, los=los), True); nm = s.bryla(d, 'kora', kontur=0, moc=.45, sw=(.36, .3, .8)); bar = s.B['kora'][1]
        s.w(nm); S.uz(nm, stroke=bar, sw=wyp, sop=.10); S.uz(nm, stroke=bar, sw=wyp * .55, sop=.13)
        cien_bruzd(S, [(s.z(p, z, los=los), g * s.k * grub) for p, g in br], bar, zasieg=min(1.25, s.k / .2))
        S.path(''.join(pioro(s.z(p, z, los=los), 9 * s.k, .1, .1) for p in bl), fill='bg', fop=.42, stroke='bg', sw=1.6, sop=.16)
        S.eg(); S.uz(nm, stroke='cc', sw=kontur); return nm

    def polkule(s, kontur=1.9, los=5, br=BR_CZ, bl=BL_CZ):
        for z in (1, -1):
            s.plat(CZOLO, br, bl, z, los, kontur)
        S, k = s.S, s.k; S.path(pioro([s.T(q) for q in ((694, 100), (694, 300), (694, 500), (694, 625))], 7 * k + .6, .9, .5), fill='cc', fop=.9)

    def wech(s, z, kontur=1.1):
        S, k = s.S, s.k
        g = s.z(IST_PRZ, z); d = kr(g, True); S.path(d, fill='soft'); S.path(d, fill='musc', fop=.2); S.path(d, stroke='cc', sw=.7, sop=.4)
        s.otworki(Polygon(g).buffer(-.6 - 2 * k), 22 if k < .5 else 34, max(.45, 1.5 * k), 5 + z)
        c = cr_pts(s.z(PASMO_W + [(592, 572)], z), 12); t, *_ = vtube(c, lambda q, u: (25 - 7 * u) * k, 1.2); t = unary_union([t, Polygon(cr_pts(s.z(TROJKAT, z), 8, True)).buffer(0)]).buffer(1.5 * k).buffer(-1.5 * k)
        nm = s.bryla(gd(t, .05), 'bial', kontur=0, rzut=(1, 1.6), moc=.35, sw=(.5, .1, 1)); s.w(nm)
        S.path(kr(offset_poly(c, 5 * k)[::6]), stroke='bg', sw=max(.8, 5 * k), sop=.9)
        S.path(''.join(kr(offset_poly(c, v * k)[3::6]) for v in ((-6, -3, 2, 8) if k > .5 else (-5,))), stroke='musc', sw=.7, sop=.5)
        for q in ([(592, 560), (572, 580), (534, 602)], [(600, 560), (618, 590), (650, 600)], [(596, 560), (598, 574), (604, 584)]):
            S.path(pioro(s.z(q, z), max(.5, 3 * k), .6, .2), fill='musc', fop=.5)
        S.eg(); S.uz(nm, stroke='cc', sw=kontur)
        s.bryla(kr(s.z(OPUSZKA, z), True), 'szara', kontur=kontur * 1.1, rzut=(1, 1.5), moc=.55)

    def otworki(s, g, n, r, seed):
        """otworki dla naczyń: małe, nierówne, równomiernie rozsiane, z jasnym brzegiem od dołu"""
        S = s.S; rnd = random.Random(seed); L = []; x0, y0, x1, y1 = g.bounds
        for _ in range(n * 60):
            if len(L) >= n: break
            x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
            if g.contains(Point(x, y)) and all(math.hypot(x - a, y - b) > r * 3.1 for a, b, _ in L): L.append((x, y, r * rnd.uniform(.55, 1.15)))
        el = lambda x, y, q: 'M%s %sa%s %s 0 1 0 %s 0a%s %s 0 1 0 -%s 0' % (f(x - q), f(y), f(q), f(q * .8), f(2 * q), f(q), f(q * .8), f(2 * q))
        if r > .9:
            S.path(''.join(el(x + .35, y + .5, q * 1.15) for x, y, q in L), fill='bg', fop=.55)
        S.path(''.join(el(*q) for q in L), fill='cc', fop=.72)

    def skronie(s, kontur=1.9, los=5, br=BR_SK, bl=BL_SK, wyp=14):
        for z in (1, -1):
            s.plat(SKRON, br, bl, z, los, kontur, wyp=wyp)

    def mozdzek(s, kontur=1.6):
        S, k = s.S, s.k
        # robak w dolinie – w cieniu
        d = kr([s.T(q) for q in ((640, 1200), (694, 1190), (748, 1200), (744, 1400), (720, 1424), (694, 1418), (668, 1424), (644, 1400))], True); S.path(d, fill='bg'); S.path(d, fill='soft4'); S.path(d, fill='mix', fop=.6); S.path(d, fill='cc', fop=.18)
        S.path(''.join(kr([s.T(q) for q in ((652, y), (694, y + 7), (736, y))]) for y in range(1250, 1420, 15)), stroke='cc', sw=.8, sop=.55)
        for z in (1, -1):
            nm = s.bryla(kr(s.z(MOZDZEK, z), True), 'mozdzek', kontur=0, moc=.55); s.w(nm)
            A = cr_pts([(690, 1400), (640, 1470), (560, 1500), (400, 1448), (275, 1362), (230, 1250), (246, 1165)], 5); B_ = cr_pts([(640, 1345), (606, 1352), (556, 1336), (470, 1268), (400, 1206), (340, 1160), (330, 1100)], 5)
            n = 13; r = random.Random(4); F = []
            for i in range(n):
                a = i / (n - 1); q = [(p[0] + (o[0] - p[0]) * a, p[1] + (o[1] - p[1]) * a) for p, o in zip(A, B_)][::3]
                if i not in (4, 9):                     # co któryś listek krótszy – kora nie jest z linijki
                    u = r.choice([0, 0, 1, 2]); q = q[u:len(q) - r.choice([0, 0, 1])]
                F.append((s.z(q, z, los=3), (6.5 if i in (4, 9) else 3.6) * k))
            F += [(s.z(q, z, los=3), 3.4 * k) for q in ([(520, 1230), (440, 1170), (372, 1130), (350, 1098)], [(524, 1196), (460, 1140), (404, 1106), (388, 1086)], [(530, 1160), (480, 1120), (440, 1092)], [(600, 1112), (566, 1102), (520, 1104), (486, 1088)], [(640, 1096), (590, 1084), (550, 1086)])]
            cien_bruzd(S, F, 'mix', .9, .55 * s.k / .2, kpiora=.75, k0=.35, gest=11)
            S.eg(); S.uz(nm, stroke='cc', sw=kontur)
            for nm_, obr, lin in (('k', KLACZEK, [[(x, 1030), (x + 4, 1060), (x, 1094)] for x in range(392, 552, 15)]), ('m', MIGDAL, [[(528 + i * 4, 1180 + i * 17), (580, 1172 + i * 19), (640, 1186 + i * 20), (672, 1180 + i * 20)] for i in range(-2, 8)])):
                nm = s.bryla(kr(s.z(obr, z), True), 'mozdzek', kontur=0, moc=.5); s.w(nm); cien_bruzd(S, [(s.z(q, z), 3.4 * k) for q in lin], 'mix', .8, .5 * s.k / .2, kpiora=.65, k0=.4, gest=6); S.eg(); S.uz(nm, stroke='cc', sw=kontur * .85)

    def ab(s, pts):
        """cały zarys z połowy pnia"""
        return [s.T(s.p(q)) for q in pts + [(1574 - x, y) for x, y in pts[::-1] if abs(x - 787) > 1]]

    def srodek(s, kontur=1.2):
        """odnogi, dół międzykonarowy, ciała suteczkowate, guz popielaty, skrzyżowanie z pasmami i nerwami"""
        S, k = s.S, s.k; kp = k * .415; P_ = lambda q: s.T(s.p(q))
        d = kr(s.ab([(787, 130), (690, 150), (580, 200), (470, 260), (330, 380), (300, 560), (400, 640), (787, 560)]), True); S.path(d, fill='bg'); S.path(d, fill='soft'); S.path(d, fill='musc', fop=.34); S.path(d, fill=S.radgrad('pod', .5, .3, .5, [(0, 'cc', .28), (.5, 'cc', .12), (1, 'cc', .02)]))
        for z in (1, -1):
            nm = s.bryla(kr(s.z(ODNOGA_D, z, True), True), 'bial', kontur=kontur, moc=.5); s.w(nm)
            S.path(''.join(kr(s.z([(752 - 44 * i, 510), (700 - 42 * i, 390 - 6 * i), (640 - 44 * i, 290)], z, True)) for i in [v * (1 if k < .5 else .5) for v in range(8 if k < .5 else 16)]), stroke='musc', sw=max(.6, 2 * kp), sop=.5); S.path(pioro(s.z([(640, 500), (600, 400), (540, 310)], z, True), 60 * kp, .1, .1), fill='bg', fop=.3); S.eg()
        d = kr(s.ab(DOL), True); S.path(d, fill='bg'); S.path(d, fill='soft'); S.path(d, fill='musc', fop=.5); S.path(d, fill='cc', fop=.14); S.path(d, stroke='cc', sw=kontur)
        s.otworki(Polygon(s.ab([(787, 505), (757, 492), (730, 440), (708, 392), (700, 372), (787, 372)])).buffer(-1.2), 24 if k < .5 else 44, max(.45, 3.4 * kp), 6)
        s.bryla(kr(s.ab(GUZ_D), True), 'guz', kontur=kontur, moc=.6, rzut=None, nm='guz')
        x, y, a, b = SUT
        for z in (1, -1):
            (cx, cy), = s.z([(x, y)], z, True); s.bryla(gd(affinity.scale(Point(cx, cy).buffer(1, 24), a * kp, b * kp), .03), 'bial', kontur=kontur, moc=.55, rzut=(.8, 1.3))
        for z in (1, -1):
            s.sznur(s.z(PASMO_WZR, z, True), 58 * kp, 72 * kp, kontur)

    def sznur(s, pts, a, b, kontur, koniec=False):
        S = s.S; c = cr_pts(pts, 12); t, *_ = vtube(c, lambda q, u: a + (b - a) * u, max(1, a * .2)); d = gd(t)
        S.path(d, fill='cc', fop=.13, attrs='transform="translate(1.1 1.8)"'); S.path(d, fill='bg'); S.path(d, fill='soft'); S.path(d, fill='musc', fop=.08); S.path(d, stroke='cc', sw=kontur)
        z = 1 if offset_poly(c, 1)[6][1] < c[6][1] else -1
        S.path(kr(offset_poly(c, z * a * .2)[2:-2:6]), stroke='bg', sw=a * .18, sop=.75)
        S.path(kr(offset_poly(c, -z * a * .36)[2:-2:6]), stroke='musc', sw=a * .22, sop=.22); S.path(kr(offset_poly(c, -z * a * .26)[2:-2:6]), stroke='musc', sw=a * .42, sop=.16)
        if a > 9:
            S.path(''.join(kr(offset_poly(c, a * v)[3:-3:8]) for v in (-.38, -.12, .04, .34)), stroke='musc', sw=.7, sop=.45)
        if koniec:
            (x0, y0), (x1, y1) = c[-4], c[-1]; S.ellipse(x1, y1, b * .26, b * .5, fill='bg', stroke='cc', sw=kontur, rot=math.degrees(math.atan2(y1 - y0, x1 - x0))); S.ellipse(x1, y1, b * .15, b * .33, fill='soft3', rot=math.degrees(math.atan2(y1 - y0, x1 - x0)))

    def skrzyzowanie(s, kontur=1.2):
        S = s.S; kp = s.k * .415
        for z in (1, -1):
            s.sznur(s.z(N_WZR, z, True), 62 * kp, 66 * kp, kontur, True)
        nm = s.bryla(kr(s.ab(SKRZ_D), True), 'bial', kontur=0, moc=.4, rzut=(.8, 1.4)); s.w(nm)
        L_ = ''.join(kr([s.T(s.p((787 + z * (-90 + 9 * i), 205))), s.T(s.p((787 + z * (-20 + 4 * i), 145))), s.T(s.p((787 + z * (62 + 7 * i), 70)))]) for i in range(5) for z in (1, -1))
        S.path(L_, stroke='musc', sw=max(.4, 3 * kp), sop=.28); S.eg(); S.uz(nm, stroke='cc', sw=kontur)

    def przysadka(s, kontur=1.6):
        """gruczoł na lejku, odchylony na bok, żeby nie zasłaniał tego, co leży za nim"""
        S = s.S; kp = s.k * .415; c = cr_pts(s.z(PRZYS_L, 1, True), 12); t, *_ = vtube(c, lambda q, u: (30 + 74 * max(0, 1 - u * 1.9) ** 1.7) * kp, 1)
        g = Polygon(cr_pts(s.z(PRZYS, 1, True), 8, True)).buffer(0)
        S.path(gd(g), fill='cc', fop=.16, attrs='transform="translate(2.4 3.6)"')
        S.path(gd(t, .05), fill='cc', fop=.15, attrs='transform="translate(1.4 2.6)"'); gz = Polygon(cr_pts(s.ab(GUZ_D), 8, True)).buffer(0); u_ = unary_union([gz, t]).buffer(2.5).buffer(-2.5)
        nm = s.bryla(gd(u_, .05), 'guz', kontur=kontur, rzut=None, moc=.28, sw=(.72, .2, .9)); s.w(nm)
        S.path(''.join(kr(s.z(q, 1, True)) for q in ([(806, 232), (752, 250), (700, 276), (640, 306)], [(800, 262), (752, 274), (704, 296), (650, 326)], [(820, 214), (770, 224), (724, 240)], [(840, 270), (800, 284), (760, 290)])), stroke='cc', sw=.8, sop=.28)
        S.path(pioro(s.z([(770, 238), (720, 258), (660, 290)], 1, True), 10 * kp, .2, .2), fill='bg', fop=.6); S.eg()
        x, y, a_, b_ = SUT          # ciała suteczkowate leżą bliżej widza niż guz
        for q in (1, -1):
            (cx, cy), = s.z([(x, y)], q, True); s.bryla(gd(affinity.scale(Point(cx, cy).buffer(1, 24), a_ * kp, b_ * kp), .03), 'bial', kontur=kontur, moc=.55, rzut=(.8, 1.3))
        nm = s.bryla(gd(g, .05), 'przys', kontur=0, rzut=None, moc=.75); s.w(nm)
        S.path(kr(s.z([(646, 262), (626, 300), (634, 350), (664, 396)], 1, True)), stroke='cc', sw=1.1, sop=.5); S.path(kr(s.z([(638, 262), (618, 300), (626, 350), (656, 396)], 1, True)), stroke='bg', sw=1.2, sop=.4)      # granica płatów
        zraziki(S, Polygon(s.z([(636, 276), (560, 284), (510, 320), (500, 360), (520, 396), (570, 412), (630, 396), (616, 340)], 1, True)).buffer(0), 30, 3.4, 'art', .35, sw=.8); kropki(S, Polygon(s.z([(640, 276), (560, 284), (510, 320), (500, 360), (520, 396), (570, 412), (634, 396), (620, 340)], 1, True)).buffer(0), 60, .5, 'art', .5)
        S.path(pioro(s.z([(514, 330), (540, 298), (584, 286)], 1, True), 12 * kp, .1, .1), fill='bg', fop=.55); S.eg(); S.uz(nm, stroke='cc', sw=kontur * 1.1)

    def pien(s, kontur=1.6, rdzen=True):
        S, k = s.S, s.k; kp = k * .415; P_ = lambda q: s.T(s.p(q))
        if rdzen:
            nm = s.bryla(kr(s.ab(RDZ_D), True), 'bial', kontur=kontur, moc=.55)
            for z in (1, -1):
                s.bryla(kr(s.z(OLIWKA, z, True), True), 'bial', kontur=kontur * .8, moc=.6, rzut=(.6, 1.2))
            for z in (1, -1):
                nm = s.bryla(kr(s.z(PIRAM, z, True), True), 'bial', kontur=kontur * .75, moc=.5, rzut=(.8, .8)); s.w(nm)
                S.path(''.join(kr(s.z([(772 - 18 * i, 950), (768 - 17 * i, 1200), (778 - 9 * i, 1520)], z, True)) for i in range(8)), stroke='musc', sw=.6, sop=.45); S.eg()
            # skrzyżowanie piramid: krótkie ukośne pasma w szczelinie
            for i in range(4):
                y = 1400 + 30 * i; z = 1 if i % 2 else -1
                S.path(pioro([P_((787 - z * 30, y - 16)), P_((787, y)), P_((787 + z * 30, y + 18))], 12 * kp + .5, .3, .3), fill='soft', stroke='cc', sw=.6)
            S.path(pioro([P_((787, 965)), P_((787, 1100)), P_((787, 1385))], 10 * kp + .6, .8, .5), fill='cc'); S.path(pioro([P_((787, 1525)), P_((787, 1650))], 8 * kp + .5, .5, .9), fill='cc')
            x0, y0 = P_((607, 1640)); x1, y1 = P_((967, 1640)); rx = (x1 - x0) / 2
            # przecięty koniec: przekrój rdzenia
            S.ellipse((x0 + x1) / 2, y0 + .5, rx, rx * .36, fill='bg', stroke='cc', sw=kontur * .9); S.ellipse((x0 + x1) / 2, y0 + .5, rx * .9, rx * .28, fill='soft'); cx = (x0 + x1) / 2
            for z in (1, -1):
                S.path(kr([(cx, y0 + .2), (cx + z * rx * .2, y0 - rx * .12), (cx + z * rx * .44, y0 - rx * .15), (cx + z * rx * .5, y0), (cx + z * rx * .3, y0 + rx * .06), (cx + z * rx * .42, y0 + rx * .2), (cx + z * rx * .28, y0 + rx * .16), (cx + z * rx * .1, y0 + rx * .05)], True), fill='mix', fop=.65)
        nm = s.bryla(kr(s.ab(MOST_D), True), 'most', kontur=0, moc=.55, rzut=(1.4, 2.2)); s.w(nm); L_ = []
        for i in range(12):
            u = i / 11; ys = 440 + 530 * u
            L_.append([P_((330, 900 + 150 * u + 10)), P_((430, 660 + 360 * u)), P_((570, ys + 46 - 40 * abs(u - .5))), P_((700, ys)), P_((787, ys + 6)), P_((874, ys)), P_((1004, ys + 46 - 40 * abs(u - .5))), P_((1144, 660 + 360 * u)), P_((1244, 900 + 150 * u + 10))])
        S.path(''.join(kr(q) for q in L_), stroke='musc', sw=max(.55, 4 * kp), sop=.34)
        # wyniosłości piramidowe: dwa podłużne wały po bokach bruzdy
        for z in (1, -1) if rdzen else ():
            S.path(pioro(s.z([(722, 480), (706, 620), (706, 780), (726, 940)], z, True), 74 * kp, .12, .5), fill='bg', fop=.38); S.path(pioro(s.z([(650, 480), (626, 640), (630, 800), (664, 960)], z, True), 30 * kp, .06, .2), fill='musc', fop=.30)
        c = [P_((787, y)) for y in (498, 620, 760, 950)]; S.path(pioro([(x - .9, y) for x, y in c], 40 * kp, .5, .6), fill='musc', fop=.38); S.path(pioro(c, 10 * kp + .5, .6, .8), fill='cc', fop=.85); S.path(pioro([(x + 1.3, y) for x, y in c], 10 * kp, .4, .4), fill='bg', fop=.8)
        for z in (1, -1):        # przejście mostu w konar środkowy móżdżku
            S.path(pioro(s.z([(452, 590), (418, 720), (408, 880), (430, 1070)], z, True), 9 * kp + .4, .3, .3), fill='cc', fop=.5); S.path(pioro(s.z([(428, 640), (396, 740), (388, 880), (404, 1060)], z, True), 46 * kp, .2, .2), fill='musc', fop=.28)
        S.eg(); S.uz(nm, stroke='cc', sw=kontur)
        # otwór ślepy – zagłębienie na granicy z rdzeniem przedłużonym
        if rdzen:
            S.path(kr([P_(q) for q in ((764, 952), (787, 946), (810, 952), (794, 984), (787, 992), (780, 984))], True), fill='cc', fop=.85)
