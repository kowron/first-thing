# Rycina pecherz-miesniowka: trzy warstwy wypieracza odsłonięte schodkowo, mięsień trójkąta i dwa zwieracze; niżej zatrzymanie i oddanie moczu.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T12_wspolne import *

H = 616
CX = 192
S = Svg('pecherz-miesniowka', H, 'Mięśniówka pęcherza moczowego od przodu: trzy warstwy wypieracza, mięsień trójkąta oraz zwieracz wewnętrzny i zewnętrzny')
rnd = random.Random(12)

# ------------------------------------------------------------------ bryła: połowa szerokości w funkcji wysokości t
PROF = [(52, 4), (56, 12), (62, 24), (71, 39), (84, 55), (100, 69), (120, 80), (142, 87), (164, 89), (186, 87), (208, 80), (228, 69), (246, 54), (260, 40), (270, 29), (279, 21)]
_g = cr_pts([(b, a) for a, b in PROF], 10)
GP = [(y, x) for x, y in _g]
K = .23                      # patrzymy odrobinę z góry: równoleżniki opadają z przodu


def pw(t, d=0):
    return max(0, interp(GP, t) - d)


def P3D(fi, t, d=0):
    a = math.radians(fi)
    w = pw(t, d)
    return (CX + w * math.sin(a), t + K * w * math.cos(a) * min(1, max(0, (t - 52) / 60)))


def zarys(d=0, t0=52, t1=279, z=0, n=26):
    ts = [t0 + (t1 - t0) * i / n for i in range(n + 1)]
    L = [(CX - pw(t, d), t) for t in ts]
    R_ = [(CX + pw(t, d), t) for t in ts]
    return L if z < 0 else R_ if z > 0 else L + R_[::-1]


# granice warstw: szerokość geograficzna fi(t)
B1 = [(50, 92), (62, 90), (72, 56), (84, 26), (100, 2), (118, -16), (140, -29), (165, -38), (190, -44), (240, -48)]
B2 = [(78, 92), (88, 86), (98, 58), (112, 36), (130, 20), (150, 10), (170, 4), (214, 0), (240, 0)]
fb = lambda B, t: interp(B, t)


def linia_g(B, d, t0, t1, n=16):
    return [P3D(min(90, fb(B, t)), t, d) for t in [t0 + (t1 - t0) * i / n for i in range(n + 1)]]


def lustro(p):
    return [(2 * CX - x, y) for x, y in p]


# zarys schodkowy prawego brzegu: warstwa 1 do t=66, 2 do 95, dalej 3
SCH = [(CX - pw(t), t) for t in range(52, 280, 9)] + [(CX + pw(t, 8.5), t) for t in range(277, 95, -9)] + [(CX + pw(94, 4.5), 94), (CX + pw(80, 4.5), 80), (CX + pw(68, 4.5), 68), (CX + pw(64), 64), (CX + pw(58), 58), (CX + pw(52), 52)]
dbody = smooth(SCH, True)

# ------------------------------------------------------------------ moczowody (za pęcherzem) i cień
MR = [(303, 124), (298, 148), (289, 170), (275, 188), (258, 203)]
ML = [(93, 178), (104, 192), (126, 206)]
for k, m in enumerate((ML, MR)):
    c = cr_pts(m, 10)
    d, p = tasma(m, 8.5)
    S.path(d, fill='bg'); S.path(d, fill='soft'); S.path(d, fill='musc', fop=.34)
    S.path(smooth(offset_poly(c, -1.6)[::5], False), stroke='bg', sw=2, sop=.6)
    S.path(d, stroke='cc', sw=1.4)
S.ellipse(93.4, 178.4, 4.2, 2, fill='musc', stroke='cc', sw=1.2, rot=-38)
S.ellipse(93.4, 178.4, 1.7, .8, fill='cc', rot=-38)
wygas(S, 'wm', 290, 108, 30, 36, 0, 122, 0, 142, a0=1, a1=0)
S.path(dbody, fill='cc', fop=.1, attrs='transform="translate(2.6 3.4)"')


# ------------------------------------------------------------------ pasma
class Pasma:
    def __init__(self, kol, op, ob='cc', pod=False):
        self.kol, self.op, self.ob, self.pod, self.swi, self.wl = kol, op, ob, pod, [], []

    def __call__(self, pts, w, k0=.1, k1=.1, sw=.9, sop=.55, n=8, wl=(-.2,), grupa=False):
        d, q, pol = wstega(pts, w, k0, k1, n)
        if self.pod:
            S.path(d, fill='bg')
        S.path(d, fill=self.kol, fop=self.op, stroke=self.ob, sw=sw, sop=sop)
        ww = w(.5) if callable(w) else w
        self.swi.append(offset_poly(q, ww * .2)[1:-1])
        for u in wl:
            self.wl.append(offset_poly(q, ww * u)[1:-1])

    def koniec(self, w, a=.5, b=.26):
        S.path(''.join(smooth(q, False) for q in self.swi), stroke='bg', sw=w, sop=a)
        S.path(''.join(smooth(q, False) for q in self.wl), stroke='cc', sw=.7, sop=b)


def obszar(B, d, t0, t1):
    """wielokąt warstwy na lewo od granicy B (z lewym zarysem bryły)"""
    g = linia_g(B, d, t0, t1)
    return [q for q in zarys(d, z=-1, n=16)] + [(g[-1][0], 279)] + g[::-1]


def brzeg(B, d, t0, t1, gr=4.6):
    """odcięty brzeg warstwy: cień na warstwie głębszej i powierzchnia cięcia"""
    g = linia_g(B, d, t0, t1)
    n = len(g) - 1
    g2 = [(x + gr * (.5 + .5 * i / n), y + gr * .9 * (1 - i / n)) for i, (x, y) in enumerate(g)]
    dg = smooth(g2, False)
    S.path(dg, stroke='cc', sw=9, sop=.12, attrs='transform="translate(4 3)"')
    S.path(dg, stroke='cc', sw=5, sop=.16, attrs='transform="translate(2 1.6)"')
    dp = smooth(g, False) + 'L' + smooth(g2[::-1], False)[1:] + 'Z'
    S.path(dp, fill='bg'); S.path(dp, fill='musc', fop=.5)
    S.path(dg, stroke='cc', sw=1.3)
    a, b = cr_pts(g, 2), cr_pts(g2, 2)
    S.path(''.join('M%s %sL%s %s' % (f(p[0]), f(p[1]), f(p[0] + (q[0] - p[0]) * .8), f(p[1] + (q[1] - p[1]) * .8)) for p, q in zip(a[1:], b[1:])), stroke='cc', sw=.8, sop=.35)


# === warstwa 3: wewnętrzna podłużna – wachlarz ku górze z okolicy trójkąta, jak korona drzewa
d3 = smooth(zarys(8.5, n=16), True)
S.g(S.clip('b3', d3))
S.path(d3, fill='bg'); S.path(d3, fill='soft'); S.path(d3, fill='musc', fop=.42)
p3 = Pasma('soft', .5, 'art')


def galaz(a0, a1, t0, t1, w, m0=0.0):
    """gałąź odchodząca w ułamku m0 pnia (a0..a1, t0..t1)"""
    pts = [P3D(a0 + (a1 - a0) * (s ** .75), t0 + (t1 - t0) * s, 8.5) for s in [i / 16 for i in range(17)]]
    p3(pts, lambda t: w * (1 - .62 * t), k0=.5, k1=.05, sw=.9, sop=.6, n=5)


for a0, a1, t0, t1, w in [(-2, 6, 232, 142, 8), (6, 20, 232, 122, 8.5), (15, 37, 234, 104, 8.5), (25, 54, 236, 104, 8.5), (36, 68, 238, 116, 8), (48, 81, 242, 138, 7)]:
    galaz(a0, a1, t0, t1, w)
    for m, da, dt, q in ((.34, 9, 3, .66), (.55, -7, 2, .5)):
        galaz(a0 + (a1 - a0) * m ** .75, a1 + da, t0 + (t1 - t0) * m, t1 + dt, w * q)
p3.koniec(1, .4, .12)
S.eg()

# === warstwa 2: środkowa okrężna
d2k = smooth(zarys(4.5, n=16), True)
d2 = smooth(obszar(B2, 4.5, 82, 244), True)
S.g(S.clip('b2', d2k))
brzeg(B2, 4.5, 82, 244, 4)
S.path(d2, fill='bg'); S.path(d2, fill='musc'); S.path(d2, fill='art', fop=.55)
S.g(S.clip('b2p', d2))
p2 = Pasma('musc', 1)
t, i = 58, 0
while t < 244:
    w = rnd.uniform(8.6, 10.8)
    fal, fz = rnd.uniform(-1.8, 1.8), rnd.uniform(0, 6)
    kon = 90 if t < 100 else fb(B2, t) + 8
    pts = [P3D(a, t + fal * math.sin(a / 30 + fz), 4.5) for a in range(int(fb(B1, t)) - 12, int(kon) + 1, 6)]
    p2(pts, w, 1, 1, n=5)
    t += w * .93
    i += 1
for a0, t0, da, dt in ((-14, 132, 46, 9), (-26, 160, 40, -9), (-34, 196, 44, 9), (18, 96, 44, 8), (-6, 176, 24, 8)):
    p2([P3D(a0 + da * s, t0 + dt * s * s * (3 - 2 * s), 4.5) for s in [j / 10 for j in range(11)]], 5.5, 0, 0, sop=.45, n=5, wl=())
S.path(d2, fill='bg', fop=.24)
p2.koniec(2, .45, .24)
S.eg(); S.eg()

# === warstwa 1: zewnętrzna podłużna; pęczki przedłużają się w więzadło pępkowe pośrodkowe
d1 = smooth(obszar(B1, 0, 54, 244), True)
S.g(S.clip('b1', smooth(zarys(n=16), True)))
brzeg(B1, 0, 58, 244, 4.6)
S.path(d1, fill='bg'); S.path(d1, fill='art'); S.path(d1, fill='cc', fop=.14)
S.eg()
wp = [(CX - 3.6, 12), (CX - 4, 28), (CX - 5.5, 42), (CX - 11, 54), (CX - 20, 64), (CX, 70), (CX + 20, 64), (CX + 11, 54), (CX + 5.5, 42), (CX + 4, 28), (CX + 3.6, 12)]
dwp = smooth(wp, True)
S.path(dwp, fill='bg'); S.path(dwp, fill='musc', fop=.9)
S.defs.append('<clipPath id="%s"><path d="%s"/><path d="%s"/></clipPath>' % (S.id('b1p'), d1, dwp))
S.g('clip-path="url(#%s)"' % S.id('b1p'))
p1 = Pasma('musc', 1)
LON = [(-85, 7), (-76, 8), (-66, 9), (-55, 10), (-43, 11), (-31, 11), (-19, 11.5), (-7, 11.5), (5, 11.5), (17, 11.5), (30, 11), (44, 10), (59, 9), (74, 8)]


def poludnik(a, w, am=0, fz=0, t0=12, t1=279, da=0, **k):
    pts = []
    for t in range(t0, t1 + 1, 6):
        aa = a + am * math.sin(t / 26 + fz) + da * (t - t0) / (t1 - t0)
        if t < 60:
            u = max(0, (t - 40) / 20) ** 2
            x0 = CX + a / 90 * 4.5
            pts.append((x0 + (P3D(aa, 60)[0] - x0) * u, t + (P3D(aa, 60)[1] - 60) * u))
        else:
            pts.append(P3D(aa, t))
    p1(pts, w, **k)


for i in [0, 13, 1, 12, 2, 11, 3, 10, 4, 9, 5, 8, 6, 7]:
    a, w = LON[i]
    am = rnd.uniform(1.4, 2.8) * (1 if i % 2 else -1)
    W_ = w * 1.35
    poludnik(a, lambda t: W_ * interp([(0, .12), (.14, .16), (.22, .42), (.32, .75), (.55, 1.05), (.8, .95), (1, .6)], t), am, rnd.uniform(0, 3), sw=1, sop=.6, n=8, k0=1, k1=.5, t1=246 if a < -30 else 150, wl=(-.2,))
for a0, t0, da, dt in ((-80, 96, 14, 60), (-60, 120, -13, 62), (-50, 92, 15, 56), (-36, 128, -14, 62), (-44, 176, -13, 58), (-26, 84, 14, 50), (-62, 178, 13, 56), (-8, 82, -13, 46), (14, 76, 13, 34)):
    p1([P3D(a0 + da * (s * s * (3 - 2 * s)), t0 + dt * s) for s in [j / 10 for j in range(11)]], 5.5, 0, 0, sop=.5, n=5, wl=())
p1.koniec(2.1, .42, .28)
S.eg()

# === pasma przechodzące z warstwy do warstwy: zewnętrzne -> okrężne -> wewnętrzne (przebieg esowaty)
pp = Pasma('musc', 1)
for q, w in (([(-9, 62, 0), (-19, 84, 0), (-30, 108, 0), (-35, 128, 0), (-30, 143, 0), (-16, 152, 3), (4, 156, 4), (22, 153, 4.5)], 9),
             ([(-24, 116, 3), (-8, 122, 4), (10, 123, 4), (25, 117, 5), (37, 106, 8), (47, 92, 8), (55, 80, 8)], 8.5),
             ([(-60, 104, 0), (-62, 130, 0), (-60, 154, 0), (-52, 172, 0), (-38, 182, 1), (-18, 187, 4), (0, 187, 4)], 9),
             ([(-34, 164, 2), (-18, 172, 4), (0, 172, 4), (14, 164, 5), (27, 148, 8), (39, 130, 8), (50, 116, 8)], 8.5)):
    c = cr_pts([P3D(a, t, d) for a, t, d in q], 8)
    sr = c[len(c) // 4:len(c) * 3 // 4]
    S.path(smooth(sr[::4], False), stroke='cc', sw=w + 1, sop=.16, attrs='transform="translate(1.4 2.4)"')
    k_ = len(pp.swi)
    g = [lin(S, 'pp%s%d' % (kk, k_), *c[0], *c[-1], [(0, kk, 0), (.22, kk, 1), (.78, kk, 1), (1, kk, 0)]) for kk in ('musc', 'cc')]
    d, q_, _ = wstega(c, lambda t: w * interp([(0, .4), (.3, .85), (.5, 1), (.7, .85), (1, .4)], t), 1, 1, 10)
    S.path(d, fill=g[0], stroke=g[1], sw=1.1, sop=.72)
    pp.swi.append(offset_poly(q_, w * .2)[2:-2]); pp.wl.append(offset_poly(q_, -w * .2)[2:-2])
pp.koniec(2, .45, .3)

# === światło bryły
S.g(S.clip('bs', dbody))
S.rect(90, 40, 210, 250, fill=rad(S, 'sw', 160, 120, 150, [(0, 'bg', .3), (.3, 'bg', .06), (.55, 'art', 0), (.8, 'art', .2), (1, 'cc', .3)]))
S.eg()
S.path(smooth([(CX - 3.6, 12), (CX - 4, 28), (CX - 5.5, 42), (CX - 11, 54)] + SCH[1:25], False), stroke='cc', sw=2)
S.path(smooth([(CX + 3.6, 12), (CX + 4, 28), (CX + 5.5, 42), (CX + 11, 54)] + SCH[::-1][2:27], False), stroke='cc', sw=2)
wygas(S, 'wl', CX - 12, 6, 24, 18, 0, 10, 0, 22, a0=1, a1=0)


# ================================================================== gruczoł krokowy, cewka, przepona (przekrój czołowy)
YU, YP0, YP1, YD0, YD1, YK = 278, 282, 358, 360, 388, 408     # ujście wewn., gruczoł, przepona, koniec cewki


def M(pts, z=1):
    return [(CX + z * a, b) for a, b in pts]


PC = [(270, 5), (284, 4.6), (302, 5.4), (318, 8), (332, 8), (346, 5), (360, 4), (390, 4), (410, 4.4)]


def pas(y0, y1, d=0.0, n=8):
    ys = [y0 + (y1 - y0) * i / n for i in range(n + 1)]
    a, b = [(CX - interp(PC, y) - d, y) for y in ys], [(CX + interp(PC, y) + d, y) for y in ys]
    return smooth(a, False) + 'L' + smooth(b[::-1], False)[1:] + 'Z'


# wolny odcinek cewki pod przeponą
S.path(pas(384, YK, 5), fill='bg'); S.path(pas(384, YK, 5), fill='musc', fop=.6)
for z in (-1, 1):
    S.path(smooth([(CX + z * (interp(PC, y) + 5), y) for y in (384, 396, YK)], False), stroke='cc', sw=1.6)
# gruczoł
gk = [(5, 279), (20, 274), (33, 272), (43, 278), (47, 293), (45, 313), (38, 333), (27, 350), (15, 360), (6, 364)]
dgk = smooth(M(gk, -1) + M(gk[::-1]), True)
bryla(S, dgk, 'gk', fill='soft4', cien='mix', moc=.42, kontur=0)
pgk = Polygon(M(gk, -1) + M(gk[::-1])).buffer(0)
zraziki(S, pgk.buffer(-3).difference(Polygon(M([(17, 262), (17, 308), (13, 318), (12, 370)], -1) + M([(12, 370), (13, 318), (17, 308), (17, 262)])).buffer(0)), 40, 4, 'mix', .5, seed=5, sw=1)
S.path(dgk, stroke='cc', sw=2)
# przepona moczowo-płciowa rozpięta między gałęziami kości łonowych (blade)
for i, z in enumerate((-1, 1)):
    kg = M([(66, 350), (76, 343), (85, 351), (91, 369), (92, 389), (85, 399), (77, 393), (70, 374)], z)
    d = d_zam(kg)
    S.g('style="opacity:.7"')
    S.path(d, fill='bone'); gabczasta(S, wielokat(kg).buffer(-2.5), r=1.6, op=.3, seed=3 + i, gest=.8); S.path(d, stroke='cc', sw=1.1, sop=.55)
    S.eg()
for i, z in enumerate((-1, 1)):
    pp_ = M([(4, 361), (22, 363), (44, 362), (66, 357), (77, 360), (82, 372), (84, 385), (78, 391), (56, 390), (28, 388), (4, 389)], z)
    d = d_zam(pp_)
    bryla(S, d, 'pm%d' % i, fill='musc', cien='musc', moc=.5, kontur=0, rzut=.08)
    wlokna(S, M([(18, 365), (46, 364), (72, 360)], z), M([(18, 386), (52, 387), (80, 387)], z), 6, .06, .94, op=.32, seed=4 + i)
    S.path(d, stroke='cc', sw=1.6)
# światło cewki w gruczole
S.path(pas(300, 366, 2), fill='cc', fop=.8)
S.path(pas(300, 366), fill='bg'); S.path(pas(300, 366), fill='soft'); S.path(pas(300, 366), fill='musc', fop=.2)
S.path(smooth([(CX - interp(PC, y) + 1.4, y) for y in range(302, 366, 9)], False), stroke='cc', sw=2.6, sop=.16)
grz = [(0, 300), (-1.2, 312), (-3.4, 320), (-3.8, 327), (-2.4, 335), (-.8, 344), (0, 362), (.8, 344), (2.4, 335), (3.8, 327), (3.4, 320), (1.2, 312)]
S.path(smooth(M(grz), True), fill='soft3', stroke='cc', sw=.9)

# ================================================================== okno w ścianie przedniej: dno od wewnątrz
OK_ = [(-22, 280), (-31, 267), (-46, 250), (-59, 231), (-65, 214), (-60, 200), (-44, 191), (-22, 187), (4, 187), (28, 189), (50, 194), (64, 203), (66, 217), (58, 235), (44, 253), (31, 268), (23, 280)]
OW = [(-15, 280), (-24, 265), (-39, 246), (-51, 229), (-57, 215), (-53, 206), (-40, 199), (-21, 195), (4, 195), (27, 197), (46, 201), (57, 208), (58, 217), (51, 231), (38, 248), (25, 265), (16, 280)]
dok, dow = smooth(M(OK_), True), smooth(M(OW), True)
S.path(dok, fill='bg'); S.path(dok, fill='musc', fop=.62)
S.path(dow, fill='bg'); S.path(dow, fill='soft')
S.path(dow, fill=rad(S, 'ow', CX + 6, 246, 74, [(0, 'musc', .12), (.55, 'musc', .3), (1, 'musc', .72)]))
S.g(S.clip('owc', dow))
S.path(dow, stroke='cc', sw=9, sop=.13, attrs='transform="translate(1.5 3)"')
S.path(dow, stroke='cc', sw=4, sop=.16, attrs='transform="translate(.6 1.6)"')
# siatkowate fałdy błony śluzowej powyżej trójkąta
fa = [[(-47, 212), (-36, 207), (-27, 210), (-17, 204), (-6, 208), (6, 203), (18, 208), (30, 204), (46, 210)], [(-38, 201), (-28, 203.6), (-18, 199), (-8, 202.6), (4, 199), (16, 202.6), (28, 200)], [(-27, 210), (-22, 215), (-12, 214), (-6, 208)], [(6, 203), (12, 214), (24, 214), (30, 204)], [(-18, 199), (-17, 204)], [(16, 202.6), (18, 208)]]
dfa = ''.join(d_otw(M(q)) for q in fa)
S.path(dfa, stroke='art', sw=2.4, sop=.28, attrs='transform="translate(.4 1.6)"')
S.path(dfa, stroke='soft', sw=1.8, sop=.85)
# mięsień trójkąta: gęste, bardzo cienkie włókna; w rogach przedłuża się w moczowody
tr_ = [(-61, 207), (-50, 214), (-34, 221), (-17, 223.6), (0, 224.4), (17, 223.6), (34, 221), (50, 214), (61, 207), (57, 217), (46, 226), (35, 233), (24, 247), (14, 262), (9, 279), (-9, 279), (-14, 262), (-24, 247), (-35, 233), (-46, 226), (-57, 217)]
dtr = smooth(M(tr_), True)
S.path(dtr, fill='cc', fop=.15, attrs='transform="translate(1 1.8)"')
S.path(dtr, fill='bg'); S.path(dtr, fill='hi', fop=.55); S.path(dtr, fill='musc', fop=.42)
S.g(S.clip('trc', dtr))
D = ''
for j in range(27):
    u = -1 + 2 * j / 26
    D += d_otw(M([(u * 33, 222.6), (u * 21, 244), (u * 11, 262), (u * 7.5, 280)]))
for z in (-1, 1):
    for j in range(7):
        v = j / 6
        D += d_otw(M([(61 - 4 * v, 206 + 12 * v), (48 - 1 * v, 215 + 10 * v), (35 - 2 * v, 221.5 + 11 * v), (25 - 3 * v, 231 + 16 * v)], z))
S.path(D, stroke='art', sw=.7, sop=.62)
S.eg()
S.path(dtr, stroke='cc', sw=1, sop=.6)
# po lewej została błona śluzowa z fałdem moczowodowym – odcięty brzeg
bl = [(-64, 200), (-50, 206), (-34, 213), (-23, 219), (-19, 228), (-16, 240), (-14.5, 252), (-12, 263), (-9.5, 272), (-9, 283), (-28, 283), (-44, 262), (-62, 232)]
dbl = smooth(M(bl), True)
S.path(dbl, fill='cc', fop=.24, attrs='transform="translate(2 1.2)"')
S.path(dbl, fill='bg'); S.path(dbl, fill='soft'); S.path(dbl, fill='musc', fop=.2)
S.path(d_otw(M([(-62, 208), (-50, 215), (-39, 220.5), (-31, 226)])), stroke='musc', sw=9, sop=.3)
S.path(d_otw(M([(-61, 206), (-49, 213), (-38, 218.6)])), stroke='bg', sw=3, sop=.5)
S.path(d_otw(M(bl[2:10])), stroke='cc', sw=1.1, sop=.8)
# ujścia moczowodów: skośne szczeliny na końcu fałdu moczowodowego
for z in (-1, 1):
    S.path(d_otw(M([(36.5, 222.6), (34, 224.4), (31.6, 226.6)], z)), stroke='cc', sw=1.5)
S.eg()
S.path(dow, stroke='cc', sw=1.1, sop=.85)
kropki(S, Polygon(M(OK_)).buffer(-.8).difference(Polygon(M(OW)).buffer(.6)), 60, .8, 'cc', .4, 4)
S.path(dok, stroke='cc', sw=1.7)
# moczowód za pęcherzem (linia przerywana)
for z, q in ((1, [(63, 205), (72, 197), (80, 191)]), (-1, [(-63, 205), (-72, 197), (-79, 191)])):
    for dy in (-3.4, 3.4):
        S.path(d_otw([(CX + a - z * dy * .4, b + dy) for a, b in q]), stroke='bg', sw=2.6, sop=.7)
        S.path(d_otw([(CX + a - z * dy * .4, b + dy) for a, b in q]), stroke='cc', sw=1.1, sop=.8, dash='3 2.6')

# ================================================================== zwieracz wewnętrzny: pętla dokoła początku cewki
zw = [(-16, 280), (-18.5, 290), (-17, 302), (-9, 306.5), (0, 307.6), (9, 306.5), (17, 302), (18.5, 290), (16, 280), (9, 279), (0, 281), (-9, 279)]
dzw = smooth(M(zw), True)
S.path(dzw, fill='cc', fop=.22, attrs='transform="translate(1.4 2.4)"')
S.path(dzw, fill='bg'); S.path(dzw, fill='hi', fop=.55); S.path(dzw, fill='musc', fop=.42)
S.g(S.clip('zwc', dzw))
S.path(''.join(d_otw(M([(-19, 276 + 3.1 * j), (-9, 281 + 3.1 * j), (0, 282.6 + 3.1 * j), (9, 281 + 3.1 * j), (19, 276 + 3.1 * j)])) for j in range(10)), stroke='art', sw=.8, sop=.6)
S.path(d_otw(M([(-13, 282), (-13.6, 292), (-12, 301)])), stroke='bg', sw=4, sop=.4)
S.path(d_otw(M([(15.5, 282), (16.5, 292), (14, 303)])), stroke='cc', sw=5, sop=.16)
S.eg()
S.path(dzw, stroke='cc', sw=1.6)
# ujście wewnętrzne cewki
S.path(smooth(M([(-6.6, 279), (0, 281), (6.6, 279), (0, 283.4)]), True), fill='cc', stroke='cc', sw=.9)

# ================================================================== zwieracz zewnętrzny: prążkowany pierścień w przeponie, pasma na wierzchołku gruczołu
def prazki(q, h, odst=2.6, e_=.42):
    c = resample(cr_pts(M(q), 6), odst)[1:-1]
    return ''.join('M%s %sL%s %s' % (f(p[0] - n_[0] * h * e_), f(p[1] - n_[1] * h * e_), f(p[0] + n_[0] * h * e_), f(p[1] + n_[1] * h * e_)) for p, n_ in zip(c, normals(c)))


kol = [(-36, 331), (-31, 345), (-22, 359), (-19.5, 376), (-18, 391), (0, 396), (18, 391), (19.5, 376), (22, 359), (31, 345), (36, 331), (30, 334), (23, 346), (12, 356), (0, 359), (-12, 356), (-23, 346), (-30, 334)]
luk = lambda hw, y: [(-hw, y - 2.4), (-hw * .6, y + 1), (0, y + 2.4), (hw * .6, y + 1), (hw, y - 2.4)]
dk = smooth(M(kol), True)
S.path(dk, fill='cc', fop=.2, attrs='transform="translate(1.6 2.4)"')
S.path(dk, fill='bg'); S.path(dk, fill='art', fop=.88)
S.g(S.clip('dkc', dk))
S.path(''.join(prazki(luk(20, y), 6.6, e_=.4) for y in (356, 363.5, 371, 378.5, 386, 393)), stroke='cc', sw=.8, sop=.42, cap='butt')
S.path(''.join(d_otw(M(luk(20, y))) for y in (367.2, 374.7, 382.2, 389.7)), stroke='cc', sw=1, sop=.55)
S.path(d_otw(M([(-13, 354), (-12, 372), (-12, 394)])), stroke='bg', sw=5, sop=.28)
S.path(d_otw(M([(17.5, 354), (17, 372), (16.5, 394)])), stroke='cc', sw=6, sop=.2)
S.eg()
S.path(dk, stroke='cc', sw=1.7)
S.path(pas(392, 412, 6), fill='none')
wygas(S, 'wd', 90, 388, 210, 26, 0, 396, 0, 411)


# ================================================================== dwa kadry: zatrzymanie i oddanie moczu
Y = 446


def kadr(x, stan):
    S.rect(x, Y, 178, 160, 10, fill='soft', fop=.28, stroke='cc', sw=1, sop=.3)
    X_ = x + 52
    oto = stan == 'oddanie'
    N = lambda pts: [(X_ + a, Y + b) for a, b in pts]
    def lu(pts):
        return pts + [(-a, b) for a, b in pts[::-1]]
    nm = 'k' + stan[0] + ('o' if oto else 'z')
    # gruczoł i przepona w tle
    g = lu([(5, 100), (15, 98), (20, 104), (17, 116), (9, 124), (3, 126)])
    S.path(d_zam(N(g)), fill='soft4', stroke='cc', sw=1, sop=.55)
    for z in (-1, 1):
        q = [(z * 6, 125), (z * 22, 124), (z * 40, 122), (z * 41, 133), (z * 22, 134), (z * 6, 135)]
        S.path(d_zam(N(q)), fill='musc', fop=.55, stroke='cc', sw=1, sop=.5)
    if oto:
        zw = lu([(3, 41), (17, 45), (29, 56), (31, 71), (23, 86), (11, 97)])
        we = lu([(2, 55), (10, 57), (17, 64), (17.5, 72), (12, 82), (4.4, 93), (3.4, 101)])
    else:
        zw = lu([(3, 32), (20, 35), (36, 47), (41, 64), (34, 82), (18, 94), (9, 99)])
        we = lu([(2, 37.6), (18, 40), (31.5, 50), (35.6, 64), (30, 78), (15, 89), (3, 95)])
    dz, dw = d_zam(N(zw)), d_zam(N(we))
    bryla(S, dz, nm, fill='musc', cien='musc', moc=.5, kontur=1.6, rzut=.07)
    S.path(dw, fill='bg'); S.path(dw, fill='hi', fop=.72); S.path(dw, stroke='cc', sw=1)
    # cewka
    if oto:
        S.path(d_otw(N([(0, 92), (0, 118), (0, 142)])), stroke='cc', sw=8.4)
        S.path(d_otw(N([(0, 90), (0, 118), (0, 142.6)])), stroke='hi', sw=6.2)
        S.path(d_otw(N([(0, 100), (0, 120), (0, 146)])), stroke='yel', sw=2.4, extra='marker-end:%s' % S.marker('mo', 'yel', 1.15))
    else:
        S.path(d_otw(N([(0, 99), (0, 118), (0, 144)])), stroke='cc', sw=5)
        S.path(d_otw(N([(0, 97), (0, 118), (0, 144.6)])), stroke='soft', sw=2.8)
        S.path(d_otw(N([(0, 98), (0, 118), (0, 143)])), stroke='cc', sw=1.1)
    # zwieracze
    for y, kol_, hh in ((99.5, 'a', 6.6), (130, 'b', 6.6)):
        for z in (-1, 1):
            rx, xx = (3.4, 8.2) if oto else (5.6, 6.6)
            e = dict(rx=rx, ry=hh)
            S.ellipse(X_ + z * xx, Y + y, rx, hh, fill='bg')
            if kol_ == 'a':
                S.ellipse(X_ + z * xx, Y + y, rx, hh, fill='hi', fop=.55); S.ellipse(X_ + z * xx, Y + y, rx, hh, fill='musc', fop=.42, stroke='cc', sw=1.2)
            else:
                S.ellipse(X_ + z * xx, Y + y, rx, hh, fill='art', fop=.88, stroke='cc', sw=1.2)
                S.path(''.join('M%s %sh%s' % (f(X_ + z * xx - rx * .6), f(Y + y + dy), f(rx * 1.2)) for dy in (-3.4, -1.1, 1.2, 3.5)), stroke='bg', sw=.8, sop=.7)
    if oto:
        m = S.marker('ms', 'art', 1.0)
        for a, b in (((-39, 41), (-26, 50)), ((-46, 70), (-34, 70)), ((39, 41), (26, 50)), ((46, 70), (34, 70)), ((0, 25.5), (0, 38))):
            S.path(d_otw(N([a, b])), stroke='art', sw=2.4, extra='marker-end:%s' % m)


kadr(8, 'zatrzymanie')
kadr(194, 'oddanie')

if BEZ:
    zapisz12(S); sys.exit()
# ================================================================== napisy
S.text(10, 20, 'widok od przodu', 11.5, 500, op=.8)
S.text(10, 48, 'wypieracz pęcherza', 12.5, 650)
S.text(10, 62.5, 'trzy warstwy', 11.5, 500, op=.8)
for n, y, l in ((1, 82, ['zewnętrzna', 'podłużna']), (2, 116, ['środkowa', 'okrężna']), (3, 150, ['wewnętrzna', 'podłużna'])):
    S.num(17.6, y, n, fill='hi')
    S.label(29, y + 4.3, l)
S.num(*P3D(-48, 92), 1, fill='hi'); S.num(*P3D(6, 118), 2, fill='hi'); S.num(*P3D(56, 128), 3, fill='hi')
podpis(S, 10, 190, 'moczowód', [(72, 185.6), (96, 182)])
podpis(S, 10, 226, [], [(88, 213), P3D(-60, 156)])
S.text(10, 226, ['pasma przechodzą', 'z warstwy', 'do warstwy'], 11.5, 500, op=.8)
podpis(S, 10, 304, ['gruczoł', 'krokowy'], [(64, 307), (CX - 33, 310)])
podpis(S, 10, 352, ['przepona', 'moczowo-', '-płciowa'], [(75, 356), (CX - 56, 377)])
podpis(S, 288, 22, ['więzadło', 'pępkowe', 'pośrodkowe'], [(284, 18), (CX + 1, 30)])
podpis(S, 288, 208, ['ujście', 'moczowodu'], [(284, 204), (CX + 38.6, 220.6)])
podpis(S, 288, 247, ['mięsień', 'trójkąta', 'pęcherzowego'], [(284, 243), (CX + 6, 246)])
podpis(S, 288, 299, ['zwieracz', 'wewnętrzny'], [(284, 295), (CX + 13, 293)], sub='gładki')
podpis(S, 288, 354, ['cewka', 'moczowa'], [(284, 350), (CX + 6, 314)])
podpis(S, 288, 404, ['zwieracz', 'zewnętrzny'], [(284, 400), (238, 400), (CX + 14, 388)], sub='prążkowany')
for x, t, a, b in ((8, 'zatrzymanie moczu', ['wypieracz', 'rozluźniony'], ['oba zwieracze', 'zaciśnięte;', 'zewnętrzny', 'podlega woli']), (194, 'oddanie moczu', ['wypieracz', 'kurczy się –', 'odruchowo'], ['oba zwieracze', 'rozluźnione'])):
    S.text(x + 10, Y + 18, t, 12.5, 650, halo=False)
    S.text(x + 103, Y + 48, a, 11.5, 500, op=.85, halo=False)
    S.text(x + 103, Y + 98, b, 11.5, 500, op=.85, halo=False)

zapisz12(S)
