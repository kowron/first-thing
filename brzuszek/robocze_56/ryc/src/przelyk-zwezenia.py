# Rycina przelyk-zwezenia: przełyk w widoku od przodu – części, poziomy kręgów, trzy zwężenia i ich sąsiedzi.
import math
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K7_stare import *
import o3lib as L
from shapely import affinity
from o3lib import V, P, Polygon, LineString, Point, box, unary_union, geom_d, path, circle, text, leader, NAME, NOTE, HALO, f

FID = 'przelyk-zwezenia'
X0 = 182  # linia pośrodkowa
NOTE_S = 'font-size:11.5px;font-weight:500;opacity:.8'

# ---------- kręgosłup (tło) ----------
PITCH = [('C3', 22), ('C4', 22), ('C5', 23), ('C6', 24), ('C7', 25), ('Th1', 26), ('Th2', 27), ('Th3', 28), ('Th4', 29),
         ('Th5', 30), ('Th6', 31), ('Th7', 32), ('Th8', 33), ('Th9', 33), ('Th10', 34), ('Th11', 35), ('Th12', 35)]
VT = {}
_y = 78 - 23 - 22 - 22
for name, p in PITCH:
    VT[name] = (_y, _y + p)
    _y += p

# ---------- oś przełyku (z gardłem na górze) ----------
AX = [(184, 20), (184.5, 50), (186, 78), (188, 96), (190.5, 120), (191.5, 150), (191, 178), (188.5, 202), (185.5, 222),
      (182.5, 248), (182, 276), (184.5, 304), (189.5, 334), (196, 362), (201.5, 382), (205.5, 397), (210, 409), (218, 419),
      (229, 426), (241, 430)]
axis = L.resample(L.smooth(AX, closed=False, n=16), 1.0)
NRM = L.normals(axis)
S = L.arclen(axis)
S_TOT = S[-1]


def s_at_y(yy):
    for p, s in zip(axis, S):
        if p[1] >= yy:
            return s
    return S_TOT


def pt(s):
    return L.point_at(axis, s)


S_START = s_at_y(95)               # przejście gardła w przełyk (C6)
S_N1 = S_START + 4                 # zwężenie górne
S_N2 = s_at_y(251)                 # zwężenie środkowe – rozdwojenie tchawicy
S_END = S_TOT - 1                  # wpust
S_N3 = S_END - 44                  # zwężenie dolne – ok. 3 cm nad wpustem (skala ~14,6 px/cm)


def width(s, t):
    if s < S_START:  # gardło – lejek
        u = s / S_START
        return 18.5 + 40 * (1 - u) ** 1.5
    w = 18.5 + 2.0 * min(1, max(0, (s - s_at_y(190)) / 30))
    w -= L.bump(s, S_N1, 13, 7.0)
    w -= L.bump(s, S_N2, 15, 5.0)
    w += L.bump(s, S_N3 - 31, 36, 8.6)    # poszerzenie nad zwężeniem dolnym
    w -= L.bump(s, S_N3, 11, 7.5)
    return w


def shift(s):
    """przesunięcie osi w lewo rysunku przy zwężeniu środkowym (wgniecenie od aorty)."""
    return -2.2 * math.cos(min(abs(s - S_N2) / 16, 1) * math.pi / 2) ** 2


# brzegi przełyku liczone z przesunięciem
left, right = [], []
for p, s, (nx, ny) in zip(axis, S, NRM):
    w = width(s, 0) / 2
    cx, cy = p[0] + shift(s), p[1]
    left.append((cx + nx * w, cy + ny * w))
    right.append((cx - nx * w, cy - ny * w))
ESO = Polygon(left + right[::-1]).buffer(0).intersection(box(0, 17, 380, 640))

# ---------- tchawica i oskrzela ----------
TR_TOP, TR_BIF = 92, 238
trachea = box(X0 - 13, TR_TOP, X0 + 13, TR_BIF - 6)
bif = P(L.smooth([(X0 - 13, 224), (X0 - 13.5, 238), (X0 - 22, 252), (X0 - 33, 266), (X0 - 41, 278), (X0 - 31, 285),
                  (X0 - 22, 273), (X0 - 10, 258), (X0 + 1, 250), (X0 + 14, 255), (X0 + 33, 263), (X0 + 55, 272),
                  (X0 + 60, 262), (X0 + 40, 252), (X0 + 22, 244), (X0 + 13.5, 236), (X0 + 13, 224)], closed=True, n=8))
AIR = unary_union([trachea, bif])
cric = P(L.smooth([(X0 - 15.5, 81), (X0, 79), (X0 + 15.5, 81), (X0 + 16, 90.5), (X0, 94), (X0 - 16, 90.5)], n=8))

# ---------- aorta ----------
AO = [(197.5, 214), (199.5, 199), (206, 190.5), (213.5, 192), (217, 203), (214, 221), (206, 238), (199.5, 254),
      (198, 276), (198.5, 302), (197.5, 330), (195, 360), (192.5, 390), (190.5, 416), (189.5, 432)]
ao_axis = L.resample(L.smooth(AO, closed=False, n=14), 1.0)
AORTA, AO_L, AO_R = L.tube(ao_axis, lambda s, t: 20, step=1.0, sides=True)
ao_end = ao_axis[-1]

# ---------- przepona ----------
DIA_TOP = [(-14, 402), (2, 381), (24, 365), (54, 356), (88, 354), (120, 357.5), (147, 367), (168, 380.5), (187, 392), (201, 399), (210, 402), (219, 397.5),
           (233, 386), (253, 374), (280, 369), (308, 371), (331, 381), (349, 399), (359, 426), (362, 462)]
dia_top = L.resample(L.smooth(DIA_TOP, closed=False, n=10), 1.0)
dia_N = L.normals(dia_top)
DT = 11
dia_bot = [(x - nx * DT, y - ny * DT) for (x, y), (nx, ny) in zip(dia_top, dia_N)]
DIA = P(dia_top + dia_bot[::-1])

# ---------- żołądek (górna część) ----------
WG, WD = sorted((left[-1], right[-1]), key=lambda q: q[1])          # górny i dolny brzeg wpustu
KW_ = L.smooth([WG, (WG[0] + 3.4, WG[1] - 9.5), (250, 399), (266, 391), (287, 386.5), (308, 388), (327, 396), (340, 411), (347.5, 433), (349.5, 460), (347, 490), (341, 530)], closed=False, n=8)
KM_ = L.smooth([WD, (WD[0] + 4.6, WD[1] + 11), (253, 468), (256, 494), (258, 530)], closed=False, n=8)
STOM = Polygon(KW_ + KM_[::-1]).buffer(0)
W_ = Wstawka(FID, 600, '')
KG = K.bryla

# ---------- składanie ----------
defs = ''
defs += L.lin_grad(FID + '-geso', [(0, 'musc', .78), (.38, 'musc', .46), (1, 'musc', .86)], x1=0, y1=0, x2=1, y2=0)
defs += L.lin_grad(FID + '-gao', [(0, 'art', .78), (.42, 'art', .55), (1, 'art', .95)], x1=0, y1=0, x2=1, y2=0)
defs += L.lin_grad(FID + '-gst', [(0, 'soft', 1), (1, 'soft', .9)], x1=0, y1=0, x2=1, y2=1)
defs += L.lin_grad(FID + '-gdia', [(0, 'musc', .75), (1, 'musc', .5)], x1=0, y1=0, x2=0, y2=1)
defs += ('<linearGradient id="%s-gaof" x1="0" y1="%s" x2="0" y2="430" gradientUnits="userSpaceOnUse">'
         '<stop offset="0" style="stop-color:var(--fig-art,#b5443a);stop-opacity:.7"/>'
         '<stop offset="1" style="stop-color:var(--fig-art,#b5443a);stop-opacity:0"/></linearGradient>') % (FID, 388)
defs += ('<linearGradient id="%s-gaos" x1="0" y1="380" x2="0" y2="430" gradientUnits="userSpaceOnUse">'
         '<stop offset="0" style="stop-color:currentColor;stop-opacity:1"/>'
         '<stop offset="1" style="stop-color:currentColor;stop-opacity:0"/></linearGradient>') % FID
defs += L.arrow_marker(FID + '-arr', 'cc', 1.0)
defs += L.rad_grad(FID + '-gsth', [(0, 'bg', .55), (1, 'bg', 0)])
defs += L.rad_grad(FID + '-ghi', [(0, 'hi', 1), (.5, 'hi', .75), (1, 'hi', 0)])

out = []
# tło: kręgosłup
for name, (a, b) in VT.items():
    if a > 500:
        continue
    w = 40 if name.startswith('C') else 45 + (int(name[2:]) - 1) * 0.9
    yy0, yy1 = a + 2.4, b - 2.4
    hw = w / 2
    ym = (yy0 + yy1) / 2
    d = L.cr_d([(X0 - hw + 2, yy0 + .5), (X0, yy0 - 1.2), (X0 + hw - 2, yy0 + .5), (X0 + hw - 2.8, ym),
                (X0 + hw - 2, yy1 - .5), (X0, yy1 + 1.2), (X0 - hw + 2, yy1 - .5), (X0 - hw + 2.8, ym)], k=.8)
    out.append(path(d, fill='bone', stroke='cc', sw=0.9, sop=.3, fop=.8))
    out.append(path('M%s %sQ%s %s %s %s' % (f(X0 - hw + 5), f(yy1 - 3), f(X0), f(yy1 - 1), f(X0 + hw - 5), f(yy1 - 3)),
                    stroke='cc', sw=0.8, op=.12))

# linia pośrodkowa
out.append(path('M%s 24L%s 516' % (f(X0), f(X0)), stroke='cc', sw=0.9, op=.4, extra='stroke-dasharray:7 3 1.5 3'))

# zwężenia – poświata (pod wszystkim)
for s0, rx, ry in [(S_N1, 30, 16), (S_N2, 36, 20), (S_N3, 30, 17)]:
    x, yv = pt(s0)
    out.append('<ellipse cx="%s" cy="%s" rx="%s" ry="%s" style="fill:url(#%s-ghi)"/>' % (f(x), f(yv), rx, ry, FID))

# aorta (za przełykiem)
AO_FADE = 388
out.append(path(geom_d(AORTA.intersection(box(0, 0, 380, AO_FADE))), fill='bg'))
out.append(path(geom_d(AORTA.intersection(box(0, 0, 380, AO_FADE))), fill='url(#%s-gao)' % FID))
out.append(path(geom_d(AORTA.intersection(box(0, AO_FADE - .5, 380, 640))), fill='url(#%s-gaof)' % FID))
out.append(path(geom_d(AORTA), stroke='url(#%s-gaos)' % FID, sw=1.6))
ao_hl = [(x + nx * 4.5, y + ny * 4.5) for (x, y), (nx, ny) in zip(ao_axis, L.normals(ao_axis))]
out.append(path(L.dpath(ao_hl[10:-12]), stroke='bg', sw=2.2, op=.4))

# przepona – za przełykiem: jeden przekrój czołowy, prawa kopuła szersza i wyżej, wygasa ku krawędzi
W_.defs.append('<linearGradient id="%s-mdg" x1="0" y1="0" x2="380" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" style="stop-color:var(--fig-bg,#fdfbf2);stop-opacity:0"/>'
               '<stop offset=".05" style="stop-color:var(--fig-bg,#fdfbf2);stop-opacity:.08"/><stop offset=".3" style="stop-color:var(--fig-bg,#fdfbf2);stop-opacity:.8"/><stop offset=".38" style="stop-color:var(--fig-bg,#fdfbf2);stop-opacity:1"/></linearGradient>'
               '<mask id="%s-md" maskUnits="userSpaceOnUse" x="0" y="300" width="380" height="220"><rect y="300" width="380" height="220" style="fill:url(#%s-mdg)"/></mask>' % (FID, FID, FID))
W_.add('<g mask="url(#%s-md)">' % FID)


def wlokna_dia():
    D = []
    for i in range(4, len(dia_top) - 3, 4):
        (x, y), (nx, ny) = dia_top[i], dia_N[i]
        D.append('M%s %sL%s %s' % (f(x - nx * 2), f(y - ny * 2), f(x - nx * (DT - 2)), f(y - ny * (DT - 2))))
    W_.path(''.join(D), stroke='bg', sw=1.4, sop=.32)


K.bryla(W_, geom_d(DIA), 'dia', baza=(('musc', .72),), cien='musc', moc=.6, sk=.42, kontur=1.7, rzut=.16, swiatlo=.55, ciemno=.3, warstwy=wlokna_dia)
W_.eg()
out.append(W_.tekst())

# żołądek + przełyk: wypełnienia, potem wspólny obrys
UNI = unary_union([ESO, STOM]).buffer(0.9).buffer(-0.9)
W_.defs.append('<linearGradient id="%s-msg" x1="0" y1="446" x2="0" y2="522" gradientUnits="userSpaceOnUse"><stop offset="0" style="stop-color:var(--fig-bg,#fdfbf2);stop-opacity:1"/>'
               '<stop offset=".25" style="stop-color:var(--fig-bg,#fdfbf2);stop-opacity:.92"/><stop offset="1" style="stop-color:var(--fig-bg,#fdfbf2);stop-opacity:0"/></linearGradient>'
               '<mask id="%s-ms" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="540"><rect width="380" height="540" style="fill:url(#%s-msg)"/></mask>' % (FID, FID, FID))
W_.add('<g mask="url(#%s-ms)">' % FID)


def fale():
    for q, o in (([(262, 404), (274, 430), (280, 470), (281, 520)], .3), ([(292, 396), (305, 426), (309, 470), (308, 520)], .3), ([(318, 400), (330, 430), (332, 470), (328, 520)], .22)):
        K.pasmo(W_, q, 6, 'musc', o, 2)
        K.pasmo(W_, [(x - 6, y) for x, y in q], 6, 'bg', o * 1.5, 2)


K.bryla(W_, geom_d(STOM), 'st', baza=(('soft', 1), ('musc', .16)), cien='musc', moc=.62, sk=.9, kontur=0, rzut=.18, ciemno=.26, warstwy=fale,
        po=lambda: K.pasmo(W_, [(252, 410), (264, 400), (284, 395), (304, 396)], 8, 'bg', .8, 2.4))
W_.path(L.dpath(KW_), stroke='cc', sw=2)
W_.path(L.dpath(KM_), stroke='cc', sw=2)
W_.eg()
out.append(W_.tekst())
out.append(path(geom_d(ESO.difference(STOM)), fill='bg'))

# przełyk
out.append(path(geom_d(ESO.difference(STOM.buffer(-.2))), fill='url(#%s-geso)' % FID))
# włókna podłużne (delikatne)
for k in (-0.55, -0.2, 0.2, 0.55):
    ln = []
    for p, s_, (nx, ny) in zip(axis, S, NRM):
        if s_ < S_START + 2 or s_ > S_END - 3:
            continue
        w = width(s_, 0) / 2
        ln.append((p[0] + shift(s_) + nx * w * k, p[1] + ny * w * k))
    out.append(path(L.dpath(ln[::2]), stroke='cc', sw=0.6, op=.13))
# połysk
hl = [(p[0] + shift(s_) + nx * width(s_, 0) * .26, p[1] + ny * width(s_, 0) * .26)
      for p, s_, (nx, ny) in zip(axis, S, NRM) if S_START + 8 < s_ < S_END - 26]
out.append(path(L.dpath(hl[::2]), stroke='bg', sw=2.4, op=.5))
KON = LineString(left).union(LineString(right)).difference(STOM.buffer(-.6)).intersection(box(0, 18, 380, 600))
for g in (KON.geoms if hasattr(KON, 'geoms') else [KON]):
    if g.length > 2:
        out.append(path(L.dpath(list(g.simplify(.08).coords)), stroke='cc', sw=2.0))
# górny koniec gardła – przekrój
out.append('<ellipse cx="184" cy="17.5" rx="29.4" ry="3.6" style="fill:var(--fig-musc,#c9705f);fill-opacity:.9;stroke:currentColor;stroke-width:1.5"/>')
out.append('<ellipse cx="184" cy="17.5" rx="24" ry="2.2" style="fill:currentColor;fill-opacity:.28"/>')

# wpust – granica
cx_, cy_ = pt(S_END - 1)
out.append(path('M%s %sL%s %s' % (f(cx_ - 2.5), f(cy_ - 10.5), f(cx_ + 1.5), f(cy_ + 10.5)), stroke='cc', sw=1.1, op=.6,
                extra='stroke-dasharray:3 2'))

# przepona – przednia część pierścienia rozworu (na przełyku)
hx, hy = pt(s_at_y(406))
ring = 'M%s %sQ%s %s %s %s' % (f(hx - 13.5), f(hy - 3), f(hx), f(hy + 8.5), f(hx + 13), f(hy + 3))
out.append(path(ring, stroke='cc', sw=6.4, op=.9))
out.append(path(ring, stroke='musc', sw=4.0))

# drogi oddechowe – „szklane”, przed przełykiem
u_ = K.uzyj(W_, 'air', geom_d(AIR))
W_.add('<g %s>' % W_.clip('esoc', geom_d(ESO)))          # cień oskrzela i tchawicy na przełyku
u_(fill='cc', fop=.14, attrs='transform="translate(1.6 3)"')
u_(fill='cc', fop=.1, attrs='transform="translate(3 5.4)"')
W_.eg()
u_(fill='bg', fop=.45)
u_(fill='bone', fop=.78)
W_.add('<g %s>' % u_.clip)
K.miekka_linia(W_, u_.h, 'yel', 7, 2.2, .34, '-1.8 -1.6', n=4)
K.miekka_linia(W_, u_.h, 'bg', 5, 1.8, .8, '2 1.4', n=4)
W_.eg()
D_ = []
for yy in range(TR_TOP + 7, TR_BIF - 2, 8):            # chrząstki: tylko łuki przednie
    D_.append('M%s %sQ%s %s %s %s' % (f(X0 - 9.6), f(yy), f(X0), f(yy + 3.4), f(X0 + 9.6), f(yy)))
for (x0, y0), (x1, y1), n_ in (((X0 - 18, 254), (X0 - 34, 276), 4), ((X0 + 18, 250), (X0 + 52, 265), 6)):
    for i_ in range(n_):
        q_ = i_ / (n_ - 1)
        x_, y_ = x0 + (x1 - x0) * q_, y0 + (y1 - y0) * q_
        l_ = math.hypot(x1 - x0, y1 - y0)
        nx_, ny_ = -(y1 - y0) / l_ * 3.6, (x1 - x0) / l_ * 3.6
        D_.append('M%s %sQ%s %s %s %s' % (f(x_ - nx_), f(y_ - ny_), f(x_ + (x1 - x0) / l_ * 2.4), f(y_ + (y1 - y0) / l_ * 2.4), f(x_ + nx_), f(y_ + ny_)))
W_.path(''.join(D_), stroke='cc', sw=1.1, sop=.5)
u_(stroke='cc', sw=1.4)
out.append(W_.tekst())
for (bx, by, ang, rx, ry) in [(X0 - 36, 281.5, -52, 7.2, 4.0), (X0 + 57.5, 267, -66, 6.8, 3.6)]:
    out.append('<ellipse cx="%s" cy="%s" rx="%s" ry="%s" transform="rotate(%s %s %s)" style="fill:var(--fig-bone,#e9dfc8);stroke:currentColor;stroke-width:1.3"/>' % (
        f(bx), f(by), rx, ry, ang, f(bx), f(by)))
out.append(path(geom_d(cric), fill='bone', stroke='cc', sw=1.6, fop=.92))

# łuk aorty – przekrój w miejscu, gdzie biegnie do przodu
out.append('<ellipse cx="197.5" cy="214.5" rx="10.4" ry="5" transform="rotate(-12 197.5 214.5)" style="fill:var(--fig-art,#b5443a);stroke:currentColor;stroke-width:1.5"/>')
out.append('<ellipse cx="197.5" cy="214.5" rx="6.6" ry="2.6" transform="rotate(-12 197.5 214.5)" style="fill:var(--fig-bg,#fdfbf2);fill-opacity:.4"/>')


# ---------- strzałki „ściskania” przy zwężeniach ----------
def pinch(tip, d, col, size=1.0):
    """grot o wierzchołku tip, skierowany wzdłuż d (wektor jednostkowy)."""
    dx, dy = d
    px, py = -dy, dx
    L_, W_ = 8.5 * size, 4.2 * size
    b = (tip[0] - dx * L_, tip[1] - dy * L_)
    pts = [tip, (b[0] + px * W_, b[1] + py * W_), (b[0] - dx * -1.5 + 0, b[1]), (b[0] - px * W_, b[1] - py * W_)]
    pts = [tip, (b[0] + px * W_, b[1] + py * W_), (tip[0] - dx * L_ * .72, tip[1] - dy * L_ * .72), (b[0] - px * W_, b[1] - py * W_)]
    return path(L.dpath(pts, True), fill=col, stroke='bg', sw=1.4, extra='paint-order:stroke')


def edge_at(s0, side):
    i = min(range(len(S)), key=lambda k: abs(S[k] - s0))
    return (left if side == 'L' else right)[i], NRM[i]


for s0 in (S_N1,):
    (lx, ly), (nx, ny) = edge_at(s0, 'L')
    out.append(pinch((lx + nx * 2.2, ly + ny * 2.2), (-nx, -ny), 'musc'))
    (rx_, ry_), _ = edge_at(s0, 'R')
    out.append(pinch((rx_ - nx * 2.2, ry_ - ny * 2.2), (nx, ny), 'musc'))
(rx_, ry_), (nx, ny) = edge_at(s_at_y(266), 'R')
out.append(pinch((rx_ - nx * 2.2, ry_ - ny * 2.2 - 2), (nx, ny), 'art', 1.1))


# ---------- opisy ----------
NM = NAME
NT = NOTE_S
lab = []


def lt(x, y, lines, anchor='start', halo=True):
    """wiersz 0 – nazwa (pogrubiona), dalsze – dopiski."""
    ls = []
    for i, t in enumerate(lines):
        ls.append(t if i == 0 else (t, NT))
    return text(x, y, ls, anchor=anchor, style=NM, halo=halo, lh=14)


def ld(pts):
    return leader(pts, sw=1.1)


RX = 250
# prawa kolumna
lab.append(lt(RX, 70, ['chrząstka', 'pierścieniowata']) .replace('dy="14" style="font-size:11.5px;font-weight:500;opacity:.8"', 'dy="14"'))
lab.append(ld([(RX - 4, 78), (232, 84), (199, 86)]))
lab.append(lt(RX, 129, ['tchawica']))
lab.append(ld([(RX - 4, 125), (178, 132)]))
lab.append(lt(RX, 160, ['przełyk', 'lewy brzeg wystaje', 'spoza tchawicy']))
lab.append(ld([(RX - 4, 156), (226, 156), (200.5, 162)]))
lab.append(lt(RX, 216, ['łuk aorty']))
lab.append(ld([(RX - 4, 212), (227, 205)]))
lab.append(lt(RX, 290, ['oskrzele lewe']))
lab.append(ld([(RX - 4, 286), (238, 270)]))
lab.append(lt(RX, 314, ['aorta zstępująca']))
lab.append(ld([(RX - 4, 310), (206.5, 300)]))
lab.append(text(RX, 334, [('rozwór przełykowy', NT)], style=NM, halo=True))
lab.append(ld([(RX - 4, 331), (219.5, 391.5)]))
lab.append(lt(RX + 14, 352, ['przepona']))
lab.append(ld([(RX + 43, 355), (RX + 44, 364.5)]))
lab.append(lt(303, 462, ['żołądek'], anchor='middle', halo=False))
lab.append(text(266, 432, [('wpust', NT)], style=NM, halo=True))
lab.append(ld([(263, 428), (241.5, 427)]))

# lewa kolumna
LX = 10
BX = 132
lab.append(lt(LX, 46, ['gardło']))
lab.append(ld([(LX + 40, 42), (165, 42)]))


def bracket(y0, y1):
    return path(L.bracket_v(BX, y0, y1, side='left', w=7), stroke='cc', sw=1.2, op=.75)


lab.append(bracket(96, 180))
lab.append(lt(LX, 116, ['część szyjna', 'C6 → Th2/Th3', 'do wcięcia', 'szyjnego mostka']))
lab.append(bracket(183, 404))
lab.append(lt(LX, 282, ['część piersiowa', 'śródpiersie tylne', 'Th4: pośrodkowo', 'od Th6: skośnie', 'w lewo']))
lab.append(bracket(407, 431))
lab.append(lt(LX, 414, ['część brzuszna', '1–3 cm; wpust:', 'Th10–Th11']))

# znaczniki zwężeń
for s0, num in [(S_N1, 1), (S_N2, 2), (S_N3, 3)]:
    (lx, ly), _ = edge_at(s0, 'L')
    bx, by = 146, ly
    lab.append(path('M%s %sL%s %s' % (f(bx + 9), f(by), f(lx - 1), f(ly)), stroke='cc', sw=1.1, op=.9))
    lab.append(L.badge(bx, by, str(num)))

# linia pośrodkowa – podpis
lab.append(text(X0 + 4, 528, [('linia pośrodkowa', NT)], style=NM, halo=True))


# ---------- wstawka: widok z boku ----------
IX, IY, IW, IH = 8, 462, 142, 108
ins = []
ins.append('<rect x="%s" y="%s" width="%s" height="%s" rx="10" style="fill:currentColor;fill-opacity:.035;stroke:currentColor;stroke-opacity:.22;stroke-width:1"/>' % (IX, IY, IW, IH))


def ip(x, y):
    return (IX + x, IY + y)


def spx(yy_):
    return 113 + 9 * math.sin(math.pi * (yy_ - 2) / 104)


# kręgosłup (kifoza piersiowa – wypukły ku tyłowi, tj. w prawo)
for k in range(9):
    yy_ = 9 + k * 10.6
    xx_ = spx(yy_)
    ang = math.degrees(math.atan(9 * math.pi / 104 * math.cos(math.pi * (yy_ - 2) / 104)))
    cx_, cy_ = ip(xx_, yy_)
    ins.append('<rect x="%s" y="%s" width="16" height="8.4" rx="2.4" transform="rotate(%s %s %s)" style="fill:var(--fig-bone,#e9dfc8);stroke:currentColor;stroke-opacity:.45;stroke-width:.9"/>' % (
        f(cx_ - 8), f(cy_ - 4.2), f(-ang), f(cx_), f(cy_)))
# żołądek
st_i = L.cr_d([ip(89, 89), ip(80, 86.5), ip(66, 90), ip(57, 98), ip(58, 104.5), ip(74, 106), ip(92, 104), ip(97, 96)])
ins.append(path(st_i, fill='soft', stroke='cc', sw=1.3))
# przełyk
# u góry (część szyjna) przylega do kręgosłupa, odsuwa się dopiero od 1.–2. kręgu piersiowego
eso_i = L.smooth([ip(spx(6.5) - 12.2, 6.5), ip(spx(16) - 12.2, 16), ip(spx(25) - 12.3, 25), ip(104.5, 37), ip(98.5, 51), ip(91.5, 65), ip(86, 77), ip(84, 88)], closed=False, n=10)
ins.append(path(L.dpath(eso_i), stroke='cc', sw=8.8))
ins.append(path(L.dpath(eso_i), stroke='musc', sw=6.4))
ins.append(path(L.dpath(eso_i), stroke='bg', sw=6.4, op=.3))
# przepona
ins.append(path(L.cr_d([ip(40, 103), ip(62, 88), ip(88, 81), ip(112, 86), ip(134, 99)], closed=False), stroke='cc', sw=5.4,
                op=.8))
ins.append(path(L.cr_d([ip(40, 103), ip(62, 88), ip(88, 81), ip(112, 86), ip(134, 99)], closed=False), stroke='musc', sw=3.4))
# odstęp przełyk – kręgosłup
gy_ = 66
ins.append(path('M%s %sL%s %s' % (f(IX + 96.5), f(IY + gy_), f(IX + spx(gy_) - 8.5), f(IY + gy_)), stroke='cc', sw=1.1,
                op=.75, extra='stroke-dasharray:2 2'))
ins.append(text(IX + 8, IY + 17, [('z boku', 'font-weight:700;opacity:1')], style=NT, halo=False))
ins.append(text(IX + 8, IY + 40, [('odsuwa się', NT), ('od kręgosłupa', NT), ('ku przodowi', NT)], style=NT, halo=True, lh=13.5))
ins.append(text(IX + 21, IY + 89, [('przód', NT)], style=NT, halo=True))
ins.append(path('M%s %sL%s %s' % (f(IX + 18.5), f(IY + 85), f(IX + 9), f(IY + 85)), stroke='cc', sw=1.3, op=.8,
                extra='marker-end:url(#%s-arr)' % FID))
lab += ins

# ---------- legenda zwężeń ----------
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


def pill(x, y, t, col):
    w = L.tw(t, 11.5, 600) + 12
    s_ = '<rect x="%s" y="%s" width="%s" height="16" rx="8" style="fill:%s;fill-opacity:.2;stroke:%s;stroke-opacity:.55;stroke-width:1"/>' % (
        f(x), f(y - 12), f(w), V[col], V[col])
    s_ += '<text x="%s" y="%s" style="fill:currentColor;font-size:11.5px;font-weight:600">%s</text>' % (f(x + 6), f(y), t)
    return s_


LG = 624
lab.append(path('M10 %sL370 %s' % (LG - 40, LG - 40), stroke='cc', sw=1, op=.25))
lab.append('<text x="10" y="%s" style="fill:currentColor;%s">długość 23–25 cm<tspan style="%s"> · od siekaczy do żołądka ok. 40 cm</tspan></text>' % (
    LG - 20, NM, NT))
rows = [
    (1, 'zwężenie górne', 'czynnościowe', 'musc',
     ['przejście gardła w przełyk (C6) – najwęższe miejsce, do 14 mm',
      'napięta mięśniówka okrężna: czynnościowy zwieracz']),
    (2, 'zwężenie środkowe', 'ucisk sąsiadów', 'art',
     ['rozdwojenie tchawicy',
      'aorta zstępująca (z lewej i od tyłu) i oskrzele lewe (od przodu)']),
    (3, 'zwężenie dolne', 'czynnościowe', 'musc',
     ['ok. 3 cm nad wpustem – w rozworze przełykowym albo tuż nad nim',
      'napięcie mięśniówki okrężnej; nad nim przełyk może się poszerzać']),
]
yy = LG
TXL = 34
for num, title, tag, col, desc in rows:
    lab.append(L.badge(19, yy - 4.5, str(num)))
    lab.append(text(TXL, yy, title, style=NM))
    lab.append(pill(TXL + L.tw(title) + 8, yy, tag, col))
    yy += 15
    for d_ in desc:
        for ln in wrap(d_, 372 - TXL):
            lab.append(text(TXL, yy, [(ln, NT)], style=NM))
            yy += 14
    yy += 10
LG_END = yy - 10

out += lab
body = '\n'.join(out)
defs += ''.join(W_.defs)
H = int(LG_END + 8)
svg = L.svg(FID, H, 'Przełyk w widoku od przodu: części, poziomy kręgów i trzy zwężenia', body, defs)
print(L.write(FID, krotko(svg)), len(krotko(svg)) // 1024, 'KB')
