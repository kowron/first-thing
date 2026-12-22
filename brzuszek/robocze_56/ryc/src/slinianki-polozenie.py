import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K2_wspolne import *
from _K2_wspolne import _dec

H = 724
S = Svg('slinianki-polozenie', H, 'Położenie trzech dużych ślinianek i ich przewodów: widok z lewego boku oraz powiększenie okolicy podjęzykowej')


# ================================================================ układ w cm: x – ku tyłowi od brzegu dolnego siekacza, y – w dół od płaszczyzny zgryzu
def M(p):
    return [(64 + 20 * x, 226 + 20 * y) for x, y in p]


ZW = dict(k=32.5, x=14.0, y=508.0)      # powiększenie


def Z(p):
    return [(ZW['x'] + ZW['k'] * x, ZW['y'] + ZW['k'] * y) for x, y in p]


ZUCHWA = [[(.05, .85), (-.12, 1.9), (-.2, 2.9), (0, 3.7), (.7, 4.0), (2.2, 3.95), (4.0, 3.7), (5.8, 3.4), (7.2, 3.2), (8.0, 2.95), (8.55, 2.3), (8.85, 1.0), (9.2, -.6), (9.6, -2.4), (9.9, -4.2), (10, -4.9)],
          [(10, -4.9), (9.3, -5.1), (8.7, -4.6), (8.2, -3.6), (7.4, -3.5), (6.6, -4.6), (6.2, -4.8), (5.95, -4), (5.95, -2.6), (5.85, -1.2), (5.75, .2), (5.6, .8)], [(5.6, .8), (4, .85), (2, .85), (.05, .85)]]
OKNO = [(.62, 1.45), (1.5, 1.12), (3.0, 1.04), (4.8, 1.0), (6.3, 1.0), (6.85, 1.14), (7.04, 1.6), (7.04, 2.4), (6.86, 2.74), (6.3, 2.92), (5.0, 3.14), (3.2, 3.38), (1.5, 3.5), (.75, 3.42), (.42, 2.9), (.42, 2.0)]
# mięsień żuchwowo-gnykowy: górny brzeg (przyczep na kresie), wolny tylny brzeg, dolny brzeg do kości gnykowej
MG_G = [(.85, 3.25), (2.0, 2.85), (3.4, 2.28), (4.7, 1.78), (5.45, 1.52)]
MG_T = [(5.45, 1.52), (5.44, 2.4), (5.2, 3.5), (4.75, 4.6), (4.6, 5.0)]
MG_D = [(4.6, 5.0), (3.9, 5.05), (2.6, 4.55), (1.4, 4.05), (.75, 3.7), (.85, 3.25)]
MG_W = [[(.85, 3.25), (.95, 3.5), (1.1, 3.9)], [(2.0, 2.85), (2.2, 3.5), (2.4, 4.45)], [(3.4, 2.28), (3.6, 3.4), (3.6, 4.95)], [(4.7, 1.78), (4.75, 3.1), (4.25, 5.05)], [(5.45, 1.52), (5.44, 2.4), (5.2, 3.5), (4.75, 4.6), (4.6, 5.0)]]
PSZ = [(3.55, 3.75), (3.8, 3.1), (4.6, 2.72), (5.6, 2.55), (6.5, 2.5), (7.3, 2.75), (7.7, 3.4), (7.5, 4.2), (6.8, 4.8), (5.7, 5.02), (4.5, 4.85), (3.75, 4.4)]
WYR = [(6.9, 3.2), (6.95, 2.3), (6.6, 1.55), (5.95, 1.16), (5.1, 1.06), (4.4, 1.2), (3.92, 1.5), (3.95, 1.86), (4.5, 2.02), (5.2, 2.02), (5.55, 2.5), (5.6, 3.2)]
PJ = [(.95, 2.75), (1.05, 2.3), (1.6, 1.78), (2.4, 1.42), (3.3, 1.24), (3.9, 1.34), (4.08, 1.72), (3.7, 2.2), (2.9, 2.62), (2.0, 2.95), (1.3, 3.08)]
FALD = [(.88, 1.86), (1.4, 1.5), (2.2, 1.16), (3.1, .98), (3.9, 1.0)]
PAP = (.88, 1.9)
WHAR = [(6.3, 3.35), (6.45, 2.7), (6.3, 2.0), (5.7, 1.55), (4.9, 1.5), (3.9, 1.66), (2.8, 1.98), (1.7, 2.22), (1.15, 2.12), PAP]
GNYK = [(3.95, 5.25), (4.4, 5.05), (4.95, 5.12), (5.8, 5.05), (6.9, 4.7), (7.25, 4.75), (7.2, 5.02), (6.2, 5.42), (5.2, 5.7), (4.4, 5.82), (3.95, 5.65)]


def Tp(T, g):
    return [T(a) for a in g]


# ================================================================ RYSUNEK GŁÓWNY
PROFIL = [(66, 34), (57, 46), (53, 60), (56.5, 75), (50, 92), (39, 117), (27, 143), (18, 158), (17, 167), (23.6, 175), (34, 176.6), (44, 181), (43.4, 191), (37, 202), (34.4, 210.6), (39, 217.6), (50, 221.6),
          (40, 225), (36.6, 232.4), (41, 241), (49, 246), (51.4, 252), (47.6, 262), (45.6, 276), (49, 292), (58.6, 305), (75, 313), (100, 317.6), (126, 324), (146, 335), (157, 352), (162, 374), (164, 410)]
WYC = [(152, 106), (190, 101), (232, 103), (260, 110), (270, 128), (274, 156), (276, 186), (282, 212), (291, 232), (293, 256), (284, 294), (262, 330), (228, 356), (190, 362), (160, 348), (130, 328),
       (100, 315), (76, 306), (63, 292), (60, 272), (68, 256), (84, 246), (98, 232), (105, 212), (114, 186), (126, 154), (138, 122)]

# maska wygaszająca górę, tył i dół głowy
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="20" width="380" height="400" style="mask-type:alpha"><g mask="%s"><rect x="0" y="20" width="380" height="400" style="fill:%s"/></g></mask>' % (
    S.id('gm'), S.ref('gm2'), S.lingrad('gg', 0, 34, 0, 392, [(0, 'cc', 0), (.12, 'cc', 1), (.9, 'cc', 1), (1, 'cc', 0)], 'userSpaceOnUse')))
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="20" width="380" height="400" style="mask-type:alpha"><rect x="0" y="20" width="380" height="400" style="fill:%s"/></mask>' % (
    S.id('gm2'), S.lingrad('gg2', 284, 0, 336, 0, [(0, 'cc', 1), (1, 'cc', 0)], 'userSpaceOnUse')))
S.g('mask="%s"' % S.ref('gm'))

skora = smooth(PROFIL) + 'L366 410L366 34Z'
S.path(skora, fill='bg')
S.path(skora, fill='soft')
S.add('<g %s>' % S.clip('sk', skora))
# cienie twarzy
miekka_linia(S, smooth(PROFIL), 'musc', 16, 6, .22, '5 3', 5)
miekki(S, Polygon([(62, 84), (84, 74), (112, 78), (118, 96), (96, 108), (72, 104)]), 'musc', .16, 8, 6)
miekki(S, Polygon([(46, 160), (60, 156), (72, 172), (80, 196), (96, 222), (88, 230), (66, 200), (54, 180)]), 'musc', .14, 6, 5)
miekki(S, Polygon([(90, 316), (150, 334), (200, 368), (190, 420), (160, 420), (150, 350)]), 'musc', .22, 9, 6)
S.eg()

# oko z profilu, brew, skrzydełko nosa, usta
S.path(smooth([(67.5, 84), (70, 89), (69.4, 94), (72, 98)]), stroke='cc', sw=1.1, sop=.55)
oko = [(68.6, 87), (74, 86.4), (82, 90), (90, 96), (82, 97.6), (73, 97.8), (69.4, 95)]
S.path(d_ := smooth(oko, True), fill='bg')
S.path('M69.6 88.4C72.6 89.6 73.4 94.6 70.6 97.4L69 95.6L68.4 88Z', fill='cc', fop=.72)
S.path(smooth([(66.6, 84.6), (74, 84.2), (83, 88.6), (92, 96)]), stroke='cc', sw=1.8)
S.path(smooth([(69.6, 97.4), (78, 99), (86, 97.8)]), stroke='cc', sw=1, sop=.6)
S.path(smooth([(69, 77.4), (79, 77), (90, 83), (97, 91)]), stroke='cc', sw=1, sop=.45)
S.path('M61 65.6C72 58.6 92 59 108 68C93 63.6 76 64 63 70.4Z', fill='cc', fop=.4)
S.path(smooth([(36, 173), (33.6, 166.6), (38.6, 163.8), (43.4, 168), (43.6, 173.4)]), stroke='cc', sw=1.1, sop=.6)
S.path(smooth([(49, 157), (55.4, 162.6), (55.6, 171), (49.6, 175.4)]), stroke='cc', sw=1.3, sop=.7)
S.path(smooth([(50, 221.6), (62, 220), (74, 222.6), (82, 226.6)]), stroke='cc', sw=1.5, sop=.85)
wg = 'M44.6 184.4C41 191 36.6 202 34.4 210.6C36 215 42 219.6 50 221.6C60 219.6 70 220.6 80 225.4C70 214 58 206 48 205Z'
S.path(wg, fill='musc', fop=.32)
S.path('M50 221.6C60 220.4 70 221.6 81 226C72 235 56 243 46 244.6C41 241 37 236 36.6 232.4C37 228 42 224 50 221.6Z', fill='musc', fop=.32)
S.path(smooth(PROFIL), stroke='cc', sw=1.9)
S.eg()

# ---------------------------------------------------------------- otwór w skórze
dw = smooth(WYC, True)
uw = uzyj(S, 'wyc', dw)
uw(fill='bg')
uw(fill='soft', fop=1)
uw(fill='musc', fop=.34)
S.add('<g %s>' % uw.clip)
# głębokie mięśnie szyi (tło)
wlokna(S, [[(150, 330), (172, 345), (190, 372)], [(200, 316), (212, 340), (222, 372)], [(250, 290), (252, 330), (250, 372)]], 22, 3, moc=.8)
# mięsień mostkowo-obojczykowo-sutkowy (tło)
MOS = [[(276, 206), (262, 244), (242, 290), (216, 340), (204, 366)], [(292, 206), (282, 250), (264, 300), (238, 350), (228, 372)], [(312, 206), (304, 256), (288, 310), (262, 360), (254, 378)]]
miesien(S, 'mos', MOS, ton=.7, n=28, seed=6, sk=.7, kontur=1.2)

# kość gnykowa
kosc(S, 'gn', smooth(M(GNYK), True), sk=.35, kontur=1.3)
# podłoże okna: dno jamy ustnej, język w głębi
podl = smooth(M([(.2, .7), (6.8, .6), (7, 3.6), (4.6, 5.2), (.2, 4.2)]), True)
S.path(podl, fill='bg')
S.path(podl, fill='musc', fop=.42)
S.path(podl, fill='cc', fop=.12)


def uklad(T, p, k, zoom):
    """Dno jamy ustnej w podanej skali. Ślinianka podszczękowa to jedna bryła: część główna (przed mięśniem) i wyrostek górny
    (za mięśniem) łączą się za wolnym tylnym brzegiem mięśnia – dlatego gruczoł rysowany jest raz, a jego część główna drugi raz nad mięśniem."""
    s = k / 20
    zr = (4.6 * s ** .5, 7.0 * s ** .5)
    pl = (11 * s ** .5, 18 * s ** .5)
    gz = (.8 * s ** .5, 7 * s ** .6)
    kt = 1.4 if not zoom else 1.8
    wy, ps = poly(T(WYR)), poly(T(PSZ))
    razem = wy.union(ps).buffer(2 * s).buffer(-2 * s)
    # miękkie połączenie za brzegiem mięśnia
    S.add('<g id="%s">' % S.id(p + 'gl'))
    _, gk = gruczol(S, p + 'gg', Polygon(razem.exterior), 'soft2', 'oth', zr, pl, 23, kt, gz, .6 * s ** .5)
    S.eg()
    mg = dseg(T(MG_G), T(MG_T), T(MG_D))
    miesien(S, p + 'mg', Tp(T, MG_W), mg, ton=.95, n=int(26 * s), seed=8, sk=.5 * s ** .5, kontur=kt, skala=s ** .4, rzut=(1.8 * s, .6 * s, 2.2 * s, .4))
    c = cr_pts(T(MG_T), 8)[:-9]
    S.path(smooth(c[::4]), stroke='cc', sw=4.4 * s ** .6)
    S.path(smooth(c[::4]), stroke='art', sw=2.6 * s ** .6)
    # część główna nad mięśniem (ta sama faktura), z cieniem na mięśniu
    przod = ps.intersection(box(0, 0, T([(5.72, 0)])[0][0], 800))
    gp_ = gk.intersection(ps.buffer(2.2 * s)).intersection(box(0, 0, T([(5.72, 0)])[0][0], 800))
    # górny brzeg części głównej: łuk wzdłuż PSZ
    bz = [q_ for q_ in cr_pts(T(PSZ), 10, True)]
    S.add('<g %s>' % S.clip(p + 'mgk', mg))
    miekki(S, przod, 'cc', .34, 2.2 * s, 5)
    S.eg()
    S.add('<g clip-path="%s"><use href="#%s"/></g>' % (S.ref(p + 'pk'), S.id(p + 'gl')))
    S.defs.append('<clipPath id="%s"><path d="%s"/></clipPath>' % (S.id(p + 'pk'), geom_d(gp_.buffer(.1), .15)))
    gl = [(x, y) for x, y in gp_.exterior.coords]
    # kontur tylko tam, gdzie gruczoł leży na mięśniu
    xm = T([(5.70, 0)])[0][0]
    li = LineString(gl).intersection(box(0, 0, xm, 800))
    li = [g_ for g_ in (li.geoms if hasattr(li, 'geoms') else [li]) if g_.length > 4]
    from shapely.ops import linemerge
    li = linemerge(li) if len(li) > 1 else li[0]
    for g_ in (li.geoms if hasattr(li, 'geoms') else [li]):
        S.path(polyline(_dec(list(g_.coords), .12)), stroke='cc', sw=kt)
    gruczol(S, p + 'pj', poly(T(PJ)), 'soft4', 'mix', zr, pl, 12, kt, gz, .45 * s ** .5)


uklad(M, 'm', 20, False)
S.eg()

# ---------------------------------------------------------------- żuchwa z oknem
S.add('<g %s>' % uw.clip)
zd = dseg(*[M(a) for a in ZUCHWA])
od = smooth(M(OKNO), True)
S.defs.append('<clipPath id="%s"><path clip-rule="evenodd" d="%s"/></clipPath>' % (S.id('zo'), zd + od))
S.path(zd + od, fill='bone', extra='fill-rule:evenodd')
S.add('<g clip-path="%s">' % S.ref('zo'))
miekka_linia(S, zd, 'yel', 14, 4, .28, '-3 -3.6', 5)
miekka_linia(S, zd, 'bg', 8, 3, .8, '3 3.4', 4)
S.eg()
S.path(od, stroke='bg', sw=4.4)
S.path(od, stroke='bone', sw=3.6)
S.path(od, stroke='cc', sw=1.5)
S.path(smooth(M(OKNO), True), stroke='cc', sw=.8, sop=.35, attrs='transform="translate(2.2 2.4)"')
S.path(zd, stroke='cc', sw=1.6)
S.eg()


# ---------------------------------------------------------------- zęby, mięsień policzkowy, szczęka
S.add('<g %s>' % uw.clip)
S.path(smooth([(98, 214), (112, 186), (124, 154), (150, 146), (176, 150), (186, 180), (188, 212), (150, 216), (112, 218)], True), fill='bone')
S.path(smooth([(98, 214), (112, 186), (124, 154), (150, 146), (176, 150), (186, 180), (188, 212), (150, 216), (112, 218)], True), fill='yel', fop=.10)


def korona(x, w, gorna, guzki):
    """korona zęba bocznego widziana od policzka"""
    s_ = 1 if gorna else -1
    y0 = 226 - 1 * s_
    h = 13.5 if guzki == 2 else 13
    b = y0 - h * s_
    p = [(x - w * .36, b), (x - w * .47, y0 - 7.5 * s_), (x - w * .43, y0 - 1.6 * s_)]
    p += [(x - w * .22, y0), (x, y0 - 1.8 * s_), (x + w * .22, y0)] if guzki == 2 else [(x, y0 + .4 * s_)]
    p += [(x + w * .43, y0 - 1.6 * s_), (x + w * .47, y0 - 7.5 * s_), (x + w * .36, b), (x, b - 2 * s_)]
    return smooth(p, True)


ZD = ''.join(korona(x, w, True, g) for x, w, g in ((102, 11, 1), (113.6, 11.4, 1), (129.6, 19.4, 2), (149.6, 19, 2), (168, 16.4, 2)))
ZD += ''.join(korona(x, w, False, g) for x, w, g in ((97, 10.6, 1), (108, 11, 1), (124, 20.4, 2), (145, 20, 2), (164.6, 18, 2)))
S.path(ZD, fill='bg', stroke='cc', sw=1.1)
POL = [[(98, 216), (112, 205), (132, 195), (158, 190), (196, 192)], [(98, 220), (114, 214), (136, 209), (160, 207), (200, 208)], [(98, 224), (116, 224), (138, 225), (162, 226), (206, 226)], [(90, 238), (112, 242.6), (138, 244), (162, 245), (212, 245)]]
dp = d_wl(POL)
S.path(dp, fill='musc', fop=.50)
S.add('<g %s>' % S.clip('pol', dp))
wlokna(S, POL, 44, 17, moc=1.0)
S.eg()
S.path(smooth(POL[0]), stroke='cc', sw=1.1, sop=.6)
S.path(smooth(POL[-1]), stroke='cc', sw=1.1, sop=.6)

# ---------------------------------------------------------------- żwacz i łuk jarzmowy
ZWA = [[(148, 144), (162, 174), (180, 208), (198, 242), (209, 276)], [(168, 138), (180, 172), (194, 210), (208, 246), (217, 281)], [(200, 134), (208, 172), (216, 212), (222, 250), (226, 284)], [(240, 132), (242, 172), (242, 212), (240, 248), (234, 281)]]
miesien(S, 'zwa', ZWA, ton=1, ton2=.05, n=58, seed=18, sk=.95, kontur=1.6, scieg=dict(konce=((0, .22),), n=14, op=.55), rzut=(-1.6, 2, 2.6, .3))
LUK = [(125, 132), (133, 119), (149, 112), (170, 115), (200, 121), (232, 121), (262, 116), (270, 121), (268, 129), (250, 133), (226, 134.6), (200, 135.6), (180, 137.6), (170, 145), (160, 156), (147, 160), (135, 153), (127, 143)]
kosc(S, 'luk', smooth(LUK, True), sk=.65, moc=.3, rzut=(1, 3, 2.4, .32), kontur=1.7)

# ---------------------------------------------------------------- przyusznica z przewodem
PRZEW = [(214, 155), (196, 153.6), (176, 153), (160, 152.6), (149, 154)]
PRZEW2 = [(149, 154), (142.6, 157.6), (140, 166), (141, 180), (145, 194), (150.6, 206)]
przewod(S, PRZEW2, 3.4, 'yel', dash='4.2 2.6')
przewod(S, PRZEW, 4.4, 'yel')
PRZY = [(200, 146), (204, 170), (209, 196), (215, 224), (222, 252), (229, 278), (238, 298), (246, 299), (254, 282), (264, 258), (272, 234), (278, 210), (279, 184), (276, 158), (270, 141), (252, 137), (224, 139)]
up, gp = gruczol(S, 'przy', poly(PRZY), 'soft3', 'yel', (6.2, 9), (17, 27), 31, 1.7, (1.2, 10), .95, rzut=(-1, 3, 3, .3), ton=.2)
GL = [(245, 166), (258, 158), (270, 172), (273, 200), (267, 230), (254, 252), (243, 250), (240, 226), (243, 196)]
S.path(smooth(GL, True), fill='yel', fop=.16)
S.path(smooth(GL, True), stroke='bg', sw=3, sop=.7)
S.path(smooth(GL, True), stroke='cc', sw=1.4, dash='4.6 3.2')
S.eg()
ujscie(S, 151, 208.6, 3.6)

# ---------------------------------------------------------------- brzeg skóry i małżowina
S.g('mask="%s"' % S.ref('gm'))
S.add('<g %s>' % uw.clip)
miekka_linia(S, dw, 'cc', 8, 3, .4, '1.6 2.4', 5)
S.eg()
S.path(dw, stroke='cc', sw=5.6)
S.path(dw, stroke='soft3', sw=4)
S.path(dw, stroke='yel', sw=4, sop=.28)
S.eg()
UCHO = [(281, 146), (277.6, 130), (282, 113), (296, 103.6), (312, 107), (321, 122), (321.6, 143), (315, 164), (306.6, 182), (300, 198), (291.6, 208), (283, 205.6), (280, 194), (281, 182), (278, 173), (281, 160)]
ue = smooth(UCHO, True)


def malz():
    rab = [(286, 150), (284, 134), (288, 119), (299, 111.6), (309, 116), (314, 128), (313.6, 144), (307, 162), (300, 176)]
    miekka_linia(S, smooth(rab), 'musc', 5, 2.4, .7, None or '1.4 1.2', 4)
    S.path(smooth(rab), stroke='cc', sw=1.4, sop=.85)
    kon = [(287, 151), (294, 148), (300.6, 153), (301, 163), (296, 174), (289, 178.6), (284.6, 176), (288, 169), (285.6, 160)]
    S.path(smooth(kon, True), fill='musc', fop=.55)
    S.path(smooth(kon, True), fill='cc', fop=.26)
    S.path(smooth([(294, 148), (300.6, 153), (301, 163), (296, 174), (289, 178.6), (284, 177)]), stroke='cc', sw=1.3, sop=.8)
    S.path(smooth([(293, 124), (301, 130), (304, 142), (302, 153)]), stroke='cc', sw=1.1, sop=.5)
    S.path(smooth([(290, 135), (298, 138), (303, 147)]), stroke='cc', sw=1, sop=.4)
    miekki(S, Polygon([(288, 188), (298, 184), (294, 200), (287, 202)]), 'bg', .5, 3, 4)


kosc(S, 'ucho', ue, fill='soft', cien='musc', sk=.75, moc=.55, swiatlo=.5, ciemno=.15, rzut=(2, 3.4, 3, .3), kontur=1.8, po=malz)


# ================================================================ napisy rysunku głównego
S.text(12, 20, 'Ślinianki z lewego boku', size=14, weight=700)
S.text(368, 20, 'tył →', size=11.5, weight=500, anchor='end', op=.8)
S.text(12, 36, '← przód', size=11.5, weight=500, op=.8)
ujscie(S, *M([PAP])[0], 3.2)
for n, x, y in ((1, 214, 128), (2, 190, 196), (3, 176, 226), (6, 257, 214), (7, 238, 284)):
    numer(S, x, y, n)
S.leader([(166, 178), (172, 155)], dot=True, r=1.8)
numer(S, 164, 180, 4)
S.leader([(130, 192), (148, 206)], dot=False)
numer(S, 124, 188, 5)
odn(S, (368, 244), ['ślinianka', 'przyuszna'], (258, 262), strona='right', wiersz=1)
odn(S, (12, 332), ['ślinianka', 'podjęzykowa'], (102, 270))
odn(S, (12, 372), ['ślinianka', 'podszczękowa'], (158, 310), wiersz=1)

ytl = 406
for i, (n, nm, sub) in enumerate([(1, 'łuk jarzmowy', None), (2, 'mięsień żwacz', None), (3, 'mięsień policzkowy', None), (4, 'przewód przyuszniczy', None),
                                  (5, 'brodawka ślinowa górna', 'przy 2. górnym trzonowcu'), (6, 'część głęboka', None), (7, 'wyrostek szyjny', None)]):
    if i < 4:
        x, y = 20.6, ytl + i * 19
    else:
        x, y = 196, ytl + (0, 33, 52)[i - 4]
    numer(S, x, y, n)
    S.label(x + 14, y + 4.4, nm, sub)

# ================================================================ POWIĘKSZENIE
P0 = 480
S.rect(8, P0, 364, H - P0 - 8, 12, fill='bg', stroke='cc', sw=1.1, sop=.45)
S.text(18, P0 + 18, 'Okno w żuchwie: leżące U wokół mięśnia', size=13, weight=700)
miekki(S, Polygon(Z([(.9, 2.0), (2.2, 1.2), (3.6, .95), (5.6, .9), (7.2, 1.6), (8.0, 3.2), (7.4, 5.2), (4.6, 5.5), (2.4, 4.9), (.7, 3.8)])), 'musc', .16, 9, 7, .6)
kosc(S, 'zgn', smooth(Z(GNYK), True), sk=.5, kontur=1.6)
# przewód widoczny za ślinianką: rysowany na niej kreskami
uklad(Z, 'z', ZW['k'], True)
fa = Z(FALD)
# fałd podjęzykowy i krótkie przewody mniejsze
krot = []
rnd = random.Random(3)
ff = cr_pts(fa, 10)
gor = cr_pts(Z([(1.6, 1.86), (2.4, 1.5), (3.3, 1.32), (3.9, 1.44)]), 10)
for i, t in enumerate((.26, .42, .58, .74, .9)):
    a = point_at(ff, arclen(ff)[-1] * t)
    b = point_at(gor, arclen(gor)[-1] * max(0, (t - .2) / .8))
    przewod(S, [a, ((a[0] + b[0]) / 2 + 1, (a[1] + b[1]) / 2), b], 1.8, 'mix', 1.2, .3)
    krot.append(a)
S.path(smooth(fa), stroke='cc', sw=5.2)
S.path(smooth(fa), stroke='bg', sw=3.6)
S.path(smooth(fa), stroke='musc', sw=3.6, sop=.6)
for a in krot:
    ujscie(S, a[0], a[1], 2.5)
# przewód podjęzykowy większy + przewód ślinianki podszczękowej
przewod(S, Z([(1.25, 2.5), (1.02, 2.2), PAP]), 2.4, 'mix', 1.3, .4)
przewod(S, Z(WHAR[:-2] + [(1.32, 2.2)]), 4, 'grn', dash='6 3.4')
przewod(S, Z([(1.3, 2.2), (1.08, 2.08), PAP]), 3.6, 'grn', 1.5)
ujscie(S, *Z([PAP])[0], 4)
# wolny brzeg pod ślinianką
S.path(smooth(Z([(5.36, 2.86), (5.2, 3.5), (4.9, 4.3), (4.72, 4.8)])), stroke='bg', sw=3.4, sop=.7)
S.path(smooth(Z([(5.36, 2.86), (5.2, 3.5), (4.9, 4.3), (4.72, 4.8)])), stroke='art', sw=2, dash='5 3.4')

odn(S, (18, P0 + 37), 'brodawka podjęzykowa', None)
S.leader([(38, P0 + 41), (42, P0 + 85)], dot=False)
odn(S, (178, P0 + 37), 'fałd podjęzykowy', None)
S.leader([(192, P0 + 42), Z([(3.83, .985)])[0]])
odn(S, (366, P0 + 62), ['wyrostek', 'górny'], Z([(6.3, 1.72)])[0], strona='right')
odn(S, (366, P0 + 102), ['przewód', 'ślinianki', 'podszczękowej'], Z([(6.44, 2.6)])[0], strona='right')
odn(S, (366, P0 + 160), ['ślinianka', 'podszczękowa'], Z([(7.0, 3.6)])[0], strona='right')
odn(S, (366, P0 + 212), 'kość gnykowa', Z([(6.6, 5.0)])[0], strona='right')
odn(S, (18, P0 + 186), ['mięsień', 'żuchwowo-', '-gnykowy'], Z([(2.3, 3.6)])[0], sub='czerwona linia: wolny brzeg tylny')

zapisz_k2(S)
