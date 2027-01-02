import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T09_wspolne import *

H = 645
S = Svg('gardlo-zwieracze-bok', H, 'Zwieracze gardła z lewej strony: osiem części, ich początki na czaszce, żuchwie, języku, kości gnykowej i krtani oraz szew gardła z tyłu')
DX, DY = -9, 24

# ------------------------------------------------------------ włókna prowadzące: początek z przodu -> szew
G1 = [[(166.6, 108), (196, 121), (230, 114), (260, 95), ns(77)],
      [(166, 120), (196, 129), (230, 126), (262, 112), ns(94)],
      [(165, 131), (196, 137), (232, 137), (262, 127), ns(110)],
      [(166.6, 143), (196, 146), (232, 148), (262, 141), ns(127)]]
G2 = [[(164.6, 146), (196, 149), (232, 151), (262, 144), ns(130)],
      [(159, 163), (194, 164), (232, 167), (262, 163), ns(152)],
      [(152, 180), (190, 181), (230, 185), (262, 184), ns(176)]]
G3 = [[(151, 183), (190, 184), (230, 188), (262, 187), ns(180)],
      [(147, 192), (190, 194), (230, 199), (262, 200), ns(194)],
      [(145, 200), (190, 203), (230, 210), (262, 212), ns(208)]]
G4 = [[(146, 203), (190, 206), (230, 213), (262, 215), ns(211)],
      [(147, 212), (190, 215), (230, 222), (262, 226), ns(222)],
      [(149, 222), (190, 225), (230, 232), (262, 236), ns(234)]]
SR_G = [(146, 254), (170, 241), (202, 218), (236, 186), (264, 152), ns(130)]
G5 = [SR_G, [(148, 257), (174, 246), (206, 226), (240, 198), (266, 170), ns(151)], [(150, 262), (178, 249), (210, 230), (242, 208), (268, 187), ns(172)], [(153, 270), (184, 257), (214, 242), (244, 225), (268, 209), ns(196)]]
G6 = [[(156, 272), (186, 259), (214, 245), (244, 229), (268, 213), ns(200)], [(190, 262), (212, 254), (240, 246), (266, 238), ns(232)], [(222, 251), (240, 256), (262, 262), ns(268)],
      [(228, 249), (238, 266), (256, 290), ns(316)], [(226, 252), (232, 276), (248, 314), ns(358)]]
D_G = [(209, 305), (226, 292), (246, 266), (266, 234), ns(206)]
G7 = [D_G, [(203, 314), (226, 304), (250, 282), (270, 258), ns(238)], [(196, 325), (224, 319), (250, 304), (270, 288), ns(276)], [(186, 339), (220, 336), (250, 327), (268, 319), ns(312)],
      [(177, 354), (214, 354), (246, 350), (266, 346), ns(343)], [(171, 367), (208, 371), (244, 370), (264, 368), ns(366)]]
G8 = [[(186, 374), (208, 368), (244, 367), (262, 365), ns(363)], [(188, 390), (212, 390), (244, 391), (262, 392), ns(392)], [(194, 403), (214, 407), (240, 412), (260, 416), ns(417)]]


def szew(od):
    c = cr_pts(SZEW, 8)
    if od:
        S.g(S.clip('szewc', 'M250 %sH300V440H250Z' % od))
    c = resample(cr_pts(c, 4), 3)
    for w0, w1, k in ((4.7, 3.6, 'cc'), (2.6, 1.3, 'bg')):
        n = len(c)
        _, L, R, _, _ = vtube(c, lambda s, u: w0 if u < .86 else w0 + (w1 - w0) * (u - .86) / .14, 3)
        S.path(smooth(L[::5] + [L[-1]] + R[::-1][::5] + [R[0]], True), fill=k)
    if od:
        S.eg()


WAL = S.lingrad('wal', 140, 0, 286, 0, [(0, 'cc', .1), (.2, 'cc', 0), (.45, 'bg', .2), (.6, 'bg', .06), (.72, 'cc', .02), (.9, 'cc', .14), (1, 'cc', .34)], 'userSpaceOnUse')


def walec(u):
    S.add('<g %s>' % u.clip)
    S.rect(140, 60, 150, 365, fill=WAL)
    S.eg()
    u(stroke='cc', sw=1.5)


S.g('transform="translate(%s %s)"' % (DX, DY))

# ---------------------------------------------------------------- tło: pasma mięśnia przed szwem skrzydłowo-żuchwowym (bez podpisu)
mg = S.lingrad('pol', 118, 0, 160, 0, [(0, 'cc', 0), (1, 'cc', .8)], 'userSpaceOnUse')
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="80" y="100" width="100" height="110" style="mask-type:alpha"><rect x="80" y="100" width="100" height="110" style="fill:%s"/></mask>' % (S.id('polm'), mg))
S.g('mask="%s"' % S.ref('polm'))
P = [[(162, 146), (140, 140), (110, 138), (84, 140)], [(155, 170), (134, 164), (108, 162), (84, 163)], [(146, 196), (126, 188), (104, 186), (84, 186)]]
S.path(d_wl(P), fill='musc', fop=.3)
wlokna(S, P, 18, 5, moc=.8)
S.eg()

# ---------------------------------------------------------------- język (nasada) i tkanki między żuchwą a kością gnykową
jz = dseg([(96, 196), (150, 196), (176, 206), (206, 226), (214, 238)], [(214, 238), (190, 256), (164, 268), (138, 274)], [(138, 274), (124, 262), (108, 254), (84, 250)], [(84, 250), (96, 196)])
zj = S.lingrad('jzg', 96, 0, 132, 0, [(0, 'cc', 0), (1, 'cc', 1)], 'userSpaceOnUse')
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="80" y="180" width="150" height="110" style="mask-type:alpha"><rect x="80" y="180" width="150" height="110" style="fill:%s"/></mask>' % (S.id('jzm'), zj))
S.g('mask="%s"' % S.ref('jzm'))
u = uzyj(S, 'jezyk', jz)
u(fill='bg')
u(fill='musc', fop=.4)
S.add('<g %s>' % u.clip)
wlokna(S, [[(118, 216), (150, 226), (180, 226), (206, 222)], [(118, 236), (146, 246), (170, 246), (196, 236)], [(118, 262), (140, 266), (160, 264), (186, 254)]], 20, 6, moc=.7)
S.eg()
u(stroke='cc', sw=1.3)
S.eg()

# przestrzenie błoniaste krtani (tło)
S.path(smooth([(122, 286), (136, 292), (160, 278), (190, 268), (222, 252), (236, 262), (228, 300), (190, 300), (150, 302), (116, 306)], True), fill='soft', stroke='cc', sw=1, sop=.4)
S.path(smooth([(134, 372), (160, 372), (200, 368), (206, 378), (180, 388), (142, 394)], True), fill='soft', stroke='cc', sw=1, sop=.4)

# ---------------------------------------------------------------- przełyk i tchawica
zg = zanik(S, 'pz', 400, 401, 440, 474)
S.g(zg)
PRZ = [[(214, 400), (216, 430), (217, 482)], [(230, 404), (232, 430), (232, 482)], [(256, 408), (256, 430), (255, 482)], [(275, 408), (273, 430), (271, 482)]]
miesien(S, 'przelyk', PRZ, ton=.5, n=30, seed=3, rzut=None)
tchawica(S)
S.eg()

# ---------------------------------------------------------------- ściana gardła
BOK = dseg([(166, 66), (168, 100), (166, 140), (152, 180), (146, 204), (149, 224), (150, 262), (186, 262), (214, 262), (206, 306), (170, 366), (190, 384), (194, 404), (214, 408), (250, 416), (274, 424)], SZEW[::-1])
bl = dseg([(177, 50), (170, 84), (166.6, 110)], [(166.6, 110), (196, 124), (232, 118), (262, 98), ns(80)], [ns(80), ns(66), (281, 50)])
ub = uzyj(S, 'blona', bl)
ub(fill='bg')
ub(fill='soft3', fop=.5)
S.add('<g %s>' % ub.clip)
miekki(S, Polygon([(170, 100), (196, 116), (232, 110), (262, 90), (284, 70), (284, 60), (262, 80), (232, 98), (196, 104), (172, 90)]), 'yel', .2, 5)
miekki(S, Polygon([(186, 74), (232, 70), (250, 74), (232, 92), (200, 96), (186, 90)]), 'bg', .85, 5)
S.eg()
ub(stroke='cc', sw=1.1, sop=.5)

GORNY = G1 + G2 + G3 + G4
gd = dseg(G1[0], [ns(77), ns(130), ns(180), ns(234)], G4[-1][::-1], [(149, 222), (146, 210), (145, 200), (147, 192), (152, 180), (159, 163), (164.6, 146)], [(164.6, 146), (165, 131), (166.6, 108)])
ug = miesien(S, 'gorny', GORNY, gd, ton=.44, n=78, seed=11, rzut=(0, -1, 2.4, .2), swiatlo=.3, scieg=dict(konce=((0, .1), (1, .94)), n=20, op=.6))
S.add('<g %s>' % ug.clip)
for g in (G1[-1], G2[-1], G3[-1]):
    S.path(smooth([(x, y + 1.4) for x, y in g]), stroke='cc', sw=1.3, sop=.62)
    S.path(smooth([(x, y + 2.8) for x, y in g]), stroke='bg', sw=1.2, sop=.6)
S.eg()

walec(ug)
# szew skrzydłowo-żuchwowy
S.path(smooth(SZEW_SZ), stroke='cc', sw=5.6, sop=.85)
S.path(smooth(SZEW_SZ), stroke='bg', sw=3.6)
zuchwa_trzon(S)

# ---------------------------------------------------------------- mięsień rylcowo-gardłowy i wyrostek rylcowaty
szew(0)
RY = [[(292, 74), (274, 107), (255, 134), (233, 165), (208, 200), (176, 246)], [(295.6, 75), (280, 111), (261, 139), (239, 169), (215, 204), (186, 250)], [(300, 76), (287, 113), (267, 143), (245.6, 173), (222, 208), (196, 254)]]
miesien(S, 'ryl', RY, ton=.42, ton2=0, n=18, seed=21, sk=.35, scieg=dict(konce=((0, .3),), n=6, op=.7), rzut=(-1.4, 2.6, 2.4, .32), po=lambda: S.rect(170, 70, 140, 200, fill='mix', fop=.42))
wy = [(294, 48), (293.6, 58), (291, 72), (285, 86), (276, 101), (269, 112), (265, 119.4), (267.6, 120.4), (274, 113.6), (284, 101.6), (295, 88), (302, 75), (305.6, 60), (306, 48)]
kosc(S, 'wyr', smooth(wy) + 'Z', sk=.38)
szkielet_gora(S)

# ---------------------------------------------------------------- zwieracz środkowy, kość gnykowa, krtań, zwieracz dolny
sd = dseg(SR_G, [ns(126), ns(200), ns(280), ns(358)], G6[-1][::-1], [(226, 252), (200, 262), (176, 270), (153, 270), (148, 262), (146, 254)])
us = miesien(S, 'srodkowy', G5 + G6, sd, ton=.78, n=70, seed=31, rzut=(0, -1, 3.4, .42), swiatlo=.32, scieg=dict(konce=((0, .14), (1, .95)), n=18, op=.6))
S.path(smooth([(x, y + 1.6) for x, y in G5[-1]]), stroke='cc', sw=1.3, sop=.6)
S.path(smooth([(x, y + 3) for x, y in G5[-1]]), stroke='bg', sw=1.2, sop=.5)
walec(us)
gnykowa(S)
tarczowata(S)
pierscieniowata(S)
dd = dseg(D_G, [ns(206), ns(280), ns(366)], G7[-1][::-1], KRESA[::-1])
d8 = dseg(G8[0], [ns(363), ns(392), ns(417)], G8[-1][::-1], [(194, 403), (188, 390), (186, 374)])
up_ = miesien(S, 'pierscienny', G8, d8, ton=1, ton2=.24, n=40, seed=51, rzut=(-1, 1.2, 2.2, .26), swiatlo=.32, scieg=dict(konce=((0, .14),), n=9, op=.6))
walec(up_)
ud = miesien(S, 'dolny', G7, dd, ton=1, ton2=.1, n=76, seed=41, rzut=(-1, -1, 3.8, .45), swiatlo=.32, scieg=dict(konce=((0, .1), (1, .95)), n=18, op=.6))

walec(ud)
# szew gardła
szew(125)
galaz_kreski(S)
S.eg()
podpisy(S)

# ---------------------------------------------------------------- podpisy (układ rysunku)
S.text(12, 20, 'Zwieracze gardła z boku', size=14, weight=700)
S.text(368, 20, '← przód · widok z lewej strony', size=11.5, weight=500, anchor='end', op=.8)
S.text(186, 50, 'błona gardłowo-podstawna', anchor='middle')
S.leader([(200, 55), (206, 112)])
S.text(368, 50, 'guzek gardłowy', anchor='end')
S.leader([(300, 55), (272.6, 90)])
S.path('M12 64H34', stroke='cc', sw=1.5, sop=.62, dash='5 4')
S.text(12, 80, ['usunięta gałąź', 'żuchwy'], size=11.5, weight=500, op=.85)
odn(S, (12, 126), ['haczyk', 'skrzydłowy'], (161, 169), wiersz=1)
odn(S, (12, 168), ['szew skrzydłowo-', '-żuchwowy'], (150.4, 181), wiersz=1)
S.text(44, 230, 'żuchwa')
odn(S, (12, 286), 'nasada języka', (150, 257))
odn(S, (12, 306), 'róg mniejszy', (134.6, 279), pkt=[(113, 287)])
odn(S, (12, 327), 'kość gnykowa', (121, 304))
odn(S, (12, 362), ['chrząstka', 'tarczowata'], (134, 358))
odn(S, (12, 402), 'kresa skośna', (173, 362))
odn(S, (12, 430), ['chrząstka', 'pierścieniowata'], (152, 419))
odn(S, (12, 474), 'tchawica', (152, 470))
odn(S, (368, 104), ['wyrostek', 'rylcowaty'], (290, 100), strona='right')
odn(S, (368, 148), ['mięsień', 'rylcowo-', '-gardłowy'], (263, 150.6), strona='right')
odn(S, (368, 218), ['szew', 'gardła'], (277, 214), strona='right')
odn(S, (368, 284), ['róg większy', 'kości', 'gnykowej'], (196, 283.6), strona='right')
odn(S, (368, 474), 'przełyk', (241, 470), strona='right')

KOL = {'g': ('musc', .46), 's': ('musc', .78), 'd': ('art', .85)}
for n, x, y in ((1, 200, 135), (2, 184, 165), (3, 176, 193.4), (4, 174, 213.6), (5, 228, 215), (6, 250, 238), (7, 240, 330), (8, 236, 389)):
    S.num(x + DX, y + DY, n, r=8)

# ---------------------------------------------------------------- legenda
S.path('M12 496H368', stroke='cc', sw=1, sop=.3)
y = 514


def grupa(y, kol, nazwa, skad, el):
    S.rect(12, y - 10, 12, 12, 3, fill='bg')
    S.rect(12, y - 10, 12, 12, 3, fill=kol[0], fop=kol[1], stroke='cc', sw=1.1)
    S.text(30, y, nazwa)
    S.text(30 + szer(nazwa, 12.5, 650) * .9 + 5, y, skad, size=11.5, weight=500, op=.8)
    for i, (n, t) in enumerate(el):
        X, Y = 38 + (i % 2) * 168, y + 18 + (i // 2) * 18.4
        S.num(X, Y - 4.2, n, r=7.6)
        S.text(X + 12, Y, t, size=11.5, weight=500)
    return y + 18 + ((len(el) + 1) // 2) * 18.4 + 3


y = grupa(y, KOL['g'], 'zwieracz górny', '– od czaszki, żuchwy i języka', [(1, 'skrzydłowo-gardłowa'), (2, 'policzkowo-gardłowa'), (3, 'żuchwowo-gardłowa'), (4, 'językowo-gardłowa')])
y = grupa(y, KOL['s'], 'zwieracz środkowy', '– od kości gnykowej', [(5, 'chrząstkowo-gardłowa'), (6, 'rożkowo-gardłowa')])
y = grupa(y, KOL['d'], 'zwieracz dolny', '– od krtani', [(7, 'tarczowo-gardłowa'), (8, 'pierścienno-gardłowa')])
print('koniec legendy', y)

zapisz9(S)
