import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T05_wspolne import *
from _P3_wspolne import spojenie_pts

H = 636
S = Rys('wiezadla-macicy', H, 'Miednica mała widziana od góry: szyjka macicy zawieszona na więzadłach podstawowych, pęcherzowo-macicznych i odbytniczo-macicznych, nad nimi więzadła obłe; obok aparat podporowy w przekroju strzałkowym')
K, Y0 = 18.8, 119


def M(*p):
    """cm: x od linii pośrodkowej (+ = strona prawa ciała), y od tylnej powierzchni spojenia ku tyłowi"""
    if len(p) == 2 and not isinstance(p[0], (list, tuple)):
        return (190 + p[0] * K, Y0 + p[1] * K)
    p = p[0] if len(p) == 1 else p
    return [(190 + x * K, Y0 + y * K) for x, y in p]


lu = lambda P_: [(-x, y) for x, y in P_]
pr = lambda P_, z: P_ if z > 0 else lu(P_)

INN = [(0, 0), (1.3, .12), (2.8, .75), (4.3, 1.9), (5.4, 3.5), (6.0, 5.3), (6.1, 6.9), (5.7, 8.5), (4.9, 9.9), (3.8, 10.9), (2.6, 11.6), (1.3, 11.95), (0, 12.05)]
g_in = Polygon(cr_pts(M(INN + lu(INN)[1:-1][::-1]), 8, True)).buffer(0)

# ================================================================ ściana brzucha z kanałem pachwinowym (za ramą)
SCB = [(0, -1.72), (1.6, -1.6), (3.3, -.98), (4.8, -.7), (6.1, -.62), (7.6, -.68), (10.2, -1.0)]
SCP = [(0, -2.25), (1.6, -2.22), (3.3, -2.08), (4.8, -1.92), (6.1, -1.84), (7.6, -1.88), (10.2, -2.1)]
fg = [(0, 0), (.1, 1), (.9, 1), (1, 0)]
S.defs.append('<linearGradient id="%s" x1="0" y1="0" x2="380" y2="0" gradientUnits="userSpaceOnUse">' % S.id('mbg') + ''.join('<stop offset="%s" style="stop-color:%s;stop-opacity:%s"/>' % (o, col('bg'), a) for o, a in fg) +
              '</linearGradient><mask id="%s" maskUnits="userSpaceOnUse" x="0" y="40" width="380" height="80"><rect x="0" y="40" width="380" height="80" style="fill:url(#%s)"/></mask>' % (S.id('mb'), S.id('mbg')))
S.g('mask="url(#%s)"' % S.id('mb'))
a, b = cr_pts(M(lu(SCB)[1:][::-1] + SCB), 6), cr_pts(M(lu(SCP)[1:][::-1] + SCP), 6)
g_sb = g = Polygon(a + b[::-1]).buffer(0)
bryla(S, 'sb', g, baza='soft', ton='musc', t0=.5, t1=.8, glebia=6, kontur=0, rzut=(1, 2), blask=.3, lekka=True)
S.wyt('sb')
wm = lambda u: [(p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u) for p, q in zip(a, b)]
S.path(lam(wm(.34)) + lam(wm(.67)), stroke='bg', sw=1.6, sop=.85)
D = ''
rnd = random.Random(4)
for u in (.1, .22, .45, .56, .78, .9):
    q, i = wm(u), rnd.randint(0, 4)
    while i < len(a) - 6:
        k = min(len(a) - 1, i + rnd.randint(5, 10))
        D += lam(q[i:k + 1])
        i = k + rnd.randint(1, 3)
S.path(D, stroke='cc', sw=.8, sop=.22)
S.eg()
S.uz('sb', stroke='cc', sw=1.3, sop=.8)
S.eg()

# ================================================================ rama kostna
KIN = [(.32, 0), (1.3, .12), (2.75, .72), (4.4, 1.75), (5.75, 3.2), (6.5, 5.1), (6.62, 6.8), (6.25, 8.15)]
KOUT = [(6.7, 8.5), (7.25, 7.6), (7.5, 6), (7.25, 4.2), (6.4, 2.45), (5.1, 1.0), (3.5, -.3), (2.0, -1.3), (1.0, -1.72), (.34, -1.7)]
GRU = [(2.7, 11.7), (3.85, 10.95), (4.95, 9.95), (5.75, 8.6), (6.2, 8.2), (6.65, 8.7), (6.5, 9.9), (5.5, 11.2), (4.2, 12.2), (3.1, 12.75)]
for z in (1, -1):
    # mięśnie zamykające ścianę z tyłu i wyścielające ją od wewnątrz
    g = W(M(pr(GRU, z)))
    n = 'gr%d' % (z + 1)
    bryla(S, n, g, baza='musc', ton='art', t0=.05, t1=.35, glebia=7, kontur=1.3, rzut=(1.5, 2.4), blask=.3, lekka=True)
    pt = siatka(M(pr([(2.7, 11.8), (3.85, 11.05), (5, 10.05), (5.9, 8.6)], z)), M(pr([(3.1, 12.6), (4.2, 12.1), (5.5, 11.1), (6.5, 9.1)], z)))
    S.path(''.join(smooth([pt(.04 + i * .23, u) for i in range(5)], False) for u in (.2, .4, .6, .8)), stroke='cc', sw=.8, sop=.28)
    g = W(M(pr(KIN + KOUT, z)))
    n = 'kb%d' % (z + 1)
    S.ks(n, gd(g, .15))
    S.uz(n, fill='cc', tr=(1.6, 2.6), fop=.1)
    S.uz(n, fill='bone')
    inn = g.buffer(-3)
    S.path(gd(inn, .2), fill='yel', fop=.13)
    jamki(S, inn.buffer(-1.5), n=105, L=3.2, w=1.9, op=.36, seed=5 + z, odst=5.4)
    S.wyt(n)
    S.uz(n, stroke='cc', sw=8, sop=.07, tr=(-1.6, -2))
    S.uz(n, stroke='bg', sw=2.4, sop=.7, tr=(1, 1.1))
    S.eg()
    S.uz(n, stroke='cc', sw=1.7)
    q = [p for p in cr_pts(INN[2:8], 8)]
    r = [p for p in cr_pts(KIN[2:], 8)]
    g = Polygon(cr_pts(M(pr(INN[2:8] + [(6.0, 8.3)] + KIN[2:][::-1], z)), 8, True)).buffer(0)
    n = 'oi%d' % (z + 1)
    bryla(S, n, g, baza='musc', ton='art', t0=.05, t1=.35, glebia=5, kontur=1.2, rzut=None, blask=.3, lekka=True)
# spojenie łonowe
sp = W(M([(-.36, -1.68), (0, -1.6), (.36, -1.68), (.3, -.85), (.36, 0), (0, .12), (-.36, 0), (-.3, -.85)]))
bryla(S, 'sp', sp, baza='soft4', ton='mix', t0=.05, t1=.35, glebia=5, kontur=1.4, rzut=None, lekka=True)
# kość krzyżowa w przekroju (4. krąg krzyżowy)
KRZ = [(0, 12.08), (1.3, 11.98), (2.45, 11.66), (3.0, 11.72), (3.22, 12.2), (2.7, 12.85), (1.6, 13.35), (.6, 13.72), (0, 14.0)]
g = W(M(KRZ + lu(KRZ)[1:-1][::-1]))
can = W(M([(0, 13.35), (.62, 13.05), (0, 12.86), (-.62, 13.05)]))
S.ks('kk', gd(g, .15))
S.uz('kk', fill='cc', tr=(1.6, 2.6), fop=.1)
S.uz('kk', fill='bone')
inn = g.buffer(-3).difference(can.buffer(3))
S.path(gd(inn, .2), fill='yel', fop=.13)
jamki(S, inn.buffer(-1.5), n=105, L=3.2, w=1.9, op=.36, seed=9, odst=4.8)
S.path(gd(can), fill='soft4', stroke='cc', sw=1.1)
S.uz('kk', stroke='cc', sw=1.8)

# ================================================================ wnętrze miednicy: dno w głębi
S.ks('in', gd(g_in, .12))
S.uz('in', fill='bg')
S.uz('in', fill='soft')
S.uz('in', fill=S.radgrad('ing', 190, M(0, 6.4)[1], 128, [(0, 'musc', .75), (.55, 'musc', .55), (1, 'musc', .26)], units='userSpaceOnUse'))
S.wyt('in')
D, D2 = '', ''
for z in (1, -1):
    for i in range(9):
        a = i / 8
        q = [(1.1 + 3.6 * a, .4 + 2.7 * a ** 1.2), (1.75 + 3.5 * a, 3.6 + 1.6 * a), (1.95 + 2.9 * a, 7 + .5 * a), (1.6 + 1.5 * a, 10.0 - .2 * a), (.25 + .25 * a, 11.4 + .1 * a)]
        D += smooth(M(pr(q, z)), False)
        D2 += smooth([(x + 1, y + 1.4) for x, y in M(pr(q, z))], False)
S.path(D2, stroke='cc', sw=2.4, sop=.07)
S.path(D, stroke='bg', sw=1.3, sop=.5)
# cień ściany padający na dno (światło z lewej-góry)
for w, o in ((26, .035), (17, .05), (9, .07)):
    S.uz('in', stroke='cc', sw=w, sop=o, tr=(3, 4))
S.eg()

# ================================================================ pęcherz moczowy
PZ = [(0, .42), (1.5, .46), (2.75, .85), (3.48, 1.7), (3.5, 2.6), (2.9, 3.4), (1.7, 3.97), (0, 4.1)]
gp = W(M(PZ + lu(PZ)[1:-1][::-1]))
# ================================================================ odbytnica
gr_ = nieregularna(*M(0, 9.72), 1.12 * K, 1.36 * K, 0, .025, 4, 5)


def pecherz():
    S.path(gd(gp), fill='cc', fop=.16, attrs='transform="translate(3 5)"')
    bryla(S, 'pz', gp, baza='musc', ton='art', t0=.03, t1=.32, glebia=6, kontur=0, rzut=None, blask=.25, lekka=True)
    w = gp.buffer(-6.4)
    peczki4(S, gp.difference(w.buffer(1.8)).buffer(-1), kat_do_linii(list(gp.exterior.coords)), n=80, L=7, w=1.1, op=.3, seed=3, odst=4)
    S.path(gd(w.buffer(1.4)), fill='bg')
    wkleslosc(S, 'pw', w, dno='hi', op=.62, glebia=7, ciemny=.05, kontur=1.1, blask=.5)
    S.uz('pz', stroke='cc', sw=1.9)


def odbyt():
    S.path(gd(gr_), fill='cc', fop=.16, attrs='transform="translate(3 5)"')
    jelito(S, 'od', gr_, sciana=6, amp=3.6, lam=9, seed=4, kontur=1.9, t0=.45, t1=.85, dno=.3, rzut=None)
    peczki4(S, gr_.buffer(-1).difference(gr_.buffer(-5)), kat_do_linii(list(gr_.exterior.coords)), n=60, L=6, w=1, op=.3, seed=6, odst=4)


pecherz()
odbyt()
# ================================================================ więzadła
for z in (1, -1):
    s = 'P' if z > 0 else 'L'
    # 3 odbytniczo-maciczne: z tyłu szyjki, łukiem obok odbytnicy, do kości krzyżowej
    A = M(pr([(.72, 6.9), (1.65, 7.95), (2.12, 9.3), (2.05, 10.5), (1.85, 11.3), (1.95, 11.86)], z))
    B = M(pr([(.2, 7.2), (1.05, 8.05), (1.46, 9.3), (1.42, 10.5), (1.12, 11.35), (.95, 12.02)], z))
    pasmo_wl(S, 'ro' + s, A, B, zeby=2, zab_t=.12, t0=.14, t1=.5, wl=5, rozowe=.55, seed=11 + z, glebia=5, sw=.95)
    # 2 pęcherzowo-maciczne: cienkie, blade
    A = M(pr([(.5, 5.3), (1.05, 4.78), (1.7, 4.3), (2.25, 3.72)], z))
    B = M(pr([(.85, 5.65), (1.42, 5.12), (2.15, 4.62), (2.75, 3.45)], z))
    pasmo_wl(S, 'pm' + s, A, B, zeby=1, zab_t=.2, baza='soft', t0=.02, t1=.2, wl=3, rozowe=.3, seed=21 + z, glebia=3, sw=.7, kontur=1.1, rzut_op=.12)
# 1 podstawowe: wachlarz do ściany bocznej
S.wyt('in')
for z in (1, -1):
    s = 'P' if z > 0 else 'L'
    A = M(pr([(.85, 5.78), (1.9, 5.72), (3.2, 5.45), (4.6, 4.8), (5.7, 4.0), (6.3, 3.6)], z))
    B = M(pr([(.85, 6.86), (1.9, 6.85), (3.2, 7.15), (4.6, 7.8), (5.6, 8.4), (6.2, 8.8)], z))
    pasmo_wl(S, 'pd' + s, A, B, zeby=5, zab_t=.36, baza='bone', ton='musc', t0=.35, t1=.75, wl=11, rozowe=.6, seed=31 + z, glebia=8, sw=1.15, kontur=1.7, rzut=(2.4, 5))
S.eg()

# ================================================================ szyjka macicy
gs_ = nieregularna(*M(0, 6.3), 1.08 * K, 1.04 * K, 0, .012, 4, 3)
S.path(gd(gs_), fill='cc', fop=.18, attrs='transform="translate(2.4 4)"')
bryla(S, 'sz', gs_, baza='musc', ton='art', t0=.02, t1=.4, glebia=8, kontur=0, rzut=None, blask=.35)
peczki4(S, gs_.buffer(-2).difference(Point(*M(0, 6.3)).buffer(7)), kat_do_linii(list(gs_.exterior.coords)), n=55, L=7, w=1.2, op=.26, seed=8, odst=4.2)
szczelina(S, *M(0, 6.3), 7.6)
S.uz('sz', stroke='cc', sw=2.1)
# powierzchnia miedniczna kości krzyżowej
S.uz('in', stroke='cc', sw=1.5)

# ================================================================ więzadła obłe: okrągłe, wiotkie powrózki
TR = [(.98, 6.0), (.9, 5.35), (1.05, 4.6), (1.45, 3.8), (1.84, 3.1), (2.0, 2.55), (1.82, 2.12), (1.3, 1.86), (.65, 1.74), (0, 1.72)]
OB = [(1.72, 2.62), (2.05, 2.86), (2.55, 3.1), (3.15, 2.98), (3.72, 2.42), (4.1, 1.72), (4.72, 1.42), (5.35, 1.08), (5.62, .42), (5.74, -.2), (6.02, -.8), (6.2, -1.5)]
for z in (1, -1):
    s = 'P' if z > 0 else 'L'
    x, y = M(6.12 * z, -.84)
    ot = W([(x - 11 * z, y + 4.4), (x - 7.5 * z, y - 3.2), (x + 1 * z, y - 5.6), (x + 9 * z, y - 3), (x + 12 * z, y + 4.6), (x + 1 * z, y + 6.2)])
    S.path(gd(ot.buffer(1.6)), fill='soft2', stroke='cc', sw=1.1)
    S.path(gd(ot), fill='cc', fop=.62)
    c = cr_pts(M(pr(OB, z)), 8)
    g = vtube(c, lambda s_, t: 8.8 + 3 * max(0, 1 - t * 9) ** 2 - 1.2 * t)[0].difference(g_sb.difference(ot))
    g = g.difference(Polygon(cr_pts(M(TR + lu(TR)[:-1][::-1]), 8)).buffer(-.6))
    g = max(g.geoms, key=lambda q: q.area) if hasattr(g, 'geoms') else g
    S.path(gd(g), fill='cc', fop=.16, attrs='transform="translate(3 6)"')
    bryla(S, 'ob' + s, g, baza='bone', ton='musc', t0=.1, t1=.45, glebia=5, kontur=0, rzut=None, blask=.55)
    S.wyt('ob' + s)
    S.path(''.join(lam(offset_poly(c, o)) for o in (-2.2, .3, 2.4)), stroke='musc', sw=1, sop=.7, dash='9 3')
    x_, y_ = M(6.12 * z, -1.1)
    S.circle(x_, y_, 15, fill=S.radgrad('ox' + s, x_, y_, 15, [(0, 'cc', .8), (.35, 'cc', .6), (1, 'cc', 0)], units='userSpaceOnUse'))
    S.eg()
    S.uz('ob' + s, stroke='cc', sw=1.5)

# ================================================================ trzon macicy: przezroczysty zarys nad pęcherzem
tr_ = cr_pts(M(TR + lu(TR)[:-1][::-1]), 8)
gt = Polygon(tr_).buffer(0).difference(gs_.buffer(1))
gt = max(gt.geoms, key=lambda q: q.area) if hasattr(gt, 'geoms') else gt
S.path(gd(gt), fill='bg', fop=.36)
S.path(gd(gt), fill='musc', fop=.17)
tr_ = [q for q in tr_ if not gs_.buffer(2.5).contains(Point(q))]
S.path(lam(tr_), stroke='bg', sw=3.6, sop=.8)
S.path(lam(tr_), stroke='cc', sw=1.6, dash='5.5 4')

# ================================================================ panel: aparat podporowy
FY = 474
S.rect(8, FY, 364, H - FY - 8, 9, fill='soft', fop=.35, stroke='cc', sw=1.2, sop=.55)
U = Uklad(156, FY + 78, 11.2)
w_ = lambda P_: W(U(P_), 6)
# w głębi: spojenie i pęcherz (blado), dźwigacz odbytu jako hamak
S.path(gd(w_(spojenie_pts())), fill='soft4', stroke='cc', sw=1, sop=.5)
PZS = [(.55, -1.88), (1.4, -1.86), (2.4, -1.8), (3.35, -1.58), (4.1, -1.3), (4.58, -.85), (4.62, -.25), (4.3, .55), (3.85, 1.25), (3.4, 1.62), (2.85, 1.3), (2.2, .7), (1.55, -.1), (.95, -1.0), (.5, -1.55)]
PWS = [(1.45, -1.22), (2.35, -1.18), (3.2, -1.0), (3.9, -.72), (3.98, -.35), (3.75, .15), (3.5, .62), (3.36, .98), (3.1, .6), (2.5, .05), (1.85, -.65)]
S.path(gd(w_(PZS)), fill='bg', stroke='cc', sw=1.1, sop=.5)
S.path(gd(w_(PZS)), fill='musc', fop=.4)
S.path(gd(w_(PWS)), fill='bg')
S.path(gd(w_(PWS)), fill='hi', fop=.5)
HG = [(1.15, .75), (2.4, 1.75), (4.0, 2.5), (5.6, 2.75), (7.2, 2.35), (8.6, 1.4), (9.5, .5)]
HD = [(1.6, 1.95), (2.7, 3.1), (4.2, 3.95), (5.7, 4.25), (7.4, 3.9), (8.9, 2.8), (9.75, 1.3)]
g = Polygon(cr_pts(U(HG), 6) + cr_pts(U(HD), 6)[::-1]).buffer(0)
bryla(S, 'hm', g, baza='musc', ton='art', t0=.05, t1=.4, glebia=6, kontur=0, rzut=(1.2, 2.4), blask=.3, lekka=True)
pt = siatka(U(HG), U(HD))
S.path(''.join(smooth([pt(.02 + i * .24, u) for i in range(5)], False) for u in (.2, .4, .6, .8)), stroke='bg', sw=1, sop=.55)
S.uz('hm', stroke='cc', sw=1.5)
# odbytnica
OSR = [(7.0, -4.0), (7.5, -3.35), (8.0, -2.6), (8.25, -1.5), (8.15, -.3), (7.7, .9), (7.15, 2.0), (6.85, 3.0), (6.95, 3.95), (7.4, 4.85)]
c = cr_pts(U(OSR), 8)
sz_ = lambda q: (lambda s_, t: (11.6 + 9.8 * math.sin(math.pi * min(1, t * 1.25)) ** 1.5) - q)
g = vtube(c, sz_(0))[0]
bryla(S, 'rs', g, baza='musc', ton='art', t0=.05, t1=.35, glebia=5, kontur=1.5, rzut=(1.2, 2), blask=.3, lekka=True)
S.path(gd(vtube(c, sz_(6.8))[0]), fill='bg')
S.path(gd(vtube(c, sz_(6.8))[0]), fill='musc', fop=.24, stroke='cc', sw=.9, sop=.7)
# pochwa
PCH = [(2.5, 4.65), (2.9, 3.95), (3.6, 2.65), (4.25, 1.4), (4.7, .45), (4.85, -.35), (5.3, -1.2), (6.1, -2.1), (6.72, -2.12), (7.04, -1.68), (6.93, -1.05), (6.45, -.2), (5.7, 1.0), (4.88, 2.5), (4.0, 4.15), (3.4, 5.2)]
SWP = [(2.92, 4.95), (3.2, 4.4), (3.95, 3.0), (4.62, 1.75), (5.1, .85), (5.15, .3), (5.02, -.4), (5.9, -.6), (6.2, -1.2), (6.35, -1.7), (6.6, -1.82), (6.74, -1.55), (6.58, -.95), (6.12, -.1), (5.5, .82), (4.86, 1.9), (4.18, 3.12), (3.42, 4.52), (3.08, 5.1)]
bryla(S, 'pc', w_(PCH), baza='soft', ton='musc', t0=.5, t1=.85, glebia=4, kontur=1.5, rzut=(1.2, 2), blask=.3, lekka=True)
S.path(gd(w_(SWP)), fill='cc', fop=.72)
S.path(gd(w_(SWP)), fill='mix', fop=.35)
# macica w przodopochyleniu
MAC = [(3.95, -2.18), (3.35, -2.4), (2.6, -2.5), (1.85, -2.6), (1.25, -2.95), (.98, -3.6), (1.08, -4.35), (1.6, -4.92), (2.5, -5.2), (3.5, -5.02), (4.32, -4.42), (4.85, -3.62), (5.4, -2.95), (5.95, -2.35), (6.3, -1.65), (6.3, -.95), (5.98, -.42), (5.45, -.22), (5.0, -.5), (4.7, -1.05), (4.4, -1.65)]
JM = [(2.05, -3.74), (2.5, -3.78), (3.2, -3.66), (3.85, -3.32), (4.35, -2.78), (4.72, -2.2), (5.1, -1.55), (5.45, -.95), (5.72, -.3), (5.8, -.36), (5.6, -1.0), (5.28, -1.68), (4.88, -2.4), (4.5, -2.95), (3.95, -3.5), (3.2, -3.86), (2.5, -3.95), (1.98, -3.85)]
bryla(S, 'mc', w_(MAC), baza='musc', ton='art', t0=.0, t1=.35, glebia=8, kontur=1.8, rzut=(1.5, 2.6), blask=.35, lekka=True)
S.path(gd(w_(JM)), fill='cc', fop=.8, stroke='soft', sw=2.4, extra='paint-order:stroke')
# część dźwigacza między pochwą a odbytnicą, przecięta
KL = [(5.35, 2.35), (5.95, 2.2), (6.15, 2.9), (6.2, 3.8), (5.95, 4.5), (5.2, 4.75), (4.55, 4.45), (4.7, 3.6)]
g = w_(KL)
bryla(S, 'kl', g, baza='musc', ton='art', t0=.1, t1=.5, glebia=4, kontur=1.5, rzut=(1, 1.6), blask=.3, lekka=True)
kropki(S, g.buffer(-2), 16, 1.1, 'bg', .6, 3)
gc = S.marker('gc', 'cc', 1.15)


def sila(p, q):
    S.path(lam([p, q]), stroke='bg', sw=6, sop=.9)
    S.path(lam([p, q]), stroke='cc', sw=3, attrs='marker-end="%s"' % gc)


sila(U(2.9, -6.3), U(2.9, -4.3))
sila(U(5.2, 6.35), U(5.2, 5.0))

if BEZ:
    zapiszT(S)
    sys.exit()

# ================================================================ podpisy
S.text(10, 19, 'Aparat wieszadłowy', 14, 700)
S.text(370, 19, 'widok od góry, przód u góry', 11.5, 500, 'end', .8)
S.text(6, 126, ['ściana', 'brzucha'], 11.5, 500, op=.8)
S.text(5, 226, ['strona', 'lewa'], 11.5, 500, op=.8)
S.text(375, 226, ['strona', 'prawa'], 11.5, 500, 'end', .8)
S.text(190, 68, 'spojenie łonowe', 12.5, 650, 'middle')
odnosnik(S, [(190, 72), M(0, -.85)])
S.label(8, 40, ['pierścień', 'pachwinowy', 'głęboki'])
odnosnik(S, [(52, 66), M(-6.05, -.95)])
ga = S.marker('ga', 'musc', 1.1)
q = M([(5.75, -1.3), (5.0, -1.55), (4.3, -1.95), (3.75, -2.62)])
S.path(smooth(q, False), stroke='bg', sw=6, sop=.9)
S.path(smooth(q, False), stroke='musc', sw=3, attrs='marker-end="%s"' % ga)
S.text(372, 38, ['przez kanał pachwinowy', 'do wargi sromowej większej', 'i wzgórka łonowego'], 11.5, 500, 'end', .85)
S.text(*M(0, 1.42), 'pęcherz moczowy', 12.5, 650, 'middle')
S.text(190, M(0, 2.62)[1], ['trzon', 'macicy'], 12.5, 650, 'middle', lh=13.5)
S.label(86, 288, ['szyjka', 'macicy'])
odnosnik(S, [(126, 281), M(-.82, 6.72)])
S.label(237, M(0, 9.4)[1] + 4.3, 'odbytnica')
odnosnik(S, [(234, M(0, 9.4)[1]), M(.9, 9.4)])
S.label(8, 350, ['boczna', 'ściana', 'miednicy'])
odnosnik(S, [(50, 342), M(-5.98, 7.9)])
S.label(372, 362, 'kość krzyżowa', '4. kręg krzyżowy', 'end')
odnosnik(S, [(286, 358), M(1.9, 12.4)])
for z in (-1, 1):
    nr(S, *M(3.05 * z, 6.3), 1)
    odnosnik(S, [M(2.95 * z, 4.62), M(1.72 * z, 4.62)])
    nr(S, *M(2.95 * z, 4.62), 2)
    nr(S, *M(1.66 * z, 10.75), 3)
    nr(S, *M(4.42 * z, 1.62), 4)
# legenda
for i, (n, a, b_) in enumerate([(1, 'więzadło podstawowe macicy', 'główne'), (2, 'więzadło pęcherzowo-maciczne', 'niezbyt silne'), (3, 'więzadło odbytniczo-maciczne', 'silne'), (4, 'więzadło obłe macicy', '12–14 cm, rozluźnione')]):
    y = 401 + 18.5 * i
    S.num(18, y, n, r=8.2, fill='hi', size=12)
    S.text(32, y + 4.4, a, 12.5, 650, halo=False)
    S.text(232, y + 4.4, b_, 11.5, 500, op=.8, halo=False)
# panel
S.text(18, FY + 21, ['Aparat', 'podporowy'], 14, 700, halo=False)
S.text(18, FY + 54, ['przekrój strzałkowy,', 'przód po lewej'], 11.5, 500, op=.8, halo=False)
S.text(U(3.75, 0)[0], FY + 15, 'ciężar macicy', 11.5, 600, halo=False)
S.text(U(6.0, 0)[0], FY + 148, 'dno miednicy', 11.5, 600, halo=False)
S.label(362, FY + 30, 'macica', None, 'end')
odnosnik(S, [(317, FY + 26), U(3.95, -4.4)])
S.label(362, FY + 70, 'odbytnica', None, 'end')
odnosnik(S, [(299, FY + 66), U(8.2, -1.15)])
S.label(362, FY + 106, ['dźwigacz', 'odbytu'], None, 'end')
odnosnik(S, [(306, FY + 102), U(8.75, 2.05)])
S.label(18, FY + 136, 'pochwa')
odnosnik(S, [(66, FY + 132), U(3.05, 4.1)])
zapiszT(S)
