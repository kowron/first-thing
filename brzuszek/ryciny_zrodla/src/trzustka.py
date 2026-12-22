# Trzustka od przodu: części i dwa przewody (K3). python3 trzustka.py [bryla] [final]
from _K3_wspolne import *
S = Ryc('trzustka', 350, 'Trzustka od przodu: głowa w pętli dwunastnicy, szyjka, trzon, ogon przy śledzionie i dwa przewody trzustki')
u = Uk(1.0, -8, 52)
K = S.k = u.k

# śledziona – za ogonem
SL = [(347, -42), (363, -41), (375, -25), (382, 3), (384, 36), (380, 68), (369, 94), (353, 105), (339, 98), (331, 80), (330, 60), (336, 42), (340.5, 25), (336, 7), (328, -9), (331, -32)]
narzad(S, 'sl', smooth(u.L(SL), True), blysk=u.L([(366, -18), (371, 4), (372.5, 28)]))
S.path(smooth(u.L([(336, -16), (343, -1), (347.5, 18), (346.5, 34), (342, 46)])), stroke='cc', sw=1.2, sop=.5)
smuga(S, 'wn', u.L([(334, -8), (339, 4), (343, 20), (341, 38)]), 6, 2.4, .5, 'mix')

ZOL = [(138, 12), (134.5, 36), (130, 62), (126, 84), (121.5, 100), (118.5, 116), (117, 130), (114, 142), (109, 150), (103, 154)]
rurka(S, u.L(ZOL[:5]), 7.6 * K, 7.4 * K, 'grn')

# ---------------------------------------------------------------- trzustka
pg = u.pg(Polygon(cr_pts(TRZ_P, 8, True)).buffer(0))
gk = guzkowaty(pg, .9 * K, 9.5 * K, 5)
# okienko: miąższ rozchylony wzdłuż przewodów
c1 = resample(cr_pts(u.L(PRZ_P[:-1]), 10), 2)
rnd = random.Random(4)
fala = [rnd.uniform(-1.5, 1.5) for _ in range(200)]
def obw(cc, w):
    L, Rr = [], []
    N = normals(cc)
    n = len(cc)
    for i, (p, nn) in enumerate(zip(cc, N)):
        t = i / (n - 1)
        a = w(t) / 2 + fala[(i // 4) % 200]
        b = w(t) / 2 + fala[(i // 4 + 77) % 200]
        L.append((p[0] + nn[0] * a, p[1] + nn[1] * a))
        Rr.append((p[0] - nn[0] * b, p[1] - nn[1] * b))
    return Polygon(L + Rr[::-1]).buffer(0)
ok = obw(c1, lambda t: 15 + 9 * math.sin(math.pi * min(1, t * 1.5) / 2) if t < .97 else 20)
c2 = resample(cr_pts(u.L(PRZ_DOD), 10), 2)
HACZ = [(178, 186), (170, 176), (163.5, 163), (158, 147), (153, 132), (148, 121.8)]
c3 = resample(cr_pts(u.L(HACZ[:4]), 10), 2)
ok = unary_union([ok, obw(c2, lambda t: 13), obw(c3, lambda t: 11 + 3 * t)]).buffer(3).buffer(-5).buffer(2.5)
ok = ok.intersection(gk.buffer(-3.2))
ok = max(ok.geoms, key=lambda g: g.area) if hasattr(ok, 'geoms') else ok
ok = Polygon(ok.exterior)
gk = gruczol(S, 'tr', pg, seed=5, k=K, r=(7, 12), pomin=ok.buffer(-1))
S.add('<g clip-path="url(#%s)">' % S.id('tr-c'))
# guz sieciowy wypuklony do przodu i ku górze; brzeg przedni trzonu (załamanie światła)
smuga(S, 'gz', u.L([(203, 95), (212, 88), (224, 87), (234, 91)]), 13, 5, .7, 'bg')
smuga(S, 'gz2', u.L([(203, 117), (216, 110), (233, 108), (246, 101)]), 6, 3.5, .3, 'yel')
BP = [(214, 133), (240, 130.5), (262, 124), (283, 113), (303, 100), (322, 86.5), (340, 72)]
S.ksztalt('bp', smooth(u.L(BP)))
miekko(S, 'bp', 5, 2.4, .75, 'bg', (-.8, -2.6), 5)
S.path(smooth(u.L([(x + 3, y + 9) for x, y in BP])), stroke='yel', sw=15, sop=.17)
S.path(smooth(u.L([(x + 3, y + 7) for x, y in BP])), stroke='musc', sw=11, sop=.13)
S.eg()

dok = geom_g(ok, 5)
S.ksztalt('ok', dok)
S.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id('ok-c'), S.id('ok')))
S.use('ok', tr=(1, 1.2), stroke='bg', sw=2, sop=.8)
S.use('ok', fill='soft3')
S.use('ok', fill='yel', fop=.36)
S.use('ok', fill='musc', fop=.24)
S.add('<g clip-path="url(#%s)">' % S.id('ok-c'))
Z = zraziki_gruczolu(ok.buffer(-.5), lambda x, y, r: r.uniform(5.5, 8), 9, .5, 1)[::2]
S.path(zraz_d(Z, 5), fill='soft3', fop=.4)
miekko(S, 'ok', 5, 2.4, .5, 'cc', (.6, 1), 5)

def przewod(P_, w0, w1, co=7):
    c = resample(cr_pts(P_, 14), 1.5)
    N = normals(c)
    n = len(c)
    def tas(dod):
        L, Rr = [], []
        for i, (p, nn) in enumerate(zip(c, N)):
            h = ((w0 + (w1 - w0) * i / (n - 1)) + dod) / 2 if not callable(w0) else (w0(p[0]) + dod) / 2
            L.append((p[0] + nn[0] * h, p[1] + nn[1] * h))
            Rr.append((p[0] - nn[0] * h, p[1] - nn[1] * h))
        return tasma_d(L, Rr, co)
    S.path(tas(1.5), fill='cc')
    d = tas(0)
    S.path(d, fill='bg')
    return c

# dopływy: przewodziki pionowe, z góry i z dołu
D = []
C = cr_pts(u.L(PRZ_P), 14)
A = arclen(C)[-1]
st = [(.075, -1, 11), (.115, 1, 13), (.165, -1, 13), (.21, 1, 13), (.262, -1, 14), (.31, 1, 14), (.36, -1, 14), (.41, 1, 14), (.455, -1, 14), (.5, 1, 14), (.55, -1, 15), (.7, 1, 15), (.76, 1, 15), (.83, 1, 14), (.88, 1, 14)]
for t, s, l in st:
    p, q = point_at(C, A * t), point_at(C, A * (t - .012))
    ux, uy = (q[0] - p[0]), (q[1] - p[1])
    m = math.hypot(ux, uy)
    ux, uy = ux / m, uy / m
    e1 = (p[0] + ux * l * .3, p[1] + s * l * .55)
    e2 = (p[0] + ux * l * .42, p[1] + s * l)
    D.append(smooth([p, e1, e2]))
    D.append(smooth([(p[0] + ux * l * .25, p[1] + s * l * .45), (p[0] + ux * l * .75, p[1] + s * l * .72), (p[0] + ux * l * 1.05, p[1] + s * l * 1.05)]))
# początek w ogonie
D += [smooth(u.L([(341, 59), (346, 54.5), (350, 53)])), smooth(u.L([(340, 60), (346, 61.5), (351, 63)])), smooth(u.L([(337, 62), (339, 67), (344, 72)]))]
# dopływy przewodu dodatkowego
for a, b, c_ in (((165, 123.6), (163, 116), (165, 111)), ((150, 122), (147, 115), (149, 109)), ((134, 119.6), (131, 113), (132, 108)), ((141, 120.8), (138, 127), (139, 133)), ((124, 119.4), (122, 125), (123, 131)), ((168, 172.5), (168.5, 179), (166, 184)), ((165, 166.5), (171, 169), (175, 173))):
    D.append(smooth(u.L([a, b, c_])))
dd = ''.join(D)
S.path(dd, stroke='cc', sw=2.7)
S.path(dd, stroke='bg', sw=1.4)
S.eg()
S.use('ok', stroke='cc', sw=1.1, sop=.75)

# przewód żółciowy wspólny prześwituje z rowka za głową
S.g('style="opacity:.6"')
rurka(S, u.L(ZOL[4:]), 7.4 * K, 6.4 * K, 'grn', obrys=0)
S.eg()
_, l, r_ = tube(cr_pts(u.L(ZOL[4:]), 10), 8 * K, 7 * K)
S.path(gladka(l, 9, False) + gladka(r_, 9, False), stroke='cc', sw=1.2, dash='3 3', sop=.8, cap='butt')

# dopływ z wyrostka haczykowatego (przed przewodem głównym)
hacz = u.L(HACZ)
def wp(x):
    x = (x - u.dx) / K
    if x < 127:
        return 7 - 3.6 * min(1, (127 - x) / 7)
    return 3.4 + 3.6 * (343 - x) / 216
przewod(u.L(PRZ_P), wp, 7)
S.path(smooth(hacz), stroke='cc', sw=3)
S.path(smooth(hacz), stroke='bg', sw=1.6)
przewod(u.L(PRZ_DOD), 2.2, 2.6)
S.circle(*u(182, 127.5), 1.6, fill='bg')
# pierścień zwieracza przewodu trzustkowego przed ścianą dwunastnicy
for q, w, c in ((8.2, 10.4, 'cc'), (6.8, 9, 'musc')):
    a, b = u(119 + q / 2, 156.1 - q * .06), u(119 - q / 2, 156.1 + q * .06)
    S.path('M%s %sL%s %s' % (f(a[0]), f(a[1]), f(b[0]), f(b[1])), stroke=c, sw=w, cap='butt')
x, y = u(119, 156.1)
S.path(''.join('M%s %sq-1.2 4.4 .2 8.6' % (f(x + q), f(y - 4.3)) for q in (-1.6, .8, 3)), stroke='bg', sw=.8, sop=.75)

# trzon leży przed zgięciem dwunastniczo-jelitowym: dwunastnica przycięta wzdłuż jego brzegu
trzon = gk.intersection(Polygon(u.L([(218, 60), (400, 0), (400, 160), (218, 160)])))
S.defs.append('<clipPath id="%s"><path clip-rule="evenodd" d="M0 0L380 0L380 %s L0 %sZ%s"/></clipPath>' % (S.id('bt'), S.h, S.h, geom_g(trzon, 3.3)))
S.add('<g clip-path="url(#%s)">' % S.id('bt'))
G = rys_dwunastnica(S, u, wl=5)
okno_dwunastnicy(S, G, K, u.dx, u.dy, brod=False)
# fałd podłużny kończy się tylko brodawką większą; brodawka mniejsza osobno: wyżej i nieco do przodu (S1)
t = u
S.add('<g clip-path="url(#%s)">' % S.id('okno-c'))
F = [(101.2, 133), (103.2, 135.4), (105.4, 140.5), (106.4, 145), (106, 149), (105.2, 153), (103.6, 157.5), (101.2, 160.2), (98.6, 158.4), (97.4, 152), (97.9, 146), (99, 141), (99.9, 136.2)]
d = smooth([t(*p) for p in F], True)
S.path(d, fill='cc', fop=.22, attrs='transform="translate(-1.4 1.8)"')
S.path(d, fill='bg')
S.path(d, fill='musc', fop=.42, stroke='cc', sw=1.1)
S.path(smooth([t(101.8, 137.5), t(102.6, 142), t(100.8, 146.5), t(99.6, 150.5)]), stroke='bg', sw=2.2 * K, sop=.6)
S.path(smooth([t(97.8, 149.4), t(100.6, 146.8), t(104, 147.4), t(106, 149.6)]), stroke='cc', sw=.9, sop=.55)
S.ellipse(*t(101.2, 156.9), 1.9 * K, 1.45 * K, fill='cc', fop=.8, rot=20)
x, yy = t(105.8, 118.4)
S.ellipse(x - .8, yy + 1.2, 3.9 * K, 3.1 * K, fill='cc', fop=.2)
S.ellipse(x, yy, 3.7 * K, 2.9 * K, fill='bg')
S.ellipse(x, yy, 3.7 * K, 2.9 * K, fill='musc', fop=.42, stroke='cc', sw=1)
S.circle(x - .9 * K, yy + .3, .95 * K, fill='cc', fop=.8)
S.eg()
S.ksztalt('ct', smooth(u.L([(284, 128), (263, 138), (242, 143.5), (226, 143.5)])))
S.add('<g clip-path="url(#%s)">' % S.id('dw-c'))
miekko(S, 'ct', 9, 3.4, .45, 'cc', (1.5, 3), 6)
S.eg()
S.eg()
dg = [q for q in gk.exterior.coords if q[0] > u(222, 0)[0] and q[0] < u(300, 0)[0] and q[1] > u(0, 105)[1]]
dg.sort()
S.path(gladka(dg, 3.3, False), stroke='cc', sw=1.8)

# naczynia krezkowe górne we wcięciu
brz = cr_pts(u.L([(263, 138), (242, 143.5), (222, 143.5)] + BRZEG_SZYJKI[3:]), 8)
maska = 'M' + ' L'.join('%s %s' % (f(x), f(y)) for x, y in brz) + 'L%s %s L%s %s L380 %s L380 %s Z' % (f(brz[-1][0]), f(brz[-1][1]), f(brz[-1][0] - 12), S.h, S.h, f(brz[0][1]))
S.add('<g %s>' % S.clip('nk', maska))
VK = [(189, 138), (188.5, 160), (187, 190), (185, 222), (184, 250)]
TK = [(204, 138), (204.5, 160), (204, 190), (203, 222), (204, 250)]
for P_, w in ((VK, 11.8), (TK, 8.8)):
    d, _, _ = tube(cr_pts(u.L(P_), 6), w * K, w * K)
    S.path(d, fill='cc', fop=.13, attrs='transform="translate(3 2.6)"')
rurka(S, u.L(VK), 11.8 * K, 11.2 * K, 'mix')
rurka(S, u.L(TK), 8.8 * K, 8.4 * K, 'art')
S.ksztalt('bsz', smooth(u.L([(263, 138), (242, 143.5), (222, 143.5)] + BRZEG_SZYJKI[3:])))
miekko(S, 'bsz', 8, 3, .32, 'cc', (1, 1), 5)
S.eg()
for (x, y), w, c in ((u(184, 250), 11.2 * K, 'mix'), (u(204, 250), 8.4 * K, 'art')):
    S.ellipse(x, y, w / 2 + .4, w * .22, fill=c, stroke='cc', sw=1.3)
    S.ellipse(x, y, w / 2 * .6, w * .11, fill='cc', fop=.45)

if 'bryla' not in sys.argv:
    def lp(x, y, nm, cel, sub=None, w=0, dy=0):
        S.label(x, y, nm, sub)
        S.leader([(x + szer(nm[w]) + 4, y + 15 * w - 4 + dy), cel])
    lp(8, 40, ['przewód żółciowy', 'wspólny'], u(135.6, 28), w=1)
    lp(8, 112, ['dwunastnica'], u(100, 96))
    lp(8, 156, ['brodawka', 'mniejsza'], u(105.8, 118.4), w=1)
    lp(8, 200, ['brodawka', 'większa'], u(101.4, 156.8), w=0, dy=0)
    S.label(140, 34, ['przewód', 'trzustkowy', 'dodatkowy'])
    S.leader([(171, 68), u(160, 122.7)])
    S.label(212, 64, 'szyjka', anchor='start')
    S.leader([(218, 69), u(197, 100)])
    S.label(228, 90, 'guz sieciowy')
    S.leader([(236, 95), u(220, 88)])
    S.label(283, 110, 'trzon', anchor='middle')
    S.leader([(281, 115), u(283.5, 78)])
    S.label(308, 74, 'ogon', anchor='end')
    S.leader([(303, 79), u(330, 54)])
    S.label(306, 30, 'śledziona', anchor='end')
    S.leader([(310, 26), u(361, -8)])
    S.label(129, 235, 'głowa', anchor='middle')
    S.label(306, 214, ['przewód', 'trzustkowy'])
    S.leader([(320, 200), u(297, 83.8)])
    S.label(14, 326, ['wyrostek', 'haczykowaty'])
    S.leader([(14 + szer('wyrostek') + 4, 322), u(174, 190)])
    S.label(236, 326, ['wcięcie trzustki'], ['naczynia krezkowe górne'])
    S.leader([(248, 313), u(211, 153)])
kat = OUT + '/' if 'final' in sys.argv else '/tmp/claude-0/s/560123589124/scratchpad/k3work/'
S.save(kat + S.fid + '.svg')
