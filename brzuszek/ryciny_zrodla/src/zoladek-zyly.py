import sys
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/src')
from _P1_wspolne import *
from _P1_wspolne import _dec, _res, _random
import _P1_wspolne as W
S = Svg('zoladek-zyly', 544, 'Żyły żołądka: trzy drogi do żyły wrotnej, widok od przodu')
z = Zoladek(1.06, -17, 24)
T, p = z.T, z.p
s = z.s
# opuszka dwunastnicy lekko uniesiona – żyła wrotna biegnie za nią
z.dg = T(cr_pts([(124.5, 221.6), (117, 212), (106, 205), (92, 201), (76, 201), (60, 204)], 8))
z.dd = T(cr_pts([(124.5, 254.2), (117, 258), (106, 259), (92, 256), (76, 252), (60, 250)], 8))
z.dwun = z.dg + z.dd[::-1]
D1, D2, D3 = 'teal', 'oth', 'art'
W.TRZUSTKA_OS[:] = TRZUSTKA_OS_N
# ---------- osie (współrzędne wzorca; kierunek zgodny z biegiem krwi)
wrotna = [(147, 213), (131, 213), (114, 208), (101, 195), (93, 171), (88.5, 142), (86, 112)]
sledz = [(304, 134), (288, 147), (262, 166), (232, 184), (206, 197), (180, 207), (160, 212), (147, 213)]
krezk = [(137, 334), (139, 300), (142.5, 262), (145.5, 236), (147, 213)]
luk_m = offset_poly(z.km, 5.6 * s)
luk_w = offset_poly(z._G, -14.5 * s)
zes_m, zes_w = .60, .60
zlewa = odc(luk_m, zes_m, .10) + T([(174.4, 85), (170.5, 81.5), (165.5, 88), (160, 106), (155, 132), (150.5, 160), (146, 186), (141, 209)])
zprawa = odc(luk_m, zes_m, .93) + T([(128, 215), (121, 211.5)])
zsl = odc(luk_w, zes_w, .43) + T([(309.5, 160), (308, 149), (303, 138.5)])
zsp = odc(luk_w, zes_w, .835) + T([(158, 283), (149, 276), (143.6, 264), (143.8, 252)])
przed = T([(131, 256), (123, 250), (120.6, 238), (119.6, 226), (115, 213)])
# ---------- sieć większa
i0 = next(i for i, q in enumerate(z.kw) if q[1] > p(0, 214)[1] and q[0] > p(200, 0)[0])
miekki(S, z.kw[i0:] + [p(112, 292), p(134, 318), p(180, 331), p(236, 326), p(276, 300), p(292, 262), p(296, 236)], 'soft3', .62, 9)


def droga(pts, kolor, w=13, op=.34):
    miekka_linia(S, polyline(_dec(pts, .3)), kolor, w, 2.4, op)


def groty(pts, ts, r=2.6):
    A = arclen(pts)[-1]
    for t in ts:
        a, b = point_at(pts, A * t - 1.5), point_at(pts, A * t + 1.5)
        grocik(S, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, math.degrees(math.atan2(b[1] - a[1], b[0] - a[0])), r)


KZ = zanik(S, 'kz', -10, -5, p(0, 312)[1], p(0, 335)[1])


def glebokie(op=None):
    """trzustka z żyłami w głębi – raz w pełni, raz jako prześwit przez żołądek"""
    rurka(S, zlewa, 2.8, 4.6, 'mix', gesto=4)
    S.add('<g %s>' % KZ)
    rurka(S, T(krezk), 8.8, 9.4, 'mix')
    S.eg()
    rurka(S, T(sledz), 6.4, 7.6, 'mix')
    rurka(S, T(wrotna), 11, 10.4, 'mix')
    S.circle(*p(147, 213), 4.3, fill='mix')


def trz(op):
    S.add('<g style="opacity:%s">' % op)
    S.add('<use href="#%s" style="fill:%s;fill-opacity:.75;stroke:currentColor;stroke-width:1.1"/>' % (S.id('tr'), C['soft3']))
    S.add('<use href="#%s"/>' % S.id('trz'))
    S.eg()


W.TRZUSTKA_OS[:] = [(114, 238), (124, 236), (137, 228), (156, 211), (180, 199), (206, 191), (232, 180), (260, 165), (284, 149)]
W.TRZUSTKA_W[:] = [28, 32, 29, 24, 26, 30, 29, 25, 12]
tp = trzustka_kontur(z, 13)
tp = max(tp.geoms, key=lambda q: q.area) if hasattr(tp, 'geoms') else tp
S.defs.append('<path id="%s" d="%s"/>' % (S.id('tr'), polyline(_dec(list(tp.exterior.coords), .15)) + 'Z'))
n0 = len(S.body)
zraziki(S, tp.buffer(-2.4), n=30, r=5.2, kolor='yel', op=.6, sw=1)
q = S.body.pop()
S.defs.append(q.replace('<path ', '<path id="%s" ' % S.id('trz'), 1))
droga(zlewa, D3, op=.26)
glebokie()
trz(.5)
# ---------- wątroba (brzeg dolny; rozpływa się ku górze) – zasłania koniec żyły wrotnej
wat = [(-30, 128), (4, 131), (36, 128), (62, 121), (84, 117), (98, 108), (120, 92), (138, 70), (146, 46), (140, 20), (60, -10), (-30, -10)]
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="330"><rect x="0" y="0" width="380" height="330" style="fill:%s"/></mask>' % (
    S.id('wm'), S.radgrad('wmg', p(82, 0)[0], p(0, 116)[1], 68, [(0, 'bg', 1), (.62, 'bg', 1), (1, 'bg', 0)], units='userSpaceOnUse')))
S.add('<g mask="%s">' % S.ref('wm'))
bryla(S, gladka(T(wat)), 'wa', (('musc', .5),), cien='musc', moc=.6, sk=.9, kontur=1.9, rzut=.16, ciemno=.3)
S.eg()
z.dwunastnica(S, moc=.35)
z.zoladek(S, moc=.42, ciemno=.2)
# prześwit przez dwunastnicę i żołądek
dz = S.clip('prz', polyline(_dec(z.zarys)) + 'Z' + polyline(_dec(z.dwun)) + 'Z')
S.add('<g %s style="opacity:.6">' % dz)
glebokie()
trz(.55)
S.eg()
# ---------- śledziona
bryla(S, gladka(T(SLEDZIONA_B)), 'sl', (('soft4', 1), ('mix', .28)), cien='mix', moc=.65, sk=.7 * s, kontur=1.7, rzut=.18,
      blysk=[(smooth(T([(334, 70), (343, 90), (346, 114)])), 5 * s, .55)])
gor = [(311, 100), (311, 112), (308, 122), (302, 135.5)]
dlo = [(313, 156), (312, 147), (308, 140), (302, 135.5)]
KR = [((284, 104), (296, 103), (303, 112), (306, 126)), ((281, 84), (298, 84), (306, 100), (309.5, 118)), ((272, 62), (294, 57), (307, 80), (311, 108)),
      ((245, 46), (262, 28), (288, 36), (306, 68), (311, 100))]
# poświaty dróg
for q in KR:
    droga(cr_pts(T(q), 6), D1, 8)
droga(zsl[:-1], D1)
droga(zsp[:-1], D2)
droga(zlewa[:14], D3, op=.26)
droga(zprawa, D3, op=.26)
xm, ym = point_at(luk_m, arclen(luk_m)[-1] * zes_m)
xw, yw = point_at(luk_w, arclen(luk_w)[-1] * zes_w)
xk, yk = p(171, 78)
poswiata(S, xk, yk - 5, 22, ry=25)
G = Galazki(S, 'mix', 4)
for q in (((309, 119), (315, 116), (324, 118)), ((311, 108), (315, 104), (321, 104)), ((311, 100), (312, 92), (317, 85)), ((309.5, 141), (315, 135), (325, 133)),
          ((312, 147), (316, 147), (323, 147)), ((313, 156), (316, 161), (323, 163))):
    G.nitka(T(q), 2.4)
for q in KR:
    G.nitka(T(q), 2.2)
G.rysuj(obrys=.8)
rurka(S, T(gor), 3, 4.4, 'mix', gesto=6)
rurka(S, T(dlo), 3, 4.4, 'mix', gesto=6)


def baza(L, t):
    A = arclen(L)[-1]
    a, b = point_at(L, A * t), point_at(L, A * min(1, t + .01))
    return a, math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))


G = Galazki(S, 'mix', 11)
for t, L, w in ((.16, 26, 1.6), (.29, 40, 1.9), (.42, 34, 1.7), (.555, 30, 1.6), (.70, 26, 1.5), (.82, 24, 1.4)):
    a, k = baza(luk_m, t)
    G.dodaj(a, k - 68 if t < .6 else k - 100, L * s, w, krzyw=.12 if t < .6 else -.1, odn=2)
for t, L, w in ((.33, 34, 1.6), (.455, 38, 1.7), (.55, 34, 1.6), (.655, 32, 1.7), (.745, 34, 1.7), (.825, 30, 1.6)):
    a, k = baza(luk_w, t)
    G.dodaj(a, k + 90 + (20 if t < .5 else 6 if t < .6 else -10 if t < .7 else -14), L * s, w, krzyw=.06, odn=2)
G.rysuj(obrys=.35)
G = Galazki(S, 'mix', 21)
for t, L in ((.50, 28), (.58, 32), (.67, 36), (.745, 38), (.815, 34)):
    a, k = baza(luk_w, t)
    G.dodaj(a, k - 90 + (18 if t < .7 else 0), L * s, 1.4, krzyw=-.05, odn=2)
G.rysuj(op=.75, obrys=0)
# żyły przełyku (układ żył głównych)
G = Galazki(S, 'ven', 3)
for q in (((170.5, 80), (168, 66), (171, 50), (167, 34), (169, 20)), ((172, 80), (178, 64), (177, 48), (180, 34), (178, 20)), ((173.5, 82), (186, 70), (187, 54), (184, 42))):
    G.nitka(T(q), 2)
G.rysuj(obrys=.7)
# wieńce żylne
rurka(S, zsl, 2.7, 3.8, 'mix', gesto=4)
rurka(S, zsp, 2.9, 4.2, 'mix', gesto=4)
rurka(S, przed, 1.5, 2, 'mix', gesto=6)
rurka(S, zprawa, 2.3, 3.2, 'mix', gesto=4)
S.add('<g %s>' % S.clip('zl', polyline([(158, 0), (380, 0), (380, 330), (158, 330), (158, 178), (130, 178), (130, 0)]) + 'Z'))
rurka(S, zlewa, 2.8, 4.6, 'mix', gesto=4)
S.eg()
# groty biegu krwi
groty(T(cr_pts(wrotna, 8)), (.62, .86), 4.6)
groty(T(cr_pts(krezk, 8)), (.2,), 4)
groty(zlewa, (.30, .74), 2.7)
groty(zprawa, (.42,), 2.2)
groty(zsl, (.32, .62), 2.5)
groty(zsp, (.38, .72), 2.6)
groty(T(cr_pts(sledz, 8)), (.40, .66), 3.4)
if '-b' not in sys.argv:
    def L(x, y, nm, sub, pts, anchor='start'):
        S.label(x, y, nm, sub, anchor=anchor)
        S.leader(pts)
    L(10, 24, ['zespolenie', 'z żyłami przełyku'], 'do ż. głównej górnej', [(114, 35), (126, 38), p(167, 71)])
    L(10, 84, 'ż. żołądkowa lewa', None, [(116, 80), (128, 86), p(153, 142)])
    S.text(44, 119, 'wątroba', size=12.5, weight=650)
    L(10, 200, 'ż. wrotna', None, [(63, 196), p(90.8, 157)])
    L(10, 330, ['żyła', 'przedodźwiernikowa'], None, [(38, 326), p(120.6, 238)])
    L(10, 378, ['ż. krezkowa', 'górna'], None, [(81, 374), p(138.7, 306)])
    L(166, 414, ['ż. żołądkowo-', 'sieciowa prawa'], None, [(200, 402), point_at(luk_w, arclen(luk_w)[-1] * .72)])
    L(370, 366, ['ż. żołądkowo-', 'sieciowa lewa'], None, [(334, 353), point_at(luk_w, arclen(luk_w)[-1] * .5)], 'end')
    L(370, 24, 'śledziona', ['odsunięta', 'w bok'], [(343, 58), p(338, 72)], 'end')
    L(196, 22, ['żż. żołądkowe', 'krótkie'], None, [(270, 18), (280, 22), p(286, 35)])
    S.label(248, 140, 'ż. śledzionowa', 'za trzustką', anchor='middle')
    S.leader([(262, 159), point_at(T(cr_pts(sledz, 8)), 52)])
    L(182, 290, ['ż. żołądkowa', 'prawa'], None, [(196, 278), p(176, 224)])
    S.label(248, 262, 'trzustka', anchor='middle')
    S.leader([(248, 250), p(238, 186)])
    for n, (x, y), k in ((1, p(166, 209.5), 'teal'), (2, p(143.6, 290), 'oth'), (3, p(147.5, 184), 'art')):
        S.circle(x, y, 11.5, fill='bg', fop=.7)
        S.circle(x, y, 11.5, fill=k, fop=.4)
        S.num(x, y, n, r=8, size=12)
    y = 452
    S.path('M14 %sH366' % f(y - 16), stroke='cc', sw=.8, sop=.3)
    for i, (k, a, b) in enumerate((('teal', 'przez ż. śledzionową', 'żż. żołądkowe krótkie i ż. żołądkowo-sieciowa lewa'),
                                   ('oth', 'przez ż. krezkową górną', 'ż. żołądkowo-sieciowa prawa'),
                                   ('art', 'wprost do ż. wrotnej', 'ż. żołądkowa lewa i prawa, ż. przedodźwiernikowa'))):
        yy = y + 4 + i * 32
        S.circle(23, yy, 12, fill=k, fop=.3)
        S.num(23, yy, i + 1, r=8, size=12)
        S.label(42, yy + .5, a, b)
zapis(S)
