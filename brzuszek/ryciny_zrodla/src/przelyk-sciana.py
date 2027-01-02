# -*- coding: utf-8 -*-
"""Ściana przełyku: A) warstwy na przekroju poprzecznym, B) zmiana rodzaju mięśniówki wzdłuż przełyku."""
import sys, math, random
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc')
from ryclib import *

BEZ_NAPISOW = '--bryla' in sys.argv

S = Svg('przelyk-sciana', 815, 'Ściana przełyku: warstwy na przekroju poprzecznym oraz zmiana mięśniówki z prążkowanej na gładką wzdłuż przełyku.')
rnd = random.Random(11)

# ------------------------------------------------------------------ A. PRZEKRÓJ
CX, CY, K = 122, 162, .87          # K – lekkie pochylenie przekroju
G = 24                             # wysokość „klocka” pod przekrojem


def pt(r, th):
    return (CX + r * math.cos(th), CY + r * math.sin(th) * K)


ARMS = [(-1.66, 1.0), (-.62, .9), (.38, 1.04), (1.50, .93), (2.55, 1.0), (3.66, .9)]   # bruzdy (ramiona gwiazdy)


def fold(th):
    v = 0.0
    for a, w in ARMS:
        d = math.atan2(math.sin(th - a), math.cos(th - a))
        v += w * math.exp(-(abs(d) / .235) ** 1.5)
    return min(v, 1.05)


def warstwa(R, A, wob=0.0, ph=0.0, n=None):
    n = n or (132 if A > 5 else 72)
    out = []
    for i in range(n):
        th = i / n * 2 * math.pi
        r = R + A * fold(th) + wob * (math.sin(5 * th + ph) + .6 * math.sin(11 * th + 2 * ph))
        out.append(pt(r, th))
    return out


def dz(pts):
    return polyline(pts) + 'Z'


R_ADV, R_LONG, R_CIRC, R_SUB = 112, 103, 85, 67
adv = warstwa(R_ADV, 0, 1.7, 1.0)
lon = warstwa(R_LONG, 0, .5, 2.0)
cir = warstwa(R_CIRC, 0, .4, .3)
sub = warstwa(R_SUB, 2.0, .6, 1.4)
mm_o = warstwa(37, 19)
mm_i = warstwa(29, 21)
ep_o = warstwa(18, 23)
lum = warstwa(8, 24)

# bok klocka (błona zewnętrzna z boku)
def bok(pts, g):
    xs = [p[0] for p in pts]
    i0, i1 = xs.index(max(xs)), xs.index(min(xs))
    n = len(pts)
    arc = []
    i = i0
    while i != i1:
        arc.append(pts[i])
        i = (i + 1) % n
    arc.append(pts[i1])
    return polyline(arc + [(x, y + g) for x, y in arc[::-1]]) + 'Z', arc


dbok, arc = bok(adv, G)
S.path(dbok, fill='cc', fop=.1, attrs='transform="translate(2.5 4)"')
S.path(dbok, fill='bg')
S.path(dbok, fill='bone', fop=.95)
gb = S.lingrad('bok', 0, 0, 1, 0, [(0, 'bg', .5), (.25, 'bg', .1), (.6, 'cc', .03), (1, 'cc', .2)])
S.path(dbok, fill=gb)
S.add('<g %s>' % S.clip('bokc', dbok))
# włókna tkanki łącznej na boku
D = []
for i in range(55):
    x = rnd.uniform(CX - 112, CX + 112)
    y = CY + K * math.sqrt(max(0, 112 ** 2 - (x - CX) ** 2)) + rnd.uniform(2, G - 2)
    w = rnd.uniform(6, 13)
    D.append('M%s %sq%s %s %s %s' % (f(x), f(y), f(w / 2), f(rnd.uniform(-3.5, 3.5)), f(w), f(rnd.uniform(-2, 2))))
S.path(''.join(D), stroke='cc', sw=.8, sop=.22)
S.eg()
S.path(dbok, stroke='cc', sw=1.8)

# błona zewnętrzna – powierzchnia przekroju
S.path(dz(adv), fill='bg')
S.path(dz(adv), fill='bone', fop=.75)
D = []
for i in range(80):
    th = rnd.uniform(0, 2 * math.pi)
    r = rnd.uniform(104, 111)
    x, y = pt(r, th)
    x2, y2 = pt(r + rnd.uniform(-2.5, 2.5), th + rnd.uniform(.03, .07))
    D.append('M%s %sQ%s %s %s %s' % (f(x), f(y), f((x + x2) / 2 + rnd.uniform(-2, 2)), f((y + y2) / 2 + rnd.uniform(-2, 2)), f(x2), f(y2)))
S.path(''.join(D), stroke='cc', sw=.8, sop=.3)
S.path(dz(adv), stroke='cc', sw=1.8)

# warstwa podłużna (zewnętrzna) – pęczki przecięte w poprzek
def farby(d, nazwa, warstwy):
    S.add('<g %s>' % S.clip(nazwa, d))
    for kol, op in warstwy:
        S.rect(0, 30, 250, 260, fill=kol, fop=op)
    S.eg()


GLADKI = [('bg', 1), ('soft4', 1), ('mix', .2), ('musc', .12)]


farby(dz(lon), 'lon', GLADKI)
S.path(dz(lon), stroke='cc', sw=1.4)
D = []
ni = 46
for i in range(ni):
    th = i / ni * 2 * math.pi + rnd.uniform(-.015, .015)
    for j, rr in enumerate((88.8, 94.4, 99.8)):
        t2 = th + (j % 2) * math.pi / ni
        x, y = pt(rr + rnd.uniform(-.6, .6), t2)
        D.append('M%s %sh.1' % (f(x), f(y)))
S.path(''.join(D), stroke='mix', sw=4.4, sop=.7)

# warstwa okrężna (wewnętrzna) – włókna biegną dookoła
farby(dz(cir), 'cir', GLADKI)
D = []
for rr in (70.2, 73.6, 77, 80.4, 83.2):
    th = rnd.uniform(0, 1)
    end = th + 2 * math.pi
    while th < end:
        ln = rnd.uniform(.22, .5)
        a_, b_, c_ = pt(rr, th), pt(rr / math.cos(ln / 2), th + ln / 2), pt(rr, th + ln)
        D.append('M%s %sQ%s %s %s %s' % (f(a_[0]), f(a_[1]), f(b_[0]), f(b_[1]), f(c_[0]), f(c_[1])))
        th += ln + rnd.uniform(.05, .12)
S.path(''.join(D), stroke='mix', sw=1.25, sop=.85)
S.path(dz(cir), stroke='cc', sw=1.4)

# tkanka podśluzowa – gruba, luźna
S.path(dz(sub), fill='soft3', stroke='cc', sw=1.3)
S.add('<g %s>' % S.clip('subc', dz(sub)))
D = []
for i in range(110):
    th = rnd.uniform(0, 2 * math.pi)
    r = rnd.uniform(40, 66)
    x, y = pt(r, th)
    a = th + math.pi / 2 + rnd.uniform(-.7, .7)
    w = rnd.uniform(3.5, 8)
    D.append('M%s %sq%s %s %s %s' % (f(x), f(y), f(math.cos(a) * w / 2 + rnd.uniform(-2.5, 2.5)), f(math.sin(a) * w / 2 + rnd.uniform(-2.5, 2.5)), f(math.cos(a) * w), f(math.sin(a) * w)))
S.path(''.join(D), stroke='yel', sw=.8, sop=.45)
S.eg()


# sploty żylne
def zyla(x, y, rx, ry, rot=0):
    S.ellipse(x, y, rx, ry, fill='ven', stroke='cc', sw=.9, rot=rot)
    S.ellipse(x - rx * .08, y - ry * .08, rx * .55, ry * .52, fill='bg', fop=.45, rot=rot)


def splot(th, r, seed):
    q = random.Random(seed)
    x, y = pt(r, th)
    S.path('M%s %sC%s %s %s %s %s %s' % (f(x - 9), f(y + 2), f(x - 3), f(y - 9), f(x + 3), f(y + 9), f(x + 10), f(y - 3)),
           stroke='ven', sw=2.2, sop=.9)
    for dx, dy, rx in ((-7, -1, 4.4), (2, 3, 3.6), (6, -5, 3.0), (-1, -7, 2.4)):
        zyla(x + dx + q.uniform(-1, 1), y + dy + q.uniform(-1, 1), rx, rx * .78, q.uniform(-40, 40))


GL_TH = [ARMS[2][0], ARMS[4][0]]
SP = [(ARMS[0][0] + .52, 55, 1), (.94, 55, 2), (3.12, 55, 3), (4.16, 55, 4), (ARMS[1][0] + .5, 55, 5)]
for th, r, sd in SP:
    splot(th, r, sd)

# błona śluzowa: blaszka mięśniowa, blaszka właściwa, nabłonek
farby(dz(mm_o), 'mm', [('bg', 1), ('mix', .55), ('musc', .25)])
S.path(dz(mm_o), stroke='cc', sw=1.2)
# pęczki podłużne blaszki mięśniowej (przecięte)
D = []
for x, y in warstwa(33, 20, n=84):
    D.append('M%s %sh.1' % (f(x), f(y)))
S.path(''.join(D), stroke='bg', sw=3, sop=.75)
S.path(dz(mm_i), fill='soft', stroke='cc', sw=.9, sop=.7)
S.path(dz(ep_o), fill='bg')
farby(dz(ep_o), 'ep', [('soft4', .5)])
S.path(dz(ep_o), stroke='cc', sw=1.1)
S.path(dz(warstwa(13, 23.5)), stroke='cc', sw=.7, sop=.3, dash='2 2.4', cap='butt')
S.path(dz(lum), fill='cc', fop=.62, stroke='cc', sw=1.3)


# gruczoły przełykowe – w tkance podśluzowej; przewód uchodzi w bruździe
def gruczol(th, seed):
    q = random.Random(seed)
    gx, gy = pt(59.5, th + .02)
    mx, my = pt(44, th - .045)
    ex, ey = pt(8 + 24 * fold(th) - .5, th)
    dd = 'M%s %sQ%s %s %s %s' % (f(gx), f(gy), f(mx), f(my), f(ex), f(ey))
    S.path(dd, stroke='cc', sw=4.2)
    S.path(dd, stroke='soft2', sw=2.2)
    for dx, dy in ((0, 0), (-5, 2.5), (5, 2), (-3, -5), (3.5, -4.5), (0, 5.5)):
        x, y = gx + dx + q.uniform(-.7, .7), gy + dy + q.uniform(-.7, .7)
        S.circle(x, y, 4, fill='soft2', stroke='oth', sw=1.1)
        S.circle(x, y, 1.2, fill='oth', fop=.8)


for i, th in enumerate(GL_TH):
    gruczol(th, 20 + i)

# światło na bryle
g = S.radgrad('sw', .3, .24, .85, [(0, 'bg', .22), (.4, 'bg', .0), (.75, 'cc', .0), (1, 'cc', .13)])
S.path(dz(adv), fill=g)
S.path('M%s %sC%s %s %s %s %s %s' % (f(CX - 100), f(CY - 22), f(CX - 90), f(CY - 62), f(CX - 56), f(CY - 85), f(CX - 14), f(CY - 93)),
       stroke='bg', sw=2.6, sop=.55)

# ------------------------------------------------------------------ B. CEWA WZDŁUŻ
BX = 108
Y0, Y1 = 420, 766          # początek i koniec przełyku
HW = 34                    # pół szerokości


def yy(u):
    return Y0 + (Y1 - Y0) * u


def axis(y):
    u = (y - Y0) / (Y1 - Y0)
    return BX - 9 * max(0, u - .72) ** 2 / .078


def half(y):
    u = (y - Y0) / (Y1 - Y0)
    w = HW
    if u < .1:
        w = HW + 2.5 * (1 - u / .1)
    if u > .9:
        w = HW + 7 * ((u - .9) / .1) ** 1.6
    return w


ys = [Y0 - 4 + i * (Y1 + 8 - Y0) / 44 for i in range(45)]
L = [(axis(y) - half(y), y) for y in ys]
R = [(axis(y) + half(y), y) for y in ys]
M = [(axis(y), y) for y in ys]

# chrząstka pierścieniowata (tylna blaszka, widok od tyłu) – nad początkiem
CRI = [(BX - 31, Y0 - 30), (BX - 10, Y0 - 36), (BX + 10, Y0 - 36), (BX + 31, Y0 - 30), (BX + 36, Y0 - 14), (BX + 33, Y0 - 3),
       (BX + 18, Y0 + 3), (BX, Y0 + 5), (BX - 18, Y0 + 3), (BX - 33, Y0 - 3), (BX - 36, Y0 - 14)]
dcri = smooth(CRI, True)
organ(S, dcri, fill='bone', cien='yel', name='cri', moc=.35, kontur=1.8)
S.path('M%s %sL%s %s' % (f(BX), f(Y0 - 33), f(BX), f(Y0 - 4)), stroke='cc', sw=1, sop=.35)

# żołądek – sam początek (widok od tyłu: lewa strona ciała po lewej)
ax1 = axis(Y1)
ST = [(ax1 + 41, Y1 - 1), (ax1 + 44, Y1 + 18), (ax1 + 46, Y1 + 40)]
dst = ('M%s %s' % (f(ax1 - 40), f(Y1 - 1)) + 'C%s %s %s %s %s %s' % (f(ax1 - 46), f(Y1 - 22), f(ax1 - 74), f(Y1 - 30), f(ax1 - 86), f(Y1 - 6))
       + 'C%s %s %s %s %s %s' % (f(ax1 - 96), f(Y1 + 12), f(ax1 - 94), f(Y1 + 30), f(ax1 - 86), f(Y1 + 46))
       + 'L%s %s' % (f(ax1 + 52), f(Y1 + 46))
       + 'C%s %s %s %s %s %s' % (f(ax1 + 44), f(Y1 + 30), f(ax1 + 41), f(Y1 + 14), f(ax1 + 41), f(Y1 - 1)) + 'Z')
zg = S.lingrad('zg', 0, Y1 + 14, 0, Y1 + 46, [(0, 'bg', 1), (1, 'bg', 0)], units='userSpaceOnUse')
S.path(dst, fill='bg')
S.path(dst, fill='soft')
S.path(dst, fill=S.radgrad('zol', .35, .2, .9, [(0, 'musc', .05), (1, 'musc', .55)]))
S.path(dst, stroke='cc', sw=1.8)
S.rect(ax1 - 100, Y1 + 30, 160, 18, fill=S.lingrad('zf', 0, 0, 0, 1, [(0, 'bg', 0), (.85, 'bg', 1), (1, 'bg', 1)]))

# cała cewa
dc = polyline(L + R[::-1]) + 'Z'
S.path(dc, fill='cc', fop=.1, attrs='transform="translate(2.4 3)"')
S.path(dc, fill='bg')
S.add('<g %s>' % S.clip('cewa', dc))
S.rect(10, Y0 - 10, 220, Y1 - Y0 + 24, fill='soft4')
S.rect(10, Y0 - 10, 220, Y1 - Y0 + 24, fill='mix', fop=.14)
S.rect(10, Y0 - 10, 220, Y1 - Y0 + 24, fill='musc', fop=.1)
# przejścia: okrężna zmienia się wyżej niż podłużna
TC = (.245, .405)
TL = (.335, .50)


def przejscie(name, t):
    gg = S.lingrad(name, 0, yy(t[0]), 0, yy(t[1]), [(0, 'musc', 1), (1, 'musc', 0)], units='userSpaceOnUse')
    S.path('M10 %sH230V%sH10Z' % (f(Y0 - 40), f(yy(t[1]))), fill=gg, fop=.78)


def prazk(u, t):
    """czy pęczek na wysokości u jest prążkowany (losowo w strefie mieszanej)"""
    p = min(1, max(0, (t[1] - u) / (t[1] - t[0])))
    return rnd.random() < p


def qq(seg):
    a_, m_, b_ = seg[0], seg[len(seg) // 2], seg[-1]
    cx_, cy_ = 2 * m_[0] - (a_[0] + b_[0]) / 2, 2 * m_[1] - (a_[1] + b_[1]) / 2
    return 'M%s %sQ%s %s %s %s' % (f(a_[0]), f(a_[1]), f(cx_), f(cy_), f(b_[0]), f(b_[1]))


def wypisz(fib_s, fib_g, ticks):
    S.path(''.join(fib_s), stroke='musc', sw=3.1)
    S.path(''.join(ticks), stroke='cc', sw=.8, sop=.42)
    S.path(''.join(fib_g), stroke='mix', sw=2, sop=.8)


# 1) warstwa okrężna (cała cewa) – włókna śrubowate
przejscie('gr', TC)
fib_s, fib_g, ticks = [], [], []
y = Y0 - 14
while y < Y1 + 14:
    x = axis(y) - half(y) - 4 + rnd.uniform(-5, 3)
    end = axis(y) + half(y) + 3
    while x < end:
        ln = rnd.uniform(19, 31)
        W2 = half(y)

        def fy(px, y=y, W2=W2):
            t = (px - axis(y)) / W2
            return y + 8.5 * t - 6 * t * t + 2

        seg = [(x + ln * k / 4, fy(x + ln * k / 4)) for k in range(5)]
        u = (seg[2][1] - Y0) / (Y1 - Y0)
        if prazk(u, TC):
            fib_s.append(qq(seg))
            px = x + 3
            while px < x + ln - 2:
                ticks.append('M%s %sv3.4' % (f(px), f(fy(px) - 1.7)))
                px += 6
        else:
            fib_g.append(qq(seg))
        x += ln + rnd.uniform(2, 4)
    y += 6.8
wypisz(fib_s, fib_g, ticks)

# 2) warstwa podłużna: cała lewa połowa, po prawej tylko u góry (niżej zdjęta); u góry dwa pasma
ya = yy(.135)
dlong = ('M%s %sL%s %s' % (f(BX - 34), f(Y0 - 6), f(BX - 13), f(Y0 - 6))
         + 'C%s %s %s %s %s %s' % (f(BX - 12), f(Y0 + 14), f(BX - 5), f(ya - 12), f(BX), f(ya))
         + 'C%s %s %s %s %s %s' % (f(BX + 5), f(ya - 12), f(BX + 12), f(Y0 + 14), f(BX + 13), f(Y0 - 6))
         + 'L%s %sL%s %sL%s %s' % (f(BX + 34), f(Y0 - 6), f(axis(yy(.02)) + half(yy(.02))), f(yy(.02)), f(axis(yy(.17)) + half(yy(.17))), f(yy(.17)))
         + 'C%s %s %s %s %s %s' % (f(BX + 24), f(yy(.20)), f(BX + 4), f(yy(.175)), f(BX + 1), f(yy(.245))))
for y in ys:
    if y > yy(.245):
        dlong += 'L%s %s' % (f(axis(y) + 1), f(y))
for y in ys[::-1]:
    dlong += 'L%s %s' % (f(axis(y) - half(y)), f(y))
dlong += 'Z'
S.eg()
# górny odcinek okrężnej i pasma poza obrysem cewy
S.path(dlong, fill='cc', fop=.13, attrs='transform="translate(2.6 2.6)"')
S.add('<g %s>' % S.clip('dl', dlong))
S.rect(10, Y0 - 10, 220, Y1 - Y0 + 24, fill='soft4')
S.rect(10, Y0 - 10, 220, Y1 - Y0 + 24, fill='mix', fop=.14)
S.rect(10, Y0 - 10, 220, Y1 - Y0 + 24, fill='musc', fop=.1)
przejscie('gl', TL)
fib_s, fib_g, ticks = [], [], []
for c in range(16):
    off = -1 + (c + .5) / 8.0        # -1..1 względem osi
    y = Y0 - 14 + rnd.uniform(0, 8)
    while y < Y1 + 10:
        ln = rnd.uniform(18, 32)
        u = (y + ln / 2 - Y0) / (Y1 - Y0)
        if off > 0 and y > yy(.25):
            break

        def fx(py, ln=ln):
            x = axis(py) + off * half(py) * .99
            # u góry włókna zbiegają się w dwa pasma
            if py < yy(.14):
                k = ((yy(.14) - py) / (yy(.14) - Y0 + 6)) ** 1.3
                s_ = 1 if off > 0 else -1
                x = x * (1 - k) + (BX + s_ * (13.5 + abs(off) * 20)) * k
            return x

        seg = [(fx(y + ln * k / 4) + rnd.uniform(-.3, .3), y + ln * k / 4) for k in range(5)]
        if prazk(u, TL):
            fib_s.append(qq(seg))
            k = y + 3
            while k < y + ln - 2:
                ticks.append('M%s %sh3.4' % (f(fx(k) - 1.7), f(k)))
                k += 6
        else:
            fib_g.append(qq(seg))
        y += ln + rnd.uniform(2, 4.5)
wypisz(fib_s, fib_g, ticks)
S.eg()
S.path(dlong, stroke='cc', sw=1.6)
# walcowatość
gw = S.lingrad('walec', BX - HW, 0, BX + HW, 0, [(0, 'cc', .2), (.16, 'bg', .25), (.3, 'bg', .32), (.55, 'bg', 0), (.8, 'cc', .06), (1, 'cc', .3)], units='userSpaceOnUse')
S.add('<g clip-path="url(#przelyk-sciana-cewa)">')
S.rect(10, Y0 - 10, 220, Y1 - Y0 + 24, fill=gw)
S.eg()
S.path(polyline(L), stroke='cc', sw=2)
S.path(polyline(R), stroke='cc', sw=2)
S.path('M%s %sL%s %s' % (f(L[-1][0]), f(L[-1][1]), f(R[-1][0]), f(R[-1][1])), stroke='cc', sw=1.1, dash='3 3', cap='butt')

# przekrój cewy u góry (odcięte gardło) – widać światło
S.ellipse(BX, Y0 - 4, HW + 2.5, 8.5, fill='musc', stroke='cc', sw=1.8)
S.ellipse(BX, Y0 - 4, HW - 7, 5.4, fill='soft3', stroke='cc', sw=.9)
S.ellipse(BX, Y0 - 4, HW - 14, 3.2, fill='soft', stroke='cc', sw=.9)
S.path('M%s %sq7 -2.4 14 0q-7 2.4 -14 0Z' % (f(BX - 7), f(Y0 - 4)), fill='cc', fop=.6)


# dwa pasma warstwy podłużnej do chrząstki pierścieniowatej (ciągłe z warstwą podłużną)
def pasmo(side, name):
    s_ = side
    def q(x, y):
        return '%s %s' % (f(BX + s_ * x), f(y))
    zew = 'M%sC%s %s %sL%s' % (q(34.6, Y0 + 16), q(35.5, Y0), q(33, Y0 - 14), q(30, Y0 - 24), q(17, Y0 - 24))
    wew = 'C%s %s %s' % (q(16, Y0 - 14), q(11, Y0 - 5), q(11.6, Y0 + 9))
    d = zew + wew + 'Z'
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.92)
    for k in (18, 24, 29.5):
        S.path('M%sQ%s %s' % (q(k, Y0 + 14), q(k + .5, Y0 - 6), q(k - 2.5, Y0 - 22)), stroke='cc', sw=.9, sop=.45)
    S.path('M%sC%s %s %s' % (q(34.6, Y0 + 16), q(35.5, Y0), q(33, Y0 - 14), q(30, Y0 - 24)), stroke='cc', sw=1.8)
    S.path('M%sL%s' % (q(30, Y0 - 24), q(17, Y0 - 24)) + wew, stroke='cc', sw=1.5)


pasmo(-1, 'pl')
pasmo(1, 'pr')

if not BEZ_NAPISOW:
    # ---------------- napisy A
    S.text(10, 20, 'Przekrój poprzeczny', size=14, weight=700)
    S.text(10, 35, 'w dolnej połowie przełyku', size=11.5, weight=500, op=.8)
    X = 250

    def lab(y, name, sub, tgt, ex=None):
        S.label(X, y, name, sub)
        S.leader([(X - 4, y - 4.3), (ex or X - 13, y - 4.3), tgt])

    lab(60, 'błona zewnętrzna', 'tkanka łączna', pt(108, -.93), 237)
    lab(97, 'warstwa podłużna', 'zewnętrzna', pt(97, -.66), 236)
    lab(134, 'warstwa okrężna', 'wewnętrzna', pt(78, -.36), 234)
    lab(171, 'tkanka podśluzowa', 'gruba, luźna', pt(62, -.37), 226)
    lab(208, 'nabłonek', 'fałdy podłużne', pt(14, -.1), 236)
    lab(241, 'gruczoł przełykowy', None, (pt(59.5, ARMS[2][0])[0] + 3, pt(59.5, ARMS[2][0])[1] + 1), 232)
    lab(276, 'sploty żylne', None, (pt(55, .94)[0] + 2, pt(55, .94)[1] + 2), 232)
    lab(300, 'blaszka mięśniowa', 'błony śluzowej', pt(52, 1.50), 228)

    # ---------------- napisy B
    S.path('M10 324H370', stroke='cc', sw=1, sop=.25)
    S.text(10, 345, 'Mięśniówka wzdłuż przełyku', size=14, weight=700)
    S.text(10, 361, 'widok od tyłu; po prawej niżej zdjęta warstwa podłużna', size=11.5, weight=500, op=.8)

    # przedziały po prawej
    def klamra(u0, u1):
        S.path(bracket_v(174, yy(u0) + 2, yy(u1) - 2, side='right'), stroke='cc', sw=1.3, sop=.75)

    for u in (.25, .5):
        S.path('M%s %sH%s' % (f(axis(yy(u)) - HW - 6), f(yy(u)), f(176)), stroke='cc', sw=1.2 if u == .5 else .9, sop=.75 if u == .5 else .5, dash='4 3', cap='butt')
    klamra(.03, .25)
    klamra(.25, .5)
    klamra(.5, 1.0)
    X = 184
    S.label(X, yy(.11), 'górna ćwierć', ['tylko prążkowana', '(jak w gardle)'])
    S.label(X, yy(.33), 'druga ćwierć', ['prążkowaną stopniowo', 'zastępuje gładka;', 'w okrężnej wcześniej'])
    S.label(X, yy(.5) + 17, 'od rozdwojenia tchawicy', None, size=11.5)
    S.label(X, yy(.61), 'dolna połowa', ['tylko gładka'])
    S.label(X, yy(.72), 'skurcze', ['u góry szybkie,', 'u dołu powolne'])
    # legenda barw
    S.rect(X, yy(.815), 13, 13, rx=3, fill='musc', stroke='cc', sw=1)
    S.text(X + 19, yy(.815) + 11, 'mięsień prążkowany', size=11.5, weight=500)
    S.rect(X, yy(.815) + 19, 13, 13, rx=3, fill='soft4', stroke='cc', sw=1)
    S.rect(X, yy(.815) + 19, 13, 13, rx=3, fill='mix', fop=.45)
    S.text(X + 19, yy(.815) + 30, 'mięsień gładki', size=11.5, weight=500)

    # lewa kolumna
    S.label(8, Y0 - 34, ['chrząstka', 'pierście-', 'niowata'], None)
    S.leader([(70, Y0 - 30), (BX - 8, Y0 - 30)])
    S.label(8, yy(.13), ['dwa', 'pasma'], ['warstwy', 'podłużnej'])
    S.leader([(46, yy(.13) - 4), (BX - 23, yy(.03))])
    S.label(8, yy(.62), ['warstwa', 'podłużna'], None)
    S.leader([(36, yy(.62) + 20), (44, yy(.685)), (BX - 20, yy(.70))])
    S.text(X, yy(.97), ['warstwa okrężna', 'śrubowata'], size=12.5, weight=650)
    S.leader([(X - 4, yy(.97) - 4), (axis(yy(.91)) + 20, yy(.91))])
    S.text(axis(Y1) + 24, Y1 + 30, 'żołądek', size=12.5, anchor='middle')

sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/src')
import re
from _P1_wspolne import krotka

S.body = [re.sub(r' d="([^"]*)"', lambda m: ' d="%s"' % krotka(m.group(1)), b) for b in S.body]
S.defs = [re.sub(r' d="([^"]*)"', lambda m: ' d="%s"' % krotka(m.group(1)), b) for b in S.defs]
zapisz(S)
