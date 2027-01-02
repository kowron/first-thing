import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _P3_wspolne import *

H = 494
S = Svg('wiezadlo-szerokie', H, 'Przekrój strzałkowy więzadła szerokiego macicy bocznie od macicy: krezki, jajowód, jajnik i przymacicze')
BEZ = '--bez' in sys.argv

# ------------------------------------------------------------------ zarysy blaszek (osie linii otrzewnej)
TX, TY, TR = 160, 81, 28                      # jajowód: środek i promień do otrzewnej; przekrój skośnie spłaszczony
SKX, ROT = 1.07, -8


def TT(q, r):
    """punkt na obwodzie jajowodu: q – kąt od szczytu zgodnie z zegarem"""
    x, y = r * math.sin(math.radians(q)) * SKX, -r * math.cos(math.radians(q))
    a = math.radians(ROT)
    return (TX + x * math.cos(a) - y * math.sin(a), TY + x * math.sin(a) + y * math.cos(a))


PRZ = [TT(179, TR + 1.2), (164.4, 121), (167, 138), (169.6, 162), (171, 190), (169.5, 210), (165, 222), (155, 230), (147, 240), (147, 252), (154, 262), (159, 273), (158, 290), (152, 318), (142, 346), (127, 373), (106, 393), (76, 406), (40, 412), (-4, 414)]
TYL1 = [TT(160, TR + 1.2), (173, 119), (175.8, 136), (179, 161), (184, 178), (192, 185), (204, 188), (219, 189)]
TYL2 = [(219, 213), (204, 212), (193, 215), (187, 224), (187, 240), (190, 262), (195, 288), (203, 314), (216, 340), (232, 362), (252, 381), (280, 397), (318, 407), (384, 414)]
luk = [TT(q, TR) for q in range(192, 510, 17)]
g_prz, g_t1, g_t2 = cr_pts(PRZ, 5), cr_pts(TYL1, 5), cr_pts(TYL2, 5)

# jama otrzewnej (tło)
S.rect(0, 40, 380, 380, fill=S.lingrad('tlo', 0, 40, 0, 414, [(0, 'teal', 0), (.2, 'teal', .08), (1, 'teal', .2)], 'userSpaceOnUse'))

# ------------------------------------------------------------------ dno miednicy
DG = [(-4, 416), (60, 419), (130, 423), (190, 424), (250, 423), (320, 419), (384, 416)]
DD = [(-4, 442), (60, 446), (130, 451), (190, 453), (250, 451), (320, 446), (384, 442)]
ddno = polyline(cr_pts(DG, 5) + cr_pts(DD, 5)[::-1]) + 'Z'
S.path(ddno, fill='bg'); S.path(ddno, fill='musc', fop=.85)
S.path(ddno, fill=S.lingrad('dn', 0, 416, 0, 452, [(0, 'bg', .3), (.4, 'musc', 0), (1, 'cc', .22)], 'userSpaceOnUse'))
wlokna(S, cr_pts(DG, 5), cr_pts(DD, 5), 6, .14, .86, op=.35, seed=3)

# ------------------------------------------------------------------ wnętrze więzadła: tkanka między blaszkami
wn = g_prz + [(-4, 420)] + cr_pts(DG, 5) + [(384, 416)] + g_t2[::-1] + g_t1[::-1]
dwn = polyline(wn) + 'Z'
pwn = Polygon(wn).buffer(0)
S.path(dwn, fill='bg')
S.path(dwn, fill=S.lingrad('wn', 0, 110, 0, 420, [(0, 'yel', .06), (.3, 'yel', .12), (.6, 'yel', .24), (1, 'yel', .34)], 'userSpaceOnUse'))
S.path(dwn, fill='soft3', fop=.55)
km = pwn.intersection(Polygon([(0, 262), (380, 262), (380, 430), (0, 430)]))
zab = unary_union([Point(178, 334).buffer(17), Point(221, 372).buffer(18)])
ZYL = [  # splot żylny: kręte, łączące się odcinki (bez symetrii)
    ([(169, 299), (161, 308), (162, 321), (157, 333), (163, 346), (176, 352), (190, 349), (202, 353)], 6.8),
    ([(145, 361), (154, 367), (166, 364), (178, 371), (190, 369), (199, 378), (197, 390), (208, 397), (224, 393)], 7.2),
    ([(163, 346), (158, 356), (154, 367)], 5), ([(125, 396), (138, 391), (150, 397), (163, 392), (174, 398)], 5.6)]
OWAL = [(169, 299, 4.6, 3.8, 30), (202, 353, 4.6, 5.2, 0), (145, 361, 4.4, 5, 10), (224, 393, 5.6, 4.6, 0), (125, 396, 4, 3.4, 10), (174, 398, 4, 3.4, 0), (182, 296, 3.4, 4.4, 20), (188, 309, 4.2, 3.4, 30),
        (199, 323, 3.8, 5, -15), (207, 338, 3, 3.8, 0), (181, 385, 4.6, 3.6, -20), (242, 398, 4.8, 3.4, 20), (240, 385, 3.2, 4, -30), (143, 378, 3.6, 3, 0), (176, 284, 2.6, 3.2, 0)]
zyl_ = [LineString(cr_pts(q, 5)).buffer(w / 2 + 2.2) for q, w in ZYL] + [Point(x, y).buffer(max(a_, b_) + 1.6) for x, y, a_, b_, r_ in OWAL]
wol = km.difference(unary_union([zab] + zyl_)).buffer(-2.2)
gora = wol.intersection(Polygon([(0, 262), (380, 262), (380, 330), (0, 330)]))
dol = wol.intersection(Polygon([(0, 328), (380, 328), (380, 430), (0, 430)]))
tluszcz(S, gora, r=3.7, seed=5, op=.5, gest=.7, fill=.14)
tluszcz(S, dol, r=4.6, seed=12, op=.55, gest=1.35, fill=.18)
# pasma łącznotkankowe z włóknami mięśni gładkich
rnd = random.Random(6)
D = ''
for x0, y0, x1, y1, w in ((174, 236, 172, 286, 3), (180, 232, 184, 272, -2), (166, 270, 160, 300, 2), (184, 300, 190, 304, 1), (110, 404, 150, 392, 4), (232, 408, 276, 404, -3), (164, 372, 158, 392, 3), (206, 380, 200, 388, 2)):
    D += 'M%s %sQ%s %s %s %s' % (f(x0), f(y0), f((x0 + x1) / 2 + w), f((y0 + y1) / 2), f(x1), f(y1))
S.path(D, stroke='musc', sw=1.3, sop=.6)

# ------------------------------------------------------------------ splot żylny, tętnica maciczna, moczowód
def rurki(kol, dw, op=1.0):
    for q, w in ZYL:
        S.path(d_otw(q), stroke=kol, sw=w + dw, sop=op)
rurki('cc', 2.4)
rurki('ven', 0)
S.path(''.join(smooth([(x - .8, y - 1.6) for x, y in q], False) for q, w in ZYL), stroke='bg', sw=1.5, sop=.45)
for x, y, a_, b_, r_ in OWAL:
    S.ellipse(x, y, a_, b_, fill='ven', stroke='cc', sw=1.2, rot=r_)
    S.ellipse(x + .3, y + .3, a_ * .62, b_ * .6, fill='bg', fop=.5, rot=r_)
# tętnica: gruba ściana
S.circle(179.6, 337, 12.5, fill='cc', fop=.14)
S.circle(178, 334, 12, fill='bg'); S.circle(178, 334, 12, fill='art', stroke='cc', sw=1.6)
S.circle(178, 334, 8.8, fill='none', stroke='bg', sw=.8, sop=.4)
S.circle(178, 334, 5.6, fill='bg', stroke='cc', sw=1)
S.circle(178, 334, 5.6, fill='art', fop=.28)
S.path('M%s %sA10 10 0 0 1 %s %s' % (168.4, 331, 175, 324.4), stroke='bg', sw=1.8, sop=.7)
# moczowód: mięśniówka, gwiazdkowate światło
S.circle(222.6, 375, 13.4, fill='cc', fop=.14)
S.circle(221, 372, 13, fill='bg'); S.circle(221, 372, 13, fill='musc', fop=.72, stroke='cc', sw=1.6)
S.circle(221, 372, 10.4, stroke='cc', sw=.8, sop=.3, dash='4 2')
gw = []
for i in range(10):
    r = (6.6, 7.4, 6, 7, 6.8)[i // 2] if i % 2 == 0 else 3.2
    q = math.radians(i * 36 + 12)
    gw.append((221 + r * math.cos(q), 372 + r * math.sin(q)))
S.circle(221, 372, 8.4, fill='soft')
S.path(smooth(gw, True, .8), fill='bg', stroke='cc', sw=1)
S.path(smooth(gw, True, .8), fill='yel', fop=.4)
S.path('M%s %sA11 11 0 0 1 %s %s' % (210.8, 368.6, 217.5, 361.4), stroke='bg', sw=1.8, sop=.7)

# ------------------------------------------------------------------ więzadło obłe macicy pod blaszką przednią
S.circle(161, 246.5, 11.4, fill='cc', fop=.13)
S.circle(159.5, 245, 11, fill='bg'); S.circle(159.5, 245, 11, fill='musc', fop=.75, stroke='cc', sw=1.5)
kropki(S, Point(159.5, 245).buffer(9), 26, 1.25, 'cc', .3, 4)
S.path('M151.4 241.4A8.6 8.6 0 0 1 157.6 236.6', stroke='bg', sw=1.8, sop=.7)

# ------------------------------------------------------------------ jajowód
S.g('transform="translate(%s %s) rotate(%s) scale(%s 1) translate(%s %s)"' % (TX, TY, ROT, SKX, -TX, -TY))
S.circle(TX + 2, TY + 3, TR, fill='cc', fop=.1)
S.circle(TX, TY, TR - 1.2, fill='bg'); S.circle(TX, TY, TR - 1.2, fill='musc', fop=.78)
S.circle(TX, TY, TR - 1.2, fill=S.radgrad('jw', .34, .28, .85, [(0, 'bg', .3), (.4, 'musc', 0), (1, 'musc', .7)]))
for r, da in ((23.6, '7 3'), (21.4, '5 2.6')):
    S.circle(TX, TY, r, stroke='cc', sw=.9, sop=.32, dash=da)
S.circle(TX, TY, 19.6, fill='bg', stroke='cc', sw=1.1)
S.circle(TX, TY, 19, fill='mix', fop=.42)
# rozgałęzione fałdy błony śluzowej
rf = random.Random(14)
FA, FB = '', ''
for i in range(9):
    a = i * 40 + rf.uniform(-6, 6)
    L = rf.choice((14.2, 12, 15, 10))
    def pp(r, da): return (TX + r * math.cos(math.radians(a + da)), TY + r * math.sin(math.radians(a + da)))
    z = rf.uniform(-9, 9)
    FA += d_otw([pp(19, 0), pp(19 - L * .5, z * .5), pp(19 - L, z * 2.2)])
    for r, s_, dl in ((15, 1, 3.8), (12.8, -1, 3.6), (9.6, 1, 2.8)):
        if 19 - r < L - 1.5:
            b = pp(r, z * .3)
            c = pp(r - dl * .6, s_ * dl * 57.3 / max(r, 6) * .95)
            FB += 'M%s %sL%s %s' % (f(b[0]), f(b[1]), f(c[0]), f(c[1]))
S.path(FB, stroke='cc', sw=3.5); S.path(FA, stroke='cc', sw=4.6)
S.path(FA, stroke='soft', sw=3); S.path(FB, stroke='soft', sw=2.1)
S.circle(TX, TY, 19.4, stroke='soft', sw=2.4); S.circle(TX, TY, 20.6, stroke='cc', sw=.9, sop=.8)

S.eg()

# ------------------------------------------------------------------ jajnik (bez otrzewnej)
OX, OY = 263, 201
jaj = [(219, 189), (229, 176), (247, 168), (268, 167), (288, 174), (302, 188), (306, 204), (298, 220), (281, 231), (259, 234), (238, 230), (225, 222), (219, 213), (216.5, 201)]
djj = d_zam(jaj)
bryla(S, djj, 'jaj', fill='soft', cien='mix', moc=.42, kontur=0)
rdz = [(219, 196), (232, 193), (248, 191), (266, 194), (276, 202), (268, 211), (250, 213), (234, 210), (219, 207)]
S.path(d_zam(rdz), fill='musc', fop=.3)
prd = wielokat(rdz)
kropki(S, wielokat(jaj).difference(prd.buffer(3)).buffer(-3), 90, .8, 'mix', .5, 5)
naczynie(S, [(191, 203.5), (204, 206), (216, 203), (228, 206), (243, 203), (258, 206)], 3.2, 1.6, 'ven')
naczynie(S, [(190, 196.5), (202, 194.5), (214, 198), (226, 199), (240, 197), (254, 200), (266, 199)], 2.8, 1.4, 'art')
naczynie(S, [(240, 197), (246, 192), (253, 189)], 1.5, 1, 'art')
naczynie(S, [(243, 203), (249, 209), (257, 212)], 1.6, 1, 'ven')
for x, y, r in ((234, 181.5, 3.4), (248, 176, 4), (238, 221.5, 3.4), (228.5, 215.5, 2.4), (263, 174.5, 3), (276, 176, 5), (290, 184, 3), (296, 199, 4.2), (293, 212, 2.6), (281, 222, 3.6)):
    S.circle(x, y, r, fill='bg', stroke='mix', sw=1.5)
    if r > 3:
        S.circle(x + r * .1, y + r * .15, r * .34, fill='mix', fop=.75)
# pęcherzyk dojrzewający
S.ellipse(260, 221, 11, 7.8, fill='bg', stroke='mix', sw=2.4, rot=-4)
S.ellipse(260, 221, 9.6, 6.4, fill='yel', fop=.16, rot=-4)
S.path('M264.5 227.2q-1.2 -4.6 2.6 -5.4q3.4 .4 2.6 3', fill='mix', fop=.45)
S.path(djj, stroke='cc', sw=2)
przekroj_naczynia(S, 191, 204, 2.7, 'ven')
przekroj_naczynia(S, 190, 196.2, 2.4, 'art')

# ------------------------------------------------------------------ otrzewna: jedna ciągła linia od przodu ku tyłowi
def otrz(pts, zam=False):
    d = smooth(pts, False)
    S.path(d, stroke='bg', sw=5)
    S.path(d, stroke='teal', sw=3)
gora_ = PRZ[::-1] + luk + TYL1
otrz(gora_)
otrz(TYL2)
# naczynia w krezce jajowodu i krezce jajnika
for x, y, r, k_ in ((169.4, 122, 2.2, 'art'), (170.8, 131, 2.5, 'ven'), (173.6, 152, 2.1, 'art'), (174.9, 161, 2.4, 'ven')):
    S.circle(x, y, r + .9, fill='cc'); S.circle(x, y, r, fill=k_); S.circle(x - .5, y - .5, r * .4, fill='bg', fop=.6)
# biała linia: koniec otrzewnej na brzegu krezkowym jajnika
for x, y in ((219, 189), (219, 213)):
    S.circle(x, y, 2.6, fill='bg', stroke='cc', sw=1.2)
wygas(S, 'wl', 0, 40, 22, 416, 2, 0, 20, 0, a0=1, a1=0)
wygas(S, 'wp', 358, 40, 22, 416, 360, 0, 378, 0)

if BEZ:
    zapisz2(S, '/tmp/claude-0/s/560123589124/scratchpad/p3/a.svg')
    sys.exit()

def pod(x, y, nm, pts, sub=None, anchor='start', fill='cc'):
    nm = [nm] if isinstance(nm, str) else nm
    if fill == 'cc':
        S.label(x, y, nm, [sub] if isinstance(sub, str) else sub, anchor)
    else:
        S.text(x, y, [(n, 12.5, 650, None) for n in nm] + [(q, 11.5, 500, .85) for q in ([sub] if isinstance(sub, str) else sub or [])], size=12.5, anchor=anchor, fill=fill)
    if pts:
        S.leader(pts)


S.text(190, 18, 'przekrój strzałkowy, bocznie od macicy', 11.5, 500, 'middle', .8)
S.text(12, 40, '← przód', 12.5, 650)
S.text(368, 40, 'tył →', 12.5, 650, 'end')
S.text(12, 55, ['część przednia', 'jamy otrzewnej'], 11.5, 500, fill='teal')
S.text(368, 55, ['część tylna', 'jamy otrzewnej'], 11.5, 500, 'end', fill='teal')
pod(230, 90, 'jajowód', [(227, 86), (185, 82)], 'w górnym brzegu')
pod(230, 126, ['naczynia jajowodu', 'i jajnika'], [(227, 122), (170.9, 131)])
# klamry trzech krezek
S.path(bracket_v(149, 118, 182, 'left', 6), stroke='teal', sw=1.7)
S.text(140, 147, ['krezka', 'jajowodu'], 13, 700, 'end', fill='teal')
S.path('M187 172Q187 168 191 168L199 168Q203 168 203 164Q203 168 207 168L212 168Q216 168 216 172', stroke='teal', sw=1.7)
S.text(200, 159, 'krezka jajnika', 13, 700, fill='teal')
S.path(bracket_v(78, 188, 420, 'left', 6), stroke='teal', sw=1.7)
S.text(69, 300, ['krezka', 'macicy'], 13, 700, 'end', fill='teal')
S.text(69, 330, ['aż do dna', 'miednicy'], 11.5, 500, 'end', .8)
pod(88, 226, ['więzadło', 'obłe', 'macicy'], [(143, 230), (156, 241)])
pod(88, 284, ['blaszka', 'przednia'], [(139, 286), (157, 292)])
pod(316, 206, 'jajnik', [(313, 202), (296, 201)])
pod(284, 258, 'blaszka tylna', [(281, 254), (190.5, 264)])
pod(284, 288, ['tętnica maciczna'], [(281, 285), (184, 330)], 'nad moczowodem')
pod(284, 324, ['splot żylny', 'maciczny'], [(281, 321), (204, 352)])
pod(284, 362, ['moczowód'], [(281, 358), (229, 368)], ['przy blaszce', 'tylnej'])
S.text(30, 437, 'dno miednicy', 12.5, 650)
pod(130, 472, 'przymacicze', [(166, 460), (156, 407)], 'tkanka między blaszkami krezki macicy')
zapisz2(S)
