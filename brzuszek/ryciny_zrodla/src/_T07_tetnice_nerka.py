# mała nerka lewa od przodu (wykonywane z nerka-tetnice.py)
KID_D = [(185, 42), (228, 52), (258, 84), (267, 120), (259, 151), (248, 177), (243, 205), (248, 233), (259, 259), (265, 292), (253, 332), (222, 360), (185, 368), (140, 358), (108, 326), (93, 275), (88, 205), (93, 135), (110, 84), (142, 52)]
SK, YN = .405, 47


def N(p):
    return (103.5 - (p[0] - 88) * SK, YN + (p[1] - 42) * SK)


g_kid0 = W(KID_D)
g_n = W([N(p) for p in KID_D])
C0 = (200, 205)
S.path(gd(g_n), fill='cc', fop=.1, attrs='transform="translate(1.8 2.6)"')
bryla(S, 'mn', gd(g_n, .1), baza='soft', ton='musc', t0=.2, t1=.52, glebia=6, kontur=0, rzut=None, blask=.35)
torebka(S, gd(g_n, .1), 2, False)
# zatoka i miedniczka
g_zat = W([N(p) for p in [(262, 176), (236, 168), (214, 128), (190, 112), (168, 140), (160, 205), (168, 270), (190, 298), (214, 282), (236, 242), (262, 234)]])
S.path(gd(g_zat.intersection(g_n)), fill='bg')
S.path(gd(g_zat.intersection(g_n)), fill='soft3', stroke='cc', sw=.8, sop=.5)
CI0 = g_kid0.buffer(-19)
PIRN = []
for t_, dd, al in ((-52, -46, 19), (-90, -88, 25), (-130, -134, 24), (180, 180, 25), (130, 134, 24), (90, 88, 25), (52, 46, 19)):
    a = (C0[0] + 42 * math.cos(math.radians(t_)), C0[1] + 88 * math.sin(math.radians(t_)))
    e = lambda k: list(LineString([a, (a[0] + 200 * math.cos(math.radians(dd + k)), a[1] + 200 * math.sin(math.radians(dd + k)))]).intersection(CI0).coords)[-1]
    w_, b0, b1 = N((a[0] - 4 * math.cos(math.radians(dd)), a[1] - 4 * math.sin(math.radians(dd)))), N(e(al)), N(e(-al))
    PIRN.append((d_z(obrys_piramidy(w_, b0, b1, 3.4, 2)), w_, b0, b1))
piramidy(S, PIRN, None, kontur=.9, pre='mp', n=5)


def slupn(ang, r):
    return N((C0[0] + (30 + r) * math.cos(math.radians(ang)), C0[1] + (70 + r) * math.sin(math.radians(ang))))


ya = N(C0)[1]
MED = [([N((228, 208)), N((240, 214)), N((256, 226)), N((266, 250)), N((271, 290)), N((273, 340)), N((272, 392))], 11, 4.4), ([N((226, 205)), N((206, 168)), N((200, 134))], 7, 4), ([N((226, 205)), N((196, 205)), N((172, 205))], 8, 4.4), ([N((226, 205)), N((206, 244)), N((200, 276))], 7, 4)]
TYL = [([(34, ya - 1), (44, ya - 8), slupn(-70, 6), slupn(-69, 46)], 3, 1.2), ([(34, ya - 1), (46, ya - 3), slupn(-158, 24), slupn(-157, 62)], 3, 1.2), ([(34, ya + 1), (44, ya + 8), slupn(70, 6), slupn(69, 46)], 3, 1.2)]
rysuj_rurki(S, TYL, 'art', obrys=1.6, swiatlo=None)
Um = unary_union([pas(p, a, b, 10, True) for p, a, b in MED]).buffer(1).buffer(-1)
S.path(gd(Um), fill='bg', stroke='cc', sw=1.8, extra='paint-order:stroke')
S.path(gd(Um), fill='yel', fop=.3)
PRZ_ = [([(7, ya), (24, ya), (36, ya)], 7.4, 6.4), ([(34, ya), (44, ya - 5), N((214, 172)), slupn(-108, 4), slupn(-109, 46)], 4.4, 1.3), ([(38, ya - 2), (50, ya + 1), N((180, 214)), slupn(158, 24), slupn(157, 62)], 3.6, 1.3), ([(36, ya + 1), (44, ya + 7), N((210, 244)), slupn(108, 4), slupn(109, 46)], 3.8, 1.3)]
rysuj_rurki(S, PRZ_, 'art', obrys=1.8)
S.ellipse(7, ya, 1.9, 4.3, fill='art', stroke='cc', sw=1)
S.ellipse(7, ya, .8, 2.2, fill='cc', fop=.5)
# zaznaczony wycinek i linie powiększenia
RX0, RY0, RX1, RY1 = 44, 45, 81, 86
S.rect(RX0, RY0, RX1 - RX0, RY1 - RY0, 3, fill='hi', fop=.22)
S.rect(RX0, RY0, RX1 - RX0, RY1 - RY0, 3, stroke='bg', sw=3.2, sop=.7)
S.rect(RX0, RY0, RX1 - RX0, RY1 - RY0, 3, stroke='cc', sw=1.5)
S.path('M%s %sL109 76M%s %sL108.5 196' % (RX1, RY0 + 2, RX1, RY1 - 2), stroke='bg', sw=3, sop=.6)
S.path('M%s %sL109 76M%s %sL108.5 196' % (RX1, RY0 + 2, RX1, RY1 - 2), stroke='cc', sw=1.1, dash='3 2.6', sop=.75)
