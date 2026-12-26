# Rycina gardlo-lykanie: łykanie w kolejnych kadrach (uproszczony przekrój strzałkowy, twarz w lewo).
import math
import o2lib as L
from o2lib import V, P, Polygon, LineString, Point, box, unary_union, geom_d, path, circle, text, leader, NAME, NOTE, HALO
from shapely import affinity

FID = 'gardlo-lykanie'
DW, DH = 168, 150      # pole rysunku w kadrze
ROW = 160              # odstęp kadrów
TOP = 28               # początek pierwszego kadru
DX = 8                 # lewa krawędź kadru
TX = DX + DW + 10      # kolumna tekstu
SHIFT = 9              # scena przesunięta w górę (więcej przełyku na dole kadru)
LAR_UP = (-6, -11)     # przesunięcie krtani i kości gnykowej przy łykaniu (ku górze i do przodu)


def cr(pts, closed=True, n=10):
    return L.smooth(pts, closed=closed, n=n)


# ---------- elementy stałe ----------
FACE = [(15, 0), (11, 9), (6, 17), (2.5, 23), (4, 27.5), (11, 30.5), (11, 37), (9, 43), (13, 48.5), (9, 53.5),
        (12, 60), (10.5, 68), (13, 76), (22, 81), (40, 86.5), (56, 91), (65, 96), (69.5, 103), (71.5, 112), (71.5, 124),
        (73, 136), (74, 150), (74.6, 172)]
SIL = P(cr(FACE, closed=False) + [(DW + 2, 172), (DW + 2, -2), (15, -2)])
NASAL = P(cr([(13, 27), (18, 17), (36, 10), (62, 8.5), (82, 12.5), (90, 19), (91.5, 30), (89, 39.5), (60, 40.8),
              (24, 41.2), (15, 36)]))
CONCHAE = [P(cr([(30, 35.5), (50, 31.5), (78, 31.5), (86, 34), (80, 37.5), (52, 38), (32, 38.5)])),
           P(cr([(38, 25.5), (56, 21.5), (78, 21.5), (84, 24), (78, 27.5), (56, 28), (40, 28.5)])),
           P(cr([(56, 15.5), (70, 13.5), (80, 14.5), (78, 17.5), (64, 18), (57, 18.5)]))]
HARD = P(cr([(17, 41.8), (50, 41.4), (86, 40.6), (88.5, 42.6), (86, 45.6), (50, 46.2), (18, 46.6), (15, 44.4)]))
INC_U = P(cr([(12.5, 44), (16.5, 43.5), (16.8, 48), (14.6, 51.2), (12.6, 48)]))
INC_L = P(cr([(13.5, 51.8), (15.6, 50.8), (17.6, 53.5), (17, 58.5), (13.8, 58)]))
MAND = P(cr([(12, 58.5), (20, 56.5), (27, 62), (28.5, 72), (25, 80), (16, 81), (12, 72), (11, 64)]))
WALL = [(88, 15), (100, 12.5), (112, 18), (119.5, 29), (121.5, 42), (121.5, 60), (120.8, 80), (119.5, 100),
        (118.3, 120), (117.5, 136), (117.2, 152), (117, 172)]
WALL_P = WALL[:4] + [(121.2, 36), (117.2, 41.5), (121.3, 47), (121.5, 60)] + WALL[6:]
VERT = [(127, 28, 9, 'atlas'), (126.5, 41, 25, 'c2'), (126, 72, 16, ''), (125.6, 92, 16, ''), (125.2, 112, 16, ''),
        (124.8, 132, 16, ''), (124.4, 152, 16, '')]


def lumen(wall):
    """jama gardła z przejściem w przełyk; przód przykrywają narządy."""
    return P(cr(wall, closed=False, n=8) + [(112.6, 172), (112.5, 152), (111.5, 136), (108, 112), (100, 97), (98, 80), (97, 64),
                                            (91, 50), (87, 41)])


# ---------- narządy ruchome ----------
def soft_palate(raised):
    if not raised:
        return P(cr([(86, 40.6), (92, 42), (98, 49.5), (102, 59), (102.6, 66), (99.6, 67.4), (95.8, 59), (90.5, 50.5),
                     (86, 46)]))
    return P(cr([(86, 40.6), (96, 38.4), (107, 37.8), (114.5, 38.6), (117.6, 41.4), (115, 44.4), (105, 45),
                 (94, 46.2), (86, 46)]))


def tongue(state):
    if state == 'rest':
        pts = [(17.5, 54), (24, 51.2), (36, 52.2), (50, 53.6), (64, 53.6), (78, 52.6), (90, 56), (96.8, 64), (99, 76), (98.8, 88),
               (96, 94.5), (90, 97), (79, 97.4), (66, 93), (48, 85), (32, 75.5), (22, 65), (17.5, 58.5)]
    else:  # przyciśnięty do podniebienia twardego; kęs w zagłębieniu z tyłu
        pts = [(17.5, 52.5), (23, 47.8), (40, 47), (58, 47), (70, 47.6), (78, 51), (86, 57.5), (94, 63), (99, 72),
               (100.4, 84), (97.6, 91.5), (90, 89), (80, 84.6), (68, 82.4), (52, 79), (36, 72.5), (24, 64), (17.5, 58)]
    return P(cr(pts))


def larynx(dx, dy):
    thy = P(cr([(82, 104), (88.5, 101.5), (91.5, 110), (91.6, 127), (88.5, 131), (83.5, 129), (81.5, 116)]))
    cric_a = P(cr([(84.5, 134), (90.5, 133.4), (91, 140), (85.5, 140.5)]))
    cric_p = P(cr([(106.2, 124), (111.5, 121.5), (113, 134), (113.2, 150), (113.4, 172), (106.8, 172), (106.6, 150), (106, 138)]))
    ary = P(cr([(106.2, 124.5), (107.5, 115), (109.5, 112.5), (111.6, 121.5)]))
    lum = P([(91.5, 104), (106, 110), (106.5, 172), (91.5, 172)])
    folds = P(cr([(91.6, 117.5), (97.5, 121.5), (91.6, 124)])).union(P(cr([(106.3, 117.5), (100.8, 121.5), (106.3, 124)])))
    hy = affinity.rotate(P([(78 + 6.2 * math.cos(a / 10 * math.pi), 98 + 3.2 * math.sin(a / 10 * math.pi)) for a in range(20)]), 18)
    g = [thy, cric_a, cric_p, ary, lum, folds, hy]
    return [affinity.translate(x, dx, dy) for x in g]


def epiglottis(state, dx=0, dy=0):
    if state == 'up':
        pts = [(89.6, 106), (91.2, 97), (95, 89), (99.5, 82), (102.6, 79.6), (102.4, 82.6), (98.8, 90), (95.2, 98),
               (93, 107)]
    else:  # przechylona ku tyłowi – nakrywa wejście do krtani
        pts = [(89.6, 105), (93, 99.6), (99, 98), (106.5, 99.5), (110.6, 102.2), (109.4, 104.6), (103, 103), (96.5, 103.2),
               (93, 107)]
    return affinity.translate(P(cr(pts)), dx, dy)


def bolus_d(pts):
    return P(cr(pts))


# ---------- scena ----------
def scene(st):
    out = []
    dx, dy = st['lar']
    wall = WALL_P if st['palate_up'] else WALL
    thy, cric_a, cric_p, ary, lum, folds, hy = larynx(dx, dy)
    lumn = lumen(wall).union(lum.difference(folds))
    if st.get('eso_open'):
        lumn = lumn.union(P(cr([(111.6, 129), (117.4, 128.5), (118.4, 131), (121, 136), (121.4, 142), (119.6, 148.5), (118.6, 154), (118.6, 172), (111.2, 172), (111.2, 154), (110, 148.5), (108.4, 142), (108.6, 136), (111, 131)])))
    else:
        lumn = lumn.difference(box(0, 134 + dy, DW + 4, 180).difference(box(0, 0, 113 + dx * .3, 180)))  # przełyk zapadnięty
    oral = P(cr([(17, 47), (50, 46.6), (86, 45.8), (93, 52), (97.5, 62), (99, 74), (60, 70), (22, 60)]))
    air = lumn.union(oral).union(NASAL)
    sp = soft_palate(st['palate_up'])
    tg = tongue(st['tongue'])
    epi = epiglottis(st['epi'], dx, dy)
    fade = st.get('fade', 1)
    # tkanki miękkie i jamy
    tissue = SIL.difference(air)
    out.append(path(geom_d(tissue), fill='soft'))
    out.append(path(geom_d(air.intersection(SIL)), fill='bg'))
    out.append(path(geom_d(air.intersection(SIL)), fill='ven', fop=.05))
    # kręgi (tło)
    vd = ''
    for x, y, h, kind in VERT:
        if kind == 'atlas':
            vd += L.cr_d([(x, y), (x + 7, y - .5), (x + 8, y + h / 2), (x + 7, y + h), (x, y + h), (x - 1, y + h / 2)])
        else:
            pts = [(x, y), (x + 21, y - .8), (x + 23, y + h / 2), (x + 21, y + h + .8), (x, y + h), (x - 1.2, y + h / 2)]
            if kind == 'c2':
                pts = [(x + 4, y - 8), (x + 9, y - 13), (x + 14, y - 8), (x + 21, y - .8), (x + 23, y + h / 2), (x + 21, y + h + .8),
                       (x, y + h), (x - 1.2, y + h / 2), (x, y)]
            vd += L.cr_d(pts)
    out.append(path(vd, fill='bone', stroke='cc', sw=.8, sop=.35))
    # małżowiny nosowe (tło)
    out.append(path(''.join(geom_d(c) for c in CONCHAE), fill='soft', stroke='cc', sw=.8, sop=.35))
    # zarysy jam
    out.append(path(geom_d(NASAL), stroke='cc', sw=1, op=.5))
    out.append(path(L.poly_d(cr(wall, closed=False), closed=False), stroke='cc', sw=1.5, op=.8))
    if not st.get('eso_open'):
        out.append(path('M%s %sL115.4 172' % (L.f(113 + dx * .3), L.f(134.5 + dy)), stroke='cc', sw=1.2, op=.7))
    else:
        out.append(path('M111.6 130C110.4 133 108.4 136 108.4 142S110.4 151 111.2 155L111.3 172M117.4 129.5C119.4 132 121.4 136 121.4 142S119 151 118.6 155L118.6 172', stroke='cc', sw=1.1, op=.7))
    # kości stałe
    out.append(path(geom_d(HARD), fill='bone', stroke='cc', sw=1.1))
    out.append(path(geom_d(MAND), fill='bone', stroke='cc', sw=1.1))
    out.append(path(geom_d(INC_U) + geom_d(INC_L), fill='bg', stroke='cc', sw=.9))
    g = '<g style="opacity:%s">' % fade if fade < 1 else '<g>'
    out.append(g)
    # krtań
    out.append(path(geom_d(unary_union([thy, cric_a, cric_p, ary])), fill='bone', stroke='cc', sw=1.1))
    out.append(path(geom_d(folds), fill='soft', stroke='cc', sw=.9, sop=.7))
    # fałd nalewkowo-nagłośniowy (brzeg wejścia do krtani)
    ax, ay = 109.5 + dx, 112.5 + dy
    ex_, ey_ = (93 + dx, 100 + dy) if st['epi'] == 'up' else (100 + dx, 103 + dy)
    out.append(path('M%s %sQ%s %s %s %s' % (L.f(ex_), L.f(ey_), L.f((ex_ + ax) / 2), L.f((ey_ + ay) / 2 - 3), L.f(ax), L.f(ay)),
                    stroke='cc', sw=1, op=.55))
    # język i podniebienie miękkie
    out.append(path(geom_d(tg) + geom_d(sp), fill='bg'))
    out.append(path(geom_d(tg), fill='url(#%s-tg)' % FID, stroke='cc', sw=1.3))
    out.append(path(geom_d(sp), fill='musc', fop=.72, stroke='cc', sw=1.2))
    out.append(path(geom_d(epi), fill='bone', stroke='cc', sw=1.1))
    out.append(path(geom_d(hy), fill='bone', stroke='cc', sw=1.1))
    out.append('</g>')
    # kęs
    if st.get('bolus'):
        bp = P(cr(st['bolus']))
        out.append(path(geom_d(bp), fill='yel', fop=.82, stroke='yel', sw=1))
        c = bp.representative_point()
        out.append(path(L.cr_d([(c.x - 2.5, c.y - 1.2), (c.x - .8, c.y - 2.6), (c.x + 1.6, c.y - 2.2), (c.x - .2, c.y - .9)]), fill='bg', op=.65))
    # wargi (zaróżowienie przy obrysie)
    lips = P(cr([(10.5, 40), (14.5, 42), (16, 47.5), (14, 49.2), (16, 51), (15.5, 56), (12, 58.5), (8, 53.5), (12.5, 49),
                 (8.5, 44)])).intersection(SIL)
    out.append(path(geom_d(lips), fill='musc', fop=.4))
    # obrys twarzy i szyi
    out.append(path(L.poly_d(cr(FACE, closed=False), closed=False), stroke='cc', sw=1.6))
    return out


# ---------- stany ----------
BOL0 = [(42, 50.6), (48, 47.4), (58, 46.9), (68, 47.6), (73, 50.5), (66, 53.6), (52, 54)]
S0 = {'palate_up': False, 'tongue': 'rest', 'lar': (0, 0), 'epi': 'up', 'bolus': BOL0}
BOL1 = [(74, 49.5), (80, 46.8), (90, 46.6), (98, 50), (101, 57), (98.5, 62.5), (92, 60.5), (84, 55.5), (77, 52.5)]
S1 = {'palate_up': True, 'tongue': 'press', 'lar': LAR_UP, 'epi': 'up', 'bolus': BOL1}
BOL2 = [(100, 47.5), (110, 45.8), (117.5, 47.4), (120, 58), (119.8, 76), (118.8, 94), (117.2, 110), (115, 122),
        (112, 116), (111.5, 100), (110.8, 84), (107.5, 68), (102, 56)]
S2 = {'palate_up': True, 'tongue': 'press', 'lar': LAR_UP, 'epi': 'down', 'bolus': BOL2}
BOL3 = [(114.8, 132.6), (118.8, 134.6), (120.2, 140.5), (119, 146.5), (114.8, 149), (110.6, 146.5), (109.6, 140.5), (110.8, 134.6)]
S3 = {'palate_up': False, 'tongue': 'rest', 'lar': (0, 0), 'epi': 'up', 'bolus': BOL3, 'eso_open': True}

defs = ''
defs += L.arrow_marker(FID + '-ab', 'teal', 1.0)
defs += L.arrow_marker(FID + '-ar', 'art', 1.0)
defs += L.arrow_marker(FID + '-ay', 'yel', 1.0)
defs += L.lin_grad(FID + '-tg', [(0, 'musc', .42), (1, 'musc', .66)], 0, 0, 0, 1)
defs += '<clipPath id="%s-clip"><rect x="0" y="0" width="%s" height="%s" rx="10"/></clipPath>' % (FID, DW, DH)

body = []
lab = []
MK = {'teal': '-ab', 'art': '-ar', 'yel': '-ay'}


def arrow(pts, col, sw=2.0, dash=None, op=None):
    ex = 'marker-end:url(#%s%s)' % (FID, MK[col])
    if dash:
        ex += ';stroke-dasharray:%s' % dash
    return path(L.cr_d(pts, closed=False), stroke=col, sw=sw, extra=ex, op=op)


def frame(i, st, extra, inner_labels):
    y0 = TOP + i * ROW
    g = '<g transform="translate(%s %s)">' % (DX, L.f(y0))
    g += '<g style="clip-path:url(#%s-clip)"><g transform="translate(0 %s)">' % (FID, -SHIFT) + ''.join(scene(st)) + ''.join(extra) + ''.join(inner_labels) + '</g></g>'
    g += '<rect x="0" y="0" width="%s" height="%s" rx="10" style="fill:none;stroke:currentColor;stroke-opacity:.28;stroke-width:1"/>' % (DW, DH)
    g += '</g>'
    body.append(g)
    return y0


def col_text(y0, num, title, sub, items):
    ty = y0 + 14
    if num is not None:
        lab.append(circle(TX + 8, ty - 4.5, 8.5, fill='cc'))
        lab.append('<text x="%s" y="%s" text-anchor="middle" style="fill:var(--fig-bg,#fdfbf2);font-size:12px;font-weight:750">%s</text>' % (L.f(TX + 8), L.f(ty), num))
        tx = TX + 21
    else:
        tx = TX
    lab.append(text(tx, ty, [(title, 'font-size:13.5px;font-weight:750')]))
    yy = ty + 16
    if sub:
        lab.append(text(TX, yy, [(sub, 'font-size:11.5px;font-weight:600;font-style:italic;opacity:.75')]))
        yy += 18
    for col, lines in items:
        lab.append(path('M%s %sL%s %s' % (TX + 1, L.f(yy - 8.5), TX + 1, L.f(yy - 8.5 + 13.5 * (len(lines) - 1) + 10)),
                        stroke=col, sw=2.4, op=.9))
        lab.append(text(TX + 8, yy, [(t, NOTE) for t in lines], lh=13.5))
        yy += 13.5 * len(lines) + 6


# kadr 0 – spoczynek / oddychanie
y = frame(0, S0, [arrow([(26, 24.5), (58, 22.5), (84, 25), (102, 30), (110.5, 44), (111.5, 64), (109.5, 82), (103, 96),
                         (98.5, 110), (98.8, 132), (99, 149)], 'teal', 2.1)],
          [text(56, 38.5, [('jama nosowa', 'font-size:11.5px;font-weight:600')], anchor='middle', halo=True),
           text(52, 70, [('język', 'font-size:12px;font-weight:650')], anchor='middle', halo=True),
           text(36, 104, [('kość', 'font-size:11.5px;font-weight:600'), ('gnykowa', 'font-size:11.5px;font-weight:600')], anchor='middle', halo=True, lh=12.5),
           leader([(49, 103), (72.5, 98.5)], sw=1)])
lab.append(text(TX, y + 14, [('Przed łykaniem', 'font-size:13.5px;font-weight:750')]))
lab.append(text(TX, y + 30, [('oddychanie: powietrze z jamy', 'font-size:11.5px;font-weight:500;opacity:.8'),
                             ('nosowej przez gardło do krtani', 'font-size:11.5px;font-weight:500;opacity:.8')], lh=13.5))
rows0 = [('kęs', 64, (60, 48.5)), ('podniebienie miękkie', 82, (100.4, 61)), ('tylna ściana gardła', 100, (121, 76)),
         ('nagłośnia', 118, (99.5, 85)), ('krtań', 134, (99.5, 128)), ('przełyk', 150, (115, 146))]
for nm, yy, (tx, ty) in rows0:
    lab.append(text(TX + 6, y + yy + 4, [(nm, 'font-size:12px;font-weight:650')]))
    lab.append(leader([(TX + 2, y + yy), (DX + tx, y + ty - SHIFT)], sw=1))

# kadr 1 – faza przygotowawcza
y = frame(1, S1, [arrow([(30, 60), (48, 56.5), (66, 56.5)], 'art', 2),
                  arrow([(102.5, 66), (108, 58), (110, 49)], 'art', 2, dash='3 2.2'),
                  arrow([(67.5, 136), (64.5, 124), (62.5, 112)], 'art', 2)], [])
col_text(y, '1', 'Faza przygotowawcza', 'zależna od woli',
         [('art', ['język przyciska kęs do pod-', 'niebienia i pcha go ku cieśni']),
          ('art', ['kość gnykowa i krtań: ku górze', 'i do przodu, pod język']),
          ('art', ['podniebienie miękkie poziomo', 'do wału Passavanta – odcina', 'część nosową gardła'])])

# kadr 2 – faza druga
y = frame(2, S2, [arrow([(104.5, 51), (114.6, 60), (115.4, 82), (114, 104), (113.2, 126)], 'yel', 2.1),
                  arrow([(93.5, 72.5), (100.5, 78.5), (103.5, 86)], 'art', 1.9)], [])
col_text(y, '2', 'Faza druga', 'odruchowa, trwa chwilę',
         [('yel', ['cieśń się otwiera – kęs', '„wystrzelony” do gardła']),
          ('yel', ['ślizga się po podniebieniu', 'miękkim i tylnej ścianie gardła']),
          ('art', ['nagłośnia przechyla się ku', 'tyłowi, zamyka wejście do krtani'])])

# kadr 3 – faza przełykowa
y = frame(3, S3, [arrow([(114.8, 150.5), (114.8, 154), (114.8, 157.5)], 'yel', 2.1)], [])
col_text(y, '3', 'Faza przełykowa', 'odruchowa',
         [('yel', ['kęs przechodzi przełykiem', 'do żołądka (zob. przełyk)'])])
# podsumowanie
sy = y + 98
lab.append('<rect x="%s" y="%s" width="%s" height="50" rx="8" style="fill:%s;fill-opacity:.35;stroke:currentColor;stroke-opacity:.18;stroke-width:1"/>' % (TX - 4, sy - 14, 380 - TX - 4, V['soft4']))
lab.append(text(TX + 4, sy + 2, [('fazy 1 + 2 – akt', 'font-size:12px;font-weight:700'), ('policzkowo-gardłowy', 'font-size:12px;font-weight:700')], lh=14))
lab.append(text(TX + 4, sy + 30, [('od dotknięcia cieśni: odruchowo', NOTE)]))

H = TOP + 3 * ROW + DH + 30
# legenda
LYb = H - 9
xx = 10
for col, nm in (('yel', 'kęs'), ('teal', 'powietrze'), ('art', 'ruch narządów')):
    lab.append(path('M%s %sL%s %s' % (xx, LYb - 4, xx + 20, LYb - 4), stroke=col, sw=2.2,
                    extra='marker-end:url(#%s%s)' % (FID, MK[col])))
    lab.append(text(xx + 28, LYb, [(nm, NOTE)]))
    xx += 28 + L.tw(nm, 11.5, 500) + 22
lab.append(text(10, 17, [('uproszczony przekrój strzałkowy – twarz zwrócona w lewo', NOTE)]))

L.write(FID, L.svg(FID, H, 'Łykanie – trzy fazy w uproszczonym przekroju strzałkowym', '\n'.join(body) + '\n' + '\n'.join(lab), defs))
print('ok', H)
