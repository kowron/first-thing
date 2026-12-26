import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _P3_wspolne import *

H = 488
S = Svg('jadro-najadrze', H, 'Lewe jądro i najądrze w przekroju podłużnym: droga nasienia od cewek krętych do nasieniowodu')
BEZ = '--bez' in sys.argv
CX, CY, K, TH = 176, 203, 54, math.radians(15)
A_, B_ = 2.25, 1.5          # półosie jądra (cm)
sn, cs = math.sin, math.cos


def G(v, u):
    """układ jądra (v ku tyłowi, u ku dołowi, cm) -> rysunek"""
    return (CX + K * (v * cs(TH) + u * sn(TH)), CY + K * (u * cs(TH) - v * sn(TH)))


def E(fi, off=0.0):
    """punkt na obwodzie jądra (0 = koniec górny, 90 = środek brzegu tylnego) odsunięty o off cm na zewnątrz"""
    q = math.radians(fi)
    v, u = B_ * sn(q), -A_ * cs(q)
    nx, ny = sn(q) / B_, -cs(q) / A_
    L = math.hypot(nx, ny)
    return (v + nx / L * off, u + ny / L * off)


def GE(fi, off=0.0):
    return G(*E(fi, off))


def interp(tab, x):
    for (a, p), (b, q) in zip(tab, tab[1:]):
        if a <= x <= b:
            t = (x - a) / (b - a)
            t = t * t * (3 - 2 * t)
            return p + (q - p) * t
    return tab[0][1] if x < tab[0][0] else tab[-1][1]


GRUB = [(-27, .07), (-22, .26), (-15, .54), (-6, .77), (5, .88), (18, .82), (38, .62), (56, .47), (68, .42), (80, .4), (112, .4), (140, .42), (158, .36), (170, .2)]   # grubość najądrza


def tn(fi):
    return interp(GRUB, fi)


def NJ(fi, w):
    """punkt w najądrzu: w = 0 przy jądrze, 1 na powierzchni zewnętrznej"""
    return GE(fi, .03 + (tn(fi) - .03) * w)


# ------------------------------------------------------------------ kształty
ob_z = [GE(q) for q in range(0, 360, 15)]
ob_w = [GE(q, -.13) for q in range(0, 360, 15)]
d_z, d_w = smooth(ob_z, True), smooth(ob_w, True)
naj = [NJ(q, 1) for q in (-26.5, -23, -18.5, -13, -6, 3, 12, 21, 30, 41, 53, 66, 80, 96, 112, 128, 142, 154, 164, 170)] + [GE(q, -.02) for q in (170, 150, 130, 110, 90, 70, 50, 30, 10, -7, -18, -25)]
d_naj = smooth(naj, True)
med_b = [GE(q, -.02) for q in (43, 56, 72, 90, 106, 120, 132)]
MW = [(1.05, 1.32), (.97, 1.0), (.9, .55), (.87, .1), (.9, -.38), (.93, -.82), (.97, -1.2)]      # brzeg wewnętrzny śródjądrza, od dołu ku górze (v, u)
med = med_b + [G(*p) for p in MW]
d_med = smooth(med, True)
mw = cr_pts([G(1.16, 1.48)] + [G(*p) for p in MW] + [G(1.03, -1.5)], 10)[::-1]     # od góry ku dołowi


def MWp(t):
    L = arclen(mw)[-1]
    return point_at(mw, L * t)


# ------------------------------------------------------------------ rurki: rysowane odcinkami, żeby kolejne pętle zachodziły na poprzednie
def rysuj_cewke(pts, w, kolor, ile=13, obr=1.5, w2=None, blysk=True):
    """pts – punkty kontrolne; rysuje obrys, kolor i błysk po kawałku (kolejne pętle zachodzą na poprzednie; ta sama ścieżka = <use>)"""
    n = len(pts)
    w2 = w2 or w
    i = 0
    while i < n - 1:
        j = min(n - 1, i + ile)
        if n - 1 - j < 4:
            j = n - 1
        d = kawalek(pts, i, j)
        ww = w + (w2 - w) * i / n
        S.path(d, stroke='cc', sw=round(ww + obr, 1), cap='butt')
        S.path(d, stroke=kolor, sw=round(ww, 1))
        if blysk:
            S.path(d, stroke='bg', sw=round(ww * .26, 1), sop=.42, attrs='transform="translate(%s %s)"' % (f(-w * .16), f(-w * .2)))
        i = j


def kawalek(P_, i, j, ext=0):
    """fragment krzywej Catmulla-Roma między punktami i..j"""
    n = len(P_)
    d = 'M%s %s' % (f(P_[i][0]), f(P_[i][1]))
    if ext:
        q = P_[i - 1]
        d = 'M%s %sL%s %s' % (f(P_[i][0] - (P_[i][0] - q[0]) * ext), f(P_[i][1] - (P_[i][1] - q[1]) * ext), f(P_[i][0]), f(P_[i][1]))
    for k in range(i, j):
        p0, p1, p2, p3 = P_[max(0, k - 1)], P_[k], P_[k + 1], P_[min(n - 1, k + 2)]
        d += 'C%s %s %s %s %s %s' % tuple(f(z) for z in (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]))
    return d


def J0(x):
    return 1 - x * x / 4 + x ** 4 / 64 - x ** 6 / 2304 + x ** 8 / 147456


def kat_dla(skok, L):
    """amplituda kąta (rad), przy której półfala o długości L posuwa się o skok/2"""
    cel = max(.02, min(.9, skok / (2 * L)))
    lo, hi = .3, 2.35
    for _ in range(24):
        m = (lo + hi) / 2
        if J0(m) > cel:
            lo = m
        else:
            hi = m
    return (lo + hi) / 2


def meander(os_, szer_, rnd, skok=8.5, roz=.22, gest=5, s0=0.0, s1=None, znak=None):
    """Zwinięta cewka wzdłuż osi os_ (gęsta łamana): okrągłe, nierówne pętle o szerokości szer_(s) i skoku ok. `skok`.
    Każda półfala: kierunek odchyla się od osi o A*sin – stąd naturalne, okrągłe zakręty. Zwraca punkty kontrolne."""
    Sx = arclen(os_)
    tot = s1 or Sx[-1]
    s_, zn, out, dry = s0, znak or rnd.choice((-1, 1)), [], 0.0
    lat = 0.0
    while s_ < tot:
        W = max(2.0, szer_(s_))
        sk = skok * rnd.uniform(1 - roz, 1 + roz)
        L = W * 1.62 * rnd.uniform(1 - roz, 1 + roz * .8)
        # dążenie ku środkowi osi
        cel = zn * W / 2 * rnd.uniform(.82, 1.02)
        A = kat_dla(sk, L)
        n = 16
        x, y, P2 = 0.0, 0.0, []
        for k in range(n):
            q = A * math.sin(math.pi * (k + .5) / n)
            x += math.cos(q) * L / n
            y += math.sin(q) * L / n
            P2.append((x, y))
        skala = (cel - lat) / (y * 1.0) if y else 0
        skala = max(-1.6, min(1.6, skala))
        for k in [int(round(n * (j + 1) / gest)) - 1 for j in range(gest)]:
            px, py = P2[k]
            q = lat + py * skala
            ss = min(max(0.0, s_ + px), Sx[-1])
            c = point_at(os_, ss)
            c2 = point_at(os_, min(Sx[-1], ss + 1.5)); c1 = point_at(os_, max(0, ss - 1.5))
            dx, dy = c2[0] - c1[0], c2[1] - c1[1]
            D_ = math.hypot(dx, dy) or 1
            out.append((c[0] - dy / D_ * q, c[1] + dx / D_ * q))
        lat += P2[-1][1] * skala
        s_ += P2[-1][0]
        zn = -zn
    return out


# ------------------------------------------------------------------ cień i nasieniowód (część jądrowa za najądrzem)
S.path(d_z, fill='cc', fop=.1, attrs='transform="translate(3 4)"')
S.path(d_naj, fill='cc', fop=.1, attrs='transform="translate(3 4)"')
NAS = [GE(170, .08), GE(174, .24), GE(168, .4), GE(158, .47), GE(150, .44), GE(143, .56), GE(135, .49), GE(127, .6), GE(118, .5), GE(109, .6), GE(100, .52), GE(91, .6), GE(82, .57)]
xg = 304
NAS += [(xg - 5, NAS[-1][1] - 30), (xg - 1, NAS[-1][1] - 58), (xg, 84), (xg, 46)]
nc = cr_pts(NAS, 5)
dn, _, _ = tube(nc, 10.6)
def rura_d(c, w):
    _, l, r = tube(c, w)
    q = smooth(r[::-1][::2] + [r[0]], False)
    return smooth(l[::2] + [l[-1]], False) + 'L' + q[1:] + 'Z'
S.path(rura_d(nc, 12.4), fill='cc')
S.path(rura_d(nc, 9.2), fill='bg'); S.path(rura_d(nc, 9.2), fill='oth', fop=.62)
S.path(smooth(offset_poly(nc, -2.6)[::2], False), stroke='cc', sw=2, sop=.16)
S.path(smooth(offset_poly(nc, 2.2)[::2], False), stroke='bg', sw=1.8, sop=.6)
S.path(smooth(nc[::2] + [nc[-1]], False), stroke='oth', sw=2)
# przecięty koniec: gruba ściana, wąskie światło
S.ellipse(xg, 45, 6.2, 3.1, fill='bg', stroke='cc', sw=1.5)
S.ellipse(xg, 45, 5, 2.2, fill='oth', fop=.5)
S.ellipse(xg, 45, 1.7, .9, fill='cc')

# ------------------------------------------------------------------ jądro: błona biaława i miąższ
S.path(d_z, fill='bg')
S.path(d_z, fill='soft4')
S.path(d_z, fill=S.radgrad('bb-g', .3, .22, .9, [(0, 'bg', .6), (.5, 'mix', .05), (1, 'mix', .35)]))
S.path(d_w, fill='bg'); S.path(d_w, fill='soft3', fop=.85)
S.path(d_w, fill=S.radgrad('mi-g', .34, .28, .8, [(0, 'bg', .35), (.5, 'yel', .04), (1, 'yel', .3)]))

# przegródki: promieniście od śródjądrza do przeciwległej błony białawej
KON = [30, 7, -17, -44, -70, -93, -116, -141, -166, -191]        # końce przegródek na błonie białawej (fi)
POC = [.1, .17, .25, .33, .41, .49, .57, .66, .76, .87]           # początki na brzegu śródjądrza (0 góra – 1 dół)
rnd = random.Random(21)
SEP = []
for i, (k, p) in enumerate(zip(KON, POC)):
    a, b = MWp(p), GE(k, -.13)
    dx, dy = b[0] - a[0], b[1] - a[1]
    L = math.hypot(dx, dy)
    g = rnd.uniform(-.05, .05) * L
    SEP.append(cr_pts([a, (a[0] + dx * .33 - dy / L * g, a[1] + dy * .33 + dx / L * g), (a[0] + dx * .68 - dy / L * g * .5, a[1] + dy * .68 + dx / L * g * .5), b], 8))
GORA = cr_pts([MWp(.03), GE(48, -.2), GE(44, -.13)], 8)
DOL = cr_pts([MWp(.97), GE(138, -.2), GE(142, -.13)], 8)
RAM = [GORA] + SEP + [DOL]
KF = [44] + KON + [-218]


def lob(i, t, w):
    """punkt w zraziku i: t = 0 wierzchołek (śródjądrze), 1 = podstawa; w = -1..1"""
    A, B = RAM[i], RAM[i + 1]
    if t <= 1:
        p, q = point_at(A, arclen(A)[-1] * t), point_at(B, arclen(B)[-1] * t)
    else:
        p, q = A[-1], B[-1]
    x, y = (p[0] + q[0]) / 2 + (q[0] - p[0]) / 2 * w, (p[1] + q[1]) / 2 + (q[1] - p[1]) / 2 * w
    # wypukłość podstawy
    m = GE((KF[i] + KF[i + 1]) / 2, -.13)
    c = ((A[-1][0] + B[-1][0]) / 2, (A[-1][1] + B[-1][1]) / 2)
    k = max(0, t) ** 3 * (1 - w * w)
    return (x + (m[0] - c[0]) * k, y + (m[1] - c[1]) * k)


SZCZ = {2: 11, 4: 5, 6: 17, 8: 3}         # zraziki z wyrysowanymi cewkami: ziarno losowe


def os_zr(i, w, t0=.985, t1=.17):
    return [lob(i, t0 + (t1 - t0) * k / 30, w) for k in range(31)]


def sz_zr(i, ulam, os_, t0=.985, t1=.17):
    L = arclen(os_)[-1]

    def g(s_):
        t = t0 + (t1 - t0) * min(1, s_ / L)
        a, b = lob(i, t, -1), lob(i, t, 1)
        return max(3.4, math.hypot(a[0] - b[0], a[1] - b[1]) * ulam - 4)
    return g


w_srodku(S, d_w, 'mi-c')
D = ''
for i in range(len(RAM) - 1):
    if i in SZCZ:
        continue
    r_ = random.Random(40 + i)
    a, b = lob(i, .9, -1), lob(i, .9, 1)
    m = max(1, int(round(math.hypot(a[0] - b[0], a[1] - b[1]) / 22)))
    for j in range(m):
        o_ = os_zr(i, -1 + 2 * (j + .5) / m)
        D += smooth(meander(o_, sz_zr(i, 1 / m, o_), r_, 11, .25, 4), False)
S.path(D, stroke='yel', sw=2.6, sop=.34)
S.eg()
# przegródki jako jasne, miejscami przerwane blaszki
for i, q in enumerate(SEP):
    r_ = random.Random(i + 3)
    g1 = r_.uniform(.42, .72)
    n = len(q)
    a, b = (int(n * g1), int(n * (g1 + .07)) + 1) if i % 2 else (n, n)
    for part in (q[:a], q[b:]):
        if len(part) > 2:
            S.path(smooth(part[::3] + [part[-1]], False), stroke='bg', sw=3.6)
            S.path(smooth(part[::3] + [part[-1]], False), stroke='mix', sw=1.4, sop=.6)

# cewki nasienne kręte (żółte) i proste (zielone)
PROSTE = []
POG = [0] + POC + [1]
for i in range(len(RAM) - 1):
    ap, we = lob(i, .07, 0), MWp((POG[i] + POG[i + 1]) / 2)
    PROSTE.append((ap, we))
    if i in SZCZ:
        r_ = random.Random(SZCZ[i])
        for s_ in (-1, 1):
            o_ = os_zr(i, s_ * .47)
            pts = meander(o_, sz_zr(i, .5, o_), r_, 9.6, .22, 4)
            rysuj_cewke(pts + [lob(i, .12, s_ * .3), ap], 3.5, 'yel', obr=1.6)
S.path(d_w, stroke='cc', sw=1.2, sop=.75)
S.path(d_z, stroke='cc', sw=1.9)

# ------------------------------------------------------------------ śródjądrze
S.path(d_med, fill='bg'); S.path(d_med, fill='soft4')
S.path(d_med, fill='mix', fop=.16)
pmed = wielokat(med)
gabczasta(S, pmed.buffer(-2), r=1.9, kolor='mix', op=.4, seed=4, gest=1.1)
KSIATKA = []
for i_, (ap, we) in enumerate(PROSTE):
    tt = (POG[i_] + POG[i_ + 1]) / 2
    KSIATKA.append((ap, tt))

# siatka jądra: dolne 2/3 śródjądrza, oczka wydłużone wzdłuż długiej osi
def MED(t, w):
    """punkt w śródjądrzu: t 0 (góra) – 1 (dół), w 0 (brzeg wewnętrzny) – 1 (przy błonie białawej)"""
    a = MWp(t)
    b = GE(44 + 86 * t, -.1)
    return (a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w)


for ap, tt in KSIATKA:
    k = [ap, MED(tt, .16)] if tt > .36 else [ap, MED(tt + .02, .1), MED(max(.2, tt + .1), .2), MED(.39, .24)]
    d = smooth(k, False)
    S.path(d, stroke='cc', sw=3.7); S.path(d, stroke='oth', sw=2.3)
D = ''
NN = 5
ZER = [.37, .45, .53, .61, .69, .77, .85, .92]
for j in range(NN):
    pts = []
    for k, t in enumerate(ZER):
        st = 1 if (k + j) % 2 else -1
        wj = .1 + .74 * (j + .5) / NN
        zw = 1 - .35 * abs(t - .58) / .4
        pts.append(MED(t + (.012 if j % 2 else -.012), .47 + (wj - .47 + st * .068) * zw))
    D += smooth(pts, False)
S.path(D, stroke='cc', sw=4)
S.path(D, stroke='oth', sw=2.7)
S.path(D, stroke='bg', sw=.8, sop=.4)
S.path(smooth(mw[::4] + [mw[-1]], False), stroke='mix', sw=1.4, sop=.8)

# ------------------------------------------------------------------ najądrze
S.path(d_naj, fill='bg'); S.path(d_naj, fill='soft2')
S.path(d_naj, fill=S.radgrad('nj-g', .3, .2, .95, [(0, 'bg', .35), (.4, 'oth', .08), (1, 'oth', .42)]))
w_srodku(S, d_naj, 'nj-c')
S.path(d_naj, stroke='bg', sw=5, sop=.5, attrs='transform="translate(2 2.4)"')
S.eg()

# przewodziki odprowadzające: proste początki z siatki przez górę śródjądrza, dalej stożki zwrócone wierzchołkiem do siatki
NST = 6
WIERZ = [39, 29.5, 20, 10.5, 1.5, -7.5]                    # wierzchołki stożków (fi)
PODST = [48, 36, 24.5, 13, 1.5, -10.5]           # środki podstaw (na obwodzie głowy)


def tor(i):
    return .06 + .05 * (NST - 1 - i)


for i in range(NST):
    ex = 62 - 3.6 * i
    q = [MED(.44 - .012 * i, .8 - .09 * i), MED(.37 - .035 * i, .86 - .05 * i), GE(ex, -.04), GE(ex - 5, tor(i) * .8)]
    fi = ex - 11
    while fi > WIERZ[i] + 3:
        q.append(GE(fi, tor(i)))
        fi -= 8
    q.append(GE(WIERZ[i], tor(i) + .02))
    d = smooth(q, False)
    S.path(d, stroke='cc', sw=3); S.path(d, stroke='oth', sw=1.8)
# naczynia w górnej części śródjądrza
for t_, w_, r_, k_ in ((.05, .5, 2.4, 'ven'), (.115, .42, 2.7, 'art'), (.18, .3, 3.1, 'ven'), (.27, .22, 2.5, 'ven'), (.2, .72, 1.9, 'ven')):
    przekroj_naczynia(S, *MED(t_, w_), r_, k_)


def os_st(i):
    a, b = GE(WIERZ[i], tor(i) + .02), NJ(PODST[i], .77)
    return [(a[0] + (b[0] - a[0]) * k / 24, a[1] + (b[1] - a[1]) * k / 24) for k in range(25)]


KONCE = []
w_srodku(S, d_naj, 'nj-c2')
for i in range(NST - 1, -1, -1):
    o_ = os_st(i)
    L = arclen(o_)[-1]
    ang = abs(PODST[i - 1] - PODST[i]) if i else 11
    baza = math.hypot(*(p - q for p, q in zip(NJ(PODST[i] - ang / 2, .77), NJ(PODST[i] + ang / 2, .77))))
    pts = meander(o_, lambda s_: 2.2 + (baza - 5.2) * min(1, s_ / L * 1.05) ** 1.0, random.Random(60 + i), 7.4, .16, 4)
    rysuj_cewke([GE(WIERZ[i], tor(i) + .02)] + pts, 2.9, 'oth', obr=1.4, blysk=False)
    KONCE.append((pts[-1], i))

# przewód najądrza: zaczyna się od stożka najwyższego, zbiera następne po obwodzie głowy, dalej zwija się w trzonie i ogonie
z = dict((i, p) for p, i in KONCE)
p7 = z[NST - 1]
poc = [p7] + [NJ(q, .905 + (.03 if k_ % 2 else -.035)) for k_, q in enumerate([-9 + 3.2 * z_ for z_ in range(21)])]
for i in range(NST - 1):
    d = polyline([z[i], NJ(PODST[i] + 1.5, .88)])
    S.path(d, stroke='cc', sw=4.2); S.path(d, stroke='oth', sw=2.8)
os_t = [NJ(q, .5) for q in [58 + 1.12 * k_ for k_ in range(0, 101)]]
LT = arclen(os_t)[-1]
def sz_t(s_):
    q = 58 + 112 * s_ / LT
    return max(3.5, (tn(q) - .03) * K - 6.2)
trz = meander(os_t, sz_t, random.Random(77), 9.8, .13, 4)
rysuj_cewke(poc + [NJ(57, .82)] + trz + [GE(170, .08)], 3.3, 'oth', obr=1.5, w2=4.7)
S.eg()
S.path(d_naj, stroke='cc', sw=1.9)

if BEZ:
    zapisz2(S, '/tmp/claude-0/s/560123589124/scratchpad/p3/a.svg')
    sys.exit()

# ------------------------------------------------------------------ strzałki przepływu
gr = S.marker('gr', 'mix', 1.05)


def strz(pts):
    d = smooth(pts, False)
    S.path(d, stroke='bg', sw=5.6, sop=.92)
    S.path(d, stroke='mix', sw=2.6, attrs='marker-end="%s"' % gr)


strz([lob(5, .84, .1), lob(5, .6, .02), lob(5, .4, .1)])
strz([lob(7, .84, 0), lob(7, .62, .05), lob(7, .42, 0)])
strz([MED(.84, .5), MED(.68, .5), MED(.52, .52)])
strz([NJ(-8, 1.17), NJ(4, 1.17), NJ(16, 1.18)])
strz([NJ(q, .5) for q in (76, 84, 92, 98)])
strz([(xg + 14, 128), (xg + 14, 110), (xg + 14, 88)])


# ------------------------------------------------------------------ podpisy
def pod(x, y, nm, pts, sub=None, anchor='start'):
    S.label(x, y, [nm] if isinstance(nm, str) else nm, sub, anchor)
    S.leader(pts)


def nr(x, y, n, cel=None):
    if cel:
        S.leader([(x, y), cel], r=1.8)
    S.num(x, y, n, fill='hi')


S.text(10, 18, 'lewe jądro, przekrój podłużny', 11.5, 500, op=.8)
S.text(10, 34, '← przód', 11.5, 500, op=.8)
S.text(370, 18, 'tył →', 11.5, 500, 'end', .8)
pod(8, 74, ['głowa', 'najądrza'], [(44, 70), NJ(-10, .5)])
pod(8, 150, ['błona', 'biaława'], [(42, 146), GE(-62, -.065)])
s2 = SEP[4]
pod(8, 258, ['przegródka', 'jądra'], [(74, 254), s2[int(len(s2) * .72)]])
pod(8, 312, ['zrazik jądra'], [(80, 307), lob(6, .82, .1)])
pod(372, 178, ['trzon', 'najądrza'], [(336, 174), NJ(72, .75)], anchor='end')
pod(372, 230, ['śródjądrze'], [(308, 226), MED(.56, .93)], anchor='end')
pod(372, 306, ['ogon', 'najądrza'], [(338, 302), NJ(148, .7)], anchor='end')
nr(*lob(3, .5, .1), 1, lob(4, .62, -.4))
nr(*lob(5, .245, -.1), 2, lob(5, .035, 0))
nr(*lob(9, .5, -.1), 3, MED(.83, .42))
nr(232, 47, 4, NJ(25, .6))
nr(*NJ(114, .5), 5)
nr(xg + 22, 60, 6, (xg + 2, 66))

# ------------------------------------------------------------------ legenda
Y = 366
S.path('M14 348L366 348', stroke='cc', sw=1, sop=.25)
S.text(10, Y, 'Droga nasienia', 14, 700)
for x, k_, t_ in ((122, 'yel', 'tu powstają plemniki'), (252, 'oth', 'wyprowadza nasienie')):
    S.path('M%s %sL%s %s' % (x, Y - 4, x + 15, Y - 4), stroke='cc', sw=6)
    S.path('M%s %sL%s %s' % (x, Y - 4, x + 15, Y - 4), stroke=k_, sw=4)
    S.text(x + 22, Y, t_, 11.5, 500, op=.85)
for x, poz in ((10, ((1, 'cewki nasienne kręte', 'w zrazikach jądra'), (2, 'cewki nasienne proste', 'bardzo krótkie'), (3, 'siatka jądra', 'w dolnej części śródjądrza'))),
               (192, ((4, 'przewodziki odprowadzające', 'zraziki w głowie najądrza'), (5, 'przewód najądrza', 'trzon i ogon'), (6, 'nasieniowód', 'zawraca ku górze')))):
    y = Y + 24
    for n, a, b in poz:
        S.num(x + 7.6, y, n, fill='hi')
        S.label(x + 21, y + 4.3, a, b)
        y += 35
zapisz2(S)
