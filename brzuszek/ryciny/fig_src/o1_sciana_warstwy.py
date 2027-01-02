import sys, os, math
sys.path.insert(0, os.path.dirname(__file__))
from o1_lib import Svg, C, f, lingrad, radgrad, HALO, smooth

FID = 'sciana-warstwy'
OUT = os.path.join(os.path.dirname(__file__), '../../data/notatka/fig/%s.svg' % FID)
H = 490
s = Svg(FID, H, 'Warstwy ściany przewodu pokarmowego odsłonięte schodkowo: błona śluzowa z tkanką podśluzową, błona mięśniowa, błona surowicza')

CX = 142
K = 0.42
# promienie (od światła ku obwodowi)
R_LUM, R_EPI, R_LP, R_MM = 15, 21, 35, 42
R_SUB, R_CIRC, R_LONG, R_SUBS, R_SER = 58, 73, 84, 88, 93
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
# połysk błony surowiczej

outline_side(Y_O, Y_B, R_SER)
# czoło: tkanka podsurowicza + błona surowicza (pierścień)
s.path(ring_d(Y_O, R_SER, R_LONG), fill=SER[0], fop=.75, extra='fill-rule:evenodd')
s.path(ring_d(Y_O, R_SUBS, R_LONG), fill=SUBS[0], extra='fill-rule:evenodd')
s.path(ell_d(Y_O, R_SUBS), stroke='cc', sw=.8, sop=.5)
s.path(ell_d(Y_O, R_SER), stroke='cc', sw=1.6)

s.path(ell_d(Y_O, R_LONG + 2.5), stroke='cc', sw=7, sop=.13)
s.path(ell_d(Y_O, R_LONG + 1), stroke='cc', sw=3, sop=.12)
# ======= 4. warstwa podłużna =======
d = layer_side(Y_L, Y_O, R_LONG, MUSC_L)
# włókna podłużne (wzdłuż osi)
for deg in range(-78, 79, 9):
    ph = math.radians(deg)
    x = CX + R_LONG * math.sin(ph)
    ytop = Y_L + K * R_LONG * math.cos(ph)
    ybot = Y_O + K * R_LONG * math.cos(ph)
    s.path('M%s %sL%s %s' % (f(x), f(ytop + 1), f(x), f(ybot - 1)), stroke='cc', sw=.9, sop=.28)
s.path(d, fill='url(#%s-cyl)' % FID)
outline_side(Y_L, Y_O, R_LONG)
# czoło: przekrój warstwy podłużnej (włókna przecięte – kropki)
s.path(ring_d(Y_L, R_LONG, R_CIRC), fill=MUSC_L[0], fop=MUSC_L[1] + .1, extra='fill-rule:evenodd')
for i in range(40):
    th = 2 * math.pi * i / 40
    for rr in (76.5, 80.5):
        th2 = th + (math.pi / 40 if rr > 78 else 0)
        s.circle(CX + rr * math.cos(th2), Y_L + K * rr * math.sin(th2), .9, fill='cc', fop=.4)
s.path(ell_d(Y_L, R_LONG), stroke='cc', sw=1.5)

s.path(ell_d(Y_L, R_CIRC + 2.5), stroke='cc', sw=7, sop=.13)
s.path(ell_d(Y_L, R_CIRC + 1), stroke='cc', sw=3, sop=.12)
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
s.path(ring_d(Y_C, R_CIRC, R_SUB), fill=MUSC_C[0], fop=MUSC_C[1] + .08, extra='fill-rule:evenodd')
for rr in (62, 66, 70):
    s.path(ell_d(Y_C, rr), stroke='cc', sw=.8, sop=.3)
s.path(ell_d(Y_C, R_CIRC), stroke='cc', sw=1.5)

s.path(ell_d(Y_C, R_SUB + 2.5), stroke='cc', sw=7, sop=.13)
s.path(ell_d(Y_C, R_SUB + 1), stroke='cc', sw=3, sop=.12)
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

s.path(ell_d(Y_S, R_MM + 2.5), stroke='cc', sw=7, sop=.13)
s.path(ell_d(Y_S, R_MM + 1), stroke='cc', sw=3, sop=.12)
# ======= 1. błona śluzowa =======
d = layer_side(Y_M, Y_S, R_MM, MUC)
s.path(d, fill='url(#%s-cyl)' % FID)
outline_side(Y_M, Y_S, R_MM)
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


s.path(wavy(R_EPI - .5, 3, 7, Y_M), fill=C['art'], fop=.62)
s.path(wavy(R_LUM - .5, 3, 7, Y_M), fill='bg')
s.path(wavy(R_LUM - .5, 3, 7, Y_M), fill='url(#%s-lum)' % FID, stroke='cc', sw=1.1)
s.path(ell_d(Y_M, R_LP), stroke='cc', sw=.8, sop=.5)
s.path(ell_d(Y_M, R_MM), stroke='cc', sw=1.5)

s.text(40, 98, ['błona', 'śluzowa'])
s.leader([(84, 104), (CX - 30, 106)])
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
s.leader([(LX - 3, 22), tgt(R_LUM + 2.6, -1.15, Y_M)])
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
s.leader([(LX - 3, 286), tgt((R_LONG + R_SUBS) / 2, .2, Y_O)])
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
