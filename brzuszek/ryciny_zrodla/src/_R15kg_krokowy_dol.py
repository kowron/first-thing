# dolny panel (przekrój poprzeczny) i napisy ryciny gruczol-krokowy (przez exec)
QX, QY = 190, 460


def V(P_):
    return [(QX + x * K, QY + y * K) for x, y in P_]


def lustr(P_):
    return P_ + [(-x, y) for x, y in P_[::-1] if x > .001]


# odbytnica z tyłu
ro = pol(V(C([(-2.6, 1.95), (-1.6, 1.52), (-.7, 1.34), (0, 1.3), (.7, 1.34), (1.6, 1.52), (2.6, 1.95)]) + C([(2.5, 2.4), (1.5, 1.92), (.6, 1.72), (0, 1.69), (-.6, 1.72), (-1.5, 1.92), (-2.5, 2.4)])))
sl = pol(V(C([(2.5, 2.4), (1.5, 1.92), (.6, 1.72), (0, 1.69), (-.6, 1.72), (-1.5, 1.92), (-2.5, 2.4)]) + [(-2.5, 2.45), (2.5, 2.45)]))
S.path(gd(sl), fill='soft'); S.path(gd(sl), fill='musc', fop=.18)
mies(S, 'ro', ro, krycie=.85, t0=.12, t1=.4, rzut=None, glebia=5, zostaw=True)
peczki(S, ro.buffer(-2), kat_do_linii(V([(-2.4, 1.9), (-1.6, 1.6), (-.6, 1.5), (.6, 1.5), (1.6, 1.6), (2.4, 1.9)])), n=34, L=8, w=1.3, op=.3, seed=2, odst=7)
S.eg(); S.uz('ro', stroke='cc', sw=1.6)
for n_, xa, xb in (('w6', 72, 100), ('w7', 308, 280)):
    S.rect(min(xa, xb) - 2, QY + 62, 32, 56, fill=S.lingrad(n_, xa, 0, xb, 0, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
# dźwigacze odbytu po bokach
for zn in (-1, 1):
    g, p = pas_zm(V([(zn * x, y) for x, y in ((2.35, -1.55), (2.6, -.6), (2.52, .35), (2.1, 1.05), (1.55, 1.45))]), interp([(0, 11), (.5, 15), (1, 10)]))
    mies(S, 'dz%d' % (zn + 1), g, rownolegle(p, lambda t: 14, (-.28, 0, .28)), krycie=.8, t1=.4, rzut=(1.4, 2.2), glebia=4)
S.rect(60, QY - 74, 260, 48, fill=S.lingrad('w8', 0, QY - 58, 0, QY - 28, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
# splot żylny
for x, y, r in ((-1.95, -.75, 6), (-1.5, -1.12, 6.4), (-.95, -1.36, 5.6), (-.3, -1.42, 6.4), (.38, -1.45, 5.2), (1.0, -1.34, 6.2), (1.55, -1.08, 5.4), (2.0, -.68, 6), (2.22, -.1, 4.6), (-2.2, -.15, 5), (-2.06, .55, 4.4), (2.04, .6, 4.6)):
    g = nieregularna(*V([(x, y)])[0], r * 1.15, r * .9, x * 40, .05, 4, int(r * 10))
    S.path(gd(g), fill='bg'); S.path(gd(g), fill='ven', fop=.85, stroke='cc', sw=1.2); S.path(gd(g.buffer(-2)), fill='bg', fop=.45)
# gruczoł
gp = W(V([(0, -1.14), (.7, -1.08), (1.38, -.78), (1.84, -.22), (1.88, .34), (1.5, .84), (.9, 1.12), (.38, 1.15), (0, 1.0), (-.38, 1.15), (-.9, 1.12), (-1.5, .84), (-1.88, .34), (-1.84, -.22), (-1.38, -.78), (-.7, -1.08)]))
S.path(gd(gp.buffer(2.8)), fill='bg', stroke='oth', sw=1.8)
bryla(S, 'gp', gp, baza='soft4', ton='mix', t0=.12, t1=.5, glebia=12, kontur=0, rzut=None)
S.wyt('gp')
ks = W(V([(0, -.2), (.5, -.14), (.52, .1), (.3, .36), (0, .42), (-.3, .36), (-.52, .1), (-.5, -.14)]))
rnd = random.Random(9)
D1 = D2 = ''
W0 = V([(0, .02)])[0]
for i in range(34):
    p = gp.exterior.interpolate((i + .3) / 34, normalized=True)
    a = math.atan2(p.y - W0[1], p.x - W0[0]); d = math.hypot(p.x - W0[0], p.y - W0[1])
    r0, r1 = 27 if abs(math.cos(a)) > .5 else 22, d - rnd.uniform(5, 9)
    if r1 - r0 < 9:
        continue
    P0 = (W0[0] + r0 * math.cos(a), W0[1] + r0 * math.sin(a) * .8); P1 = (W0[0] + r1 * math.cos(a), W0[1] + r1 * math.sin(a))
    b = rnd.uniform(-.09, .09)
    m = ((P0[0] + P1[0]) / 2 - (P1[1] - P0[1]) * b, (P0[1] + P1[1]) / 2 + (P1[0] - P0[0]) * b)
    D1 += 'M%s %sQ%s %s %s %s' % tuple(map(f, P0 + m + P1))
    for t in (.6, .82):
        q = (m[0] + (P1[0] - m[0]) * (t - .5) * 2, m[1] + (P1[1] - m[1]) * (t - .5) * 2)
        z = rnd.choice((-1, 1)) * rnd.uniform(.5, .8); l = rnd.uniform(5, 9)
        e = (q[0] + l * math.cos(a + z), q[1] + l * math.sin(a + z))
        D1 += 'M%s %sL%s %s' % tuple(map(f, q + e)); D2 += 'M%s %sh0' % (f(e[0]), f(e[1]))
    D2 += 'M%s %sh0' % (f(P1[0]), f(P1[1]))
S.path(D1, stroke='mix', sw=1.1, sop=.6); S.path(D2, stroke='mix', sw=4, sop=.55); S.path(D2, stroke='soft4', sw=1.6)
S.path(gd(ks), fill='bg', fop=.6); S.path(gd(ks), fill='hi', fop=.75)
S.eg()
S.uz('gp', stroke='cc', sw=2)
# cewka: półksiężyc wypukły do przodu, od tyłu wpukla się grzebień
cz = W(V([(0, -.5), (.3, -.42), (.5, -.2), (.54, .02), (.44, .06), (.32, -.1), (.16, -.2), (0, -.22), (-.16, -.2), (-.32, -.1), (-.44, .06), (-.54, .02), (-.5, -.2), (-.3, -.42)]))
S.path(gd(cz.buffer(2.6)), fill='bg', stroke='cc', sw=1.3); S.path(gd(cz.buffer(2.6)), fill='soft'); S.path(gd(cz.buffer(2.6)), fill='musc', fop=.3)
S.path(gd(cz.buffer(-1)), fill='soft3', stroke='cc', sw=1.1); S.path(gd(cz.buffer(-1)), fill='yel', fop=.45)
# przewody wytryskowe tuż obok siebie
x, y = V([(0, .2)])[0]
for zn in (-1, 1):
    S.ellipse(x + zn * 4, y, 2.9, 3.9, fill='grn', stroke='cc', sw=1.1, rot=zn * 14)
S.rect(60, QY + 78, 260, 34, fill=S.lingrad('w5', 0, QY + 80, 0, QY + 104, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse'))

if NAP:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_R15kg_krokowy_napisy.py'), encoding='utf-8').read())
