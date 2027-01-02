# panel: przekrój strzałkowy przez trzon trzustki, na lewo od kręgosłupa (przód po lewej)
PY = max(y1, y2) + 17
PH = 206
q = lambda L: [(x, y + PY) for x, y in L]
RA = box(20, PY + 12, 360, PY + PH - 12).buffer(12)
S.ks('ra', gd(RA))
S.uz('ra', fill='bg')
S.text(10, PY - 8, 'Przekrój strzałkowy przez trzon', 14, 700)
S.text(372, PY - 8, 'przód po lewej', 11.5, 500, 'end', op=.8)
S.wyt('ra')

T_, B_, A_ = (216, 62), (221, 143), (169, 117)
# przestrzeń zaotrzewnowa (tkanka łączna, tłuszcz)
ZA = [(236, 6), (229, 30), (222, 48), (216, 60), (196, 88), (169, 117), (196, 135), (221, 143), (225, 160), (229, 182), (232, 214), (300, 214), (302, 150), (300, 80), (296, 6)]
MA = 'M%s ' % ''
S.defs.append('<linearGradient id="%s" x1="236" y1="0" x2="302" y2="0" gradientUnits="userSpaceOnUse"><stop offset=".72" style="stop-color:%s;stop-opacity:1"/><stop offset="1" style="stop-color:%s;stop-opacity:0"/></linearGradient>' % (S.id('zag'), C['bg'], C['bg']))
S.defs.append('<linearGradient id="%s" x1="0" y1="%s" x2="0" y2="%s" gradientUnits="userSpaceOnUse">%s</linearGradient>' % (S.id('pig'), f(PY), f(PY + PH), ''.join(
    '<stop offset="%s" style="stop-color:%s;stop-opacity:%s"/>' % (o, C['bg'], a) for o, a in ((.03, 0), (.16, 1), (.86, 1), (.97, 0)))))
ZA_ = Polygon(q([(0, 0), (238, 0)] + ZA[1:11] + [(232, 214), (0, 214)]))
S.path(gd(ZA_), fill='teal', fop=.11)
for n in ('zag', 'pig'):
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="%s" width="380" height="%s"><rect x="0" y="%s" width="380" height="%s" style="fill:%s"/></mask>' % (S.id(n + 'm'), f(PY), PH, f(PY), PH, S.ref(n)))
S.add('<g mask="%s"><g mask="%s">' % (S.ref('pigm'), S.ref('zagm')))
gz = Polygon(cr_pts(q(ZA), 8, True)).buffer(0)
S.path(gd(gz), fill='bg')
S.path(gd(gz), fill='soft3', fop=.95)
NK0 = affinity.translate(affinity.rotate(affinity.scale(Point(0, 0).buffer(1, 40), 31, 62), 5, origin=(0, 0)), 260, 122 + PY)
tluszcz(S, gz.buffer(-2).difference(NK0).difference(Polygon(q([T_, B_, A_])).buffer(3)), 8, 'yel', .34, .8, seed=4)
S.eg()
S.eg()

# nerka lewa w przekroju
NK = affinity.rotate(affinity.scale(Point(0, 0).buffer(1, 40), 29, 60), 5, origin=(0, 0))
NK = affinity.translate(NK, 260, 122 + PY)
S.path(gd(NK.buffer(2)), fill='bg', fop=.9)
P2.bryla(S, 'nk', gd(NK), ton='musc', t0=.3, t1=.62, glebia=8, kontur=0, rzut=(1.4, 2.2), rzut_op=.14)
S.wyt('nk')
ZT = affinity.translate(affinity.rotate(nieregularna(0, 0, 8.5, 33, 0, .16, 6, 9), 5, origin=(0, 0)), 259, 122 + PY)
S.path(gd(ZT), fill='bg')
S.path(gd(ZT), fill='yel', fop=.28, stroke='cc', sw=.9, sop=.5)
for ang, sz in ((-92, 8), (-50, 7), (-16, 6.4), (15, 7.6), (52, 7), (86, 8.4), (128, 7), (163, 6.6), (194, 7.4), (232, 6.6)):
    a = math.radians(ang)
    cx, cy = 259 - 24 * math.sin(math.radians(5)) * math.sin(a), 122 + PY
    w_ = (259 + 7 * math.cos(a) - .087 * 31 * math.sin(a), cy + 31 * math.sin(a))
    z_ = (259 + 21.5 * math.cos(a) - .087 * 51 * math.sin(a), cy + 51.5 * math.sin(a))
    dx, dy = z_[0] - w_[0], z_[1] - w_[1]
    l = math.hypot(dx, dy)
    nx, ny = -dy / l * sz, dx / l * sz
    P_ = [w_, (z_[0] + nx, z_[1] + ny), (z_[0] + dx / l * 2, z_[1] + dy / l * 2), (z_[0] - nx, z_[1] - ny)]
    g_ = Polygon(P_).buffer(1.6).buffer(-.8)
    S.path(gd(g_), fill='bg', fop=.5)
    S.path(gd(g_), fill='mix', fop=.5, stroke='cc', sw=.8, sop=.5)
S.eg()
S.uz('nk', stroke='cc', sw=1.7)

# jamy otrzewnej: ogólna (jasna) i torba sieciowa (żółta)
ZOLC = (149, 66)
ZG = affinity.translate(affinity.rotate(affinity.scale(Point(0, 0).buffer(1, 48), 32, 45), 37, origin=(0, 0)), ZOLC[0], ZOLC[1] + PY)
OKR = nieregularna(111, 163 + PY, 21, 20, 0, .05, 5, 4)
TB = W(q([(187, 0), (212, -4), (237, 0), (231, 22), (223, 44), (217, 55), (212, 63), (196, 86), (178, 105), (163, 118), (148, 130), (134, 142), (120, 147), (113, 143), (115, 130), (121, 116), (132, 112), (150, 106), (166, 90), (178, 66), (184, 36)]))
S.add('<g mask="%s">' % S.ref('pigm'))
S.path(gd(TB), fill='bg')
S.path(gd(TB), fill='hi', fop=.95)
S.eg()

# krezka okrężnicy poprzecznej i więzadło żołądkowo-okrężnicze: dwie blaszki z tłuszczem
kr = pas(q([(174, 117), (158, 127), (142, 141), (126, 154)]), 8.5, 11)
wz = pas(q([(119, 99), (113, 115), (109, 132), (107, 148)]), 7, 8)
for n, g_ in (('kr', kr), ('wz', wz)):
    S.path(gd(g_), fill='bg')
    S.path(gd(g_), fill='soft3')
    tluszcz(S, g_.buffer(-1), 3, 'yel', .45, .7, seed=6)
def blaszka(g, bez):
    return g.boundary.difference(bez)

# trzustka
pt = Polygon(cr_pts(q([(216, 61), (220, 66), (221, 84), (222, 104), (223, 124), (223.5, 138), (219, 143.5), (206, 139.5), (190, 131.5), (176, 123.5), (168, 116.5), (171, 109), (184, 97), (197, 82), (208, 67)]), 8, True)).buffer(0)
gpt = K.gruczol(S, 'pt', pt, seed=11, k=.8, kontur=0, r=(8, 12), platy=(18, 28), co=1.6)
S.uz('pt', stroke='cc', sw=1.9)

# żołądek w przekroju
w_ = P2.jelito(S, 'zo', ZG, sciana=5, amp=3, lam=10, seed=5, kontur=1.8)
P2.jelito(S, 'ok2', OKR, sciana=3.6, amp=2, lam=9, seed=8, kontur=1.6)
JCZ = nieregularna(180, 167 + PY, 17.5, 16.5, 0, .05, 5, 7)
P2.jelito(S, 'jc', JCZ, sciana=3.2, amp=3.4, lam=4.6, seed=3, kontur=1.6)

# otrzewna
def otrz(L):
    d = smooth(L)
    S.path(d, stroke='bg', sw=3.8, sop=.8)
    S.path(d, stroke='teal', sw=2)
wew = gpt.buffer(1.7).boundary
S.add('<g mask="%s">' % S.ref('pigm'))
LIN = cr_pts(q([(237, 0), (229, 28), (222, 46), (216, 57), (206, 66), (195, 80.5), (182, 95.5), (169, 108), (155, 120.5), (139, 134), (127, 144)]), 6)
otrz(LIN[::3])
otrz(q([(134, 156), (146, 145), (160, 133), (169, 124.5), (176, 126.5), (190, 134.5), (206, 142), (219, 146.5), (224, 157), (228.5, 180), (232, 206)]))
for g_, r_ in ((ZG, 2.2), (OKR, 2), (JCZ, 2)):
    b_ = g_.buffer(r_).boundary
    if g_ is ZG:
        b_ = b_.difference(wz.buffer(1.5)).difference(Point(177, 27 + PY).buffer(6.5))
    if g_ is OKR:
        b_ = b_.difference(unary_union([wz, kr]).buffer(1))
    S.path(gd(b_), stroke='bg', sw=3.6, sop=.7)
    S.path(gd(b_), stroke='teal', sw=1.8)
S.eg()
for L in ([(114, 97), (108, 114), (104, 131), (102.5, 143)], [(124.5, 102), (118, 117), (113.5, 132), (112, 141)]):
    otrz(q(L))
# sieć mniejsza ku górze
for L in ([(170, 23.5), (176, 14), (178, 0)], [(182, 32), (185, 18), (186, 0)]):
    S.add('<g mask="%s">' % S.ref('pigm'))
    otrz(q(L))
    S.eg()

# naczynia śledzionowe w bruzdach powierzchni tylnej
for x, y, r_, kol in ((221.5, 76, 5, 'art'), (223.5, 93, 6.6, 'mix')):
    S.circle(x, y + PY, r_ + 1.6, fill='bg', fop=.8)
    R_ = K.R.przekroj_naczynia(S, x, y + PY, r_, kol)

S.text(144, 70 + PY, 'żołądek', 12, 650, 'middle')
S.text(200.5, 114 + PY, 'trzon', 12, 700, 'middle')
X = 364
podpis(S, X, PY + 22, 'torba sieciowa', (207, PY + 40), strona='p', size=12)
S.label(X, PY + 47, ['naczynia', 'śledzionowe'], anchor='end', size=12)
odn(S, [(X - szr('naczynia', 12) - 4, PY + 43), (224.5, PY + 74.5)])
odn(S, [(X - szr('śledzionowe', 12) - 4, PY + 58), (227, PY + 91)])
podpis(S, X, PY + 92, ['powierzchnia', 'tylna'], (224, PY + 114), ['bez otrzewnej'], strona='p', size=12, w=1)
podpis(S, X, PY + 150, 'nerka lewa', (274, PY + 158), strona='p', size=12)
podpis(S, X, PY + 199, 'powierzchnia dolna', (207, PY + 141), strona='p', size=12, przez=[(240, PY + 192)])
podpis(S, 18, PY + 74, ['powierzchnia', 'przednia'], (182, PY + 95.5), size=12, skad=(18 + szr('przednia', 12) + 4, PY + 86), przez=[(98, PY + 108)])
podpis(S, 18, PY + 122, ['krezka', 'okrężnicy', 'poprzecznej'], (148, PY + 134), size=12, skad=(18 + szr('krezka', 12) + 4, PY + 118), przez=[(76, PY + 131)])
S.text(180, PY + 199, 'jelito czcze', 11.5, 500, 'middle', .8)
S.path('M18 %sh20' % f(PY + 189), stroke='teal', sw=2.4)
S.text(42, PY + 193, 'otrzewna', 11.5, 500, op=.8)
S.eg()
S.uz('ra', stroke='cc', sw=1.3, sop=.4)
S.h = PY + PH + 6
