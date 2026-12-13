import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *

HERE = os.path.dirname(os.path.abspath(__file__))
FIGDIR = os.path.normpath(os.path.join(HERE, '..', '..', 'data', 'notatka', 'fig'))


def bez(p0, p1, p2, p3, t):
    u = 1 - t
    return tuple(u*u*u*a + 3*u*u*t*b + 3*u*t*t*c + t*t*t*d for a, b, c, d in zip(p0, p1, p2, p3))


def offset_curve(p0, p1, p2, p3, t0, t1, off, n=24):
    """points of a cubic between t0..t1 shifted by `off` along the left normal"""
    pts = []
    for i in range(n + 1):
        t = t0 + (t1 - t0) * i / n
        x, y = bez(p0, p1, p2, p3, t)
        x2, y2 = bez(p0, p1, p2, p3, min(t + 1e-3, 1))
        x1, y1 = bez(p0, p1, p2, p3, max(t - 1e-3, 0))
        dx, dy = x2 - x1, y2 - y1
        L = (dx * dx + dy * dy) ** .5
        pts.append((x + off * dy / L, y - off * dx / L))
    return pts


def bracket(pts, tick=6):
    """bracket along a polyline with end ticks pointing to the left of the direction (toward the organ)"""
    (x0, y0), (x1, y1) = pts[0], pts[1]
    (x8, y8), (x9, y9) = pts[-2], pts[-1]
    def tk(xa, ya, xb, yb):
        dx, dy = xb - xa, yb - ya; L = (dx * dx + dy * dy) ** .5
        return (-dy / L * tick, dx / L * tick)
    ax, ay = tk(x0, y0, x1, y1); bx, by = tk(x8, y8, x9, y9)
    d = 'M%s %s' % (fmt(x0 - ax), fmt(y0 - ay)) + ''.join('L%s %s' % (fmt(x), fmt(y)) for x, y in pts) + 'L%s %s' % (fmt(x9 - bx), fmt(y9 - by))
    return '<path data-k="ld" d="%s" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>' % d


def czesci():
    fid = 'zoladek-czesci'
    T = Tf(1, 4, 10)
    o = []
    o.append(stomach(T, holes=[(226, 76, 15, 8.5)]))
    bx, by = T(226, 76)
    o.append('<ellipse cx="%s" cy="%s" rx="15" ry="8.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2.5"/>' % (fmt(bx), fmt(by)))
    # cardiac part: narrow band round the cardia (dashed)
    o.append('<path d="M%s %sC%s %s %s %s %s %s" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3" stroke-opacity=".8"/>' % (
        *T(157.5, 136), *T(172, 139), *T(184, 128), *T(185, 90)))
    # border body / pyloric part: angular notch -> greater curvature
    o.append('<path d="M%s %sL%s %s" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3" stroke-opacity=".8"/>' % (
        *T(152, 302), *T(184, 370)))
    for k in ('fundus_top', 'bottom'):
        x, y = T(*KEY[k])
        o.append('<circle cx="%s" cy="%s" r="3.8" stroke="currentColor" stroke-width="1.5" style="fill:%s"/>' % (fmt(x), fmt(y), OTH))
    L = []
    # ---- top
    x, y = T(*KEY['fundus_top'])
    L.append(text(x + 9, y - 10, 'biegun górny', 12, op='.85'))
    L.append(text(170, 18, 'wcięcie wpustowe', 12.5))
    L.append(leader((178, 23), (180, 60), T(182, 96)))
    # ---- left column
    L.append(text(16, 44, 'przełyk', 13, weight=650))
    L.append(leader((70, 40), T(141, 42)))
    L.append(text(16, 112, 'wpust', 13, weight=650))
    L.append(leader((60, 108), T(166, 104)))
    L.append(text(16, 146, 'część wpustowa', 12.5))
    L.append(leader((124, 142), T(165, 125)))
    L.append(text(16, 172, 'krzywizna\nmniejsza', 12.5))
    L.append(leader((80, 177), T(159.5, 172)))
    L.append(text(16, 212, 'odźwiernik (zwieracz)', 12.5, weight=650))
    L.append(leader((80, 218), T(78, 233)))
    L.append(text(10, 308, 'dwunastnica', 12.5))
    L.append(leader((30, 296), T(28, 271.5)))
    # ---- inside
    x, y = T(225, 98)
    L.append(text(x, y, 'bańka\npowietrzna', 11, anchor='middle', op='.9'))
    x, y = T(218, 218)
    L.append(text(x, y, 'trzon', 14, anchor='middle', weight=700))
    L.append(text(T(174, 0)[0], T(0, 287)[1], 'wcięcie\nkątowe', 12.5))
    L.append(leader((T(172, 0)[0], T(0, 292)[1]), T(160, 302)))
    # ---- right column
    L.append(text(284, 84, 'dno\n(sklepienie)', 13, weight=650))
    L.append(leader((282, 88), T(255, 82)))
    L.append(text(286, 150, 'krzywizna\nwiększa', 12.5))
    L.append(leader((284, 154), T(269.5, 150)))
    x0 = 284
    y0, y1 = T(0, 182)[1], T(0, 326)[1]
    o.append('<path d="M%s %sh6V%sh-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>' % (fmt(x0), fmt(y0), fmt(y1)))
    L.append(text(x0 + 13, 248, 'ramię\nzstępujące\n– miesza', 12.5, weight=600))
    L.append(text(286, 372, 'kolano\nżołądka', 12.5))
    L.append(leader((284, 370), T(256, 352)))
    x, y = T(*KEY['bottom'])
    L.append(text(x + 10, y + 22, 'biegun dolny', 12, op='.85'))
    # ascending arm: bracket along the lower edge of the pyloric part (pylorus -> border line)
    pts = offset_curve((104, 288), (126, 334), (160, 372), (210, 372), 0.06, 0.62, -14)
    pts = [(82, 266)] + pts if False else pts
    o.append(bracket([T(*p) for p in pts]))
    L.append(text(10, 332, 'część\nodźwiernikowa', 13, weight=650))
    L.append(text(10, 374, 'ramię wstępujące\n– opróżnia', 12.5, weight=600))
    return fid, 440, 'Części żołądka', '\n'.join(o + L)


def sasiedztwo():
    fid = 'zoladek-sasiedztwo'
    S = 0.64
    o, L, defs = [], [], []
    # patterns (hatches)
    def hatch(name, color, ang, gap=5, w=1.4):
        defs.append('<pattern id="%s-%s" width="%s" height="%s" patternUnits="userSpaceOnUse" patternTransform="rotate(%s)">'
                    '<path d="M0 0V%s" fill="none" stroke-width="%s" style="stroke:%s"/></pattern>' % (fid, name, gap, gap, ang, gap, w, color))
    hatch('hw', 'currentColor', 45, 5, 1.1)      # przednia ściana brzucha
    hatch('hn', VEN, -45, 4.5, 1.5)              # nerka i nadnercze
    hatch('hs', OTH, 45, 3.6, 1.5)               # śledziona

    def field(T, k, pts, style):
        return '<path d="%s" style="%s"/>' % (poly(T, pts), style)

    def divide(T, pts):
        return '<path d="%s" fill="none" stroke="currentColor" stroke-width="1.3" stroke-opacity=".7" stroke-linejoin="round"/>' % poly(T, pts, close=False)

    # ---------------- front wall
    T1 = Tf(S, 79, 28)
    defs.append('<clipPath id="%s-k1"><path d="%s"/></clipPath>' % (fid, stomach_fill_d(T1)))
    o.append(text(190, 18, 'ściana przednia', 14, anchor='middle', weight=700))
    o.append(stomach(T1, sw=1.8))
    LV = [(178, 100), (194, 150), (198, 232), (200, 292), (190, 336), (172, 380)]          # liver boundary
    DI = [(198, 232), (300, 300)]                                                           # diaphragm / free field
    g = ['<g clip-path="url(#%s-k1)">' % fid]
    g.append(field(T1, 'w', LV + [(40, 400), (0, 260), (120, 40)], 'fill:%s;fill-opacity:.3' % ART))
    g.append(field(T1, 'p', [(178, 100), (194, 150), (198, 232), (300, 300), (330, 0), (150, 0)], 'fill:%s;fill-opacity:.3' % VEN))
    g.append(field(T1, 'f', [(198, 232), (300, 300), (300, 420), (172, 380), (190, 336), (200, 292)], 'fill:url(#%s-hw)' % fid))
    g.append(divide(T1, LV))
    g.append(divide(T1, DI))
    g.append('</g>')
    o += g
    o.append(outline(T1, 1.8))
    gx, gy = T1(84, 214)
    o.append('<ellipse cx="%s" cy="%s" rx="7.5" ry="4.8" transform="rotate(-35 %s %s)" stroke="currentColor" stroke-width="1.4" style="fill:%s"/>' % (fmt(gx), fmt(gy), fmt(gx), fmt(gy), OTH))
    sp = offset_curve((270, 288), (270, 220), (268, 150), (262, 112), 0.15, 0.75, -9)
    o.append('<path d="%s" fill="none" stroke-width="5" stroke-linecap="round" style="stroke:%s"/>' % (poly(T1, sp, close=False), OTH))
    L.append(text(14, 102, 'wątroba', 13, weight=650))
    L.append(leader((72, 98), T1(172, 170)))
    L.append(text(14, 164, 'pęcherzyk\nżółciowy', 12.5))
    L.append(leader((80, 160), (gx - 4, gy - 2)))
    L.append(text(268, 62, 'przepona', 13, weight=650))
    L.append(leader((266, 58), T1(238, 112)))
    sx, sy = T1(*sp[len(sp) // 2])
    L.append(text(272, 126, 'śledziona', 12.5))
    L.append(leader((270, 122), (sx + 3, sy)))
    L.append(text(264, 196, 'przednia ściana\nbrzucha\n(pole żołądkowe)', 12.5, weight=650))
    L.append(leader((262, 200), T1(226, 318)))

    # ---------------- back wall
    y0 = 292
    T2 = Tf(S, 79, y0 + 10)
    o.append(text(190, y0, 'ściana tylna – przez torbę sieciową', 14, anchor='middle', weight=700))
    defs.append('<clipPath id="%s-k2"><path d="%s"/></clipPath>' % (fid, stomach_fill_d(T2)))
    o.append(stomach(T2, sw=1.8))
    C1 = [(70, 236), (112, 284), (150, 322), (204, 342), (252, 322), (300, 302)]          # colon / pancreas
    C2 = [(60, 196), (140, 236), (176, 256), (252, 258)]                                     # pancreas / kidney
    C3 = [(100, 150), (170, 176), (252, 182)]                                                # kidney / diaphragm
    g = ['<g clip-path="url(#%s-k2)">' % fid]
    g.append(field(T2, 'pr', [(0, 0), (380, 0), (380, 182), (252, 182), (170, 176), (100, 150), (0, 120)], 'fill:%s;fill-opacity:.3' % VEN))
    g.append(field(T2, 'nk', C3 + [(252, 258), (176, 256), (140, 236), (60, 196), (0, 160), (0, 120)], 'fill:url(#%s-hn)' % fid))
    g.append(field(T2, 'tr', C2 + [(252, 322), (204, 342), (150, 322), (112, 284), (70, 236)], 'fill:%s;fill-opacity:.26' % ART))
    g.append(field(T2, 'sl', [(252, 182), (380, 182), (380, 302), (300, 302), (252, 322)], 'fill:url(#%s-hs)' % fid))
    g.append(field(T2, 'ok', C1 + [(380, 302), (380, 420), (0, 420), (0, 236)], 'fill:%s;fill-opacity:.36' % OTH))
    for c in (C1, C2, C3, [(252, 182), (252, 322)]):
        g.append(divide(T2, c))
    g.append('</g>')
    o += g
    o.append(outline(T2, 1.8))
    L.append(text(268, y0 + 40, 'przepona', 13, weight=650))
    L.append(leader((266, y0 + 36), T2(238, 112)))
    L.append(text(14, y0 + 104, 'lewa nerka\ni lewe\nnadnercze', 12.5, weight=650))
    L.append(leader((80, y0 + 118), T2(206, 214)))
    L.append(text(272, y0 + 142, 'śledziona', 13, weight=650))
    L.append(leader((270, y0 + 138), T2(261, 236)))
    x, y = T2(211, 304)
    L.append(text(x, y, 'trzustka', 12, anchor='middle', weight=650))
    L.append(text(264, y0 + 214, 'okrężnica\npoprzeczna\ni jej krezka', 12.5, weight=650))
    L.append(leader((262, y0 + 226), T2(232, 350)))
    body = '<defs>' + ''.join(defs) + '</defs>\n' + '\n'.join(o + L)
    return fid, 576, 'Sąsiedztwo żołądka – ściana przednia i tylna', body


def tetnice():
    fid = 'zoladek-tetnice'
    T = Tf(0.76, 40, 30)
    o, L = [], []
    o.append(stomach(T, sw=2))

    def art(pts, w, dash=False, cap='round'):
        d = 'M' + 'L'.join('%s %s' % tuple(map(fmt, T(x, y))) for x, y in pts)
        da = ' stroke-dasharray="5 3.5"' if dash else ''
        return '<path d="%s" fill="none" stroke-width="%s" stroke-linecap="%s" stroke-linejoin="round"%s style="stroke:%s"/>' % (d, w, cap, da, ART)

    def cub(p0, p1, p2, p3, n=16):
        return [bez(p0, p1, p2, p3, i / n) for i in range(n + 1)]

    OFF = 16                                         # greater-curvature arcade: 1-2 cm off the edge
    P = (112, 130)                                   # division of the coeliac trunk
    o.append(art([(112, 98), P], 7))
    # lesser-curvature arcade: one offset line cardia -> notch -> pylorus, split at the anastomosis M
    arc = (offset_curve((154, 104), (158, 150), (162, 220), (166, 268), 0.12, 1.0, -7)
           + offset_curve((166, 268), (168, 292), (162, 306), (147, 301), 0.0, 1.0, -7)[1:]
           + offset_curve((147, 301), (130, 293), (114, 266), (100, 248), 0.0, 1.0, -7)[1:])
    m = 24 + 14                                       # index of the anastomosis (in the notch)
    lg_a = cub(P, (116, 114), (132, 106), arc[0], 10)
    o.append(art(lg_a + arc[1:m + 1], 3.4))
    H = [P, (92, 130), (72, 131)]                                               # hepatic
    rg_a = cub((90, 130), (86, 160), (88, 214), arc[-1], 12)
    o.append(art(rg_a + arc[::-1][1:len(arc) - m], 2.4))
    GD1 = cub((72, 131), (62, 133), (60, 150), (60, 170), 8) + [(62, 226)]
    GD2 = [(62, 226), (66, 252), (70, 280)]
    GD3 = cub((70, 280), (71, 290), (76, 298), (84, 303), 8)
    o.append(art(H + GD1[1:], 4))
    o.append(art(GD2, 3.2, dash=True)); o.append(art(GD3, 3.2))
    rge = (offset_curve((104, 288), (126, 334), (160, 372), (210, 372), 0.08, 1.0, -OFF)
           + offset_curve((210, 372), (252, 372), (270, 340), (270, 288), 0.0, 1.0, -OFF)
           + offset_curve((270, 288), (270, 220), (268, 150), (262, 112), 0.0, 0.2, -OFF))
    o.append(art(cub((84, 303), (90, 306), rge[0], rge[1], 6) + rge[2:], 3))
    # splenic, behind the stomach
    SA1 = cub(P, (126, 134), (140, 146), (159, 147), 8)
    SA2 = [(159, 147), (271, 147)]
    SA3 = cub((271, 147), (290, 147), (304, 142), (314, 128), 8)
    o.append(art(SA1, 4.2)); o.append(art(SA2, 4.2, dash=True)); o.append(art(SA3, 4.2))
    # short gastrics
    for a, b in [((296, 145.5), (266, 122)), ((304, 141), (262, 97)), ((310, 132), (250, 70))]:
        o.append(art(cub(a, (a[0] - 6, a[1] - 12), (b[0] + 12, b[1] + 2), b, 8), 2))
    lge = offset_curve((270, 288), (270, 220), (268, 150), (262, 112), 0.2, 0.76, -OFF)[::-1]
    o.append(art(cub((290, 146), (286, 150), lge[0], lge[1], 6) + lge[2:], 3))
    for q in (arc[m], rge[-1]):
        x, y = T(*q)
        o.append('<circle cx="%s" cy="%s" r="5" fill="none" stroke="currentColor" stroke-width="1.7"/>' % (fmt(x), fmt(y)))
    # arcade brackets (inside the stomach, parallel to each curvature)
    bl = offset_curve((154, 104), (158, 150), (162, 220), (166, 268), 0.42, 0.95, 12)
    o.append(bracket([T(*q) for q in bl][::-1], 5))
    bg = (offset_curve((210, 372), (252, 372), (270, 340), (270, 288), 0.45, 1.0, 12)
          + offset_curve((270, 288), (270, 220), (268, 150), (262, 112), 0.0, 0.12, 12)[1:])
    o.append(bracket([T(*q) for q in bg], 5))
    # distance marker under the genu (edge -> artery)
    x0, y0 = T(206, 372); x1, y1 = T(206, 372 + OFF)
    o.append('<path d="M%s %sV%s" fill="none" stroke="currentColor" stroke-width="1.4"/>' % (fmt(x0), fmt(y0 + 2), fmt(y1 - 2.5)))
    # ---- labels
    x, y = T(112, 98)
    L.append(text(x - 8, y + 2, 't. trzewna', 13, anchor='end', weight=650))
    L.append(text(4, 24, 't. żołądkowa lewa', 12.5, weight=600))
    L.append(leader((112, 20), (134, 20), T(124, 111)))
    L.append(text(4, 124, 't. wątrobna', 12.5, weight=600))
    L.append(leader((74, 120), T(81, 130.5)))
    L.append(text(4, 182, 't. żołądkowa\nprawa', 12.5, weight=600))
    L.append(leader((84, 178), T(87.5, 190)))
    L.append(text(4, 270, 't. żołądkowo-\n-dwunastnicza', 12.5, weight=600))
    L.append(leader((58, 258), T(66, 255)))
    L.append(text(4, 330, 't. żołądkowo-\n-sieciowa prawa', 12.5, weight=600))
    L.append(leader((70, 318), T(118, 332)))
    L.append(text(282, 52, 'tt. żołądkowe\nkrótkie', 12.5, weight=600))
    L.append(leader((300, 72), T(286, 126)))
    L.append(text(282, 132, 't. śledzionowa', 12.5, weight=600))
    L.append(text(282, 216, 't. żołądkowo-\n-sieciowa lewa', 12.5, weight=600))
    L.append(leader((280, 212), T(286, 196)))
    x, y = T(184, 200)
    L.append(text(x, y, 'wieniec\nkrzywizny\nmniejszej', 12, weight=700))
    x, y = T(238, 300)
    L.append(text(x, y, 'wieniec\nkrzywizny\nwiększej', 12, anchor='end', weight=700))
    x, y = T(214, 372 + OFF)
    L.append(text(x, y + 16, '1–2 cm od krzywizny', 11.5, anchor='middle', op='.85'))
    body = '\n'.join(o + L)
    return fid, 360, 'Tętnice żołądka', body


def zyly():
    fid = 'zoladek-zyly'
    o, L = [], []

    def vein(pts, w, dash=False):
        d = 'M' + 'L'.join('%s %s' % (fmt(x), fmt(y)) for x, y in pts)
        da = ' stroke-dasharray="5 4"' if dash else ''
        return '<path d="%s" fill="none" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"%s style="stroke:%s"/>' % (d, w, da, VEN)

    def arrow(x, y, dirn, size=7):
        """filled triangle pointing in dirn ('l','r','u','d') with its tip at x,y"""
        a = size; b = size * 0.62
        pts = {'l': [(x, y), (x + a, y - b), (x + a, y + b)], 'r': [(x, y), (x - a, y - b), (x - a, y + b)],
               'u': [(x, y), (x - b, y + a), (x + b, y + a)], 'd': [(x, y), (x - b, y - a), (x + b, y - a)]}[dirn]
        return '<path d="M%sZ" style="fill:%s"/>' % ('L'.join('%s %s' % (fmt(p), fmt(q)) for p, q in pts), VEN)

    def num(x, y, n):
        return ('<circle cx="%s" cy="%s" r="9.5" stroke="currentColor" stroke-width="1.6" style="fill:%s"/>' % (fmt(x), fmt(y), SOFT)
                + text(x, y + 4.5, str(n), 12.5, anchor='middle', weight=750))

    X = 56            # portal vein / superior mesenteric vein axis
    YC = 404          # confluence (splenic + superior mesenteric)
    # portal vein, up to the liver
    o.append(vein([(X, YC), (X, 84)], 10))
    o.append(arrow(X, 66, 'u', 11))
    L.append(text(X, 54, 'do wątroby', 12.5, anchor='middle', italic=True, op='.9'))
    o.append('<rect x="12" y="126" width="88" height="30" rx="9" stroke-width="2" style="fill:%s;stroke:%s"/>' % (SOFT, VEN))
    L.append(text(X, 146, 'ż. wrotna', 14, anchor='middle', weight=750))
    # 3: directly into the portal vein
    YW, YO = 214, 290
    o.append(vein([(246, YW), (X + 5, YW)], 4))
    o.append(arrow(X + 8, YW, 'l', 9))
    o.append(vein([(246, YO), (X + 5, YO)], 4))
    o.append(arrow(X + 8, YO, 'l', 9))
    for y in (YW, YO):
        o.append(arrow(150, y, 'l', 7.5))
    L.append(text(80, YW - 10, 'ż. wieńcowa żołądka', 13, weight=650))
    L.append(text(80, YW + 20, 'biegnie z t. żołądkową lewą', 11.5, italic=True, op='.85'))
    L.append(text(80, YO - 10, 'ż. odźwiernikowa', 13, weight=650))
    L.append(text(80, YO + 20, 'biegnie z t. żołądkową prawą', 11.5, italic=True, op='.85'))
    o.append(num(268, 252, 3))
    L.append(text(283, 256.5, 'bezpośrednio', 12.5, weight=600))
    # anastomosis at the cardia (dashed) -> small box
    o.append(vein([(240, YW - 2), (240, 112)], 2, dash=True))
    o.append('<rect x="138" y="30" width="236" height="80" rx="9" stroke="currentColor" stroke-width="1.5" style="fill:%s"/>' % SOFT)
    L.append(text(256, 54, 'żyły przełyku', 12.5, anchor='middle', weight=600))
    L.append(text(256, 74, '→ żż. nieparzyste', 12.5, anchor='middle', weight=600))
    L.append(text(256, 94, '→ ż. główna górna', 12.5, anchor='middle', weight=600))
    L.append(text(250, 150, 'zespolenie\nprzy wpuście', 12, italic=True, op='.9'))
    # 1: via the splenic vein
    o.append(vein([(344, YC), (X + 4, YC)], 7))
    o.append(arrow(110, YC, 'l', 9))
    L.append(text(200, YC - 12, 'ż. śledzionowa', 13, weight=650))
    for x, y0 in ((314, YC - 50), (328, YC - 54), (342, YC - 50)):
        o.append(vein([(x, y0), (x, YC - 4)], 2.6))
        o.append(arrow(x, YC - 10, 'd', 6))
    L.append(text(372, YC - 64, 'żż. żołądkowe krótkie', 12.5, anchor='end', weight=600))
    o.append(vein([(270, YC + 62), (270, YC + 4)], 4))
    o.append(arrow(270, YC + 12, 'u', 8))
    L.append(text(270, YC + 80, 'ż. żołądkowo-\n-sieciowa lewa', 12.5, anchor='middle', weight=600))
    o.append(num(86, YC + 26, 1))
    L.append(text(101, YC + 30.5, 'przez ż. śledzionową', 12.5, weight=600))
    # 2: via the superior mesenteric vein
    o.append(vein([(X, 630), (X, YC)], 7))
    o.append(arrow(X, YC + 110, 'u', 9))
    L.append(text(70, YC + 78, 'ż. krezkowa\ngórna', 13, weight=650))
    YR = 556
    o.append(vein([(246, YR), (X + 4, YR)], 4))
    o.append(arrow(X + 8, YR, 'l', 9))
    o.append(arrow(150, YR, 'l', 7.5))
    L.append(text(80, YR - 10, 'ż. żołądkowo-sieciowa prawa', 13, weight=650))
    o.append(num(86, 596, 2))
    L.append(text(101, 600.5, 'przez ż. krezkową górną', 12.5, weight=600))
    return fid, 640, 'Żyły żołądka – trzy drogi do żyły wrotnej', '\n'.join(o + L)


FIGS = [czesci, sasiedztwo, tetnice, zyly]

if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'out')
    install = '--install' in sys.argv
    os.makedirs(out, exist_ok=True)
    for f in FIGS:
        fid, h, title, body = f()
        s = svg(fid, h, title, body)
        open(os.path.join(out, fid + '.svg'), 'w', encoding='utf8').write(s)
        if install:
            clean = re.sub(r' data-k="[^"]*"', '', s)
            open(os.path.join(FIGDIR, fid + '.svg'), 'w', encoding='utf8').write(clean)
        print(fid, h, len(s))
