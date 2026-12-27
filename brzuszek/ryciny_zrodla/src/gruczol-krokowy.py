import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _R15kg_wspolne import *
FINAL, NAP = 'final' in sys.argv, 'bez' not in sys.argv
S = Rys('gruczol-krokowy', 690, 'Gruczoł krokowy w przekroju pośrodkowym i poprzecznym z cewką moczową, przewodami wytryskowymi i sąsiedztwem')
K = 45
OX, OY = 142, 122            # początek układu w cm: przedni brzeg podstawy


def U(*p):
    p = p[0] if len(p) == 1 else p
    if isinstance(p[0], (int, float)):
        return (OX + p[0] * K, OY + p[1] * K)
    return [(OX + x * K, OY + y * K) for x, y in p]


TOP, BOT = 40, 352
S.defs.append('<clipPath id="%s"><rect x="0" y="%s" width="380" height="%s"/></clipPath>' % (S.id('ram'), TOP, BOT - TOP))
S.add('<g clip-path="url(#%s)">' % S.id('ram'))
# ------------------------------------------------------------------ tło: tkanka tłuszczowa i łączna
tlo = box(2, TOP, 378, BOT)
S.path(gd(tlo), fill='soft3', fop=.55)
tl = W(U([(-1.3, -2.4), (-.55, -1.4), (-.05, .1), (.0, 1.0), (.3, 2.1), (.1, 2.5), (-1.2, 2.05), (-1.5, 1.3), (-2.3, -.6), (-2.6, -2.4)]))
tluszcz(S, tl, 6.6, op=.4, seed=4)
tluszcz(S, W(U([(-3.2, 2.0), (-1.7, 2.2), (-.9, 3.2), (-1.4, 4.2), (-3.2, 5.2)])), 7, op=.34, seed=8)

# ------------------------------------------------------------------ odbytnica
RP = [(4.0, -2.4), (3.62, -1.5), (3.14, -.5), (2.86, .3), (2.76, .95), (2.56, 1.6), (2.24, 2.25), (2.14, 2.8), (2.38, 3.45), (2.76, 4.2), (3.1, 5.4)]          # przednia ściana, powierzchnia zewnętrzna
sc = U(C(RP))
wn = offset_poly(sc, -.36 * K)
if wn[0][0] < sc[0][0]:
    wn = offset_poly(sc, .36 * K)
sw_ = pol(wn + [(392, BOT + 40), (392, 0)])
S.path(gd(sw_), fill='bg'); S.path(gd(sw_), fill='soft')
S.path(gd(sw_), fill=S.lingrad('odb', 270, 0, 380, 0, [(0, 'musc', .42), (.35, 'musc', .2), (1, 'musc', .06)], 'userSpaceOnUse'))
fa = ''
for a, b, c in (((3.24, 0.3), (3.8, .7), (4.9, .5)), ((2.78, 2.0), (3.4, 2.35), (4.7, 2.3))):
    fa += linia(U([a, b, c]))
S.path(fa, stroke='bg', sw=4, sop=.7); S.path(fa, stroke='cc', sw=1, sop=.32, attrs='transform="translate(0 2.2)"')
sr = pol(sc + wn[::-1])
mies(S, 'od', sr, krycie=.85, t0=.12, t1=.4, rzut=(-1.4, 2), rzut_op=.12, glebia=5, zostaw=True)
S.path(rd(offset_poly(wn, -4 if offset_poly(wn, 4)[0][0] > wn[0][0] else 4)), stroke='bg', sw=1, sop=.6)
peczki(S, sr.buffer(-1.5), kat_do_linii(sc), n=60, L=8, w=1.2, op=.3, seed=3, odst=7)
S.eg()
S.uz('od', stroke='cc', sw=1.7)
S.path(rd(wn), stroke='soft', sw=3.4)
S.path(rd(offset_poly(wn, 1.7 if offset_poly(wn, 4)[0][0] > wn[0][0] else -1.7)), stroke='cc', sw=1.1)

# ------------------------------------------------------------------ opuszka prącia, przepona moczowo-płciowa, środek ścięgnisty
op_ = W(U([(1.72, 4.05), (1.95, 4.45), (1.7, 4.95), (.9, 5.2), (-.4, 5.1), (-1.8, 4.7), (-3.6, 4.2), (-3.6, 3.1), (-1.6, 3.35), (-.5, 3.45), (.7, 3.75)]))
bryla(S, 'op', op_, baza='soft4', ton='mix', t0=.12, t1=.45, glebia=8, kontur=0, rzut=(1.5, 2.4))
gabczasta(S, op_.buffer(-3), r=2.9, kolor='mix', op=.45, seed=6, gest=1)
S.uz('op', stroke='cc', sw=1.7)
cs = W(U([(1.72, 3.3), (2.02, 3.15), (2.16, 3.5), (2.36, 4.0), (2.2, 4.35), (1.95, 4.3), (1.7, 3.9)]))
S.path(gd(cs.buffer(.01)), fill='bg'); S.path(gd(cs), fill='bone', fop=.8, stroke='cc', sw=1.2)
S.path(linia(U([(1.8, 3.5), (2.1, 3.7), (2.25, 4.1)])) + linia(U([(1.8, 3.85), (2.0, 3.75), (2.12, 3.35)])), stroke='cc', sw=.8, sop=.4)
PG = [(-.62, 2.34), (-.3, 2.46), (.3, 2.7), (.95, 2.96), (1.4, 3.1), (1.8, 3.26)]
PD = [(-.74, 3.07), (-.4, 3.2), (.4, 3.55), (1.1, 3.85), (1.74, 4.06)]
prz = pol(U(C(PG) + [(1.86, 3.5), (1.84, 3.85)] + C(PD)[::-1] + [(-.8, 2.7)]))
mies(S, 'pr', prz, krycie=.95, t0=.1, t1=.42, rzut=(1.4, 2.6), glebia=6, zostaw=True)
peczki(S, prz.buffer(-2), kat_do_linii(U(PG)), n=46, L=8, w=1.5, op=.34, seed=5, odst=6.4)
S.eg()
S.uz('pr', stroke='cc', sw=1.7)
S.path(rd(U(C(PG))), stroke='bone', sw=2.2); S.path(rd(U(C(PD))), stroke='bone', sw=2.2)
S.path(rd(offset_poly(U(C(PG)), -1.8)) + rd(offset_poly(U(C(PD)), 1.8)), stroke='cc', sw=1.1)
lt = elipsa(*U(-.72, 2.7), 5, 17, -12)
S.path(gd(lt), fill='bg'); S.path(gd(lt), fill='bone', stroke='cc', sw=1.3)
gb = nieregularna(*U(1.22, 3.5), 7.6, 6.4, 15, .06, 5, 4)
S.path(gd(gb.buffer(2)), fill='cc', fop=.22)
S.path(gd(gb), fill='bg'); S.path(gd(gb), fill='yel', fop=.5, stroke='cc', sw=1.3)
zraziki(S, gb, 7, 2.7, op=.5)

# ------------------------------------------------------------------ pęcherzyk nasienny, bańka nasieniowodu
pn = gladz(unary_union([elipsa(*U(x, y), a, b, r) for x, y, a, b, r in ((2.35, -.5, 13, 9, -55), (2.62, -.85, 14, 11, -30), (2.8, -1.3, 15, 11, -70), (3.12, -1.65, 15, 12, -40), (3.3, -2.15, 16, 12, -70))]), 2.2)
bryla(S, 'pn', pn, baza='soft3', ton='yel', t0=.15, t1=.5, glebia=6, kontur=1.6, rzut=(1.6, 2.6), rzut_op=.18)
S.wyt('pn'); zraziki(S, pn, 22, 5.4, kolor='yel', op=.75, seed=4, sw=1.1); S.eg()
bk = pas(U([(1.79, .16), (1.98, -.32), (2.2, -.95), (2.42, -1.6), (2.62, -2.4)]), 5, 15, cap=True)
bryla(S, 'bk', bk, baza='soft2', ton='grn', t0=.3, t1=.7, glebia=5, kontur=1.6, rzut=(1.6, 2.4), rzut_op=.2)

# ------------------------------------------------------------------ pęcherz moczowy: ściana i światło
pz_z = U(C([(-1.55, -2.6), (-1.1, -1.7), (-.55, -.75), (-.12, .0), (.02, .36)]) + C([(.4, .3), (.9, .16), (1.3, .02)]) + C([(1.52, -.42), (1.82, -1.05), (2.12, -1.75), (2.35, -2.6)]))
pz_w = U(C([(-1.0, -2.6), (-.55, -1.75), (.05, -.85), (.5, -.25), (.66, .1), (.7, .32)]) + C([(.86, .32), (.9, .08), (1.1, -.35), (1.4, -1.0), (1.68, -1.75), (1.9, -2.6)]))
sw = pol(pz_w)
wal = pol(pz_z).difference(sw)
mies(S, 'pc', wal, krycie=.95, t0=.1, t1=.4, rzut=(1.4, 2.4), glebia=6, zostaw=True)
os1, os2 = U(C([(-1.3, -2.6), (-.3, -.9), (.3, .1)])), U(C([(1.05, .1), (1.6, -1), (2.1, -2.6)]))
kk = kat_do_linii(os1); kk2 = kat_do_linii(os2)
peczki(S, wal.buffer(-2), lambda x, y: (kk if x < U(.78, 0)[0] else kk2)(x, y), n=90, L=9, w=1.4, op=.34, seed=7, odst=6)
S.eg()
S.uz('pc', stroke='cc', sw=1.7)
S.path(gd(sw), fill='bg'); S.path(gd(sw), fill='soft3')
S.path(gd(sw), fill=S.lingrad('mo', 100, 60, 220, 90, [(0, 'yel', .3), (1, 'yel', .08)], 'userSpaceOnUse'))
S.path(rd(pz_w), stroke='soft', sw=3.4); S.path(rd(pz_w), stroke='cc', sw=1.2)

# ------------------------------------------------------------------ spojenie łonowe
sp = W(U([(-2.0, -1.0), (-1.62, -.4), (-1.42, .5), (-1.36, 1.35), (-1.56, 1.86), (-1.95, 1.8), (-2.5, 1.1), (-2.95, .1), (-3.02, -.8), (-2.6, -1.22)]))
bryla(S, 'sp', sp, baza='soft4', ton='yel', t0=.02, t1=.3, glebia=9, kontur=1.8, rzut=(2, 3), rzut_op=.14)
S.wyt('sp')
for q in (7, 15, 23):
    S.path(gd(sp.buffer(-q), .3), stroke='mix', sw=1, sop=.3)
S.eg()

# ------------------------------------------------------------------ gruczoł krokowy
GP = [(.02, .36), (.4, .32), (.9, .17), (1.3, .03), (1.55, .06), (1.76, .27), (1.95, .04), (2.24, -.14), (2.54, .06), (2.63, .5), (2.52, 1.1), (2.24, 1.76), (1.8, 2.36), (1.34, 2.84), (1.0, 3.02), (.72, 2.9), (.5, 2.4), (.27, 1.75), (.08, 1.05), (-.02, .62)]
gk = W(U(GP))
S.path(gd(gk.buffer(2.6)), fill='bg', stroke='oth', sw=1.6)            # torebka – powięź sterczu
bryla(S, 'gk', gk, baza='soft4', ton='mix', t0=.12, t1=.5, glebia=12, kontur=0, rzut=None)
CEW = U([(.78, .2), (.96, .75), (1.06, 1.3), (1.05, 1.85), (.95, 2.4), (.76, 2.98), (.52, 3.6), (.26, 4.1), (-.3, 4.38), (-1.4, 4.15), (-3.4, 3.65)])
WZ = U(1.1, 1.62)
PWY = U([(1.77, .18), (1.62, .62), (1.38, 1.12), (1.14, 1.56)])
ce = cr_pts(CEW, 14)
S.wyt('gk')
# płat środkowy: klin między cewką a przewodami
kl = pol(U([(.8, 0), (1.8, 0)]) + cr_pts(PWY, 10) + [p for p in ce if U(0, .1)[1] < p[1] < U(0, 1.56)[1]][::-1])
S.path(gd(kl), fill='bg', fop=.5); S.path(gd(kl), fill='hi', fop=.75)
# istota gruczołowa: rozgałęzione gruczoły ułożone promieniście ku wzgórkowi nasiennemu
rnd = random.Random(4)
D1, D2 = '', ''
obw = list(gk.exterior.coords)
for i in range(30):
    p = gk.exterior.interpolate(i / 30, normalized=True)
    a = math.atan2(p.y - WZ[1], p.x - WZ[0])
    d = math.hypot(p.x - WZ[0], p.y - WZ[1])
    if d < 14:
        continue
    r0, r1 = max(8, d * .22), d - rnd.uniform(5, 9)
    P0 = (WZ[0] + r0 * math.cos(a), WZ[1] + r0 * math.sin(a)); P1 = (WZ[0] + r1 * math.cos(a), WZ[1] + r1 * math.sin(a))
    b = rnd.uniform(-.09, .09)
    m = ((P0[0] + P1[0]) / 2 - (P1[1] - P0[1]) * b, (P0[1] + P1[1]) / 2 + (P1[0] - P0[0]) * b)
    D1 += 'M%s %sQ%s %s %s %s' % tuple(map(f, P0 + m + P1))
    for t in (.62, .82):
        q = (m[0] + (P1[0] - m[0]) * (t - .5) * 2, m[1] + (P1[1] - m[1]) * (t - .5) * 2)
        z = rnd.choice((-1, 1)) * rnd.uniform(.5, .8)
        l = rnd.uniform(5, 9)
        e = (q[0] + l * math.cos(a + z), q[1] + l * math.sin(a + z))
        D1 += 'M%s %sL%s %s' % tuple(map(f, q + e))
        D2 += 'M%s %sh0' % (f(e[0]), f(e[1]))
    D2 += 'M%s %sh0' % (f(P1[0]), f(P1[1]))
S.path(D1, stroke='mix', sw=1.1, sop=.6)
S.path(D2, stroke='mix', sw=4, sop=.55)
S.path(D2, stroke='soft4', sw=1.6)
S.eg()
S.uz('gk', stroke='cc', sw=2)

# przewód wytryskowy
pw = cr_pts(PWY, 12)
S.path(rd(pw), stroke='bg', sw=8.6, sop=.8); S.path(rd(pw), stroke='cc', sw=7); S.path(rd(pw), stroke='grn', sw=4.6)
S.path(rd(offset_poly(pw, 1)), stroke='bg', sw=1.2, sop=.6)
# cewka moczowa
gc = vtube(ce, lambda s, t: 12 - 3 * min(1, max(0, (s - 118) / 30)) + 2 * min(1, max(0, (s - 165) / 40)))[0]
S.path(gd(gc.buffer(1.4)), fill='cc')
S.path(gd(gc), fill='soft')
sr_ = vtube(ce, lambda s, t: 5.4 if s < 120 else 4)[0]
S.path(gd(sr_), fill='soft3', stroke='cc', sw=.8, extra='stroke-opacity:.6'); S.path(gd(sr_), fill='yel', fop=.4)
# wzgórek nasienny – wypukłość tylnej ściany
wz = W([(U(1.17, 1.34)[0], U(0, 1.34)[1]), (U(1.02, 0)[0], U(0, 1.5)[1]), (U(.99, 0)[0], U(0, 1.62)[1]), (U(1.04, 0)[0], U(0, 1.76)[1]), (U(1.17, 0)[0], U(0, 1.92)[1])])
S.path(gd(wz), fill='bg'); S.path(gd(wz), fill='musc', fop=.55, stroke='cc', sw=1.2)
S.circle(*U(1.08, 1.6), 1.9, fill='grn', stroke='cc', sw=1)
# lej: połączenie światła pęcherza z cewką
lj = pol(U([(.52, -.2), (1.05, -.25), (.9, .12), (.86, .42), (.72, .42), (.68, .12)]))
S.path(gd(lj), fill='bg'); S.path(gd(lj), fill='soft3'); S.path(gd(lj), fill=S.lingrad('mo', 100, 60, 220, 90, [(0, 'yel', .3), (1, 'yel', .08)], 'userSpaceOnUse'))

# ------------------------------------------------------------------ więzadło łonowo-sterczowe i splot żylny
wl = pas_zm(U([(-1.42, 1.5), (-.9, 1.42), (-.35, 1.32), (.12, 1.28)]), interp([(0, 13), (.3, 8), (.7, 7.4), (1, 12)]))
g, p = wl
mies(S, 'wl', g, rownolegle(p, lambda t: 9, (-.25, .05, .3)), kol='bone', krycie=.85, ton='yel', t0=.02, t1=.2, kontur=1.5, rzut=(1.4, 2.4), glebia=3, op=.28)
for x, y, r in ((-.72, .45, 6.5), (-.4, .7, 6.8), (-.88, .92, 5.6), (-1.05, .3, 4.4), (-.62, 1.85, 6), (-1.05, 1.95, 4.4)):
    g = nieregularna(*U(x, y), r * 1.12, r * .9, x * 60, .05, 4, int(r * 10))
    S.path(gd(g), fill='bg'); S.path(gd(g), fill='ven', fop=.85, stroke='cc', sw=1.2)
    S.path(gd(g.buffer(-2)), fill='bg', fop=.45)
S.eg()
S.add('<rect x="0" y="%s" width="380" height="26" style="fill:%s"/>' % (TOP - 1, S.lingrad('w1', 0, TOP, 0, TOP + 24, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse')))
S.add('<rect x="0" y="%s" width="380" height="38" style="fill:%s"/>' % (BOT - 37, S.lingrad('w2', 0, BOT - 34, 0, BOT - 1, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse')))
S.add('<rect x="0" y="%s" width="26" height="%s" style="fill:%s"/>' % (TOP - 1, BOT - TOP + 2, S.lingrad('w3', 1, 0, 24, 0, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse')))
S.add('<rect x="346" y="%s" width="34" height="%s" style="fill:%s"/>' % (TOP - 1, BOT - TOP + 2, S.lingrad('w4', 348, 0, 379, 0, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse')))

plik = os.path.join(os.path.dirname(os.path.abspath(__file__)), '_R15kg_krokowy_dol.py')
if os.path.exists(plik):
    exec(open(plik, encoding='utf-8').read())
zapisz8(S, FINAL)
