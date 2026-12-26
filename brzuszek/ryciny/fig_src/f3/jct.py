from f3lib import *
from shapely.geometry import box
from shapely.ops import unary_union, substring
from shapely import affinity

FID = 'jelito-cienkie-tetnice'
H = 676
o = []
defs = ''
ART = 'art'


def shade(G, dx=-2.4, dy=-2.4, op=.1, hl=.5):
    s = path(geom_d(G.difference(affinity.translate(G, dx, dy))), fill='cc', fop=op)
    return s + path(geom_d(G.difference(affinity.translate(G, -dx * .8, -dy * .8))), fill='bg', fop=hl)


def sub(ls, a, b, step=1.5):
    n = max(2, int(abs(b - a) / step))
    return [ls.interpolate(a + (b - a) * i / n).coords[0] for i in range(n + 1)]


# ================= jelito krezkowe: oś =================
BC = cline([(268, 149), (273, 136), (288, 129), (310, 136), (330, 160), (342, 205), (346, 270), (344, 345), (334, 420),
            (308, 488), (258, 537), (198, 560), (146, 560), (107, 541), (86, 514)], 1.5, k=1.0)
BL = LineString(BC)
NB_ = len(BC)
bw = wfun([(0, 23), (.35, 22), (.55, 18), (1, 14.5)])        # światło: czcze szersze, kręte węższe
bowel = unary_union([Point(p).buffer(bw(i / (NB_ - 1)) / 2, 10) for i, p in enumerate(BC)])

# ================= tętnica krezkowa górna =================
SC = cline([(253, 82), (242, 92), (236, 112), (234, 150), (233, 205), (227, 250), (209, 300), (183, 352), (155, 410), (132, 462), (119, 494)], 1.5)
SL = LineString(SC)

# strona wewnętrzna jelita (ku krezce): wybierz zwrot normalnej ku tętnicy
Ntest = normals(BC)
mid = NB_ // 2
sgn = 1 if (Point(BC[mid][0] + Ntest[mid][0] * 20, BC[mid][1] + Ntest[mid][1] * 20).distance(SL) < Point(BC[mid]).distance(SL)) else -1


def bpt(u, depth):
    """punkt na głębokości depth od brzegu krezkowego jelita, w miejscu u∈[0,1] długości jelita"""
    s = u * BL.length
    p = BL.interpolate(s)
    q = BL.interpolate(min(s + 1, BL.length))
    r = BL.interpolate(max(s - 1, 0))
    dx, dy = q.x - r.x, q.y - r.y
    l = math.hypot(dx, dy) or 1
    nx, ny = -dy / l * sgn, dx / l * sgn
    d = bw(u) / 2 + depth
    return (p.x + nx * d, p.y + ny * d)


U0, U1 = 0.125, 0.905           # odcinek jelita z krezką na rysunku
CEN = (U0 + U1) / 2
S3 = (U1 - U0) / 19              # odstęp węzłów trzeciego piętra
DEP = {5: 12, 4: 25, 3: 41, 2: 60, 1: 82}
BUL = {1: 12, 2: 10, 3: 8.5, 4: 6, 5: 3.2}
nodesU = {1: [CEN - 2 * S3, CEN + 2 * S3]}
fed = {1: list(nodesU[1])}       # węzły zasilane wprost tętnicą jelitową
def derive(us):
    out = []
    for a, b in zip(us, us[1:]):
        out += [a + (b - a) * .25, a + (b - a) * .75]
    return out
d2 = derive(nodesU[1]); ex2 = [CEN - 5 * S3, CEN - 3 * S3, CEN + 3 * S3, CEN + 5 * S3]
nodesU[2] = sorted(d2 + ex2); fed[2] = ex2
d3 = derive(nodesU[2]); ex3 = [CEN - (5.5 + i) * S3 for i in range(5)] + [CEN + (5.5 + i) * S3 for i in range(5)]
nodesU[3] = sorted(d3 + ex3); fed[3] = ex3
nodesU[4] = derive(nodesU[3])
nodesU[5] = derive(nodesU[4])


def arc_pts(k, a, b, m=12):
    return [bpt(a + (b - a) * i / m, DEP[k] - BUL[k] * math.sin(math.pi * i / m) ** .8) for i in range(m + 1)]


def arc_at(k, a, b, t):
    return bpt(a + (b - a) * t, DEP[k] - BUL[k] * math.sin(math.pi * t) ** .8)


segs = {1: [], 2: [], 3: [], 4: [], 5: [], 'a': [], 'v': []}
for k in (1, 2, 3, 4, 5):
    us = nodesU[k]
    for a, b in zip(us, us[1:]):
        segs[k].append(arc_pts(k, a, b, 12 if k < 5 else 6))
        if k < 5:
            for t in (.25, .75):
                segs[k + 1].append([arc_at(k, a, b, t), bpt(a + (b - a) * t, DEP[k + 1])])
        else:
            for t in (.25, .75):
                segs['v'].append([arc_at(k, a, b, t), bpt(a + (b - a) * t, -1.5)])
# końce wachlarza: krótkie gałązki z pierwszego i ostatniego węzła
for k in (4, 5):
    for u in (nodesU[k][0], nodesU[k][-1]):
        segs['v' if k == 5 else 5].append([bpt(u, DEP[k]), bpt(u, DEP[5] if k == 4 else -1.5)])

targets = sorted([(u, k) for k in (1, 2, 3) for u in fed[k]])
print('tętnic jelitowych:', len(targets))
S_MIN = SL.project(Point(232, 224))
prev = S_MIN - 14
art_pts = []
for (u, k) in targets:
    nd = bpt(u, DEP[k])
    ii = len(art_pts)
    s = S_MIN + (SL.length * .93 - S_MIN) * (ii / 15) ** 1.12
    p = SL.interpolate(s).coords[0]
    q = SL.interpolate(min(s + 10, SL.length)).coords[0]
    tx, ty = q[0] - p[0], q[1] - p[1]
    c = (lerp(p[0], nd[0], .45) + tx * 1.1, lerp(p[1], nd[1], .45) + ty * 1.1)
    pts = [((1 - t) ** 2 * p[0] + 2 * (1 - t) * t * c[0] + t * t * nd[0], (1 - t) ** 2 * p[1] + 2 * (1 - t) * t * c[1] + t * t * nd[1]) for t in [i / 14 for i in range(15)]]
    segs['a'].append(pts)
    art_pts.append(pts)

# ================= krezka (tło wachlarza) =================
inner = [bpt(0.03 + (0.985 - 0.03) * i / 160, -2) for i in range(161)]
s_a, s_b = S_MIN - 14, SL.length
fan = pg(inner + sub(SL, s_b, s_a, 2))
o.append(path(geom_d(fan), fill='teal', fop=.09))
o.append(path(pl(inner), stroke='teal', sw=1, op=.0))

# ================= górne piętro: dwunastnica i głowa trzustki (tło) =================
DC = cline([(214, 82), (198, 85), (186, 86), (160, 84), (136, 84), (122, 92), (117, 112), (117, 150), (118, 178), (126, 196), (148, 203),
            (190, 204), (222, 201), (246, 187), (259, 168), (265, 150)], 1.2)
tp = LineString(DC).project(Point(186, 86)) / LineString(DC).length
dw = wfun([(0, 34), (tp * .6, 30), (tp, 19), (tp + .05, 27), (tp + .15, 25), (1, 23.5)])
duo = unary_union([Point(p).buffer(dw(i / (len(DC) - 1)) / 2, 10) for i, p in enumerate(DC)])
duo = duo.difference(box(206, 50, 240, 120))
defs += lin_grad(FID + '-gst', [(0, 'soft', 1), (.7, 'soft', 1), (1, 'soft', 0)], x1=188, y1=0, x2=207, y2=0, units='userSpaceOnUse')
gut = duo.union(bowel).buffer(-.5).buffer(.5)
# głowa trzustki
HP = [(131, 104), (140, 99), (170, 100), (200, 102), (224, 96), (243, 86), (248, 100), (244, 124), (232, 146), (226, 168), (236, 178), (232, 188),
      (210, 191), (170, 191), (142, 190), (131, 180), (129.5, 150), (129.5, 120)]
pan = pg(scallop(pg(smooth(HP, n=10, k=.8)), period=9, amp=1.2, seed=3))
defs += lin_grad(FID + '-gpa', [(0, 'soft3', 1), (.75, 'soft3', 1), (1, 'soft3', 0)], x1=150, y1=0, x2=250, y2=0, units='userSpaceOnUse')
o.append('<path d="%s" style="fill:url(#%s-gpa)"/>' % (geom_d(pan), FID))
o.append(lobules(pan.intersection(box(120, 90, 232, 200)), n=34, seed=5, op=.16))
pe = pan.boundary.intersection(box(100, 80, 236, 200))
o.append(path(geom_d(pe, .1), stroke='cc', sw=1.3, op=.5))

# aorta
defs += lin_grad(FID + '-gao', [(0, ART, 0), (.14, ART, .9), (.72, ART, .9), (1, ART, 0)], x1=0, y1=8, x2=0, y2=140, units='userSpaceOnUse')
AO = cline([(259, 8), (259.5, 60), (260, 140)])
o.append('<path d="%s" style="fill:none;stroke:url(#%s-gao);stroke-width:15;opacity:.55"/>' % (pl(AO), FID))
o.append('<path d="%s" style="fill:none;stroke:%s;stroke-width:3;opacity:.22"/>' % (pl(offs(AO, 3)), V['bg']))

# jelito: wypełnienie z przejściem barwy (czcze czerwieńsze → kręte bledsze)
o.append(path(geom_d(gut.difference(box(189, 50, 215, 120))), fill='soft'))
o.append('<path d="%s" style="fill:url(#%s-gst)"/>' % (geom_d(gut.intersection(box(187, 50, 215, 120))), FID))
NSEG = 40
for i in range(NSEG):
    a, b = i / NSEG, (i + 1) / NSEG
    op = .34 * (1 - (a + b) / 2) ** 1.6 * min(1, (a + b) / 2 / .06)
    i0, i1 = int(round(a * (NB_ - 1))), int(round(b * (NB_ - 1)))
    cc = BC[i0:i1 + 1]
    piece = pg(offs(cc, 14) + offs(cc, -14)[::-1]).intersection(bowel)
    o.append(path(geom_d(piece), fill='musc', fop=f(round(op, 3))))
o.append(shade(gut.difference(box(189, 50, 215, 120))))
# fałdy okrężne widziane przez ścianę: liczne w czczym, rzadsze w krętym, w dolnej połowie krętego brak
dfo = ''
s = 16
while s < BL.length * .72:
    u = s / BL.length
    wv = bw(u) / 2 - 2.2
    p = BL.interpolate(s); q = BL.interpolate(s + 1)
    dx, dy = q.x - p.x, q.y - p.y
    nx, ny = -dy, dx
    dfo += 'M%s %sQ%s %s %s %s' % (f(p.x + nx * wv), f(p.y + ny * wv), f(p.x + dx * 2.2), f(p.y + dy * 2.2), f(p.x - nx * wv), f(p.y - ny * wv))
    s += 5.2 + 13 * max(0, (u - .3)) ** 1.1 * 3
o.append(path(dfo, stroke='cc', sw=.8, op=.3))
# zarysy
ge = gut.boundary.difference(box(196, 50, 215, 120))
o.append(path(geom_d(ge, .12), stroke='cc', sw=1.8))
o.append(path('M186.6 77.4Q184.6 86 186.8 95', stroke='cc', sw=1, op=.5))
# koniec jelita krętego – ujście do jelita grubego (tło, bez podpisu)
cec = pg(smooth([(88, 486), (92, 514), (90, 544), (80, 566), (62, 572), (46, 562), (41, 538), (42, 508), (44, 486), (66, 482)], n=10, k=.8))
defs += lin_grad(FID + '-gce', [(0, 'soft', 0), (.5, 'soft', .95), (1, 'soft', .95)], x1=0, y1=484, x2=0, y2=534, units='userSpaceOnUse')
defs += lin_grad(FID + '-gcs', [(0, 'cc', 0), (.6, 'cc', .45), (1, 'cc', .45)], x1=0, y1=488, x2=0, y2=534, units='userSpaceOnUse')
cec_d = geom_d(cec)

# ================= tętnice =================
def strokes(lst, w, op=None, casing=False):
    d = ''.join(pl(p) for p in lst)
    s = ''
    if casing:
        s += path(d, stroke='bg', sw=f(w + 1.6), op=.7)
    return s + path(d, stroke=ART, sw=f(w), op=op)

o.append(strokes(segs['v'], .85))
o.append(strokes(segs[5], 1.0))
o.append(strokes(segs[4], 1.35))
o.append(strokes(segs[3], 1.8))
o.append(strokes(segs[2], 2.3))
o.append(strokes(segs[1], 2.8))
o.append(strokes(segs['a'], 3.0))

# t. krętniczo-okrężnicza i zespolenie z końcem t. krezkowej górnej
IC = cline([SL.interpolate(SL.length * .78).coords[0], (146, 440), (124, 464), (105, 484), (97, 503)], 1.5)
o.append(path(cec_d, fill='url(#%s-gce)' % FID))
o.append('<path d="%s" style="fill:none;stroke:url(#%s-gcs);stroke-width:1.4"/>' % (cec_d, FID))
o.append(strokes([IC], 3.2))
o.append(strokes([cline([(119, 494), (114, 508), (105, 512), (97, 503)])], 2.4))
# gałąź jelita krętego t. krętniczo-okrężniczej: koniec jelita krętego
ilb = [bpt(u, 12 - 3 * abs(math.sin(math.pi * (u - .905) / .04))) for u in [.905 + .08 * q / 20 for q in range(21)]]
o.append(strokes([cline([(105, 512), (107, 520), bpt(.945, 12)]), ilb], 1.4))
o.append(strokes([[bpt(u, 11), bpt(u, -1.5)] for u in (.913, .921, .929, .937, .945, .953, .961, .969, .977)], .85))
o.append(strokes([cline([(108, 480), (95, 476), (84, 482)])], 1.5))
# pień: wstęga zwężająca się
sw_ = wfun([(0, 9), (.3, 8.4), (1, 3.4)])
trunk = pg(ribbon(SC, lambda t: sw_(t) / 2, lambda t: -sw_(t) / 2))
o.append(path(geom_d(trunk.buffer(1.3)), fill='bg', fop=.8))
o.append(path(geom_d(trunk), fill=ART, stroke=ART, sw=.6))
o.append(path(pl(offs(SC, lambda t: sw_(t) * .2)[:int(len(SC) * .93)]), stroke='bg', sw=1.3, op=.32))

# pień trzewny i jego gałęzie
TR = cline([(254, 46), (245, 40), (236, 37)])
HC = cline([(236, 37), (214, 31), (188, 33), (166, 41)])
SPL = cline([(236, 37), (240, 26), (254, 18), (276, 14), (300, 16)])
HPR = cline([(166, 41), (154, 34), (146, 22), (143, 8)])
GD = cline([(166, 41), (163, 56), (158, 78), (153, 100)])
defs += lin_grad(FID + '-gsp', [(0, ART, 1), (.45, ART, .8), (1, ART, 0)], x1=240, y1=0, x2=300, y2=0, units='userSpaceOnUse')
defs += lin_grad(FID + '-ghp', [(0, ART, 0), (.7, ART, .9), (1, ART, 1)], x1=0, y1=8, x2=0, y2=40, units='userSpaceOnUse')
o.append('<path d="%s" style="fill:none;stroke:url(#%s-gsp);stroke-width:4.6;stroke-linecap:round"/>' % (pl(SPL), FID))
o.append('<path d="%s" style="fill:none;stroke:url(#%s-ghp);stroke-width:3.8;stroke-linecap:round"/>' % (pl(HPR), FID))
o.append(vessel(TR, 8.5, ART))
o.append(vessel(HC, 5.6, ART))
# t. żołądkowo-dwunastnicza: za częścią górną dwunastnicy – linia przerywana
GL = LineString(GD)
g1 = GL.project(Point(162, 70)); g2 = GL.project(Point(156, 96))
o.append(vessel(sub(GL, 0, g1), 4.2, ART))
o.append(path(pl(sub(GL, g1, g2)), stroke=ART, sw=3.4, extra='stroke-dasharray:3.6 2.6', cap=False))
o.append(vessel(sub(GL, g2, GL.length), 4.2, ART, casing=False))
# łuki trzustkowo-dwunastnicze
IPD = cline([(234, 166), (224, 170), (214, 174)])
SA = cline([(153, 100), (141, 112), (133.5, 130), (132.5, 150)])          # górna przednia
IA = cline([(214, 174), (192, 186), (160, 188.5), (141, 182), (133.5, 168), (132.5, 150)])   # dolna – gałąź przednia
SP = cline([(155, 92), (149, 108), (147, 128), (147, 148)])            # górna tylna
IP = cline([(214, 174), (196, 175), (170, 176), (153, 168), (147, 148)])      # dolna – gałąź tylna
o.append(circle(132.5, 150, 6.5, fill='hi', op=.85))
o.append(circle(147, 148, 6.5, fill='hi', op=.6))
for Cc in (SP, IP):
    o.append(path(pl(Cc), stroke=ART, sw=2.5, extra='stroke-dasharray:4 2.6', cap=False, op=.85))
# gałązki do dwunastnicy i głowy trzustki
tw = ''
for Cc, n in ((SA, 6), (IA, 12)):
    L = LineString(Cc)
    Nn = normals(Cc)
    for i in range(1, n):
        idx = int(i / n * (len(Cc) - 1))
        p, nn = Cc[idx], Nn[idx]
        sg = 1 if duo.distance(Point(p[0] + nn[0] * 6, p[1] + nn[1] * 6)) < duo.distance(Point(p[0] - nn[0] * 6, p[1] - nn[1] * 6)) else -1
        tw += 'M%s %sL%s %s' % (f(p[0]), f(p[1]), f(p[0] + sg * nn[0] * 7.5), f(p[1] + sg * nn[1] * 7.5))
        if i % 2 == 0:
            tw += 'M%s %sL%s %s' % (f(p[0]), f(p[1]), f(p[0] - sg * nn[0] * 6), f(p[1] - sg * nn[1] * 6))
o.append(path(tw, stroke=ART, sw=1))
o.append(vessel(IPD, 3.6, ART, casing=False))
for Cc in (SA, IA):
    o.append(vessel(Cc, 3, ART, hl=False, casing=False))

# ================= powiększenie: ostatnia arkada i krótkie gałązki =================
IX, IY, IR = 56, 626, 42
ring = Point(IX, IY).buffer(IR, 48)
src = bpt(0.80, 4)
o.append(circle(src[0], src[1], 10, stroke='cc', sw=1.2))
# linie łączące (styczne w przybliżeniu)
dxs, dys = IX - src[0], IY - src[1]
dl = math.hypot(dxs, dys)
ux, uy = dxs / dl, dys / dl
o.append(path('M%s %sL%s %sM%s %sL%s %s' % (f(src[0] - uy * 10), f(src[1] + ux * 10), f(IX - uy * IR), f(IY + ux * IR),
                                           f(src[0] + uy * 10), f(src[1] - ux * 10), f(IX + uy * IR), f(IY - ux * IR)), stroke='cc', sw=.9, op=.45))
o.append(path(geom_d(ring), fill='bg'))
o.append(path(geom_d(ring), fill='teal', fop=.09))
wall = ring.intersection(pg([(IX - 50, IY + 12), (IX + 50, IY + 12), (IX + 50, IY + 60), (IX - 50, IY + 60)]))
o.append(path(geom_d(wall), fill='soft'))
o.append(path(geom_d(wall), fill='musc', fop=.12))
o.append(path(geom_d(wall.intersection(box(IX - 50, IY + 12, IX + 50, IY + 16))), fill='bg', fop=.5))
arc = LineString([(IX - 46 + i * 2, IY - 23 + 9 * math.sin(math.pi * (i * 2) / 92)) for i in range(47)]).intersection(ring.buffer(-.5))
o.append(path(pl(list(arc.coords)), stroke=ART, sw=3.4))
vd = ''
fd = ''
bd = ''
for x in (IX - 24, IX - 8, IX + 8, IX + 24):
    y0 = IY - 23 + 9 * math.sin(math.pi * (x - IX + 46) / 92)
    vd += 'M%s %sL%s %s' % (f(x), f(y0), f(x), f(IY + 9))
    fd += 'M%s %sQ%s %s %s %sL%s %s' % (f(x), f(IY + 9), f(x - 1), f(IY + 13), f(x - 4.5), f(IY + 17), f(x - 6.5), f(IY + 30))
    bd += 'M%s %sQ%s %s %s %sL%s %s' % (f(x), f(IY + 9), f(x + 1), f(IY + 13), f(x + 4.5), f(IY + 17), f(x + 6.5), f(IY + 27))
o.append(path(vd, stroke=ART, sw=2))
o.append(path(fd, stroke=ART, sw=1.6))
o.append(path(bd, stroke=ART, sw=1.4, extra='stroke-dasharray:2.4 2', cap=False, op=.8))
o.append(path('M%s %sL%s %s' % (f(IX - 38.2), f(IY + 12), f(IX + 38.2), f(IY + 12)), stroke='cc', sw=1.5))
o.append(path(geom_d(ring), stroke='cc', sw=1.6))

body = '\n'.join(o)

# ================= opisy =================
t = []
def lab(x, y, lines, anchor='start', halo=False, style=NAME):
    t.append(text(x, y, lines, anchor=anchor, halo=halo, style=style))
def ld(*pts, **kw):
    t.append(leader(list(pts), **kw))

lab(8, 20, ['tętnica wątrobowa', 'wspólna']); ld((112, 24), (150, 22), (192, 31.5))
lab(8, 60, ['tętnica żołądkowo-', '-dwunastnicza']); ld((116, 58), (164, 54))
lab(374, 34, 'pień trzewny', 'end'); ld((294, 31), (270, 31), (247, 40))
lab(374, 56, 'aorta', 'end'); ld((338, 52), (263, 60))
lab(374, 76, ['tętnica krezkowa', 'górna'], 'end'); ld((274, 80), (240, 95))
t.append('<text x="374" y="108" text-anchor="end" style="fill:currentColor;%s">jelito czcze <tspan style="%s">– górne 2/5</tspan></text>' % (NAME, NOTE))
ld((300, 112), (304, 132))
lab(374, 566, ['jelito kręte', ('dolne 3/5', NOTE)], 'end'); ld((300, 562), (286, 528))
lab(162, 135, ['głowa', 'trzustki'], 'start', halo=True, style=NOTE)
lab(8, 112, 'dwunastnica', style=NAME); ld((84, 108), (107, 114))
lab(8, 138, [('bliższa połowa –', NOTE), ('pień trzewny,', NOTE), ('dalsza – tętnica', NOTE), ('krezkowa górna', NOTE)], style=NOTE)

lab(283, 167, 'krezka', 'middle', style=NOTE)
# numery przy tętnicach trzustkowo-dwunastniczych
t.append(num(142, 112, 1)); t.append(num(182, 189, 2)); t.append(num(139.6, 149.5, 3))
KX, KY = 8, 238
key = [(1, ['tętnice trzustkowo-dwunastnicze', ('górne: przednia i tylna', NOTE)]),
       (2, ['tętnica trzustkowo-dwunastnicza', ('dolna: gałąź przednia i tylna', NOTE)]),
       (3, ['łuki trzustkowo-dwunastnicze', ('przedni i tylny (linia przerywana)', NOTE)])]
y = KY
for n, lines in key:
    t.append(num(KX + 8, y - 4, n))
    lab(KX + 21, y, lines, style='font-size:12px;font-weight:650')
    y += 33

a1 = art_pts[6][7]
lab(8, 352, ['tętnice jelita czczego', 'i krętego (12–20)']); ld((136, 348), a1)
ua, ub = nodesU[2][3], nodesU[2][4]
a2 = arc_at(2, ua, ub, .5)
lab(8, 400, ['arkady', ('3–5 pięter', NOTE)]); ld((54, 396), a2)
lab(8, 444, ['tętnica', 'krętniczo-', '-okrężnicza']); ld((56, 440), (92, 450), IC[int(len(IC) * .72)])

# powiększenie
lab(112, 606, ['ostatnia arkada']); ld((108, 602), (80, 607.5))
lab(112, 628, ['krótkie gałązki', ('prostopadłe do ściany jelita, nie zespalają się', NOTE)]); ld((108, 624), (64, 624))
lab(112, 664, [('u przyczepu krezki rozdwajają się i obejmują cewę', NOTE)], style=NOTE); ld((108, 660), (86, 652), (76, 645))

out = svg(FID, H, 'Tętnice jelita cienkiego: łuki trzustkowo-dwunastnicze, tętnica krezkowa górna, arkady', body + '\n' + '\n'.join(t), defs)
print(write(FID, out), len(out))
