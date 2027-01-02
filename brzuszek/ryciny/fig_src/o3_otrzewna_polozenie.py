# Rycina otrzewna-polozenie: trzy schematyczne przekroje poprzeczne – wewnątrz-, zewnątrz- i wtórnie zewnątrzotrzewnowo.
import math
import o3lib as L
from shapely import affinity
from o3lib import V, P, Polygon, LineString, Point, box, unary_union, geom_d, path, circle, text, leader, NAME, NOTE, HALO, f

FID = 'otrzewna-polozenie'
NT = 'font-size:11.5px;font-weight:500;opacity:.8'
NM = NAME
TEAL_W = 2.4

defs = ''
defs += L.lin_grad(FID + '-gcav', [(0, 'teal', 0), (1, 'teal', .1)], x1=0, y1=0, x2=0, y2=1)
defs += L.lin_grad(FID + '-gwall', [(0, 'musc', .42), (1, 'musc', .22)], x1=0, y1=0, x2=0, y2=1)
defs += L.lin_grad(FID + '-ggut', [(0, 'musc', .75), (.5, 'musc', .5), (1, 'musc', .8)], x1=0, y1=0, x2=1, y2=1)
defs += L.lin_grad(FID + '-gorg', [(0, 'soft4', 1), (1, 'soft4', .75)], x1=0, y1=0, x2=1, y2=1)
defs += L.arrow_marker(FID + '-arr', 'cc', 1.0)

out = []
lab = []


def wrap(t, width, fs=11.5, fw=500):
    words = t.split(' ')
    lines, cur = [], ''
    for w in words:
        cand = (cur + ' ' + w).strip()
        if L.tw(cand, fs, fw) <= width or not cur:
            cur = cand
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    return lines


def pill(x, y, t, col='teal'):
    w = L.tw(t, 11.5, 600) + 14
    s = '<rect x="%s" y="%s" width="%s" height="17" rx="8.5" style="fill:%s;fill-opacity:.13;stroke:%s;stroke-opacity:.6;stroke-width:1"/>' % (
        f(x), f(y - 12.5), f(w), V[col], V[col])
    s += '<text x="%s" y="%s" style="fill:currentColor;font-size:11.5px;font-weight:600">%s</text>' % (f(x + 7), f(y), t)
    return s, w


def lbl(x, y, lines, target=None, anchor='start', row=None):
    ls = [(t, 'font-weight:650') if i == 0 else (t, NT) for i, t in enumerate(lines)]
    lab.append(text(x, y, ls, anchor=anchor, style=NM, halo=True, lh=13.5))
    if target:
        ws = [L.tw(t, 12.5 if i == 0 else 11.5, 650 if i == 0 else 500) for i, t in enumerate(lines)]
        if row is None:   # wiersz najbliższy celowi w pionie
            row = min(range(len(lines)), key=lambda i: abs(y - 4 + 13.5 * i - target[1]))
        w = max(ws[:row + 1]) if target[1] > y else ws[row]
        x0 = x + w + 4 if anchor == 'start' else x - w - 4
        lab.append(leader([(x0, y - 4 + 13.5 * row), target], sw=1.05))


def note(x, y, lines, anchor='start'):
    lab.append(text(x, y, [(t, NT) for t in lines], anchor=anchor, style=NM, halo=True, lh=13.5))


# ---------- wspólne: tylna ściana i otrzewna ścienna ----------
WX0, WX1 = 10, 370


def wall(y0, bump=None):
    """tylna ściana brzucha (pas) i jama otrzewnej nad nią. bump: (xc, w, h) – wypuklenie ściany ku przodowi."""
    s = []
    top = []
    for i in range(121):
        x = WX0 + (WX1 - WX0) * i / 120
        y = y0
        top.append((x, y))
    band = P(top + [(WX1, y0 + 22), (WX0, y0 + 22)])
    cav = P([(WX0, y0 - 74), (WX1, y0 - 74), (WX1, y0), (WX0, y0)])
    s.append(path(geom_d(cav), fill='url(#%s-gcav)' % FID))
    s.append(path(geom_d(band), fill='url(#%s-gwall)' % FID))
    # włókna mięśniowe
    for k in range(4, 22, 6):
        s.append(path('M%s %sL%s %s' % (WX0, f(y0 + k), WX1, f(y0 + k)), stroke='cc', sw=.6, op=.12))
    # zakończenia pasa – miękko
    return s, top


def parietal(pts, dashed=False, op=1):
    return path(L.dpath(pts), stroke='teal', sw=TEAL_W, op=op, extra='stroke-dasharray:4 3' if dashed else '')


def gut(cx, cy, r, squash=1.0):
    """przekrój jelita: ściana, błona śluzowa, światło."""
    s = []
    o = affinity.scale(Point(cx, cy).buffer(r, 64), 1, squash)
    m = affinity.scale(Point(cx, cy).buffer(r - 5.5, 64), 1, squash)
    lum = affinity.scale(Point(cx, cy).buffer(r - 9, 64), 1, squash)
    s.append(path(geom_d(o), fill='bg'))
    s.append(path(geom_d(o), fill='url(#%s-ggut)' % FID))
    s.append(path(geom_d(m), fill='musc', op=.35))
    s.append(path(geom_d(lum), fill='cc', op=.45))
    s.append(path(geom_d(o), stroke='cc', sw=1.3, op=.7))
    return s, o


def vessels(x, y):
    return [circle(x - 3, y, 2.6, fill='art', stroke='cc', sw=.6), circle(x + 3.2, y + .5, 2.9, fill='ven', stroke='cc', sw=.6)]


def envelope(geom, ybase, x0=WX0, x1=WX1, step=1.0):
    pts = []
    x = x0
    while x <= x1:
        ln = LineString([(x, ybase - 200), (x, ybase - 1)]).intersection(geom)
        y = ybase - 1
        if not ln.is_empty:
            y = min(y, ln.bounds[1])
        pts.append((x, y))
        x += step
    return pts


# ---------- nagłówek ----------
lab.append(text(10, 15, [('przekroje poprzeczne (schemat): przód u góry, tylna ściana brzucha u dołu', NT)], style=NM))

PH = 178          # wysokość panelu
Y0 = 28           # początek pierwszego panelu


def header(y, num, title, pills):
    lab.append(L.badge(18, y - 4.5, str(num)))
    lab.append(text(32, y, [(title, 'font-size:14px;font-weight:700')], style=NM))
    x = 372
    for t in pills[::-1]:
        w = L.tw(t, 11.5, 600) + 14
        x -= w
        s, _ = pill(x, y - 1, t)
        lab.append(s)
        x -= 6


def examples(y, t):
    lines = wrap(t, 352)
    first = True
    yy = y
    for ln in lines:
        lab.append(text(10, yy, [(ln, NT)], style=NM))
        yy += 14


# =====================================================================
# 1. wewnątrzotrzewnowe
# =====================================================================
py = Y0
header(py + 14, 1, 'wewnątrzotrzewnowe', ['krezka jest'])
WY = py + 112
s_, top = wall(WY)
out += s_
GX, GY, GR = 190, py + 48, 22
# krezka: dwie blaszki od ściany do jelita
lb = L.cr_d([(GX - 10, WY), (GX - 7, WY - 18), (GX - 6.5, GY + GR + 6), (GX - 9, GY + GR - 2)], closed=False)
rb = L.cr_d([(GX + 10, WY), (GX + 7, WY - 18), (GX + 6.5, GY + GR + 6), (GX + 9, GY + GR - 2)], closed=False)
mes = P(L.smooth([(GX - 10, WY), (GX - 7, WY - 18), (GX - 6.5, GY + GR + 6), (GX - 9, GY + GR - 2), (GX + 9, GY + GR - 2),
                  (GX + 6.5, GY + GR + 6), (GX + 7, WY - 18), (GX + 10, WY)], closed=False, n=6))
out.append(path(geom_d(mes), fill='soft3', op=.85))
out += vessels(GX, WY - 24)
gs, go = gut(GX, GY, GR)
out += gs
# otrzewna ścienna – z przejściem w krezkę
out.append(parietal([(WX0, WY - 1)] + [(x, WY - 1) for x in (GX - 24,)] + [(GX - 13, WY - 2)]))
out.append(path('M%s %sQ%s %s %s %s' % (f(GX - 13), f(WY - 2), f(GX - 10.5), f(WY - 2.5), f(GX - 10), f(WY - 5)), stroke='teal',
                sw=TEAL_W))
out.append(parietal([(GX + 13, WY - 2), (WX1, WY - 1)]))
out.append(path('M%s %sQ%s %s %s %s' % (f(GX + 13), f(WY - 2), f(GX + 10.5), f(WY - 2.5), f(GX + 10), f(WY - 5)), stroke='teal',
                sw=TEAL_W))
out.append(path(lb, stroke='teal', sw=TEAL_W))
out.append(path(rb, stroke='teal', sw=TEAL_W))
# otrzewna trzewna – dookoła jelita
vis = go.buffer(2.2)
out.append(path(geom_d(vis), stroke='teal', sw=TEAL_W))
out.append(path(geom_d(box(GX - 8.4, GY + GR - 1, GX + 8.4, GY + GR + 6)), fill='soft3', op=1))
out.append(path(L.dpath([(GX - 9, GY + GR - 1.5), (GX - 6.6, GY + GR + 6.5)]), stroke='teal', sw=TEAL_W))
out.append(path(L.dpath([(GX + 9, GY + GR - 1.5), (GX + 6.6, GY + GR + 6.5)]), stroke='teal', sw=TEAL_W))
lbl(28, py + 44, ['otrzewna trzewna'], (GX - GR - 3, GY - 6))
lbl(28, py + 76, ['krezka', 'dwie blaszki, między', 'nimi naczynia'], (GX - 8, WY - 30))
lbl(372, py + 44, ['jama otrzewnej', 'przestrzeń potencjalna'], (GX + GR + 14, GY + 6), anchor='end')
lbl(372, py + 96, ['otrzewna ścienna'], (246, WY - 1), anchor='end')
examples(py + 150, 'np. żołądek, jelito czcze i kręte, okrężnica poprzeczna i esowata, wątroba, śledziona; jelito ślepe (zwykle bez krezki).')

# =====================================================================
# 2. zewnątrzotrzewnowe (pierwotnie)
# =====================================================================
py = Y0 + PH
header(py + 14, 2, 'zewnątrzotrzewnowe', ['krezki nie było'])
WY = py + 112
s_, top = wall(WY)
out += s_
OX, OY = 190, WY + 2
org = P(L.smooth([(OX - 40, OY + 6), (OX - 38, OY - 12), (OX - 22, OY - 24), (OX, OY - 27), (OX + 22, OY - 24), (OX + 38, OY - 12),
                  (OX + 40, OY + 6), (OX + 24, OY + 14), (OX, OY + 16), (OX - 24, OY + 14)], n=8))
fat = org.buffer(5)
out.append(path(geom_d(fat), fill='soft3', op=.8))
out.append(path(geom_d(org), fill='url(#%s-gorg)' % FID, stroke='cc', sw=1.4))
out.append(path(geom_d(org.difference(affinity.translate(org, -5, -5))), fill='cc', op=.07))
# otrzewna ścienna przechodzi gładko po przedniej powierzchni narządu
env = envelope(fat.buffer(1.3), WY)
out.append(path(L.dpath(L.smooth(L.resample(env, 3), closed=False, n=3)), stroke='teal', sw=TEAL_W))
lbl(28, py + 52, ['otrzewna ścienna', 'tylko na przedniej', 'powierzchni narządu'], (OX - 26, OY - 31))
lbl(372, py + 52, ['narząd', 'za otrzewną, na tylnej', 'ścianie; mało ruchomy'], (OX + 22, OY - 10), anchor='end')
examples(py + 150, 'np. nerki, nadnercza, moczowody – położenie pierwotne: krezki nigdy nie było.')

# =====================================================================
# 3. wtórnie zewnątrzotrzewnowe
# =====================================================================
py = Y0 + 2 * PH
header(py + 14, 3, 'wtórnie zewnątrzotrzewnowe', ['krezka przyrosła'])
WY = py + 120
s_, top = wall(WY)
out += s_
# położenie pierwotne (duch): jelito na krezce
GX0, GY0, GR3 = 252, py + 48, 22
ghost = Point(GX0, GY0).buffer(GR3 + 2, 48)
out.append(path(geom_d(ghost), stroke='cc', sw=1.2, op=.45, extra='stroke-dasharray:3.5 3'))
for dx in (-7, 7):
    out.append(path(L.cr_d([(GX0 + dx * 1.2, WY - 2), (GX0 + dx, WY - 20), (GX0 + dx * .9, GY0 + GR3 + 2)], closed=False),
                    stroke='cc', sw=1.2, op=.45, extra='stroke-dasharray:3.5 3'))
# jelito przylega do ściany
FX, FY, FR3 = 168, WY - 17.5, 22
gs, go = gut(FX, FY, FR3, squash=.82)
# krezka przyrośnięta – płaski pas wzdłuż ściany od jelita do linii pośrodkowej
fm = P(L.smooth([(FX + 10, WY - 1), (FX + 18, WY - 9), (GX0 + 18, WY - 8.5), (GX0 + 30, WY - 1)], closed=False, n=6) + [(FX + 10, WY)])
fm = P([(FX + 8, WY - .5), (FX + 16, WY - 8), (FX + 40, WY - 9), (GX0 + 10, WY - 8.5), (GX0 + 26, WY - 5), (GX0 + 34, WY - .5)])
fm = P(L.smooth(list(fm.exterior.coords)[:-1], n=6))
out.append(path(geom_d(fm), fill='soft3', op=.9))
out += vessels(FX + 54, WY - 4.4)
out += vessels(FX + 92, WY - 4.4)
out += gs
# zrośnięte blaszki – zanikają (przerywana) pod jelitem i pod krezką
fused = [(FX - FR3 * .85, WY - 1), (GX0 + 34, WY - 1)]
out.append(path(L.dpath(fused), stroke='teal', sw=2, op=.55, extra='stroke-dasharray:2.5 3'))
# otrzewna: ścienna → na jelito od przodu → wtórna ścienna na przyrośniętej krezce → ścienna
env = envelope(unary_union([go.buffer(2.2), fm.buffer(1.4)]), WY)
out.append(path(L.dpath(L.smooth(L.resample(env, 3), closed=False, n=3)), stroke='teal', sw=TEAL_W))
# strzałka: przemieszczenie jelita z krezką ku tylnej ścianie
out.append(path(L.cr_d([(GX0 - 24, GY0 + 4), (GX0 - 46, GY0 + 16), (FX + 22, FY - 18)], closed=False), stroke='cc', sw=2.2,
                op=.7, extra='marker-end:url(#%s-arr)' % FID))
lbl(372, py + 42, ['wcześniej', 'jelito na krezce'], (GX0 + GR3 + 3, GY0 - 6), anchor='end')
lbl(372, py + 90, ['wtórna otrzewna', 'ścienna'], (GX0 + 2, WY - 10.5), anchor='end')
lbl(28, py + 50, ['otrzewna', 'tylko od przodu'], (FX - 14, FY - 19))
lbl(28, py + 90, ['zrost', 'sklejone blaszki'], (FX - FR3 * .62, WY - 1.5))
examples(py + 158, 'np. dwunastnica (z wyjątkiem części górnej), okrężnica wstępująca i zstępująca, trzustka.')

H = Y0 + 3 * PH
for k in (1, 2):
    yy = Y0 + k * PH - 6
    out.append(path('M10 %sL370 %s' % (yy, yy), stroke='cc', sw=1, op=.18))
body = '\n'.join(out + lab)
svg = L.svg(FID, H, 'Położenie narządów względem otrzewnej – trzy przekroje schematyczne', body, defs)
print(L.write(FID, svg))
