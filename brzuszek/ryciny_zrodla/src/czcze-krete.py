# Rycina czcze-krete: porównanie jelita czczego i krętego (odcinki z krezką, otwarte okienkiem; kosmki; położenie pętli).
import math, random
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K7_stare import *
import o3lib as L
from shapely import affinity
from o3lib import V, P, Polygon, LineString, Point, box, unary_union, geom_d, path, circle, text, leader, NAME, NOTE, HALO, f

FID = 'czcze-krete'
NT = 'font-size:11.5px;font-weight:500;opacity:.8'
NM = NAME
K_ = 0.3          # spłaszczenie elips (widok lekko z góry)
random.seed(4)

A = dict(name='czcze', xc=71, r=36, w=7.0, mop=.64, folds=10.5, fh=5.2, fade=False, mes='L', vess=11)
B = dict(name='kręte', xc=312, r=24, w=4.4, mop=.30, folds=25, fh=2.6, fade=True, mes='R', vess=4)
YT, YB = 98, 372             # górny przekrój, dolne cięcie
YW0, YW1 = 134, 352          # okienko w ścianie przedniej
GX = 197                     # środek kolumny opisów

defs = ''
out = []


def ell_pts(xc, yc, rx, ry, a0=0, a1=2 * math.pi, n=72):
    return [(xc + rx * math.cos(a0 + (a1 - a0) * i / n), yc + ry * math.sin(a0 + (a1 - a0) * i / n)) for i in range(n + 1)]


def front_arc(xc, y, r, xa, xb, n=40, sign=1):
    """łuk przedniej (sign=1) lub tylnej (sign=-1) połowy obwodu na wysokości y, dla x w [xa, xb]."""
    pts = []
    for i in range(n + 1):
        x = xa + (xb - xa) * i / n
        u = max(-1, min(1, (x - xc) / r))
        pts.append((x, y + sign * K_ * r * math.sqrt(max(0, 1 - u * u))))
    return pts


W_ = Wstawka(FID, 596, '')


def gut(G):
    """Odcinek jelita: lekko wygięty (wypukły po stronie brzegu wolnego), okno w ścianie przedniej, krezka z naczyniami."""
    xc, r, w = G['xc'], G['r'], G['w']
    A_ = G is A
    gid = 'a' if A_ else 'b'
    sd = -1 if G['mes'] == 'L' else 1                 # strona krezki
    rnd = random.Random(12 if A_ else 7)
    s = W_
    ug = lambda y: -sd * 4.2 * math.sin(math.pi * min(1, max(0, (y - YT) / (YB - YT))))       # wygięcie osi
    nl = lambda y, f0: .9 * math.sin(y / 11.5 + f0) + .7 * math.sin(y / 6.3 + 2 * f0)           # nierówny brzeg
    wp = lambda pts: [(x + ug(y), y) for x, y in pts]
    ys = [YT + (YB - YT) * i / 40 for i in range(41)]
    ram = [min(1, (y - YT) / 14) for y in ys]
    lb = [(xc - r + ug(y) + nl(y, 1.1) * k, y) for y, k in zip(ys, ram)]
    pb = [(xc + r + ug(y) + nl(y, 4.0) * k, y) for y, k in zip(ys, ram)]
    zk = lb if sd < 0 else pb                         # brzeg krezkowy
    # ---- krezka: jeden kształt dla wypełnienia i brzegu
    wd = 27 if A_ else 31
    zew = []
    for i in range(23):
        q = i / 22
        yy = YT + 30 + (YB - 26 - (YT + 30)) * q
        zew.append((xc + sd * (r + wd + 2.4 * math.sin(i * 1.15 + .6) + 1.2 * math.sin(i * 2.3)), yy))
    g0, g1 = zk[1], zk[-2]
    brzeg = K.cr_pts([g0, (xc + sd * (r + wd * .45), YT + 15), (xc + sd * (r + wd * .85), YT + 21)] + zew +
                     [(xc + sd * (r + wd * .85), YB - 16), (xc + sd * (r + wd * .45), YB - 9), g1], 8)
    mes = Polygon(brzeg + zk[1:-1][::-1]).buffer(0)
    dm = K.geom_d(mes, .15)
    s.path(dm, fill='bg')
    s.path(dm, fill=s.lingrad(gid + 'mes', xc + sd * r, 0, xc + sd * (r + wd), 0, [(0, 'soft3', 1), (1, 'soft3', .6)], 'userSpaceOnUse'))
    s.add('<g %s>' % s.clip(gid + 'mc', dm))
    K.miekka_linia(s, K.smooth(zk[::3]), 'yel', 8, 3, .3, n=5)
    # delikatne sfałdowanie krezki
    for y0 in ((152, 206, 326) if A_ else (150, 214, 330)):
        K.pasmo(s, [(xc + sd * (r + wd + 2), y0), (xc + sd * (r + wd * .5), y0 + 5), (xc + sd * (r + 3), y0 + 9)], 6, 'yel', .2, 1.6)
    s.eg()
    for y0, dy in ((132, 8), (180, 7), (232, 5), (346, -4)) if A_ else ((140, 8), (196, 7), (346, -4)):      # naczynia dochodzące do jelita
        xo, xi = xc + sd * (r + wd - 1), xc + sd * (r - 1) + ug(y0 + dy)
        for kol, dd, ww in (('ven', 3.4, 2.1), ('art', 0, 1.9)):
            K.rurka(s, [(xo, y0 + dd), ((xo + xi) / 2, y0 + dy * .35 + dd), (xi, y0 + dy + dd)], ww, ww * .8, kolor=kol, obrys=1.1, swiatlo=0, gesto=12, tol=.06)
    s.path(K.smooth(brzeg[::3] + [brzeg[-1]]), stroke='teal', sw=1.6)
    # ---- trzon
    bot = [(x + ug(YB), y + 1.6 * math.sin((x - xc) / r * 7)) for x, y in front_arc(xc, YB, r, xc - r, xc + r)]
    cialo = Polygon(K.cr_pts(lb[::2], 4) + bot + K.cr_pts(pb[::2], 4)[::-1]).buffer(0)

    def prazki():
        kk = []
        for k in range(24 if A_ else 20):           # delikatna mięśniówka podłużna
            x = xc - r + 3 + rnd.random() * (2 * r - 6)
            y = rnd.choice((rnd.uniform(YT + 14, YW0 - 6), rnd.uniform(YT + 14, YW0 - 6), rnd.uniform(YW1 + 12, YB)))
            kk.append('M%s %sl%s %s' % (f(x + ug(y)), f(y), f(rnd.uniform(-.6, .6)), f(rnd.uniform(6, 13))))
        s.path(''.join(kk), stroke='musc', sw=1, sop=.35)
    K.bryla(s, K.geom_d(cialo, .1), gid + 'c', baza=(('soft', 1), ('musc', .26 if A_ else .12)), cien='musc', moc=.6, sk=.75 if A_ else .55, kontur=0, rzut=.16, warstwy=prazki)
    s.path(K.smooth(lb[::2]), stroke='cc', sw=2)
    s.path(K.smooth(pb[::2]), stroke='cc', sw=2)
    s.path(L.dpath(bot), stroke='cc', sw=1.3, sop=.6)
    # ---- okno: przecięta ściana (grubość mięśniówki) i wnętrze
    a = r * .72
    kra = lambda y0, sg=1: [(x, y) for x, y in front_arc(xc, y0, r, xc - a, xc + a, n=16)]
    top, bt = kra(YW0), kra(YW1)
    win = Polygon(wp(top) + [(xc + a + ug(y) + .5 * math.sin(y / 9), y) for y in range(YW0 + 14, YW1, 8)] + wp(bt[::-1]) +
                  [(xc - a + ug(y) + .5 * math.sin(y / 8 + 1), y) for y in range(YW1 - 2, YW0 + 8, -8)]).buffer(-3).buffer(3)
    gr = w * .62
    s.path(K.gladki(win.buffer(gr), 9), fill='cc', fop=.12, attrs='transform="translate(1 1.6)"')
    s.path(K.gladki(win.buffer(gr), 9), fill='bg')
    s.path(K.gladki(win.buffer(gr), 9), fill='musc', fop=.95 if A_ else .82, stroke='cc', sw=1.2)
    s.path(K.gladki(win.buffer(gr * .45), 6), stroke='bg', sw=.8, sop=.5)
    uw = K.uzyj(s, gid + 'w', K.gladki(win, 9))
    uw(fill='bg')
    uw(fill='musc', fop=G['mop'])
    s.add('<g %s>' % uw.clip)
    rin = r - w

    def fald(y0, u0, u1, h, op=1.0, sk=0, rozw=None):
        """fałd okrężny: u0..u1 – zakres (−1…1) szerokości okna, h – wysokość, sk – skos, rozw – 'P'/'L' rozdwojony koniec"""
        n = 22
        C = []
        for i in range(n + 1):
            u_ = u0 + (u1 - u0) * i / n
            x = xc + u_ * (a + 3)
            v = max(-1, min(1, (x - xc) / rin))
            y = y0 - K_ * rin * math.sqrt(max(0, 1 - v * v)) + sk * u_ + .9 * math.sin(i * .3 + y0)
            C.append((x + ug(y), y))
        kon = [u0 <= -1 or rozw == 'L', u1 >= 1 or rozw == 'P']
        i0, i1 = (6, n) if rozw == 'L' else (0, n - 6) if rozw == 'P' else (0, n)

        def gr_(i):
            q = i / n
            lk = 1 if kon[0] else math.sin(min(1, q / .3) * math.pi / 2) ** .8
            pk = 1 if kon[1] else math.sin(min(1, (1 - q) / .3) * math.pi / 2) ** .8
            return max(.24, min(lk, pk)) * h * (1 + .13 * math.sin(i * .42 + y0))
        P_ = Polygon([(x, y - gr_(i) * .5) for i, (x, y) in enumerate(C) if i0 <= i <= i1] + [(x, y + gr_(i) * .5) for i, (x, y) in enumerate(C) if i0 <= i <= i1][::-1]).buffer(0)
        if rozw:
            e = C[i1 - 1] if rozw == 'P' else C[i0 + 1]
            z = 1 if rozw == 'P' else -1
            for dy in (-h * .85, h * .95):
                q = [e, (e[0] + z * 5, e[1] + dy * .4), (e[0] + z * 10, e[1] + dy * .8 + .4), (e[0] + z * 15, e[1] + dy * .95 + 1.6)]
                P_ = P_.union(K.tasma_(q, h * .7, 2.4))
        return P_, op, C

    F = []
    if A_:
        dane = [(158, -1.1, 1.1, 7, 0, None), (172, -1.1, .42, 7.4, 1.5, 'P'), (174, .62, 1.1, 5, -1, None), (187, -1.1, 1.1, 7.2, -1, None), (201, -.5, 1.1, 6.8, 1, 'L'), (201, -1.1, -.72, 5.4, 0, None),
                (215, -1.1, 1.1, 7.6, 1, None), (229, -1.1, .15, 6.8, -2, None), (228, .3, 1.1, 6.4, 2, None), (243, -1.1, 1.1, 7.2, 0, None), (257, -1.1, .55, 7.2, 1.5, 'P'), (271, -.2, 1.1, 6.6, 0, 'L'),
                (272, -1.1, -.45, 5.8, 1, None), (285, -1.1, 1.1, 7.4, -1.5, None), (299, -1.1, .3, 7, 1, None), (300, .5, 1.1, 5.6, 0, None), (313, -1.1, 1.1, 7.4, 1, None), (328, -.62, 1.1, 6.8, 1.5, 'L'),
                (343, -1.1, 1.1, 7, 0, None), (357, -1.1, .4, 6.8, 0, None)]
        lacz = [((-.35, 187), (.05, 172)), ((.55, 243), (.2, 257)), ((-.1, 299), (.32, 313)), ((.6, 201), (.25, 187))]
    else:
        dane = [(160, -1.1, 1.1, 4.4, 0, None), (190, -1.1, .3, 3.8, 1, None), (222, -.1, 1.1, 3.2, -1, None)]
        lacz = []
    opB = {160: .95, 190: .75, 222: .5}
    for y0, u0, u1, h, sk, ro in dane:
        F.append((y0,) + fald(y0, u0, u1, h, 1 if A_ else opB[y0], sk, ro))
    pol = [(q[0], q[1], q[2]) for q in F]
    if lacz:
        for (ua, ya), (ub, yb) in lacz:                # łączniki między sąsiednimi fałdami
            pt = lambda u_, y_: ((lambda x: (x + ug(y_), y_ - K_ * rin * math.sqrt(max(0, 1 - ((x - xc) / rin) ** 2))))(xc + u_ * (a + 3)))
            p0, p1 = pt(ua, ya), pt(ub, yb)
            pol.append((ya, K.tasma_([p0, ((p0[0] + p1[0]) / 2 + 2, (p0[1] + p1[1]) / 2), p1], 5, 4.6), 1))
    if A_:
        ca = unary_union([q[1] for q in pol]).buffer(1.2).buffer(-2.2).buffer(1)
        gry = [(ca, 1)]
    else:
        gry = [(q[1], q[2]) for q in pol]
    for k_, (g, op) in enumerate(gry):
        uf = K.uzyj(s, gid + 'f%d' % k_, K.gladki(g, 3.8))
        uf(fill='cc', fop=round(.3 * op, 2), attrs='transform="translate(.6 %s)"' % (3 if A_ else 1.6))
        uf(fill='bg', fop=round(op, 2))
        uf(fill='musc', fop=round((.8 if A_ else .42) * op, 2))
        uf(stroke='cc', sw=.8, sop=round(.3 * op, 2))
        if A_:          # światło na grzbietach fałdów
            s.add('<g %s>' % uf.clip)
            uf(stroke='bg', sw=1.7, sop=.55, attrs='transform="translate(.3 1.1)"')
            uf(stroke='cc', sw=2.4, sop=.13, attrs='transform="translate(-.2 -1.3)"')
            uf(stroke='musc', sw=3, sop=.45, attrs='transform="translate(-.2 -1.6)"')
            s.eg()
    if not A_:
        for q in F:
            s.path(K.otw([(x, y - 1) for x, y in q[3][2:-2:2]], n=4), stroke='bg', sw=1, sop=round(.8 * q[2], 2))
    # ---- naczynka śluzówki: od brzegu krezkowego w poprzek jelita
    D1, D2 = [], []
    for y0 in ((166, 194, 222, 250, 279, 307, 335) if A_ else (174, 240, 292)):
        L_ = rnd.uniform(.72, .95) if A_ else rnd.uniform(.5, .62)
        pts = []
        for i in range(9):
            q = i / 8
            u_ = sd * (1.02 - 2 * L_ * q)
            x = xc + u_ * a
            y = y0 - K_ * rin * math.sqrt(max(0, 1 - min(1, abs((x - xc) / rin)) ** 2)) + rnd.uniform(-1, 1)
            pts.append((x + ug(y), y))
        D1.append(K.smooth(pts))
        for k, kk in (((2, 1), (4, -1), (5, 1), (6, -1)) if A_ else ((3, 1), (5, -1))):
            x, y = pts[k]
            l = rnd.uniform(6, 9.5)
            D2.append(K.smooth([(x, y), (x - sd * l * .3, y + kk * .8), (x - sd * l * .7, y + kk * 3), (x - sd * l * 1.05, y + kk * (3.6 + rnd.random()))]))
    s.path(''.join(D1), stroke='art', sw=1.3 if A_ else 1.1, sop=.8 if A_ else .55)
    s.path(''.join(D2), stroke='art', sw=.9, sop=.75 if A_ else .45)
    # ---- wklęsłość wnętrza
    K.miekka_linia(s, uw.h, 'cc', 10 if A_ else 7, 3, .34 if A_ else .2, '1.2 2', n=5)

    def grudka(x, y, q=2.7):
        s.circle(x + .7, y + 1.2, q, fill='cc', fop=.3)
        s.circle(x, y, q, fill='soft3', stroke='cc', sw=.7, sop=.45)
        s.circle(x + q * .2, y + q * .3, q * .72, fill='yel', fop=.16)
        s.circle(x - q * .3, y - q * .35, q * .34, fill='bg', fop=.9)
    if A_:
        nod = [(xc + u_ * a + ug(y), y) for u_, y in ((-.5, 163.6), (.52, 193), (-.05, 220.4), (.6, 262.6), (-.6, 292), (.42, 322))]
    else:
        nod = [(xc + u_ * a + ug(y), y) for u_, y in ((.3, 172), (-.4, 207), (.42, 262), (.1, 246), (.5, 318))]
    for q in nod:
        grudka(*q)
    peyer = None
    if not A_:
        px, py = xc - a * .42 + ug(306), 305
        peyer = (px, py)
        pe = P(L.smooth([(px, py - 31), (px + 6.2, py - 18), (px + 7.2, py + 6), (px + 5, py + 25), (px, py + 32), (px - 5, py + 25), (px - 6.6, py + 6), (px - 6, py - 16)], n=6))
        s.path(K.geom_d(pe, .1), fill='cc', fop=.18, attrs='transform="translate(.8 1.4)"')
        s.path(K.geom_d(pe, .1), fill='soft3', stroke='cc', sw=1, sop=.55)
        qq = []
        t_ = 0
        while len(qq) < 24 and t_ < 3000:
            t_ += 1
            x, y = px + rnd.uniform(-7, 7), py + rnd.uniform(-31, 31)
            if pe.buffer(-2.2).contains(Point(x, y)) and all((x - m) ** 2 + (y - n) ** 2 > 4.1 ** 2 for m, n in qq):
                qq.append((x, y))
        s.path(''.join('M%s %sh0' % (f(x + .5), f(y + .8)) for x, y in qq), stroke='yel', sw=3.6, sop=.5)
        s.path(''.join('M%s %sh0' % (f(x), f(y)) for x, y in qq), stroke='bone', sw=3)
        s.path(''.join('M%s %sh0' % (f(x - .5), f(y - .6)) for x, y in qq), stroke='bg', sw=1.1)
    s.eg()
    uw(stroke='cc', sw=1.3)

    # ---- przekrój u góry: ściana, błona śluzowa z fałdami, światło
    s.path(L.dpath(ell_pts(xc, YT, r, K_ * r), True), fill='bg')
    s.path(L.dpath(ell_pts(xc, YT, r, K_ * r), True), fill='musc', stroke='cc', sw=2, fop=.95 if A_ else .82)
    s.path(L.dpath(ell_pts(xc, YT, r - w * .38, K_ * (r - w * .38)), True), stroke='bg', sw=.8, sop=.5)
    mrx, mry = r - w, K_ * (r - w)
    s.path(L.dpath(ell_pts(xc, YT, mrx, mry), True), fill='soft', stroke='cc', sw=.8, sop=.5)
    s.path(L.dpath(ell_pts(xc, YT, mrx, mry), True), fill='musc', fop=min(1, G['mop'] + .1))
    nlob = 13 if A_ else 7
    depth = 4.4 if A_ else 1.8
    lum = []
    for i in range(160):
        tt = 2 * math.pi * i / 160
        rr_x = mrx - 2.2 - depth * (.75 + .35 * math.sin(3 * tt + 1)) * max(0, math.cos(nlob * tt + .5 * math.sin(2 * tt))) ** 2
        lum.append((xc + rr_x * math.cos(tt), YT + K_ * rr_x * math.sin(tt)))
    s.path(L.dpath(lum, True), fill='cc', fop=.66)
    return [s.tekst()], '', dict(win=win, a=a, peyer=peyer, nod=nod, ug=ug)


sA, dA, iA = gut(A)
sB, dB, iB = gut(B)
defs += dA + dB
out += sA + sB


# ---------- nagłówek: udział w jelicie krezkowym ----------
def hdr():
    s = []
    x0, x1, y0, hh = 12, 368, 30, 11
    xm = x0 + (x1 - x0) * 2 / 5
    g = ('<linearGradient id="%s-bar" x1="%s" y1="0" x2="%s" y2="0" gradientUnits="userSpaceOnUse">'
         '<stop offset="0" style="stop-color:var(--fig-musc,#c9705f);stop-opacity:.75"/>'
         '<stop offset=".34" style="stop-color:var(--fig-musc,#c9705f);stop-opacity:.72"/>'
         '<stop offset=".46" style="stop-color:var(--fig-musc,#c9705f);stop-opacity:.30"/>'
         '<stop offset="1" style="stop-color:var(--fig-musc,#c9705f);stop-opacity:.24"/></linearGradient>') % (FID, x0, x1)
    s.append('<rect x="%s" y="%s" width="%s" height="%s" rx="5.5" style="fill:var(--fig-bg,#fdfbf2)"/>' % (x0, y0, x1 - x0, hh))
    s.append('<rect x="%s" y="%s" width="%s" height="%s" rx="5.5" style="fill:url(#%s-bar);stroke:currentColor;stroke-width:1.2"/>' % (
        x0, y0, x1 - x0, hh, FID))
    s.append(text(x0, 22, [('jelito czcze', 'font-size:14px;font-weight:700')], style=NM))
    s.append(text(x1, 22, [('jelito kręte', 'font-size:14px;font-weight:700')], anchor='end', style=NM))
    s.append(text(x0, 56, [('górne 2/5', NT)], style=NM))
    s.append(text(x1, 56, [('dolne 3/5', NT)], anchor='end', style=NM))
    s.append(path('M%s %sL%s %s' % (f(xm), f(y0 - 4), f(xm), f(y0 + hh + 4)), stroke='cc', sw=1, op=.6,
                  extra='stroke-dasharray:2 2'))
    s.append(text(xm, 56, [('bez ostrej granicy', NT)], anchor='middle', style=NM))
    s.append(text(GX + 14, 22, [('jelito krezkowe', NT)], anchor='middle', style=NM))
    return s, g


sh_, gh_ = hdr()
defs += gh_
out += sh_


# ---------- opisy w kolumnie środkowej ----------
LXL, LXR = 117, 279      # wewnętrzne krawędzie tekstów lewych / prawych


def row(y, name, lv, rv, ltarget=None, rtarget=None):
    s = []
    s.append(text(GX, y, [(name, 'font-weight:700')], anchor='middle', style=NM))
    s.append(text(LXL, y + 15, [(t, NT) for t in lv], style=NM, lh=13.5))
    s.append(text(LXR, y + 15, [(t, NT) for t in rv], anchor='end', style=NM, lh=13.5))
    if ltarget:
        s.append(leader([(LXL - 3, y + 11)] + ltarget, sw=1.05))
    if rtarget:
        s.append(leader([(LXR + 3, y + 11)] + rtarget, sw=1.05))
    return s


rows = []
rows += row(82, 'światło', ['szersze'], ['węższe'], [(A['xc'] + 8, YT)], [(B['xc'] + 4, YT)])
rows += row(122, 'błona mięśniowa', ['grubsza'], ['nieco słabsza'],
            [(A['xc'] + A['r'] - 3, YT + 8.5)], [(B['xc'] + B['r'] - 7, YT + 6)])
rows += row(178, 'fałdy okrężne', ['liczne', 'i wysokie'], ['rzadsze, niższe;', 'niżej zanikają'],
            [(A['xc'] + 19, 177.6)], [(B['xc'] + 2, 153.8)])
rows += row(244, 'błona śluzowa', ['czerwieńsza,', 'silniej', 'unaczyniona'], ['bledsza,', 'słabiej', 'unaczyniona'],
            [(A['xc'] + 22, 247)], [(B['xc'] - 13, 250)])
rows += row(314, 'grudki limfatyczne', ['samotne', '(ziarno prosa)'], ['także skupione,', 'naprzeciw krezki'],
            [iA['nod'][-1]], [(iB['peyer'][0] + 3, iB['peyer'][1] + 6)])


# ---------- kosmki – „lupa” ----------
MY, MR = 426, 29


def lupa(G, I, src):
    s = []
    xc = G['xc']
    cx, cy = xc, MY
    sx, sy = src
    rs = 5.5
    # stożek powiększenia
    for sg in (-1, 1):
        s.append(path('M%s %sL%s %s' % (f(sx + sg * rs), f(sy)), stroke='cc', sw=1, op=.45) if False else '')
    s.append(path('M%s %sL%s %sM%s %sL%s %s' % (f(sx - rs), f(sy + 1), f(cx - MR * .96), f(cy - 8),
                                                f(sx + rs), f(sy + 1), f(cx + MR * .96), f(cy - 8)),
                  stroke='cc', sw=1, op=.5, extra='stroke-dasharray:3 2'))
    s.append(circle(sx, sy, rs, fill='none', stroke='cc', sw=1.3))
    disk = Point(cx, cy).buffer(MR, 64)
    s.append(path(geom_d(disk), fill='bg'))
    s.append(path(geom_d(disk), fill='musc', op=.08))
    base_y = cy + 13
    base = box(cx - MR - 2, base_y, cx + MR + 2, cy + MR + 2)
    if G is A:
        wv, hv, sp = 8.6, 27, 9.6
    else:
        wv, hv, sp = 4.4, 27, 13.5
    vil = []
    x = cx - MR - sp / 2 + (0 if G is A else 3)
    while x < cx + MR + sp:
        top = base_y - hv
        if G is A:
            pts = [(x - wv / 2, base_y + 2), (x - wv / 2, top + 9), (x - wv * .35, top + 2.5), (x, top),
                   (x + wv * .35, top + 2.5), (x + wv / 2, top + 9), (x + wv / 2, base_y + 2)]
        else:
            pts = [(x - wv / 2 - .6, base_y + 2), (x - wv / 2, top + 6), (x - wv * .42, top + 2), (x, top),
                   (x + wv * .42, top + 2), (x + wv / 2, top + 6), (x + wv / 2 + .6, base_y + 2)]
        vil.append(P(L.smooth(pts, closed=False, n=5) + [(x, base_y + 4)]))
        x += sp
    muc = unary_union([base] + vil).intersection(disk)
    s.append(path(geom_d(muc), fill='musc', op=min(1, G['mop'] + .22)))
    for v in vil:
        vv = v.intersection(disk)
        if not vv.is_empty:
            s.append(path(geom_d(vv.intersection(box(0, 0, 400, base_y + 1))), stroke='cc', sw=.8, op=.45))
    # połysk kosmków
    for v in vil:
        b_ = v.bounds
        xm = (b_[0] + b_[2]) / 2 - (1.3 if G is A else .6)
        ln = LineString([(xm, b_[1] + 4), (xm, base_y - 2)]).intersection(disk)
        if not ln.is_empty:
            s.append(path(geom_d(ln, 0), stroke='bg', sw=1.4 if G is A else .9, op=.45))
    s.append(path(geom_d(disk), stroke='cc', sw=2.2))
    return s


out += lupa(A, iA, (A['xc'] + 8, 338))
out += lupa(B, iB, (B['xc'] + 8, 338))
rows += row(404, 'kosmki', ['szerokie, liczne,', 'wysokie do 1 mm'], ['wysmukłe,', 'mniej liczne'])


# ---------- położenie pętli – piktogramy ----------
PY0 = 482


def picto(G):
    s = []
    xc = G['xc']
    w, h = 70, 72
    x0, x1 = xc - w / 2, xc + w / 2
    y0 = PY0
    # obrys jamy brzusznej z miednicą (schemat)
    cav = P(L.smooth([(x0 + 5, y0 + 5), (xc, y0), (x1 - 5, y0 + 5), (x1, y0 + 22), (x1 - 1, y0 + 38), (x1 - 6, y0 + 48),
                      (xc + 20, y0 + 56), (xc + 16, y0 + 66), (xc, y0 + h), (xc - 16, y0 + 66), (xc - 20, y0 + 56),
                      (x0 + 6, y0 + 48), (x0 + 1, y0 + 38), (x0, y0 + 22)], n=8))
    s.append(path(geom_d(cav), fill='bg'))
    s.append(path(geom_d(cav), fill='cc', op=.045))
    # wchód miednicy – łuk
    s.append(path(L.cr_d([(xc - 21, y0 + 55), (xc, y0 + 60), (xc + 21, y0 + 55)], closed=False), stroke='cc', sw=1, op=.35,
                  extra='stroke-dasharray:3 2'))
    # strefa pętli
    if G is A:   # lewa strona ciała (prawa rysunku) i górna część okolicy pępkowej
        z = P(L.smooth([(xc - 13, y0 + 20), (xc + 4, y0 + 15.5), (x1 - 14, y0 + 17), (x1 - 13, y0 + 32), (x1 - 15, y0 + 45),
                        (xc + 8, y0 + 46), (xc - 4, y0 + 38), (xc - 14, y0 + 29)], n=8))
    else:        # prawa strona kręgosłupa (lewa rysunku) i miednica mała
        z = P(L.smooth([(x0 + 14, y0 + 22), (xc - 4, y0 + 24), (xc + 1, y0 + 40), (xc + 9, y0 + 56), (xc + 7, y0 + 68),
                        (xc - 8, y0 + 68), (xc - 13, y0 + 56), (x0 + 15, y0 + 46)], n=8))
    z = z.intersection(cav.buffer(-2))
    s.append(path(geom_d(z), fill='musc', stroke='musc', sw=1, fop=min(1, G['mop'] + .2), sop=.9))
    # kręgosłup, pępek
    s.append(path('M%s %sL%s %s' % (f(xc), f(y0 + 4), f(xc), f(y0 + h - 4)), stroke='cc', sw=1, op=.45,
                  extra='stroke-dasharray:4 2.5'))
    s.append(circle(xc, y0 + 34, 2.2, fill='bg', stroke='cc', sw=1))
    s.append(path(geom_d(cav), stroke='cc', sw=1.4, op=.85))
    s.append(text(x0 - 4, y0 + 12, [('P', 'font-weight:700')], anchor='end', style=NT))
    s.append(text(x1 + 4, y0 + 12, [('L', 'font-weight:700')], style=NT))
    return s


out += picto(A) + picto(B)
rows.append(text(GX, 474, [('położenie pętli', 'font-weight:700')], anchor='middle', style=NM))
rows.append(text(GX, 508, [('pępek', NT)], anchor='middle', style=NM))
rows.append(leader([(GX - 18, 504), (A['xc'] + 3, PY0 + 34)], sw=1))
rows.append(leader([(GX + 18, 504), (B['xc'] - 3, PY0 + 34)], sw=1))
rows.append(text(GX, 536, [('miednica mała', NT)], anchor='middle', style=NM))
rows.append(leader([(GX + 42, 532), (B['xc'] + 2, PY0 + 64)], sw=1))
rows.append(text(10, 572, [('po lewej, w górnej części', NT), ('okolicy pępkowej', NT)], style=NM, lh=13.5))
rows.append(text(370, 572, [('po prawej stronie kręgosłupa', NT), ('i w miednicy małej', NT)], anchor='end', style=NM, lh=13.5))
out += rows

body = '\n'.join(out)
defs += ''.join(W_.defs)
H = 596
svg = L.svg(FID, H, 'Jelito czcze i jelito kręte – porównanie', body, defs)
print(L.write(FID, krotko(svg)), len(krotko(svg)) // 1024, 'KB')
