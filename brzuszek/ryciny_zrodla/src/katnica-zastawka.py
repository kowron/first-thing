# Rycina katnica-zastawka: jelito ślepe otwarte od przodu – zastawka okrężnicy, ujście wyrostka, wyrostek z krezeczką, taśmy.
import math
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K7_stare import *
import o3lib as L
from shapely import affinity
from o3lib import V, P, Polygon, LineString, Point, box, unary_union, geom_d, path, circle, text, leader, NAME, NOTE, HALO, f

FID = 'katnica-zastawka'
NT = 'font-size:11.5px;font-weight:500;opacity:.8'
NM = NAME
XC, RX = 184, 62
XL, XR = XC - RX, XC + RX
H = 492

defs = ''
out = []
lab = []

# ---------- jelito grube: okrężnica wstępująca + jelito ślepe ----------
OUT = [(XL + 2, -14), (XL - 4, 20), (XL + 2, 46), (XL - 6, 72), (XL + 2, 98), (XL - 8, 126), (XL + 1, 152), (XL - 14, 184),
       (XL - 22, 228), (XL - 25, 276), (XL - 18, 320), (XL - 2, 352), (XL + 26, 373), (XL + 62, 382), (XL + 94, 378),
       (XR - 22, 368), (XR - 9, 350), (XR - 2, 318), (XR + 2, 286), (XR + 4, 256), (XR + 3, 226), (XR + 6, 196), (XR, 152),
       (XR + 7, 126), (XR, 98), (XR + 6, 72), (XR, 46), (XR + 5, 20), (XR - 1, -14)]
COLON = P(L.smooth(OUT, closed=False, n=10) + [(XR, -30), (XL, -30)])

# ---------- jelito kręte ----------
IL = [(XR - 18, 236), (XR + 14, 247), (XR + 44, 268), (XR + 72, 294), (XR + 94, 320), (XR + 106, 336)]
il_axis = L.resample(L.smooth(IL, closed=False, n=12), 1.0)
ILEUM, il_L, il_R = L.tube(il_axis, lambda s, t: 38, step=1.0, sides=True)
il_end = il_axis[-1]
il_dir = (il_axis[-1][0] - il_axis[-8][0], il_axis[-1][1] - il_axis[-8][1])
il_ang = math.degrees(math.atan2(il_dir[1], il_dir[0]))

# ---------- wyrostek robaczkowy ----------
BASE = (XR - 22, 366)
AP = [(XR - 24, 352), BASE, (XR - 18, 392), (XR - 6, 418), (XR + 14, 438), (XR + 40, 450), (XR + 64, 452)]
ap_axis = L.resample(L.smooth(AP, closed=False, n=12), 1.0)
APP = L.tube(ap_axis, lambda s, t: 11.5 - 2.3 * t, step=1.0)
tip = ap_axis[-1]
APP = APP.union(Point(tip).buffer(4.6, 24))

# ---------- krezeczka wyrostka i koniec krezki jelita krętego ----------
MESO = P(L.smooth([(XR - 18, 366), (XR - 6, 334), (XR + 20, 312), (XR + 44, 314), (XR + 47, 340), (XR + 43, 370),
                   (XR + 45, 400), (XR + 52, 428), (XR + 58, 446), (XR + 40, 448), (XR + 14, 436), (XR - 4, 416),
                   (XR - 14, 392)], n=8))
MESO = MESO.difference(APP)
MESI = P(L.smooth([(XR + 60, 300), (XR + 100, 322), (390, 346), (390, 366), (XR + 108, 361), (XR + 82, 348), (XR + 66, 326)],
                  n=8))

# ---------- okienko (usunięta ściana przednia) ----------
WIN = P(L.smooth([(XL + 12, 166), (XC - 20, 162), (XC + 20, 160), (XR - 14, 166), (XR - 5, 196), (XR - 4, 244), (XR - 8, 292),
                  (XR - 22, 326), (XC + 8, 340), (XC - 30, 338), (XL + 6, 322), (XL - 6, 284), (XL - 8, 240), (XL + 2, 196)], n=10)
        ).intersection(COLON.buffer(-6))
wb = WIN.bounds

# ---------- kolory ----------
defs += L.lin_grad(FID + '-gcol', [(0, 'musc', .38), (.14, 'soft', 1), (.5, 'soft', 1), (.86, 'musc', .2), (1, 'musc', .44)],
                   x1=0, y1=0, x2=1, y2=0)
defs += L.lin_grad(FID + '-gil', [(0, 'musc', .5), (.3, 'soft', 1), (.65, 'soft', 1), (1, 'musc', .5)], x1=0, y1=0, x2=.55,
                   y2=1)
defs += L.lin_grad(FID + '-gmuc', [(0, 'musc', .55), (.3, 'musc', .32), (1, 'musc', .26)], x1=0, y1=0, x2=0, y2=1)
defs += L.lin_grad(FID + '-gmes', [(0, 'soft3', .78), (1, 'soft3', .38)], x1=0, y1=0, x2=1, y2=1)
defs += L.lin_grad(FID + '-gapp', [(0, 'musc', .5), (.5, 'soft', 1), (1, 'musc', .55)], x1=0, y1=0, x2=0, y2=1)
defs += L.lin_grad(FID + '-glipu', [(0, 'musc', .4), (1, 'musc', .72)], x1=0, y1=0, x2=0, y2=1)
defs += L.lin_grad(FID + '-glipl', [(0, 'musc', .45), (1, 'musc', .78)], x1=0, y1=0, x2=0, y2=1)
defs += L.rad_grad(FID + '-gslit', [(0, 'cc', .9), (1, 'cc', .6)])
defs += ('<linearGradient id="%s-gfade" x1="0" y1="0" x2="0" y2="1">'
         '<stop offset="0" style="stop-color:var(--fig-bg,#fdfbf2);stop-opacity:1"/>'
         '<stop offset="1" style="stop-color:var(--fig-bg,#fdfbf2);stop-opacity:0"/></linearGradient>') % FID

# ---------- krezki (z tyłu) ----------
out.append(path(geom_d(MESI), fill='url(#%s-gmes)' % FID, op=.7))
out.append(path(geom_d(MESI), stroke='teal', sw=1.2, op=.55))
out.append(path(geom_d(MESO), fill='url(#%s-gmes)' % FID))
# tętnica w wolnym brzegu krezeczki
art = L.cr_d([(XR + 30, 314), (XR + 41, 340), (XR + 38, 370), (XR + 40, 400), (XR + 46, 426), (XR + 50, 442)], closed=False)
out.append(path(art, stroke='art', sw=1.7, op=.9))
for (x0, y0), (x1, y1) in [((XR + 39, 362), (XR + 8, 392)), ((XR + 41, 398), (XR + 18, 424)), ((XR + 46, 428), (XR + 34, 442))]:
    out.append(path(L.cr_d([(x0, y0), ((x0 + x1) / 2 + 3, (y0 + y1) / 2 - 3), (x1, y1)], closed=False), stroke='art', sw=1,
                    op=.7))
out.append(path(geom_d(MESO), stroke='teal', sw=1.5, op=.9))

# ---------- jelito kręte i jelito grube ----------
UNI = unary_union([COLON, ILEUM, APP]).buffer(3).buffer(-3)
out.append(path(geom_d(UNI), fill='bg'))
out.append(path(geom_d(ILEUM), fill='url(#%s-gil)' % FID))
out.append(path(geom_d(APP), fill='url(#%s-gapp)' % FID))
ap_hl = [(x + nx * 2.4, y + ny * 2.4) for (x, y), (nx, ny) in zip(ap_axis, L.normals(ap_axis))][24:-10]
out.append(path(L.dpath(ap_hl), stroke='bg', sw=1.5, op=.55))
out.append(path(geom_d(COLON), fill='bg'))
out.append(path(geom_d(COLON), fill='url(#%s-gcol)' % FID))
# połysk na jelicie krętym
il_hl = [(x + nx * 9, y + ny * 9) for (x, y), (nx, ny) in zip(il_axis, L.normals(il_axis))][30:-14]
out.append(path(L.dpath(il_hl), stroke='bg', sw=2.6, op=.45))
# wcięcia między wypukleniami – bruzdy poprzeczne na powierzchni przedniej, z cieniem pod spodem
NOTCH = [46, 98, 152]
for yy in NOTCH:
    xa, xb = XL - 2, XR + 2
    arc = [(xa + (xb - xa) * i / 30, yy + 7 * math.sin(math.pi * i / 30)) for i in range(31)]
    groove = LineString(arc).intersection(COLON.buffer(-1.5)).difference(WIN.buffer(4))
    shade = P(arc + [(x, y - 9) for x, y in arc[::-1]]).intersection(COLON).difference(WIN.buffer(4))
    out.append(path(geom_d(shade), fill='cc', op=.06))
    out.append(path(geom_d(groove, 0), stroke='cc', sw=1.2, op=.33))
# wypukłości jelita ślepego – miękki cień po stronie bocznej
cae_sh = P(L.smooth([(XL - 20, 196), (XL + 6, 200), (XL + 4, 300), (XL + 26, 352), (XL + 70, 372), (XL + 40, 380), (XL - 8, 350),
                     (XL - 26, 290)], n=8)).intersection(COLON)
out.append(path(geom_d(cae_sh), fill='musc', op=.14))


# ---------- taśmy ----------
def band(axis_pts, w, clip, op=.95):
    ax_ = L.resample(L.smooth(axis_pts, closed=False, n=10), 1.0)
    g = L.tube(ax_, (lambda s, t: w) if not callable(w) else w).intersection(clip)
    return [path(geom_d(g), fill='bone', fop=op), path(geom_d(g), stroke='cc', sw=.8, op=.42)]


TLX = XC - 6
FRONT = COLON.buffer(-1).difference(WIN.buffer(3.5))
out += band([(TLX, -20), (TLX + 1, 80), (TLX - 1, 170)], 9.5, FRONT)
out += band([(XC - 8, 330), (XC + 4, 356), (XC + 20, 368), (BASE[0] - 3, BASE[1] + 1)], lambda s, t: 9.5 - 3.5 * t, FRONT)
# dwie taśmy tylne: tylko przebieg, linią przerywaną (od przodu ich nie widać)
for pts in ([(XL + 6, -10), (XL + 4, 60), (XL + 2, 120), (XL - 7, 200), (XL - 14.5, 276), (XL - 7, 326), (XL + 12, 353), (XL + 46, 376), (XC + 10, 378), (BASE[0] - 6, BASE[1] + 5)],
            [(XR - 7, -10), (XR - 5, 60), (XR - 4.6, 120), (XR + 1.4, 200), (XR + 1.6, 270), (XR - 5, 322), (BASE[0] + 3, BASE[1] - 4)]):
    out.append(path(L.cr_d(pts, closed=False), stroke='bg', sw=2.6, op=.6))
    out.append(path(L.cr_d(pts, closed=False), stroke='cc', sw=1.2, op=.6, extra='stroke-dasharray:4 3'))

# ---------- okienko: wnętrze ----------
out.append(path(geom_d(WIN), fill='bg'))
out.append(path(geom_d(WIN), fill='url(#%s-gmuc)' % FID))
for k, op in [(13, .06), (7, .07), (3, .08)]:
    out.append(path(geom_d(WIN.difference(WIN.buffer(-k))), fill='cc', op=op))
out.append(path(geom_d(WIN.difference(affinity.translate(WIN, 5, 9))), fill='cc', op=.13))
wb = WIN.bounds
deep = P(L.smooth([(wb[0], wb[1] - 2), (wb[2], wb[1] - 2), (wb[2] - 10, wb[1] + 18), (XC + 6, wb[1] + 26),
                   (wb[0] + 10, wb[1] + 18)], n=8))
out.append(path(geom_d(deep.intersection(WIN)), fill='cc', op=.12))
floor = P(L.smooth([(wb[0] + 4, wb[3] - 30), (XC, wb[3] - 16), (wb[2] - 4, wb[3] - 40), (wb[2], wb[3] + 4), (wb[0], wb[3] + 4)], n=8))
out.append(path(geom_d(floor.intersection(WIN)), fill='cc', op=.07))


def fold(yc, xa, xb, h, curv=8, op=1.0):
    pts = [(xa + (xb - xa) * i / 30, yc - curv * math.sin(math.pi * i / 30)) for i in range(31)]
    thick = [h * math.sin(math.pi * i / 30) ** .7 for i in range(31)]
    ridge = P(pts + [(x, y + t) for (x, y), t in list(zip(pts, thick))[::-1]])
    sh = P([(x, y + t) for (x, y), t in zip(pts, thick)] + [(x, y + t * 1.7 + 1.5) for (x, y), t in list(zip(pts, thick))[::-1]])
    return [path(geom_d(sh.intersection(WIN)), fill='cc', op=round(.17 * op, 2)),
            path(geom_d(ridge.intersection(WIN)), fill='musc', op=round(.4 * op, 2)),
            path(geom_d(LineString(pts).intersection(WIN), 0), stroke='bg', sw=1.3, op=round(.85 * op, 2))]


# fałd półksiężycowaty – ok. 1/3 obwodu, między taśmami
out += fold(190, wb[0] - 4, XC + 14, 7.5, 10)
out += fold(180, XC + 26, wb[2] + 4, 5.5, 6, .85)

# ---------- zastawka okrężnicy: wargi wystają ze ściany przyśrodkowej, szczelina ku bokowi ----------
CMX, VY = XC - 8, 240           # spoidło tylne (koniec szczeliny) – stąd wędzidełko tylne biegnie po ścianie tylnej
RE = XR - 2                     # ściana przyśrodkowa (prawy brzeg okienka)
upper = P(L.smooth([(CMX - 3, VY - 1.5), (CMX - 1, VY - 7), (CMX + 8, VY - 12), (CMX + 30, VY - 17), (RE - 10, VY - 21),
                    (RE + 6, VY - 22), (RE + 6, VY - 1), (RE - 14, VY - 1.2), (CMX + 20, VY - .8), (CMX + 4, VY - .4)], n=10))
lower = P(L.smooth([(CMX - 3, VY + 1.5), (CMX + 4, VY + .8), (CMX + 20, VY + 1.6), (RE - 14, VY + 2.6), (RE + 6, VY + 3),
                    (RE + 6, VY + 27), (RE - 12, VY + 25), (CMX + 30, VY + 21), (CMX + 8, VY + 14), (CMX - 1, VY + 8)], n=10))
slit = P(L.smooth([(CMX + 1, VY), (CMX + 22, VY - 1.4), (RE - 10, VY - 2.6), (RE + 6, VY - 3.2), (RE + 6, VY + 4.2),
                   (RE - 10, VY + 3.6), (CMX + 22, VY + 2.2)], n=10))
upper, lower, slit = [g.intersection(WIN.buffer(-.5)) for g in (upper, lower, slit)]
# wędzidełko tylne – grzbiet na ścianie tylnej
fr_pts = [(CMX - 1, VY), (CMX - 16, VY + 1.6), (CMX - 32, VY + 4.2), (CMX - 50, VY + 7.5)]
fr_ax = L.resample(L.smooth(fr_pts, closed=False, n=8), 1.0)
FRE = L.tube(fr_ax, lambda s, t: 8 * (1 - t) ** .8 + .8).intersection(WIN.buffer(-1))
out.append(path(geom_d(affinity.translate(FRE, 0, 2.8).difference(FRE).intersection(WIN)), fill='cc', op=.16))
out.append(path(geom_d(FRE), fill='musc', stroke='cc', sw=.7, fop=.5, sop=.3))
out.append(path(L.dpath(fr_ax[:int(len(fr_ax) * .85)]), stroke='bg', sw=1.1, op=.6))
FR_PT = fr_ax[int(len(fr_ax) * .5)]
# cień pod wargą dolną
out.append(path(geom_d(affinity.translate(lower, -2, 4).difference(lower).intersection(WIN)), fill='cc', op=.2))
out.append(path(geom_d(lower), fill='url(#%s-glipl)' % FID, stroke='cc', sw=1.2))
out.append(path(geom_d(upper), fill='url(#%s-glipu)' % FID, stroke='cc', sw=1.2))
out.append(path(L.cr_d([(CMX + 10, VY - 6), (CMX + 30, VY - 12.5), (RE - 8, VY - 17)], closed=False), stroke='bg', sw=1.4, op=.6))
out.append(path(L.cr_d([(CMX + 12, VY + 8), (CMX + 32, VY + 15.5), (RE - 8, VY + 20)], closed=False), stroke='bg', sw=1.4, op=.5))
out.append(path(geom_d(slit), fill='url(#%s-gslit)' % FID, stroke='cc', sw=1))
UL_PT = (CMX + 26, VY - 10)
LL_PT = (CMX + 30, VY + 15)

# ---------- ujście wyrostka ----------
OX, OY = XR - 22, 318
orif = P(L.smooth([(OX - 5, OY), (OX - 2.5, OY - 3), (OX + 3, OY - 3.2), (OX + 5.5, OY), (OX + 3, OY + 3), (OX - 2.5, OY + 3)], n=8))
out.append(path(geom_d(orif.buffer(2.6).difference(orif)), fill='musc', op=.38))
out.append(path(geom_d(orif), fill='url(#%s-gslit)' % FID, stroke='cc', sw=1))

# ---------- przecięta ściana wokół okienka ----------
rim = WIN.buffer(3.4).difference(WIN).intersection(COLON)
out.append(path(geom_d(rim), fill='musc', op=.6))
out.append(path(geom_d(WIN), stroke='cc', sw=1.2))
out.append(path(geom_d(WIN.buffer(3.4).intersection(COLON.buffer(-.5))), stroke='cc', sw=.9, op=.5))

# ---------- obrysy ----------
out.append(path(geom_d(UNI), stroke='cc', sw=2.0))
out.append(path(L.cr_d([(XR + 4, 218), (XR + 1, 238), (XR + 4, 258)], closed=False), stroke='cc', sw=1.1, op=.4))
# przekrój jelita krętego
out.append('<ellipse cx="%s" cy="%s" rx="7" ry="20" transform="rotate(%s %s %s)" style="fill:var(--fig-musc,#c9705f);fill-opacity:.75;stroke:currentColor;stroke-width:1.5"/>' % (
    f(il_end[0]), f(il_end[1]), f(il_ang), f(il_end[0]), f(il_end[1])))
out.append('<ellipse cx="%s" cy="%s" rx="4.2" ry="15.5" transform="rotate(%s %s %s)" style="fill:currentColor;fill-opacity:.55"/>' % (
    f(il_end[0] + .4), f(il_end[1] + .3), f(il_ang), f(il_end[0] + .4), f(il_end[1] + .3)))

# górne wygaszenie
out.append('<rect x="60" y="-1" width="250" height="34" style="fill:url(#%s-gfade)"/>' % FID)


# ---------- opisy ----------
def lw(lines):
    w = 0
    for i, t in enumerate(lines):
        w = max(w, L.tw(t, 12.5 if i == 0 else 11.5, 650 if i == 0 else 500))
    return w


def lbl(x, y, lines, target=None, anchor='start', via=None, from_line=0):
    ls = [t if i == 0 else (t, NT) for i, t in enumerate(lines)]
    lab.append(text(x, y, ls, anchor=anchor, style=NM, halo=True, lh=14))
    if target:
        w = lw(lines) if from_line == 'all' else L.tw(lines[0])
        yy = y - 4 + 14 * (from_line if isinstance(from_line, int) else 0)
        x0 = x + w + 4 if anchor == 'start' else x - w - 4
        pts = [(x0, yy)] + (via or []) + [target]
        lab.append(leader(pts, sw=1.1))


LX = 8
lbl(LX, 36, ['okrężnica', 'wstępująca'], (136, 44), from_line='all')
lbl(LX, 84, ['wypuklenie'], (118, 76))
lbl(LX, 180, ['fałd', 'półksiężycowaty'], (146, 186), from_line='all')
lbl(LX, 218, ['warga górna'], UL_PT)
lbl(LX, 247, ['wędzidełko tylne'], FR_PT)
lbl(LX, 276, ['warga dolna'], LL_PT)
lbl(LX, 316, ['jelito ślepe'], (112, 318))
lbl(LX, 350, ['ujście wyrostka', 'robaczkowego'], (OX - 6, OY + 1), from_line='all')
lbl(LX, 408, ['taśmy zbiegają się', 'u nasady wyrostka', 'dwie tylne – linia przerywana'], (BASE[0] - 2, BASE[1] + 2))

RXL = 262
lab.append(text(RXL, 62, ['taśma swobodna'], style=NM, halo=True))
lab.append(leader([(RXL - 4, 58), (TLX + 3, 66)], sw=1.1))
lab.append(text(RXL, 104, ['wcięcie'], style=NM, halo=True))
lab.append(leader([(RXL - 4, 100), (XR - 10, 102)], sw=1.1))
lab.append(text(RXL, 166, ['zastawka okrężnicy', ('szczelina = ujście', NT), ('jelita krętego', NT)], style=NM, halo=True, lh=14))
lab.append(leader([(RXL - 4, 162), (RE - 6, VY)], sw=1.1))
lab.append(text(292, 230, ['jelito kręte'], style=NM, halo=True))
lab.append(leader([(318, 234), (318, 270)], sw=1.1))
lab.append(text(310, 378, ['tętnica', ('wyrostka', NT), ('robaczkowego', NT)], style=NM, halo=True, lh=14))
lab.append(leader([(306, 374), (XR + 38.2, 366)], sw=1.1))
lab.append(text(310, 426, ['krezeczka', ('wyrostka', NT)], style=NM, halo=True, lh=14))
lab.append(leader([(306, 422), (XR + 23, 397)], sw=1.1))
lab.append(text(372, 482, ['wyrostek robaczkowy'], anchor='end', style=NM, halo=True))
lab.append(leader([(300, 471), (300, 455)], sw=1.1))

body = '\n'.join(out + lab)
svg = L.svg(FID, H, 'Jelito ślepe otwarte od przodu: zastawka okrężnicy i wyrostek robaczkowy', body, defs)
print(L.write(FID, krotko(svg)), len(krotko(svg)) // 1024, 'KB')
