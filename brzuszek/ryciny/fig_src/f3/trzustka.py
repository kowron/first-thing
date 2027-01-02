from f3lib import *
from shapely.geometry import box
from shapely.ops import unary_union
from shapely import affinity

FID = 'trzustka'
H = 406
o = []
defs = ''


def shade(G, dx=-3, dy=-3, op=.11, hl=.5, clip=None):
    a = G.difference(affinity.translate(G, dx, dy))
    b = G.difference(affinity.translate(G, -dx * .8, -dy * .8))
    if clip is not None:
        a, b = a.intersection(clip), b.intersection(clip)
    return path(geom_d(a), fill='cc', fop=op) + path(geom_d(b), fill='bg', fop=hl)


def sub(ls, a, b, step=1.5):
    n = max(2, int(abs(b - a) / step))
    return [ls.interpolate(a + (b - a) * i / n).coords[0] for i in range(n + 1)]


# ---------- aorta (tło) i tętnica trzewna ----------
defs += lin_grad(FID + '-gao', [(0, 'art', 0), (.3, 'art', .5), (.75, 'art', .5), (1, 'art', 0)], x1=0, y1=92, x2=0, y2=170, units='userSpaceOnUse')
o.append('<path d="M210 92L210 170" style="fill:none;stroke:url(#%s-gao);stroke-width:17"/>' % FID)

# ---------- śledziona ----------
SP = pg(smooth([(337, 97), (351, 86), (364, 92), (371, 128), (369, 176), (360, 207), (346, 211), (338.5, 192), (342, 156), (336.5, 126)], n=10, k=.9))
o.append(path(geom_d(SP), fill='soft4'))
o.append(shade(SP, op=.12))
o.append(path(geom_d(SP), stroke='cc', sw=1.8))
o.append(path('M347 112Q352 150 348 192', stroke='cc', sw=1, op=.3))

# ---------- żyła wrotna, przewód żółciowy (za dwunastnicą) ----------
PV = cline([(178, 204), (174, 174), (164, 142), (154, 114), (149, 98)])
o.append(vessel(PV, 11, 'mix'))
o.append('<ellipse cx="149" cy="98" rx="5.6" ry="2.2" transform="rotate(-18 149 98)" style="fill:%s;stroke:currentColor;stroke-width:.9"/>' % V['mix'])
BD = cline([(111, 100), (110, 128), (108, 160), (107, 196), (105, 213), (102.5, 221.5)])
bl = LineString(BD)
o.append(vessel(sub(bl, 0, 14), 6.4, 'grn'))

# ---------- dwunastnica ----------
DC = [(150, 131), (128, 131), (107, 131), (92, 141), (87, 162), (87, 228), (88, 262), (96, 284), (118, 295), (165, 297), (200, 293),
      (226, 278), (241, 256), (246, 240)]
C1 = cline(DC, 1.2)
C2 = cline([(246, 240), (250, 227), (260, 220), (271, 226), (275, 246)], 1.2, k=.9)
w1 = wfun([(0, 33), (.2, 31), (1, 30)])
T = unary_union([Point(p).buffer(w1(i / (len(C1) - 1)) / 2, 12) for i, p in enumerate(C1)] + [Point(p).buffer(13.5, 12) for p in C2])
T = T.difference(box(150, 100, 175, 160)).difference(box(258, 243, 300, 270))
T = T.buffer(-.6).buffer(.6)
o.append(path(geom_d(T), fill='soft'))
o.append(shade(T))
o.append(path(pl(sub(bl, 16, 46)), stroke='grn', sw=4.2, extra='stroke-dasharray:4.2 3', cap=False, op=.8))
# okno w ścianie przedniej części zstępującej
W = T.buffer(-3.8).intersection(box(60, 166, 130, 242)).buffer(-6).buffer(6)
o.append(path(geom_d(W), fill='soft'))
o.append(path(geom_d(W), fill='musc', fop=.3))
o.append(path(geom_d(W.difference(affinity.translate(W, 2.2, 3.5))), fill='cc', fop=.12))
dfo = ''
y = 173
while y < 240:
    arc = LineString([(66 + i * 2.2, y + 2.2 * math.sin(math.pi * i / 18)) for i in range(19)])
    g = arc.intersection(W.buffer(-.8))
    if not g.is_empty:
        for part in (g.geoms if hasattr(g, 'geoms') else [g]):
            if part.length > 3:
                dfo += pl(list(part.coords))
    y += 6
o.append(path(dfo, stroke='bg', sw=2.4, op=.6))
o.append(path(dfo, stroke='cc', sw=.8, op=.4, extra='transform:translate(0,1.5px)'))
for (py, sz) in ((222, 1.0), (182, .72)):
    pp = pg(smooth([(99.4, py - 5.5 * sz), (94.5, py - 3.2 * sz), (89.5, py + 1.5 * sz), (93.5, py + 4.6 * sz), (99.4, py + 5.5 * sz)], n=8))
    o.append(path(geom_d(pp.intersection(W.buffer(.5))), fill='soft', stroke='cc', sw=1.2))
    o.append(circle(90.8 + (1 - sz) * 4, py + 1.4 * sz, 1.3 * sz + .2, fill='cc'))
o.append(path(geom_d(W), stroke='cc', sw=1.4))
o.append(path(geom_d(T), stroke='cc', sw=1.8))
o.append(cut_end(150, 131, 4.6, 16.5, 0))
o.append(cut_end(273.2, 243.2, 13.4, 4.2, 0))

# ---------- trzustka ----------
PP = [(104, 164), (112, 155), (138, 153), (160, 157), (177, 175), (191, 173), (206, 158), (218, 148), (230, 144.5), (242, 149), (262, 143), (292, 130), (316, 121),
      (330, 127), (335.5, 141), (329, 157), (306, 175), (278, 195), (252, 210), (228, 224), (206, 236), (194, 243), (182, 246.5), (168, 250.5),
      (173, 257.5), (187, 261), (200, 264), (209, 268.5), (206, 278), (190, 284.5), (165, 285.5), (130, 283.5), (110, 275), (103.5, 250), (103, 200), (103, 176)]
PAN0 = pg(smooth(PP, n=10, k=.75))
PAN = pg(scallop(PAN0, period=10.5, amp=1.6, seed=11))
COVER = PAN.intersection(pg([(152, 100), (345, 100), (345, 250), (200, 250), (196, 248.2), (152, 248.2)]))
o.append(path(geom_d(PAN), fill='soft3'))
o.append(shade(PAN, op=.1, hl=.45))
o.append(path(geom_d(PAN), stroke='cc', sw=2))

# ---------- naczynia krezkowe górne (we wcięciu, przed wyrostkiem haczykowatym) ----------
VC = cline([(178, 212), (178, 250), (177.5, 300), (176, 340)])
AC = cline([(192.5, 216), (192.5, 250), (193.5, 300), (196, 340)])
o.append(vessel(VC, 9.5, 'ven'))
o.append(vessel(AC, 7.5, 'art'))
for (x, y, r, col) in ((176, 340, 4.75, 'ven'), (196, 340, 3.75, 'art')):
    o.append('<ellipse cx="%s" cy="%s" rx="%s" ry="1.9" style="fill:%s;stroke:currentColor;stroke-width:.9"/>' % (f(x), f(y), f(r), V[col]))
    o.append('<ellipse cx="%s" cy="%s" rx="%s" ry="1" style="fill:currentColor;opacity:.4"/>' % (f(x), f(y), f(r * .6)))
# szyjka i trzon przykrywają naczynia
o.append(path(geom_d(COVER), fill='soft3'))
o.append(shade(PAN, op=.1, hl=.45, clip=COVER))
vess = LineString(VC).buffer(7).union(LineString(AC).buffer(6)).difference(COVER)
o.append(lobules(PAN, n=150, seed=21, avoid=vess, op=.17))
o.append(path(geom_d(PAN.boundary.intersection(COVER.buffer(1.2)), .1), stroke='cc', sw=2))
# guz sieciowy – lekkie uwypuklenie
defs += rad_grad(FID + '-gto', [(0, 'bg', .75), (1, 'bg', 0)])
o.append('<ellipse cx="229" cy="160" rx="15" ry="11" style="fill:url(#%s-gto)"/>' % FID)
o.append(path('M214 168Q229 177 245 166', stroke='cc', sw=1, op=.28))

# ---------- tętnica trzewna, śledzionowa, wątrobowa wspólna ----------
defs += lin_grad(FID + '-ghe', [(0, 'art', 0), (.6, 'art', 1), (1, 'art', 1)], x1=182, y1=0, x2=206, y2=0, units='userSpaceOnUse')
o.append('<path d="M210 128Q198 121 184 121" style="fill:none;stroke:url(#%s-ghe);stroke-width:5;stroke-linecap:round"/>' % FID)
SA0 = [(210, 128), (217, 139), (224, 149), (234, 153), (243, 149), (250, 140)]
wav = [(250, 140)]
ax = [(262, 133), (276, 132), (290, 122), (304, 121), (317, 111), (330, 113), (339, 122), (341, 134)]
SA = cline(SA0 + ax, 1.2, k=1.0)
sl = LineString(SA)
s1 = sl.project(Point(219, 142)); s2 = sl.project(Point(247, 144))
o.append(vessel(sub(sl, 0, s1), 5.4, 'art'))
o.append(path(pl(sub(sl, s1, s2)), stroke='bg', sw=6, op=.45))
o.append(path(pl(sub(sl, s1, s2)), stroke='art', sw=4, extra='stroke-dasharray:4 2.8', cap=False))
o.append(vessel(sub(sl, s2, sl.length), 5.4, 'art'))
o.append(circle(210, 128, 6.2, fill='art', stroke='cc', sw=1))
o.append(circle(210, 128, 2.6, fill='cc', op=.35))

# ---------- żyła śledzionowa (na powierzchni tylnej – linia przerywana) ----------
SV = cline([(336, 146), (322, 154), (300, 167), (278, 179), (252, 192), (228, 202), (206, 212), (188, 217)])
o.append(path(pl(SV), stroke='bg', sw=7, op=.4))
o.append(path(pl(SV), stroke='ven', sw=4.6, extra='stroke-dasharray:5 3.2', cap=False))

# ---------- przewody ----------
o.append(path(pl(sub(bl, 46, bl.length)), stroke='bg', sw=6.4, op=.5))
o.append(path(pl(sub(bl, 46, bl.length)), stroke='grn', sw=4.2, extra='stroke-dasharray:4.2 3', cap=False))
axis = [(323, 141), (306, 150), (292, 155), (278, 166), (264, 169), (252, 179), (238, 181), (226, 190), (212, 193), (200, 203), (190, 206),
        (178, 218), (158, 225.5), (134, 228), (114, 225), (101, 222)]
PD = cline(axis, 1.2, k=.8)
dwf = wfun([(0, 2.0), (1, 4.2)])
duct = pg(ribbon(PD, lambda t: dwf(t) / 2, lambda t: -dwf(t) / 2))
AD = cline([(162, 224), (152, 204), (134, 187), (116, 181.5), (101, 182)])
# drobne przewody wpadające do głównego
tw = ''
Nn = normals(PD)
for i in range(10, len(PD) - 16, 8):
    p, nn = PD[i], Nn[i]
    sg = 1 if (i // 8) % 2 else -1
    q = PD[max(i - 4, 0)]
    tw += 'M%s %sL%s %s' % (f(p[0]), f(p[1]), f(q[0] + sg * nn[0] * 6.5), f(q[1] + sg * nn[1] * 6.5))
o.append(path(tw, stroke='oth', sw=1, op=.7))
o.append(path(geom_d(duct.buffer(1.4)), fill='bg', fop=.75))
o.append(path(pl(AD), stroke='bg', sw=4.4, op=.75))
o.append(path(pl(AD), stroke='oth', sw=1.9))
o.append(path(geom_d(duct), fill='oth', stroke='oth', sw=.5))

body = '\n'.join(o)

# ---------- opisy ----------
t = []
def lab(x, y, lines, anchor='start', halo=False, style=NAME):
    t.append(text(x, y, lines, anchor=anchor, halo=halo, style=style))
def ld(*pts, **kw):
    t.append(leader(list(pts), **kw))

lab(8, 20, ['przewód trzustkowy', 'dodatkowy']); ld((116, 24), (132, 36), (132, 185.2))
lab(8, 66, ['przewód żółciowy', 'wspólny']); ld((60, 84), (108, 104))
lab(140, 60, 'żyła wrotna'); ld((152, 65), (151, 104))
lab(185, 86, 'szyjka', 'middle'); ld((185, 91), (185, 186))
lab(212, 32, 'tętnica trzewna'); ld((210, 36), (210, 122))
lab(238, 60, 'guz sieciowy'); ld((242, 65), (232, 152))
lab(374, 86, 'tętnica śledzionowa', 'end'); ld((300, 91), (296, 119))
lab(374, 230, 'śledziona', 'end')

lab(8, 178, ['brodawka', 'mniejsza']); ld((64, 180), (95.4, 183))
lab(8, 220, ['brodawka', 'większa']); ld((64, 222), (91, 223.4))
lab(8, 336, 'dwunastnica'); ld((44, 324), (80, 296))

lab(130, 262, 'głowa', 'middle', halo=True)
lab(286, 150.5, 'trzon', 'middle', halo=True)

lab(374, 256, 'ogon', 'end'); ld((340, 252), (319, 162))
lab(374, 282, 'przewód trzustkowy', 'end'); ld((300, 270), (270, 168))
lab(374, 308, 'żyła śledzionowa', 'end'); ld((276, 298), (244, 196))

lab(8, 368, ['wcięcie', 'trzustki']); ld((52, 364), (128, 336), (169, 253))
lab(168, 366, ['żyła krezkowa', 'górna'], 'end'); ld((152, 354), (175.5, 330))
lab(204, 383, ['tętnica krezkowa', 'górna']); ld((202, 377), (196, 332))
lab(220, 342, ['wyrostek', 'haczykowaty']); ld((218, 334), (203, 271))

out = svg(FID, H, 'Trzustka od przodu: części, przewody, stosunek do dwunastnicy i naczyń', body + '\n' + '\n'.join(t), defs)
print(write(FID, out), len(out))
