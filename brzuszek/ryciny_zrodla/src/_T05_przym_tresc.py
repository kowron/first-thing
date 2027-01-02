# część druga ryciny przymacicze-moczowod: narządy, naczynia, panel, napisy
rnd = random.Random(5)
# ---------------------------------------------------------------- osie naczyń i moczowodu
MCZ = [(234, 150), (225, 170), (212, 192), (199, 211), (187, 228)]
TM = [(277, 70), (273, 96), (270, 124), (262, 152), (246, 176), (224, 190), (202, 197), (180, 200), (160, 206), (141, 209), (125, 204), (115, 190)]
WSM = [(115, 190), (113, 176), (119, 158), (128, 138), (138, 118), (147, 98), (153, 74)]
wst = wezyk(WSM, 9, 6.2, 5, .1)
TPO = [(158, 206), (151, 220), (146, 238), (142, 260), (139, 285), (136, 315), (133, 345)]
g_moc = vtube(cr_pts(MCZ, 10), lambda a, t: 17 + 10 * t)[0].union(Point(187, 228).buffer(13.8))
g_tm = vtube(cr_pts(TM, 10), lambda a, t: 11 - 1.5 * t)[0].union(vtube(cr_pts(wst, 8), lambda a, t: 9.4 - 2 * t)[0]).union(vtube(cr_pts(TPO, 8), lambda a, t: 5 - 1.4 * t)[0])

# ---------------------------------------------------------------- tłuszcz i pasma
S.wyt('tk')
# więzadło podstawowe: zagęszczone włókna od szyjki ku ścianie, wachlarzem
PA = [(103, 214), (130, 217), (170, 214), (215, 206), (255, 196), (292, 188)]
PB = [(105, 246), (130, 252), (170, 258), (215, 268), (255, 284), (292, 300)]
gpd = Polygon(cr_pts(PA, 8) + cr_pts(PB, 8)[::-1]).buffer(0)
zab = unary_union([g_moc.buffer(5), g_tm.buffer(4)])
dol = Polygon([(100, 254), (170, 260), (215, 271), (255, 288), (292, 312), (292, 400), (100, 400)])
gora = Polygon([(100, 130), (292, 130), (292, 190), (255, 192), (215, 201), (170, 206), (100, 205)])
spl = Polygon([(104, 60), (170, 60), (160, 110), (146, 150), (134, 205), (100, 205)])
tluszcz4(S, tk.intersection(dol).buffer(-2), r=6.2, seed=4, op=.5, sw=.9, fop=.22)
tluszcz4(S, tk.intersection(gora).difference(zab.union(spl)).buffer(-2), r=5.4, seed=9, op=.4, sw=.8, fop=.18)
S.path(gd(gpd), fill='bg', fop=.45)
S.path(gd(gpd), fill='musc', fop=.2)
pt = siatka(PA, PB)
L1, L2, L3 = [], [], []
for j in range(20):
    u0 = (j + .5) / 20 + rnd.uniform(-.015, .015)
    t = rnd.uniform(0, .05)
    while t < .97:
        e = min(1, t + rnd.uniform(.18, .4))
        du = rnd.uniform(-.03, .03)
        q = [pt(t + (e - t) * i / 3, u0 + du * i / 3) for i in range(4)]
        (L2 if rnd.random() < .6 else L1).append(smooth(q, False))
        if rnd.random() < .5:
            L3.append(smooth([(x + .8, y + 1.2) for x, y in (q[0], q[2])], False))
        t = e + rnd.uniform(.015, .05)
S.path(''.join(L3), stroke='cc', sw=.9, sop=.2)
S.path(''.join(L1), stroke='bg', sw=1.7, sop=.85)
S.path(''.join(L2), stroke='musc', sw=1.6, sop=.8)
# pojedyncze pasma mięśniówki poza więzadłem
S.path(''.join(smooth(q, False) for q in ([(196, 134), (200, 144), (192, 156)], [(232, 88), (230, 112), (222, 128)], [(166, 292), (182, 304), (188, 322)], [(214, 292), (222, 302), (238, 304)], [(158, 318), (166, 330), (164, 344)])), stroke='musc', sw=1.4, sop=.5)
S.eg()
# górny, odcięty brzeg więzadła szerokiego
kr = cr_pts(KRG, 6)
S.path(smooth(kr[::3], False), stroke='bg', sw=5)
S.path(smooth(kr[::3], False), stroke='teal', sw=2.8)

# ---------------------------------------------------------------- dźwigacz odbytu
bryla(S, 'dz', dz, baza='musc', ton='art', t0=.05, t1=.4, glebia=6, kontur=0, rzut=(1.4, 3), blask=.3, lekka=True)
pt = siatka(DG, DD)
S.wyt('dz')
S.path(''.join(smooth([pt(.01 + i * .245, u) for i in range(5)], False) for u in (.18, .36, .54, .72, .88)), stroke='bg', sw=1, sop=.55)
S.eg()
S.uz('dz', stroke='cc', sw=1.6)
S.path(smooth(DG, False), stroke='oth', sw=1.8)
S.path(lam(wi), stroke='cc', sw=3.4)
S.path(lam(wi), stroke='oth', sw=1.9)

# ---------------------------------------------------------------- pochwa: ściana boczna przecięta, ściana tylna w głębi
S.add('<g %s>' % S.clip('ram', 'M50 60L400 60L400 %sL50 %sZ' % (DOL, DOL)))
TY = W(U([(-1.3, 6.5), (0, 6.5), (.8, 6.42), (1.16, 6.5), (1.3, 6.95), (1.31, 8), (1.27, 9.1), (1.25, 10.6), (-1.3, 10.6)]))
S.path(gd(TY), fill='bg')
S.path(gd(TY), fill='soft')
S.path(gd(TY), fill=S.lingrad('tyg', 58, 0, 112, 0, [(0, 'musc', .1), (.5, 'musc', .14), (1, 'musc', .42)], 'userSpaceOnUse'))
S.path(gd(TY), fill=S.lingrad('tyh', 0, 256, 0, 318, [(0, 'cc', .34), (1, 'cc', 0)], 'userSpaceOnUse'))
S.path(''.join(smooth([(50, 306 + 9 * i), (66, 303.5 + 9 * i), (84, 307 + 9 * i), (108, 304.5 + 9 * i)], False) for i in range(10)), stroke='cc', sw=1, sop=.24)
sc = U([(1.03, 6.72), (1.12, 6.5), (1.3, 6.42), (1.5, 6.55), (1.6, 6.95), (1.62, 7.9), (1.58, 9), (1.56, 10.6), (1.24, 10.6), (1.27, 9), (1.31, 7.9), (1.29, 7.1), (1.2, 6.82)])
bryla(S, 'ps', gd(W(sc), .12), baza='musc', ton='art', t0=.02, t1=.3, glebia=4, kontur=1.8, rzut=(1.4, 2), blask=.3, lekka=True)
S.path(''.join('M%s %sl4.6 1.5' % (f(U(1.31 if yy < 8.4 else 1.27, 0)[0]), f(U(0, yy)[1])) for yy in [7.1 + .26 * i for i in range(12)]), stroke='cc', sw=1, sop=.35)

# ---------------------------------------------------------------- macica w przekroju (lewa połowa)
OB = [(-.6, 1.3)] + [(a, b) for a, b in MAC_PR if b > 1.1 and a > .5] + [(.45, 7.52), (.12, 7.5), (-.6, 7.55)]
gm = Polygon([(40, 60)] + [p for p in cr_pts(U([(2.03, 1.0)] + [q for q in MAC_PR if q[1] > 1.1]), 8)] + [(40, U(0, 7.52)[1])]).buffer(0)
JP = [(.95, 1.35), (.72, 1.65), (.48, 2.15), (.31, 2.8), (.2, 3.5), (.13, 4.2), (.12, 4.85), (.2, 5.35), (.33, 5.95), (.36, 6.4), (.26, 6.95), (.14, 7.3), (.13, 7.62)]
gj = Polygon([(40, 60)] + cr_pts(U(JP), 8) + [(40, U(0, 7.62)[1])]).buffer(0)
dm = gd(gm, .12)
S.add('<g %s>' % S.clip('ram2', 'M50 %sL400 %sL400 %sL50 %sZ' % (GOR + 6, GOR + 6, DOL, DOL)))
bryla(S, 'mc', dm, baza='musc', ton='art', t0=.0, t1=.26, glebia=12, kontur=0, rzut=(2, 3), blask=.4)
sci = gm.difference(gj.buffer(7)).buffer(-2).intersection(box(50, 78, 200, 300))
kt = kat_do_linii(cr_pts(U([q for q in MAC_PR if q[1] > 1]), 6))
trz = sci.intersection(box(0, 0, 400, U(0, 4.6)[1]))
peczki4(S, trz, lambda x, y: kt(x, y) + .5, n=40, L=11, w=1.4, op=.24, seed=7, odst=8.5)
peczki4(S, trz, lambda x, y: kt(x, y) - .5, n=40, L=11, w=1.4, op=.2, seed=9, odst=8.5)
peczki4(S, sci.intersection(box(0, U(0, 4.6)[1], 400, 400)), lambda x, y: 0, n=60, L=7, w=1.4, op=.24, seed=3, odst=5.6)
S.wyt('mc')
dj = gd(gj, .12)
S.path(dj, stroke='cc', sw=12.5, sop=.35)
S.path(dj, stroke='bg', sw=11.4)
S.path(dj, stroke='musc', sw=11.4, sop=.26)
S.path(dj, fill='bg')
S.path(dj, fill='soft')
S.path(dj, fill=S.lingrad('jag', 58, 0, 84, 0, [(0, 'musc', .06), (1, 'musc', .5)], 'userSpaceOnUse'))
S.add('<g %s>' % S.clip('jac', dj))
D = ''
yy = 5.2
while yy < 7.1:
    hw = .1 + .27 * math.sin(math.pi * min(1, max(0, (yy - 4.9) / 2.5))) ** .9
    for z in (1, -1):
        D += smooth(U([(0, yy), (hw * .55 * z, yy + .1), (hw * z, yy + .28)]), False)
    yy += .19
S.path(D, stroke='bg', sw=3.4, sop=.7)
S.path(D, stroke='musc', sw=1.6)
S.path(smooth(U([(0, 4.9), (0, 7.4)]), False), stroke='musc', sw=2.4)
S.eg()
S.path(dj, stroke='cc', sw=1.4)
S.eg()
S.uz('mc', stroke='cc', sw=2.2)
S.eg()
S.eg()

wygas = lambda n, x, y, w, h, x1, y1, x2, y2: S.rect(x, y, w, h, fill=S.lingrad(n, x1, y1, x2, y2, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse'))
wygas('wg', 48, 68, 95, 26, 0, 94, 0, 78)
wygas('wl', 48, 68, 18, 330, 64, 0, 51, 0)
# ---------------------------------------------------------------- żyły w głębi
def zyly_tyl():
    A_ = [(110, 192), (120, 166), (133, 136), (146, 108), (152, 74)]
    B_ = [(128, 200), (140, 172), (152, 142), (164, 114), (171, 76)]
    sp = siec(A_, B_, 3, 10, (4, 7), 12)
    A2 = [(128, 254), (128, 278), (129, 306), (128, 330), (127, 352)]
    B2 = [(150, 252), (152, 278), (151, 306), (146, 328), (138, 346)]
    sv = siec(A2, B2, 3, 8, (3.6, 6), 7)
    zm = [([(132, 194), (152, 186), (176, 180), (200, 176), (226, 166), (246, 148), (257, 122), (261, 96), (264, 70)], 8, 10),
          ([(140, 170), (160, 164), (184, 160), (208, 152), (230, 138), (243, 116), (257, 100)], 6, 7)]
    zd = [([(130, 200), (136, 214), (132, 232), (138, 254)], 6, 5.4), ([(136, 214), (150, 226), (149, 244), (146, 256)], 5, 5)]
    ok_ = [([(200, 178), (214, 190), (226, 208), (225, 228), (212, 243), (192, 250), (172, 246), (160, 238), (150, 232)], 5.4, 4.6), ([(226, 208), (240, 204), (254, 190), (262, 172), (262, 150)], 4.6, 5.6)]
    return sp, sv, zm, zd, ok_


sp, sv, zm, zd, ok_ = zyly_tyl()
drzewo3(S, ok_ + zd, 'ven', obrys=1.5, jeden=True, tol=.16, cien=.16)
# ---------------------------------------------------------------- moczowód: z tyłu i boku ku patrzącemu
d = gd(g_moc, .1)
S.defs.append('<linearGradient id="%s" x1="235" y1="150" x2="212" y2="190" gradientUnits="userSpaceOnUse"><stop offset="0" style="stop-color:%s;stop-opacity:0"/><stop offset="1" style="stop-color:%s;stop-opacity:1"/></linearGradient><mask id="%s" maskUnits="userSpaceOnUse" x="160" y="130" width="100" height="125"><rect x="160" y="130" width="100" height="125" style="fill:url(#%s)"/></mask>' % (S.id('mg'), col('bg'), col('bg'), S.id('mm'), S.id('mg')))
S.g('mask="url(#%s)"' % S.id('mm'))
S.ks('mo', d)
S.uz('mo', fill='bg', stroke='cc', sw=3.6, extra='paint-order:stroke')
S.uz('mo', fill='soft3')
S.uz('mo', fill='yel', fop=.42)
S.wyt('mo')
c = cr_pts(MCZ, 10)
S.path(lam(offset_poly(c, 4)), stroke='bg', sw=4, sop=.55)
S.path(lam(offset_poly(c, -7)), stroke='cc', sw=7, sop=.16)
# cień tętnicy na moczowodzie
S.path(lam([(x + 1.5, y + 8) for x, y in cr_pts(TM, 10)][40:92]), stroke='cc', sw=10, sop=.34)
S.eg()
S.eg()
x, y = 187, 228
S.circle(x, y, 13.8, fill='bg', stroke='cc', sw=1.8)
S.circle(x, y, 13.8, fill='musc', fop=.5)
S.circle(x, y, 13.8, fill='yel', fop=.22)
S.circle(x, y, 11, stroke='cc', sw=.9, sop=.4, dash='4 2.4')
S.circle(x, y, 8.8, fill='soft', stroke='cc', sw=.8)
gw = smooth(gwiazda(x, y, 7.4, 5, 2), True, .7)
S.path(gw, fill='cc', fop=.82)

drzewo3(S, sp + sv + zm, 'ven', obrys=1.5, jeden=True, tol=.16, cien=.18)
# ---------------------------------------------------------------- tętnica maciczna: na wierzchu
drzewo3(S, [(TPO, 5.4, 3.4)], 'art', obrys=1.5)
drzewo3(S, [(TM, 12.6, 11), (wst, 10.4, 7.4, 1)], 'art', obrys=1.8, cien=.2, tol=.1)
latka([(160, 203), (156, 210), (153, 217)], 4.8, 'art') if False else None
ucieta(S, 264, 70, 11.4, 95, 'ven')
ucieta(S, 277, 70, 14, 97)
ucieta(S, wst[-1][0], wst[-1][1], 9, 100)

wygas('wd', 48, 364, 340, 32, 0, 368, 0, 392)
wygas('wp', 298, 50, 20, 345, 299, 0, 311, 0)

# ================================================================ panel: to samo miejsce od góry
F0 = 398
R_ = lambda *P_: [(x, F0 + y) for x, y in P_]
S.rect(8, F0, 364, 166, 9, fill='soft', fop=.35, stroke='cc', sw=1.2, sop=.55)
S.defs.append('<clipPath id="%s"><rect x="8.6" y="%s" width="362.8" height="164.8" rx="8.4"/></clipPath>' % (S.id('fr'), F0 + .6))
S.g('clip-path="url(#%s)"' % S.id('fr'))
# ściana miednicy
w1 = cr_pts(R_((86, 50), (84, 80), (84, 115), (88, 150), (94, 172)), 6)
bn = Polygon(w1 + [(62, F0 + 172), (62, F0 + 50)]).buffer(0)
S.path(gd(bn), fill=S.lingrad('fb', 64, 0, 74, 0, [(0, 'bone', 0), (1, 'bone', 1)], 'userSpaceOnUse'))
g = Polygon(w1 + [(x - 11, y) for x, y in w1][::-1]).buffer(0)
bryla(S, 'fm', g, baza='musc', ton='art', t0=.05, t1=.35, glebia=4, kontur=1.1, rzut=None, blask=.3, lekka=True)
S.path(lam([(x - 4, y) for x, y in w1]) + lam([(x - 7.5, y) for x, y in w1]), stroke='bg', sw=1, sop=.5)
# przymacicze między blaszkami
BP = R_((85, 66), (112, 69), (146, 68), (180, 62), (205, 51))
BT = R_((86, 150), (120, 142), (170, 137), (226, 138), (262, 141), (290, 141), (312, 141))
g = Polygon(cr_pts(BP, 6) + R_((224, 50), (312, 64)) + cr_pts(BT, 6)[::-1]).buffer(0)
S.path(gd(g), fill='bg')
S.path(gd(g), fill='soft3')
S.path(gd(g), fill='yel', fop=.12)
cx, cy, cr_ = 262, F0 + 109, 26.5
szp = nieregularna(cx, cy, cr_, cr_ * .97, 0, .012, 4, 3)
AT = R_((86, 112), (112, 108), (146, 107), (182, 109), (210, 113), (224, 106), (234, 112))
MO = R_((102, 141), (134, 131), (166, 117), (188, 101), (208, 82), (224, 60), (230, 48))
zaj = unary_union([LineString(cr_pts(AT, 8)).buffer(9), LineString(cr_pts(MO, 8)).buffer(9), szp.buffer(3)])
tluszcz4(S, g.difference(zaj).difference(box(296, 0, 400, 700)).buffer(-2), r=4.6, seed=3, op=.42, sw=.8, fop=.2)
S.path(''.join(smooth(R_(*q), False) for q in ([(92, 98), (130, 95), (170, 94)], [(92, 123), (130, 120), (150, 119)], [(196, 121), (214, 123), (232, 121)], [(204, 98), (220, 96), (234, 97)])), stroke='musc', sw=1.5, sop=.6)
for x, y, r in ((104, 119, 3.8), (122, 98, 4.2), (150, 95, 3.4), (208, 125, 4.4), (222, 122, 3.4), (222, 96, 4), (150, 131, 3.2)):
    S.ellipse(x, F0 + y, r * 1.2, r, fill='ven', stroke='cc', sw=1.2)
    S.ellipse(x, F0 + y, r * .75, r * .55, fill='bg', fop=.5)
# moczowód, tętnica nad nim, szyjka
c = cr_pts(MO, 8)
gmo = vtube(c, lambda a, t: 11)[0]
S.path(gd(gmo), fill='cc', fop=.16, attrs='transform="translate(2 3)"')
S.path(gd(gmo), fill='bg', stroke='cc', sw=3, extra='paint-order:stroke')
S.path(gd(gmo), fill='soft3')
S.path(gd(gmo), fill='yel', fop=.42)
S.path(lam(offset_poly(c, -2.4)), stroke='bg', sw=2, sop=.6)
S.ellipse(102, F0 + 141, 3.2, 6, fill='soft3', stroke='cc', sw=1.4, rot=-17)
S.ellipse(102, F0 + 141, 1.3, 2.8, fill='cc', fop=.7, rot=-17)
drzewo3(S, [(AT, 9.6, 7.6)], 'art', obrys=1.6, cien=.3, tol=.1)
kr1, kr2 = LineString(offset_poly(c, 5.5)), LineString(offset_poly(c, -5.5))
ga_ = LineString(cr_pts(AT, 8)).buffer(4.4)
for k_, w_ in (('bg', 2.6), ('cc', 1.2)):
    S.path(''.join(lam(list(q.intersection(ga_).coords)) for q in (kr1, kr2)), stroke=k_, sw=w_, dash='3 2.4', cap='butt')
S.path(gd(szp), fill='cc', fop=.15, attrs='transform="translate(2 3)"')
bryla(S, 'fs', szp, baza='musc', ton='art', t0=.02, t1=.36, glebia=8, kontur=0, rzut=None, blask=.35, lekka=True)
peczki4(S, szp.buffer(-2.5).difference(Point(cx, cy).buffer(9)), kat_do_linii(list(szp.exterior.coords)), n=60, L=8, w=1.2, op=.26, seed=8, odst=5)
szczelina(S, cx, cy, 9.5)
S.uz('fs', stroke='cc', sw=2)
S.rect(290, F0 + 58, 30, 100, fill=S.lingrad('fw', 292, 0, 311, 0, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse'))
S.rect(290, F0 + 58, 30, 100, fill=S.lingrad('fw2', 292, 0, 311, 0, [(0, 'soft', 0), (1, 'soft', .35)], 'userSpaceOnUse'))
# pęcherz: tylna część
PZ = R_((206, -6), (203, 20), (206, 44), (222, 60), (262, 66), (302, 62), (326, 46), (332, 20), (328, -6))
gp = W(PZ)
bryla(S, 'fp', gp, baza='musc', ton='art', t0=.03, t1=.32, glebia=5, kontur=1.7, rzut=(1.4, 2.4), blask=.25, lekka=True)
w = gp.buffer(-7)
S.path(gd(w.buffer(1.6)), fill='bg')
S.path(gd(w), fill='bg')
S.path(gd(w), fill='hi', fop=.6, stroke='cc', sw=1)
S.path(lam(w1), stroke='cc', sw=3)
S.path(lam(w1), stroke='oth', sw=1.7)
for q in (BP, BT):
    S.path(smooth(q, False), stroke='bg', sw=4.8)
    S.path(smooth(q, False), stroke='teal', sw=2.8)
S.eg()

if BEZ:
    zapiszT(S)
    sys.exit()

# ================================================================ podpisy
S.text(8, 20, 'Przymacicze', 14, 700)
S.text(372, 20, 'przekrój czołowy, widok od przodu', 11.5, 500, 'end', .8)
S.text(8, 38, '← przyśrodkowo', 11.5, 500, op=.8)
S.text(190, 38, 'strona lewa ciała', 11.5, 600, 'middle')
S.text(372, 38, 'bocznie →', 11.5, 500, 'end', .8)
S.text(196, 63, 'więzadło szerokie, odcięte', 12.5, 650, 'middle', fill='teal')
S.label(6, 116, ['brzeg', 'macicy'])
odnosnik(S, [(44, 112), (118.5, 125)])
S.label(6, 222, ['szyjka', 'macicy'])
odnosnik(S, [(49, 224), (92, 232)])
S.label(6, 322, 'pochwa')
odnosnik(S, [(50, 318), (116, 318)])
S.label(178, 104, ['splot żylny', 'maciczny'])
odnosnik(S, [(175, 104), (158, 112)])
S.label(376, 98, ['tętnica', 'maciczna'], None, 'end')
odnosnik(S, [(319, 100), (274, 110)])
S.label(376, 146, ['boczna', 'ściana', 'miednicy'], None, 'end')
odnosnik(S, [(328, 150), (295, 154)])
S.label(376, 232, 'moczowód', None, 'end')
odnosnik(S, [(313, 228), (197.5, 228)])
S.label(376, 266, ['więzadło', 'podstawowe', 'macicy'], None, 'end')
odnosnik(S, [(322, 262), (262, 258)])
S.label(376, 332, ['dno', 'miednicy'], None, 'end')
odnosnik(S, [(349, 328), (239, 317)])
S.label(166, 389, 'tętnica pochwowa')
odnosnik(S, [(180, 377), (137, 312)])
# wymiar: 2 cm
gd1 = S.marker('gw', 'cc', .8)
y = 243
S.path('M%s %sL%s %s' % (112, y, 164, y), stroke='bg', sw=4.4, sop=.9)
S.path('M%s %sL%s %s' % (139, y, 107, y), stroke='cc', sw=1.5, attrs='marker-end="%s"' % gd1)
S.path('M%s %sL%s %s' % (139, y, 171, y), stroke='cc', sw=1.5, attrs='marker-end="%s"' % gd1)
S.path('M103.5 234L103.5 250M174.5 238L174.5 250', stroke='cc', sw=1.2, dash='3 2', cap='butt')
S.rect(111, 250, 56, 16, 7, fill='bg', fop=.86)
S.text(139, 262, 'ok. 2 cm', 12.5, 700, 'middle')
gy = S.marker('gy', 'yel', 1.1)
S.path('M190 246Q190 258 184 268', stroke='bg', sw=6, sop=.9)
S.path('M190 246Q190 258 184 268', stroke='yel', sw=3, attrs='marker-end="%s"' % gy)
S.text(192, 278, 'do pęcherza', 11.5, 600)
# panel
S.text(18, F0 + 20, 'To samo miejsce od góry', 14, 700)
S.text(18, F0 + 35, 'przekrój poziomy, przód u góry', 11.5, 500, op=.8)
S.text(14, F0 + 100, ['ściana', 'miednicy'], 11.5, 600)
S.text(94, F0 + 55, 'blaszka przednia', 12.5, 650, fill='teal')
S.text(94, F0 + 158, 'blaszka tylna', 12.5, 650, fill='teal')
S.text(268, F0 + 30, ['pęcherz', 'moczowy'], 12.5, 650, 'middle')
S.label(364, F0 + 104, ['szyjka', 'macicy'], None, 'end')
odnosnik(S, [(320, F0 + 106), (280, F0 + 109)])
S.text(96, F0 + 91, 'tętnica', 12.5, 650)
odnosnik(S, [(138, F0 + 89), (146, F0 + 106)])
S.label(196, F0 + 158, 'moczowód')
odnosnik(S, [(194, F0 + 152), (157, F0 + 123)])
# ograniczenia przymacicza
S.text(8, 581, 'Ograniczenia przymacicza', 13, 700, halo=False)
for x, xw, y, a, b_ in ((8, 95, 599, 'przód i tył', 'blaszki więzadła szerokiego'), (8, 95, 615, 'przyśrodkowo', 'brzeg macicy, głównie szyjka'), (8, 95, 631, 'bocznie', 'ściana miednicy'),
                       (252, 284, 599, 'góra', 'krezka jajowodu'), (252, 284, 615, 'dół', 'dno miednicy')):
    S.text(x, y, a, 12.5, 650, halo=False)
    S.text(xw, y, b_, 11.5, 500, op=.85, halo=False)
zapiszT(S)
