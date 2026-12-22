# -*- coding: utf-8 -*-
# Ryc. przewod-schemat (zlecenie S): droga pokarmu; głowa z profilu w lewo, tułów od przodu.
import sys, math, random, re
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc')
from ryclib import *
from shapely.geometry import Polygon, Point, LineString, box
from shapely.ops import unary_union
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/src')
sys.dont_write_bytecode = True
from _P1_wspolne import krotka

TRYB = sys.argv[1] if len(sys.argv) > 1 else 'calosc'
OUT_S = '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/sonnet/przewod-schemat.svg'
H = 642
S = Svg('przewod-schemat', H, 'Schemat przewodu pokarmowego od jamy ustnej do odbytu w czterech kolorach: jelito głowowe, '
        'przednie, środkowe i tylne; duże ślinianki, wątroba i trzustka z ujściami przewodów')

# kolory czterech odcinków: (podkład, krycie), ton cienia
GL = ('mix', .30)     # jelito głowowe
PR = ('yel', .34)     # jelito przednie
SR = ('grn', .34)     # jelito środkowe
TY = ('musc', .36)    # jelito tylne


# ---------------- narzędzia ----------------
def dr(pts, n=14, step=1.2, closed=False):
    return resample(cr_pts(pts, n, closed), step)


def dstr(c, tol=.12):
    g = LineString(c).simplify(tol)
    return polyline(list(g.coords))


def pd(pts, n=10, tol=.12):
    """gładki zamknięty kontur z punktów kontrolnych"""
    g = Polygon(cr_pts(pts, n, True)).buffer(0)
    if hasattr(g, 'geoms'):
        g = max(g.geoms, key=lambda q: q.area)
    return geom_d(g, tol), g


def bryla(d, name, k, o, cien=None, co=.55, kontur=1.6, rzut=(1.8, 2.6), rop=.11, blysk=None, swiatlo=.6):
    """bryła: cień rzucony, podkład, barwa, światło z lewej-góry, cień po prawej-dole, kontur"""
    cien = cien or k
    if rzut:
        S.path(d, fill='cc', fop=rop, attrs='transform="translate(%s %s)"' % (f(rzut[0]), f(rzut[1])))
    S.path(d, fill='bg')
    S.path(d, fill=k, fop=o)
    g = S.radgrad(name, .34, .26, .80, [(0, 'bg', swiatlo), (.42, 'bg', 0), (.62, cien, 0), (1, cien, co)])
    S.path(d, fill=g)
    if blysk:
        S.path(blysk, stroke='bg', sw=2.4, sop=.7)
    if kontur:
        S.path(d, stroke='cc', sw=kontur)


def rurka(c, w, k, o, obrys=1.4, swiatlo=True, cap='butt', cien=True, hl=.8):
    d = dstr(c)
    S.path(d, stroke='cc', sw=round(w + 2 * obrys, 2), cap=cap)
    S.path(d, stroke='bg', sw=round(w, 2), cap=cap)
    S.path(d, stroke=k, sw=round(w, 2), sop=o, cap=cap)
    if cien and w > 5:
        S.path(d, stroke=k, sw=round(w * .3, 2), sop=.42, cap='butt',
               attrs='transform="translate(%s %s)"' % (f(w * .19), f(w * .22)))
    if swiatlo and w > 4:
        S.path(d, stroke='bg', sw=round(w * .2, 2), sop=hl, cap='round',
               attrs='transform="translate(%s %s)"' % (f(-w * .17), f(-w * .2)))


def kawalki(c, w, k, o, n=18, nak=7, obrys=1.4, tint=None):
    """rurka rysowana kawałkami – późniejszy kawałek przechodzi NAD wcześniejszym"""
    i = 0
    while i < len(c) - 1:
        a = max(0, i - nak)
        b = min(len(c), i + n + 1)
        oo = tint(i / len(c)) if tint else o
        d_o = dstr(c[max(0, i - 2):b])
        S.path(d_o, stroke='cc', sw=round(w + 2 * obrys, 2), cap='butt')
        d = dstr(c[a:b])
        S.path(d, stroke='bg', sw=w, cap='butt')
        S.path(d, stroke=k, sw=w, sop=oo, cap='butt')
        S.path(d, stroke=k, sw=round(w * .3, 2), sop=.42, cap='butt', attrs='transform="translate(%s %s)"' % (f(w * .19), f(w * .22)))
        S.path(d, stroke='bg', sw=round(w * .2, 2), sop=.8, attrs='transform="translate(%s %s)"' % (f(-w * .17), f(-w * .2)))
        i += n


def kropka_ujscia(x, y, r=3.0):
    S.circle(x, y, r + .9, fill='cc')
    S.circle(x, y, r, fill='hi')


# ================= TŁO: głowa z profilu i tułów od przodu =================
CIALO = ('M181 186 C180 176 176 168 168 163 C160 158 150 154 143 146 C137 140 135 131 139 124 '
         'C135 121 132 118 134 114 C136 112 140 111 143 110 C139 108 134 107 133 104 C132 101 136 99 138 96 '
         'C132 96 123 95 119 91 C118 87 127 79 134 72 C138 69 141 67 141 64 C137 60 136 55 139 50 '
         'C139 27 156 7 196 6 C236 5 266 28 267 64 C268 92 254 106 248 122 C243 136 242 156 246 176 '
         'C246 190 254 196 276 204 C292 212 297 224 298 244 C298 270 294 298 291 326 C289 346 296 392 295 418 '
         'C293 446 280 466 252 473 L140 473 C112 466 99 446 97 418 C96 392 103 346 101 326 C98 298 94 270 94 244 '
         'C95 224 100 212 116 204 C140 196 173 195 181 186 Z')
S.path(CIALO, fill='soft', fop=.45, stroke='cc', sw=1.7, sop=.55)

# przepona (cienka kopuła, bez podpisu)
PRZ = 'M100 268 C112 232 142 222 166 226 C182 229 188 240 198 240 C208 240 214 229 236 226 C266 222 286 240 294 268'
S.path(PRZ, stroke='musc', sw=4.5, sop=.34)
S.path(PRZ, stroke='cc', sw=.9, sop=.35, dash='4 3')

# ================= GŁOWA =================
# żuchwa (prześwietlona, blada)
S.path('M141 133 C150 141 168 146 190 141 C204 137 212 132 214 122 L222 98 C224 90 220 86 214 89 L207 96 '
       'C204 104 200 114 192 118 L148 120 Z', fill='bone', fop=.55, stroke='cc', sw=.9, sop=.28)

# jama nosowa (blado) i część nosowa gardła (droga powietrza)
S.path('M135 90 C142 76 160 70 178 70 C187 69 193 72 193 80 L193 99 C176 93 154 93 140 98 Z',
       fill='cc', fop=.06, stroke='cc', sw=.9, sop=.3, dash='3 2.5')
# jama ustna właściwa
JAMA = 'M143.4 101 C154 96 172 94 184 98 C192 101 196 108 196 114 L196 132 C188 141 168 140 150 128 C146 124 143.6 122 143.4 119 Z'
S.path(JAMA, fill='bg')
S.path(JAMA, fill=GL[0], fop=GL[1])
# gardło: część nosowa (droga powietrza, szara), ustna i krtaniowa; przechodzi w przełyk
GARDLO = ('M192 100 C190 90 191 78 199 75 C207 73 211 82 210 92 C209 104 210 122 209 134 '
          'C209 144 208 150 207 154 C206 160 205 164 205 170 L195 170 C195 162 193 156 192 148 '
          'C191 140 194 130 196 120 C197 112 196 106 192 100 Z')
S.path(GARDLO, fill='bg')
S.path(GARDLO, fill=GL[0], fop=GL[1] + .04)
g = S.lingrad('gardlo-g', 0, 0, 1, 0, [(0, 'bg', .45), (.45, 'bg', 0), (1, 'mix', .3)])
S.path(GARDLO, fill=g)
S.add('<g %s>' % S.clip('gardlo-c', GARDLO))
S.rect(186, 70, 30, 34, 0, fill='bg')
S.rect(186, 70, 30, 34, 0, fill='cc', fop=.13)
S.path('M196.4 80 C194.8 86 194.8 92 196.6 97', stroke='bg', sw=2.2, sop=.85)
S.eg()
S.path(GARDLO, stroke='cc', sw=1.6)
S.path(JAMA, stroke='cc', sw=1.3, sop=.85)
S.path('M192.6 104 L209.6 104', stroke='cc', sw=1.2, dash='2.5 2', sop=.8)
# granica części ustnej i krtaniowej
S.path('M193.4 134.5 L209.6 134.5', stroke='cc', sw=1.2, dash='2.5 2', sop=.8)

# język
d_j, g_j = pd([(153, 114.5), (158, 108), (170, 104), (183, 106), (191, 112), (193, 123), (191, 132), (185, 133.5), (176, 128), (167, 124.5), (159, 121)])
bryla(d_j, 'jez', 'art', .30, cien='art', co=.42, kontur=1.3, rzut=None)
S.path('M158 114 C166 110 180 110 188 120', stroke='art', sw=1.1, sop=.5)
# nagłośnia
S.path('M190 137 C190 130 195 127 198 128 C197 134 196 138 193 142 Z', fill='bone', stroke='cc', sw=1)

# podniebienie: twarde i miękkie z języczkiem
S.path('M144 99.5 C156 92 174 91.5 185 96', stroke='cc', sw=5.4)
S.path('M144 99.5 C156 92 174 91.5 185 96', stroke='bone', sw=3.4)
S.path('M183 95.5 C190 97 194 103 193 112 C192 116 189 116 189 112 C189 106 187 101 182 99 Z', fill='musc', stroke='cc', sw=1.1)

# zęby: górne i dolne (korony)
def zab(x, y, w, h, gora=True):
    if gora:
        d = 'M%s %sL%s %sL%s %sQ%s %s %s %sZ' % (f(x), f(y), f(x + w), f(y), f(x + w - .5), f(y + h - 1.4), f(x + w / 2), f(y + h + 1.2), f(x + .5), f(y + h - 1.4))
    else:
        d = 'M%s %sL%s %sL%s %sQ%s %s %s %sZ' % (f(x), f(y), f(x + w), f(y), f(x + w - .5), f(y - h + 1.4), f(x + w / 2), f(y - h - 1.2), f(x + .5), f(y - h + 1.4))
    S.path(d, fill='bg', stroke='cc', sw=.85)


zab(148.6, 99.4, 3.4, 8.8)
zab(152.4, 98.2, 3.2, 6.6)
for x, y in [(160, 95.8), (165.2, 95.2), (170.4, 95.2), (175.6, 96)]:
    zab(x, y, 4.8, 6.4)
zab(148.2, 122.8, 3.4, 9.4, False)
zab(152, 122.4, 3.0, 6.4, False)

# wargi
S.path('M132.6 104 C133 100 138 99 141.6 102 C143.4 105 143.4 108 141 109.6 C137 108.4 133 107.4 132.6 104Z', fill='art', fop=.55, stroke='cc', sw=1.1)
S.path('M133.4 114 C135 111 139 110.6 141.8 111.4 C143.8 113.8 143 118.6 140 120.6 C136 120 133.2 117.6 133.4 114Z', fill='art', fop=.55, stroke='cc', sw=1.1)

# mięsień żuchwowo-gnykowy (dno jamy ustnej) i kość gnykowa
MGN = 'M145 133 C158 141 172 144 187 142'
S.path(MGN, stroke='cc', sw=6, cap='round')
S.path(MGN, stroke='musc', sw=4, cap='round')
S.path('M147 133.8 C160 140.8 173 143 185 141.6', stroke='bg', sw=.8, sop=.6)
S.ellipse(192.5, 145.5, 4.2, 3, fill='bone', stroke='cc', sw=1.1)

# ślinianki: podjęzykowa (NAD mięśniem) i podszczękowa (POD mięśniem)
d_sj, _ = pd([(152, 129), (158, 125.5), (168, 129), (178, 135), (177, 139.5), (168, 138.5), (158, 135)])
bryla(d_sj, 'sjez', 'oth', .52, co=.6, kontur=1.2, rzut=None)
d_sz, _ = pd([(169, 149), (178, 147), (188, 148), (192, 153), (187, 160), (178, 161), (170, 156)])
bryla(d_sz, 'sszcz', 'oth', .52, co=.6, kontur=1.3, rzut=(1.4, 2))
# zraziki
for (x, y) in [(158, 130), (165, 132.5), (171, 136), (176, 151.5), (184, 152), (180, 156.5), (173, 155), (186, 156)]:
    S.path('M%s %sq1.6 1.8 3.4 .4' % (f(x - 1.7), f(y)), stroke='cc', sw=.8, sop=.5)
# przewody do brodawki podjęzykowej (podszczękowej – okrąża tylny brzeg mięśnia)
PSZ = 'M183.5 151 C190 148 192.6 140 187 136.6 C180 133 170 132 163 128 C159 126 155.5 125 154 122.5'
S.path(PSZ, stroke='cc', sw=3.2, sop=.85)
S.path(PSZ, stroke='oth', sw=1.8)
PSJ = 'M157 130 C155 128 154 126 154 123'
S.path(PSJ, stroke='cc', sw=3, sop=.85)
S.path(PSJ, stroke='oth', sw=1.6)
kropka_ujscia(153.6, 122.2, 2.6)

# ucho (małżowina) – nad kątem żuchwy
S.path('M226 80 C232 68 249 70 250 85 C251 97 244 99 241 106 C238 114 228 114 228 106', fill='soft', stroke='cc', sw=1.5, sop=.75)
S.path('M231 82 C238 76 245 81 244 89 C243 95 238 96 237 101 M230 93 C232 90 236 91 236 95', stroke='cc', sw=1.1, sop=.55)

# przyusznica – przed uchem, na gałęzi żuchwy (przeświecający trójkąt)
d_pa, _ = pd([(212, 90), (219, 87), (227, 89), (230, 98), (227, 113), (220, 128), (215, 134), (212, 128), (211, 116), (208, 106), (208, 96)], 8)
S.path(d_pa, fill='cc', fop=.07, attrs='transform="translate(1.4 2)"')
S.path(d_pa, fill='bg', fop=.45)
S.path(d_pa, fill='oth', fop=.5)
S.path(d_pa, stroke='cc', sw=1.4)
for (x, y) in [(213, 96), (220, 94), (224, 102), (215, 104), (218, 111), (222, 110), (215, 119), (219, 121), (214, 127)]:
    S.path('M%s %sq1.8 2 3.8 .4' % (f(x), f(y)), stroke='cc', sw=.8, sop=.5)
# przewód przyuszniczy → przedsionek, na wysokości 2. górnego zęba trzonowego
DPA = 'M209 101 C201 97.5 193 100 187 102.5 C181 105.5 177 104 173.4 102.6'
S.path(DPA, stroke='cc', sw=3.4, sop=.9)
S.path(DPA, stroke='oth', sw=1.9)
kropka_ujscia(172.6, 102.6, 2.8)

# ================= TUŁÓW =================
# przełyk (4)
przel = dr([(200, 166), (198, 180), (196, 200), (196.5, 218), (199, 232), (206, 244), (214, 251), (221, 256)])
rurka(przel, 10.5, *PR)
# przejście gardło → przełyk
S.path('M194.2 168.6 L205.8 168.6', stroke='cc', sw=1, sop=.55)

# --- trzustka (za żołądkiem) ---
TRZ = [(160, 316), (172, 313), (186, 316), (198, 317), (212, 308), (232, 298), (252, 290), (270, 278), (280, 280),
       (277, 289), (262, 298), (244, 306), (226, 314), (210, 324), (201, 332), (199, 345), (190, 352), (174, 353), (162, 346), (157, 332)]
d_tz, g_tz = pd(TRZ, 8)
bryla(d_tz, 'trz', 'oth', .42, co=.55, kontur=1.3, rzut=(1.6, 2.4))
rnd = random.Random(21)
inner = g_tz.buffer(-4)
kropki(S, inner, n=40, r=1.0, kolor='cc', op=.3, seed=4)
# przewód trzustkowy
S.path('M272 283 C250 291 232 303 214 312 C198 321 190 332 176 338 C170 340 166 338 162 338', stroke='cc', sw=2.6, sop=.55)
S.path('M272 283 C250 291 232 303 214 312 C198 321 190 332 176 338 C170 340 166 338 162 338', stroke='bone', sw=1.3)

# --- dwunastnica (6) ---
dwu = dr([(184, 305), (173, 303), (161, 304), (154, 311), (151.5, 322), (151, 336), (152.5, 348), (159, 357), (170, 361),
          (184, 361.5), (198, 359.5), (210, 354), (219, 345), (224, 337), (228, 332)])

# --- jelito czcze (7) i kręte (8): pętle poniżej okrężnicy poprzecznej ---
cz = dr([(228, 332), (233, 345), (236, 360), (242, 373), (256, 374), (266, 381), (262, 391), (251, 393), (239, 386), (226, 378),
         (213, 378), (207, 387), (212, 396), (226, 398), (240, 396), (254, 401), (265, 409), (258, 417), (244, 416), (232, 409),
         (220, 410), (211, 418), (198, 419)])
kr = dr([(198, 419), (188, 414), (189, 404), (199, 398), (197, 388), (187, 380), (176, 372), (162, 373), (154, 381),
         (161, 389), (174, 388), (184, 395), (180, 404), (168, 404), (157, 401), (149, 408), (158, 417), (172, 416),
         (177, 421), (168, 427), (154, 425), (144, 418), (142, 407), (141, 399), (137, 395), (130, 394)])
cienkie = dr_c = resample(cz + kr[1:], 1.3)
g = S.lingrad('cienkie-g', 140, 0, 262, 0, [(0, 'grn', .27), (.55, 'grn', .33), (1, 'grn', .47)], units='userSpaceOnUse')
# cień pętli rzucony w dół
S.path(dstr(cienkie, .25), stroke='cc', sw=14, sop=.09, attrs='transform="translate(1.8 2.6)"')
rurka(dwu, 13.5, SR[0], .5)
rurka(cienkie, 12, g, 1, cap='round', hl=.6)

# --- jelito grube (9–14) ---
def jelito_grube(pts, w_fun, haustra_fun, per=15.0):
    c = dr(pts, 14, 1.0)
    Sx = arclen(c)
    L = Sx[-1]

    def ww(s, t):
        b = abs(math.sin(math.pi * s / per)) ** .55
        h = haustra_fun(t)
        return w_fun(t) * (1 - .22 * h + .22 * h * b)
    pol, lft, rgt, p, sx = vtube(c, ww, 1.0)
    if hasattr(pol, 'geoms'):
        pol = max(pol.geoms, key=lambda q: q.area)
    end = Point(p[0]).buffer(w_fun(0) / 2 * .92)
    pol = unary_union([pol, end]).buffer(.5).buffer(-.5)
    if hasattr(pol, 'geoms'):
        pol = max(pol.geoms, key=lambda q: q.area)
    return pol, p, sx, ww


GR = [(122, 415), (121.5, 396), (121, 370), (121.5, 345), (123, 332), (130, 327), (139, 334), (150, 347), (166, 359),
      (186, 365), (206, 363), (224, 354), (240, 340), (254, 318), (265, 296), (272, 276), (276.5, 262), (283.5, 258.5),
      (285.5, 269), (283, 286), (280, 302), (279, 340), (278, 372), (276, 395), (270, 411), (258, 418), (246, 413), (236, 414),
      (228, 424), (219, 431), (208, 431), (200, 437), (196.5, 446), (196, 454), (196, 463)]


def w_g(t):
    tab = [(0, 23), (.07, 20.5), (.35, 18.5), (.55, 17), (.68, 15.6), (.78, 14.6), (.84, 14), (.9, 14.6), (.95, 15.6), (.975, 12), (1, 8.4)]
    for (a, wa), (b, wb) in zip(tab, tab[1:]):
        if a <= t <= b:
            return wa + (wb - wa) * (t - a) / (b - a)
    return tab[-1][1]


def h_g(t):
    if t < .70:
        return 1.0
    if t < .82:
        return 1.0 - (t - .70) / .12 * .65
    if t < .90:
        return .3
    return 0.0


pol, p, sx, ww = jelito_grube(GR, w_g, h_g, per=14.5)
dg = geom_d(pol, .14)
S.path(dg, fill='cc', fop=.11, attrs='transform="translate(1.6 2.4)"')
S.path(dg, fill='bg')
S.path(dg, fill=TY[0], fop=TY[1])
S.add('<g %s>' % S.clip('jg-c', dg))
L = sx[-1]
S.path(dstr(p, .5), stroke='musc', sw=5.5, sop=.45, attrs='transform="translate(4 4.4)"')
S.path(dstr(p, .5), stroke='bg', sw=3.8, sop=.75, attrs='transform="translate(-4 -4.4)"')
# wcięcia między wypukleniami
NN = normals(p)
D = []
s = 14.5
while s < L * .80:
    i = min(range(len(sx)), key=lambda j: abs(sx[j] - s))
    x, y = p[i]
    nx, ny = NN[i]
    w = w_g(s / L)
    for z in (1, -1):
        D.append('M%s %sQ%s %s %s %s' % (f(x + z * nx * w * .55), f(y + z * ny * w * .55),
                                         f(x + z * nx * w * .30 + ny * 1.8), f(y + z * ny * w * .30 - nx * 1.8),
                                         f(x + z * nx * w * .14), f(y + z * ny * w * .14)))
    s += 14.5
S.path(''.join(D), stroke='cc', sw=1, sop=.55)
# taśma (tylko do końca okrężnicy esowatej)
k_end = next(i for i, q in enumerate(sx) if q > L * .88)
S.path(dstr(p[4:k_end], .4), stroke='bg', sw=2.6, sop=.95)
S.path(dstr(p[4:k_end], .4), stroke='cc', sw=.6, sop=.35, attrs='transform="translate(1.3 1.3)"')
S.eg()
S.path(dg, stroke='cc', sw=1.6)
# odbyt
S.path('M191.6 464.8 Q196 468.6 200.6 464.8', stroke='cc', sw=2.2)

# wyrostek robaczkowy
ap = dr([(126, 424), (131, 434), (141, 437), (150, 435), (156, 440), (158, 446)])
rurka(ap, 5.2, TY[0], .42, swiatlo=True, cap='round', cien=False)
# ujście jelita krętego do jelita grubego (od strony przyśrodkowej)
S.path('M131.2 388.6 C128.6 391.4 128.8 396.4 131.4 399.4', stroke='cc', sw=1.6)

# --- żołądek (5) ---
ZOL = [(215.5, 251), (225, 249), (230, 240), (241, 233.5), (256, 235), (268, 244), (275, 262), (275.5, 284),
       (269, 304), (256, 319), (238, 328), (220, 328), (205, 322), (193, 314), (183.5, 311), (181.5, 299.5),
       (188, 297), (200, 301), (213, 304), (222, 296), (226, 282), (224, 270), (215, 262)]
d_z, g_z = pd(ZOL, 10)
bryla(d_z, 'zol', PR[0], PR[1], co=.62, rzut=(2.4, 3.4), rop=.13, kontur=1.8,
      blysk='M266 258 C270 274 269 290 261 303 C254 312 244 317 236 318')
# odźwiernik – przewężenie
S.path('M183.6 298.6 C180.6 302 180.6 308 183.8 311.6', stroke='cc', sw=2.6)
S.path('M188.6 298.4 C186.4 302 186.4 307.4 188.8 312', stroke='cc', sw=1, sop=.5)

# zarys trzustki za żołądkiem
S.add('<g %s>' % S.clip('zol-c', d_z))
S.path(d_tz, stroke='cc', sw=1.3, sop=.6, dash='4 3')
S.path(d_tz, fill='oth', fop=.13)
S.eg()

# zarys dwunastnicy za okrężnicą poprzeczną i żołądkiem
dL = offset_poly(dwu, 6.75)
dR = offset_poly(dwu, -6.75)
for nazwa, ksztalt in (('dw-ok', dg), ('dw-zo', d_z)):
    S.add('<g %s>' % S.clip(nazwa, ksztalt))
    for q in (dL, dR):
        S.path(dstr(q, .3), stroke='cc', sw=1.3, sop=.62, dash='3.6 2.8')
    S.eg()

# --- pęcherzyk żółciowy (dno wystaje spod brzegu wątroby) ---
d_pz, _ = pd([(161, 278), (167, 282), (162, 293), (151, 305), (143, 320), (132, 325), (126, 318), (130, 307), (142, 294), (153, 283)], 8)
bryla(d_pz, 'pz', 'grn', .86, cien='cc', co=.3, rzut=(1.6, 2.4), kontur=1.5, blysk='M131.5 314 C134 307 140 300 147 294')

# --- wątroba ---
WAT = [(252, 251), (240, 242), (222, 241), (205, 243), (190, 238), (170, 228), (148, 227), (128, 233), (113, 248),
       (106, 270), (106, 294), (110, 309), (119, 311), (134, 307), (150, 303), (168, 296), (188, 288), (208, 277), (228, 267), (244, 258)]
d_w, g_w = pd(WAT, 10)
bryla(d_w, 'wat', 'art', .66, cien='cc', co=.34, kontur=1.9, rzut=(2.6, 3.8), rop=.14, swiatlo=.34,
      blysk='M118 262 C122 245 136 235 156 235')
S.path(d_w, fill='oth', fop=.14)
# więzadło sierpowate – granica płatów (nieco na prawo od linii pośrodkowej)
S.path('M188 238 C186 256 182 272 176 292', stroke='bone', sw=2.6)
S.path('M188 238 C186 256 182 272 176 292', stroke='cc', sw=.8, sop=.5)
# przełyk i wpust za wątrobą (zarys przerywany)
S.path('M192.5 238 C196 248 206 256 215 262', stroke='cc', sw=1.3, sop=.75, dash='3.4 2.6')
S.path('M203.5 236.5 C208 244 217 249 225.5 249.5', stroke='cc', sw=1.3, sop=.75, dash='3.4 2.6')
S.path('M215 262 C219 259 223 254 225.5 249.5', stroke='cc', sw=1.3, sop=.75, dash='3 2.4')

# drogi żółciowe za dwunastnicą (przerywane) i ujścia na brodawce dwunastnicy większej
ZW = 'M175.6 291 C177 300 175 309 172 318 C169 328 166 334 159 338'
for d_ in ('M190 271 C183 275 176 284 175.6 292', 'M160 282 C166 281 173 285 175.6 291'):
    S.path(d_, stroke='bg', sw=4.6, sop=.55)
    S.path(d_, stroke='grn', sw=2.8, dash='4.4 2.2')
S.path(ZW, stroke='bg', sw=5.6, sop=.85)
S.path(ZW, stroke='grn', sw=3.2, dash='5 2.6')
kropka_ujscia(158.4, 338.4, 3.4)

def zapisz_s():
    t = S.render()
    t = re.sub(r' d="([^"]*)"', lambda m: ' d="%s"' % krotka(m.group(1)), t)
    ile = {}
    for d in re.findall(r'<path d="([^"]*)"', t):
        ile[d] = ile.get(d, 0) + 1
    nr, D = {}, ''
    for d, n in ile.items():
        if n > 1 and len(d) > 70:
            nr[d] = '%s-u%d' % (S.fid, len(nr))
            D += '<path id="%s" d="%s"/>' % (nr[d], d)
    t = re.sub(r'<path d="([^"]*)"', lambda m: '<use href="#%s"' % nr[m.group(1)] if m.group(1) in nr else m.group(0), t)
    t = t.replace(';stroke-linecap:round;stroke-linejoin:round', '')
    i = t.index('</defs>')
    t = t[:i] + D + '</defs><g style="stroke-linecap:round;stroke-linejoin:round">' + t[i + 7:].replace('</svg>', '</g></svg>')
    open(OUT_S, 'w', encoding='utf-8').write(t)
    print('przewod-schemat zapisany', H, round(len(t.encode()) / 1024, 1), 'KB')


if TRYB == 'bryla':
    zapisz_s()
    sys.exit()

# ======================= napisy =======================
S.text(4, 19, ['głowa z boku,', 'tułów od przodu'], size=11.5, weight=500, op=.8)
S.text(4, 444, ['strona prawa', 'ciała'], size=11.5, weight=500, op=.8)
S.text(376, 420, ['strona lewa', 'ciała'], size=11.5, weight=500, anchor='end', op=.8)
# pokarm
S.text(112, 101, 'pokarm', size=12.5, weight=650, anchor='end')
S.path('M107 108.5 L126 108.5', stroke='cc', sw=2.8)
S.path('M133 108.5 L123.5 103.8 L125.6 108.5 L123.5 113.2 Z', fill='cc')


def pod(x, y, nazwa, dop, anchor='start'):
    S.label(x, y, nazwa, dop, anchor=anchor)


pod(4, 135, 'przedsionek', None)
S.leader([(80, 131), (120, 126), (146, 113)])
pod(4, 160, ['ślinianka', 'podjęzykowa'], ['→ brodawka', 'podjęzykowa'])
S.leader([(60, 156), (118, 160), (162, 132.6)])
pod(4, 223, ['ślinianka', 'podszczękowa'], ['→ brodawka', 'podjęzykowa'])
S.leader([(60, 219), (118, 196), (176.5, 154.5)])
pod(4, 286, 'wątroba', ['żółć do', 'dwunastnicy'])
S.leader([(55, 282), (90, 270), (126, 268)])
pod(4, 336, ['pęcherzyk', 'żółciowy'], None)
S.leader([(68, 332), (98, 327), (133.5, 317)])
pod(4, 375, ['brodawka', 'dwunastnicy', 'większa'], None)
S.leader([(66, 371), (100, 362), (154.4, 339.8)], dot=False)

pod(376, 40, 'część nosowa', ['gardła – droga', 'powietrza'], 'end')
S.leader([(292, 36), (270, 40), (206, 85)])
pod(376, 118, ['ślinianka', 'przyuszna'], ['→ przedsionek', 'jamy ustnej'], 'end')
S.leader([(318, 114), (290, 121), (246, 121), (224, 108)])
pod(376, 217, 'wpust', None, 'end')
S.leader([(336, 213), (300, 213), (220.5, 256.5)])
pod(376, 270, 'trzustka', ['sok do', 'dwunastnicy'], 'end')
S.leader([(325, 266), (304, 268), (258, 291)])
pod(376, 338, 'odźwiernik', None, 'end')
S.leader([(308, 334), (270, 334), (214, 317), (186, 308.5)])
pod(376, 468, 'odbyt', None, 'end')
S.leader([(338, 464), (300, 464), (200, 464.6)])


def numer(x, y, n, k, o=None):
    S.circle(x, y, 7.8, fill='bg')
    S.circle(x, y, 7.8, fill=k[0], fop=k[1] * .9, stroke='cc', sw=1.3)
    S.text(x, y + 4.1, str(n), size=11.5, weight=750, anchor='middle', halo=False)


NUM = [(1, 171.5, 117.5, GL), (2, 201.5, 120, GL), (3, 200, 148, GL), (4, 196.5, 199, PR), (5, 254, 280, PR),
       (6, 152, 321, SR), (7, 252, 391, SR), (8, 169, 416.5, SR), (9, 121.8, 409, TY), (10, 121.4, 372, TY),
       (11, 186, 365, TY), (12, 279, 343, TY), (13, 251, 415, TY), (14, 196.8, 449, TY)]
for n, x, y, k in NUM:
    numer(x, y, n, k)

# ======================= legenda =======================
S.path('M10 481 L370 481', stroke='cc', sw=1, sop=.22)


def klucz(x, y, k, t):
    S.rect(x, y - 9.5, 17, 12, 3.5, fill='bg')
    S.rect(x, y - 9.5, 17, 12, 3.5, fill=k[0], fop=k[1] * 1.1, stroke='cc', sw=1.2)
    S.text(x + 22, y, t, size=12.5, weight=700)


klucz(14, 496, GL, 'jelito głowowe')
klucz(214, 496, PR, 'jelito przednie')
klucz(14, 512, SR, 'jelito środkowe (cienkie)')
klucz(214, 512, TY, 'jelito tylne (grube)')

L = [['jama ustna', 'gardło – część ustna', 'gardło – część krtaniowa', 'przełyk', 'żołądek (wpust → odźwiernik)', 'dwunastnica', 'jelito czcze'],
     ['jelito kręte', 'jelito ślepe', 'okrężnica wstępująca', 'okrężnica poprzeczna', 'okrężnica zstępująca', 'okrężnica esowata', 'odbytnica → odbyt']]
KOL = [[GL, GL, GL, PR, PR, SR, SR], [SR, TY, TY, TY, TY, TY, TY]]
for c, x in ((0, 22), (1, 222)):
    for i, t in enumerate(L[c]):
        y = 527 + i * 15
        numer(x, y, c * 7 + i + 1, KOL[c][i])
        S.text(x + 13, y + 4.3, t, size=12.5, weight=500)
kropka_ujscia(22, 632.5, 3.4)
S.text(35, 636.8, 'ujście przewodu dużego gruczołu', size=12.5, weight=500)

zapisz_s()
