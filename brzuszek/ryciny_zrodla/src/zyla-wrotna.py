import sys
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/src')
from _P1_wspolne import *
from _P1_wspolne import _dec, _res, _random
import _P1_wspolne as W
S = Svg('zyla-wrotna', 770, 'Żyła wrotna: korzenie, gałęzie i cztery zespolenia z układem żył głównych, widok od przodu')
z = Zoladek(.68, 86.3, 43, szyja=46)
T, p = z.T, z.p


def groty(pts, ts, r=2.6):
    A = arclen(pts)[-1]
    for t in ts:
        a, b = point_at(pts, max(.1, A * t - 1.5)), point_at(pts, A * t + 1.5)
        grocik(S, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, math.degrees(math.atan2(b[1] - a[1], b[0] - a[0])), r)


def grupa(name, fn):
    """rysuje fn() raz do <defs> jako grupę do ponownego użycia"""
    n = len(S.body)
    fn()
    q = '\n'.join(S.body[n:])
    del S.body[n:]
    S.defs.append('<g id="%s">%s</g>' % (S.id(name), q))


def uz(name, extra=''):
    S.add('<use href="#%s"%s/>' % (S.id(name), (' ' + extra) if extra else ''))


# ================= żyła główna dolna i biodrowe =================
gi = S.lingrad('mgg', 0, 480, 0, 514, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse')   # wygaszone tylko żyły biodrowe zewnętrzne
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="600"><path d="M0 0H380V478H221V600H84V478H0Z" style="fill:%s"/>'
              '<path d="M0 478H84V600H0ZM221 478H380V600H221Z" style="fill:%s"/></mask>' % (S.id('mg'), C['bg'], gi))
KM_ = 'mask="%s"' % S.ref('mg')
S.add('<g %s style="opacity:.72">' % KM_)
drzewo(S, [([(212, 470), (213, 488), (206, 506)], 6.5, 5), ([(86, 462), (96, 484), (108, 504)], 6.5, 5),
           ([(258, 540), (240, 500), (212, 471), (170, 452), (126, 438), (102, 416)], 9, 11), ([(58, 540), (72, 496), (86, 458), (99, 416)], 9, 11),
           ([(100, 418), (100, 330), (99, 230), (100, 120), (102, 60), (104, 8)], 15, 16)], 'ven', bez_konca=(4,))
S.eg()
# żyły zaotrzewnowe od okrężnicy zstępującej – za wszystkim, do żyły głównej dolnej
drzewo(S, [([(294, 352), (270, 357), (244, 354), (212, 350), (150, 350), (107, 345)], 2.6, 3.4), ([(294, 378), (272, 380), (256, 368), (244, 354)], 2.2, 2.6)], 'ven', obrys=1.4)
# ================= jelito grube =================
def jelito(os_, wf, name, cc0, cc1, okres=26, tasma=(0, 1), w=30, zam=None):
    """rura o dowolnej szerokości: wypuklenia między cc0 i cc1 (ułamki długości), taśma, miękkie fałdy; zam – wielokąt do dodania"""
    L_ = arclen(resample(os_, 1.2))[-1]
    n = max(1, round(L_ * (cc1 - cc0) / okres))
    ok = L_ * (cc1 - cc0) / n
    s0 = L_ * cc0

    def ww(q, t):
        h = 1 if cc0 <= t <= cc1 else 0
        am = .2 * h * min(1, (cc1 - t) / .06 + .15)
        return wf(t) * (1 - am + am * abs(math.sin(math.pi * (q - s0) / ok)) ** .55)
    p_, L, R, pts, Sx = vtube(os_, ww, 1.2)
    if zam is not None:
        p_ = p_.union(zam)
    p_ = max(p_.geoms, key=lambda q: q.area) if hasattr(p_, 'geoms') else p_
    N = normals(pts)

    def faldy():
        q = []
        for k in range(1, n):
            i = min(range(len(Sx)), key=lambda j: abs(Sx[j] - s0 - k * ok))
            (x, y), (a, b) = pts[i], N[i]
            for z_ in (1, -1):
                q.append('M%s %sL%s %s' % (f(x + z_ * a * w * .5), f(y + z_ * b * w * .5), f(x + z_ * a * w * .14), f(y + z_ * b * w * .14)))
        miekka_linia(S, ''.join(q), 'musc', w * .14, 1.2, .55)
    u = bryla(S, polyline(_dec(list(p_.exterior.coords), .2)) + 'Z', name, (('soft', 1), ('musc', .13)), cien='musc', moc=.46, sk=.7 * w / 28, kontur=0,
              rzut=.16, ciemno=.22, warstwy=faldy)
    i0, i1 = int(tasma[0] * (len(pts) - 1)), int(tasma[1] * (len(pts) - 1))
    t_ = pts[i0:i1 + 1]
    S.path(polyline(_dec(t_, .2)), stroke='bg', sw=f(w * .16), sop=.85)
    for o in (.095, -.095):
        S.path(polyline(_dec(offset_poly(t_, w * o), .2)), stroke='cc', sw=.7, sop=.3)
    u(stroke='cc', sw=1.6)
    return pts


KL = zanik(S, 'kl', 286, 318, 800, 810)
S.add('<g %s>' % KL)
WST = cr_pts([(50, 270), (47, 310), (46, 350), (47, 384), (50, 402)], 10)
jelito(WST, lambda t: 31 + 3 * t, 'ws', 0, 1, 27, (0, .97), 31, Point(50.5, 400).buffer(17.5))
ESO = cr_pts([(303, 276), (306, 310), (306, 350), (303, 392), (294, 430), (276, 453), (254, 455), (234, 443), (212, 440), (193, 450), (176, 470), (163, 492), (156, 514), (155, 534),
              (159, 552), (163, 570)], 10)


def sz(t):
    if t < .68:
        return 28
    u_ = (t - .68) / .32
    return 27 + 15 * math.sin(math.pi * min(1, u_ / .92)) ** 1.3 - 11 * max(0, (u_ - .78) / .22)


jelito(ESO, sz, 'zs', 0, .66, 26, (0, .7), 28)
S.eg()
S.ellipse(163, 569.5, 8.4, 3, fill='bg', rot=-12)
S.ellipse(163, 569.5, 8.4, 3, fill='musc', fop=.4, stroke='cc', sw=1.4, rot=-12)
S.ellipse(163, 569.8, 4.4, 1.2, fill='cc', fop=.55, rot=-12)
# ================= dwunastnica z trzustką =================
DW = cr_pts([(176, 206), (160, 199), (144, 196), (131, 201), (124, 215), (122, 236), (125, 258), (137, 273), (160, 279), (186, 277), (208, 265), (220, 246), (224, 222), (222, 212)], 10)


def dwunastnica():
    pd, *_ = vtube(DW, lambda s, t: (23 if t > .12 else 19 + 4 * t / .12) + .9 * math.sin(s / 2.1) * (1 if t > .2 else 0), 1.2)
    pd = max(pd.geoms, key=lambda q: q.area) if hasattr(pd, 'geoms') else pd
    d = polyline(_dec(list(pd.exterior.coords), .2)) + 'Z'
    bryla(S, d, 'dw', (('soft', 1), ('musc', .22)), cien='musc', moc=.5, sk=.6, kontur=1.6, rzut=.16, ciemno=.22)


grupa('dwg', dwunastnica)
uz('dwg')
# ================= żyły układu wrotnego w głębi =================
wrotna = [(186.3, 190), (171, 188.5), (154, 179), (139, 163), (125.5, 144), (115.5, 128)]
sledz = T([(304, 134), (288, 147), (262, 166), (232, 184), (206, 197), (180, 207), (160, 212)]) + [(186.3, 190)]
krezk = [(181, 330), (182, 300), (184.5, 262), (186.5, 226), (186.3, 190)]
kdol = [(166, 500), (178, 482), (200, 452), (218, 414), (227, 368), (229, 318), (225, 272), (216, 236), (206, 208), (203, 189)]
luk_m = offset_poly(z.km, 5 * z.s)
zoll = odc(luk_m, .55, .10) + T([(174.4, 85), (170.5, 80), (165, 87), (160, 106), (155, 132), (150.5, 160), (146.5, 186), (143.5, 211)])
def maska_dolu(S):
    """wygasza tylko dolny koniec żyły krezkowej górnej"""
    g = S.lingrad('kzg', 0, 304, 0, 328, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse')
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="%s"><path d="M0 0H380V600H0V400H194V300H170V400H0Z" style="fill:var(--fig-bg,#fdfbf2)"/>'
                  '<rect x="170" y="300" width="24" height="100" style="fill:%s"/></mask>' % (S.id('kz'), f(S.h), g))
    return 'mask="%s"' % S.ref('kz')


KZ = maska_dolu(S)


def glebokie():
    S.add('<g %s>' % KZ)
    drzewo(S, [(_dec(zoll, .3), 2.4, 3.9), (krezk, 9, 9.6), (kdol, 3.6, 5), (sledz, 6, 7.4), (wrotna, 11.4, 11.4)], 'mix', gesto=6, bez_konca=(1,))
    S.eg()


# gałęzie do okrężnicy
G = Galazki(S, 'mix', 5)
prawa_o = [(183, 299), (152, 301), (118, 304), (86, 312), (66, 324)]
for q in (prawa_o, [(96, 309), (80, 326), (72, 346), (62, 360)], [(74, 343), (72, 366), (64, 388)]):
    G.nitka(cr_pts(q, 4)[::2], 2.4)
lewa_o = [(229, 322), (246, 326), (266, 336), (288, 342)]
for q in (lewa_o, [(256, 330), (268, 350), (276, 374), (287, 388)], [(222, 402), (238, 412), (252, 428), (262, 444)]):
    G.nitka(cr_pts(q, 4)[::2], 2.2)
G.rysuj(obrys=.8)
grupa('gl', glebokie)
uz('gl')
# trzustka (głowa w pętli dwunastnicy, szyjka przed początkiem żyły wrotnej)
W.TRZUSTKA_OS[:] = [(97, 292), (108, 276), (124, 246), (138, 226), (156, 211), (180, 199), (206, 191), (232, 180), (260, 165), (284, 149)]
W.TRZUSTKA_W[:] = [46, 54, 46, 30, 25, 27, 30, 29, 25, 12]
tp = trzustka_kontur(z, 22)
tp = tp.difference(LineString(DW[12:]).buffer(9.5)).difference(LineString([(188, 212), (187, 290)]).buffer(6.5)).buffer(-2).buffer(2)
if hasattr(tp, 'geoms'):
    tp = MultiPolygon([q for q in tp.geoms if q.area > 60])
S.defs.append('<path id="%s" d="%s"/>' % (S.id('tr'), geom_d(tp, .15)))


def trz():
    S.add('<use href="#%s" style="fill:%s;fill-opacity:.72;stroke:currentColor;stroke-width:1.1"/>' % (S.id('tr'), C['soft3']))
    zraziki(S, tp.buffer(-1.6), n=26, r=4.2, kolor='yel', op=.55, sw=.9)


grupa('trg', trz)
uz('trg', 'style="opacity:.62"')
# opuszka dwunastnicy przed żyłą wrotną
uz('dwg', S.clip('dwc', 'M176 180L176 226L148 226L136 206L128 186Z'))
# ================= żołądek i śledziona =================
z.zoladek(S, moc=.42, ciemno=.2, kontur=1.8, rowek=False)
S.path(smooth(z.kr), stroke='cc', sw=1.1, sop=.6)
S.add('<g %s style="opacity:.5">' % S.clip('prz', polyline(_dec(z.zarys)) + 'Z' + 'M176 180L176 226L148 226L136 206L128 186Z'))
uz('gl')
uz('trg', 'style="opacity:.6"')
S.eg()
SB = [(x - 6, y) for x, y in SLEDZIONA_B]
bryla(S, gladka(T(SB)), 'sl', (('soft4', 1), ('mix', .28)), cien='mix', moc=.65, sk=.5, kontur=1.6, rzut=.18,
      blysk=[(smooth(T([(328, 70), (337, 90), (340, 114)])), 3.4, .55)])
G = Galazki(S, 'mix', 4)
for q in (((302, 136), (307, 118), (314, 110)), ((302, 136), (306, 100), (311, 86)), ((302, 136), (310, 134), (320, 130)), ((302, 136), (307, 148), (318, 150))):
    G.nitka(T(q), 2.2)
G.rysuj(obrys=.8)
# ================= wątroba =================
WA = [(11, 118), (10, 84), (20, 54), (44, 35), (82, 27), (120, 29), (152, 33), (180, 36), (194, 41), (196, 50), (187, 63), (176, 80), (170, 95), (166, 101), (160, 100),
      (152, 108), (140, 118), (128, 126), (120, 131), (112, 140), (96, 152), (74, 163), (48, 170), (26, 163), (14, 144)]
bryla(S, gladka(WA), 'wa', (('musc', .55),), cien='musc', moc=.6, sk=.85, kontur=1.9, rzut=.16, ciemno=.26,
      blysk=[(smooth([(24, 88), (32, 64), (54, 48)]), 7, .5)])
S.add('<g clip-path="%s" style="opacity:.42">' % S.ref('wa-c'))
rurka(S, [(99.6, 200), (100, 120), (102, 60), (104, 4)], 16, 16, 'ven')
S.eg()
S.add('<g style="opacity:.8">')
G = Galazki(S, 'ven', 6)
for a, k, L in (((66, 72), 150, 24), ((62, 78), 112, 20), ((154, 53), 14, 22), ((84, 62), 215, 14)):
    G.dodaj(a, k, L, 1.8, odn=2)
G.rysuj(obrys=.4)
drzewo(S, [([(58, 82), (72, 66), (88, 54), (102, 46)], 2.4, 6.4), ([(126, 76), (122, 66), (114, 55), (104, 44)], 2.2, 5.4), ([(164, 55.5), (143, 52), (122, 46.5), (104, 40)], 2.2, 5.4)], 'ven')
S.eg()
G = Galazki(S, 'mix', 8)
for a, k, L in (((52, 109), 205, 26), ((56, 141), 160, 26), ((55, 111), 262, 24), ((159, 100), 277, 33), ((58, 140), 95, 20)):   # wszystkie gałązki obwodowo od przeszkody
    G.dodaj(a, k, L, 2, odn=3)
G.rysuj(obrys=.4)
S.add('<g %s>' % S.clip('wtc', 'M20 60H176V170L164.5 177L156 184.2L148 186.5L130 176L20 163Z'))
drzewo(S, [([(114, 127), (98, 125), (80, 122), (64, 116), (50, 108)], 10.4, 5.5), ([(82, 122), (70, 131), (55, 141)], 6.4, 4), ([(114, 127), (130, 119), (146, 109), (162, 99)], 7.4, 5.6),
           (wrotna, 11.4, 11.4)], 'mix')
S.eg()
# ================= więzadło obłe, żyły przypępkowe, pępek =================
PX, PY, PR = 150, 352, 37
wo = [(161, 100), (168, 112), (172, 136), (170, 172), (163, 220), (156, 270), (151, 316), (150, 346)]
miekka_linia(S, smooth(wo), 'cc', 7, 2, .22, '2 3')
ow = _dec(cr_pts(wo, 8))
wl, _, _ = tube(ow, 6.5, 13)
S.path(wl, fill='bg')
S.path(wl, fill='bone', stroke='cc', sw=1.1, sop=.8)
rnd = _random.Random(4)
sk = [(114, 318), (128, 314), (150, 315), (172, 313), (187, 317), (188, 334), (186, 352), (188, 372), (185, 388), (168, 390), (150, 388), (130, 391), (115, 388), (112, 370),
      (114, 352), (111, 334)]
bryla(S, gladka([(PX + (x - PX) * 1.05, PY + (y - PY) * 1.05) for x, y in sk]), 'sk', (('soft3', 1), ('yel', .22)), cien='yel', moc=.4, sk=.5, kontur=1.4, rzut=.26, ciemno=.1)
S.path(gladka([(PX + (x - PX) * .93, PY + (y - PY) * .93) for x, y in sk]), fill='bg')
S.path(gladka([(PX + (x - PX) * .93, PY + (y - PY) * .93) for x, y in sk]), fill='soft', stroke='cc', sw=.8, sop=.45)
poswiata(S, PX, PY, 31)
gm = S.radgrad('cm', PX, PY, PR, [(0, 'mix', 1), (.3, 'mix', 1), (.62, 'ven', 1), (1, 'ven', 1)], units='userSpaceOnUse')
G = Galazki(S, gm, 9)
for i, (a, L) in enumerate(((20, 27), (52, 33), (90, 29), (130, 34), (163, 27), (200, 28), (232, 33), (308, 32), (340, 27))):
    x, y = PX + 6 * math.cos(math.radians(a)), PY + 5 * math.sin(math.radians(a))
    G.dodaj((x, y), a, L, 2.4, odn=2 if L > 28 else 1, fala=.12)
G.rysuj(obrys=.4)
# żż. przypępkowe: po bokach więzadła obłego; lewa (na rysunku prawa) dopiero przy wątrobie wchodzi do więzadła (S1)


def obok(strona, t_wej=0.0):
    """linia wzdłuż więzadła: odstęp od jego osi rośnie ku pępkowi; powyżej t_wej (ułamek od wątroby) schodzi do osi"""
    c = resample(ow, 3.0)
    n = len(c)
    out = []
    for i, (x, y) in enumerate(c):
        a, b = c[max(0, i - 1)], c[min(n - 1, i + 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        l = math.hypot(dx, dy) or 1
        nx, ny = dy / l, -dx / l                   # w prawo rysunku, gdy linia biegnie w dół
        t = i / (n - 1)
        o = (6.5 + 6.5 * t) / 2 + 2.6
        if t_wej:
            o *= min(1, max(0, (t - t_wej * .45) / (t_wej * .55)))
        o *= min(1, (1 - t) / .07 + .25)           # zbieg w pępku
        out.append((x + strona * nx * o, y + strona * ny * o))
    return out


lewa = obok(1, .3)
prawa = obok(-1)
prawa = [(147.5, 101), (152.5, 104.5), (156.5, 109)] + [q for q in prawa if q[1] > 112]
rurka(S, lewa, 2.6, 2.3, 'mix')
rurka(S, prawa, 2.4, 2.3, 'mix')
G = Galazki(S, 'mix', 5)
for q in (((148.5, 101.8), (144, 101), (140, 102.5)), ((148.5, 101.8), (147, 98.5), (147.5, 96.5))):
    G.nitka(q, 1.6)
G.rysuj(obrys=.4)
S.ellipse(PX, PY, 6, 5, fill='bg')
S.ellipse(PX, PY, 6, 5, fill='musc', fop=.5, stroke='cc', sw=1.3)
S.ellipse(PX, PY + .4, 1.5, 2.7, fill='cc', fop=.6)
# ================= pozostałe pola zespoleń =================
# 1 przełykowe
xk, yk = p(171, 78)
poswiata(S, xk, yk - 3, 19, ry=21)
G = Galazki(S, 'ven', 3)
for q in (((170.5, 80), (167, 64), (169, 46), (165, 26), (165.5, 6), (164, -16), (163, -34)), ((172, 80), (177, 62), (175, 44), (177, 26), (173, 6), (172, -14), (170, -34)),
          ((173.5, 82), (185, 70), (185, 52), (181, 36), (182, 22))):
    G.nitka(T(q), 1.9)
G.rysuj(obrys=.7)
S.add('<g %s>' % S.clip('zc', 'M196 60H230V200H196Z'))
rurka(S, zoll, 2.4, 3.9, 'mix', gesto=4)
S.eg()
# 2 odbytnicze: splot w ścianie, żyły środkowe i dolne
poswiata(S, 158, 534, 27, ry=30)
gs = S.lingrad('spl', 0, 498, 0, 552, [(0, 'mix', 1), (.4, 'mix', 1), (.7, 'ven', 1), (1, 'ven', 1)], 'userSpaceOnUse')
G = Galazki(S, gs, 2)
for q in (((172, 488), (160, 504), (147, 518), (144, 536), (152, 552)), ((174, 488), (168, 506), (160, 520), (159, 538), (158, 556)), ((176, 488), (176, 504), (171, 520), (172, 536), (165, 553)),
          ((146, 520), (154, 526), (160, 522)), ((160, 524), (166, 531), (172, 526)), ((144, 537), (152, 541), (159, 537)), ((159, 541), (166, 546), (171, 538)), ((160, 504), (166, 512), (174, 510))):
    G.nitka(cr_pts(q, 4)[::2], 2)
G.rysuj(obrys=.5)
G = Galazki(S, 'ven', 2)
for q in (((145, 528), (134, 527), (120, 519), (108, 504)), ((172, 528), (184, 529), (197, 521), (206, 506)), ((152, 551), (132, 552), (113, 538), (107, 502)), ((166, 552), (186, 553), (202, 538), (207, 504))):
    G.nitka(q, 2.6)
G.rysuj(obrys=.8)
# 4 zaotrzewnowe: okrężnica wstępująca i zstępująca, dwunastnica
poswiata(S, 61, 346, 19, ry=27)
poswiata(S, 292, 362, 19, ry=27)
poswiata(S, 116, 240, 13, ry=17)
G = Galazki(S, 'ven', 12)
for q in (((52, 336), (66, 341), (78, 343), (94, 336)), ((52, 372), (66, 380), (80, 381), (94, 373)), ((126, 236), (117, 232), (106, 224)), ((296, 344), (290, 350), (282, 355))):
    G.nitka(q, 2.4)
G.rysuj(obrys=.8)
G = Galazki(S, 'mix', 3)
for q in (((66, 324), (58, 332), (52, 336)), ((62, 360), (57, 366), (52, 372)), ((288, 342), (293, 345), (296, 344)), ((287, 388), (292, 384), (294, 378)), ((136, 240), (131, 239), (126, 236))):
    G.nitka(q, 2.2)
G.rysuj(obrys=.8)


def ucieczka(pts, w0=3, w1=5, grot=11):
    """gruba strzałka: tędy krew ucieka do żył głównych"""
    S.path(polyline(_dec(cr_pts(pts, 8), .1)), stroke='bg', sw=w1 + 4.5, sop=.85)
    strzala(S, pts, w0, w1, 'ven', 1, grot)


ucieczka([(223, 76), (221, 56), (215, 34)])
ucieczka([(128, 562), (100, 552), (86, 524)])
ucieczka([(190, 563), (218, 551), (229, 524)])
ucieczka([(124, 330), (118, 306), (117, 284)], 3, 4.4, 10)
ucieczka([(140, 380), (139, 400), (137, 422)], 3, 4.4, 10)
ucieczka([(68, 359), (78, 361), (92, 357)], 3, 4.4, 10)
ucieczka([(280, 366), (264, 372), (240, 368)], 3, 4.4, 10)
# przeszkoda w wątrobie: na gałęziach wewnątrz niej, obwodowo od odejścia żż. przypępkowych


def przeszkoda(x, y, r=8):
    S.circle(x, y, r, fill='bg', stroke='art', sw=2)
    k = r * .42
    S.path('M%s %sL%s %sM%s %sL%s %s' % (f(x - k), f(y - k), f(x + k), f(y + k), f(x + k), f(y - k), f(x - k), f(y + k)), stroke='art', sw=2.4)


for q in ((62.5, 115.2), (65.5, 134.2), (160.6, 86)):
    przeszkoda(*q, 6.5)
Q = min(prawa, key=lambda q: abs(q[1] - 302))
if '-b' not in sys.argv:
    def L(x, y, nm, sub, pts, anchor='start', size=12.5):
        S.label(x, y, nm, sub, anchor=anchor, size=size)
        S.leader(pts)
    L(12, 19, 'żż. wątrobowe', None, [(56, 23), (80, 58)])
    S.label(94, 94, 'gałąź lewa')
    S.leader([(128, 98), (132, 117.5)])
    L(12, 188, 'gałąź prawa', None, [(58, 177), (88, 124)])
    L(12, 216, 'żyła wrotna', None, [(91, 212), (152.5, 178)], size=14)
    L(12, 240, ['żyły', 'przypępkowe'], ['po bokach', 'więzadła obłego'], [(44, 236), (100, 236), Q])
    L(12, 446, ['ż. główna', 'dolna'], None, [(70, 441), (99, 404)])
    L(240, 25, 'przełyk', None, [(236, 21), (197, 27)])
    L(370, 47, 'ż. żołądkowa lewa', None, [(262, 43), (250, 50), p(184, 139)], 'end')
    L(370, 196, 'ż. śledzionowa', None, [(283, 192), p(262, 165)], 'end')
    L(370, 249, 'ż. krezkowa górna', None, [(253, 245), (184.6, 258)], 'end')
    L(370, 273, 'ż. krezkowa dolna', None, [(254, 269), (227.8, 294)], 'end')
    L(162, 413, 'pępek', None, [(174, 401), (151.6, 354.6)])
    L(370, 502, ['ż. odbytnicza', 'górna'], None, [(281, 498), (187, 470)], 'end')
    L(370, 560, 'odbytnica', None, [(309, 556), (262, 520), (176, 494)], 'end')
    for n, x, y in ((1, 185, 90), (2, 141, 507), (3, 179, 325), (4, 58, 356), (4, 318, 361), (4, 124, 253)):
        S.num(x, y, n, r=8, size=12, fill='hi')
    # legenda
    y = 598
    S.path('M14 %sH366' % f(y - 13), stroke='cc', sw=.8, sop=.3)
    S.path('M16 %sh18' % f(y), stroke='mix', sw=5)
    S.text(40, y + 4, 'układ żyły wrotnej', size=11.5, weight=500, op=.9)
    S.path('M153 %sh18' % f(y), stroke='ven', sw=5)
    S.text(177, y + 4, 'układ żył głównych', size=11.5, weight=500, op=.9)
    y += 19
    przeszkoda(25, y, 6.5)
    S.text(40, y + 4, 'przeszkoda w wątrobie', size=11.5, weight=500, op=.9)
    for i, (nm, cel, a, b) in enumerate((
            ('przełykowe', 'do obu żył głównych', 'ż. żołądkowa lewa', 'dolne żż. przełykowe, przeponowe'),
            ('odbytnicze', 'do ż. głównej dolnej', 'ż. odbytnicza górna', 'żż. odbytnicze środkowe, dolne'),
            ('pępkowe', 'do obu żył głównych', 'żż. przypępkowe', 'żż. skórne i nabrzuszne'),
            ('zaotrzewnowe', 'do ż. głównej dolnej', 'żż. okrężnicy i dwunastnicy', 'żż. zaotrzewnowe'))):
        yy = y + 25 + i * 33
        S.num(22, yy + 5, i + 1, r=8, size=12, fill='hi')
        S.text(40, yy + 4, nm, size=12.5, weight=700)
        S.text(366, yy + 4, cel, size=11.5, weight=500, anchor='end', op=.85)
        S.text(40, yy + 18.5, a, size=11.5, weight=600, fill='mix')
        x = 40 + szer(a, 11.5, 500) + 7
        S.path('M%s %sh13M%s %sl-3 -3M%s %sl-3 3M%s %sl3 -3M%s %sl3 3' % ((f(x), f(yy + 14.6)) + (f(x + 13), f(yy + 14.6)) * 2 + (f(x), f(yy + 14.6)) * 2), stroke='cc', sw=1.2, sop=.8)
        S.text(x + 19, yy + 18.5, b, size=11.5, weight=600, fill='ven')
zapis(S)
