from _P2_watroba import *
FINAL = 'final' in sys.argv
NAP = 'bez' not in sys.argv
S = Rys('watroba-dolna', 560, 'Powierzchnia dolna wątroby widziana od dołu: bruzdy w kształcie litery H, wnęka wątroby, płat czworoboczny i ogoniasty')


def bruzda(name, g, op=.42, hi=.5):
    """wklęsła bruzda: miękki cień wokół krawędzi, ciemne ściany, ciche podświetlenie dna"""
    d = gd(g)
    S.ks(name, d)
    for w_, o in ((9, .035), (6, .05), (3, .08)):
        S.uz(name, stroke='cc', sw=w_, sop=o)
    S.uz(name, fill='art', fop=.55)
    S.uz(name, fill='cc', fop=op)
    S.wyt(name)
    S.path(gd(g.buffer(-3)), fill='hi', fop=hi * .5)
    S.path(gd(g.buffer(-4.6)), fill='hi', fop=hi * .5)
    for w_, o in ((8, .1), (4, .16)):
        S.uz(name, stroke='cc', sw=w_, sop=o, tr=(1.4, 2))
    S.eg()
    S.path(d, stroke='bg', sw=1.4, sop=.38, attrs='transform="translate(1.1 1.5)"')
    S.uz(name, stroke='cc', sw=1.1, sop=.7)


# ================= WĄTROBA =================
bryla(S, 'wat', WAT, ton='musc', t0=.5, t1=1, glebia=20, kontur=2, rzut=(2.4, 4), rzut_op=.12, blask=.4, ciemny=.05)
S.wyt('wat')
# łagodne wypukłości płatów
for n, x, y, r, o in (('w1', 84, 176, 74, .3), ('w2', 210, 128, 34, .26), ('w3', 300, 124, 46, .24)):
    g = S.radgrad(n, x, y + DY, r, [(0, 'bg', o), (.55, 'bg', o * .4), (1, 'bg', 0)], units='userSpaceOnUse')
    S.circle(x, y + DY, r, fill=g)
kropki(S, WAT.buffer(-8).difference(unary_union([DOL_PEC, WNE, LP, LT, RYN, OGO, TYLN]).buffer(5)), 150, .75, 'cc', .14, seed=12)
# powierzchnia tylna: szorstka, bez otrzewnej
S.path(gd(TYLN), fill='bg', fop=.5)
S.path(gd(TYLN), fill='soft', fop=.55)
kropki(S, TYLN.buffer(-2.5), 90, .85, 'musc', .8, seed=5)
S.eg()
S.path(gd(TYLN.boundary.intersection(WAT.buffer(-3)).difference(RYN.buffer(2))), stroke='teal', sw=1.5, sop=.8)

bruzda('dpe', DOL_PEC, .3, .4)
bruzda('ryn', RYN, .3, .4)
bruzda('lp', unary_union([LP, LT, WNE]).buffer(1.5).buffer(-1.5), .4, .62)
S.uz('wat', stroke='cc', sw=2)

# ================= PŁAT OGONIASTY =================
bryla(S, 'ogo', OGO, ton='musc', t0=.4, t1=.85, glebia=9, kontur=0, rzut=(1.4, 2.4), rzut_op=.22, blask=.45)
S.path(gd(OGO.boundary.difference(box(0, 0, 166, 400))), stroke='cc', sw=1.5)
pol = S.lingrad('pol', 156, 0, 176, 0, [(0, 'musc', .8), (1, 'musc', 0)], 'userSpaceOnUse')
S.path(gd(OGO.intersection(box(150, 0, 178, 400))), fill=pol)

# ================= WIĘZADŁA I NACZYNIA =================
LV = pas(q_([(246, 200), (245, 224), (237, 243), (221, 259), (202, 270), (188, 276)]), 5.4, 4.4)
bryla(S, 'lv', LV, baza='bone', ton='yel', t0=.02, t1=.25, glebia=3, kontur=1.2, rzut=(1, 1.6), rzut_op=.25, lekka=True)
# żyła główna dolna: dolny koniec przecięty (ku widzowi), górny przy tylnym brzegu
ZGD = pas(q_([(173, 246), (177, 264), (183, 294)]), 25, 27)
ZWL = pas(q_([(186, 281), (196, 276.5), (205, 270)]), 9.5, 6)
U_ = gladz(ZGD.union(ZWL), 1.2)
bryla(S, 'zgd', U_, baza='ven', ton='cc', t0=0, t1=.14, glebia=8, kontur=1.6, rzut=(1.5, 2.2), rzut_op=.2, blask=.4)
el = elipsa(173, 245 + DY, 12.6, 7.2, -10)
S.path(gd(el), fill='ven', stroke='cc', sw=1.6)
wkleslosc(S, 'zgo', elipsa(173, 245 + DY, 9.8, 4.9, -10), dno='ven', op=.55, glebia=4, kontur=.9)
S.path(gd(elipsa(182.8, 293.6 + DY, 13.4, 4.2, -11)), fill='ven', stroke='cc', sw=1.4)
S.path(gd(elipsa(182.8, 293.6 + DY, 10.6, 2.6, -11)), fill='cc', fop=.45)

# wnęka: od tyłu (dół rysunku) ku przodowi: żyła wrotna, tętnica, przewód
GR = S.clip('grw', gd(unary_union([WNE.buffer(1.2), box(236, 184 + DY, 253, 202 + DY)]), .1))
S.add('<g %s>' % GR)
rysuj_rurki(S, [(q_([(208, 206), (196, 203.5), (180, 201), (160, 196)]), 13.5, 11), (q_([(208, 206), (224, 203.5), (240, 200), (249, 193), (262, 186)]), 9.4, 7)], 'mix', 1.4)
rysuj_rurki(S, [(q_([(214, 197), (202, 194.5), (190, 193.5), (178, 190), (166, 184)]), 3.8, 2.8), (q_([(214, 197), (226, 194.5), (240, 191), (262, 184)]), 3.4, 2.4)], 'art', 1.2)
rysuj_rurki(S, [(q_([(199, 190), (190, 187), (180, 184), (166, 176)]), 4.4, 3.4), (q_([(199, 190), (212, 187.5), (228, 186), (242, 184), (262, 178)]), 4, 2.8)], 'grn', 1.2)
S.eg()
for x, y, r, k in ((208, 207, 8.6, 'mix'), (214.5, 197.6, 3.5, 'art'), (199, 191, 4.1, 'grn')):
    S.circle(x + .8, y + DY + 1.4, r, fill='cc', fop=.25)
    S.circle(x, y + DY, r, fill=k, stroke='cc', sw=1.3)
    S.circle(x, y + DY, r * .62, fill='bg', fop=.7)
    S.circle(x + r * .1, y + DY + r * .12, r * .5, fill='cc', fop=.2)
# więzadło obłe
LO = pas(q_([(252, 56), (250, 84), (248.5, 112), (249, 140), (248.5, 170), (247.5, 191)]), 8.6, 6.4)
bryla(S, 'lo', LO, baza='bone', ton='yel', t0=.02, t1=.28, glebia=4, kontur=1.4, rzut=(1.4, 2), rzut_op=.22, blask=.6)
S.path(''.join(linia(offset_poly(cr_pts(q_([(252, 56), (250, 84), (248.5, 112), (249, 140), (248.5, 170), (247.5, 191)]), 8), d_)) for d_ in (-1.6, .6)), stroke='yel', sw=.7, sop=.55)
S.path(gd(elipsa(252.1, 56 + DY, 4.3, 2.2, 4)), fill='bg')
S.path(gd(elipsa(252.1, 56 + DY, 4.3, 2.2, 4)), fill='bone', stroke='cc', sw=1.2)
# pęcherzyk żółciowy
bryla(S, 'pech', PECH, baza='bg', ton='grn', t0=.35, t1=.85, glebia=9, kontur=1.8, rzut=(2, 3), rzut_op=.22, blask=.55)
S.path(linia(q_([(160, 80), (158.5, 94), (160.5, 114)])), stroke='bg', sw=3.4, sop=.6)
rysuj_rurki(S, [(q_([(184, 175), (188.5, 178.5), (187.5, 183), (192, 186.5)]), 3.4, 3)], 'grn', 1.2)
if not NAP:
    S.zap(FINAL)
    sys.exit()

# ================= PODPISY =================
def L_(x, y, linie, cel, anchor='start', skad=None, size=12, sub=None):
    S.label(x, y, linie, sub, anchor=anchor, size=size)
    if cel:
        S.leader([skad] + (cel if isinstance(cel, list) else [cel]))


S.text(190, 14, 'widok od dołu: przód u góry, strona prawa po lewej', 11.5, 500, 'middle', .8)
S.text(92, 178 + DY, 'płat prawy', 14, 700, 'middle')
S.text(303, 136 + DY, 'płat lewy', 14, 700, 'middle')
L_(6, 62, ['brzeg', 'przedni'], (62, 104 + DY), skad=(40, 80))
L_(98, 40, ['wcięcie', 'pęcherzyka', 'żółciowego'], (154, 88.5 + DY), skad=(134, 72))
L_(206, 40, ['płat', 'czworoboczny'], (212, 112 + DY), 'middle', skad=(208, 59))
L_(270, 62, ['więzadło', 'obłe'], (254, 66 + DY), skad=(267, 71))
L_(374, 62, ['wcięcie', 'pępkowe'], (257, 95 + DY), 'end', skad=(322, 78))
L_(146, 142 + DY, ['pęcherzyk', 'żółciowy'], (160, 128 + DY), 'end', skad=(149, 138 + DY))
# prawa kolumna, od przodu ku tyłowi
yk = 212
L_(374, yk, ['wnęka wątroby'], (230, 206.5 + DY), 'end', skad=(292, yk - 1))
L_(374, yk + 24, ['wyrostek', 'brodawkowy'], (229, 220 + DY), 'end', skad=(300, yk + 28))
L_(374, yk + 62, ['więzadło', 'przewodu żylnego'], (233, 249 + DY), 'end', skad=(317, yk + 58))
L_(374, yk + 100, ['płat ogoniasty'], (212, 247 + DY), 'end', skad=(292, yk + 96))
L_(258, yk + 122, ['żyła główna dolna'], (186, 280 + DY), 'start', skad=(255, yk + 118))
L_(6, 332, ['powierzchnia tylna'], (104, 283 + DY), 'start', skad=(84, 320), sub=['bez otrzewnej'])
L_(142, 217 + DY, ['wyrostek', 'ogoniasty'], (171, 222.5 + DY), 'end', skad=(145, 220 + DY))

# ================= LITERA H =================
HY = 381
S.text(8, HY - 9, 'Bruzdy układają się w literę H', 13, 700)
HH = 186
RM = box(18, HY + 12, 362, HY + HH - 12).buffer(12)
S.ks('ram', gd(RM))
S.uz('ram', fill='soft3', fop=.35, stroke='cc', sw=1.3, sop=.45)
XA, XB = 142, 238
y0, ym, y1 = HY + 26, HY + 71, HY + 116


def rowek(pts, w, kolor):
    g = pas(pts, w, w, cap=True)
    S.path(gd(g), fill='bg')
    S.path(gd(g), fill='art', fop=.45)
    S.path(gd(g), fill='cc', fop=.3, stroke='cc', sw=1.3)
    c = pas(pts, w - 6.5, w - 6.5, cap=True)
    S.path(gd(c), fill='bg')
    S.path(gd(c), fill=kolor, fop=.9)
    S.path(gd(LineString(offset_poly(cr_pts(pts, 6), (w - 6.5) * .2))), stroke='bg', sw=1.4, sop=.5)


rowek([(XA + 1, ym), (190, ym), (XB, ym)], 16, 'mix')
rowek([(XA, y0), (XA, (y0 + ym) / 2), (XA, ym - 18)], 16, 'grn')
rowek([(XA, ym + 18), (XA, (y1 + ym) / 2), (XA, y1)], 16, 'ven')
rowek([(XB, y0), (XB, ym), (XB, y1)], 16, 'bone')
S.text((XA + XB) / 2, ym - 32, ['płat', 'czworoboczny'], 11.5, 650, 'middle')
S.text((XA + XB) / 2, ym + 25, ['płat', 'ogoniasty'], 11.5, 650, 'middle')
S.text((XA + XB) / 2, ym + 4.2, 'wnęka', 11.5, 650, 'middle')
S.text(XA - 13, HY + 17, 'doły strzałkowe prawe', 11.5, 500, 'end', .8)
S.text(XB + 13, HY + 17, 'dół strzałkowy lewy', 11.5, 500, op=.8)
S.label(XA - 13, HY + 38, ['dół pęcherzyka', 'żółciowego'], 'pęcherzyk żółciowy', anchor='end', size=12)
S.label(XA - 13, HY + 94, ['dół żyły głównej'], 'żyła główna dolna', anchor='end', size=12)
S.label(XB + 13, HY + 38, ['dół żyły pępkowej'], 'więzadło obłe', size=12)
S.label(XB + 13, HY + 86, ['dół przewodu', 'żylnego'], ['więzadło', 'przewodu żylnego'], size=12)
S.text(18, HY + 146, 'we wnęce od przodu ku tyłowi:', 11.5, 500, op=.8)
xx = 18
for i, (k, t) in enumerate((('grn', 'przewód wątrobowy'), ('art', 't. wątrobowa właściwa'), ('mix', 'żyła wrotna'))):
    S.circle(xx + 5, HY + 163.5, 5, fill=k, stroke='cc', sw=1.1)
    S.text(xx + 13, HY + 167.5, t, 11.5, 650)
    xx += 13 + szer(t, 11.5, 650) + 9
print('koniec wiersza', xx)
S.h = HY + HH + 8
S.zap(FINAL)
