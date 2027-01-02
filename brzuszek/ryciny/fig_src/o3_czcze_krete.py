# Rycina czcze-krete: porównanie jelita czczego i krętego (odcinki z krezką, otwarte okienkiem; kosmki; położenie pętli).
import math, random
import o3lib as L
from shapely import affinity
from o3lib import V, P, Polygon, LineString, Point, box, unary_union, geom_d, path, circle, text, leader, NAME, NOTE, HALO, f

FID = 'czcze-krete'
NT = 'font-size:11.5px;font-weight:500;opacity:.8'
NM = NAME
K = 0.3          # spłaszczenie elips (widok lekko z góry)
random.seed(4)

A = dict(name='czcze', xc=73, r=36, w=7.0, mop=.64, folds=10.5, fh=5.2, fade=False, mes='L', vess=11)
B = dict(name='kręte', xc=311, r=24, w=4.4, mop=.30, folds=25, fh=2.6, fade=True, mes='R', vess=4)
YT, YB = 98, 372             # górny przekrój, dolne cięcie
YW0, YW1 = 134, 352          # okienko w ścianie przedniej
GX = 197                     # środek kolumny opisów

defs = ''
out = []


def ell_pts(xc, yc, rx, ry, a0=0, a1=2 * math.pi, n=72):
    return [(xc + rx * math.cos(a0 + (a1 - a0) * i / n), yc + ry * math.sin(a0 + (a1 - a0) * i / n)) for i in range(n + 1)]


def front_arc(xc, y, r, xa, xb, n=40, sign=1):
    """łuk przedniej (sign=1) lub tylnej (sign=-1) połowy obwodu na wysokości y, dla x w [xa, xb]."""
    pts = []
    for i in range(n + 1):
        x = xa + (xb - xa) * i / n
        u = max(-1, min(1, (x - xc) / r))
        pts.append((x, y + sign * K * r * math.sqrt(max(0, 1 - u * u))))
    return pts


def gut(G):
    xc, r, w = G['xc'], G['r'], G['w']
    gid = FID + '-' + ('a' if G is A else 'b')
    s = []
    d = ''
    # gradienty
    d += L.lin_grad(gid + '-body', [(0, 'musc', .42), (.22, 'soft', 1), (.45, 'soft', 1), (.8, 'musc', .25), (1, 'musc', .5)],
                    x1=0, y1=0, x2=1, y2=0)
    d += L.lin_grad(gid + '-muc', [(0, 'musc', G['mop'] + .2), (.3, 'musc', G['mop']), (.7, 'musc', G['mop']),
                                   (1, 'musc', G['mop'] + .2)], x1=0, y1=0, x2=1, y2=0)
    d += L.lin_grad(gid + '-mes', [(0, 'soft3', .9), (1, 'soft3', .45)], x1=0 if G['mes'] == 'R' else 1, y1=0,
                    x2=1 if G['mes'] == 'R' else 0, y2=0)
    # krezka (po stronie brzegu krezkowego)
    sd = -1 if G['mes'] == 'L' else 1
    x_att = xc + sd * r
    outer = []
    wd = 28 if G is A else 34
    for i in range(61):
        yy = YT + 22 + (YB - 16 - (YT + 22)) * i / 60
        outer.append((x_att + sd * (wd + 3.6 * math.sin(i * 0.45) + 0.8 * math.sin(i * 1.1 + 1)), yy))
    mes = P([(x_att, YT + 10)] + outer + [(x_att, YB - 4)])
    mes = L.Polygon(L.smooth(list(mes.exterior.coords)[:-1], n=4)).buffer(0)
    s.append(path(geom_d(mes), fill='url(#%s-mes)' % gid))
    # fałdy krezki – linie od brzegu ku jelitu
    for i in range(3, 60, 5):
        ox, oy = outer[i]
        if math.sin(i * 0.45) > 0.3:
            c1 = (x_att + sd * wd * .55, oy + 3)
            ln = L.cr_d([(ox - sd * 1.5, oy), c1, (x_att + sd * 3, oy + 7)], closed=False)
            s.append(path(ln, stroke='teal', sw=.8, op=.35))
    s.append(path(L.dpath([(x_att, YT + 10)] + [p for p in L.smooth(outer, closed=False, n=4)] + [(x_att, YB - 4)]),
                  stroke='teal', sw=1.5, op=.9))
    # „krezka” – napis pionowy w krezce
    mx = x_att + sd * 16
    my = (YT + YB) / 2 + 40
    s.append('<text x="%s" y="%s" text-anchor="middle" transform="rotate(-90 %s %s)" style="fill:currentColor;%s;%s">krezka</text>' % (
        f(mx + 4), f(my), f(mx + 4), f(my), NT, HALO))

    # trzon jelita
    bot = front_arc(xc, YB, r, xc - r, xc + r)
    bot = [(x, y + 1.6 * math.sin((x - xc) / r * 7)) for x, y in bot]
    body = P([(xc - r, YT)] + bot[::-1][::-1] + [(xc + r, YT)])
    body = P([(xc - r, YT)] + [(xc - r, YB)] + bot + [(xc + r, YB), (xc + r, YT)])
    s.append(path(geom_d(body), fill='bg'))
    s.append(path(geom_d(body), fill='url(#%s-body)' % gid))

    # okienko w ścianie przedniej
    a = r * 0.74
    top = front_arc(xc, YW0, r, xc - a, xc + a)
    bt = front_arc(xc, YW1, r, xc - a, xc + a)
    win = P(top + bt[::-1])
    # ściana tylna od wewnątrz – błona śluzowa
    s.append(path(geom_d(win), fill='bg'))
    s.append(path(geom_d(win), fill='url(#%s-muc)' % gid))
    # fałdy okrężne – łuki tylnej połowy obwodu
    rin = r - w
    yf = YW0 + 12
    nf = 0
    while yf < YW1 - 4:
        op = 1.0
        if G['fade']:
            frac = (yf - YW0) / (YW1 - YW0)
            op = max(0.0, 1 - max(0, frac - 0.28) / 0.3)
        if op > 0.02:
            arc = front_arc(xc, yf, rin, xc - a - 2, xc + a + 2, sign=-1)
            ridge = P(arc + [(x, y + G['fh']) for x, y in arc[::-1]])
            shadow = P([(x, y + G['fh']) for x, y in arc] + [(x, y + G['fh'] + G['fh'] * .55) for x, y in arc[::-1]])
            s.append(path(geom_d(shadow.intersection(win)), fill='cc', op=round(.22 * op, 2)))
            s.append(path(geom_d(ridge.intersection(win)), fill='musc', op=round((G['mop'] + .25) * op, 2)))
            s.append(path(geom_d(LineString(arc).intersection(win), 0), stroke='bg', sw=1.1, op=round(.75 * op, 2)))
            nf += 1
        yf += G['folds']
    # naczynka (silniej / słabiej unaczyniona)
    rnd = random.Random(11 if G is A else 5)
    for k in range(G['vess']):
        x0 = xc - a + 4 + rnd.random() * (2 * a - 8)
        y0 = YW0 + 18 + rnd.random() * (YW1 - YW0 - 40)
        pts = [(x0, y0)]
        for j in range(5):
            x0 += rnd.uniform(-5, 5)
            y0 += rnd.uniform(4, 8)
            pts.append((x0, y0))
        ln = LineString(L.smooth(pts, closed=False, n=5)).intersection(win.buffer(-2))
        if not ln.is_empty:
            s.append(path(geom_d(ln, 0), stroke='art', sw=1.0, op=.62 if G is A else .45))
    # grudki samotne
    nod = []
    for k in range(5 if G is A else 4):
        gx = xc - a * 0.6 + rnd.random() * a * 1.2
        gy = YW0 + 30 + rnd.random() * (YW1 - YW0 - 60)
        s.append(circle(gx, gy, 2.7, fill='soft3', stroke='cc', sw=.8, extra='stroke-opacity:.5'))
        nod.append((gx, gy))
    peyer = None
    if G is B:
        px, py = xc - a * 0.42, 306
        peyer = (px, py)
        pe = P(L.smooth([(px, py - 30), (px + 6.5, py - 16), (px + 7, py + 8), (px + 5, py + 26), (px, py + 32),
                         (px - 5, py + 26), (px - 7, py + 6), (px - 6, py - 16)], n=6))
        s.append(path(geom_d(pe), fill='soft3', stroke='cc', sw=1.0, fop=.95, sop=.55))
        for k in range(26):
            ang = rnd.random() * 2 * math.pi
            rr = math.sqrt(rnd.random())
            qx, qy = px + rr * 5 * math.cos(ang), py + rr * 27 * math.sin(ang)
            if pe.buffer(-1.5).contains(Point(qx, qy)):
                s.append(circle(qx, qy, 1.3, fill='cc', op=.32))
    # cień wnętrza przy górnej krawędzi okienka
    sh = P(top + [(x, y + 9) for x, y in top[::-1]]).intersection(win)
    s.append(path(geom_d(sh), fill='cc', op=.16))
    # przekrój ściany na dolnej krawędzi okienka (ściana widoczna od góry)
    band = P(bt + [(x, y + w * 0.95) for x, y in bt[::-1]])
    s.append(path(geom_d(band), fill='musc', stroke='cc', sw=0.8, fop=.9, sop=.6))
    mucb = P(bt + [(x, y + 1.8) for x, y in bt[::-1]])
    s.append(path(geom_d(mucb), fill='musc', op=.9))
    s.append(path(geom_d(win), stroke='cc', sw=1.3))

    # obrys trzonu
    s.append(path('M%s %sL%s %s' % (f(xc - r), f(YT), f(xc - r), f(YB)), stroke='cc', sw=2))
    s.append(path('M%s %sL%s %s' % (f(xc + r), f(YT), f(xc + r), f(YB)), stroke='cc', sw=2))
    s.append(path(L.dpath(bot), stroke='cc', sw=1.3, op=.6))

    # przekrój u góry: ściana (mięśniówka), błona śluzowa z fałdami, światło
    s.append(path(L.dpath(ell_pts(xc, YT, r, K * r), True), fill='musc', stroke='cc', sw=2, fop=.95))
    # warstwa podłużna/okrężna – delikatna linia
    s.append(path(L.dpath(ell_pts(xc, YT, r - w * .38, K * (r - w * .38)), True), stroke='cc', sw=.7, op=.35))
    mrx, mry = r - w, K * (r - w)
    s.append(path(L.dpath(ell_pts(xc, YT, mrx, mry), True), fill='musc', stroke='cc', sw=.8, fop=min(1, G['mop'] + .3),
                  sop=.5))
    # światło z fałdami w przekroju
    nlob = 14 if G is A else 7
    depth = 4.2 if G is A else 1.8
    lum = []
    for i in range(240):
        t = 2 * math.pi * i / 240
        bumpv = depth * max(0, math.cos(nlob * t)) ** 2
        rr_x = mrx - 2.2 - bumpv
        lum.append((xc + rr_x * math.cos(t), YT + K * rr_x * math.sin(t)))
    s.append(path(L.dpath(lum, True), fill='cc', fop=.62))
    s.append(path(L.dpath(ell_pts(xc, YT + 1.2, mrx - 6, K * (mrx - 6), math.pi * 1.05, math.pi * 1.95, 20)), stroke='bg',
                  sw=1.0, op=.25))
    return s, d, dict(win=win, a=a, peyer=peyer, x_att=x_att, nod=nod)


sA, dA, iA = gut(A)
sB, dB, iB = gut(B)
defs += dA + dB
out += sA + sB


# ---------- nagłówek: udział w jelicie krezkowym ----------
def hdr():
    s = []
    x0, x1, y0, hh = 12, 368, 30, 11
    xm = x0 + (x1 - x0) * 2 / 5
    g = ('<linearGradient id="%s-bar" x1="%s" y1="0" x2="%s" y2="0" gradientUnits="userSpaceOnUse">'
         '<stop offset="0" style="stop-color:var(--fig-musc,#c9705f);stop-opacity:.75"/>'
         '<stop offset=".34" style="stop-color:var(--fig-musc,#c9705f);stop-opacity:.72"/>'
         '<stop offset=".46" style="stop-color:var(--fig-musc,#c9705f);stop-opacity:.30"/>'
         '<stop offset="1" style="stop-color:var(--fig-musc,#c9705f);stop-opacity:.24"/></linearGradient>') % (FID, x0, x1)
    s.append('<rect x="%s" y="%s" width="%s" height="%s" rx="5.5" style="fill:var(--fig-bg,#fdfbf2)"/>' % (x0, y0, x1 - x0, hh))
    s.append('<rect x="%s" y="%s" width="%s" height="%s" rx="5.5" style="fill:url(#%s-bar);stroke:currentColor;stroke-width:1.2"/>' % (
        x0, y0, x1 - x0, hh, FID))
    s.append(text(x0, 22, [('jelito czcze', 'font-size:14px;font-weight:700')], style=NM))
    s.append(text(x1, 22, [('jelito kręte', 'font-size:14px;font-weight:700')], anchor='end', style=NM))
    s.append(text(x0, 56, [('górne 2/5', NT)], style=NM))
    s.append(text(x1, 56, [('dolne 3/5', NT)], anchor='end', style=NM))
    s.append(path('M%s %sL%s %s' % (f(xm), f(y0 - 4), f(xm), f(y0 + hh + 4)), stroke='cc', sw=1, op=.6,
                  extra='stroke-dasharray:2 2'))
    s.append(text(xm, 56, [('bez ostrej granicy', NT)], anchor='middle', style=NM))
    s.append(text(GX + 14, 22, [('jelito krezkowe', NT)], anchor='middle', style=NM))
    return s, g


sh_, gh_ = hdr()
defs += gh_
out += sh_


# ---------- opisy w kolumnie środkowej ----------
LXL, LXR = 117, 279      # wewnętrzne krawędzie tekstów lewych / prawych


def row(y, name, lv, rv, ltarget=None, rtarget=None):
    s = []
    s.append(text(GX, y, [(name, 'font-weight:700')], anchor='middle', style=NM))
    s.append(text(LXL, y + 15, [(t, NT) for t in lv], style=NM, lh=13.5))
    s.append(text(LXR, y + 15, [(t, NT) for t in rv], anchor='end', style=NM, lh=13.5))
    if ltarget:
        s.append(leader([(LXL - 3, y + 11)] + ltarget, sw=1.05))
    if rtarget:
        s.append(leader([(LXR + 3, y + 11)] + rtarget, sw=1.05))
    return s


rows = []
rows += row(82, 'światło', ['szersze'], ['węższe'], [(A['xc'] + 8, YT)], [(B['xc'] + 4, YT)])
rows += row(122, 'błona mięśniowa', ['grubsza'], ['nieco słabsza'],
            [(A['xc'] + A['r'] - 3, YT + 8.5)], [(B['xc'] + B['r'] - 7, YT + 6)])
rows += row(178, 'fałdy okrężne', ['liczne', 'i wysokie'], ['rzadsze, niższe;', 'niżej zanikają'],
            [(A['xc'] + 14, 170)], [(B['xc'] - 6, 160)])
rows += row(244, 'błona śluzowa', ['czerwieńsza,', 'silniej', 'unaczyniona'], ['bledsza,', 'słabiej', 'unaczyniona'],
            [(A['xc'] + 18, 262)], [(B['xc'] + 8, 250)])
rows += row(314, 'grudki chłonne', ['samotne', '(ziarno prosa)'], ['także skupione', 'naprzeciw krezki'],
            [min(iA['nod'], key=lambda q: abs(q[1] - 322) - q[0] * .3)], [(iB['peyer'][0] + 3, iB['peyer'][1] + 6)])


# ---------- kosmki – „lupa” ----------
MY, MR = 426, 29


def lupa(G, I, src):
    s = []
    xc = G['xc']
    cx, cy = xc, MY
    sx, sy = src
    rs = 5.5
    # stożek powiększenia
    for sg in (-1, 1):
        s.append(path('M%s %sL%s %s' % (f(sx + sg * rs), f(sy)), stroke='cc', sw=1, op=.45) if False else '')
    s.append(path('M%s %sL%s %sM%s %sL%s %s' % (f(sx - rs), f(sy + 1), f(cx - MR * .96), f(cy - 8),
                                                f(sx + rs), f(sy + 1), f(cx + MR * .96), f(cy - 8)),
                  stroke='cc', sw=1, op=.5, extra='stroke-dasharray:3 2'))
    s.append(circle(sx, sy, rs, fill='none', stroke='cc', sw=1.3))
    disk = Point(cx, cy).buffer(MR, 64)
    s.append(path(geom_d(disk), fill='bg'))
    s.append(path(geom_d(disk), fill='musc', op=.08))
    base_y = cy + 13
    base = box(cx - MR - 2, base_y, cx + MR + 2, cy + MR + 2)
    if G is A:
        wv, hv, sp = 8.6, 27, 9.6
    else:
        wv, hv, sp = 4.4, 27, 13.5
    vil = []
    x = cx - MR - sp / 2 + (0 if G is A else 3)
    while x < cx + MR + sp:
        top = base_y - hv
        if G is A:
            pts = [(x - wv / 2, base_y + 2), (x - wv / 2, top + 9), (x - wv * .35, top + 2.5), (x, top),
                   (x + wv * .35, top + 2.5), (x + wv / 2, top + 9), (x + wv / 2, base_y + 2)]
        else:
            pts = [(x - wv / 2 - .6, base_y + 2), (x - wv / 2, top + 6), (x - wv * .42, top + 2), (x, top),
                   (x + wv * .42, top + 2), (x + wv / 2, top + 6), (x + wv / 2 + .6, base_y + 2)]
        vil.append(P(L.smooth(pts, closed=False, n=5) + [(x, base_y + 4)]))
        x += sp
    muc = unary_union([base] + vil).intersection(disk)
    s.append(path(geom_d(muc), fill='musc', op=min(1, G['mop'] + .22)))
    for v in vil:
        vv = v.intersection(disk)
        if not vv.is_empty:
            s.append(path(geom_d(vv.intersection(box(0, 0, 400, base_y + 1))), stroke='cc', sw=.8, op=.45))
    # połysk kosmków
    for v in vil:
        b_ = v.bounds
        xm = (b_[0] + b_[2]) / 2 - (1.3 if G is A else .6)
        ln = LineString([(xm, b_[1] + 4), (xm, base_y - 2)]).intersection(disk)
        if not ln.is_empty:
            s.append(path(geom_d(ln, 0), stroke='bg', sw=1.4 if G is A else .9, op=.45))
    s.append(path(geom_d(disk), stroke='cc', sw=2.2))
    return s


out += lupa(A, iA, (A['xc'] + 13, 332))
out += lupa(B, iB, (B['xc'] + 8, 338))
rows += row(404, 'kosmki', ['szerokie, liczne,', 'wysokie do 1 mm'], ['wysmukłe,', 'mniej liczne'])


# ---------- położenie pętli – piktogramy ----------
PY0 = 482


def picto(G):
    s = []
    xc = G['xc']
    w, h = 70, 72
    x0, x1 = xc - w / 2, xc + w / 2
    y0 = PY0
    # obrys jamy brzusznej z miednicą (schemat)
    cav = P(L.smooth([(x0 + 5, y0 + 5), (xc, y0), (x1 - 5, y0 + 5), (x1, y0 + 22), (x1 - 1, y0 + 38), (x1 - 6, y0 + 48),
                      (xc + 20, y0 + 56), (xc + 16, y0 + 66), (xc, y0 + h), (xc - 16, y0 + 66), (xc - 20, y0 + 56),
                      (x0 + 6, y0 + 48), (x0 + 1, y0 + 38), (x0, y0 + 22)], n=8))
    s.append(path(geom_d(cav), fill='bg'))
    s.append(path(geom_d(cav), fill='cc', op=.045))
    # wchód miednicy – łuk
    s.append(path(L.cr_d([(xc - 21, y0 + 55), (xc, y0 + 60), (xc + 21, y0 + 55)], closed=False), stroke='cc', sw=1, op=.35,
                  extra='stroke-dasharray:3 2'))
    # strefa pętli
    if G is A:   # lewa strona ciała (prawa rysunku) i górna część okolicy pępkowej
        z = P(L.smooth([(xc - 13, y0 + 20), (xc + 4, y0 + 15.5), (x1 - 14, y0 + 17), (x1 - 13, y0 + 32), (x1 - 15, y0 + 45),
                        (xc + 8, y0 + 46), (xc - 4, y0 + 38), (xc - 14, y0 + 29)], n=8))
    else:        # prawa strona kręgosłupa (lewa rysunku) i miednica mała
        z = P(L.smooth([(x0 + 14, y0 + 22), (xc - 4, y0 + 24), (xc + 1, y0 + 40), (xc + 9, y0 + 56), (xc + 7, y0 + 68),
                        (xc - 8, y0 + 68), (xc - 13, y0 + 56), (x0 + 15, y0 + 46)], n=8))
    z = z.intersection(cav.buffer(-2))
    s.append(path(geom_d(z), fill='musc', stroke='musc', sw=1, fop=min(1, G['mop'] + .2), sop=.9))
    # kręgosłup, pępek
    s.append(path('M%s %sL%s %s' % (f(xc), f(y0 + 4), f(xc), f(y0 + h - 4)), stroke='cc', sw=1, op=.45,
                  extra='stroke-dasharray:4 2.5'))
    s.append(circle(xc, y0 + 34, 2.2, fill='bg', stroke='cc', sw=1))
    s.append(path(geom_d(cav), stroke='cc', sw=1.4, op=.85))
    s.append(text(x0 - 4, y0 + 12, [('P', 'font-weight:700')], anchor='end', style=NT))
    s.append(text(x1 + 4, y0 + 12, [('L', 'font-weight:700')], style=NT))
    return s


out += picto(A) + picto(B)
rows.append(text(GX, 474, [('położenie pętli', 'font-weight:700')], anchor='middle', style=NM))
rows.append(text(GX, 508, [('pępek', NT)], anchor='middle', style=NM))
rows.append(leader([(GX - 18, 504), (A['xc'] + 3, PY0 + 34)], sw=1))
rows.append(leader([(GX + 18, 504), (B['xc'] - 3, PY0 + 34)], sw=1))
rows.append(text(GX, 536, [('miednica mała', NT)], anchor='middle', style=NM))
rows.append(leader([(GX + 42, 532), (B['xc'] + 2, PY0 + 64)], sw=1))
rows.append(text(10, 572, [('po lewej, w górnej części', NT), ('okolicy pępkowej', NT)], style=NM, lh=13.5))
rows.append(text(370, 572, [('po prawej stronie kręgosłupa', NT), ('i w miednicy małej', NT)], anchor='end', style=NM, lh=13.5))
out += rows

body = '\n'.join(out)
H = 596
svg = L.svg(FID, H, 'Jelito czcze i jelito kręte – porównanie', body, defs)
print(L.write(FID, svg))
