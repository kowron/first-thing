# Rycina wzor-uzebienia: łuki zębowe stałe (szczęka u góry, żuchwa u dołu – jak „otwarte usta”, od strony żucia)
# + mniejszy schemat uzębienia mlecznego; wzór zębowy.
import math
import o2lib as L
from o2lib import V, path, circle, text, leader, NAME, NOTE, HALO

FID = 'wzor-uzebienia'
CX = 190

COL = {'I': 'ven', 'C': 'art', 'P': 'grn', 'M': 'yel'}

# kształty powierzchni żucia w układzie (u – ku tyłowi łuku, v – na zewnątrz łuku), w [-1,1]
SH = {
    'I': [(-1, .3), (-.86, .78), (-.35, 1), (.35, 1), (.86, .78), (1, .3), (.72, -.25), (.32, -.74), (0, -.95),
          (-.32, -.74), (-.72, -.25)],
    'C': [(-1, .12), (-.62, .74), (0, 1), (.62, .74), (1, .12), (.62, -.6), (0, -.96), (-.62, -.6)],
    'P': [(-1, 0), (-.86, .64), (-.42, .98), (.42, .98), (.86, .64), (1, 0), (.86, -.6), (.42, -.95), (-.42, -.95),
          (-.86, -.6)],
    'MU': [(-1, .5), (-.78, .94), (.22, 1), (.9, .8), (1, -.2), (.82, -.9), (-.12, -1), (-.86, -.78)],
    'ML': [(-1, 0), (-.95, .78), (-.6, 1), (.6, 1), (.95, .78), (1, 0), (.95, -.78), (.6, -1), (-.6, -1), (-.95, -.78)],
}


def detail(kind, ncusp=4):
    """-> (bruzdy: lista linii, guzki: lista (u,v,ru,rv))"""
    if kind == 'I':
        return [[(-.8, .42), (0, .5), (.8, .42)]], [(0, -.55, .3, .22)]
    if kind == 'C':
        return [[(-.88, .12), (0, .22), (.88, .12)], [(0, .9), (0, .22), (0, -.8)]], [(0, .22, .3, .3)]
    if kind == 'P':
        return [[(-.66, .48), (-.42, .05), (.42, .05), (.66, .48)], [(-.42, .05), (-.66, -.4)], [(.42, .05), (.66, -.4)]], \
               [(0, .5, .45, .3), (0, -.45, .42, .28)]
    if kind == 'MU':
        g = [[(-.62, .95), (-.42, .3), (.38, .25), (.28, .95)], [(-.42, .3), (-.3, -.25), (.52, -.3), (.62, -.95)]]
        c = [(-.55, .55, .3, .3), (.5, .55, .28, .28), (-.48, -.55, .34, .3), (.5, -.62, .24, .22)]
        if ncusp == 3:
            c = c[:3]
        return g, c
    if kind == 'ML':
        g = [[(-.82, 0), (-.25, .02), (.3, -.02), (.82, .05)], [(-.15, .95), (-.12, 0), (-.08, -.95)]]
        if ncusp == 5:
            g.append([(.3, -.02), (.55, .55)])
            c = [(-.6, .55, .28, .28), (.12, .58, .26, .26), (.72, .46, .2, .2), (-.52, -.55, .3, .3), (.45, -.55, .3, .3)]
        else:
            c = [(-.55, .55, .32, .3), (.5, .55, .3, .3), (-.52, -.55, .3, .3), (.48, -.55, .3, .3)]
        return g, c
    return [], []


# ---------- łuki ----------
def ellipse_curve(a, b, ext=80, n=600):
    """połowa elipsy (od przodu do tyłu, prawa połowa rysunku) + krótkie przedłużenie prosto."""
    pts = []
    for i in range(n + 1):
        th = math.pi / 2 * i / n
        pts.append((a * math.sin(th), b * (1 - math.cos(th))))
    for i in range(1, 41):
        pts.append((a, b + ext * i / 40))
    return pts


def parab_curve(c, umax=120, n=600):
    return [(umax * i / n, c * (umax * i / n) ** 2) for i in range(n + 1)]


def place(curve, widths, gap):
    """-> lista (s_center) i funkcja pozycji (punkt, styczna) po długości łuku."""
    cum = [0]
    for i in range(1, len(curve)):
        cum.append(cum[-1] + math.dist(curve[i - 1], curve[i]))

    def at(s):
        for i in range(1, len(cum)):
            if cum[i] >= s:
                t = (s - cum[i - 1]) / (cum[i] - cum[i - 1])
                x = curve[i - 1][0] + (curve[i][0] - curve[i - 1][0]) * t
                y = curve[i - 1][1] + (curve[i][1] - curve[i - 1][1]) * t
                dx, dy = curve[i][0] - curve[i - 1][0], curve[i][1] - curve[i - 1][1]
                m = math.hypot(dx, dy)
                return (x, y), (dx / m, dy / m)
        raise ValueError('łuk za krótki')
    centers = []
    s = gap / 2
    for w in widths:
        centers.append(s + w / 2)
        s += w + gap
    return centers, at


def arch(teeth, curve, origin, front_up, scale, gap=1.0, lower=False):
    """teeth: lista (rodzaj, kształt, w_mm, d_mm, ncusp). -> lista słowników zębów (obie połowy)."""
    widths = [t[2] * scale for t in teeth]
    centers, at = place(curve, widths, gap)
    out = []
    for side in (1, -1):  # 1 = prawa połowa rysunku (lewa strona ciała), -1 = lewa połowa rysunku
        for k, (cat, shp, w, d, nc) in enumerate(teeth):
            (x, y), (tx, ty) = at(centers[k])
            if not front_up:
                y = -y
                ty = -ty
            # zewnętrzna normalna
            if front_up:
                nx, ny = ty, -tx
            else:
                nx, ny = -ty, tx
            px, py = origin[0] + side * x, origin[1] + y
            txs, nxs = side * tx, side * nx
            out.append({'cat': cat, 'shp': shp, 'c': (px, py), 't': (txs, ty), 'n': (nxs, ny),
                        'w': w * scale, 'd': d * scale, 'nc': nc, 'num': k + 1, 'side': side})
    return out


def loc(T, u, v, su=1.0, sv=1.0):
    x = T['c'][0] + u * T['w'] / 2 * su * T['t'][0] + v * T['d'] / 2 * sv * T['n'][0]
    y = T['c'][1] + u * T['w'] / 2 * su * T['t'][1] + v * T['d'] / 2 * sv * T['n'][1]
    return (x, y)


ACC = {'out': {}, 'cusp': [], 'gro': [], 'gro_s': []}


def ell_d(cx, cy, rx, ry, ang):
    ca, sa = math.cos(ang), math.sin(ang)
    x1, y1 = cx - rx * ca, cy - rx * sa
    x2, y2 = cx + rx * ca, cy + rx * sa
    r = '%s %s %s' % (L.f(rx), L.f(ry), L.f(math.degrees(ang)))
    return 'M%s %sA%s 1 0 %s %sA%s 1 0 %s %sZ' % (L.f(x1), L.f(y1), r, L.f(x2), L.f(y2), r, L.f(x1), L.f(y1))


def draw_tooth(T, small=False):
    pts = [loc(T, u, v) for u, v in SH[T['shp']]]
    ACC['out'].setdefault(T['cat'], []).append(L.cr_ds(pts))
    g, c = detail(T['shp'], T['nc'])
    ang = math.atan2(T['t'][1], T['t'][0])
    for u, v, ru, rv in c:
        x, y = loc(T, u, v)
        ACC['cusp'].append(ell_d(x, y, ru * T['w'] / 2, rv * T['d'] / 2, ang))
    for line in g:
        ACC['gro_s' if small else 'gro'].append(L.cr_ds([loc(T, u, v) for u, v in line], closed=False))


# ---------- dane ----------
S = 3.0  # px na mm
UPPER = [('I', 'I', 8.5, 7.0, 0), ('I', 'I', 6.6, 6.2, 0), ('C', 'C', 7.6, 8.0, 0), ('P', 'P', 7.0, 9.2, 0),
         ('P', 'P', 6.8, 9.0, 0), ('M', 'MU', 10.2, 11.0, 4), ('M', 'MU', 9.2, 11.0, 4), ('M', 'MU', 8.4, 10.0, 3)]
LOWER = [('I', 'I', 5.4, 6.0, 0), ('I', 'I', 5.9, 6.4, 0), ('C', 'C', 7.0, 7.6, 0), ('P', 'P', 7.0, 7.8, 0),
         ('P', 'P', 7.2, 8.2, 0), ('M', 'ML', 11.0, 10.4, 5), ('M', 'ML', 10.4, 10.0, 4), ('M', 'ML', 10.0, 9.6, 4)]
UP_D = [('I', 'I', 6.5, 5.0, 0), ('I', 'I', 5.2, 4.4, 0), ('C', 'C', 7.0, 6.6, 0), ('M', 'MU', 7.3, 8.4, 3),
        ('M', 'MU', 8.6, 9.6, 4)]
LO_D = [('I', 'I', 4.2, 4.0, 0), ('I', 'I', 4.6, 4.2, 0), ('C', 'C', 5.4, 5.6, 0), ('M', 'ML', 7.8, 7.0, 4),
        ('M', 'ML', 9.6, 8.6, 5)]

Y_UP = 87        # przód łuku górnego (środki zębów)
Y_LO = 446       # przód łuku dolnego
up = arch(UPPER, ellipse_curve(30 * S, 40 * S, 60), (CX, Y_UP), True, S)
lo = arch(LOWER, parab_curve(0.052 / S, 160), (CX, Y_LO), False, S)

SD = 2.3
Y_UPD = 526
Y_LOD = 664
upd = arch(UP_D, ellipse_curve(19 * SD, 21 * SD, 30), (118, Y_UPD), True, SD, gap=.9)
lod = arch(LO_D, parab_curve(0.07 / SD, 80), (118, Y_LOD), False, SD, gap=.9)

H = 708

body, shad, lab = [], [], []
for T in up + lo:
    draw_tooth(T)
for T in upd + lod:
    draw_tooth(T, small=True)
# wał dziąsła pod zębami (tło, bez podpisu)
from shapely.geometry import LineString
gum = []
for arc, pad in ((up, 7), (lo, 7), (upd, 5.5), (lod, 5.5)):
    R = [t for t in arc if t['side'] == 1]
    Lh = [t for t in arc if t['side'] == -1][::-1]
    cl = [t['c'] for t in Lh] + [t['c'] for t in R]
    dmax = max(t['d'] for t in arc)
    g = LineString(L.smooth(cl, closed=False, n=6)).buffer(dmax / 2 + pad, cap_style=1, quad_segs=10)
    gum.append(L.geom_d(g, .2))
body.append(path(''.join(gum), fill='musc', fop=.17, stroke='musc', sw=1, sop=.35))
defs = ''
for cat, ds in ACC['out'].items():
    defs += '<path id="%s-t%s" d="%s"/>' % (FID, cat, ''.join(ds))
uses = ''.join('<use href="#%s-t%s"/>' % (FID, cat) for cat in ACC['out'])
body.append('<g transform="translate(.9 1.3)" style="fill:currentColor;fill-opacity:.1">%s</g>' % uses)
body.append('<g style="fill:%s">%s</g>' % (V['bg'], uses))
for cat in ACC['out']:
    body.append('<use href="#%s-t%s" style="fill:%s;fill-opacity:.36;stroke:%s;stroke-width:1.2;stroke-linejoin:round"/>' % (FID, cat, V[COL[cat]], V[COL[cat]]))
body.append(path(''.join(ACC['cusp']), fill='bg', op=.55))
body.append(path(''.join(ACC['gro']), stroke='cc', sw=.75, op=.42))
body.append(path(''.join(ACC['gro_s']), stroke='cc', sw=.6, op=.42))

# numery 1–8 na zewnątrz łuku stałego
for arc in (up, lo):
  dm = max(t['d'] for t in arc) / 2 + 7 + 7.5
  for T in arc:
    x, y = T['c'][0] + T['n'][0] * dm, T['c'][1] + T['n'][1] * dm + 4
    lab.append(text(x, y, [(str(T['num']), 'font-size:11.5px;font-weight:600;opacity:.62')], anchor='middle'))

# linie pośrodkowe
for y0, y1 in ((Y_UP - 30, Y_UP + 40), (Y_LO - 40, Y_LO + 30)):
    lab.append(path('M%s %sL%s %s' % (CX, y0, CX, y1), stroke='cc', sw=1, op=.35, extra='stroke-dasharray:3 3'))

# napisy w środku łuków
lab.append(text(CX, 156, ['szczęka', ('łuk: połowa elipsy', NOTE)], anchor='middle'))
lab.append(text(CX, 372, ['żuchwa', ('łuk: parabola', NOTE)], anchor='middle'))

# wzór zębowy (ułamek) między łukami
FX = [CX - 52, CX - 37.5, CX - 23, CX - 8.5, CX + 8.5, CX + 23, CX + 37.5, CX + 52]
LET = ['M', 'P', 'C', 'I', 'I', 'C', 'P', 'M']
NUM = ['3', '2', '1', '2', '2', '1', '2', '3']
FY = 266
for x, l_, n_ in zip(FX, LET, NUM):
    lab.append('<text x="%s" y="%s" text-anchor="middle" style="font-size:13px;font-weight:750;fill:%s">%s</text>' % (L.f(x), FY - 17, V[COL[l_]], l_))
    lab.append('<text x="%s" y="%s" text-anchor="middle" style="font-size:14px;font-weight:650;fill:currentColor">%s</text>' % (L.f(x), FY + 1, n_))
    lab.append('<text x="%s" y="%s" text-anchor="middle" style="font-size:14px;font-weight:650;fill:currentColor">%s</text>' % (L.f(x), FY + 23, n_))
lab.append(path('M%s %sL%s %s' % (CX - 62, FY + 6.5, CX + 62, FY + 6.5), stroke='cc', sw=1.4))
lab.append(path('M%s %sL%s %s' % (CX, FY - 30, CX, FY + 28), stroke='cc', sw=1, op=.5))
lab.append(text(CX, FY + 46, [('8 × 4 = 32', 'font-size:12.5px;font-weight:700')], anchor='middle'))
lab.append(text(10, FY - 6, [('strona', NOTE), ('prawa', NOTE)]))
lab.append(text(370, FY - 6, [('strona', NOTE), ('lewa', NOTE)], anchor='end'))

# legenda
LY = 40
xs = 10
for cat, nm in (('I', 'siekacze'), ('C', 'kły'), ('P', 'przedtrzonowe'), ('M', 'trzonowe')):
    c = COL[cat]
    lab.append('<rect x="%s" y="%s" width="13" height="13" rx="3.5" style="fill:%s;fill-opacity:.42;stroke:%s;stroke-width:1.2"/>' % (L.f(xs), LY - 10.5, V[c], V[c]))
    lab.append('<text x="%s" y="%s" style="font-size:12.5px;font-weight:750;fill:%s">%s</text>' % (L.f(xs + 18), LY, V[c], cat))
    wl = L.tw(cat, 12.5, 750)
    lab.append(text(xs + 18 + wl + 4, LY, [nm]))
    xs += 18 + wl + 4 + L.tw(nm) + 15

# nagłówki sekcji
lab.append(text(10, 18, [('Uzębienie stałe – 32 zęby', 'font-size:14px;font-weight:750')]))
lab.append(text(10, 436, [('numery 1–8:', NOTE), ('od siekacza', NOTE), ('przyśrodkowego', NOTE)]))
SEP = 484
lab.append(path('M10 %sL370 %s' % (SEP, SEP), stroke='cc', sw=1, op=.2))
lab.append(text(10, SEP + 22, [('Uzębienie mleczne – 20 zębów', 'font-size:14px;font-weight:750')]))

# mleczne – opis z prawej
MX = 216
lab.append(text(MX, SEP + 50, ['w każdej połowie', 'szczęki i żuchwy:']))
items = [('ven', 'siekacze', '2'), ('art', 'kieł', '1'), ('yel', 'trzonowe mleczne', '2')]
for i, (c, nm, n_) in enumerate(items):
    y = SEP + 84 + i * 20
    lab.append('<rect x="%s" y="%s" width="13" height="13" rx="3.5" style="fill:%s;fill-opacity:.42;stroke:%s;stroke-width:1.2"/>' % (MX, y - 10.5, V[c], V[c]))
    lab.append(text(MX + 18, y, [n_ + ' ' + nm]))
lab.append(text(MX, SEP + 150, [('id2 cd1 md2', 'font-size:13.5px;font-weight:750'), ('5 × 4 = 20', 'font-size:12.5px;font-weight:700')], lh=17))
lab.append(text(MX, SEP + 186, [('brak przedtrzonowców –', NOTE), ('na ich miejscu zęby', NOTE), ('trzonowe mleczne', NOTE)]))
# napisy w małych łukach
lab.append(text(118, 566, [('szczęka', NOTE)], anchor='middle'))
lab.append(text(118, 632, [('żuchwa', NOTE)], anchor='middle'))

svg = L.svg(FID, H, 'Wzór uzębienia – łuki zębowe stałe i mleczne od strony powierzchni żucia',
            '\n'.join(body) + '\n' + '\n'.join(lab), defs)
L.write(FID, svg)
print('ok')
