import sys
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/src')
from _P1_wspolne import *
from _P1_wspolne import _dec, _res, _random
S = Svg('zoladek-tetnice', 516, 'Tętnice żołądka: trzy gałęzie pnia trzewnego i dwa wieńce wzdłuż krzywizn, widok od przodu')
z = Zoladek(1.06, -17, 24)
T, p = z.T, z.p
s = z.s
# ---------- tło: aorta, trzustka
ga = S.lingrad('ao', 0, p(0, 60)[1], 0, p(0, 262)[1], [(0, 'art', 0), (.18, 'art', .3), (.8, 'art', .3), (1, 'art', 0)], 'userSpaceOnUse')
gk = S.lingrad('aok', 0, p(0, 60)[1], 0, p(0, 262)[1], [(0, 'cc', 0), (.2, 'cc', .4), (.75, 'cc', .4), (1, 'cc', 0)], 'userSpaceOnUse')
ax0, ax1 = p(150, 0)[0], p(168, 0)[0]
S.path('M%s %sL%s %sL%s %sL%s %sZ' % (f(ax0), f(p(0, 60)[1]), f(ax1), f(p(0, 60)[1]), f(ax1), f(p(0, 262)[1]), f(ax0), f(p(0, 262)[1])), fill=ga)
for x in (ax0, ax1):
    S.path('M%s %sL%s %s' % (f(x), f(p(0, 60)[1]), f(x + .01), f(p(0, 262)[1])), stroke=gk, sw=1.3)
S.path('M%s %sV%s' % (f(ax0 + 5), f(p(0, 78)[1]), f(p(0, 240)[1])), stroke='bg', sw=3, sop=.55)
import _P1_wspolne as W
W.TRZUSTKA_OS[:] = TRZUSTKA_OS_N
S.add('<g style="opacity:.5">')
trzustka(S, z, 'tr', kontur=1.1, moc=.35, zr=26, rzut=0, tnij=Polygon(T([(118, 120), (260, 120), (260, 200), (190, 240), (128, 240)])))
S.eg()
# ---------- osie naczyń (współrzędne wzorca)
pien = [(160, 151), (154, 156), (149, 164)]
tzl_w = [(150.5, 160), (154, 146), (157, 126), (161, 104), (166, 88)]
luk_m = offset_poly(z.km, 5.6 * s)
zes_m = .60
zstep = [p(*q) for q in tzl_w] + [p(170.5, 81.5), p(174.4, 85)] + odc(luk_m, .10, zes_m)
tww = [(150, 164), (140, 170), (126, 175), (112, 181), (101, 192)]
twl = [(101, 192), (97, 176), (95, 152), (96.5, 134), (98, 119)]
tzd = [(101, 192), (99.5, 206), (99, 226), (99, 242), (99.4, 256)]
tzp = [(96, 166), (104, 171), (111, 183), (117, 199), (126, 212)]
luk_mp = odc(luk_m, .955, zes_m)
tsl = [(151, 163), (160, 167), (172, 172), (186, 175)]
tr = cr_pts([(151, 163), (168, 172), (192, 176), (222, 168), (252, 155), (280, 141), (296, 131), (303.5, 128)], 14)
At = arclen(tr)
Nt = normals(tr)
fala = []
for q, a, nn in zip(tr, At, Nt):
    k = math.sin((a - 6) / 6.1) * 4.6 * min(1, max(0, a - 6) / 16) * min(1, (At[-1] - a) / 14 + .1)
    fala.append((q[0] + nn[0] * k, q[1] + nn[1] * k))
fala = fala[::3]
# ---------- sieć większa – ledwie widoczny fartuch
kwd = z.kw
i0 = next(i for i, q in enumerate(kwd) if q[1] > p(0, 214)[1] and q[0] > p(200, 0)[0])
dol = kwd[i0:]
far = dol + [p(104, 292), p(120, 326), p(180, 344), p(250, 336), p(296, 296), p(301, 236)]
miekki(S, dol + [p(112, 292), p(134, 318), p(180, 331), p(236, 326), p(276, 300), p(292, 262), p(296, 236)], 'soft3', .62, 9)
# ---------- naczynia za żołądkiem i w oknie krzywizny mniejszej
rurka(S, T(twl), 4.6, 4.2)
rurka(S, T(tzd[:4]), 4.2, 3.9)
rurka(S, T(fala), 6.4, 5, gesto=3)
rurka(S, T(tww), 5.4, 4.8)
rurka(S, zstep[:9], 4, 3.6)
x, y = p(159.5, 151)
S.ellipse(x, y, 8, 6.6, fill='cc', fop=.28, rot=-30)
rurka(S, T(pien), 9.4, 7.6)
S.ellipse(x + .4, y - .2, 5, 4.1, fill='art', stroke='cc', sw=1, rot=-30)
S.path(smooth([(x - 2.6, y - 1.2), (x - .8, y - 2.6), (x + 1.6, y - 2.6)]), stroke='bg', sw=1.2, sop=.5)
# ---------- żołądek
z.dwunastnica(S, moc=.35)
z.zoladek(S, moc=.42, ciemno=.2)
# tętnica żołądkowo-dwunastnicza za dwunastnicą i śledzionowa za żołądkiem – prześwitują
S.add('<g style="opacity:.34">')
rurka(S, T(tzd), 4.2, 3.6)
S.eg()
S.add('<g clip-path="%s" style="opacity:.36">' % S.ref('z-c'))
rurka(S, T(fala), 6.4, 5, gesto=3)
S.eg()
# ---------- śledziona z wnęką
ds = gladka(T(SLEDZIONA_B))
bryla(S, ds, 'sl', (('soft4', 1), ('mix', .28)), cien='mix', moc=.65, sk=.7 * s, kontur=1.7, rzut=.18,
      blysk=[(smooth(T([(334, 70), (343, 90), (346, 114)])), 5 * s, .55)])
# koniec tętnicy śledzionowej, gałęzie do wnęki
kon = [q for q in fala if q[0] > 293]
gor = [(303, 128), (308, 122), (311, 112), (311, 100)]
dlo = [(303, 128), (309, 134), (312, 144), (313, 154)]
G = Galazki(S, 'art', 4)
for q in (((309, 119), (315, 116), (324, 118)), ((311, 108), (315, 104), (321, 104)), ((311, 100), (312, 92), (317, 85)), ((309, 134), (315, 132), (325, 133)),
          ((312, 144), (316, 146), (323, 147)), ((313, 154), (316, 161), (323, 163))):
    G.nitka(T(q), 2.3)
G.rysuj(obrys=.8)
# żołądkowe krótkie: z końcowego odcinka i górnych gałęzi
G = Galazki(S, 'art', 7)
for q in (((305, 126), (303, 112), (296, 103), (284, 104)), ((309.5, 118), (306, 100), (298, 84), (281, 84)), ((311, 108), (307, 80), (294, 57), (272, 62)),
          ((311, 100), (306, 68), (288, 36), (262, 28), (245, 46))):
    G.nitka(T(q), 2)
G.rysuj(obrys=.8)
rurka(S, T(gor), 3.6, 2.6, gesto=6)
rurka(S, T(dlo), 3.8, 2.8, gesto=6)
# żołądkowo-sieciowa lewa i prawa
luk_w = offset_poly(z._G, -14.5 * s)
zes_w = .60
lewa = T([(309.5, 135), (309, 148), (309.5, 160)]) + odc(luk_w, .43, zes_w)
prawa = T([(99.4, 256), (101.5, 266), (108, 272.5)]) + odc(luk_w, .955, zes_w)
# poświaty zespoleń
xm, ym = point_at(luk_m, arclen(luk_m)[-1] * zes_m)
xw, yw = point_at(luk_w, arclen(luk_w)[-1] * zes_w)
poswiata(S, xm, ym, 15)
poswiata(S, xw, yw, 17)
# gałązki na ściany i do sieci
G = Galazki(S, 'art', 11)


def baza(L, t, e=0):
    A = arclen(L)[-1]
    a, b = point_at(L, A * t), point_at(L, A * min(1, t + .01))
    return a, math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))


for t, L, w in ((.16, 30, 1.6), (.29, 46, 1.9), (.42, 48, 1.8), (.545, 44, 1.6), (.70, 30, 1.5), (.82, 24, 1.4), (.92, 18, 1.2)):
    a, k = baza(luk_m, t)
    G.dodaj(a, k - 68 if t < .6 else k - 100, L * s, w, krzyw=.12 if t < .6 else -.1, odn=3 if L > 35 else 2)
for t, L, w in ((.33, 38, 1.6), (.455, 42, 1.7), (.55, 38, 1.6), (.655, 36, 1.7), (.745, 40, 1.7), (.835, 38, 1.6), (.92, 32, 1.4)):
    a, k = baza(luk_w, t)
    G.dodaj(a, k + 90 + (20 if t < .5 else 6 if t < .6 else -10 if t < .7 else -14), L * s, w, krzyw=.06, odn=3 if L > 40 else 2)
G.rysuj(obrys=.35)
G = Galazki(S, 'art', 21)
for t, L in ((.50, 30), (.58, 34), (.67, 40), (.745, 44), (.82, 42), (.89, 38), (.955, 30)):
    a, k = baza(luk_w, t)
    G.dodaj(a, k - 90 + (18 if t < .7 else 0), L * s, 1.4, krzyw=-.05, odn=2)
G.rysuj(op=.75, obrys=0)
rurka(S, prawa, 3.9, 2.8, gesto=4)
rurka(S, lewa, 3.3, 2.7, gesto=4)
# wieniec krzywizny mniejszej – na wierzchu
G = Galazki(S, 'art', 3)
for q in (((168, 85), (169, 70), (175, 54), (181, 40)), ((171, 82), (177, 72), (186, 62), (189, 50)), ((173, 84), (182, 82), (194, 88), (202, 96))):
    G.nitka(T(q), 1.7)
G.rysuj(obrys=.6)
rurka(S, zstep[3:], 3.7, 2.7, gesto=5)
rurka(S, T(tzp) + luk_mp, 2.9, 2.3, gesto=5)
if '-b' not in sys.argv:
    def L(x, y, nm, sub, pts, anchor='start'):
        S.label(x, y, nm, sub, anchor=anchor)
        S.leader(pts)
    L(10, 24, 't. żołądkowa lewa', None, [(110, 20), (132, 24), p(160.2, 108)])
    L(10, 50, 'pień trzewny', 'z przodu aorty', [(88, 46), (112, 60), p(153, 158)])
    L(10, 90, ['t. wątrobowa', 'wspólna'], None, [(89, 86), (98, 96), p(127, 174.8)])
    L(10, 134, ['t. wątrobowa', 'właściwa'], 'do wątroby', [(65, 145), p(95.2, 148)])
    L(10, 200, ['t. żołądkowa', 'prawa'], None, [(47, 211), p(112.6, 187)])
    L(10, 328, ['t. żołądkowo-', 'dwunastnicza'], 'za dwunastnicą', [(52, 316), p(98.8, 238)])
    L(96, 416, ['t. żołądkowo-', 'sieciowa prawa'], None, [(140, 404), point_at(luk_w, arclen(luk_w)[-1] * .862)])
    L(370, 366, ['t. żołądkowo-', 'sieciowa lewa'], None, [(334, 353), point_at(luk_w, arclen(luk_w)[-1] * .5)], 'end')
    L(370, 24, 'śledziona', ['odsunięta', 'w bok'], [(343, 58), p(338, 72)], 'end')
    L(196, 22, ['tt. żołądkowe', 'krótkie'], None, [(270, 18), (280, 22), p(286, 35)])
    S.label(248, 134, 't. śledzionowa', 'za żołądkiem', anchor='middle')
    S.leader([(256, 153), min(T(fala), key=lambda q: abs(q[0] - 254))])
    y = 452
    S.path('M14 %sH366' % f(y - 14), stroke='cc', sw=.8, sop=.3)
    S.label(14, y + 4, 'Wieniec krzywizny mniejszej', ['obie tt. żołądkowe,', 'tuż przy krzywiźnie'])
    S.label(198, y + 4, 'Wieniec krzywizny większej', ['obie tt. żołądkowo-sieciowe,', '1–2 cm od krzywizny'])
    poswiata(S, 22, y + 50, 9)
    S.text(36, y + 54, 'zespolenie: każdy wieniec dostaje krew z obu końców', size=11.5, weight=500, op=.85)
zapis(S)
