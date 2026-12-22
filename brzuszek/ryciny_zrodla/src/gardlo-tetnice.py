"""gardlo-tetnice: tętnice gardła i podniebienia z lewej strony; szkielet jak w gardlo-zwieracze-bok."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T09_wspolne import *

H = 688
S = Svg('gardlo-tetnice', H, 'Tętnice gardła i podniebienia z lewej strony: gardłowa wstępująca, podniebienna wstępująca i zstępująca, tarczowa dolna')
DX, DY = -9, 8


def drzewo(lista, kolor='art', tint=None, top=.3, obrys=1.3, swiatlo=.5, cien=.16, op=None):
    """Naczynia bez szwów: lista (pts, w0, w1[, płaski początek]); obrys cienieje z naczyniem."""
    ob = lambda w: obrys * min(1, .34 + .2 * w)
    G, O, hl = [], [], []
    for it in lista:
        pts, w0, w1 = it[:3]
        c = cr_pts(pts, 10)
        w = lambda s, t: w0 + (w1 - w0) * t
        G.append(vtube(c, w)[0].union(Point(c[-1]).buffer(w1 / 2)))
        O.append(vtube(c, lambda s, t: w(s, t) + 2 * ob(w(s, t)))[0].union(Point(c[-1]).buffer(w1 / 2 + ob(w1))))
        if w0 >= 2.6:
            of = offset_poly(resample(c, 3), min(w0, 9) * .18)
            k = len(of) if w1 > 2 else max(3, int(len(of) * (w0 - 1.6) / max(.1, w0 - w1)))
            hl.append((of[1:max(3, min(k, len(of) - 1))], max(.7, (w0 + w1) * .1)))
    gl = lambda g: g.buffer(.5).buffer(-1).buffer(.5)
    d, do = geom_d(gl(unary_union(G)), .13), geom_d(gl(unary_union(O)), .13)
    if op:
        S.g('style="opacity:%s"' % op)
    if cien:
        S.path(do, fill='cc', fop=cien, attrs='transform="translate(1.2 1.9)"')
    S.path(do, fill='cc', fop=.92)
    S.path(d, fill=kolor)
    if tint:
        S.path(d, fill=tint, fop=top)
    for of, w in hl:
        S.path(smooth(of[::3] + [of[-1]]), stroke='bg', sw=round(w, 1), sop=swiatlo)
    if op:
        S.eg()


def kikut(x, y, r, kat):
    S.ellipse(x, y, r, r * .46, fill='art', stroke='cc', sw=1.3, rot=kat)
    S.ellipse(x, y, r * .6, r * .24, fill='cc', fop=.5, rot=kat)


S.g('transform="translate(%s %s)"' % (DX, DY))
# =============================================================== ściana gardła: jedna gładka cewa ze śladem włókien
GPRZ = [(168, 64), (166, 100), (165, 140), (156, 172), (148, 200), (150, 226), (158, 252), (176, 268), (196, 284), (206, 306), (206, 340), (204, 372), (212, 408)]
GTYL = [(281, 64), (283, 88), (285, 130), (286, 180), (285.4, 230), (284, 280), (281.6, 330), (278, 380), (274, 424)]
PRZE = [[(214, 400), (216, 430), (217, 520)], [(230, 404), (232, 430), (232, 520)], [(256, 408), (256, 430), (255, 520)], [(275, 408), (273, 430), (271, 520)]]
zg = zanik(S, 'pz', 400, 401, 450, 486)
S.g(zg)
miesien(S, 'przelyk', PRZE, ton=.24, n=20, seed=3, rzut=None, kontur=1.3, moc=.2, ciemno=.16)
S.g('style="opacity:.6"')
tchawica(S, dol=490)
S.eg()
S.eg()
gd = dseg([(281, 60), (168, 60)], GPRZ, [(212, 408), (240, 418), (274, 424)], GTYL[::-1])
ug = uzyj(S, 'gar', gd)
cien_rzucony(S, ug, 1.4, 1, 2.4, .14, 3)
ug(fill='bg')
ug(fill='musc', fop=.2)
S.add('<g %s>' % ug.clip)
WL = [[(160, 104), (200, 118), (244, 108), (285, 76)], [(156, 170), (200, 172), (244, 170), (287, 156)], [(148, 226), (200, 232), (244, 226), (287, 206)], [(176, 268), (210, 256), (250, 236), (286, 214)],
      [(206, 300), (226, 296), (256, 276), (286, 250)], [(200, 350), (226, 346), (256, 336), (284, 322)], [(206, 408), (230, 410), (256, 412), (278, 414)]]
wlokna(S, WL, 60, 7, moc=.55)
S.rect(140, 60, 150, 365, fill=S.lingrad('wal', 146, 0, 286, 0, [(0, 'cc', .08), (.3, 'bg', .1), (.5, 'bg', .3), (.72, 'cc', .02), (1, 'cc', .24)], 'userSpaceOnUse'))
S.eg()
ug(stroke='cc', sw=1.4, sop=.75)

# =============================================================== kości: podstawa czaszki, blaszka pionowa i podniebienie twarde, wyrostek skrzydłowaty
KP = [[(134, 50), (134, 92), (132, 112), (126, 122), (110, 125.6), (84, 126), (60, 124), (30, 121)], [(30, 121), (30, 134)], [(30, 134), (60, 135.6), (90, 137), (118, 137.4), (140, 137), (150, 135.6), (155, 132.4)], [(155, 132.4), (151, 128), (147.6, 118), (147, 96), (147, 50)]]
mg = S.lingrad('kpg', 44, 0, 84, 0, [(0, 'cc', 0), (1, 'cc', 1)], 'userSpaceOnUse')
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="20" y="50" width="250" height="180" style="mask-type:alpha"><rect x="20" y="50" width="250" height="180" style="fill:%s"/></mask>' % (S.id('kpm'), mg))
S.g('mask="%s"' % S.ref('kpm'))
# błona śluzowa pod podniebieniem twardym i podniebienie miękkie (w głębi, widoczne przez ścianę)
PM = dseg([(30, 133), (90, 136), (150, 134.6)], [(150, 134.6), (168, 134.6), (186, 139), (200, 150), (208.6, 166), (212.4, 184), (211.6, 197), (208, 201.6), (204, 198), (200.4, 186), (192, 173), (179, 163.4), (164, 156.6), (148, 151)], [(148, 151), (110, 149.4), (70, 148), (30, 145)], [(30, 145), (30, 133)])
pm = uzyj(S, 'pm', PM)
cien_rzucony(S, pm, 1, 2, 2, .2, 3)
S.eg()
kosc(S, 'skrz', dseg(*SKRZ), sk=.42, kontur=1.6)
S.g('mask="%s"' % S.ref('kpm'))
pm(fill='bg')
pm(fill='musc', fop=.42)
S.add('<g %s>' % pm.clip)
cien_swiatlo(S, pm, 'art', .4, .4, .7, .16)
S.eg()
pm(stroke='cc', sw=1.3)
kosc_przekroj(S, 'kp', KP, step=5, r=1.3, seed=6, kontur=1.5, margines=2.4, sk=.4)
S.eg()
szkielet_gora(S, skrz=False, lewo=98)
# łuk gardłowo-podniebienny – cichy fałd na ścianie
smuga = lambda p, w, k, o, r: pasmo(S, p, w, k, o, r)
smuga([(208, 186), (214, 204), (219, 226), (222, 250)], 6, 'art', .3, 1.6)
smuga([(206.6, 186), (212.4, 204), (217.4, 226), (220.4, 250)], 3, 'bg', .7, 1)

# =============================================================== kość gnykowa i krtań (blado)
MB1 = smooth([(122, 286), (136, 292), (160, 278), (190, 268), (222, 252), (234, 262), (228, 300), (190, 300), (150, 302), (116, 306)], True)
MB2 = smooth([(134, 372), (160, 372), (200, 368), (206, 378), (180, 388), (142, 394)], True)
S.path(MB1 + MB2 + dseg(*TAR) + dseg(*PIER) + smooth(GN_TRZON, True), fill='bg', extra='fill-rule:nonzero')
S.g('style="opacity:.8"')
for q in (MB1, MB2):
    S.path(q, fill='soft', stroke='cc', sw=1, sop=.3)
S.eg()
gnykowa(S)
S.g('style="opacity:.8"')
tarczowata(S, kresa=False)
pierscieniowata(S)
S.eg()
# płat gruczołu tarczowego (bez podpisu)
pt = uzyj(S, 'pt', smooth([(207, 342), (215, 350), (223, 366), (229, 386), (231, 406), (227, 422), (215, 429), (199, 427), (185, 419), (181, 410), (189, 398), (197, 382), (201, 362), (203, 348)], True))
pt(fill='bg', fop=.55)
pt(fill='musc', fop=.2)
pt(stroke='cc', sw=1.1, sop=.45)

# żuchwa: sam zarys
ZU = [(98, 181.6), (112, 180.6), (128, 179.6)] + GALAZ_L[:-1] + [(141, 236), (120, 237), (100, 240)]
S.path(smooth(ZU), stroke='cc', sw=1.3, sop=.5, dash='5 4')

# =============================================================== tętnice – od najgłębszych
# 4: tarczowa dolna (część poprzeczna za szyjną wspólną)
drzewo([([(296, 446), (295.6, 432), (293.6, 417), (286, 406), (273, 401), (258, 401), (244, 404)], 6.6, 3.4),
        ([(252, 402), (247, 392), (246, 378), (250, 364)], 2.6, 1.5), ([(246.6, 385), (240, 374), (238, 362)], 1.8, 1.2), ([(249, 402), (247, 415), (244, 428), (244, 442)], 2.4, 1.4), ([(246, 403.6), (236, 400), (225, 401)], 3, 1.6)], tint='mix', top=.4)
# 1: gardłowa wstępująca
G1_ = [([(242.6, 259), (253, 247), (262, 228), (272, 200), (278, 176), (281, 148), (281, 116), (277, 92), (271, 74)], 5, 2.6),
       ([(275.4, 188), (262, 188), (246, 189), (233, 193), (224, 200), (217.6, 209)], 2.4, 1.2), ([(236, 191.6), (227, 190), (219, 184)], 1.5, 1),
       ([(281, 152), (266, 148), (252, 141), (240, 130)], 2.4, 1.2), ([(256, 143.4), (246, 146), (236, 146)], 1.5, 1),
       ([(279, 100), (268, 88), (254, 80), (238, 78)], 2.2, 1.1), ([(262, 84.4), (250, 86), (240, 86)], 1.4, 1),
       ([(260, 236), (254, 262), (246, 294), (241, 320), (240, 346)], 2.6, 1.2), ([(244, 302), (234, 314), (229, 330)], 1.6, 1)]
c1 = cr_pts(G1_[0][0], 10)
S.path(smooth(c1[::6] + [c1[-1]]), stroke='bg', sw=11.4, sop=.8)
S.path(smooth(c1[::6] + [c1[-1]]), stroke='hi', sw=9.8, sop=.9)
drzewo(G1_, 'art')
# 2: podniebienna wstępująca (z twarzowej)
drzewo([([(222, 222), (215, 208), (210, 190), (207, 168), (203, 150), (194, 142), (184, 143)], 3.4, 1.8), ([(207, 166), (214, 150), (217, 134), (216, 120)], 2.2, 1.2), ([(215.6, 144), (224, 136), (230, 128)], 1.5, 1), ([(205, 156), (200, 160), (199, 168)], 1.4, 1)], tint='yel', top=.42)
# szyjna wewnętrzna: półprzezroczysta, bez gałęzi
CI = [(264, 304), (273, 284), (281, 260), (285, 226), (286, 180), (286, 130), (288, 92), (291, 54)]
ci, cl, cr_, _, _ = vtube(cr_pts(CI, 12), lambda s, t: 15 - 3 * min(1, t * 4), 2)
dci = smooth(cl[::8] + [cl[-1]] + cr_[::-1][::8] + [cr_[0]], True)
uci = uzyj(S, 'ci', dci)
S.add('<g %s>' % S.clip('cik', 'M200 84L283 69L287.6 63.8L296 60.8L312 62.8L320 330L200 330Z'))
uci(fill='bg', fop=.3)
uci(fill=S.lingrad('cig', 0, 244, 0, 300, [(0, 'art', .24), (1, 'art', 1)], 'userSpaceOnUse'))
S.add('<g %s>' % uci.clip)
miekka_linia(S, uci.h, 'art', 4, 1.6, .4, '', 3)
S.path(smooth(cl[4::10]), stroke='bg', sw=2.4, sop=.6, attrs='transform="translate(3 0)"')
S.eg()
uci(stroke='cc', sw=1.5, sop=.85)
S.eg()
# 3: podniebienna zstępująca – odcinek w kanale kostnym
kan = [(152, 78), (143.4, 80), (140.6, 90), (140.4, 108), (140.4, 128)]
cc_ = cr_pts(kan, 10)
S.path(smooth(cc_[::4]), stroke='bg', sw=7, sop=.8)
S.path(smooth(cc_[::4]), stroke='art', sw=3.8, sop=.55)
_, kl, kr, _, _ = vtube(cc_, lambda s, t: 5, 2)
S.path(smooth(kl[::5]) + smooth(kr[::5]), stroke='cc', sw=1.1, dash='3 2.4', cap='butt')
# podobojczykowa z pniem tarczowo-szyjnym
drzewo([([(272, 478.6), (283, 474), (297, 470), (314, 471), (328, 479), (337, 492)], 16.6, 15.6), ([(296, 468), (296, 455), (296, 443)], 9, 7.2), ([(297, 453), (305, 444), (316, 440)], 5, 4.2)], obrys=1.4)
CC = [(268.6, 498), (274, 470), (276, 436), (274, 400), (269, 360), (264.6, 326), (261, 296), (254, 284)]
# szyjna wspólna, szyjna zewnętrzna z twarzową, językową i tarczową górną, szczękowa
drzewo([([(260, 296), (250, 280), (243, 258), (241, 232), (243, 200), (248, 166), (253, 132), (256, 104)], 11.6, 8.2), ([(256, 106), (257, 92), (259, 80)], 6, 5.4),
        ([(242, 236), (232, 224), (218, 219), (204, 222), (190, 232), (174, 243), (158, 247), (146, 243)], 6.4, 5),
        ([(243, 256), (232, 248), (220, 247), (208, 250)], 5.6, 4.8),
        ([(256, 108), (253, 99), (244, 95.4), (230, 95), (214, 96), (196, 93), (178, 84), (162, 78), (150, 78)], 6.4, 4.6),
        ([(252, 284), (243, 279), (234, 281), (227, 290)], 5.6, 4.8), (CC, 15, 16)], obrys=1.4)
drzewo([([(140.4, 126), (139.6, 136), (132, 141.6), (114, 142.4), (94, 142), (74, 141)], 3.8, 1.8), ([(140.4, 130), (145, 139), (156, 143.4), (170, 146.4), (182, 151)], 2.6, 1.3), ([(143, 136), (152, 139.4), (166, 140.4), (178, 143)], 2, 1.2)], tint='bg', top=.22)
S.circle(183, 145.4, 4.6, fill='hi', stroke='cc', sw=1.3)
kikut(338.4, 494, 8.4, 148)
kikut(268.2, 499.4, 8.2, 11)
S.eg()
podpisy(S)
S.text(12, 20, 'Tętnice gardła i podniebienia', size=14, weight=700)
S.text(368, 20, '← przód · widok z lewej strony', size=11.5, weight=500, anchor='end', op=.8)
B = lambda x, y: (x + DX, y + DY)
S.text(204, 40, 'szczękowa', anchor='middle')
S.leader([(204, 44), B(213, 96)])
odn(S, (9, 72), ['podniebienna', 'zstępująca'], B(140.4, 98), wiersz=1)
odn(S, (9, 108), ['podniebienie', 'twarde'], B(88, 131), wiersz=1)
odn(S, (9, 176), ['podniebienna', 'większa'], B(104, 142.4), wiersz=0)
odn(S, (9, 213), ['podniebienne', 'mniejsze'], B(157, 143.6), wiersz=0)
odn(S, (9, 250), ['podniebienie', 'miękkie'], B(196, 160), wiersz=0)
odn(S, (9, 287), ['podniebienna', 'wstępująca'], B(209.4, 187), wiersz=0)
odn(S, (9, 324), 'twarzowa', B(148, 244), pkt=[(98, 288)])
# piętra zaopatrzenia wzdłuż tylnego brzegu gardła
for y0, y1, k in ((68, 236, 'mix'), (242, 422, 'oth')):
    S.rect(294, y0 + DY, 4.6, y1 - y0, 2.3, fill=k, fop=.85, stroke='cc', sw=1)
for y, nm, nn in ((86, 'góra gardła', (1, 2, 3)), (298, 'dół gardła', (1, 4))):
    S.text(306, y, nm, size=12.5, weight=650)
    for i, n in enumerate(nn):
        S.num(314 + i * 19, y + 14, n, r=7.6, fill='hi')
odn(S, (375, 140), ['szyjna', 'wewnętrzna'], B(286, 146), strona='right', wiersz=0)
odn(S, (375, 188), ['gardłowa', 'wstępująca'], B(275, 189), strona='right', wiersz=0, sub='główna')
odn(S, (375, 250), ['szyjna', 'zewnętrzna'], B(243, 258), strona='right', wiersz=0)
odn(S, (375, 346), ['szyjna', 'wspólna'], B(268, 352), strona='right', wiersz=0)
odn(S, (375, 386), ['tarczowa', 'dolna'], B(290, 411), strona='right', wiersz=0)
odn(S, (375, 424), ['pień', 'tarczowo-', '-szyjny'], B(296, 457), strona='right', wiersz=1)
S.text(375, 526, 'podobojczykowa', anchor='end')
S.leader([(322, 513), B(317, 473)])
for n, x, y in ((1, 264.6, 224), (2, 207.4, 170), (3, 140.4, 114), (4, 295.6, 432)):
    S.num(x + DX, y + DY, n, r=7.8, fill='hi')
S.path('M12 538H368', stroke='cc', sw=1, sop=.3)
y = 557
for n, a, b0, b in ((1, 'gardłowa wstępująca', 'całe gardło, łuk gardłowo-podniebienny', []), (2, 'podniebienna wstępująca', 'z twarzowej', ['góra gardła, podniebienie miękkie']),
                    (3, 'podniebienna zstępująca', 'ze szczękowej', ['góra gardła; większa – podniebienie twarde,', 'mniejsze – podniebienie miękkie']), (4, 'tarczowa dolna', 'z podobojczykowej: dół gardła', [])):
    S.num(20, y - 4.2, n, r=7.8, fill='hi')
    S.text(34, y, a)
    S.text(34 + szer(a, 12.5, 650) * .9 + 6, y, b0, size=11.5, weight=500, op=.8)
    for i, q in enumerate(b):
        S.text(34, y + 14.4 + i * 13.8, q, size=11.5, weight=500, op=.8)
    y += 16.6 + 13.8 * len(b) + 3
S.circle(20, y - 4, 4.8, fill='hi', stroke='cc', sw=1.3)
S.text(34, y, 'zespolenie podniebiennych mniejszych z wstępującą', size=11.5, weight=500, op=.8)
print('dół', y)
zapisz9(S)
