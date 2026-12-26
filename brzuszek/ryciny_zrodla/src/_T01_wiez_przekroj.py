# przekrój poprzeczny w ramce (przód u góry, strona prawa po lewej); współrzędne miejscowe 0–364 × 0–FH, przesunięcie (8, FY)
FY, FH = 570, 160
fx = lambda L: [(x + 8, y + FY) for x, y in L]
q1 = lambda x, y: (x + 8, y + FY)
rama = Polygon([(8, FY), (372, FY), (372, FY + FH), (8, FY + FH)]).buffer(-10).buffer(10)
W_ = lambda L, n=8: Polygon(cr_pts(fx(L), n, True)).buffer(0)
S.path(geom_g(rama, 14), fill='soft3', fop=.22)
S.add('<g %s>' % S.clip('ram', geom_g(rama, 14)))
ZOL = W_([(119, 50), (126, 40), (142, 34), (164, 33), (188, 30), (214, 28), (236, 35), (248, 50), (247, 67), (236, 80), (214, 87), (190, 83), (166, 75), (142, 70), (125, 62)])
WAT_ = W_([(-14, 20), (24, 17), (56, 20), (74, 32), (80, 47), (77, 62), (70, 76), (58, 90), (34, 103), (-14, 110)])
SLE = W_([(304, 30), (320, 24), (336, 32), (345, 52), (344, 76), (334, 96), (320, 106), (309, 101), (307, 88), (312, 74), (310, 58), (303, 46)])
TYL_ = W_([(-14, 128), (30, 121), (66, 119), (100, 113), (134, 108), (180, 106), (226, 108), (262, 113), (292, 121), (330, 124), (384, 116), (384, 200), (-14, 200)])
TRZ_ = W_([(108, 122), (128, 113), (160, 110), (196, 110), (232, 112), (262, 118), (276, 126), (266, 135), (236, 136), (200, 133), (164, 135), (130, 136), (112, 131)])
# więzadła: pasma tkanki między dwiema blaszkami, rozszerzone przy żołądku
WM = Polygon(cr_pts(fx([(74, 40), (92, 42), (108, 41), (127, 34)]), 8) + cr_pts(fx([(128, 70), (110, 59), (92, 52), (74, 50)]), 8)).buffer(0)
WS = Polygon(cr_pts(fx([(242, 34), (256, 44), (278, 49), (308, 52)]), 8) + cr_pts(fx([(314, 62), (280, 61), (260, 68), (242, 83)]), 8)).buffer(0)
WP = Polygon(cr_pts(fx([(314, 68), (302, 80), (292, 96), (284, 124)]), 8) + cr_pts(fx([(300, 126), (304, 108), (310, 94), (316, 86)]), 8)).buffer(0)
OT = unary_union([ZOL, WAT_, SLE, TYL_, WM, WS, WP]).buffer(3).buffer(-3).buffer(2.4)
JAMA = rama.buffer(6).difference(OT)
dj = geom_g(JAMA, 8)
S.path(dj, fill='bg')
S.path(dj, fill='teal', fop=.13)
# torba sieciowa – szczelina za żołądkiem
TS = next(g for g in (JAMA.geoms if hasattr(JAMA, 'geoms') else [JAMA]) if g.contains(Point(*q1(190, 98))))
S.path(geom_g(TS, 8), fill='teal', fop=.2)
# tkanka zaotrzewnowa i pasma więzadeł
S.path(geom_g(TYL_, 8), fill='bg')
S.path(geom_g(TYL_, 8), fill='soft3', fop=.75)
S.path(K.zraz_d(K.zraziki_gruczolu(TYL_.buffer(-3).intersection(rama.buffer(4)).difference(TRZ_.buffer(3)), lambda x, y, r_: r_.uniform(12, 20), 6, .5, 3.4), 9), stroke='yel', sw=.7, sop=.3)
for g in (WM, WS, WP):
    S.path(geom_g(g.buffer(1.6), 7), fill='bg')
    S.path(geom_g(g.buffer(1.6), 7), fill='soft3', fop=.9)


def miazsz(nm, g, baza, cien, sd):
    K.narzad(S, nm, geom_g(g, 7), baza, cien, w=14, r=5, moc=.5, jasno=.4, kontur=1.6, rzut=False)
    K.R.kropki(S, g.buffer(-5).intersection(rama), 40, .7, 'cc', .16, sd)


miazsz('w2', WAT_, (('soft', 1), ('musc', .5)), 'musc', 3)
miazsz('s2', SLE, (('soft4', 1), ('mix', .3)), 'mix', 4)
for x, y, q, k_ in ((30, 40, 3, 'ven'), (24, 84, 2.4, 'mix'), (48, 80, 2.2, 'mix'), (56, 36, 1.8, 'ven')):
    K.R.przekroj_naczynia(S, *q1(x, y), q, k_)
K.gruczol(S, 't2', TRZ_, seed=6, k=.72, kontur=1.6, r=(7, 11), platy=(18, 28), co=1.4, rzut=False)
# żołądek: ściana i światło z fałdami
u2 = S.ksztalt('z2', geom_g(ZOL, 6))
S.use('z2', fill='bg')
S.use('z2', fill='musc', fop=.55)
# światło: nieregularne, z kilkoma grubymi fałdami
wn = ZOL.buffer(-7.5)
Lw = wn.exterior.length
FA = [(.03, 9, 7), (.105, 6, 5), (.17, 12, 7), (.262, 8, 6), (.335, 13, 8), (.43, 7, 6), (.5, 10, 6), (.575, 13, 8), (.665, 7, 5), (.735, 11, 7), (.83, 8, 6), (.915, 12, 7)]
fal = []
rg = list(wn.exterior.coords)
for i in range(110):
    t_ = i / 110
    a_, b_ = point_at(rg, max(1e-6, Lw * t_)), point_at(rg, Lw * min(1, t_ + .004))
    l_ = math.dist(a_, b_) or 1
    sg = 1 if wn.exterior.is_ccw else -1
    h_ = sum(dl_ * math.exp(-((((t_ - tt + .5) % 1) - .5) * Lw / sz_ * 1.9) ** 2) for tt, dl_, sz_ in FA) * .8
    fal.append((a_[0] - (b_[1] - a_[1]) / l_ * h_ * sg, a_[1] + (b_[0] - a_[0]) / l_ * h_ * sg))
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
for x, y, q, k_ in ((107, 45.5, 3.2, 'art'), (114.5, 54, 3.9, 'mix'), (258, 52, 3.2, 'art'), (257, 62.5, 3.9, 'mix')):
    K.R.przekroj_naczynia(S, *q1(x, y), q, k_)
# otrzewna: jedna ciągła linia
for g in ([OT] if not hasattr(OT, 'geoms') else OT.geoms):
    g = Polygon(g.exterior, [q_ for q_ in g.interiors if Polygon(q_).area > 60])
    S.path(geom_g(g, 7), stroke='teal', sw=2.2)
S.eg()
S.path(geom_g(rama, 14), stroke='cc', sw=1.3, sop=.45)
