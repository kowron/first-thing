import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _P3_wspolne import *

H = 572
S = Svg('macica-czesci', H, 'Macica w przekroju czołowym, widok od przodu na tylną połowę, oraz powiększony wycinek ściany trzonu')
U = Uklad(197, 50, 31)
BEZ = '--bez' in sys.argv


def lus(pr):
    """prawa połowa konturu (od góry do dołu) -> pełny kontur symetryczny z drobną asymetrią"""
    return [(x, y) for x, y in pr] + [(-x * .99, y) for x, y in pr[::-1] if abs(x) > .001]


PR = [(0, 0), (.75, .07), (1.42, .32), (1.88, .74), (2.03, 1.2), (1.95, 1.8), (1.72, 2.5), (1.4, 3.2), (1.12, 3.85), (.98, 4.5), (1.0, 5.1), (1.06, 5.8), (1.06, 6.4), (1.02, 6.9), (.84, 7.3), (.45, 7.52), (0, 7.5)]
OBR = lus(PR)
dm = d_zam(U(OBR))
pm = wielokat(U(OBR))
# jama: trójkąt o bokach wypuklonych do światła, kąty przechodzą w ujścia jajowodów; kanał szyjki wrzecionowaty
JP = [(0, 1.36), (.55, 1.27), (1.02, 1.12), (1.3, 1.0), (1.62, .915), (2.1, .84), (2.1, .885), (1.62, .975), (1.3, 1.1), (1.02, 1.3), (.72, 1.65), (.48, 2.15), (.31, 2.8), (.2, 3.5), (.13, 4.2), (.12, 4.85), (.2, 5.35), (.33, 5.95), (.36, 6.4), (.26, 6.95), (.14, 7.3), (.13, 7.6), (0, 7.62)]
JAMA = lus(JP)
dj = smooth(U(JAMA), True)
pj = wielokat(U(JAMA))

# ------------------------------------------------------------------ więzadło szerokie: blaszka za macicą, wygaszona ku bokom
for s in (1, -1):
    w = [(1.4 * s, .95), (2.4 * s, .9), (3.35 * s, .9), (3.35 * s, 4.75), (2.4 * s, 4.95), (1.6 * s, 5.05), (.95 * s, 5.2), (.95 * s, 3)]
    d = polyline(U(w)) + 'Z'
    S.path(d, fill=S.lingrad('ws%d' % (s + 1), U(1.2 * s, 0)[0], 0, U(3.3 * s, 0)[0], 0, [(0, 'teal', .5), (.45, 'teal', .24), (1, 'teal', 0)], 'userSpaceOnUse'))
    g = S.lingrad('wt%d' % (s + 1), U(1.2 * s, 0)[0], 0, U(3.2 * s, 0)[0], 0, [(0, 'teal', .6), (.5, 'teal', .35), (1, 'teal', 0)], 'userSpaceOnUse')
    S.add('<path d="%s" style="fill:none;stroke:%s;stroke-width:1.1"/>' % (''.join(d_otw(U(q)) for q in ([(2.0 * s, 1.75), (2.5 * s, 1.95), (3.2 * s, 2.0)], [(1.75 * s, 2.55), (2.3 * s, 2.85), (3.1 * s, 3.0)], [(1.4 * s, 3.3), (2.0 * s, 3.7), (2.8 * s, 3.95)], [(1.1 * s, 4.1), (1.6 * s, 4.5), (2.4 * s, 4.75)])), g))

# ------------------------------------------------------------------ pochwa: ściana tylna w głębi, ściany boczne przecięte
TY = lus([(0, 6.5), (.8, 6.42), (1.16, 6.5), (1.3, 6.95), (1.31, 8), (1.27, 9.1), (1.24, 9.9), (0, 9.9)])
dt = polyline(cr_pts(U(TY), 6, True)) + 'Z'
S.path(dt, fill='bg'); S.path(dt, fill='soft')
S.path(dt, fill=S.lingrad('pt', U(-1.3, 0)[0], 0, U(1.3, 0)[0], 0, [(0, 'musc', .5), (.25, 'musc', .2), (.6, 'musc', .12), (1, 'musc', .38)], 'userSpaceOnUse'))
S.path(dt, fill=S.lingrad('pt2', 0, U(0, 6.6)[1], 0, U(0, 8.2)[1], [(0, 'cc', .3), (1, 'cc', 0)], 'userSpaceOnUse'))
# zmarszczki poprzeczne (słup w środku)
rnd = random.Random(4)
D = ''
y = 7.85
while y < 9.6:
    a, b = -1.1 + rnd.uniform(-.05, .15), 1.1 - rnd.uniform(-.05, .15)
    m = rnd.uniform(-.1, .1)
    D += d_otw(U([(a, y + .05), (a * .5, y - .05), (m, y + .09), (b * .5, y - .04), (b, y + .06)]))
    y += .235
S.path(D, stroke='bg', sw=3, sop=.45, attrs='transform="translate(0 -1.6)"')
S.path(D, stroke='cc', sw=1, sop=.3)
for s in (1, -1):
    sc = [(1.03 * s, 6.72), (1.12 * s, 6.5), (1.3 * s, 6.42), (1.5 * s, 6.55), (1.6 * s, 6.95), (1.62 * s, 7.9), (1.57 * s, 9), (1.54 * s, 9.9), (1.24 * s, 9.9), (1.27 * s, 9), (1.31 * s, 7.9), (1.29 * s, 7.1), (1.2 * s, 6.82)]
    c = cr_pts(U(sc), 8, True)
    ds = smooth(c[::4], True)
    nm = 'ps%d' % (s + 1)
    bryla(S, ds, nm, fill='musc', cien='musc', moc=.45, kontur=1.8, rzut=0)
    D = ''
    yy = 7.0
    while yy < 9.7:
        x_, y_ = U(1.31 * s, yy)
        D += 'M%s %sL%s %s' % (f(x_), f(y_), f(x_ + 4.5 * s), f(y_ + 1.4))
        yy += .235
    S.path(D, stroke='cc', sw=.9, sop=.35)

# ------------------------------------------------------------------ jajowody (odcięte)
for s in (1, -1):
    os_ = [(1.55, .95), (1.95, .86), (2.35, .76), (2.8, .72)]
    c = cr_pts(U([(x * s, y) for x, y in os_]), 10)
    pol = LineString(c).buffer(6.4, cap_style=2)
    d = smooth(resample(list(pol.exterior.coords), 5)[:-1], True)
    bryla(S, d, 'jj%d' % (s + 1), fill='musc', cien='musc', moc=.45, kontur=1.7)
    ex, ey = c[-1]
    S.ellipse(ex, ey, 3.4, 6.6, fill='soft', stroke='cc', sw=1.4, rot=-6 * s)
    S.ellipse(ex, ey, 1.3, 2.6, fill='cc', fop=.8, rot=-6 * s)

# ------------------------------------------------------------------ macica: powierzchnia przekroju
S.path(dm, fill='cc', fop=.13, attrs='transform="translate(2 3)"')
S.path(dm, fill='bg')
S.path(dm, fill='musc', fop=.8)
S.path(dm, fill=S.radgrad('mc-g', .32, .16, .8, [(0, 'bg', .28), (.35, 'musc', .05), (1, 'musc', .7)]))
sciana = pm.difference(pj.buffer(6.5))
trzon_ = Polygon(U([(-3, -1), (3, -1), (3, 4.5), (-3, 4.5)]))
szyj_ = Polygon(U([(-3, 4.5), (3, 4.5), (3, 8), (-3, 8)]))
zew = list(pm.exterior.coords)
kt = kat_do_linii(cr_pts(U(OBR + OBR[:1]), 6))
# krzyżujące się pęczki trzonu (dwa układy), w szyjce okrężne = przecięte poprzecznie, krótkie
peczki(S, sciana.intersection(trzon_).buffer(-1.6), lambda x, y: kt(x, y) + .5, n=95, L=10, w=1.1, op=.24, seed=7, odst=7)
peczki(S, sciana.intersection(trzon_).buffer(-1.6), lambda x, y: kt(x, y) - .5, n=95, L=10, w=1.1, op=.21, seed=9, odst=7)
peczki(S, sciana.intersection(szyj_).buffer(-1.6), lambda x, y: 0.0, n=95, L=6, w=1.1, op=.22, seed=3, odst=4.6)
# warstwa naczyniowa: gałęzie wchodzą od brzegu, biegną łukowato w środku grubości i oddają gałązki ku jamie
DRZ = [([(2.0, 1.52), (1.76, 1.56), (1.56, 1.76), (1.5, 2.05), (1.36, 2.3)], [[(1.62, 1.68), (1.38, 1.64), (1.16, 1.78), (.98, 1.76)], [(1.49, 2.06), (1.26, 2.04), (1.04, 2.2), (.86, 2.2)]]),
       ([(1.66, 2.62), (1.42, 2.66), (1.22, 2.86), (1.16, 3.14), (1.02, 3.42)], [[(1.28, 2.78), (1.06, 2.72), (.88, 2.86), (.7, 2.84)], [(1.15, 3.16), (.94, 3.14), (.76, 3.28), (.6, 3.27)]]),
       ([(1.68, .56), (1.38, .56), (1.12, .44), (.8, .56), (.5, .5)], [[(1.1, .45), (1.02, .66), (.84, .74), (.78, .94)], [(.66, .55), (.56, .74), (.4, .82), (.34, 1.02)]])]
for s_, kol in ((1, 'art'), (-1, 'ven')):
    for i, (pien, gal) in enumerate(DRZ):
        if kol == 'ven':
            pien = [(x - .02 * (k_ % 2), y + .1) for k_, (x, y) in enumerate(pien)]
            gal = [[(x, y + .1) for x, y in q] for q in gal]
        for q in gal:
            naczynie(S, U([(x * s_, y) for x, y in q]), 1.7, .8, kol)
        naczynie(S, U([(x * s_, y) for x, y in pien]), 3 if kol == 'ven' else 2.7, 1.5, kol)
for x, y, r in ((-1.42, 1.5, 2.5), (-1.02, 2.62, 2.3), (-1.55, 2.42, 2.1), (-1.28, 3.3, 2.0), (-.45, .42, 2.2)):
    przekroj_naczynia(S, *U(x, y), r, 'art')
for x, y, r in ((1.76, 2.05, 2.9), (1.3, 1.9, 2.4), (1.42, 3.0, 2.6), (.95, 3.62, 2.2), (.95, .82, 2.2), (.12, .78, 2.5)):
    przekroj_naczynia(S, *U(x, y), r, 'ven')

# ------------------------------------------------------------------ błona śluzowa i jama z tylną ścianą w głębi
w_srodku(S, dm, 'mc-c')
S.path(dj, stroke='cc', sw=10.4, sop=.35)
S.path(dj, stroke='bg', sw=9.4)
S.path(dj, stroke='musc', sw=9.4, sop=.26)
S.eg()
w_srodku(S, dm, 'mc-c2')
S.path(dj, fill='bg')
S.path(dj, fill='soft')
S.path(dj, fill=S.lingrad('ja', U(-1, 0)[0], 0, U(1, 0)[0], 0, [(0, 'musc', .55), (.42, 'musc', .06), (.6, 'musc', .1), (1, 'musc', .42)], 'userSpaceOnUse'))
w_srodku(S, dj, 'ja-c')
S.path(dj, stroke='cc', sw=8, sop=.16, attrs='transform="translate(1.8 2.2)"')
S.path(dj, stroke='cc', sw=4, sop=.2, attrs='transform="translate(.8 1)"')
# fałdy pierzaste: fałd podłużny i skośne fałdziki ku bokom i dołowi (tylna ściana kanału)
D = ''
yy = 5.16
while yy < 7.05:
    hw = .1 + .27 * math.sin(math.pi * min(1, max(0, (yy - 4.9) / 2.5))) ** .9
    for s in (1, -1):
        D += d_otw(U([(0, yy), (hw * .55 * s, yy + .1), (hw * s, yy + .28)]))
    yy += .2
S.path(D, stroke='bg', sw=3, sop=.7)
S.path(D, stroke='musc', sw=1.5)
S.path(d_otw(U([(0, 5.0), (.01, 6), (0, 7.2)])), stroke='bg', sw=4, sop=.8)
S.path(d_otw(U([(0, 5.0), (.01, 6), (0, 7.2)])), stroke='musc', sw=2.2)
S.eg()
S.path(dj, stroke='cc', sw=1.4)
S.eg()
# ujście macicy
S.path(dm, stroke='cc', sw=2.2)
x0, y0 = U(0, 7.5)
S.path('M%s %sL%s %s' % (f(x0 - 3.2), f(y0 - .2), f(x0 + 3.2), f(y0 - .2)), stroke='soft', sw=3, cap='butt')
S.ellipse(x0, y0 - .1, 3.5, 1.5, fill='cc', op=.8)
# omacicze: przez dno na jajowody; poniżej jajowodu na brzegach przechodzi w więzadło szerokie
om = [(2.86, .47), (2.35, .52), (1.98, .56), (1.75, .47), (1.45, .24), (.78, -.02), (0, -.09)]
om = om + [(-x, y) for x, y in om[::-1][1:]]
S.path(d_otw(U(om)), stroke='bg', sw=5)
S.path(d_otw(U(om)), stroke='teal', sw=3.1)
for s_ in (1, -1):
    q = [(2.86 * s_, .99), (2.4 * s_, 1.04), (2.17 * s_, 1.2), (2.05 * s_, 1.85), (1.82 * s_, 2.52), (1.5 * s_, 3.22), (1.21 * s_, 3.88), (1.07 * s_, 4.5), (1.08 * s_, 5.0)]
    S.path(d_otw(U(q)), stroke='bg', sw=4.4)
    S.path(d_otw(U(q)), stroke='teal', sw=2.7)
wygas(S, 'wd', 100, U(0, 8.4)[1], 185, 62, 0, U(0, 8.5)[1], 0, U(0, 9.5)[1])

if BEZ:
    zapisz2(S, '/tmp/claude-0/s/560123589124/scratchpad/p3/a.svg')
    sys.exit()

# ================================================================== podpisy macicy
def pod(x, y, nm, pts, sub=None, anchor='start', fill='cc'):
    nm = [nm] if isinstance(nm, str) else nm
    if fill == 'cc':
        S.label(x, y, nm, sub, anchor)
    else:
        S.text(x, y, [(n, 12.5, 650, None) for n in nm] + [(q, 11.5, 500, .8) for q in (sub or [])], size=12.5, anchor=anchor, fill=fill)
    if pts:
        S.leader(pts)


S.text(10, 18, 'przekrój czołowy, widok od przodu', 11.5, 500, op=.8)
RX = 299
pod(RX, 30, 'omacicze', [(RX - 3, 26), U(1.12, .06)], fill='teal')
pod(RX, 55, 'jajowód', [(RX - 3, 52), U(2.55, .75)])
pod(RX, 79, ['ujście', 'maciczne', 'jajowodu'], [(RX - 3, 76), U(1.17, 1.13)])
pod(RX, 131, ['jama', 'macicy'], [(RX - 3, 127), U(.22, 2.05)])
pod(RX, 166, ['mięsień', 'maciczny'], [(RX - 3, 162), U(1.0, 3.82)])
pod(RX, 201, ['błona', 'śluzowa'], [(RX - 3, 196), U(.29, 4.42)])
pod(RX, 236, ['kanał szyjki', 'macicy'], [(RX - 3, 231), U(.04, 5.02)])
pod(RX, 271, ['fałdy', 'pierzaste'], [(RX - 3, 266), U(.2, 6.12)])
pod(RX, 306, ['sklepienie', 'pochwy'], [(RX - 3, 301), U(1.17, 6.92)])
pod(RX, 341, ['ujście', 'macicy'], [(RX - 3, 336), U(.03, 7.5)])
# lewa strona: klamry
pod(12, 44, 'dno macicy', [(85, 41), U(-1.0, .3)])
for yy, xl, xr in ((4.1, 91, 160), (5.1, 58, 160), (6.7, 147, 157)):
    S.path('M%s %sL%s %s' % (xl, f(U(0, yy)[1]), xr, f(U(0, yy)[1])), stroke='cc', sw=1, sop=.55, dash='3 3', cap='butt')
for x, y0, y1 in ((87, 54, U(0, 4.1)[1] - 1.5), (87, U(0, 4.1)[1] + 1.5, U(0, 5.1)[1] - 2), (52, U(0, 5.1)[1] + 2, U(0, 7.5)[1]), (143, U(0, 5.1)[1] + 2, U(0, 6.7)[1] - 1.5), (143, U(0, 6.7)[1] + 1.5, U(0, 7.5)[1])):
    S.path(bracket_v(x, y0, y1, 'left', 6), stroke='cc', sw=1.3, sop=.8)
S.label(77, 112, ['trzon', 'macicy'], None, 'end')
S.label(77, 190, ['cieśń', 'macicy'], None, 'end')
S.label(43, 243, ['szyjka', 'macicy'], None, 'end')
S.label(134, 230, ['odcinek', 'nadpochwowy'], None, 'end')
S.label(134, 267, ['odcinek', 'pochwowy'], None, 'end')
pod(62, 336, 'pochwa', [(107, 331), U(-1.46, 8.2)])

# ================================================================== powiększenie ściany
wyc = U([(-.72, -.16), (-.06, -.18), (-.1, 1.38), (-.6, 1.36)])
S.path(polyline(wyc) + 'Z', stroke='bg', sw=2.8, sop=.55)
S.path(polyline(wyc) + 'Z', stroke='cc', sw=1.4, dash='3.5 2.6', cap='butt')
Y0, YH = 420, 134
S.path('M14 369L366 369', stroke='cc', sw=1, sop=.25)
S.text(10, 390, 'Ściana trzonu w powiększeniu', 14, 700)
S.text(370, 390, 'wycinek z ramki', 11.5, 500, 'end', .8)


def gr_(t, n=12, fal=0, seed=0):
    """granica warstwy na głębokości t (0 = powierzchnia, 1 = jama)"""
    r_ = random.Random(seed)
    xl, xr = 14 + 22 * t, 146 - 20 * t
    return [(xl + (xr - xl) * i / n, Y0 + YH * t - (9 - 4 * t) * 4 * (i / n) * (1 - i / n) + (r_.uniform(-fal, fal) if 0 < i < n else 0)) for i in range(n + 1)]


T = [0, .045, .22, .68, .83, 1]
G = [gr_(t, 12, 0 if k_ in (0, 5) else 1.1, k_ + 3) for k_, t in enumerate(T)]
bok = [G[0][-1], G[5][-1]]
dbok = polyline([bok[0], (bok[0][0] + 12, bok[0][1] - 7), (bok[1][0] + 11, bok[1][1] - 6), bok[1]]) + 'Z'
S.path(polyline([G[0][0]] + [(x + 12, y - 7) for x, y in G[0]] + [G[0][-1]]) + 'Z', fill='teal', stroke='cc', sw=1.3)
S.path(dbok, fill='musc'); S.path(dbok, fill='cc', fop=.22, stroke='cc', sw=1.4)
b0, b1 = bok
for t in T[1:5]:
    xx, yy = 146 - 20 * t, Y0 + YH * t
    S.path('M%s %sL%s %s' % (f(xx), f(yy), f(xx + 12 - t), f(yy - 7 + t)), stroke='cc', sw=.9, sop=.4)
warstwy = [('teal', 1, None, 0), ('musc', .62, None, 0), ('musc', .92, None, 0), ('musc', .62, None, 0), ('soft', 1, 'musc', .22)]
WP = []
for k_ in range(5):
    pts = cr_pts(G[k_], 3) + cr_pts(G[k_ + 1], 3)[::-1]
    d = polyline(pts) + 'Z'
    WP.append(Polygon(pts).buffer(0))
    kol, op_, k2, o2 = warstwy[k_]
    S.path(d, fill='bg'); S.path(d, fill=kol, fop=op_)
    if k2:
        S.path(d, fill=k2, fop=o2)
wlokna(S, cr_pts(G[1], 4), cr_pts(G[2], 4), 6, .12, .88, op=.32, seed=4)
wlokna(S, cr_pts(G[3], 4), cr_pts(G[4], 4), 5, .14, .86, op=.32, seed=6)
nac = WP[2].buffer(-2)
peczki(S, nac, lambda x, y: .62, n=42, L=12, w=1.2, op=.24, seed=2, odst=8.5)
peczki(S, nac, lambda x, y: -.62, n=42, L=12, w=1.2, op=.2, seed=5, odst=8.5)


def W_(u, t):
    xl, xr = 14 + 22 * t, 146 - 20 * t
    return (xl + (xr - xl) * u, Y0 + YH * t - (9 - 4 * t) * 4 * u * (1 - u))


# kręte naczynia warstwy środkowej: gałąź łukowata i gałązki promieniste ku błonie śluzowej
for q in ([(.2, .34), (.17, .42), (.23, .49), (.18, .56), (.22, .64), (.2, .76)], [(.74, .36), (.79, .44), (.72, .51), (.77, .59), (.71, .66), (.73, .78)]):
    naczynie(S, [W_(*z) for z in q], 3, 1.5, 'art')
for q in ([(.42, .43), (.38, .5), (.45, .57), (.4, .65), (.43, .75)], [(.58, .47), (.55, .54), (.6, .6), (.56, .68)]):
    naczynie(S, [W_(*z) for z in q], 3.4, 1.7, 'ven')
naczynie(S, [W_(*z) for z in [(.02, .36), (.13, .31), (.24, .36), (.37, .29), (.5, .33), (.63, .275), (.77, .33), (.98, .27)]], 5, 3.6, 'art')
naczynie(S, [W_(*z) for z in [(.02, .49), (.13, .46), (.27, .49), (.42, .42), (.55, .47), (.67, .42), (.8, .46), (.98, .41)]], 5.8, 4.4, 'ven')

# gruczoły maciczne: proste cewki od światła aż po mięśniówkę
rg = random.Random(8)
for i in range(13):
    u = .055 + i * .074 + rg.uniform(-.012, .012)
    t1 = .862 + rg.uniform(0, .02)
    p = [W_(u, 1.0), W_(u + rg.uniform(-.012, .012), .95), W_(u + rg.uniform(-.014, .014), .9), W_(u, t1)]
    S.path(d_otw(p), stroke='musc', sw=4.2, sop=.75)
    S.path(d_otw(p), stroke='cc', sw=.9, sop=.55)
for k_ in (1, 2, 3, 4):
    S.path(d_otw(G[k_]), stroke='cc', sw=1.2 if k_ in (1, 4) else .9, sop=.8 if k_ in (1, 4) else .4, dash=None if k_ in (1, 4) else '4 3')
obw = polyline(cr_pts(G[0], 3) + cr_pts(G[5], 3)[::-1]) + 'Z'
S.path(obw, stroke='cc', sw=2)
S.text(81, Y0 + YH + 13, 'jama macicy', 11.5, 500, 'middle', .8)
LX = 176
for (nm, sub, t, u), y in zip([('omacicze', 'błona surowicza', .022, .96), ('warstwa nadnaczyniowa', 'zewnętrzna', .13, .93), ('warstwa naczyniowa', 'środkowa, najgrubsza', .52, .93), ('warstwa podnaczyniowa', 'wewnętrzna', .755, .92), ('błona śluzowa', 'bez tkanki podśluzowej', .93, .9)],
                              (412, 444, 478, 512, 545)):
    pod(LX, y, nm, [(LX - 4, y - 4), W_(u, t)], [sub], fill='teal' if nm == 'omacicze' else 'cc')
S.path(bracket_v(313, 434, 526, 'right', 6), stroke='cc', sw=1.3, sop=.8)
S.label(322, 472, ['mięsień', 'maciczny'], ['1–1,5 cm'])
zapisz2(S)
