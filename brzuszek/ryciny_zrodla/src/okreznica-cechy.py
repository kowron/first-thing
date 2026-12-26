from _T10_wspolne import *
from _T10_wspolne import _f

H = 596
S = Rys('okreznica-cechy', H, 'Odcinek okrężnicy wstępującej od przodu z oknem w ścianie przedniej oraz przekroje okrężnicy wstępującej i poprzecznej z trzema taśmami')
KSW, KKR, KSI = 'hi', 'mix', 'oth'          # kolory taśm: swobodna, krezkowa, sieciowa – te same w całej rycinie

# ================= GEOMETRIA CEWY =================
CX, RB, RN, RY = 188, 72, 57.5, 13            # oś, promień wypuklenia, promień we wcięciu, półoś okręgu widzianego lekko z góry
YG, YD = 56, 366                            # poziom przecięcia u góry, zanik u dołu
WCL = [38, 80, 122, 166, 214, 257, 299, 340, 384]       # poziomy wcięć po stronie bocznej (lewa rysunku)
WCP = [32, 100, 143, 187, 232, 275, 316, 356, 400]      # po stronie przyśrodkowej (prawa)
TW = 9                                      # pół szerokości taśmy swobodnej
RND = random.Random(4)
WYS = {k: [RND.uniform(.8, 1.1) for _ in range(12)] for k in ('L', 'P')}


def SW(y):
    return 2.2 * math.sin((y - 60) / 95)


def bul(Y, wc, k=.5, wys=None):
    """0 we wcięciu, 1 na szczycie wypuklenia"""
    Y = np.asarray(Y, float)
    out = np.zeros_like(Y)
    for i, (a, b) in enumerate(zip(wc, wc[1:])):
        m = (Y >= a) & (Y < b)
        out[m] = np.sin(np.pi * (Y[m] - a) / (b - a)) ** k * (wys[i] if wys else 1)
    return out


def gl(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def obrys(y, bok):
    return RN + (RB - RN) * bul(y, WCL if bok < 0 else WCP, .55, WYS['L' if bok < 0 else 'P'])


ys = np.arange(YG, YD + 1, 1.0)
Lb = [(CX - float(obrys(y, -1)) + SW(y), y) for y in ys]
Pb = [(CX + float(obrys(y, 1)) + SW(y), y) for y in ys]
GX, GR = (Lb[0][0] + Pb[0][0]) / 2, (Pb[0][0] - Lb[0][0]) / 2
GORA = elipsa(GX, YG, GR, RY)
CEWA = gladz(Polygon(Lb + Pb[::-1]).buffer(0).union(GORA), 1.6)


def okrag(poz, x, tyl=False, R=RB):
    """y punktu na okręgu o poziomie poz (na brzegu) w miejscu x"""
    u = min(1, abs(x - CX - SW(poz)) / R)
    return poz + (-1 if tyl else 1) * RY * math.sqrt(1 - u * u)


# okno w ścianie przedniej
def bok_okna(bok):
    wc = [q + 7 for q in (WCL if bok < 0 else WCP)]
    out = []
    for y in np.arange(197, 326.5, 1):
        b = float(bul(y, wc, .42))
        if y < 206 and b < .8:
            b = max(b, .85)
        if y > 316:
            b = max(b, .85)
        out.append((CX + bok * (50 + 12.5 * b) + SW(y), y))
    return out


OL, OP_ = bok_okna(-1), bok_okna(1)
gor = [(x, okrag(190, x)) for x in np.linspace(OL[0][0], OP_[0][0], 30)]
dol = [(x, okrag(319, x)) for x in np.linspace(OP_[-1][0], OL[-1][0], 30)]
OKNO = gladz(Polygon(gor + OP_ + dol + OL[::-1]).buffer(0), 1.2)
SC1, SC2 = 3.2, 6.4                          # grubość: mięśniówka okrężna, potem podśluzówka ze śluzówką
WN1 = OKNO.buffer(-SC1)
WN = gladz(OKNO.buffer(-SC2), 1.2)

# ================= ŚWIATŁOCIEŃ POWIERZCHNI PRZEDNIEJ =================
KR = 1.5
SWIATLO = (-.36, -.46, .8)
X, Y = siatka(CX - 78, YG - 18, CX + 78, YD + 4, KR)
xr = X - CX - np.vectorize(SW)(Y)
sf = np.clip(np.abs(xr) / (RB + 2), 0, 1)
POZ = Y - RY * np.sqrt(1 - sf ** 2)
g_ = gl(np.abs(xr), TW - 2, 46) ** .8
B_ = np.where(xr < 0, bul(POZ, WCL, .55, WYS['L']), bul(POZ, WCP, .55, WYS['P']))
r_ = RN + 2 + (RB - RN) * (B_ * g_ + .1 * (1 - g_))
Z = .82 * np.sqrt(np.clip(r_ ** 2 - xr ** 2, 0, None))
Z = rozmyj(Z, 1.3)
A = lambert(Z, KR, SWIATLO) + .3 * gl(xr, 34, 72)
AO = 1 - .4 * (1 - gl(B_, 0, .6)) * gl(np.abs(xr), TW, 30)
A = rozmyj(A * AO, .9)


def krzywa(poz, bok, a, b, dy=0, R=RB):
    """fragment okręgu od kąta a do b (0 = przód, 90 = brzeg)"""
    P_ = []
    for i in range(11):
        fi = math.radians(a + (b - a) * i / 10)
        P_.append((CX + SW(poz) + bok * math.sin(fi) * R, poz + RY * math.cos(fi) + dy))
    return P_


# ================= CEWA =================
wn_p, S_body = [], S.body


def przyc_tyl(i, poz, w, seed):
    """rząd przyśrodkowy: wypustka wychodzi zza brzegu, koniec wpada we wcięcie"""
    x = CX + SW(poz)
    return przyczepka(S, 'pt%d' % i, [(x + 66, poz - 20), (x + 72, poz - 12), (x + 71, poz - 3), (x + 61, poz + 3)], w, seed)


S.ks('cewa', gd(CEWA, .15))
S.uz('cewa', fill='cc', tr=(2.5, 3.5), fop=.1)
S.uz('cewa', fill='bg')
S.uz('cewa', fill='soft')
S.uz('cewa', fill='musc', fop=.12)
S.wyt('cewa')
cieniuj(S, A, X[0, 0], Y[0, 0], KR,
        ciemne=[(q, 'musc', .105) for q in (.94, .88, .82, .76, .7, .64, .57, .5)] + [(q, 'art', .075) for q in (.48, .37)] + [(q, 'cc', .075) for q in (.4, .27)],
        jasne=[(.93, 'bg', .18), (.96, 'bg', .2), (.985, 'bg', .22)], tol=.5, minpole=14)
# dno wcięć
D = ''
for bok, wc in ((-1, WCL), (1, WCP)):
    for poz in wc:
        if YG + 8 < poz < YD - 4:
            D += smooth(krzywa(poz, bok, 14, 82, R=RN + 3)[::2])
S.path(D, stroke='cc', sw=2.6, sop=.12)
S.path(D, stroke='cc', sw=1, sop=.45)
S.eg()

# ================= OKNO =================
S.ks('okno', gd(OKNO, .2))
S.ks('wn', gd(WN, .2))
S.uz('okno', fill='bg')
S.uz('okno', fill='musc', fop=.95)
d1 = gd(WN1, .22)
S.path(d1, fill='bg')
S.path(d1, fill='soft')
S.path(d1, fill='musc', fop=.18, stroke='cc', sw=.8, sop=.5)
S.uz('wn', fill='bg')
S.uz('wn', fill='soft')
S.uz('wn', fill='musc', fop=.2)
S.wyt('wn')
# wklęsła ściana tylna: ciemniej z lewej i u góry (cień ściany przedniej), jaśniej z prawej
XT = 35                                      # położenie taśm tylnych (od osi)
g1 = S.lingrad('wng', CX - 58, 0, CX + 58, 0, [(0, 'musc', .75), (.2, 'musc', .32), (.55, 'musc', .06), (.85, 'musc', .0), (1, 'musc', .3)], 'userSpaceOnUse')
S.rect(CX - 62, 190, 126, 150, fill=g1)
g2 = S.lingrad('wng2', 0, 196, 0, 334, [(0, 'cc', .4), (.13, 'cc', .14), (.3, 'cc', 0), (.9, 'cc', 0), (1, 'cc', .1)], 'userSpaceOnUse')
S.rect(CX - 62, 190, 126, 150, fill=g2)


def fald(xa, xb, ya, yb, d, base=3.5, moc=1, jas=.7):
    """fałd półksiężycowaty: półka wystająca ze ściany; xa..xb – od taśmy do taśmy, d – zwis wolnego brzegu"""
    xm = (xa + xb) / 2
    q = lambda k, dd: [(xa + (xb - xa) * t, ya + (yb - ya) * t + dd * math.sin(math.pi * t) ** k) for t in (0, .12, .3, .5, .7, .88, 1)]
    brzeg = q(.8, d)
    gora = q(1, -base)
    for w, o in (((11, .07), (7.5, .09), (4.5, .12)) if jas > .5 else ((8, .13),)):                       # cień pod fałdem
        cien = [(x, y + w * math.sin(math.pi * i / 6) ** .6) for i, (x, y) in enumerate(brzeg)]
        S.path(smooth(brzeg) + 'L' + smooth(cien[::-1])[1:] + 'Z', fill='cc', fop=round(o * moc, 3))
    p = smooth(brzeg) + 'L' + smooth(gora[::-1])[1:] + 'Z'
    S.path(p, fill='bg')
    S.path(p, fill='soft')
    S.path(p, fill='musc', fop=.12)
    a_, b_ = q(.9, d * .72), q(1, -base * .2)
    S.path(smooth(a_) + 'L' + smooth(b_[::-1])[1:] + 'Z', fill='bg', fop=jas)
    S.path(smooth(gora), stroke='musc', sw=1.6, sop=.35)
    S.path(smooth(brzeg), stroke='cc', sw=1.25, sop=.8)


FT = [(226, 7), (267, 8), (306, 7)]
S.g('')
for y, d in FT:
    fald(CX + SW(y) - XT + 5, CX + SW(y) + XT - 5, y, y, d, 5)
for poz in (214, 257, 299):
    y = poz + 6
    x = CX + SW(y)
    fald(x - 56, x - XT - 5, y + 4, y - 4, 4, 4.5, 1, .25)
for poz in (232, 275):
    y = poz + 6
    x = CX + SW(y)
    fald(x + XT + 5, x + 56, y - 4, y + 4, 4, 4.5, 1, .25)
S.eg()
# głębia kieszeni między fałdami
KG = S.radgrad('kie', .5, .62, .5, [(0, 'bg', .5), (.6, 'bg', .22), (1, 'bg', 0)])
for y in (252, 291, 323):
    S.ellipse(CX + 6, y, 27, 11, fill=KG)
# taśmy tylne prześwitujące przez ścianę
for z, kol in ((-1, KSI), (1, KKR)):
    P_ = [(CX + SW(y) + z * XT, y) for y in (188, 215, 245, 275, 305, 340)]
    t = pas(P_, 13, 13)
    d = gd(t, .1)
    S.path(d, fill='soft', fop=.95)
    S.path(d, fill='bone', fop=.6)
    S.path(d, fill=kol, fop=.36)
    os_ = cr_pts(P_, 8)
    S.path(''.join(linia(offset_poly(os_, o)[::5]) for o in (-3.4, -.6, 2.6)), stroke=kol, sw=.9, sop=.45)
    S.path(linia(offset_poly(os_, 4.4)[::5]), stroke='bg', sw=1.8, sop=.55)
    S.path(linia(offset_poly(os_, 6.5)[::5]) + linia(offset_poly(os_, -6.5)[::5]), stroke='cc', sw=.8, sop=.28)
# cień krawędzi okna na ścianie tylnej
for w, o in ((15, .06), (9, .08), (4.5, .1)):
    S.uz('wn', stroke='cc', sw=w, sop=o, tr=(1.5, 2))
S.eg()
S.uz('wn', stroke='cc', sw=1.1, sop=.85)
S.uz('okno', stroke='bg', sw=3.4, sop=.35)
S.uz('okno', stroke='cc', sw=1.6)

# ================= TAŚMA SWOBODNA =================


def tasma_sw(y0, y1, n):
    P_ = [(CX + SW(y), y) for y in np.linspace(y0, y1, n)]
    os_ = resample(cr_pts(P_, 8), 2)
    wf = [TW + .35 * math.sin(p[1] / 6.7) for p in os_]
    N = normals(os_)
    L_ = [(p[0] + n_[0] * w, p[1] + n_[1] * w) for p, n_, w in zip(os_, N, wf)]
    R_ = [(p[0] - n_[0] * w, p[1] - n_[1] * w) for p, n_, w in zip(os_, N, wf)]
    lew, pra = (L_, R_) if L_[0][0] < R_[0][0] else (R_, L_)
    # końce zgodne z okręgiem
    g = Polygon(lew + pra[::-1]).buffer(0)
    return g, os_


for i, (y0, y1) in enumerate(((YG + RY - 2, 206), (328, YD + 2))):
    g, os_ = tasma_sw(y0, y1, 6 if i == 0 else 3)
    g = g.intersection(CEWA.buffer(-.5)).difference(OKNO.buffer(.2))
    if i == 0:
        g = g.difference(GORA)
    g = max(g.geoms, key=lambda q: q.area) if hasattr(g, 'geoms') else g
    S.path(gd(affinity.translate(g, 1.6, .4), .12), fill='cc', fop=.13)
    S.ks('ts%d' % i, gd(g, .1))
    S.uz('ts%d' % i, fill='bg')
    S.uz('ts%d' % i, fill='bone', fop=.8)
    S.uz('ts%d' % i, fill=S.lingrad('tsg%d' % i, CX - 10, 0, CX + 11, 0, [(0, KSW, .3), (.4, KSW, .28), (1, 'yel', .4)], 'userSpaceOnUse'))
    S.wyt('ts%d' % i)
    S.path(''.join(linia(offset_poly(os_, o)[::4]) for o in (-6, -3.4, -.9, 3, 5.7)), stroke='yel', sw=.8, sop=.5)
    S.path(linia(offset_poly(os_, 4.4)[::4]), stroke='bg', sw=1.7, sop=.7)
    S.eg()
    S.uz('ts%d' % i, stroke='cc', sw=1.1, sop=.75)

# ================= GÓRNE PRZECIĘCIE =================
S.ks('gora', gd(GORA, .08))
S.uz('gora', fill='bg')
S.uz('gora', fill='musc', fop=.95)
# trzy taśmy na przecięciu: przód, tył po bokach
for kat, kol, dl in ((90, KSW, 15), (-32, KKR, 26), (212, KSI, 26)):
    P1 = [(GX + (GR - .4) * math.cos(math.radians(a)), YG + (RY - .4) * math.sin(math.radians(a))) for a in np.linspace(kat - dl / 2, kat + dl / 2, 9)]
    P2 = [(GX + (GR - 4.6) * math.cos(math.radians(a)), YG + (RY - 3.4) * math.sin(math.radians(a))) for a in np.linspace(kat + dl / 2 - 2, kat - dl / 2 + 2, 9)]
    S.path(ring_d(P1 + P2), fill='bg')
    S.path(ring_d(P1 + P2), fill=kol, fop=.85, stroke='cc', sw=.7, sop=.6)
SR1 = elipsa(GX, YG, GR - 4.6, RY - 3.3)
S.path(gd(SR1, .08), fill='bg')
S.path(gd(SR1, .08), fill='soft', stroke='cc', sw=.7, sop=.5)
SR2 = elipsa(GX, YG + .3, GR - 8.6, RY - 5.2)
S.ks('sw', gd(SR2, .08))
S.uz('sw', fill='musc')
S.uz('sw', fill=S.lingrad('swg', 0, YG - 8, 0, YG + 8, [(0, 'cc', .12), (.5, 'cc', .5), (1, 'cc', .82)], 'userSpaceOnUse'))
S.wyt('sw')
S.path(smooth([(GX - 60, YG - 6), (GX - 34, YG - 1), (GX - 10, YG - 3), (GX + 6, YG - 9)]) + 'L' + '%s %sZ' % (f(GX - 60), f(YG - 12)), fill='musc', fop=.55, stroke='bg', sw=.9, sop=.5)
S.eg()
S.uz('sw', stroke='cc', sw=1, sop=.8)
S.uz('gora', stroke='cc', sw=1.9)
S.uz('cewa', stroke='cc', sw=2)

# ================= PRZYCZEPKI SIECIOWE =================
for i, (poz, w, sd) in enumerate(((100, 15, 3), (143, 17, 5), (187, 15, 8), (232, 16, 11), (275, 14.5, 14), (316, 16.5, 17))):
    przyc_tyl(i, poz, w, sd)
for i, (poz, w, sd, dl) in enumerate(((80, 17, 21, 35), (122, 19, 24, 39), (166, 17.5, 27, 35), (340, 16, 31, 33))):
    x = CX + SW(poz)
    przyczepka(S, 'pp%d' % i, [(x - 11, poz - 8), (x - 17, poz + 1), (x - 26, poz + 9.5), (x - dl - 3, poz + 10)], w, sd)

# zanik u dołu
S.rect(CX - 90, 338, 186, 34, fill=S.lingrad('zan', 0, 340, 0, 364, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse'))

# ================= DOLNY PAS: PRZEKROJE =================
FY, FH = 424, 132
AX, AY, BX, BY, RR = 95, 484, 292, 490, 34


def krazek(name, cx, cy, kSW, kKR, kSI, seed):
    """przekrój jelita: ściana, światło i trzy taśmy; kąty w stopniach od godz. 12, zgodnie z ruchem wskazówek"""
    rnd = random.Random(seed)
    w3 = [rnd.uniform(.85, 1.15) for _ in range(3)]
    P_ = []
    for i in range(120):
        a = i * 3
        u = ((a - kSW) % 120) / 120
        r = RR * (.93 + .1 * math.sin(math.pi * u) ** .7 * w3[int(((a - kSW) % 360) // 120)])
        P_.append((cx + r * math.sin(math.radians(a)), cy - r * math.cos(math.radians(a))))
    g = Polygon(P_)
    d = gd(g, .1)
    S.ks(name, d)
    S.uz(name, fill='cc', tr=(1.6, 2.4), fop=.13)
    S.uz(name, fill='bg')
    S.uz(name, fill='musc', fop=.95)
    g1, g2 = g.buffer(-3.6), gladz(g.buffer(-7.6), 1)
    S.path(gd(g1, .1), fill='bg')
    S.path(gd(g1, .1), fill='soft', stroke='cc', sw=.8, sop=.55)
    wkleslosc(S, name + 'w', g2, dno='musc', op=.24, glebia=7, kontur=1, ciemny=.06)
    S.uz(name, stroke='cc', sw=1.7)
    for kat, kol in ((kSW, KSW), (kKR, KKR), (kSI, KSI)):
        z, w = [], []
        r0 = RR * .935
        for i in range(-8, 9):
            a = math.radians(kat + i * 3)
            q = math.cos(i / 8.4 * math.pi / 2) ** .55
            z.append((cx + (r0 + 4.6 * q) * math.sin(a), cy - (r0 + 4.6 * q) * math.cos(a)))
            w.append((cx + (r0 - 2.2 * q) * math.sin(a), cy - (r0 - 2.2 * q) * math.cos(a)))
        t = ring_d(z + w[::-1])
        S.path(t, fill='bg')
        S.path(t, fill=kol, fop=.95 if kol == 'hi' else .8, stroke='cc', sw=1.4)
        S.path(''.join('M%s %sh0' % tuple(_f(v) for v in pk(cx, cy, r0 + 1.2, kat + q)) for q in (-16, -9.6, -3.2, 3.2, 9.6, 16)), stroke='bg', sw=1.7, sop=.8)
    return g


pk = lambda cx, cy, r, a: (cx + r * math.sin(math.radians(a)), cy - r * math.cos(math.radians(a)))


def rama(name, x):
    S.ks(name, gd(box(x + 9, FY + 9, x + 178 - 9, FY + FH - 9).buffer(9)))
    S.uz(name, fill='teal', fop=.13)
    S.wyt(name)


def wst_teal(P_, sw=2.2):
    d = linia(P_)
    S.path(d, stroke='bg', sw=sw + 2.2, sop=.85)
    S.path(d, stroke='teal', sw=sw)


pk = lambda cx, cy, r, a: (cx + r * math.sin(math.radians(a)), cy - r * math.cos(math.radians(a)))
# --- A: wstępująca, przyrośnięta do ściany tylnej
rama('fa', 6)
ot = [(0, 507), (22, 504), (42, 504), pk(AX, AY, 41, 256), pk(AX, AY, 38, 270)]
ot += [pk(AX, AY, 38 if abs(((a + 180) % 360) - 180) > 14 else 39.5, a) for a in range(285, 440, 14)] + [pk(AX, AY, 41, 104), (148, 504), (168, 504), (190, 507)]
SCI = Polygon(cr_pts(ot, 8) + [(190, 560), (0, 560)]).buffer(0)
S.path(gd(SCI, .15), fill='bg')
S.path(gd(SCI, .15), fill='soft3', fop=.85)
mi = [(-4, 524), (40, 526), (95, 529), (150, 526), (194, 524)]
MI = Polygon(cr_pts(mi, 8) + [(194, 570), (-4, 570)]).buffer(0)
tluszcz4(S, SCI.difference(MI.buffer(1)).difference(Point(AX, AY).buffer(40)), 5.4, 5, 'yel', .45, .8, 'hi', .14)
S.path(gd(MI, .2), fill='bg')
S.path(gd(MI, .2), fill='musc', fop=.62, stroke='cc', sw=1.2, sop=.8)
kreski(S, box(8, 531, 182, 556), 1, 4.6, 1.1, 'bg', .45, 1, 4)
wst_teal(ot)
KA = krazek('ka', AX, AY, 0, 120, 240, 2)
przyczepka(S, 'pa1', [pk(AX, AY, 34, 16), pk(AX, AY, 41, 22), pk(AX, AY, 46, 32)], 13, 5, 1)
przyczepka(S, 'pa2', [pk(AX, AY, 34, 101), pk(AX, AY, 41, 96), pk(AX, AY, 47, 88)], 13, 9, 1)
S.eg()
S.uz('fa', stroke='cc', sw=1.3, sop=.45)
# --- B: poprzeczna, na krezce
rama('fb', 196)
KZ = Polygon(cr_pts([pk(BX, BY, 30, 76), (338, 483), (356, 477), (380, 470)], 8) + cr_pts([(380, 487), (356, 492), (338, 496), pk(BX, BY, 30, 104)], 8)).buffer(0)
SI = pk(BX, BY, 38, 330)
SIEC = Polygon(cr_pts([(262, 414), (262, 436), (264, 452), (256, 462), (246, 474), (240, 492), (238, 512), (238, 532)], 8) + cr_pts([(248, 532), (248, 512), (250, 494), (255, 481), (264, 470), (275, 462), (277, 450), (275, 436), (274, 414)], 8)).buffer(0)
for g_, sd in ((KZ, 3), (SIEC, 6)):
    S.path(gd(g_, .15), fill='bg')
    S.path(gd(g_, .15), fill='soft3', fop=.95)
    tluszcz4(S, g_.buffer(-.6), 3.6, sd, 'yel', .5, .8, 'hi', .2)
wst_teal([pk(BX, BY, 35, 76), (338, 483), (356, 477), (380, 470)], 2)
wst_teal([(380, 487), (356, 492), (338, 496), pk(BX, BY, 35, 104)], 2)
# otrzewna na jelicie
wst_teal([pk(BX, BY, 36.6, a) for a in range(104, 322, 12)] + [pk(BX, BY, 36.6, 318)], 1.8)
wst_teal([pk(BX, BY, 36.6, a) for a in range(342, 437, 12)] + [pk(BX, BY, 36.6, 76)], 1.8)
wst_teal([(262, 414), (262, 436), (264, 452), (256, 462), (246, 474), (240, 492), (238, 512), (238, 532)], 2)
wst_teal([(274, 414), (275, 436), (277, 450), pk(BX, BY, 38, 340)], 2)
wst_teal([pk(BX, BY, 38, 316), (255, 481), (250, 494), (248, 512), (248, 532)], 2)
KB = krazek('kb', BX, BY, 210, 90, 330, 7)
przyczepka(S, 'pb1', [pk(BX, BY, 34, 188), pk(BX, BY, 42, 186), pk(BX, BY, 50, 181)], 14, 12, 1)
for kz, oz in (('bg', 1), ('teal', .13)):
    S.rect(230, 508, 27, 28, fill=S.lingrad('zas' + kz, 0, 510, 0, 529, [(0, kz, 0), (1, kz, oz)], 'userSpaceOnUse'))
S.eg()
S.uz('fb', stroke='cc', sw=1.3, sop=.45)
ms = S.marker('skr', 'cc', 1.05)
sk = 'M160 489C169 477 180 472.5 191 472.5C204 472.5 213 478 220 486'
S.path(sk, stroke='bg', sw=6, sop=.9)
S.path(sk, stroke='cc', sw=2.4, extra='marker-end:' + ms)
if BEZ:
    zapisz10(S)
    sys.exit()

# ================= PODPISY =================
S.text(CX, 16, 'Okrężnica wstępująca od przodu', 14, 700, 'middle')
S.text(8, 36, '← bocznie', 11.5, 500, op=.8)
S.text(372, 36, 'przyśrodkowo →', 11.5, 500, 'end', op=.8)
L = lambda y, nm, cel, sub=None, **k: podp(S, 8, y, nm, cel, sub, 'l', **k)
P = lambda y, nm, cel, sub=None, **k: podp(S, 372, y, nm, cel, sub, 'p', **k)
L(83, 'wypuklenie', (CX - 52, 106))
L(119, 'wcięcie', (CX - 58, 122.5))
L(150, ['przyczepki', 'sieciowe'], (CX - 33, 136), 'rząd przedni', w=1)
L(224, ['taśma', 'sieciowa'], (CX - 35, 236))
L(272, ['fałd', 'półksiężycowaty'], (CX - 16, 272), '1/3 obwodu', w=0)
P(67, ['taśma', 'swobodna'], (CX + 2, 86))
P(136, 'przyczepki', (CX + 71, 133), ['rząd', 'przyśrodkowy'])
P(196, ['taśma', 'krezkowa'], (CX + 35, 213))
P(250, ['błona śluzowa'], (CX + 48, 258), 'bez kosmków')
P(291, ['warstwa', 'okrężna'], (max(q[0] for q in OKNO.exterior.intersection(LineString([(CX, 287), (380, 287)]).buffer(.4)).convex_hull.exterior.coords) - 1.9, 287), ['wchodzi', 'w fałd'])

S.text(8, 385, 'Te same trzy taśmy leżą inaczej', 14, 700)
S.text(8, 403, [('wstępująca', 12.5, 650, None)])
S.text(8 + szr('wstępująca') + 5, 403, 'przekrój poprzeczny', 11.5, 500, op=.8)
S.text(8, 417, 'przód u góry, bok po lewej', 11.5, 500, op=.8)
S.text(198, 403, [('poprzeczna', 12.5, 650, None)])
S.text(198 + szr('poprzeczna') + 5, 403, 'przekrój strzałkowy', 11.5, 500, op=.8)
S.text(198, 417, 'przód po lewej', 11.5, 500, op=.8)
podp(S, 12, 446, 'swobodna', pk(AX, AY, 33, 0))
podp(S, 12, 546, 'sieciowa')
S.leader([(46, 535), pk(AX, AY, 33, 240)])
podp(S, 178, 546, 'krezkowa', strona='p')
S.leader([(143, 535), pk(AX, AY, 33, 120)])
podp(S, 202, 440, ['sieć', 'większa'], (267, 436), w=0)
podp(S, 284, 442, 'sieciowa')
S.leader([(292, 446), pk(BX, BY, 33, 335)])
podp(S, 368, 462, 'krezkowa', strona='p')
S.leader([(338, 466), pk(BX, BY, 33, 88)])
podp(S, 202, 546, 'swobodna', pk(BX, BY, 33, 210))
podp(S, 368, 519, ['krezka', 'okrężnicy', 'poprzecznej'], strona='p')
S.leader([(352, 508), (352, 486)])
S.text(8, 573, ['tył przylega do ściany brzucha;', 'w zstępującej lustrzanie'], 11.5, 500, op=.8, lh=14)
S.text(198, 573, ['wisi na krezce; przyczepki', 'w jednym rzędzie u dołu'], 11.5, 500, op=.8, lh=14)
zapisz10(S)
