import sys, os, math
H_ = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H_, '../stare_src'))
import random
from shapely.geometry import Polygon
from o1_lib import Svg, C, f, lingrad, radgrad, HALO, smooth

FID = 'sciana-warstwy'
OUT = (os.path.join(H_, '../../data/notatka/fig/%s.svg') if 'final' in sys.argv else '/tmp/claude-0/s/560123589124/scratchpad/k8work/%s.svg') % FID
H = 490
s = Svg(FID, H, 'Warstwy ściany przewodu pokarmowego odsłonięte schodkowo: błona śluzowa z tkanką podśluzową, błona mięśniowa, błona surowicza')

CX = 142
K = 0.42
# promienie (od światła ku obwodowi)
R_LUM, R_EPI, R_LP, R_MM = 15, 21, 35, 42
R_SUB, R_CIRC, R_LONG, R_SUBS, R_SER = 58, 73, 84, 90.6, 93.2
# wysokości „schodków” (środek elipsy czołowej)
Y_M, Y_S, Y_C, Y_L, Y_O, Y_B = 70, 122, 172, 220, 266, 348

# cieniowanie walca (z lewej góry światło)
s.defs.append(lingrad(FID, 'cyl', 0, 0, 1, 0, [(0, 'cc', .26), (.18, 'cc', .06), (.38, 'bg', .38), (.55, 'bg', .12), (.8, 'cc', .1), (1, 'cc', .3)]))
s.defs.append(lingrad(FID, 'face', 0, 0, 0, 1, [(0, 'bg', .35), (1, 'bg', 0)]))
s.defs.append(radgrad(FID, 'lum', .5, .35, .7, [(0, 'cc', .78), (.7, 'cc', .55), (1, 'cc', .35)]))


def ell(cx, cy, r, k=K, th0=-math.pi, th1=math.pi, n=48):
    """punkty elipsy (rzut okręgu promienia r na poziomie cy), kąt th: 0 = prawy brzeg, +pi/2 = przód (dół)."""
    return [(cx + r * math.cos(th0 + (th1 - th0) * i / n), cy + k * r * math.sin(th0 + (th1 - th0) * i / n)) for i in range(n + 1)]


def poly(pts, close=True):
    d = 'M' + ' L'.join('%s %s' % (f(x), f(y)) for x, y in pts)
    return d + ('Z' if close else '')


def ell_d(cy, r):
    return 'M%s %sA%s %s 0 1 0 %s %sA%s %s 0 1 0 %s %sZ' % (f(CX - r), f(cy), f(r), f(K * r), f(CX + r), f(cy), f(r), f(K * r), f(CX - r), f(cy))


def ring_d(cy, r_out, r_in):
    # pierścień (evenodd)
    return ell_d(cy, r_out) + ell_d(cy, r_in)


def cien(cy, r_in, r_out):
    """cień rzucony wyższego walca na pierścień: półksiężyce równoległe do jego krawędzi, grubsze po prawej-dole, w całości w pierścieniu"""
    w = r_out - r_in
    for q, op in ((.8, .08), (.55, .1), (.3, .12)):
        dx = w * q * .3
        r = r_in + w * q - dx
        a = 'M%s %sA%s %s 0 1 0 %s %sA%s %s 0 1 0 %s %sZ' % (f(CX + dx - r), f(cy + dx * K), f(r), f(K * r), f(CX + dx + r), f(cy + dx * K), f(r), f(K * r), f(CX + dx - r), f(cy + dx * K))
        s.path(a + ell_d(cy, r_in), fill='cc', fop=op, extra='fill-rule:evenodd')


def cyl_d(y_top, y_bot, r):
    """obrys widocznej części walca: górna elipsa + boki + dolny półłuk (przód)."""
    rr, kr = f(r), f(K * r)
    return ('M%s %sA%s %s 0 0 1 %s %sL%s %sA%s %s 0 0 1 %s %sZ' % (
        f(CX - r), f(y_top), rr, kr, f(CX + r), f(y_top), f(CX + r), f(y_bot), rr, kr, f(CX - r), f(y_bot)))


def side_d(y_top, y_bot, r):
    """sama ściana boczna (bez górnej elipsy): od przedniego półłuku górnego do przedniego półłuku dolnego."""
    rr, kr = f(r), f(K * r)
    return ('M%s %sA%s %s 0 0 0 %s %sL%s %sA%s %s 0 0 1 %s %sZ' % (
        f(CX - r), f(y_top), rr, kr, f(CX + r), f(y_top), f(CX + r), f(y_bot), rr, kr, f(CX - r), f(y_bot)))


def outline_side(y_top, y_bot, r, sw=1.7):
    rr, kr = f(r), f(K * r)
    s.path('M%s %sL%s %sA%s %s 0 0 0 %s %sL%s %s' % (f(CX - r), f(y_top), f(CX - r), f(y_bot), rr, kr, f(CX + r), f(y_bot), f(CX + r), f(y_top)),
           stroke='cc', sw=sw)


MUC = (C['art'], .26)
MM = (C['musc'], .85)
SUB = (C['soft3'], 1)
MUSC_C = (C['musc'], .72)
MUSC_L = (C['musc'], .58)
SUBS = (C['soft'], 1)
SER = (C['teal'], .32)


def layer_side(y_top, y_bot, r, col):
    d = side_d(y_top, y_bot, r)
    s.path(d, fill='bg')
    s.path(d, fill=col[0], fop=col[1])
    return d


# ======= 5. błona surowicza (najniżej, największy walec) =======
d = layer_side(Y_O, Y_B, R_SER, SER)
s.path(d, fill='url(#%s-cyl)' % FID)
# wilgotny połysk błony surowiczej: smuga światła i dwa ostre refleksy pod krawędzią
def luk_b(cy, r, a0, a1):
    return poly(ell(CX, cy, r, th0=a0, th1=a1, n=14), False)
s.path('M%s %sC%s %s %s %s %s %sC%s %s %s %s %s %sZ' % tuple(f(v) for v in (CX - 60, Y_O + 42, CX - 57, Y_O + 60, CX - 57, Y_O + 84, CX - 60, Y_O + 98, CX - 52, Y_O + 90, CX - 49, Y_O + 62, CX - 60, Y_O + 42)), fill='bg', fop=.5)
s.path(luk_b(Y_O + 7, R_SER, 2.45, 1.95), stroke='bg', sw=3, sop=.85)
s.path(luk_b(Y_O + 7, R_SER, 1.86, 1.76), stroke='bg', sw=3, sop=.75)
s.path(luk_b(Y_O + 6, R_SER, 1.2, .75), stroke='bg', sw=1.4, sop=.5)

outline_side(Y_O, Y_B, R_SER)
# czoło: tkanka podsurowicza + błona surowicza (pierścień)
s.path(ring_d(Y_O, R_SER, R_LONG), fill='bg', extra='fill-rule:evenodd')
s.path(ring_d(Y_O, R_SER, R_LONG), fill=SER[0], fop=.9, extra='fill-rule:evenodd')
s.path(ring_d(Y_O, R_SUBS, R_LONG), fill=SUBS[0], extra='fill-rule:evenodd')
s.path(ell_d(Y_O, R_SUBS), stroke='cc', sw=.8, sop=.5)
s.path(ell_d(Y_O, R_SER), stroke='cc', sw=1.6)

cien(Y_O, R_LONG, R_SUBS)
# ======= 4. warstwa podłużna =======
d = layer_side(Y_L, Y_O, R_LONG, MUSC_L)
# włókna podłużne (wzdłuż osi)
rnd = random.Random(7)
D = {0: '', 1: ''}
deg = -84.0
while deg < 85:
    ph = math.radians(deg)
    x = CX + R_LONG * math.sin(ph)
    ytop, ybot = Y_L + K * R_LONG * math.cos(ph) + 1.5, Y_O + K * R_LONG * math.cos(ph) - 1.5
    y = ytop + rnd.uniform(0, 9)
    while y < ybot - 5:
        l = min(ybot - y, rnd.uniform(9, 30))
        w = rnd.uniform(-.9, .9)
        D[rnd.random() < .4] += 'M%s %sq%s %s %s %s' % (f(x), f(y), f(w), f(l / 2), f(rnd.uniform(-.4, .4)), f(l))
        y += l + rnd.uniform(2.5, 6)
    deg += rnd.uniform(2.6, 4.6)
s.path(D[0], stroke='cc', sw=.8, sop=.3)
s.path(D[1], stroke='cc', sw=1.2, sop=.34)
s.path(d, fill='url(#%s-cyl)' % FID)
outline_side(Y_L, Y_O, R_LONG)
# czoło: przekrój warstwy podłużnej (włókna przecięte – kropki)
s.path(ring_d(Y_L, R_LONG, R_CIRC), fill='bg', extra='fill-rule:evenodd')
s.path(ring_d(Y_L, R_LONG, R_CIRC), fill=MUSC_L[0], fop=MUSC_L[1] + .1, extra='fill-rule:evenodd')
for i in range(40):
    th = 2 * math.pi * i / 40
    for rr in (76.5, 80.5):
        th2 = th + (math.pi / 40 if rr > 78 else 0)
        s.circle(CX + rr * math.cos(th2), Y_L + K * rr * math.sin(th2), .9, fill='cc', fop=.4)
s.path(ell_d(Y_L, R_LONG), stroke='cc', sw=1.5)

cien(Y_L, R_CIRC, R_LONG)
# ======= 3. warstwa okrężna =======
d = layer_side(Y_C, Y_L, R_CIRC, MUSC_C)
# włókna okrężne (wokół przewodu) – przednie półłuki
y = Y_C + 6
while y < Y_L - 1:
    s.path('M%s %sA%s %s 0 0 0 %s %s' % (f(CX - R_CIRC + .6), f(y), f(R_CIRC), f(K * R_CIRC), f(CX + R_CIRC - .6), f(y)), stroke='cc', sw=.9, sop=.3)
    y += 5.5
s.path(d, fill='url(#%s-cyl)' % FID)
outline_side(Y_C, Y_L, R_CIRC)
# czoło: włókna biegną w płaszczyźnie przekroju – koncentryczne linie
s.path(ring_d(Y_C, R_CIRC, R_SUB), fill='bg', extra='fill-rule:evenodd')
s.path(ring_d(Y_C, R_CIRC, R_SUB), fill=MUSC_C[0], fop=MUSC_C[1] + .08, extra='fill-rule:evenodd')
for rr in (62, 66, 70):
    s.path(ell_d(Y_C, rr), stroke='cc', sw=.8, sop=.3)
s.path(ell_d(Y_C, R_CIRC), stroke='cc', sw=1.5)

cien(Y_C, R_SUB, R_CIRC)
# ======= 2. tkanka podśluzowa =======
d = layer_side(Y_S, Y_C, R_SUB, SUB)
s.path(d, fill='url(#%s-cyl)' % FID)
# naczynia w tkance podśluzowej (na powierzchni bocznej)
def vessel(d, col, w):
    s.path(d, stroke='cc', sw=w + 1.6, sop=.55)
    s.path(d, stroke=col, sw=w)
    s.path(d, stroke='bg', sw=w * .3, sop=.35)
A1 = 'M%s %sC%s %s %s %s %s %sS%s %s %s %s' % (f(CX - 50), f(Y_S + 30), f(CX - 30), f(Y_S + 26), f(CX - 14), f(Y_S + 38), f(CX + 6), f(Y_S + 34), f(CX + 30), f(Y_S + 26), f(CX + 50), f(Y_S + 31))
A2 = 'M%s %sC%s %s %s %s %s %s' % (f(CX - 4), f(Y_S + 35), f(CX + 2), f(Y_S + 42), f(CX + 4), f(Y_S + 48), f(CX + 12), f(Y_S + 54))
V1 = 'M%s %sC%s %s %s %s %s %sS%s %s %s %s' % (f(CX - 52), f(Y_S + 42), f(CX - 32), f(Y_S + 38), f(CX - 16), f(Y_S + 50), f(CX + 4), f(Y_S + 46), f(CX + 30), f(Y_S + 38), f(CX + 52), f(Y_S + 44))
vessel(V1, 'ven', 2.6)
vessel(A1, 'art', 2.2)
vessel(A2, 'art', 1.5)
outline_side(Y_S, Y_C, R_SUB)
s.path(ring_d(Y_S, R_SUB, R_MM), fill=SUB[0], extra='fill-rule:evenodd')
s.path(ring_d(Y_S, R_SUB, R_MM), fill='url(#%s-face)' % FID, extra='fill-rule:evenodd')
# przecięte naczynia na czole
for th, col, rr in [(-2.6, 'art', 50), (-1.9, 'ven', 51), (-0.9, 'art', 49), (-0.3, 'ven', 51), (0.5, 'art', 50), (1.3, 'ven', 50), (2.2, 'art', 50), (2.9, 'ven', 50)]:
    s.ellipse(CX + rr * math.cos(th), Y_S + K * rr * math.sin(th), 2.6, 1.6, fill=col, stroke='cc', sw=.6)
s.path(ell_d(Y_S, R_SUB), stroke='cc', sw=1.5)

cien(Y_S, R_MM, R_SUB)
# ======= 1. błona śluzowa =======
d = layer_side(Y_M, Y_S, R_MM, (C['musc'], .7))
rnd = random.Random(3)
D = ''
for k in range(34):
    ph = -1.42 + 2.84 * k / 33 + rnd.uniform(-.03, .03)
    x, y = CX + R_MM * math.sin(ph), Y_M + K * R_MM * math.cos(ph) + rnd.uniform(2, 9)
    yb = Y_S + K * R_MM * math.cos(ph) - 3
    while y < yb - 4:
        l = min(yb - y, rnd.uniform(7, 15))
        D += 'M%s %sv%s' % (f(x), f(y), f(l))
        y += l + rnd.uniform(3, 8)
s.path(D, stroke='cc', sw=.7, sop=.17)
s.path(d, fill='url(#%s-cyl)' % FID)
outline_side(Y_M, Y_S, R_MM)
# blaszka mięśniowa odwinięta ku bokowi (pionowy zrolowany brzeg) odsłania blaszkę właściwą
yk = lambda x, y0: y0 + K * math.sqrt(R_MM ** 2 - (x - CX) ** 2)
xa, xb = CX - 9, CX + 19
g1 = [(xa + (xb - xa) * i / 8, yk(xa + (xb - xa) * i / 8, Y_M)) for i in range(9)]
g2 = [(xa + (xb - xa) * i / 8, yk(xa + (xb - xa) * i / 8, Y_S - 9)) for i in range(9)]
dok = poly(g1 + g2[::-1])
s.path(dok, fill='bg')
s.path(dok, fill='art', fop=.2)
s.defs.append('<clipPath id="%s-okn"><path d="%s"/></clipPath>' % (FID, dok))
s.add('<g clip-path="url(#%s-okn)">' % FID)
s.path(poly([(xa, g1[0][1]), (xa, g2[0][1])], False), stroke='cc', sw=7, sop=.12)
s.path(poly([(xb, g1[-1][1]), (xb, g2[-1][1])], False), stroke='cc', sw=13, sop=.12)
s.path(poly([(x, y + 1.2) for x, y in g1], False), stroke='cc', sw=4, sop=.1)
s.add('</g>')
s.path(dok, stroke='cc', sw=1.1, sop=.85)
xr, y0r, y1r = CX + 21.5, yk(CX + 21.5, Y_M) + 1, yk(CX + 21.5, Y_S - 9) - 1
s.path('M%s %sV%s' % (f(xr + 4.6), f(y0r + 3), f(y1r + 1)), stroke='cc', sw=5, sop=.13)
rl = 'M%s %sC%s %s %s %s %s %sL%s %sC%s %s %s %s %s %sZ' % tuple(f(v) for v in (xr - 4, y0r + .8, xr - 3.4, y0r - 2.6, xr + 3.4, y0r - 3.6, xr + 4, y0r - .8, xr + 4.4, y1r - .6, xr + 3.6, y1r + 2.6, xr - 3.6, y1r + 3.2, xr - 4.2, y1r + .6))
s.path(rl, fill='bg')
s.path(rl, fill='musc', fop=.75, stroke='cc', sw=1.1)
s.path('M%s %sV%s' % (f(xr + 2.6), f(y0r + 2), f(y1r)), stroke='cc', sw=2.4, sop=.16)
s.path('M%s %sV%s' % (f(xr - 1.8), f(y0r + 2), f(y1r - .5)), stroke='bg', sw=1.8, sop=.6)
s.path('M%s %sq3.4 1.6 6.6 -.8M%s %sq1.8 .6 3 -.6' % (f(xr - 3.4), f(y0r + 1.2), f(xr - 1), f(y0r + 0)), stroke='cc', sw=.8, sop=.7)
# czoło: blaszka mięśniowa, blaszka właściwa, nabłonek, światło z fałdami
s.path(ell_d(Y_M, R_MM), fill='bg')
s.path(ell_d(Y_M, R_MM), fill=MM[0], fop=MM[1])
s.path(ell_d(Y_M, R_LP), fill='bg')
s.path(ell_d(Y_M, R_LP), fill=MUC[0], fop=.3)
s.path(ell_d(Y_M, R_LP), fill='url(#%s-face)' % FID)


def wavy(r0, amp, n, cy, npts=120):
    pts = []
    for i in range(npts):
        th = 2 * math.pi * i / npts
        r = r0 + amp * math.sin(n * th + .4)
        pts.append((CX + r * math.cos(th), cy + K * r * math.sin(th)))
    return smooth(pts, closed=True)


sw_p = Polygon([(CX + (R_LUM - .5 + 3 * math.sin(7 * t + .4)) * math.cos(t) * 1.12, Y_M + K * (R_LUM - .5 + 3 * math.sin(7 * t + .4)) * math.sin(t) * 1.12) for t in [2 * math.pi * i / 160 for i in range(160)]]).buffer(0)
nab = sw_p.buffer(2.3)
osn = sw_p.buffer(1.2)
rg = lambda g: smooth([p for p in list(g.simplify(.12).exterior.coords)[:-1]], closed=True)
s.path(rg(nab), fill='bg')
s.path(rg(nab), fill='art', fop=.85, stroke='cc', sw=.7)
s.path(rg(sw_p), fill='bg')
s.path(rg(sw_p), fill='url(#%s-lum)' % FID, stroke='cc', sw=1)
s.path(ell_d(Y_M, R_LP), stroke='cc', sw=.8, sop=.5)
s.path(ell_d(Y_M, R_MM), stroke='cc', sw=1.5)

s.text(35, 66, ['błona', 'śluzowa', 'właściwa'])
y0, y1 = 55, 107
s.path('M95 %sQ91 %s 91 %sV%sQ91 %s 86.5 %sQ91 %s 91 %sV%sQ91 %s 95 %s' % tuple(f(v) for v in (y0, y0, y0 + 4, 81 - 5, 81, 81, 81, 81 + 5, y1 - 4, y1, y1)), stroke='cc', sw=1.4)
# oś przewodu
s.path('M%s %sL%s 12' % (f(CX), f(Y_M - 3), f(CX)), stroke='cc', sw=1.2, sop=.55, extra='stroke-dasharray:4 3')
s.text(CX + 7, 16, [('oś przewodu', 11.5, 500, .75)])
# ======= klamry: trzy warstwy główne =======
BX = 28
groups = [(1, Y_M - K * R_MM, Y_C), (2, Y_C, Y_O), (3, Y_O, Y_B + K * R_SER)]
for n, y0, y1 in groups:
    y0 += 2
    y1 -= 2
    s.path('M%s %sH%sV%sH%s' % (f(BX + 6), f(y0), f(BX), f(y1), f(BX + 6)), stroke='cc', sw=1.6)
    ym = (y0 + y1) / 2
    s.path('M%s %sH%s' % (f(BX), f(ym), f(BX - 5)), stroke='cc', sw=1.6)
    s.num(BX - 13, ym, n, r=8, fill='hi', size=12)

# ======= podpisy =======
LX = 248
labs = [
    # (tekst, y pierwszej linii, cel)
    (['światło'], 26, (CX - 4, Y_M + 1), 'L'),
]
# „światło” po lewej (nad klamrą)
s.text(50, 40, ['światło'], anchor='start')
s.leader([(96, 44), (CX - 6, Y_M)])


def tgt(r, th, cy):
    return (CX + r * math.cos(th), cy + K * r * math.sin(th))


s.text(LX, 26, ['nabłonek'])
npt = min(osn.exterior.coords, key=lambda p: abs(math.atan2((p[1] - Y_M) / K, p[0] - CX) + .75))
s.leader([(LX - 3, 22), npt])
s.text(LX, 50, ['blaszka właściwa'])
s.leader([(LX - 3, 46), tgt((R_EPI + R_LP) / 2, -.55, Y_M)])
s.text(LX, 74, ['blaszka mięśniowa', 'błony śluzowej'])
s.leader([(LX - 3, 76), tgt((R_LP + R_MM) / 2, .12, Y_M)])
s.text(LX, 130, ['tkanka podśluzowa', ('wiotka; biegną w niej', 11.5, 500, .8), ('naczynia', 11.5, 500, .8)])
s.leader([(LX - 3, 126), (CX + R_SUB - 8, 140)])
s.text(LX, 184, ['warstwa okrężna', ('wewnętrzna; włókna', 11.5, 500, .8), ('poprzecznie do osi', 11.5, 500, .8)])
s.leader([(LX - 3, 180), (CX + R_CIRC - 8, 196)])
s.text(LX, 236, ['warstwa podłużna', ('zewnętrzna; włókna', 11.5, 500, .8), ('wzdłuż osi przewodu', 11.5, 500, .8)])
s.leader([(LX - 3, 232), (CX + R_LONG - 7, 244)])
s.text(LX, 290, ['tkanka', 'podsurowicza'])
s.leader([(LX - 3, 286), tgt((R_LONG + R_SUBS) / 2 + .2, -.12, Y_O)])
s.text(LX, 334, ['błona surowicza', ('= blaszka trzewna', 11.5, 500, .8), ('otrzewnej', 11.5, 500, .8)])
s.leader([(LX - 3, 330), (CX + R_SER - 8, 322)])

# ======= legenda: trzy warstwy =======
LY = 430
s.path('M10 %sH370' % (LY - 36), stroke='cc', sw=1, sop=.25)
s.text(10, LY - 18, ['Trzy warstwy ściany – od światła ku obwodowi:'], size=12.5, weight=700, halo=False)
leg = [(1, 'błona śluzowa z tkanką podśluzową'), (2, 'błona mięśniowa'),
       (3, 'błona surowicza z tkanką podsurowiczą (w jamie brzusznej);')]
for i, (n, t) in enumerate(leg):
    y = LY + i * 18
    s.num(18, y - 4, n, r=7.6, fill='hi', size=11.5)
    s.text(32, y, [t], size=12.5, weight=600, halo=False)
s.text(32, LY + 3 * 18 - 3, ['poza jamą brzuszną zamiast niej – błona zewnętrzna'], size=11.5, weight=500, op=.8, halo=False)

s.save(OUT)
print('ok', OUT)
