# Pień trzewny od przodu, żołądek usunięty (T01). python3 pien-trzewny.py [bryla]
from _T01_wspolne import *
from _P1_wspolne import _dec
NAP = 'bryla' not in sys.argv
S = Ryc('pien-trzewny', 608 if NAP else 384, 'Pień trzewny i jego trzy gałęzie od przodu, żołądek usunięty: do żołądka, do wątroby i do śledziony')
z = Zoladek(1.0, -4, 5)
T, p = z.T, z.p
u = Uk(.86, -33, 167.3)
k = u.k


def maska(name, stops, poziom=False, H=400):
    """wygaszanie: stops [(położenie, krycie)] wzdłuż osi pionowej albo poziomej"""
    L = 380 if poziom else H
    g = S.lingrad(name + 'g', 0, 0, 380 if poziom else 0, 0 if poziom else H, [('%.3f' % (a / L), 'bg', o) for a, o in stops], 'userSpaceOnUse')
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="%s"><rect x="0" y="0" width="380" height="%s" style="fill:%s"/></mask>' % (S.id(name), H, H, g))
    return 'mask="%s"' % S.ref(name)


# ================= wątroba: dolny brzeg =================
S.add('<g %s><g %s style="opacity:.72">' % (maska('mw', [(50, 0), (92, 1)]), maska('mv', [(0, 0), (16, 1)], True)))
WAT = [(-20, 40), (-20, 142), (-4, 150), (14, 149), (30, 141), (47, 130), (66, 122), (86, 118.5), (104, 115), (118, 105), (128, 92), (134, 76), (137, 58), (137, 40)]
K.narzad(S, 'wa', smooth(WAT, True), (('soft', 1), ('musc', .42)), 'musc', w=26, r=8, moc=.5, jasno=.25, kontur=2)
S.eg()
S.eg()

# ================= przepona: dwie odnogi i aorta =================
S.add('<g %s style="opacity:.52">' % maska('ma', [(118, 0), (160, 1), (285, 1), (335, 0)]))
K.rurka(S, [(158, 118), (158.5, 200), (158, 270), (157, 340)], 25, 24, 'art', obrys=1.6, sw=.42)
S.eg()
PRZ_ = [(158, 138), (150, 142), (143.5, 153), (140.5, 172), (138, 200), (137, 236), (140, 262), (133, 262), (127, 230), (125, 196), (125, 164), (122, 142), (114, 124), (102, 110),
        (130, 106), (158, 105), (190, 106), (216, 110), (203, 124), (195, 142), (191.5, 164), (191, 196), (189, 230), (183, 262), (176, 262), (179, 236), (178, 200), (175.5, 172), (172.5, 153), (166, 142)]
S.add('<g %s style="opacity:.6">' % maska('mp', [(106, 0), (140, 1), (215, 1), (262, 0)]))
dp = smooth(PRZ_, True)
S.path(dp, fill='bg')
S.path(dp, fill='musc', fop=.6, stroke='cc', sw=1.1, sop=.55)
S.add('<g %s>' % S.clip('prz', dp))
w = ''
for i in range(6):
    t = (i + .4) / 6
    for s in (-1, 1):
        w += smooth([(158 + s * (6 + 44 * (1 - t)), 104), (158 + s * (20 + 21 * (1 - t)), 128), (158 + s * (18 + 17 * (1 - t)), 160), (158 + s * (20 + 13 * (1 - t)), 200), (158 + s * (20 + 8 * (1 - t)), 258)])
S.path(w, stroke='bg', sw=.9, sop=.6)
S.eg()
S.eg()

# ================= zarys żołądka =================
dz = polyline(_dec(z.zarys)) + 'Z'
S.path(dz, fill='soft', fop=.4)
ZAR = polyline(_dec(z.pl[:-1] + z.km)) + polyline(_dec(z.pp[:-1] + z.kw))

# ================= więzadło wątrobno-dwunastnicze: z tyłu żyła wrotna =================
MZ = maska('mz', [(103, 0), (126, 1)])
S.add('<g %s style="opacity:.62">' % MZ)
K.rurka(S, [(140, 250), (131, 232), (117, 213), (103, 193), (94.5, 172), (91, 150), (92, 126)], 15, 13, 'mix')
S.eg()
PRG = [(98, 164), (90, 156), (80, 148), (71, 138), (63, 126)]
P.rurka(S, PRG, 3.8, 2.6)
WZ = [(85, 112), (84.5, 140), (82, 166), (79, 196), (76.5, 226)]
S.add('<g %s>' % MZ)
K.rurka(S, WZ, 6.4, 6.4, 'grn')
S.eg()
K.rurka(S, [(58, 148), (63, 153), (66, 161), (73, 169), (79.5, 181)], 3.4, 3.6, 'grn')

# ================= tętnica śledzionowa (trzustka przysłoni jej środek) =================
S1 = [(149, 196), (160, 202.5), (175, 203), (193, 196), (214, 186), (238, 173), (262, 159), (283, 146), (296, 139), (303, 135)]
c = cr_pts(S1, 14)
At, Nt = arclen(c), normals(c)
fala = []
for q, a, nn in zip(c, At, Nt):
    h = math.sin((a - 9) / 6.6) * 5.8 * min(1, max(0, a - 9) / 16) * min(1, (At[-1] - a) / 14 + .08)
    fala.append((q[0] + nn[0] * h, q[1] + nn[1] * h))
FL = fala[::3] + [fala[-1]]
P.rurka(S, FL, 7.4, 5.6, gesto=3)

# ================= trzustka =================
TRZ = u.L([(109, 112), (113, 104), (124, 102), (140, 104), (152, 104), (163, 98), (173, 86), (183, 71)]) + \
    [(133, 219), (142, 214.5), (155, 214.5), (170, 213.5), (184, 208), (198, 199.5), (216, 187), (237, 175), (259, 161.5), (279, 148), (292, 139), (302, 137), (308, 142), (307, 152), (299, 163),
     (284, 177), (262, 193), (238, 209), (212, 225), (190, 240), (170, 255), (153, 269), (140, 281), (129, 289)] + \
    u.L([(181, 148.5), (178, 154), (180, 160), (185, 164), (192, 166), (200, 168), (207, 174), (207.5, 183), (201, 190), (190, 195), (176, 199), (158, 201.5), (138, 201.5), (121, 198),
         (110, 188), (107, 170), (107, 150), (108, 130)])
pgt = Polygon(cr_pts(TRZ, 8, True)).buffer(0)
S.add('<g id="%s">' % S.id('trg'))
S.path(geom_g(pgt, 5), fill='bg')
S.add('<g style="opacity:.6">')
gk = K.gruczol(S, 'tr', pgt, seed=5, k=.9, kontur=1.8, r=(7.5, 12), platy=(20, 34), co=1.15)
S.eg()
S.eg()
# zarys żołądka na wierzchu trzustki
S.path(ZAR, stroke='cc', sw=1.1, sop=.5, dash='5 4', cap='butt')
# tętnica śledzionowa prześwituje zza górnego brzegu trzustki
S.add('<g clip-path="url(#%s)">' % S.id('tr-c'))
P.rurka(S, FL, 7.4, 5.6, gesto=3, op=.24, swiatlo=0)
S.eg()

# ================= dwunastnica =================
wd = K.szer_dw2(k)
tdw = arclen(cr_pts(u.L(K.OS_DW2), 16))[-1]
n0 = len(S.body)
S.add('<g style="opacity:.62">')
G = K.jelito(S, 'dw', u.L(K.OS_DW2), lambda s, t: wd(s, t), 40 * k, wl=4, k=k, kontur=1.9)
q0, q1 = G['L'][-1], G['R'][-1]
K.rog2(S, (q0[0] + q1[0]) / 2, (q0[1] + q1[1]) / 2, math.dist(q0, q1) / 2, 5, math.degrees(math.atan2(q0[1] - q1[1], q0[0] - q1[0])), 1.7, .7)
q0, q1 = G['L'][0], G['R'][0]
K.rog2(S, (q0[0] + q1[0]) / 2, (q0[1] + q1[1]) / 2, 4.6, math.dist(q0, q1) / 2, math.degrees(math.atan2(q1[1] - q0[1], q1[0] - q0[0])) - 90, 1.7, .52)
S.eg()
S.body.insert(n0, '<use href="#%s" style="%s"/>' % (S.id('dw'), S._st('bg')))

# ================= śledziona =================
S.add('<g style="opacity:.66">')
SL = [(x + 6, y + 2) for x, y in T([(322, 46), (337, 56), (351, 80), (357, 110), (353, 140), (340, 163), (326, 174), (316, 169), (314, 152), (319, 134), (318, 114), (311, 94), (307, 72), (311, 54)])]
K.narzad(S, 'sl', smooth(SL, True), blysk=[(x + 6, y + 2) for x, y in T([(334, 72), (343, 90), (346, 112)])], kontur=2)
S.path(smooth([(x + 6, y + 2) for x, y in T([(317, 66), (321, 88), (326, 112), (326, 134), (321, 156)])]), stroke='cc', sw=1.2, sop=.45)
S.eg()

# ================= pęcherzyk żółciowy =================
OSP = [(60, 146), (55, 151), (47, 161), (38, 175), (30, 189), (24, 200)]
def wpe(s, t):
    return interp([(0, 5.5), (.14, 9), (.38, 16.5), (.66, 21.5), (1, 21.5)])(t) * (1 if t < .72 else math.sqrt(max(0, 1 - ((t - .72) / .28) ** 2)))
pe, *_ = vtube(cr_pts(OSP, 12), wpe, .8)
S.add('<g style="opacity:.8">')
K.narzad(S, 'pe', geom_g(pe, 6), (('soft2', 1), ('grn', .42)), 'grn', w=14, r=4, moc=.6, jasno=.55, kontur=1.8, k=.8, blysk=[(45, 158), (36, 171), (28, 185)])
S.eg()

# ================= TĘTNICE =================
# poświata pnia
poswiata(S, 150, 189, 33, op=.95, ry=30)
# za dwunastnicą i głową trzustki
przeswit(S, [(76.5, 224), (74, 240), (71, 256), (69.5, 270)], 6, 5.4, 'grn', op=.38, kop=.5, sw=.9)
przeswit(S, [(98, 216), (86, 222), (74, 233), (66.5, 248), (66.5, 264), (74, 281), (88, 296), (102, 306)], 3.2, 2.4, op=.5, sw=.9, dash='2.6 2.2')
przeswit(S, [(98.5, 212), (97.5, 226), (97, 246), (97.5, 268)], 4.6, 4.2, op=.55)
# gałązki trzustkowe
Ga = Galazki(S, 'art', 9)
for t, kat, L in ((.2, 96, 24), (.42, 84, 26), (.62, 80, 24)):
    q = point_at(FL, arclen(FL)[-1] * t)
    Ga.dodaj(q, kat, L, 1.9, krzyw=.1, odn=2)
for q in (((133, 204), (134, 214), (131, 224), (133, 232)), ((132.5, 218), (128, 224), (125, 229)), ((118, 208), (118, 216), (121, 223))):
    Ga.nitka(q, 1.6)
Ga.rysuj(obrys=.6)
# gałęzie śledzionowe
e = lambda L: [(x + 2, y + 1) for x, y in L]
szcz = max((i for i in range(2, len(FL) - 8) if FL[i][0] < 285 and FL[i][0] > 240), key=lambda i: (lambda c_: c_)(-FL[i][1] - .55 * FL[i][0]))
kon = FL[szcz:]
print('szczyt', FL[szcz])
gor = [(303, 135), (309, 128), (312.5, 118), (313.5, 105)]
dlo = [(303, 135), (310, 141), (313.5, 151), (315, 161)]
Ga = Galazki(S, 'art', 4)
for q in (((311, 124), (317, 121), (327, 123)), ((313, 114), (318, 110), (325, 110)), ((313.4, 106), (315, 98), (321, 91)), ((310, 141), (317, 138), (328, 139)),
          ((313.5, 151), (318, 152), (327, 153)), ((315, 160), (318, 166), (326, 168))):
    Ga.nitka(q, 2.5)
Ga.rysuj(obrys=.85)
# żołądkowe krótkie
Ga = Galazki(S, 'art', 7)
for q in (((308, 129), (305, 116), (299, 109), (291, 108)), ((312.5, 118), (307, 98), (296, 88), (281, 89)), ((313.5, 108), (307, 82), (292, 61), (270, 67)), ((313.5, 104), (306, 70), (286, 40), (260, 32), (243, 50))):
    Ga.nitka(q, 2.1)
Ga.rysuj(obrys=.8)
P.drzewo(S, [(kon, 5.95, 5.6), (gor, 4, 2.8), (dlo, 4.2, 3)], 'art', gesto=6, bez_konca=(0,))
# wieniec krzywizny większej
luk_w = offset_poly(z._G, -13)
zes_w = .60
lewa = [(311, 143), (308, 154), (305.5, 166)] + odc(luk_w, .43, zes_w)
prawa = [(97.5, 266), (99, 274), (106, 279.5)] + odc(luk_w, .955, zes_w)
P.drzewo(S, [(prawa, 4.2, 2.6), (lewa, 3.4, 2.6)], 'art', gesto=4)
# trzustkowo-dwunastnicza górna przednia
TPD = [(97.5, 267), (89, 270.5), (78, 274), (69.5, 283), (66, 298), (66.5, 316), (73, 331), (87, 339), (103, 340.5)]
Ga = Galazki(S, 'art', 12)
cp = cr_pts(TPD, 10)
for i, t in enumerate((.3, .42, .54, .66, .78, .9)):
    A = arclen(cp)[-1]
    q, r = point_at(cp, A * t), point_at(cp, A * t + 1)
    kat = math.degrees(math.atan2(r[1] - q[1], r[0] - q[0])) + (90 if i % 2 == 0 else -90)
    Ga.dodaj(q, kat, 13 if i % 2 == 0 else 15, 1.3, odn=1)
Ga.rysuj(obrys=.4)
P.rurka(S, TPD, 3.4, 2, gesto=6)
# wątrobowa wspólna, właściwa, lewa gałąź; początek żołądkowo-dwunastniczej
luk_m = offset_poly(z.km, 5.6)
zes_m = .62
TZL = [(150.5, 191), (146.5, 180), (146, 164), (149, 142), (153.5, 117), (160, 96)] + [p(170.5, 81.5), p(174.4, 85)] + odc(luk_m, .10, zes_m)
Ga = Galazki(S, 'art', 3)
for q in ((p(168, 85), p(166.5, 70), p(166, 52), p(168.5, 34)), (p(171, 81.5), p(174, 66), p(176, 50), p(177, 33)), (p(172, 82), p(181, 70), p(190, 60), p(192, 48)),
          (p(173, 84), p(184, 82), p(196, 87), p(205, 95)), (p(181.5, 109), p(192, 110), p(201, 116)), (p(185, 162), p(195, 166), p(203, 174))):
    Ga.nitka(q, 1.9)
Ga.nitka([(74.5, 141), (67, 144), (60, 149), (53, 153), (46, 159)], 1.9)
Ga.nitka([(56, 151.5), (53, 159), (47, 167)], 1.3)
for q in (((110, 134), (114, 125), (119, 118)), ((110, 136), (107, 126), (107, 117)), ((64, 128), (58, 119), (57, 110)), ((66, 130), (56, 126), (47, 122))):
    Ga.nitka(q, 1.6)
Ga.rysuj(obrys=.7)
TZP = [(95.5, 184), (103, 187), (111, 197), (118, 210), (124, 219.5)] + odc(luk_m, .955, zes_m)
WW = [(149, 196), (138, 203.5), (124, 208), (111, 209.5), (99, 210)]
S.ellipse(159, 171, 9.4, 7.4, fill='cc', fop=.22)
cz = cr_pts(TZL, 8)
fl = next(i for i, q in enumerate(FL) if q[0] > 184)
P.drzewo(S, [(FL[:fl], 7.4, 7.0), (WW, 6.4, 5.6), ([(99, 210), (95.5, 196), (95.5, 180), (98, 164)], 5, 4.4), ([(98, 164), (102.5, 154), (107, 144), (110, 132)], 3.6, 2.6), ([(99, 210), (98.3, 218), (98, 224)], 4.8, 4.6),
             (cz[:30], 4.6, 4.6), ([(159, 171), (154.5, 181), (149, 196)], 11, 10)], 'art', gesto=6, bez_konca=(0, 4, 5))
# trzustka jeszcze raz tam, gdzie tętnica śledzionowa znika za jej górnym brzegiem
S.defs.append('<clipPath id="%s"><rect x="168" y="196" width="30" height="40"/></clipPath>' % S.id('pw'))
S.add('<g clip-path="url(#%s)"><use href="#%s"/><g clip-path="url(#%s)">' % (S.id('pw'), S.id('trg'), S.id('tr-c')))
P.rurka(S, FL, 7.4, 5.6, gesto=3, op=.24, swiatlo=0)
S.eg()
S.path(ZAR, stroke='cc', sw=1.1, sop=.5, dash='5 4', cap='butt')
S.eg()
P.drzewo(S, [(cz[22:], 4.6, 2.5), (TZP, 3.1, 2.5)], 'art', gesto=2, bez_konca=(0,))
S.ellipse(159, 171, 6.8, 4.6, fill='art', stroke='cc', sw=1.2)
S.path(smooth([(155, 170), (157.5, 168.2), (161, 168.2)]), stroke='bg', sw=1.3, sop=.5)
if NAP:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T01_pien_napisy.py'), encoding='utf-8').read())
zapisz(S)
