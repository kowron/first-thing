from _P2_wspolne import *
FINAL = 'final' in sys.argv
NAP = 'bez' not in sys.argv
S = Rys('otrzewna-polozenie', 640, 'Położenie narządów względem otrzewnej: wewnątrzotrzewnowe, pierwotnie zewnątrzotrzewnowe i wtórnie zewnątrzotrzewnowe; przekroje poprzeczne')


def okno(x, y, w, h, r=12):
    return box(x + r, y + r, x + w - r, y + h - r).buffer(r)


def jama_i_otrzewna(name, OK, SOL, gora=None):
    """wypełnia jamę otrzewnej, zwraca (jama, linia otrzewnej bez krawędzi okna)"""
    J = OK.difference(SOL).buffer(-.9).buffer(.9)
    if hasattr(J, 'geoms'):
        J = unary_union([q for q in J.geoms if q.area > 25])
    S.ks(name, gd(J, .12))
    S.uz(name, fill='bg')
    S.uz(name, fill='teal', fop=.15)
    L = J.boundary.intersection(OK.buffer(-1.1))
    S.wyt(name)
    for w_, o in ((9, .05), (5, .07)):
        S.path(gd(L), stroke='cc', sw=w_, sop=o, attrs='transform="translate(1.6 2.2)"')
    S.eg()
    return J, L


def linia_otrzewnej(L):
    from shapely.ops import linemerge
    if L.geom_type != 'LineString':
        L = linemerge([q for q in L.geoms if q.geom_type == 'LineString'])
    d = gd(L, .12)
    S.path(d, stroke='bg', sw=4, sop=.55)
    S.path(d, stroke='teal', sw=2.5)


def miesien(name, g, kat, seed=1, odstep=3.4):
    bryla(S, name, g, baza='musc', ton='cc', t0=0, t1=.1, glebia=6, kontur=1.2, konturop=.75, rzut=None, blask=.28, ciemny=.05, lekka=True)
    kreski(S, g.buffer(-2.4), kat, odstep, .7, 'bg', .5, 1, seed)


# =====================================================================================
#  1 + 2: jeden przekrój poprzeczny – pętla jelita na krezce i nerka za otrzewną
# =====================================================================================
OY = 62
OK1 = okno(6, OY, 368, 186)
pun = lambda P_: [(x, y + OY) for x, y in P_]
S.ks('ok1', gd(OK1))
S.uz('ok1', fill='soft')
S.uz('ok1', fill='soft3', fop=.6)
# otrzewna ścienna (powierzchnia tylnej ściany)
SC = cr_pts(pun([(-6, 92), (14, 104), (40, 112), (66, 111), (88, 105), (108, 104), (130, 110), (150, 117), (172, 118), (192, 108), (214, 90), (242, 76), (274, 71),
                 (304, 76), (328, 88), (345, 95), (358, 88), (364, 66), (366, 30), (366, -8)]), 10)
SCW = Polygon(SC + [(400, OY - 8), (400, OY + 260), (-20, OY + 260), (-20, OY + 90)]).buffer(0)
JEJ = nieregularna(104, OY + 44, 32, 29.5, 0, .045, 4, 11)
KRE = Polygon(cr_pts(pun([(74, 114), (86, 106), (93, 96), (95, 82), (93, 66)]), 8) + cr_pts(pun([(115, 66), (113, 82), (115, 96), (122, 105), (136, 115)]), 8)).buffer(0)
SOL1 = unary_union([SCW, KRE, JEJ.buffer(2.3)]).buffer(2.4).buffer(-2.4)

S.wyt('ok1')
# mięśnie i kręgosłup
TRZN = W(pun([(66, 172), (72, 152), (88, 143), (108, 142), (128, 146), (142, 158), (146, 176), (142, 196), (128, 214), (84, 214), (70, 196)]))
PSOL = W(pun([(36, 146), (56, 150), (66, 166), (68, 188), (58, 206), (36, 208), (22, 192), (20, 164)]))
PSOP = W(pun([(156, 148), (176, 146), (190, 160), (192, 184), (180, 204), (158, 208), (148, 192), (147, 166)]))
CZW = W(pun([(196, 176), (230, 178), (270, 180), (306, 174), (326, 160), (344, 158), (346, 178), (318, 200), (270, 208), (226, 206), (196, 198)]))
CZWL = W(pun([(-20, 160), (6, 166), (14, 180), (12, 200), (-20, 204)]))
BOK = Polygon(cr_pts(pun([(368, -10), (371, 40), (370, 76), (362, 104), (353, 124), (350, 142), (356, 158)]), 8) + pun([(372, 170), (400, 170), (400, -10)])).buffer(0)
for n_, g_, k_, s_ in (('psl', PSOL, 68, 2), ('psp', PSOP, 112, 3), ('czw', CZW, -4, 4), ('czl', CZWL, 5, 5), ('bok', BOK, 84, 6)):
    miesien(n_, g_, k_, s_)
bryla(S, 'trzon', TRZN, baza='bone', ton='yel', t0=.02, t1=.24, glebia=8, kontur=1.5, rzut=None, blask=.5, ciemny=.045)
kropki(S, TRZN.buffer(-4), 60, .9, 'yel', .4, seed=5)
# tłuszcz okołonerkowy
NER = W(pun([(237, 106), (252, 97), (276, 93), (300, 98), (316, 112), (319, 130), (308, 147), (285, 156), (260, 154), (240, 145), (229, 133), (238, 126), (243, 119), (240, 112)]))
TL2 = Polygon([q for q in SC if 190 < q[0] < 352] + pun([(346, 122), (330, 152), (300, 168), (260, 172), (222, 168), (200, 150), (192, 128)])).buffer(0).buffer(-3).difference(NER.buffer(3.5))
tluszcz(S, TL2, 5.2, op=.42, seed=3)
# naczynia główne
bryla(S, 'zgd', nieregularna(82, OY + 131, 14.5, 9.5, 6, .04, 3, 2), baza='ven', ton='cc', t0=0, t1=.1, glebia=5, kontur=1.3, rzut=(1, 1.5), blask=.35)
S.eg()
# jama otrzewnej
J1, L1 = jama_i_otrzewna('jam1', OK1, SOL1)
S.wyt('ok1')
# krezka: tłuszcz i naczynia
KRT = KRE.difference(JEJ.buffer(1.5)).union(W(pun([(84, 112), (104, 100), (126, 113), (104, 122)]))).buffer(-2.6)
tluszcz(S, KRT, 3, op=.5, sw=.7, seed=8)
ZYL = [(pun([(94, 115), (98.5, 104), (99.5, 92), (98, 76)]), 3.8, 2.8)]
rysuj_rurki(S, ZYL, 'ven', 1.1)
S.circle(94, OY + 115, 2.6, fill='ven', stroke='cc', sw=1)
S.circle(94, OY + 115, 1.3, fill='bg', fop=.6)
rysuj_rurki(S, [(pun([(110, 126), (108, 112), (106, 98), (107, 84), (110, 75)]), 3.8, 2.6)], 'art', 1.1)
AOR = Point(111, OY + 131).buffer(11)
bryla(S, 'ao', AOR, baza='art', ton='cc', t0=0, t1=.1, glebia=5, kontur=1.4, rzut=(1, 1.5), blask=.35)
wkleslosc(S, 'aow', Point(111, OY + 131).buffer(6.6), dno='art', op=.35, glebia=3, kontur=.8)
wkleslosc(S, 'zgw', nieregularna(82, OY + 131, 11.6, 6.8, 6, .04, 3, 2), dno='ven', op=.35, glebia=3, kontur=.8)
# nerka: kora, piramidy, zatoka
bryla(S, 'ner', NER, baza='musc', ton='art', t0=.05, t1=.45, glebia=9, kontur=1.8, rzut=(1.6, 2.4), blask=.35)
ZAT = W(pun([(230, 133), (240, 126), (252, 118), (268, 116), (284, 121), (290, 129), (282, 137), (264, 139), (248, 138), (238, 138)]))
S.wyt('ner')
for a_, r1, r2 in ((-150, 0, 0), (-112, 0, 0), (-72, 0, 0), (-32, 0, 0), (8, 0, 0), (50, 0, 0), (92, 0, 0), (130, 0, 0)):
    a = math.radians(a_)
    cx, cy = 268, OY + 128
    ux, uy = math.cos(a), math.sin(a)
    b0 = (cx + ux * 17, cy + uy * 8.5)
    b1 = (cx + ux * 39, cy + uy * 22)
    nx, ny = -uy, ux
    wz = 9.5 if abs(ux) < .8 else 7
    q = W([b0, (b1[0] + nx * wz, b1[1] + ny * wz), (b1[0] + ux * 3, b1[1] + uy * 3), (b1[0] - nx * wz, b1[1] - ny * wz)], 6)
    q = q.difference(ZAT)
    S.path(gd(q), fill='art', fop=.5, stroke='cc', sw=.6, sop=.35)
S.eg()
S.path(gd(ZAT), fill='soft3', stroke='cc', sw=1.1)
rysuj_rurki(S, [(pun([(222, 138), (240, 132), (256, 127), (270, 123)]), 4.6, 2.4)], 'ven', 1)
rysuj_rurki(S, [(pun([(220, 146), (238, 137), (254, 132), (274, 132)]), 3.4, 1.8)], 'art', 1)
S.eg()
# jelito
jelito(S, 'jej', JEJ, 4.4, 5.4, 9.6, 12, kontur=1.8, rzut=(1.8, 2.6))
linia_otrzewnej(L1)
S.uz('ok1', stroke='cc', sw=1.4, sop=.5)


# =====================================================================================
#  3: trzy kadry – jak powstaje położenie wtórne
# =====================================================================================
KY, KH = 351, 128
RAMY = [(6, 106), (122, 110), (242, 132)]


def rama(k, bazowa, gz):
    """okno kadru z tylną ścianą: zwraca (okno, przesuniecie, ściana)"""
    x, w = RAMY[k]
    OK = okno(x, KY, w, KH, 11)
    S.ks('ok%d' % (k + 2), gd(OK))
    S.uz('ok%d' % (k + 2), fill='soft')
    S.uz('ok%d' % (k + 2), fill='soft3', fop=.6)
    L_ = lambda P_: [(x + a, KY + b) for a, b in P_]
    sc = cr_pts(L_(bazowa), 10)
    SW_ = Polygon(sc + [(x + w + 20, KY + KH + 20), (x - 20, KY + KH + 20)]).buffer(0)
    S.wyt('ok%d' % (k + 2))
    M = Polygon(offset_poly(sc, 15) + [(x + w + 20, KY + KH + 20), (x - 20, KY + KH + 20)]).buffer(0)
    miesien('ms%d' % k, M, 3, 30 + k, 3.6)
    S.eg()
    return OK, L_, SW_


def okreznica(name, x, y, seed, r=19, rot=0):
    """przekrój okrężnicy: trzy łagodne wypuklenia"""
    P_ = []
    for i in range(60):
        a = 2 * math.pi * i / 60
        q = r * (1 + .055 * math.cos(3 * (a - math.radians(rot))) + .02 * math.cos(5 * a + seed))
        P_.append((x + q * math.cos(a), y + q * math.sin(a) * .96))
    return Polygon(P_)


def krezka_rys(name, KG, tet, zyl, tl):
    """tłuszcz i naczynia między blaszkami"""
    tluszcz(S, tl, 2.8, op=.5, sw=.7, seed=4)
    rysuj_rurki(S, zyl, 'ven', 1, swiatlo=.35)
    rysuj_rurki(S, tet, 'art', 1, swiatlo=.35)
    for L__, kol_ in ((zyl, 'ven'), (tet, 'art')):
        x_, y_ = L__[0][0][0]
        S.circle(x_, y_, 2.5, fill=kol_, stroke='cc', sw=1)
        S.circle(x_, y_, 1.1, fill='bg', fop=.65)


# --- a) jelito na krezce ---
OKa, A_, SWa = rama(0, [(-12, 90), (10, 94), (40, 96), (75, 95), (118, 89)], None)
Ga = okreznica('a', *A_([(56, 34)])[0], 1, 19, -90)
Ka = Polygon(cr_pts(A_([(18, 98), (28, 92), (36, 80), (43, 66), (46, 50)]), 8) + cr_pts(A_([(62, 52), (57, 68), (51, 82), (52, 92), (62, 98)]), 8)).buffer(0)
Ja, La = jama_i_otrzewna('ja', OKa, unary_union([SWa, Ka, Ga.buffer(2.3)]).buffer(2.2).buffer(-2.2))
S.wyt('ok2')
krezka_rys('a', Ka, [(A_([(46, 104), (46.5, 95), (49, 80), (54, 64), (57, 57)]), 3, 1.9)], [(A_([(37, 104), (39, 95), (43, 81), (48, 66), (50, 57)]), 3, 1.9)], Ka.difference(Ga.buffer(2)).buffer(-2.4))
S.eg()
jelito(S, 'ga', Ga, 3.2, 2.6, 13, 5, kontur=1.6)
linia_otrzewnej(La)

# --- b) jelito z krezką kładzie się na ścianie ---
OKb, B_, SWb = rama(1, [(-12, 90), (10, 94), (40, 96), (78, 95), (124, 89)], None)
Gb = okreznica('b', *B_([(80, 70.2)])[0], 2, 19, -35)
Kb = Polygon(cr_pts(B_([(6, 95), (15, 89), (26, 81), (42, 73), (62, 64)]), 8) + cr_pts(B_([(70, 86), (54, 88), (42, 90.4), (34, 92), (28, 93.6), (26, 97)]), 8)).buffer(0)
Jb, Lb = jama_i_otrzewna('jb', OKb, unary_union([SWb, Kb.buffer(.01), Gb.buffer(2.3)]).buffer(.8).buffer(-.8))
S.wyt('ok3')
krezka_rys('b', Kb, [(B_([(23, 105), (25, 97), (32, 88), (48, 80), (62, 75)]), 3, 1.9)], [(B_([(13.5, 104), (18, 95), (28, 85), (44, 76), (62, 69)]), 3, 1.9)], Kb.difference(Gb.buffer(2)).buffer(-2.4))
S.eg()
jelito(S, 'gb', Gb, 3.2, 2.6, 13, 6, kontur=1.6)
linia_otrzewnej(Lb)

# --- c) blaszki sklejone ---
OKc, C_, SWc = rama(2, [(-12, 90), (10, 94), (40, 96), (86, 95), (146, 88)], None)
Gc = okreznica('c', *C_([(88, 75.5)])[0], 3, 19.5, -30)
Kc = Polygon(cr_pts(C_([(2, 95), (14, 88), (28, 82), (46, 78), (72, 70)]), 8) + C_([(100, 97), (100, 110), (2, 110)])).buffer(0)
bk = Polygon(cr_pts(C_([(96, 66), (108, 78), (114, 88), (126, 95)]), 8) + C_([(126, 110), (80, 110)])).buffer(0)
Jc, Lc = jama_i_otrzewna('jc', OKc, unary_union([SWc, Kc, bk, Gc.buffer(2.3)]).buffer(2.2).buffer(-2.2))
S.wyt('ok4')
zro = C_([(10, 94.5), (40, 97), (66, 97.4), (90, 98), (112, 95)])
krezka_rys('c', Kc, [(C_([(23, 106), (25.5, 99), (33, 91.6), (50, 86.8), (70, 80)]), 3, 1.9)], [(C_([(13.5, 105), (18, 97.5), (29, 87.6), (47, 82), (71, 74)]), 3, 1.9)],
           Polygon(cr_pts(C_([(8, 92), (28, 82), (46, 78), (72, 70)]), 8) + cr_pts(C_(( [(112, 95), (90, 98), (66, 97.4), (40, 97), (10, 94.5)])), 8)).buffer(0).difference(Gc.buffer(2)).buffer(-1.6))
S.path(linia(zro), stroke='bg', sw=3.4, sop=.8)
S.path(linia(zro), stroke='teal', sw=2, dash='.1 4.2')
S.eg()
jelito(S, 'gc', Gc, 3.2, 2.6, 13, 7, kontur=1.6)
linia_otrzewnej(Lc)
for k in (2, 3, 4):
    S.uz('ok%d' % k, stroke='cc', sw=1.4, sop=.5)

if not NAP:
    S.zap(FINAL)
    sys.exit()

# =====================================================================================
#  małe okna: okrężnica a dwunastnica i trzustka
# =====================================================================================
MY = 521
for k, (dy, gl) in enumerate(((0, 0), (46, 1))):
    x0, y0 = 6, MY + dy
    OKm = okno(x0, y0, 68, 40, 8)
    nm = 'm%d' % k
    S.ks(nm, gd(OKm))
    S.uz(nm, fill='soft')
    S.uz(nm, fill='soft3', fop=.6)
    S.wyt(nm)
    sc = cr_pts([(x0 - 6, y0 + 23), (x0 + 16, y0 + 25), (x0 + 50, y0 + 25), (x0 + 74, y0 + 22)], 8)
    SWm = Polygon(sc + [(x0 + 80, y0 + 60), (x0 - 8, y0 + 60)]).buffer(0)
    miesien('mm%d' % k, box(x0 - 4, y0 + 33.5, x0 + 80, y0 + 60), 1, 60 + k, 3)
    Gm = okreznica('m', x0 + 34, y0 + 20, 3, 11.5, -90) if not gl else nieregularna(x0 + 34, y0 + 25.5, 12.5, 9.5, 0, .03, 3, 4)
    pok = Gm.buffer(2.2) if not gl else Gm.buffer(2.2).intersection(box(0, 0, 380, y0 + 24))
    S.eg()
    Jm, Lm = jama_i_otrzewna('jm%d' % k, OKm, unary_union([SWm, pok]).buffer(5 if gl else 2.4).buffer(-5 if gl else -2.4))
    jelito(S, 'gm%d' % k, Gm, 2.4, 1.9 if not gl else 1.6, 9 if not gl else 5, 8, kontur=1.4)
    linia_otrzewnej(Lm)
    S.uz(nm, stroke='cc', sw=1.2, sop=.5)

# =====================================================================================
#  podpisy
# =====================================================================================
S.text(190, 16, 'przekroje poprzeczne: przód u góry, tył u dołu', 11.5, 500, 'middle', .8)
S.text(100, 52, 'wewnątrzotrzewnowe', 14, 700, 'middle')
S.text(290, 36, ['pierwotnie', 'zewnątrzotrzewnowe'], 14, 700, 'middle', lh=16)
pieczatka(S, 178, OY + 20, 'krezka jest')
pieczatka(S, 290, OY + 20, 'krezki nigdy nie było')
S.label(13, OY + 22, ['otrzewna', 'trzewna'])
S.leader([(60, OY + 32), (71.2, OY + 36)])
S.label(13, OY + 80, 'krezka')
S.leader([(55, OY + 76), (92, OY + 100)])
S.label(143, OY + 64, 'naczynia')
S.leader([(140, OY + 60.5), (107.5, OY + 90)])
S.label(143, OY + 86, ['otrzewna', 'ścienna'])
S.leader([(165, OY + 104), (168, OY + 117.6)])
S.label(290, OY + 42, 'otrzewna tylko od przodu', anchor='middle', size=12)
S.leader([(290, OY + 46.5), (290, OY + 72)])
S.label(192, OY + 160, 'nerka')
S.leader([(228, OY + 156), (251, OY + 143)])


def akapit(x, y, t, w, op=.95):
    L__ = lamana(t, w, 11.5, 500)
    S.text(x, y, L__, 11.5, 500, op=op, lh=14)
    return y + 14 * len(L__)


akapit(8, OY + 203, 'żołądek, część górna dwunastnicy, jelito czcze i\u00a0kręte, wyrostek robaczkowy, okrężnica poprzeczna i\u00a0esowata, wątroba, śledziona', 184)
akapit(216, OY + 203, 'nerki, nadnercza, moczowody', 150)

S.text(8, 339, 'wtórnie zewnątrzotrzewnowe', 14, 700)
pieczatka(S, 297, 336, 'krezka była, przyrosła')
gr = S.marker('gr', 'cc', 1.05)
for x in (117, 237):
    for kol_, w_ in (('bg', 6), ('cc', 2.4)):
        S.add('<path d="M%s %sh15" style="stroke:%s;stroke-width:%s%s"/>' % (x - 10, KY + 62, col(kol_), w_, ';marker-end:' + gr if kol_ == 'cc' else ''))
xb = RAMY[1][0]
S.add('<path d="M%s %sQ%s %s %s %s" style="fill:none;stroke:currentColor;stroke-width:1.8;stroke-opacity:.75;marker-end:%s"/>' % (xb + 40, KY + 26, xb + 66, KY + 24, xb + 79, KY + 41, gr))
for k, l_ in enumerate('abc'):
    S.num(RAMY[k][0] + 13, KY + 14, l_, size=12)
xc = RAMY[2][0]
S.label(xc + 26, KY + 18, ['wtórna otrzewna', 'ścienna'], size=12)
S.leader([(xc + 34, KY + 37), (xc + 40, KY + 78.5)])
S.label(xc + 66, KY + 121, 'miejsce zrostu', anchor='middle', size=12)
S.leader([(xc + 66, KY + 111), (xc + 66, KY + 98.5)])
S.text(RAMY[0][0] + 53, KY + KH + 15, ['jelito', 'na krezce'], 11.5, 500, 'middle', lh=14)
S.text(RAMY[1][0] + 55, KY + KH + 15, ['jelito z krezką', 'kładzie się na ścianie'], 11.5, 500, 'middle', lh=14)
S.text(RAMY[2][0] + 66, KY + KH + 15, ['stykające się blaszki', 'sklejone, nabłonek zanikł'], 11.5, 500, 'middle', lh=14)
S.label(84, MY + 17, 'okrężnica wstępująca i zstępująca', 'otrzewna od przodu i z boków')
S.label(84, MY + 63, 'dwunastnica bez części górnej, trzustka', 'otrzewna tylko od przodu')
S.h = MY + 92
S.zap(FINAL)
