# przekrój poprzeczny w ramce (przód u góry, strona prawa po lewej); współrzędne miejscowe 0–364 × 0–FH, przesunięcie (8, FY)
FY, FH = 566, 172
fx = lambda L: [(x + 8, y + FY) for x, y in L]
q1 = lambda x, y: (x + 8, y + FY)
rama = Polygon([(8, FY), (372, FY), (372, FY + FH), (8, FY + FH)]).buffer(-10).buffer(10)
W_ = lambda L, n=8: Polygon(cr_pts(fx(L), n, True)).buffer(0)
S.path(geom_g(rama, 14), fill='soft3', fop=.22)
S.add('<g %s>' % S.clip('ram', geom_g(rama, 14)))
ZOL = W_([(118, 58), (124, 44), (142, 34), (170, 30), (200, 31), (226, 37), (243, 49), (246, 63), (236, 76), (212, 84), (182, 86), (152, 83), (129, 74)])
WAT_ = W_([(-14, 20), (24, 17), (56, 20), (74, 32), (80, 47), (77, 62), (70, 76), (58, 90), (34, 103), (-14, 110)])
SLE = W_([(304, 30), (320, 24), (336, 32), (345, 52), (344, 76), (334, 96), (320, 106), (309, 101), (307, 88), (312, 74), (310, 58), (303, 46)])
TYL_ = W_([(-14, 128), (30, 121), (66, 119), (100, 113), (134, 108), (180, 106), (226, 108), (262, 113), (292, 121), (330, 124), (384, 116), (384, 200), (-14, 200)])
TRZ_ = W_([(108, 122), (128, 113), (160, 110), (196, 110), (232, 112), (262, 118), (276, 126), (266, 135), (236, 136), (200, 133), (164, 135), (130, 136), (112, 131)])
# więzadła: pasma tkanki między dwiema blaszkami, rozszerzone przy żołądku
WM = Polygon(cr_pts(fx([(74, 42), (92, 45), (108, 45), (126, 38)]), 8) + cr_pts(fx([(128, 78), (110, 64), (92, 55), (74, 52)]), 8)).buffer(0)
WS = Polygon(cr_pts(fx([(238, 38), (254, 46), (276, 50), (308, 52)]), 8) + cr_pts(fx([(314, 62), (278, 60), (256, 65), (238, 80)]), 8)).buffer(0)
WP = Polygon(cr_pts(fx([(314, 68), (302, 80), (292, 96), (284, 124)]), 8) + cr_pts(fx([(300, 126), (304, 108), (310, 94), (316, 86)]), 8)).buffer(0)
OT = unary_union([ZOL, WAT_, SLE, TYL_, WM, WS, WP]).buffer(3).buffer(-3).buffer(2.4)
JAMA = rama.buffer(6).difference(OT)
S.path(geom_g(JAMA, 5), fill='bg')
S.path(geom_g(JAMA, 5), fill='teal', fop=.13)
# torba sieciowa – szczelina za żołądkiem
TS = JAMA.intersection(Polygon(fx([(84, 58), (120, 74), (250, 74), (300, 60), (300, 128), (84, 124)])))
S.path(geom_g(TS, 5), fill='teal', fop=.2)
# tkanka zaotrzewnowa i pasma więzadeł
S.path(geom_g(TYL_, 8), fill='bg')
S.path(geom_g(TYL_, 8), fill='soft3', fop=.75)
S.path(K.zraz_d(K.zraziki_gruczolu(TYL_.buffer(-3).intersection(rama.buffer(4)).difference(TRZ_.buffer(3)), lambda x, y, r_: r_.uniform(8, 14), 6, .5, 2.4), 6), stroke='yel', sw=.7, sop=.3)
for g in (WM, WS, WP):
    S.path(geom_g(g.buffer(1.6), 5), fill='bg')
    S.path(geom_g(g.buffer(1.6), 5), fill='soft3', fop=.9)


def miazsz(nm, g, baza, cien, sd):
    K.narzad(S, nm, geom_g(g, 7), baza, cien, w=14, r=5, moc=.5, jasno=.4, kontur=1.6, rzut=False)
    K.R.kropki(S, g.buffer(-5).intersection(rama), 40, .7, 'cc', .16, sd)


miazsz('w2', WAT_, (('soft', 1), ('musc', .5)), 'musc', 3)
miazsz('s2', SLE, (('soft4', 1), ('mix', .3)), 'mix', 4)
for x, y, q, k_ in ((30, 48, 3, 'ven'), (22, 76, 2.4, 'mix'), (56, 66, 2.2, 'mix'), (52, 38, 1.8, 'ven')):
    K.R.przekroj_naczynia(S, *q1(x, y), q, k_)
K.gruczol(S, 't2', TRZ_, seed=6, k=.72, kontur=1.6, r=(7, 11), platy=(18, 28), co=1.4, rzut=False)
# żołądek: ściana i światło z fałdami
u2 = S.ksztalt('z2', geom_g(ZOL, 6))
S.use('z2', fill='bg')
S.use('z2', fill='musc', fop=.55)
rnd = random.Random(8)
wn = list(ZOL.buffer(-7.5).exterior.coords)
Lw = arclen(wn)[-1]
m = 26
fal = [point_at(wn, max(1e-6, Lw * i / (2 * m))) for i in range(2 * m)]
cx, cy = q1(182, 58)
fal = [(cx + (x - cx) * (1 - (.10 + rnd.uniform(-.02, .03)) * (i % 2)), cy + (y - cy) * (1 - (.2 + rnd.uniform(-.04, .05)) * (i % 2))) for i, (x, y) in enumerate(fal)]
df = smooth(fal, True)
S.path(df, fill='bg')
S.path(df, fill='soft', stroke='cc', sw=1)
S.add('<g %s>' % S.clip('sw2', df))
S.path(df, stroke='musc', sw=5, sop=.28)
S.path(df, stroke='cc', sw=4, sop=.1, attrs='transform="translate(1.4 2)"')
S.eg()
S.use('z2', stroke='cc', sw=1.7)
# pasma bez otrzewnej (żółte) i przekroje naczyń
for g in (WM, WS):
    pas_ = ZOL.buffer(2.6).difference(ZOL.buffer(-3.4)).intersection(g.buffer(1.5, cap_style=2).union(g))
    S.path(geom_g(pas_, 4), fill='hi', stroke='cc', sw=1)
for x, y, q, k_ in ((108, 50.5, 3.6, 'art'), (113, 60.5, 4.2, 'mix'), (254.5, 51, 3.4, 'art'), (252, 61, 4, 'mix')):
    K.R.przekroj_naczynia(S, *q1(x, y), q, k_)
# otrzewna: jedna ciągła linia
for g in ([OT] if not hasattr(OT, 'geoms') else OT.geoms):
    S.path(geom_g(g, 4.5), stroke='teal', sw=2.2)
S.eg()
S.path(geom_g(rama, 14), stroke='cc', sw=1.3, sop=.45)
