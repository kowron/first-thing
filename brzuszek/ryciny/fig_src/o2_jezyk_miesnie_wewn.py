# Rycina jezyk-miesnie-wewn: przekrój czołowy trzonu języka – rozcięgno, przegroda, 4 mięśnie wewnętrzne.
import math, random
import o2lib as L
from o2lib import V, P, Polygon, LineString, Point, box, unary_union, geom_d, path, circle, text, leader, NAME, NOTE, HALO
from shapely.geometry import MultiLineString

FID = 'jezyk-miesnie-wewn'
CX = 190
random.seed(3)

# ---------- obrys przekroju (powierzchnia błony śluzowej), prawa połowa, potem odbicie ----------
RH = [(190, 74.5), (194, 71), (204, 69.5), (230, 70.5), (262, 76.5), (292, 88.5), (314, 104), (326, 124), (328, 146),
      (320, 166), (304, 181), (282, 191), (258, 197.5), (238, 201.5), (227, 205), (222.5, 214), (220.5, 232), (220, 252)]
LH = [(2 * CX - x, y) for x, y in RH[::-1]]
OUTLINE = LH[:-1] + RH  # od dołu lewej strony pnia, przez grzbiet, do dołu prawej
out_pts = L.smooth(OUTLINE, closed=False, n=10)
YCUT = 252
OUT = P(out_pts + [(out_pts[-1][0], YCUT + 2), (out_pts[0][0], YCUT + 2)])

MUC_T = 2.5
INNER = OUT.buffer(-MUC_T)
INNER = INNER.union(box(CX - 30, 236, CX + 30, YCUT + 2).intersection(OUT))  # pień: bez błony śluzowej przy przecięciu
MUC = OUT.difference(INNER)

# strefa grzbietowa (rozcięgno i m. podłużny górny – od brzegu do brzegu po stronie górnej)
DZ = P([(30, 40), (350, 40), (350, 150), (322, 150), (300, 120), (190, 112), (80, 120), (58, 150), (30, 150)])
# błona śluzowa grzbietu grubsza niż powierzchni dolnej
INNER = INNER.difference(OUT.difference(OUT.buffer(-4.4)).intersection(DZ))
MUC = OUT.difference(INNER)
APO_T = 4.2
APO = INNER.difference(INNER.buffer(-APO_T)).intersection(DZ)
SLM_T = 15
SLM_ZONE = P([(30, 40), (350, 40), (350, 160), (330, 160), (312, 112), (190, 100), (68, 112), (50, 160), (30, 160)])
SLM = INNER.buffer(-APO_T).difference(INNER.buffer(-APO_T - SLM_T)).intersection(SLM_ZONE)
# na brzegach cieńszy: przytnij do strefy
CORE = INNER.difference(APO).difference(SLM)

# mięśnie bródkowo-językowe (zewnętrzne): pień + wachlarz w głębi języka po obu stronach przegrody
GG = P(L.smooth([(CX - 28, YCUT + 2), (CX - 29, 232), (CX - 33, 206), (CX - 40, 176), (CX - 42, 150), (CX - 36, 124),
                 (CX - 20, 112), (CX, 110), (CX + 20, 112), (CX + 36, 124), (CX + 42, 150), (CX + 40, 176),
                 (CX + 33, 206), (CX + 29, 232), (CX + 28, YCUT + 2)], closed=False, n=8)).intersection(CORE)
# m. podłużny dolny – parzysty, przy powierzchni dolnej, bocznie od bródkowo-językowego
ILM = []
for s in (-1, 1):
    cx, cy = CX + s * 60, 182
    pts = [(cx + 18 * math.cos(a) - s * 2.2 * math.sin(a), cy + 9.5 * math.sin(a)) for a in [i * math.pi / 18 for i in range(36)]]
    ILM.append(P(pts))
ILMU = unary_union(ILM)
# przegroda: pionowa blaszka w płaszczyźnie pośrodkowej, nie sięga powierzchni
SEPT = P(L.smooth([(CX, 108), (CX + 1.6, 120), (CX + 2, 160), (CX + 1.7, 200), (CX, 220), (CX - 1.7, 200), (CX - 2, 160),
                   (CX - 1.6, 120)], n=8))

# ---------- włókna ----------
# poprzeczne: od przegrody ku brzegom, przy brzegach rozchylone ku grzbietowi i ku powierzchni dolnej
trans = []
core_t = CORE.difference(ILMU.buffer(1.2)).buffer(-1.0)
for y0 in [117 + i * 6.8 for i in range(13)]:
    for s in (-1, 1):
        pts = []
        for k in range(0, 61):
            t = k / 60
            x = CX + s * (2.5 + t * 150)
            # rozchylenie: górne włókna ku górze, dolne ku dołowi przy brzegach
            spread = (y0 - 150) / 40.0
            y = y0 + spread * 26 * t ** 2.2
            pts.append((x, y))
        ln = LineString(pts).intersection(core_t)
        if not ln.is_empty:
            trans.append(geom_d(ln, .1))
# pionowe: od grzbietu do powierzchni dolnej, najgęściej przy brzegach
vert = []
xs = []
x = 64
while x < CX - 40:
    xs.append(x)
    x += 4.2 + 5.5 * (x - 64) / 90
for xx in xs:
    for s in (-1, 1):
        X = CX + s * (CX - xx)
        ln = LineString([(X + s * 0.0, 60), (X - s * 3.5, 215)])
        ln = ln.intersection(CORE.union(SLM).difference(ILMU.buffer(1)).difference(GG).buffer(-.6))
        if not ln.is_empty:
            vert.append(geom_d(ln, .1))
# podłużne (przekroje): kropki w m. podłużnym górnym i dolnym
dots = []


def fill_dots(poly, step=4.6, r=1.15):
    minx, miny, maxx, maxy = poly.bounds
    yy = miny + step / 2
    row = 0
    while yy < maxy:
        xx = minx + (step / 2 if row % 2 else 0)
        while xx < maxx:
            jx, jy = random.uniform(-.7, .7), random.uniform(-.6, .6)
            p = Point(xx + jx, yy + jy)
            if poly.buffer(-r - .4).contains(p):
                dots.append('M%s %sa%s %s 0 1 0 .01 0Z' % (L.f(p.x - r), L.f(p.y), L.f(r), L.f(r)))
            xx += step
        yy += step * .86
        row += 1


fill_dots(SLM)
for e in ILM:
    fill_dots(e, 3.9, 1.05)
# włókna bródkowo-językowego: wachlarz od dołu ku grzbietowi
gg = []
for s in (-1, 1):
    for k in range(6):
        t = k / 5
        top = (CX + s * (6 + 30 * t), 112 + 8 * t)
        ln = LineString(L.smooth([(CX + s * 9, YCUT), (CX + s * (12 + 8 * t), 214), (CX + s * (10 + 26 * t), 170), top],
                                 closed=False, n=8)).intersection(GG.buffer(-1.2))
        if not ln.is_empty:
            gg.append(geom_d(ln, .1))

# brodawki na grzbiecie: drobne wypustki
pap = []
top_line = [p for p in out_pts if p[1] < 150]
for i in range(2, len(top_line) - 2, 2):
    x0, y0 = top_line[i - 1]
    x1, y1 = top_line[i + 1]
    xm, ym = top_line[i]
    if abs(xm - CX) < 6:
        continue
    dx, dy = x1 - x0, y1 - y0
    m = math.hypot(dx, dy) or 1
    nx, ny = dy / m, -dx / m
    if Point(xm + nx * 2, ym + ny * 2).within(OUT):
        nx, ny = -nx, -ny
    h = 2.0 if abs(xm - CX) < 120 else 1.2
    pap.append('M%s %sQ%s %s %s %s' % (L.f(xm - dx / m * 1.3), L.f(ym - dy / m * 1.3), L.f(xm + nx * h * 2), L.f(ym + ny * h * 2),
                                        L.f(xm + dx / m * 1.3), L.f(ym + dy / m * 1.3)))

# ---------- rysowanie ----------
defs = L.lin_grad(FID + '-sh', [(0, 'cc', 0), (.6, 'cc', 0), (1, 'cc', .1)], 0, 0, 0, 1)
b = []
# cień
from shapely import affinity
sh = affinity.translate(OUT, 2.5, 3.5).difference(OUT)
b.append(path(geom_d(sh), fill='cc', fop=.07))
b.append(path(geom_d(MUC), fill='soft'))
b.append(path(geom_d(INNER), fill='bg'))
b.append(path(geom_d(INNER), fill='musc', fop=.2))
b.append(path(geom_d(GG), fill='cc', fop=.06))
b.append(path(geom_d(SLM), fill='musc', fop=.28))
b.append(path(''.join(geom_d(e) for e in ILM), fill='musc', fop=.34))
b.append(path(''.join(gg), stroke='cc', sw=.9, op=.3))
b.append(path(''.join(trans), stroke='musc', sw=1.35))
b.append(path(''.join(vert), stroke='mix', sw=1.15, op=.8))
b.append(path(''.join(dots), fill='art'))
b.append(path(''.join(geom_d(e) for e in ILM), stroke='art', sw=1, op=.6))
b.append(path(geom_d(APO), fill='bone'))
b.append(path(geom_d(APO), stroke='cc', sw=.8, op=.45))
b.append(path(geom_d(SEPT), fill='bone', stroke='cc', sw=1, sop=.6))
b.append(path(''.join(pap), fill='soft', stroke='cc', sw=.8, sop=.5))
b.append(path(geom_d(OUT), fill='url(#%s-sh)' % FID))
outline_open = LineString(out_pts)
b.append(path(L.poly_d(out_pts, closed=False), stroke='cc', sw=2))
# linia przecięcia pnia (falista)
wv = [(CX - 31 + i, YCUT + 1.4 * math.sin(i / 5)) for i in range(0, 63, 2)]
b.append(path(L.poly_d(wv, closed=False), stroke='cc', sw=1, op=.5, extra='stroke-dasharray:3 2.5'))

# ---------- numery mięśni ----------
lab = []


def badge(x, y, n, halo=True):
    s = circle(x, y, 8.6, fill='bg', stroke='cc', sw=1.4)
    s += '<text x="%s" y="%s" text-anchor="middle" style="fill:currentColor;font-size:12.5px;font-weight:750">%s</text>' % (L.f(x), L.f(y + 4.4), n)
    return s


lab.append(badge(118, 92, '1'))
lab.append(badge(CX - 60, 182, '2'))
lab.append(badge(CX + 60, 182, '2'))
lab.append(badge(98, 148, '3'))
lab.append(badge(300, 145, '4'))

# ---------- napisy ----------
lab.append(text(10, 16, [('przekrój czołowy trzonu języka', NOTE)]))
lab.append(text(370, 16, [('góra – grzbiet', NOTE)], anchor='end'))
lab.append(text(36, 44, ['błona śluzowa']))
lab.append(leader([(62, 48), (80, 96)]))
lab.append(text(CX, 44, ['bruzda pośrodkowa'], anchor='middle'))
lab.append(leader([(CX, 49), (CX, 72.5)]))
lab.append(text(344, 44, ['rozcięgno języka'], anchor='end'))
lab.append(leader([(300, 48), (276, 82)]))
lab.append(text(150, 232, ['przegroda', 'języka'], anchor='end'))
lab.append(leader([(154, 228), (CX - 0.5, 196)]))
lab.append(text(234, 226, ['mięsień bródkowo-', '-językowy', ('(zewnętrzny)', NOTE)]))
lab.append(leader([(230, 222), (205, 226)]))
lab.append(text(22, 214, [('brzeg boczny', NOTE)]))
lab.append(leader([(42, 203), (54.5, 152)], sw=1))

# ---------- legenda ----------
LY0 = 300
rows = [
    ('1', 'dots', 'podłużny górny', 'nieparzysty', 'skraca język'),
    ('2', 'dots', 'podłużny dolny', 'parzysty (jedyny)', 'skraca język'),
    ('3', 'h', 'poprzeczny', 'nieparzysty, główna masa', 'zaostrza wierzchołek, pogrubia i zwęża'),
    ('4', 'v', 'pionowy', 'nieparzysty', 'spłaszcza, poszerza i nieco wydłuża'),
]
lab.append(text(10, LY0 - 10, [('Mięśnie wewnętrzne – zmieniają kształt języka', 'font-size:13.5px;font-weight:750')]))
RH_ = 38
for i, (n, pat, nm, par, act) in enumerate(rows):
    y = LY0 + 14 + i * RH_
    lab.append(badge(19, y, n))
    # próbka wzoru włókien
    sx, sy, sw_, sh_ = 34, y - 9, 30, 18
    lab.append('<rect x="%s" y="%s" width="%s" height="%s" rx="4" style="fill:%s;fill-opacity:.28;stroke:currentColor;stroke-opacity:.35;stroke-width:1"/>' % (sx, sy, sw_, sh_, V['musc']))
    if pat == 'dots':
        dd = ''
        for yy in (sy + 4.5, sy + 9, sy + 13.5):
            for xx in range(0, 6):
                X = sx + 4 + xx * 4.6 + (2.3 if yy == sy + 9 else 0)
                if X < sx + sw_ - 3:
                    dd += 'M%s %sa1.1 1.1 0 1 0 .01 0Z' % (L.f(X - 1.1), L.f(yy))
        lab.append(path(dd, fill='art'))
    elif pat == 'h':
        lab.append(path(''.join('M%s %sL%s %s' % (sx + 4, L.f(yy), sx + sw_ - 4, L.f(yy)) for yy in (sy + 4.5, sy + 9, sy + 13.5)), stroke='musc', sw=1.4))
    else:
        lab.append(path(''.join('M%s %sL%s %s' % (L.f(xx), sy + 3.5, L.f(xx), sy + sh_ - 3.5) for xx in (sx + 6, sx + 12, sx + 18, sx + 24)), stroke='mix', sw=1.2, op=.85))
    lab.append(text(72, y - 2, [nm]))
    wnm = L.tw(nm)
    lab.append(text(72 + wnm + 6, y - 2, [(par, NOTE)]))
    lab.append(text(72, y + 13, [('→ ' + act, 'font-size:12px;font-weight:600;fill:%s' % V['art'])]))

YW = LY0 + 14 + 4 * RH_ + 2
lab.append(path('M10 %sL370 %s' % (YW - 14, YW - 14), stroke='cc', sw=1, op=.2))
lab.append(text(10, YW + 4, [('Współdziałanie', 'font-size:13.5px;font-weight:750')]))
lab.append(text(10 + L.tw('Współdziałanie', 13.5, 750) + 8, YW + 4, [('– język widziany z boku', NOTE)]))
defs += L.arrow_marker(FID + '-ar', 'art', 1.0)


def tongue_side(x0, y0, Lx, T):
    """sylwetka języka z boku: koniec z lewej (x0), nasada z prawej (x0+Lx)."""
    pts = [(x0, y0), (x0 + Lx * .08, y0 - T * .3), (x0 + Lx * .3, y0 - T * .56), (x0 + Lx * .6, y0 - T * .7),
           (x0 + Lx * .84, y0 - T * .6), (x0 + Lx, y0 - T * .18), (x0 + Lx * 1.01, y0 + T * .34), (x0 + Lx * .9, y0 + T * .5),
           (x0 + Lx * .6, y0 + T * .4), (x0 + Lx * .3, y0 + T * .27), (x0 + Lx * .07, y0 + T * .16)]
    return L.cr_d(pts)


for k, (back, lbl_, txt, Lx, T, arrow) in enumerate(((98, '1 + 2', ['skracają', 'język'], 50, 23, 1),
                                                        (290, '4 + 3', ['wydłużają', 'język'], 86, 14, -1))):
    yy = YW + 40
    # obrys spoczynkowy (przerywany)
    lab.append(path(tongue_side(back - 66, yy, 66, 18), stroke='cc', sw=1, op=.45, extra='stroke-dasharray:2.5 2.5'))
    lab.append(path(tongue_side(back - Lx, yy, Lx, T), fill='musc', fop=.35, stroke='musc', sw=1.4))
    tip = back - Lx
    if arrow == 1:
        lab.append(path('M%s %sL%s %s' % (L.f(back - 66 - 1), L.f(yy - 16), L.f(tip + 2), L.f(yy - 16)), stroke='art', sw=1.8,
                        extra='marker-end:url(#%s-ar)' % FID))
    else:
        lab.append(path('M%s %sL%s %s' % (L.f(back - 66 + 2), L.f(yy - 16), L.f(tip - 1), L.f(yy - 16)), stroke='art', sw=1.8,
                        extra='marker-end:url(#%s-ar)' % FID))
    lab.append(text(back + 10, yy - 12, [(lbl_, 'font-size:12.5px;font-weight:750')] + [(t_, NOTE) for t_ in txt], lh=13.5))

H = YW + 64
body = '\n'.join(b) + '\n' + '\n'.join(lab)
L.write(FID, L.svg(FID, H, 'Mięśnie wewnętrzne języka – przekrój czołowy trzonu', body, defs))
print('ok', H)
