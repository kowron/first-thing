from f3lib import *
from shapely.geometry import box
from shapely.ops import unary_union
from shapely import affinity

FID = 'dwunastnica'
H = 356
o = []   # warstwy
defs = ''

# ---------- poziomy kręgów ----------
BT = [84, 154, 224, 294]            # granice pasów 1.–3. kręgu lędźwiowego
SX, SW = 198, 39                    # oś kręgosłupa, połowa szerokości trzonu
for i in (0, 2):
    o.append('<rect x="0" y="%d" width="380" height="70" style="fill:currentColor;opacity:.04"/>' % BT[i])


def vert(y0, y1, op=1.0):
    x0, x1 = SX - SW, SX + SW
    d = ('M%s %sQ%s %s %s %sQ%s %s %s %sQ%s %s %s %sQ%s %s %s %sZ' % (
        f(x0 + 3), f(y0), f(SX), f(y0 - 3), f(x1 - 3), f(y0),
        f(x1 - 7), f((y0 + y1) / 2), f(x1 - 3), f(y1),
        f(SX), f(y1 + 3), f(x0 + 3), f(y1),
        f(x0 + 7), f((y0 + y1) / 2), f(x0 + 3), f(y0)))
    s = path(d, fill='bone', stroke='cc', sw=1.2, op=op * .8, sop=.45)
    # wyrostki poprzeczne
    ym = (y0 + y1) / 2
    for sgn in (-1, 1):
        xa = SX + sgn * (SW - 5)
        dd = 'M%s %sQ%s %s %s %sQ%s %s %s %sQ%s %s %s %s' % (
            f(xa), f(ym - 7), f(xa + sgn * 22), f(ym - 9), f(xa + sgn * 36), f(ym - 3),
            f(xa + sgn * 41), f(ym + 1), f(xa + sgn * 35), f(ym + 4),
            f(xa + sgn * 20), f(ym + 6), f(xa), f(ym + 8))
        s = path(dd, fill='bone', stroke='cc', sw=1.1, op=op * .55, sop=.45) + s
    return s


def disc(y0, y1, op=1.0):
    return '<rect x="%s" y="%s" width="%s" height="%s" rx="5" style="fill:%s;stroke:currentColor;stroke-width:1;stroke-opacity:.4;opacity:%s"/>' % (
        f(SX - SW + 2), f(y0 + 1.5), f(2 * SW - 4), f(y1 - y0 - 3), V['soft4'], f(op * .8))


o.append(vert(22, 76, .5))
for i in range(3):
    o.append(disc(BT[i] - 8, BT[i] + 8, .9 if i else .6))
    o.append(vert(BT[i] + 8, BT[i + 1] - 8))
o.append(disc(BT[3] - 8, BT[3] + 8, .6))
o.append(vert(BT[3] + 8, BT[3] + 62, .45))

# ---------- lewa odnoga przepony ----------
crus = pg(smooth([(212, 20), (240, 20), (243, 70), (240, 120), (234, 170), (228, 205), (224, 170), (220, 120), (214, 70)], n=10))
defs += lin_grad(FID + '-gcr', [(0, 'musc', 0), (.25, 'musc', .55), (1, 'musc', .5)], x1=0, y1=18, x2=0, y2=210, units='userSpaceOnUse')
o.append('<path d="%s" style="fill:url(#%s-gcr)"/>' % (geom_d(crus), FID))
dfib = ''
for k in range(4):
    x = 218 + k * 6
    dfib += 'M%s 40Q%s 110 %s %s' % (f(x), f(x + 2), f(226 + k * 1.6), f(170 + k * 6))
o.append(path(dfib, stroke='musc', sw=1, op=.55))

# ---------- mięsień wieszadłowy dwunastnicy ----------
musA = [(229, 90), (240, 88)]
mus = pg([(228, 92), (234, 86), (241, 89), (252, 112), (266, 136), (281, 164), (262, 170), (246, 166), (241, 140), (234, 114)])
mus = pg(smooth(list(mus.exterior.coords)[:-1], n=8, k=.6))
o.append(path(geom_d(mus), fill='musc', stroke='cc', sw=1.6, fop=.9))
dfib = ''
for k in range(6):
    t = k / 5
    x1, y1 = lerp(249, 277, t), lerp(164, 162, t)
    x0, y0 = lerp(232, 239, t), lerp(93, 91, t)
    dfib += 'M%s %sQ%s %s %s %s' % (f(x0), f(y0), f(lerp(x0, x1, .5) + 2), f(lerp(y0, y1, .5) - 3), f(x1), f(y1))
o.append(path(dfib, stroke='cc', sw=.9, op=.38))

# ---------- przewód żółciowy wspólny (odcinek nad dwunastnicą) ----------
CH = cline([(136, 26), (134, 60), (130, 96), (124, 128), (120, 150), (119, 176), (117, 190), (111, 198)])
ls = LineString(CH)
def sub(ls, a, b, step=1.5):
    n = max(2, int((b - a) / step))
    return [ls.interpolate(a + (b - a) * i / n).coords[0] for i in range(n + 1)]
o.append(vessel(sub(ls, 0, 78), 7, 'grn'))

# ---------- dwunastnica (z odźwiernikiem, kikutem żołądka i początkiem jelita czczego) ----------
DC = [(214, 105), (196, 114), (180, 122), (170, 125), (150, 122), (126, 118), (108, 119), (97, 131), (95, 152), (95, 190), (96, 228),
      (103, 252), (122, 264), (150, 267), (185, 266), (212, 262), (233, 247), (247, 223), (253, 197), (256, 180), (261, 166)]
C1 = cline(DC, 1.2)
JC = [(256, 180), (261, 166), (271, 159), (284, 163), (291, 178), (291, 204)]
C2 = cline(JC, 1.2, k=.9)
L1 = LineString(C1).length
# szerokości: żołądek 50 → odźwiernik 30 → opuszka 42 → 36
tp = LineString(C1).project(Point(170, 125)) / L1
w1 = wfun([(0, 52), (tp * .55, 44), (tp, 27), (tp + .05, 43), (tp + .13, 41), (tp + .21, 36), (.8, 35), (1, 30)])
circles = []
for i, p in enumerate(C1):
    circles.append(Point(p).buffer(w1(i / (len(C1) - 1)) / 2, 12))
for i, p in enumerate(C2):
    circles.append(Point(p).buffer(lerp(30, 29, i / (len(C2) - 1)) / 2, 12))
T = unary_union(circles)
# płaskie cięcia końców
cutS = pg([(214, 60), (240, 60), (236, 150), (211, 150)])           # kikut żołądka
T = T.difference(pg([(213, 60), (260, 60), (260, 150), (209.5, 150)]))
T = T.difference(box(273, 199, 330, 240))
T = T.buffer(-.6).buffer(.6)
if T.geom_type != 'Polygon':
    T = max(T.geoms, key=lambda g: g.area)

def shade(G, dx=-3.2, dy=-3.2, op=.11, hl=.5):
    s = ''
    sh = G.difference(affinity.translate(G, dx, dy))
    s += path(geom_d(sh), fill='cc', fop=op)
    li = G.difference(affinity.translate(G, -dx * .8, -dy * .8))
    s += path(geom_d(li), fill='bg', fop=hl)
    return s

o.append(path(geom_d(T), fill='soft'))
o.append(shade(T))

# przewód żółciowy – odcinek za częścią górną (ukryty)
o.append(path(pl(sub(ls, 80, 120)), stroke='grn', sw=4.6, extra='stroke-dasharray:4.5 3.2', cap=False, op=.8))

# okno w ścianie przedniej części zstępującej
W = T.buffer(-4.2).intersection(box(60, 144, 130, 240)).buffer(-7).buffer(7)
o.append(path(geom_d(W), fill='soft'))
o.append(path(geom_d(W), fill='musc', fop=.3))
o.append(path(geom_d(W), fill='cc', fop=.05))
o.append(path(geom_d(W.difference(affinity.translate(W, 2.5, 4))), fill='cc', fop=.12))
# fałdy okrężne
dfo = ''
y = 152.5
while y < 236:
    arc = LineString([(72 + i * 2.2, y + 2.6 * math.sin(math.pi * i / 20)) for i in range(21)])
    g = arc.intersection(W.buffer(-.8))
    if not g.is_empty:
        for part in (g.geoms if hasattr(g, 'geoms') else [g]):
            if part.length > 3:
                dfo += pl(list(part.coords))
    y += 6.3
o.append(path(dfo, stroke='bg', sw=2.6, op=.6))
o.append(path(dfo.replace('M', 'm0 1.5M').replace('m0 1.5M', 'M', 1), stroke='cc', sw=.8, op=.0))
o.append(path(dfo, stroke='cc', sw=.8, op=.4, extra='transform:translate(0,1.6px)'))
# fałd podłużny + brodawka większa
fold = pg(smooth([(103.5, 166), (107.5, 169), (108.3, 182), (108, 193), (105, 201), (97, 210), (94.6, 207), (98.5, 198), (101.6, 190), (101.6, 176)], n=8))
o.append(path(geom_d(fold), fill='soft', stroke='cc', sw=1.3))
o.append(path(geom_d(fold.difference(affinity.translate(fold, -1.6, -1))), fill='cc', fop=.14))
o.append(circle(96.6, 207.2, 1.5, fill='cc'))
# brodawka mniejsza
minp = pg(smooth([(108.8, 156.5), (104.5, 158.5), (102.3, 162.5), (104.8, 165.6), (108.8, 167)], n=8))
o.append(path(geom_d(minp.intersection(W.buffer(.4))), fill='soft', stroke='cc', sw=1.2))
o.append(circle(104.1, 162.3, 1.1, fill='cc'))
o.append(path(geom_d(W), stroke='cc', sw=1.5))
# zarys cewy
o.append(path(geom_d(T), stroke='cc', sw=2))
# końce odcięte
o.append(cut_end(212.4, 104.5, 6, 25.5, 4))
o.append(cut_end(291, 199, 14.3, 4.6, 0))
# odźwiernik – przewężenie
o.append(path('M170.5 111.5Q167.5 125 170.8 139', stroke='cc', sw=1.2, op=.5))

# ---------- trzustka: głowa z wyrostkiem haczykowatym ----------
HP = [(117, 156), (121, 148), (136, 146), (160, 148), (184, 149), (204, 152), (214, 170), (214, 196), (224, 212), (236, 219), (239, 228),
      (230, 240), (208, 247), (180, 248.5), (150, 248.5), (130, 246), (119, 236), (116.5, 212), (116.5, 180)]
HEAD0 = pg(smooth(HP, n=10, k=.8))
NP = [(190, 152), (206, 146), (222, 138), (238, 126), (243, 150), (242, 176), (232, 190), (220, 198), (204, 203), (192, 200), (188, 176)]
NB0 = pg(smooth(NP, n=10, k=.8)).difference(pg([(237.5, 100), (270, 100), (270, 200), (237.5, 200)]))
HEAD = pg(scallop(HEAD0, period=10, amp=1.5, seed=4))
NB = pg(scallop(NB0, period=10, amp=1.5, seed=9)).difference(pg([(237.5, 100), (270, 100), (270, 200), (237.5, 200)]))
o.append(path(geom_d(HEAD), fill='soft3'))
UP = HEAD.union(NB)
o.append(shade(UP, op=.1, hl=.45))
o.append(lobules(HEAD, n=70, seed=5))
o.append(path(geom_d(HEAD), stroke='cc', sw=1.8))

# ---------- naczynia krezkowe górne ----------
VC = cline([(206, 186), (206, 215), (205, 250), (203, 285), (200, 322)])
AC = cline([(221, 184), (221, 215), (222, 250), (225, 285), (229, 322)])
o.append(vessel(VC, 9.5, 'ven'))
o.append(vessel(AC, 7.5, 'art'))
for (x, y, r, col) in ((200, 322, 4.75, 'ven'), (229, 322, 3.75, 'art')):
    o.append('<ellipse cx="%s" cy="%s" rx="%s" ry="1.9" style="fill:%s;stroke:currentColor;stroke-width:.9"/>' % (f(x), f(y), f(r), V[col]))
    o.append('<ellipse cx="%s" cy="%s" rx="%s" ry="1" style="fill:currentColor;opacity:.4"/>' % (f(x), f(y), f(r * .6)))

# ---------- szyjka i odcięty trzon ----------
o.append(path(geom_d(NB), fill='soft3'))

o.append(lobules(NB, n=18, seed=7))
edge = NB.boundary.difference(HEAD.buffer(-1.3))
o.append(path(geom_d(edge, 0.1), stroke='cc', sw=1.8))
# przykryj zarys głowy schowany pod szyjką
# powierzchnia cięcia trzonu
o.append('<ellipse cx="237.5" cy="153" rx="6.5" ry="27.5" style="fill:%s;stroke:currentColor;stroke-width:1.7"/>' % V['soft3'])
o.append('<ellipse cx="237.5" cy="153" rx="6.5" ry="27.5" style="fill:currentColor;opacity:.1"/>')

# ---------- przewody ----------
# żółciowy wspólny – za głową trzustki
o.append(path(pl(sub(ls, 122, ls.length)), stroke='bg', sw=7, op=.5))
o.append(path(pl(sub(ls, 122, ls.length)), stroke='grn', sw=4.6, extra='stroke-dasharray:4.5 3.2', cap=False))
PD = cline([(237.5, 153), (229, 157), (221, 152), (214, 161), (211, 178), (204, 195), (187, 207), (162, 211), (138, 209), (122, 204), (110, 202.5)])
AD = cline([(212, 172), (196, 166), (178, 160), (152, 158), (128, 160), (110, 162)])
for Cc, w in ((AD, 2.2), (PD, 3.6)):
    o.append(path(pl(Cc), stroke='bg', sw=f(w + 2.6), op=.75))
for Cc, w in ((AD, 2.2), (PD, 3.6)):
    o.append(path(pl(Cc), stroke='oth', sw=f(w)))
o.append(circle(237.5, 153, 2.3, fill='oth', stroke='cc', sw=.8))

body = '\n'.join(o)

# ---------- opisy ----------
t = []
def lab(x, y, lines, anchor='start', halo=False, style=NAME):
    t.append(text(x, y, lines, anchor=anchor, halo=halo, style=style))
def ld(*pts):
    t.append(leader(list(pts)))

# poziomy kręgów
for i, n in enumerate(('1.', '2.', '3.')):
    lab(374, BT[i] + 13, n + ' kręg lędźwiowy', 'end', style=NOTE)

# góra
lab(8, 22, ['przewód żółciowy', 'wspólny']); ld((106, 30), (118, 40), (132, 52))
lab(8, 62, ['część górna', ('(opuszka) 4–5 cm', NOTE)]); ld((80, 66), (106, 80), (136, 108))
lab(150, 18, ['przewód trzustkowy', 'dodatkowy']); ld((157, 37), (157, 158.2))
lab(190, 66, 'odźwiernik'); ld((196, 71), (172, 110))
lab(374, 26, 'lewa odnoga przepony', 'end', style=NOTE); ld((266, 29), (254, 34), (236, 44))

# lewa kolumna
lab(8, 110, ['zgięcie', 'górne']); ld((52, 112), (88, 118))
lab(8, 152, ['brodawka', 'mniejsza']); ld((64, 156), (103.4, 161.5))
lab(8, 186, ['fałd', 'podłużny']); ld((60, 184), (104.5, 180))
lab(8, 220, ['brodawka', 'większa']); ld((64, 218), (84, 218), (95.4, 208.6))
lab(8, 256, ['część', 'zstępująca', ('8–10 cm', NOTE)]); ld((46, 250), (78, 240))
lab(8, 312, ['zgięcie', 'dolne']); ld((50, 310), (72, 300), (96, 268))

# dół
lab(140, 301, ['część pozioma', ('ok. 6 cm', NOTE)], 'middle'); ld((140, 289), (146, 272))
lab(150, 336, ['żyła krezkowa', 'górna'], 'end'); ld((153, 334), (184, 322), (199, 313))
lab(246, 336, ['tętnica krezkowa', 'górna']); ld((244, 332), (229, 312))

# prawa kolumna
lab(374, 62, ['mięsień wieszadłowy', 'dwunastnicy'], 'end'); ld((300, 78), (252, 110))
lab(374, 114, ['zgięcie', 'dwunastniczo-', '-jelitowe'], 'end'); ld((322, 142), (273, 159))
lab(374, 214, 'jelito czcze', 'end'); ld((303, 210), (298, 201))
lab(374, 256, ['część', 'wstępująca', ('ok. 6 cm', NOTE)], 'end'); ld((332, 252), (300, 246), (249, 228))

# na rysunku
lab(160, 188, 'głowa trzustki', 'middle', halo=True)
lab(160, 228, ['przewód', 'trzustkowy'], 'middle', halo=True); ld((160, 217), (160, 211))

out = svg(FID, H, 'Dwunastnica: części, zgięcia, brodawki i naczynia krezkowe górne', body + '\n' + '\n'.join(t), defs)
print(write(FID, out), len(out))
