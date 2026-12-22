import sys
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/src')
from _P1_wspolne import *
from _P1_wspolne import _dec, _res
S = Svg('zoladek-sasiedztwo', 690, 'Sąsiedztwo żołądka: pola ściany przedniej i łoże ściany tylnej')
SK = .93
za = Zoladek(SK, -14, 24)
zb = Zoladek(SK, -14, 372)

# ================= A. ściana przednia =================
z = za
S.path('M%s 30V312' % f(z.srodek), stroke='cc', sw=1, sop=.4, dash='7 3 1.5 3')
sledziona(S, z)
z.dwunastnica(S)
J = (241, 197)
ab = [(219, 44), (238, 74), (249, 118), (248, 160), J]
bc = [J, (256, 211), (277, 233)]
ac = [J, (222, 219), (196, 236), (166, 246), (133, 263)]


def pola():
    w = polyline(z.T(cr_pts(ab, 8)[:-1] + cr_pts(ac, 8) + [(110, 280), (100, 200), (150, 0), (210, 0)])) + 'Z'
    p = polyline(z.T(cr_pts(ab, 8)[:-1] + cr_pts(bc, 8) + [(330, 240), (330, 0), (215, 0)])) + 'Z'
    c = polyline(z.T(cr_pts(ac, 8)[::-1][:-1] + cr_pts(bc, 8) + [(300, 300), (100, 300)])) + 'Z'
    S.path(w, fill='musc', fop=.34)
    S.path(p, fill='ven', fop=.46)
    S.path(c, fill='hi', fop=.85)


z.zoladek(S, 'za', baza=(('soft', 1),), warstwy=pola, cien='cc', moc=.2, ciemno=.12, fale=False)
# pęcherzyk żółciowy – dotyka odźwiernika
GB = [(131, 196), (125, 207), (121, 224), (120, 242), (115, 262), (106, 279), (94, 285), (85, 276), (86, 258), (96, 236), (108, 214), (120, 197)]
bryla(S, gladka(z.T(GB)), 'gb', (('soft2', 1), ('grn', .55)), cien='grn', moc=.8, sk=.6, kontur=1.6,
      blysk=[(smooth(z.T([(112, 218), (100, 240), (94, 258)])), 5, .6)])
# wątroba – półprzezroczysty płat: kopuła płata prawego, spłycenie w linii pośrodkowej, płat lewy; ostry brzeg przedni
gora = [(-6, 262), (-4, 190), (0, 120), (10, 62), (34, 28), (70, 13), (108, 14), (142, 24), (176, 24), (208, 34), (232, 60)]
dol = [(249, 104), (252, 150), (245, 186), J, (222, 219), (196, 236), (172, 244), (158, 246.5), (150, 243), (146, 252), (133, 262), (116, 268), (104, 262), (84, 264),
       (60, 276), (30, 284), (8, 283)]
dw = gladka(z.T(gora + dol), 8)
u = uzyj(S, 'wa', dw)
g = S.lingrad('wag', *z.p(30, 20), *z.p(190, 260), [(0, 'musc', .42), (1, 'musc', .52)], 'userSpaceOnUse')
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="330"><rect x="0" y="0" width="380" height="330" style="fill:%s"/></mask>' % (
    S.id('wm'), S.lingrad('wmg', 4, 0, 40, 0, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse')))
S.add('<g mask="%s"><g style="opacity:.93">' % S.ref('wm'))
u(fill=g)
S.add('<g %s>' % u.clip)
cien_swiatlo(S, u, 'musc', .6, 1.05, .5, .26)
pasmo(S, z.T([(20, 120), (26, 78), (46, 46), (78, 32)]), 12, 'bg', .6, 3)
# przyczep więzadła sierpowatego i dół więzadła obłego
pasmo(S, z.T([(143, 26), (138, 90), (142, 160), (149, 243)]), 5, 'musc', .55, 1.6)
S.eg(), S.eg()
S.path(smooth(z.T([(143, 26), (138, 90), (142, 160), (149, 243)])), stroke='cc', sw=1.1, sop=.38)
u(stroke='cc', sw=2)
S.eg()
# lewy łuk żebrowy
luk = cr_pts([(196, 122), (218, 160), J, (262, 218), (290, 240), (326, 257)], 10)
dl, _, _ = tube(z.T(luk), 10, 13)
gl = S.lingrad('luk', *z.p(196, 122), *z.p(330, 260), [(0, 'bone', 0), (.2, 'bone', .75), (.36, 'bone', 1), (.8, 'bone', 1), (1, 'bone', 0)], 'userSpaceOnUse')
gk = S.lingrad('lukk', *z.p(196, 122), *z.p(330, 260), [(0, 'cc', 0), (.2, 'cc', .5), (.36, 'cc', 1), (.75, 'cc', 1), (.97, 'cc', 0)], 'userSpaceOnUse')
gc = S.lingrad('lukc', *z.p(196, 122), *z.p(330, 260), [(0, 'cc', 0), (.3, 'cc', .9), (.8, 'cc', .9), (1, 'cc', 0)], 'userSpaceOnUse')
miekka_linia(S, smooth(z.T(luk)), gc, 11, 2.2, .3, '1 4.5')
S.path(dl, fill=gl, stroke=gk, sw=1.3)
S.path(smooth(offset_poly(z.T(luk), -2.4)[14:-8:6]), stroke='bg', sw=2.4, sop=.8)

# ================= B. ściana tylna =================
z = zb
S.path('M%s 372V656' % f(z.srodek), stroke='cc', sw=1, sop=.4, dash='7 3 1.5 3')
S.defs.append('@@')
n0 = len(S.body)
# przepona: kopuła
miekki(S, cr_pts(z.T([(196, 176), (188, 120), (192, 60), (214, 26), (250, 14), (290, 24), (320, 60), (326, 120), (300, 178)]), 8, True), 'ven', .42, 5)
S.path(''.join('M%sQ%s %s' % (P(z.p(214 + 2 * k, 190)), P(z.p(196 + 13 * k, 110)), P(z.p(188 + 20 * k, 38))) for k in range(6)), stroke='ven', sw=1.2, sop=.3)
# nerka, nadnercze
bryla(S, gladka(z.T(NERKA)), 'ne', (('soft', 1), ('musc', .75)), cien='cc', moc=.3, sk=.7, kontur=1.5,
      blysk=[(smooth(z.T([(234, 146), (229, 160), (232, 176)])), 6, .45)])
bryla(S, gladka(z.T(NADNERCZE)), 'nn', (('soft3', 1), ('yel', .6)), cien='yel', moc=.6, sk=.35, kontur=1.4)
sledziona(S, z, 'sb')
# krezka okrężnicy
OKR = cr_pts([(56, 292), (84, 281), (112, 268), (146, 260), (180, 269), (208, 271), (238, 256), (262, 231), (282, 199), (297, 170), (312, 156), (326, 168), (331, 200),
              (331, 236), (328, 276)], 10)
kz = [(130, 262), (160, 232), (200, 208), (240, 186), (276, 160), (296, 180), (262, 236), (212, 270), (150, 264)]
S.path(gladka(z.T(kz)), fill='soft3', fop=.9)
S.path(gladka(z.T(kz)), fill='oth', fop=.22)
S.path(''.join('M%sQ%s %s' % (P(z.p(*a)), P(z.p(*b)), P(z.p(*c))) for a, b, c in
               [((168, 226), (170, 250), (176, 280)), ((196, 212), (202, 246), (214, 280)), ((224, 198), (238, 232), (246, 264)), ((250, 182), (264, 206), (274, 236))]),
       stroke='yel', sw=1, sop=.4)
trzustka(S, z)
S.add('<g %s>' % winieta(S, 'om', 66, 300, 270, 325, 8))
okreznica(S, z.T(OKR), 27, 'ok')
S.eg()
# tętnica śledzionowa
ta = []
tr = cr_pts([(166, 203), (186, 194), (210, 180), (236, 165), (262, 149), (277, 138)], 14)
At = arclen(tr)
Nt = normals(tr)
for q, a, nn in zip(tr, At, Nt):
    k = math.sin(a / 5.2) * 3.4 * min(1, a / 12)
    ta.append((q[0] + nn[0] * k, q[1] + nn[1] * k))
rurka(S, z.T(ta[::3]), 3.7, 2.8, 'art', gesto=4)
grupa = '\n'.join(S.body[n0:])
S.body = S.body[:n0]
i = S.defs.index('@@')
S.defs.pop(i)
S.defs.append('<g id="%s">%s</g>' % (S.id('loze'), grupa))
S.add('<use href="#%s" style="opacity:.34"/>' % S.id('loze'))
z.dwunastnica(S, 'db', moc=.35)
uz = uzyj(S, 'zb', z.d)
S.add('<g %s>' % uz.clip)
uz(fill='bg')
uz(fill='ven', fop=.14)
S.add('<use href="#%s"/>' % S.id('loze'))
cien_swiatlo(S, uz, 'cc', .10, z.s, .3, .1)
S.eg()
S.path(polyline(_dec(z.pl[:-1] + z.km)), stroke='cc', sw=1.9)
S.path(polyline(_dec(z.pp[:-1] + z.kw)), stroke='cc', sw=1.9)
S.path(smooth(z.kr), stroke='cc', sw=1.3, sop=.7)
z.ujscie(S, 1.9)
if '-b' not in sys.argv:
    S.text(190, 20, 'Ściana przednia', size=14, weight=700, anchor='middle')
    S.text(190, 344, 'Ściana tylna – łoże żołądka', size=14, weight=700, anchor='middle')
    S.text(190, 360, 'widok od przodu, żołądek przezroczysty', size=11.5, weight=500, anchor='middle', op=.8)

    def L(x, y, nm, sub, pts, anchor='start', nr=None):
        S.label(x, y, nm, sub, anchor=anchor)
        if nr:
            a, b = pts[-1], pts[-2]
            l = math.hypot(a[0] - b[0], a[1] - b[1])
            S.leader(pts[:-1] + [(a[0] + (b[0] - a[0]) * 7 / l, a[1] + (b[1] - a[1]) * 7 / l)], dot=False)
            S.num(a[0], a[1], nr, r=7.2)
        else:
            S.leader(pts)
    T = za.p
    S.label(34, 118, 'wątroba', ['przylega płatem', 'lewym i czworo-', 'bocznym'], size=14)
    L(10, 304, ['pęcherzyk', 'żółciowy'], None, [(67, 300), T(97, 275)])
    L(370, 52, 'przepona', None, [(314, 48), T(256, 50)], 'end')
    L(370, 118, 'śledziona', None, [(311, 114), T(309, 100)], 'end')
    L(370, 214, ['lewy łuk', 'żebrowy'], None, [(318, 210), T(300, 246)], 'end')
    L(370, 302, 'pole żołądkowe', ['przednia ściana', 'brzucha'], [(276, 298), T(214, 252)], 'end')
    T = zb.p
    L(370, 398, 'przepona', None, [(314, 394), T(243, 56)], 'end', 6)
    L(370, 452, 'śledziona', None, [(311, 448), T(287, 100)], 'end', 5)
    L(370, 640, ['okrężnica', 'poprzeczna'], 'z krezką', [(306, 636), T(246, 250)], 'end', 1)
    L(10, 440, ['lewe', 'nadnercze'], None, [(40, 436), (90, 452), T(222, 112)], nr=4)
    L(10, 492, 'lewa nerka', 'górna część', [(76, 488), (110, 490), T(247, 137)], nr=3)
    L(10, 540, ['tętnica', 'śledzionowa'], None, [(54, 536), (100, 546), T(205, 184.5)])
    L(10, 646, 'trzustka', None, [(60, 642), (84, 628), T(140, 246)], nr=2)
    S.text(190, 682, 'Między żołądkiem a łożem jest szczelina torby sieciowej.', size=11.5, weight=500, anchor='middle', op=.85)

zapis(S)
