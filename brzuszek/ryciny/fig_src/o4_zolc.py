import math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from o4lib import *

FID = 'droga-zolci'
PH = 298          # wysokość panelu
H = 10 + 2 * PH + 52
S = Svg(FID, H, 'Odpływ żółci między posiłkami (zwieracz zamknięty, żółć cofa się do pęcherzyka) i po posiłku '
                '(pęcherzyk się kurczy, zwieracz otwarty, żółć płynie do dwunastnicy)')

mk_l = S.marker('ml', 'grn', .78)
mk_k = S.marker('mk', 'cc', .62)
mk_b = S.marker('mb', 'bg', .66)
LIGHT, DARK = .34, .84
S.defs.append('<marker id="%s" viewBox="0 0 4 14" refX="2" refY="7" markerWidth="4" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L4 0 L4 14 L0 14 Z" style="fill:var(--fig-grn,#4e8f3a);stroke:none"/></marker>' % S.id('bar'))
S.lingrad('liv', 0, 0, 0, 1, [(0, 'soft', 0), (.35, 'soft', 1), (1, 'soft', 1)])
S.lingrad('livm', 0, 0, 0, 1, [(0, 'musc', 0), (.4, 'musc', .16), (1, 'musc', .2)])
S.lingrad('livs', 0, 0, 0, 1, [(0, 'cc', 0), (.6, 'cc', 0), (1, 'cc', .09)])
S.radgrad('gb1', .38, .3, .8, [(0, 'grn', .38), (1, 'grn', .78)])
S.radgrad('gb2', .38, .3, .8, [(0, 'grn', .5), (1, 'grn', .88)])
S.lingrad('duo', 0, 0, 1, 0, [(0, 'soft', 1), (.5, 'soft', .7), (1, 'soft', 1)])

# ---------- geometria (współrzędne panelu) ----------
JX, JY = 171, 140                 # połączenie przewodu pęcherzykowego z wątrobowym
HIL = (171, 84)                   # połączenie gałęzi prawej i lewej
NECK = (132, 97)
FUND = (44, 150)
duo_c = cr_pts([(134, 190), (134, 222), (140, 252), (164, 270), (212, 274)], 14)
PAP = (156, 238)                  # brodawka (na ścianie przyśrodkowej)

hep_c = cr_pts([HIL, (171.5, 112), (JX, JY)], 10)
chol_c = cr_pts([(JX, JY), (176, 174), (180, 204), (176, 224), (PAP[0] + 5, PAP[1] - 1)], 12)
cyst_c = cr_pts([(NECK[0] + 2, NECK[1] - 1), (142, 100), (150, 112), (160, 128), (JX - 2.5, JY - 1)], 10)
rbr_c = cr_pts([(112, 56), (140, 68), (HIL[0], HIL[1])], 10)
lbr_c = cr_pts([(228, 52), (204, 66), (HIL[0], HIL[1])], 10)
mk_bar = S.ref('bar')


def gb_shape(sc=1.0):
    """pęcherzyk w kształcie gruszki: szyjka przy NECK, dno (FUND) w dół i w lewo."""
    ux, uy = FUND[0] - NECK[0], FUND[1] - NECK[1]
    Ln = math.hypot(ux, uy)
    ux, uy = ux / Ln, uy / Ln
    nx, ny = uy, -ux     # w górę-w lewo (ku wątrobie)
    Ls = Ln * sc
    W = [(0, 5.5), (.1, 8), (.25, 12), (.45, 16.5), (.65, 19.5), (.82, 20), (.95, 15.5)]
    up = [(NECK[0] + ux * Ls * t + nx * w * sc ** .7, NECK[1] + uy * Ls * t + ny * w * sc ** .7) for t, w in W]
    dn = [(NECK[0] + ux * Ls * t - nx * w * sc ** .7, NECK[1] + uy * Ls * t - ny * w * sc ** .7) for t, w in W]
    tip = (NECK[0] + ux * Ls * 1.06, NECK[1] + uy * Ls * 1.06)
    return up + [tip] + dn[::-1]


def panel(oy, mode):
    T = lambda x, y: (x, y + oy)
    Tp = lambda pts: [(x, y + oy) for x, y in pts]
    first = mode == 1
    # ramka panelu
    S.rect(6, oy + 4, 368, PH - 10, rx=12, fill='cc', fop=.025, stroke='cc', sw=1, sop=.16)
    # nagłówek
    S.num(24, oy + 24, '1' if first else '2', r=9, fill='hi', size=12.5)
    S.text(40, oy + 29, 'Między posiłkami' if first else 'Po posiłku – podczas trawienia', size=14, weight=700)

    # --- wątroba ---
    liv = Tp([(12, 42), (12, 102), (50, 106), (92, 100), (124, 90), (150, 82), (171, 78), (192, 80), (214, 76),
              (238, 66), (252, 52), (254, 42)])
    d_l = smooth(liv[1:-1])
    d_liv = 'M%s L' % P(liv[0]) + d_l[1:] + ' L%s Z' % P(liv[-1])
    S.path(d_liv, fill='#' + S.id('liv'))
    S.path(d_liv, fill='#' + S.id('livm'))
    S.path(d_liv, fill='#' + S.id('livs'))
    S.path(smooth(liv[1:-1]), stroke='cc', sw=1.9)
    # drobne przewody w wątrobie (bez podpisu)
    S.g('style="opacity:.5"')
    for c, sg in ((rbr_c, 1), (lbr_c, -1)):
        x0, y0 = c[0][0], c[0][1] + oy
        S.path(smooth([(x0, y0), (x0 - 9 * sg, y0 - 5), (x0 - 20 * sg, y0 - 7)]), stroke='grn', sw=1.6)
        S.path(smooth([(x0, y0), (x0 - 10 * sg, y0 + 4), (x0 - 19 * sg, y0 + 11)]), stroke='grn', sw=1.4)
        x1, y1 = c[len(c) // 2][0], c[len(c) // 2][1] + oy
        S.path(smooth([(x1, y1), (x1 - 2 * sg, y1 - 8), (x1 - 7 * sg, y1 - 15)]), stroke='grn', sw=1.3)
    S.eg()
    S.text(20, oy + 70, 'wątroba', size=12.5, weight=650, op=.9)

    # --- dwunastnica (część zstępująca, przechodzi w dół i przyśrodkowo) ---
    duo = [(x, y + oy) for x, y in duo_c]
    d_duo, Ld, Rd = tube(duo, 42)
    S.path(d_duo, fill='soft')
    S.path(d_duo, fill='cc', fop=.04)
    # wnętrze: „okno” w ścianie przedniej
    win, _, _ = tube(duo[3:-3], 28)
    S.path(win, fill='musc', fop=.13)
    S.path(win, stroke='cc', sw=.9, sop=.25)
    for k in range(4, len(duo) - 6, 7):
        x, y = duo[k]
        a, b = duo[k - 1], duo[k + 1]
        ang = math.atan2(b[1] - a[1], b[0] - a[0])
        nx, ny = -math.sin(ang), math.cos(ang)
        if math.hypot(x - PAP[0], y + 0 - (PAP[1] + oy)) < 22:
            continue
        S.path('M%s %s Q%s %s %s %s' % (f(x + nx * 13), f(y + ny * 13), f(x + math.cos(ang) * 4), f(y + math.sin(ang) * 4),
                                     f(x - nx * 13), f(y - ny * 13)), stroke='cc', sw=1, sop=.3)
    S.path(polyline(Ld), stroke='cc', sw=1.9)
    S.path(polyline(Rd), stroke='cc', sw=1.9)
    # przekroje na końcach
    for k, sg in ((0, 1), (len(duo) - 1, -1)):
        x, y = duo[k]
        a, b = duo[max(0, k - 1)], duo[min(len(duo) - 1, k + 1)]
        ang = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
        S.ellipse(x, y, 5, 21, fill='soft', stroke='cc', sw=1.4, rot=ang)
        S.ellipse(x, y, 2.8, 15, fill='musc', fop=.3, rot=ang)
    # brodawka
    px, py = PAP[0], PAP[1] + oy
    S.path('M%s %s C%s %s %s %s %s %s C%s %s %s %s %s %s' % (
        f(px + 2), f(py - 9), f(px - 6), f(py - 8), f(px - 10), f(py - 2), f(px - 9), f(py + 3),
        f(px - 8), f(py + 8), f(px - 2), f(py + 10), f(px + 3), f(py + 9)), fill='soft', stroke='cc', sw=1.4)
    S.path('M%s %s C%s %s %s %s %s %s' % (f(px - 8), f(py + 4), f(px - 7), f(py + 8), f(px - 2), f(py + 9.5),
                                       f(px + 2), f(py + 9)), stroke='cc', sw=2.2, sop=.12)
    S.ellipse(px - 7.2, py + 1.5, 1.6, 2.6, fill='cc', fop=.7)

    # --- przewody ---
    def duct(c, w0, w1=None, fill_op=LIGHT):
        cc = [(x, y + oy) for x, y in c]
        d, L, R = tube(cc, w0, w1)
        S.path(d, fill='bg')
        if fill_op:
            S.path(d, fill='grn', fop=fill_op)
        S.path(polyline(L), stroke='grn', sw=1.6)
        S.path(polyline(R), stroke='grn', sw=1.6)
        return cc

    rb = duct(rbr_c, 7.5)
    lb = duct(lbr_c, 7.5)
    hp = duct(hep_c, 9)
    S.circle(HIL[0], HIL[1] + oy + 1.5, 4.2, fill='bg')
    S.circle(HIL[0], HIL[1] + oy + 1.5, 4.2, fill='grn', fop=LIGHT)
    # pęcherzyk
    sc = 1.0 if first else 0.78
    gb = Tp(gb_shape(sc))
    if not first:
        S.path(smooth(Tp(gb_shape(1.0)), closed=True), stroke='cc', sw=1.2, sop=.5, dash='4 3.5')
    d_gb = smooth(gb, closed=True)
    S.path(d_gb, fill='bg')
    S.path(d_gb, fill='#' + S.id('gb2'))
    S.path(d_gb, stroke='cc', sw=2.1)
    # połysk
    hl = gb[2:5]
    S.path(smooth([(x + 2.5, y + 4.5) for x, y in hl]), stroke='bg', sw=2.6, sop=.5)
    cy_ = duct(cyst_c, 7.2, fill_op=LIGHT if first else DARK)
    # zastawka wężownicowata (fałdziki naprzemiennie)
    for k, t in enumerate((0.3, 0.45, 0.6, 0.75)):
        i = int(t * (len(cy_) - 1))
        x, y = cy_[i]
        a, b = cy_[i - 1], cy_[i + 1]
        ang = math.atan2(b[1] - a[1], b[0] - a[0])
        nx, ny = -math.sin(ang), math.cos(ang)
        sg = 1 if k % 2 else -1
        S.path('M%s %s L%s %s' % (f(x + nx * 3.5 * sg), f(y + ny * 3.5 * sg), f(x - nx * .5 * sg), f(y - ny * .5 * sg)),
               stroke='grn', sw=1.3, sop=.7)
    ch = duct(chol_c, 10.5, 8, fill_op=0)
    isph = int(len(ch) * .84)
    nch = len(ch)
    wfun = lambda k: 10.5 + (8 - 10.5) * k / (nch - 1)
    if first:
        part = ch[:isph + 1]
        d_p, _, _ = tube(part, wfun(0) - 1.6, wfun(isph) - 1.6)
        S.path(d_p, fill='grn', fop=LIGHT)
    else:
        d_p, _, _ = tube(ch, wfun(0) - 1.6, wfun(nch - 1) - 1.6)
        S.path(d_p, fill='grn', fop=LIGHT)
        half = offset_poly(ch[3:], 2.3)
        d_h, _, _ = tube(half, 4.4, 3.4)
        S.path(d_h, fill='grn', fop=DARK * .9)
    S.circle(JX, JY + oy, 4.8, fill='bg')
    S.circle(JX, JY + oy, 4.8, fill='grn', fop=LIGHT)

    # --- zwieracz Oddiego ---
    i = int(len(ch) * .84)
    sx, sy = ch[i]
    a, b = ch[i - 2], ch[i + 2]
    ang = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
    S.g('transform="translate(%s %s) rotate(%s)"' % (f(sx), f(sy), f(ang)))
    if first:
        S.path('M-6 -10 C-6 -13 6 -13 6 -10 L6 10 C6 13 -6 13 -6 10 Z', fill='musc', stroke='cc', sw=1.4)
        S.path('M-6 0 L6 0', stroke='cc', sw=1.3)
        for xx in (-3, 0, 3):
            S.path('M%s -9 L%s -2.5 M%s 2.5 L%s 9' % (xx, xx, xx, xx), stroke='bg', sw=.8, sop=.45)
    else:
        for sg in (-1, 1):
            S.path('M-6 %s C-6 %s 6 %s 6 %s L6 %s L-6 %s Z' % (sg * 6, sg * 13.5, sg * 13.5, sg * 6, sg * 6, sg * 6),
                   fill='musc', stroke='cc', sw=1.2)
    S.eg()

    # --- strzałki ---
    def arrow_on(c, t0, t1, op=1.0, sw=2.0, mk=None, off=0):
        n = len(c) - 1
        if t1 >= t0:
            pts = c[int(t0 * n):int(t1 * n) + 1]
        else:
            pts = c[int(t1 * n):int(t0 * n) + 1][::-1]
        if off:
            pts = offset_poly(pts, off)
        step = max(1, len(pts) // 6)
        S.path(smooth(pts[::step] + ([pts[-1]] if (len(pts) - 1) % step else [])), stroke='bg', sw=sw,
               attrs='marker-end="%s"' % (mk or mk_b))

    arrow_on(rb, .06, .74)
    arrow_on(lb, .06, .74)
    gbax = lambda t, s=1.0: (NECK[0] + (FUND[0] - NECK[0]) * t * s, NECK[1] + (FUND[1] - NECK[1]) * t * s + oy)
    if first:
        arrow_on(hp, .1, .9)
        arrow_on(cy_, .9, .1)
        S.path(smooth([gbax(.12), gbax(.44), gbax(.8)]), stroke='bg', sw=2.6, attrs='marker-end="%s"' % mk_b)
        arrow_on(ch, .06, .7)
        # zatrzymanie przed zwieraczem
        i = int(len(ch) * .76)
        x, y = ch[i]
        a2, b2 = ch[i - 1], ch[i + 1]
        ang = math.atan2(b2[1] - a2[1], b2[0] - a2[0])
        nx, ny = -math.sin(ang), math.cos(ang)
    else:
        arrow_on(hp, .1, .9)
        # skurcz pęcherzyka – strzałki do środka
        sc = .78
        for t, side in ((.45, 1), (.75, 1), (.6, -1), (.95, 0)):
            cx, cy = gbax(t, sc)
            ux, uy = FUND[0] - NECK[0], FUND[1] - NECK[1]
            Ln = math.hypot(ux, uy)
            ux, uy = ux / Ln, uy / Ln
            nx, ny = uy, -ux
            if side == 0:
                p0 = (cx + ux * 30, cy + uy * 30)
                p1 = (cx + ux * 18, cy + uy * 18)
            else:
                p0 = (cx + nx * side * 30, cy + ny * side * 30)
                p1 = (cx + nx * side * 19, cy + ny * side * 19)
            S.path('M%s L%s' % (P(p0), P(p1)), stroke='cc', sw=1.7, attrs='marker-end="%s"' % mk_k)
        S.path(smooth([gbax(.78, .78), gbax(.42, .78), gbax(.08, .78)]), stroke='bg', sw=2.6,
               attrs='marker-end="%s"' % mk_b)
        arrow_on(cy_, .08, .9)
        arrow_on(ch, .08, .97, off=-1.0)
        # żółć wpływa do światła dwunastnicy
        px, py = PAP[0] - 9, PAP[1] + oy + 2
        S.path(smooth([(px - 2, py + 6), (px - 12, py + 16), (px - 8, py + 30), (px - 18, py + 34), (px - 9, py + 22)],
                      closed=True), fill='grn', fop=.42)
        S.path(smooth([(px, py), (px - 9, py + 6), (px - 14, py + 20)]), stroke='grn', sw=2.6,
               attrs='marker-end="%s"' % mk_l)
    return dict(rb=rb, lb=lb, hp=hp, cy=cy_, ch=ch, gb=gb, sph=(sx, sy), duo=duo)


# ================= PANEL 1 =================
o1 = 10
g1 = panel(o1, 1)
RX = 252
S.label(RX, o1 + 58, ['gałąź prawa i lewa'], ['przewodu wątrobowego'])
S.leader([(RX - 4, o1 + 54), (234, o1 + 54), (g1['lb'][14][0], g1['lb'][14][1] - 2)])
S.label(RX, o1 + 108, ['przewód wątrobowy'])
S.leader([(RX - 4, o1 + 104), (g1['hp'][8][0] + 4.5, g1['hp'][8][1])])
S.label(RX, o1 + 140, ['przewód', 'pęcherzykowy'], ['żółć cofa się', 'do pęcherzyka'])
S.leader([(RX - 4, o1 + 136), (212, o1 + 136), (192, o1 + 124), (g1['cy'][22][0] + 3, g1['cy'][22][1] - 2)])
S.label(RX, o1 + 206, ['przewód żółciowy', 'wspólny'])
S.leader([(RX - 4, o1 + 202), (g1['ch'][20][0] + 5.5, g1['ch'][20][1])])
S.label(RX, o1 + 248, ['zwieracz Oddiego'], ['zamknięty'])
S.leader([(RX - 4, o1 + 244), (g1['sph'][0] + 7, g1['sph'][1] + 3)])
S.label(10, o1 + 196, ['pęcherzyk', 'żółciowy'], ['magazynuje', 'i zagęszcza', 'żółć 2–4×'])
gbp = g1['gb'][9]
S.leader([(30, o1 + 182), (30, o1 + 176), (gbp[0] - 1, gbp[1] + 1)])
S.label(10, o1 + 278, ['dwunastnica'])
dd = g1['duo'][16]
S.leader([(84, o1 + 274), (dd[0] - 21, dd[1] + 4)])
pp = (PAP[0] - 8, PAP[1] + o1 + 8)

# ================= PANEL 2 =================
o2 = o1 + PH
g2 = panel(o2, 2)
S.label(RX, o2 + 56, ['żółć wątrobowa'], ['płynie wprost', 'pod ciśnieniem', 'wydzielniczym wątroby'])
S.leader([(RX - 4, o2 + 52), (g2['hp'][5][0] + 4.5, g2['hp'][5][1])])
S.label(RX, o2 + 132, ['żółć', 'pęcherzykowa'], ['wypływa przewodem', 'pęcherzykowym'])
S.leader([(RX - 4, o2 + 128), (212, o2 + 128), (192, o2 + 124), (g2['cy'][22][0] + 3, g2['cy'][22][1] - 2)])
S.label(RX, o2 + 204, ['przewód żółciowy', 'wspólny'], ['niesie obie'])
S.leader([(RX - 4, o2 + 200), (g2['ch'][20][0] + 5.5, g2['ch'][20][1])])
S.label(RX, o2 + 256, ['zwieracz otwarty'], ['wypływa na brodawce', 'dwunastnicy większej'])
S.leader([(RX - 4, o2 + 252), (g2['sph'][0] + 8, g2['sph'][1] + 3)])
S.label(10, o2 + 196, ['skurcz', 'pęcherzyka'], ['opróżnia go', 'najwyżej', 'o 35–50%'])

# ================= LEGENDA =================
LY = o2 + PH + 14
for x0, op, name, sub in ((14, LIGHT, 'żółć wątrobowa', 'rzadka, jasna'), (196, DARK, 'żółć pęcherzykowa', 'gęsta, ciemna')):
    d = 'M%s %s L%s %s' % (f(x0), f(LY + 8), f(x0 + 34), f(LY + 8))
    S.rect(x0, LY + 3, 34, 10, rx=5, fill='bg')
    S.rect(x0, LY + 3, 34, 10, rx=5, fill='grn', fop=op, stroke='grn', sw=1.5)
    S.path('M%s %s L%s %s' % (f(x0 + 5), f(LY + 8), f(x0 + 26), f(LY + 8)), stroke='bg', sw=2,
           attrs='marker-end="%s"' % mk_b)
    S.text(x0 + 42, LY + 12, [(name, 12.5, 650)])
    S.text(x0 + 42, LY + 26, [(sub, 11.5, 500, .8)])

S.save(os.path.join(os.path.dirname(__file__), '../../data/notatka/fig/%s.svg' % FID))
print('ok', H)
