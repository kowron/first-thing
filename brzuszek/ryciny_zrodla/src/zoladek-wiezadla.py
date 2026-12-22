# Więzadła żołądka i jego stosunek do otrzewnej (T01). python3 zoladek-wiezadla.py [bryla]
from _T01_wspolne import *
from _P1_wspolne import _dec
NAP = 'bryla' not in sys.argv
S = Ryc('zoladek-wiezadla', 760, 'Więzadła żołądka od przodu: do wątroby, do przepony, do śledziony i do okrężnicy; pod spodem przekrój poprzeczny z otrzewną')
z = Zoladek(.9, 20, 43, szyja=27)
T, p = z.T, z.p
K.WARSTW[0] = .68


def maska(name, stops, poziom=False, H=760):
    L = 380 if poziom else H
    g = S.lingrad(name + 'g', 0, 0, 380 if poziom else 0, 0 if poziom else H, [('%.3f' % (a / L), 'bg', o) for a, o in stops], 'userSpaceOnUse')
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="%s"><rect x="0" y="0" width="380" height="%s" style="fill:%s"/></mask>' % (S.id(name), H, H, g))
    return 'mask="%s"' % S.ref(name)


# ================= przepona: łukowaty pas z rozworem przełykowym =================
def pas_przepony(os_, nm, w0, w1):
    c = resample(cr_pts(os_, 12), 2)
    pg, L, R_, pts, Sx = vtube(c, lambda s, t: w0 + (w1 - w0) * t, 2)
    d = geom_g(pg, 9)
    S.ksztalt(nm, d)
    S.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id(nm + '-c'), S.id(nm)))
    for q, o in ((3, .05), (1.6, .07)):
        S.use(nm, tr=(q, q * 1.5), fill='cc', fop=o)
    S.use(nm, fill='bg')
    S.use(nm, fill='musc', fop=.72)
    S.add('<g clip-path="url(#%s)">' % S.id(nm + '-c'))
    K.miekko(S, nm, 5, 2.4, .35, 'cc', (-1, -1.6), 5)
    S.path(''.join(smooth([q for q in offset_poly(pts, o)][::7]) for o in (-3.6, -1.6, .6, 2.8)), stroke='bg', sw=.9, sop=.6)
    S.eg()
    S.use(nm, stroke='cc', sw=1.6)
    return pts


S.add('<g %s>' % maska('mpp', [(0, 0), (26, 1), (362, 1), (380, .4)], True))
pas_przepony([(-10, 66), (20, 50), (58, 38), (98, 36), (134, 46), (161, 62)], 'pl', 9, 11)
pas_przepony([(186, 62), (203, 44), (232, 31), (264, 29), (296, 37), (326, 56), (350, 86), (366, 124), (374, 170)], 'pr', 11, 9)
S.eg()

# ================= wątroba uniesiona: widać powierzchnię dolną; płat lewy odcięty =================
CIE = [(126, 55), (141, 57), (150, 66), (153.5, 82), (151, 101), (143, 118), (131, 131), (122, 136)]            # zewnętrzny brzeg przekroju
CIW = [(126, 55), (135, 61), (141, 73), (143, 87), (140, 103), (133, 118), (126, 129), (122, 136)]
WAT = [(-24, 100), (0, 83), (27, 70), (50, 64), (62, 66), (69, 71), (77, 67), (90, 60), (108, 55.5)] + CIW[:] + [(112, 142), (98, 145), (84, 149), (68, 157), (46, 167), (20, 173), (-24, 171)]
S.add('<g %s>' % maska('mwl', [(0, 0), (22, 1)], True))
d = smooth(CIE) + 'L' + smooth(CIW[::-1])[1:] + 'Z'
S.path(d, fill='cc', fop=.1, attrs='transform="translate(2 3)"')
S.path(d, fill='bg')
S.path(d, fill='soft', stroke='cc', sw=1.7)
S.path(d, fill='musc', fop=.3)
K.narzad(S, 'wa', smooth(WAT, True), (('soft', 1), ('musc', .52)), 'musc', w=26, r=8, moc=.6, jasno=.55, kontur=2)
cg = Polygon(cr_pts(CIE, 6) + cr_pts(CIW[::-1], 6)).buffer(-2)
K.R.kropki(S, cg, 16, .7, 'musc', .7, 4)
for x, y, q, k_ in ((147.5, 84, 2.1, 'mix'), (145, 101, 1.5, 'art'), (147, 70, 1.4, 'ven')):
    S.circle(x, y, q, fill=k_, stroke='cc', sw=.8)
# wnęka: ciemniejszy rowek przy tylnym brzegu
WN = [(86, 143), (96, 136), (108, 131.5), (119, 128.5), (124, 131), (120, 138), (108, 143), (96, 147), (88, 148.5)]
S.add('<g clip-path="url(#%s)">' % S.id('wa-c'))
dw_ = smooth(WN, True)
S.path(dw_, fill='art', fop=.6)
S.path(dw_, fill='cc', fop=.35, stroke='cc', sw=1, sop=.6)
S.eg()
S.eg()

# pęcherzyk żółciowy na powierzchni dolnej
OSP = [(66, 60), (67, 74), (69, 90), (73, 106), (79, 121), (85, 133), (89, 140)]
pe, *_ = vtube(cr_pts(OSP, 12), lambda s, t: interp([(0, 17), (.3, 19), (.55, 15.5), (.8, 8.5), (1, 5)])(t) * (1 if t > .16 else math.sqrt(max(0, 1 - ((.16 - t) / .16) ** 2))), .8)
K.narzad(S, 'pe', geom_g(pe, 6), (('soft2', 1), ('grn', .45)), 'grn', w=13, r=4, moc=.6, jasno=.6, kontur=1.7, k=.8, blysk=[(62, 66), (63, 80), (66, 94)])
P.rurka(S, [(88, 138), (90, 145), (93, 152), (96.5, 163)], 3.2, 3.2, 'grn')
# zawartość więzadła wątrobno-dwunastniczego
P.rurka(S, [(113, 236), (108, 208), (106, 176), (106, 140)], 11, 10, 'mix')
P.rurka(S, [(120, 236), (118, 208), (117, 176), (113, 138)], 4.6, 4)
P.rurka(S, [(94, 238), (96, 210), (97, 176), (97, 142)], 5.2, 5.2, 'grn')

# ================= dwunastnica =================
wd = interp([(0, 27), (.05, 29), (.16, 40), (.3, 36), (.45, 32), (1, 32)])
S.add('<g %s>' % maska('mdw', [(0, 1), (300, 1), (335, 0)]))
K.jelito(S, 'dw', [(134, 257.6), (124, 257), (108, 253), (92, 250), (76, 252), (63, 262), (57, 280), (56, 304), (56, 344)], lambda s, t: wd(t), 32, wl=3, k=.8, kontur=1.9)
S.eg()

# ================= sieć większa =================
SIE = [(70, 338), (92, 349), (126, 361), (166, 368), (208, 368), (250, 357), (286, 338), (304, 322), (307, 344), (302, 366), (306, 388), (300, 412), (270, 418), (240, 411), (210, 419), (176, 413), (142, 420), (110, 411), (80, 415), (72, 392), (76, 366)]
pgs = Polygon(cr_pts(SIE, 8, True)).buffer(0)
S.add('<g %s>' % maska('msi', [(0, 1), (372, 1), (414, 0)]))
S.path(geom_g(pgs, 9), fill='bg')
S.path(geom_g(pgs, 9), fill='soft3', fop=.6)
Z_, PL = K.zraziki_platy(pgs.buffer(-1), lambda x, y, q: q.uniform(9, 14), lambda x, y, q: q.uniform(24, 42), 4, .2, 3.4, .3, 3)
S.path(geom_g(pgs, 9), fill='yel', fop=.13)
S.path(geom_g(pgs, 9), fill='soft3', fop=.42)
S.path(''.join(K.gladka(list(g.exterior.coords), 8) for g in PL), stroke='yel', sw=.9, sop=.3)
S.path(geom_g(pgs, 9), fill='teal', fop=.09)
Gs = Galazki(S, 'art', 5)
for x, y, L_, kr in ((104, 357, 40, .1), (150, 366, 44, -.06), (208, 369, 42, .06), (262, 353, 46, -.1)):
    Gs.dodaj((x, y), 90, L_, 1.3, krzyw=kr, odn=2)
Gs.rysuj(op=.5, obrys=0)
S.path(smooth([(70, 338), (76, 364), (72, 392), (80, 415)]) + smooth([(304, 322), (307, 344), (302, 366), (306, 388), (300, 412)]), stroke='teal', sw=2)
S.eg()

# ================= okrężnica ze zgięciami =================
OKR = cr_pts([(22, 392), (20, 350), (24, 318), (40, 306), (62, 316), (88, 331), (124, 345), (164, 352), (206, 352), (246, 342), (280, 323), (306, 297), (322, 270), (334, 249), (349, 246), (359, 262), (361, 296), (360, 340), (358, 396)], 10)
S.add('<g %s>' % maska('mok', [(0, 1), (322, 1), (352, 1), (386, 0)]))
P.okreznica(S, OKR, 31, 'ok')
S.eg()

SL = [(x * .92 + 27, y * .92 + 52) for x, y in [(322, 46), (337, 56), (351, 80), (357, 110), (353, 140), (340, 163), (326, 174), (316, 169), (314, 152), (319, 134), (318, 114), (311, 94), (307, 72), (311, 54)]]
K.narzad(S, 'sl', smooth(SL, True), kontur=2, blysk=[(x * .92 + 27, y * .92 + 52) for x, y in [(334, 72), (343, 90), (346, 112)]])
# ================= naczynia w więzadłach =================
Ga = Galazki(S, 'art', 7)
for q in (((315, 122), (308, 108), (298, 98), (280, 98)), ((315, 116), (308, 92), (292, 76), (264, 86)), ((314, 110), (306, 74), (276, 52), (244, 78)), ((312, 106), (296, 60), (256, 46), (224, 92))):
    Ga.nitka(q, 2.1)
Ga.rysuj(obrys=.8)
Ga = Galazki(S, 'mix', 7)
for q in (((318, 122), (311, 100), (295, 84), (270, 90)), ((317, 114), (303, 67), (270, 49), (234, 86))):
    Ga.nitka(q, 2.4)
Ga.rysuj(obrys=.8)


def kw(t0, t1, n=9):
    c = z._G0
    A = arclen(c)[-1]
    return [point_at(c, max(.1, A * (t0 + (t1 - t0) * i / (n - 1)))) for i in range(n)]


LG = [(322, 148), (311, 151), (301, 158), (292, 170), (284, 186), (274, 206)]
P.rurka(S, [(x + 3, y + 6.5) for x, y in LG], 4.2, 3.4, 'mix')
P.rurka(S, LG, 3.4, 2.6)

# ================= BLASZKI OTRZEWNEJ =================
Lk = arclen(z.km)[-1]
km = [point_at(z.km, max(.1, Lk * i / 11)) for i in range(12)]
# więzadło wątrobno-dwunastnicze i wątrobno-żołądkowe = sieć mniejsza
plat(S, 'hd', [(84, 149), (98, 145), (110, 141.5), (121, 137)], [(80, 233), (94, 231.5), (108, 234), (124, 239)], 8, op=.13, brzegi=(True, False), podklad=.22, sw=1.9)
plat(S, 'hg', [(163, 71), (172, 92)] + km, [(152, 74), (153.5, 84), (151, 101), (143, 118), (133, 129), (124, 135), (121, 140), (121, 160), (122, 190), (123, 215), (125, 239)], 21, op=.22, brzegi=(True, False), podklad=0, zwis=.04)
S.path(smooth([(121, 138), (120.6, 162), (121.6, 190), (122.6, 214), (125, 238)]), stroke='teal', sw=1, sop=.55)
# od krzywizny większej: 4 żołądkowo-okrężnicze, 3 żołądkowo-śledzionowe, 2 przeponowo-żołądkowe
plat(S, 'go', kw(.42, 1, 16), [(327, 247), (314, 263), (301, 283), (284, 301), (263, 315), (237, 326), (206, 334), (172, 335), (140, 331), (112, 324), (92, 315)], 22, op=.22, brzegi=(True, True), podklad=0, zwis=-.05)
plat(S, 'gs', kw(.25, .42, 7), [(310, 108), (311, 120), (315, 133), (319.5, 148), (320.5, 162), (319, 178), (316, 194)], 9, op=.24, brzegi=(False, True), podklad=.12, zwis=-.05)
plat(S, 'pz', kw(.03, .25, 9), [(208, 47), (232, 38), (262, 35.5), (290, 41), (311, 53), (326, 69), (332, 83), (326, 95), (311, 106)], 12, op=.22, brzegi=(True, True), podklad=.12, zwis=.05)
S.path(smooth([(310, 107), (311, 120), (315, 133), (319.5, 148), (320.5, 162), (319, 178), (316, 195)]), stroke='teal', sw=1.6)

# ================= żołądek =================
z.zoladek(S, moc=.5)
# siodło dna: pole bez otrzewnej na ścianie tylnej, między wpustem a dnem
gsd = Polygon([(181, 119), (203, 104), (229, 82), (221, 112), (210, 146), (196, 134)]).buffer(-3).buffer(3).intersection(z.poly.buffer(-2.2)).buffer(-1.2).buffer(1.2)
gsd = max(gsd.geoms, key=lambda g: g.area) if hasattr(gsd, 'geoms') else gsd
S.path(geom_g(gsd, 5), fill='hi', fop=.5)
K.R.kreski(S, gsd, 118, 4.2, 1, 'cc', .5, .2)
S.path(geom_g(gsd, 5), stroke='cc', sw=1.3, dash='3.6 2.8', cap='butt')
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T01_wiez_przekroj.py'), encoding='utf-8').read())
if NAP:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T01_wiez_napisy.py'), encoding='utf-8').read())
zapisz(S)
