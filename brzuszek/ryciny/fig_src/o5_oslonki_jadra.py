import math, os, sys, json, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from o5lib import *
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import unary_union
from shapely import affinity

HERE = os.path.dirname(os.path.abspath(__file__))
FID = 'oslonki-jadra'


def measure(items):
    r = subprocess.run(['node', os.path.join(HERE, 'o5_measure.js')], input=json.dumps(items),
                       capture_output=True, text=True)
    return json.loads(r.stdout)


# ---------------- warstwy: (ściana brzucha, osłonka, dopisek, kolor, krycie karty, krycie w przekroju) ------------
L = [
    (['skóra'], ['skóra moszny'], [], 'musc', .2, .34),
    (['tkanka podskórna'], ['błona kurczliwa'], [], 'soft3', 1, 1),
    (['powięź podskórna'], ['powięź nasienna', 'zewnętrzna'], [], 'soft2', 1, 1),
    (['powięź powierzchowna', 'brzucha i rozcięgno', 'm. skośnego zewnętrznego'], ['powięź dźwigacza', 'jądra'], [],
     'oth', .26, .5),
    (['m. skośny wewnętrzny', 'i m. poprzeczny brzucha'], ['dźwigacz jądra'], [], 'musc', .5, .8),
    (['powięź poprzeczna'], ['powięź nasienna', 'wewnętrzna'], [], 'mix', .22, .45),
    (['otrzewna'], ['osłonka pochwowa jądra'], ['blaszka ścienna i trzewna'], 'teal', .22, .85),
]
GROUPS = {0: 'osłona skórna – właściwa ściana moszny', 3: 'osłona mięśniowo-powięziowa – wspólna dla jądra i powrózka',
          6: 'osłona surowicza – z otrzewnej, obejmuje tylko jądro'}

XL0, XL1 = 8, 166
XR0, XR1 = 214, 372
SW = 12          # szerokość paska koloru
FS = 12
LH = 14.2

body_parts = []   # tymczasowo – wysokość znana dopiero na końcu
S = Svg(FID, 0, 'Warstwy przedniej ściany brzucha i odpowiadające im osłonki jądra i powrózka nasiennego '
                'oraz przekrój podłużny przez połowę moszny z tymi samymi warstwami')

# ================= nagłówki =================
S.text((XL0 + XL1) / 2, 20, [('ściana brzucha', 13, 700)], anchor='middle')
S.text((XR0 + XR1) / 2, 20, [('osłonki jądra i powrózka', 13, 700)], anchor='middle')
S.text(190, 36, 'warstwy kolejno od zewnątrz', size=11.5, weight=500, op=.72, anchor='middle')


def chip_texture(k, side, x, y, w, h):
    """drobna faktura w pasku koloru (ten sam motyw w przekroju)."""
    if k == 1 and side == 'L':          # tkanka podskórna – grudki tłuszczu
        for i in range(int((h - 4) // 6)):
            S.circle(x + w / 2 + (1.8 if i % 2 else -1.8), y + 5 + i * 6, 1.9, stroke='yel', sw=.6, sop=.55)
    elif k == 1 and side == 'R':        # błona kurczliwa – mięśniówka gładka
        for i in range(int((h - 4) // 5)):
            yy = y + 5 + i * 5
            S.path('M%s %s q1.5 -1.6 3 0 t3 0' % (f(x + w / 2 - 3), f(yy)), stroke='yel', sw=.7, sop=.6)
    elif k == 4:                        # mięśnie prążkowane
        for i in range(int(h // 4)):
            S.path('M%s %s L%s %s' % (f(x + 2), f(y + 3 + i * 4), f(x + w - 2), f(y + 3 + i * 4)), stroke='cc',
                   sw=.6, sop=.28)


y = 50
for k, (ln_l, ln_r, sub_r, colr, fop_card, fop_sec) in enumerate(L):
    if k in GROUPS:
        y += 6
        S.text(190, y + 8, [(GROUPS[k], 11.5, 620, .85)], anchor='middle')
        y += 16
    nl = max(len(ln_l), len(ln_r) + len(sub_r))
    h = 12 + nl * LH
    for side, (x0, x1) in (('L', (XL0, XL1)), ('R', (XR0, XR1))):
        S.rect(x0, y, x1 - x0, h, rx=7, fill='bg')
        S.rect(x0, y, x1 - x0, h, rx=7, fill=colr, fop=fop_card * .55, stroke='cc', sw=1, sop=.28)
        if side == 'L':
            cx0 = x1 - SW
            d = ('M%s %s L%s %s Q%s %s %s %s L%s %s Q%s %s %s %s L%s %s Z' % (
                f(x1 - SW), f(y + .5), f(x1 - 7), f(y + .5), f(x1 - .5), f(y + .5), f(x1 - .5), f(y + 7),
                f(x1 - .5), f(y + h - 7), f(x1 - .5), f(y + h - .5), f(x1 - 7), f(y + h - .5), f(x1 - SW),
                f(y + h - .5)))
        else:
            cx0 = x0
            d = ('M%s %s L%s %s Q%s %s %s %s L%s %s Q%s %s %s %s L%s %s Z' % (
                f(x0 + SW), f(y + .5), f(x0 + 7), f(y + .5), f(x0 + .5), f(y + .5), f(x0 + .5), f(y + 7),
                f(x0 + .5), f(y + h - 7), f(x0 + .5), f(y + h - .5), f(x0 + 7), f(y + h - .5), f(x0 + SW),
                f(y + h - .5)))
        S.path(d, fill='bg')
        S.path(d, fill=colr, fop=min(1, fop_sec * 1.05))
        chip_texture(k, side, cx0, y, SW, h)
        lines = ln_l if side == 'L' else ln_r
        tx = x0 + 9 if side == 'L' else x0 + SW + 9
        ty = y + h / 2 - (len(lines) + (0 if side == 'L' else len(sub_r)) - 1) * LH / 2 + 4.3
        tl = [(t, FS, 650) for t in lines]
        if side == 'R':
            tl += [(t, 11.5, 500, .8) for t in sub_r]
        S.text(tx, ty, tl, size=FS, halo=False, lh=LH)
    # łącznik
    ym = y + h / 2
    S.path('M%s %s L%s %s' % (f(XL1 + 2), f(ym), f(XR0 - 5), f(ym)), stroke=colr, sw=7, sop=min(1, fop_sec + .1),
           cap='butt')
    S.path('M%s %s L%s %s L%s %s Z' % (f(XR0 - 7), f(ym - 6.5), f(XR0 - .5), f(ym), f(XR0 - 7), f(ym + 6.5)),
           fill=colr, fop=min(1, fop_sec + .1))
    S.num(190, ym, str(k + 1), r=8.4, fill='bg', size=12)
    y += h + 4
TABLE_END = y

# ====================================================================
# PRZEKRÓJ PODŁUŻNY PRZEZ POŁOWĘ MOSZNY  (przód po lewej, tył po prawej)
# ====================================================================
Y0 = TABLE_END + 14
S.path('M10 %s L370 %s' % (f(Y0 - 4), f(Y0 - 4)), stroke='cc', sw=1, sop=.22)
S.text(10, Y0 + 16, [('Przekrój podłużny przez połowę moszny', 13, 700)])
CUT = Y0 + 44

TC = (158.0, Y0 + 222.0)
RX, RY, ROT = 34.0, 47.0, math.radians(-13)
cR, sR = math.cos(ROT), math.sin(ROT)


def ell(tdeg, d=0.0):
    t = math.radians(tdeg)
    ct, st = math.cos(t), math.sin(t)
    x, y = RX * ct, RY * st
    nx, ny = ct / RX, st / RY
    ln = math.hypot(nx, ny)
    x += nx / ln * d
    y += ny / ln * d
    return (TC[0] + x * cR - y * sR, TC[1] + x * sR + y * cR)


testis = Polygon([ell(a) for a in [i * 3 for i in range(120)]])

# najądrze wzdłuż brzegu tylnego (po prawej): głowa na biegunie górnym, ogon przy dolnym
T_HEAD, T_TAIL = -80.0, 52.0


def epi_w(u):
    # u: 0 (głowa) .. 1 (ogon)
    if u < .14:
        return 18.0
    if u < .42:
        return 18.0 - 8.0 * (1 - math.cos((u - .14) / .28 * math.pi)) / 2
    if u < .8:
        return 10 + 1.4 * (u - .42) / .38
    return 11.4 - 2.4 * (u - .8) / .2


ep_ax = []
NA = 70
for i in range(NA + 1):
    u = i / NA
    t = T_HEAD + (T_TAIL - T_HEAD) * u
    ep_ax.append(ell(t, epi_w(u) / 2 - 3.4))
epi, epL, epR, ep_pts, ep_S = vtube(ep_ax, lambda s, t: epi_w(t), 0.8)
epi = unary_union([epi, Point(ep_ax[0]).buffer(epi_w(0) / 2), Point(ep_ax[-1]).buffer(epi_w(1) / 2)])
epi = epi.buffer(1.2).buffer(-1.2)
T = unary_union([testis, epi]).buffer(2).buffer(-2)
V = T.buffer(2.3)                                   # blaszka trzewna (zewn. granica)
top = ell(-114, 0)
cap = Polygon([ell(-146, 2.3), (top[0] - 2, top[1] - 20), ell(-97, 3.5), TC]).buffer(5).buffer(-1)
pool_c = ell(88, 4.5)
pool = affinity.scale(Point(pool_c).buffer(1), 19, 9, origin=pool_c)
pool = affinity.rotate(pool, -13, origin=pool_c)
CAVo = unary_union([V.buffer(4.6), cap, pool]).buffer(4).buffer(-4)
# krezka jądra – tu brak jamy surowiczej (blaszki przechodzą jedna w drugą)
W_A, W_B = -97.0, T_TAIL + 9
wedge = Polygon([ell(a, 0) for a in [W_A + (W_B - W_A) * i / 40 for i in range(41)]] +
                [ell(a, 80) for a in [W_B - (W_B - W_A) * i / 40 for i in range(41)]])
cavity = CAVo.difference(wedge).buffer(-2.6).buffer(2.6).buffer(3).buffer(-3).difference(T)
cavity = max(cavity.geoms, key=lambda g: g.area) if hasattr(cavity, 'geoms') else cavity
PAR = cavity.buffer(2.7)
mes = unary_union([T.buffer(13).intersection(wedge), CAVo.buffer(2.7).intersection(wedge)]).difference(T)

# powrózek – zawartość
CX = 184
core_ax = cr_pts([(CX, CUT - 24), (CX, Y0 + 100), (CX - 1, Y0 + 140), (CX - 4, Y0 + 168)], 12)
core, _, _, _, _ = vtube(core_ax, lambda s, t: 26 - 3 * t, 1.0)

# więzadło mosznowe: od dolnego końca jądra do dna worka
LIG_T = 106.0
lig_top = ell(LIG_T, -1)
LIG_LEN = 22
lig_line = [lig_top, (lig_top[0] - 1.2, lig_top[1] + LIG_LEN * .5), (lig_top[0] - .6, lig_top[1] + LIG_LEN)]

contents = unary_union([PAR, V, mes, LineString(lig_line).buffer(6)])
cb = contents.bounds
ECX, ECY = (cb[0] + cb[2]) / 2 + 1, (cb[1] + cb[3]) / 2 + 2
ERX, ERY = (cb[2] - cb[0]) / 2 + 5, (cb[3] - cb[1]) / 2 + 4
egg = Polygon([(ECX + ERX * math.cos(a) * (1 + .1 * math.sin(a)), ECY + ERY * math.sin(a))
               for a in [2 * math.pi * i / 180 for i in range(180)]])
egg = affinity.rotate(egg, -6, origin=(ECX, ECY))
sac = unary_union([egg, contents.buffer(4.5)]).buffer(6).buffer(-6)
base = unary_union([sac, core.buffer(4.5)])
inner6 = base.buffer(22).buffer(-22).buffer(-6).buffer(6)
THK = [4.8, 5.4, 3.2, 3.0, 5.6, 3.4]          # warstwy 1..6 (od zewnątrz)
bounds = [inner6]
for t in THK[::-1]:
    bounds.append(bounds[-1].buffer(t, quad_segs=24))
bounds = bounds[::-1]          # bounds[0] = zewn. granica skóry, bounds[6] = wewn. granica powięzi nasiennej wewn.
clipbox = box(0, CUT, 380, 2000)


def hits_v(g, xx):
    ln = LineString([(xx, 0), (xx, 2000)]).intersection(g.exterior if hasattr(g, 'exterior') else g.boundary)
    pts = list(ln.geoms) if hasattr(ln, 'geoms') else [ln]
    return [p.coords[0] for p in pts if not p.is_empty]
outer = bounds[0].intersection(clipbox)

# --- cień pod workiem ---
S.add('<path transform="translate(3 4)" d="%s" style="fill:currentColor;fill-opacity:.07"/>' % geom_d(outer, .05))

# --- warstwy 1..6 ---
for k in range(6):
    g = bounds[k].intersection(clipbox)
    colr, fop = L[k][3], L[k][5]
    d = geom_d(g, .05)
    S.path(d, fill='bg')
    S.path(d, fill=colr, fop=fop)

    ring = bounds[k].difference(bounds[k + 1]).intersection(clipbox)
    mid = bounds[k].buffer(-THK[k] / 2, quad_segs=24)
    mpts = list(mid.exterior.coords)
    if k == 1:   # błona kurczliwa – mięśniówka gładka (falki wzdłuż warstwy)
        S.g(S.clip('dart', geom_d(ring, .05)))
        rp = resample(mpts, 7.5)
        nn = normals(rp)
        for p, (nx, ny) in zip(rp, nn):
            if p[1] < CUT + 1:
                continue
            tx, ty = -ny, nx
            a = (p[0] - tx * 2.6, p[1] - ty * 2.6)
            b = (p[0] + tx * 2.6, p[1] + ty * 2.6)
            S.path('M%s %s Q%s %s %s %s Q%s %s %s %s' % (
                f(a[0]), f(a[1]), f(p[0] - tx * 1.3 + nx * 1.4), f(p[1] - ty * 1.3 + ny * 1.4), f(p[0]), f(p[1]),
                f(p[0] + tx * 1.3 - nx * 1.4), f(p[1] + ty * 1.3 - ny * 1.4), f(b[0]), f(b[1])),
                   stroke='yel', sw=.75, sop=.6)
        S.eg()
    if k == 4:   # dźwigacz jądra – prążkowane pęczki w poprzek warstwy
        S.g(S.clip('crem', geom_d(ring, .05)))
        rp = resample(mpts, 3.0)
        nn = normals(rp)
        for p, (nx, ny) in zip(rp, nn):
            if p[1] < CUT:
                continue
            S.path('M%s %s L%s %s' % (f(p[0] - nx * 3.4), f(p[1] - ny * 3.4), f(p[0] + nx * 3.4), f(p[1] + ny * 3.4)),
                   stroke='cc', sw=.6, sop=.3)
        S.eg()
    S.path(d, stroke='cc', sw=.8, sop=.42)

# wnętrze powięzi nasiennej wewnętrznej – wiotka tkanka łączna
g6 = bounds[6].intersection(clipbox)
S.path(geom_d(g6, .05), fill='bg')
S.path(geom_d(g6, .05), fill='soft', fop=.45)
S.path(geom_d(g6, .05), stroke='cc', sw=.8, sop=.42)
# zarys zewnętrzny skóry
S.path(geom_d(outer, .05), stroke='cc', sw=2.0)

# zawartość powrózka i krezka jądra
cg = unary_union([core, mes]).buffer(3).buffer(-3).intersection(clipbox)
S.path(geom_d(cg, .05), fill='soft', fop=.95)

# --- osłonka pochwowa: blaszka ścienna, jama surowicza, blaszka trzewna ---
pd = geom_d(PAR, .05)
S.path(pd, fill='teal', fop=.85)
cd = geom_d(cavity, .05)
S.path(cd, fill='bg')
S.path(cd, fill='teal', fop=.1)
vd = geom_d(V, .05)
S.path(vd, fill='teal', fop=.85)
S.path(pd, stroke='cc', sw=.8, sop=.45)

# --- jądro ---
S.radgrad('tes', .36, .3, .8, [(0, 'bg', 1), (.5, 'soft4', .8), (1, 'soft4', 1)])
td = geom_d(testis, .05)
S.path(td, fill='#' + S.id('tes'))
S.path(td, stroke='bg', sw=2.4)                 # błona biaława (jasny brzeg)
S.path(td, stroke='cc', sw=1.3, sop=.75)
# blask
a0, a1, a2 = ell(-155, -7), ell(-178, -4), ell(160, -8)
S.path('M%s %s Q%s %s %s %s' % (f(a0[0]), f(a0[1]), f(a1[0] - 2), f(a1[1]), f(a2[0]), f(a2[1])),
       stroke='bg', sw=3.2, sop=.75)

# --- najądrze ---
S.lingrad('epi', 0, 0, 1, 1, [(0, 'musc', .4), (1, 'musc', .62)])
ed = geom_d(epi, .05)
S.path(ed, fill='bg')
S.path(ed, fill='#' + S.id('epi'))
NN = normals(ep_pts)
for i in range(16):
    s0 = 5 + i * (ep_S[-1] - 10) / 15
    j = min(range(len(ep_pts)), key=lambda q: abs(ep_S[q] - s0))
    p = ep_pts[j]
    nx, ny = NN[j]
    u = j / (len(ep_pts) - 1)
    w = epi_w(u) / 2 - 2.6
    S.path('M%s %s Q%s %s %s %s' % (f(p[0] - nx * w), f(p[1] - ny * w), f(p[0] + ny * 4.2), f(p[1] - nx * 4.2),
                                     f(p[0] + nx * w), f(p[1] + ny * w)), stroke='cc', sw=.75, sop=.35)
S.path(ed, stroke='cc', sw=1.3, sop=.8)

# --- naczynia jądra (część przednia powrózka) i nasieniowód (część tylna) ---
v_end = ell(-86, 1)
vx = [(CX - 6, CUT - 1), (CX - 6, Y0 + 96), (CX - 8, Y0 + 138), (v_end[0] + 2, v_end[1] - 12), v_end]
VEINS = []
for dx, phase in ((-3.4, 0), (3.2, 1.9), (0.0, 3.6)):
    base_pts = resample(cr_pts(vx, 10), 4)
    pts = []
    for i, (x, yy) in enumerate(base_pts):
        damp = min(1, (len(base_pts) - 1 - i) / 5)
        pts.append((x + dx * damp + 2.0 * math.sin(i * .62 + phase) * damp, yy))
    VEINS.append(pts)
    S.path(smooth(pts), stroke='bg', sw=3.5)
    S.path(smooth(pts), stroke='ven', sw=2.1, sop=.9)
ART = [(CX - 5.6, CUT - 1), (CX - 5.4, Y0 + 96), (CX - 7.6, Y0 + 138), (v_end[0] + 2, v_end[1] - 12), v_end]
S.path(smooth(ART), stroke='bg', sw=3.3)
S.path(smooth(ART), stroke='art', sw=1.9)

vas_start = ell(T_TAIL + 3, 9.5)
vas_pts = [vas_start, ell(44, epi_w(.88) + 3.5), ell(18, epi_w(.7) + 4), ell(-10, epi_w(.5) + 4.2),
           ell(-40, epi_w(.3) + 4.6), ell(-66, epi_w(.1) + 4.2), (CX + 6, Y0 + 140), (CX + 6.5, Y0 + 100),
           (CX + 6.5, CUT - 1)]
vd_ = smooth(vas_pts)
S.path(vd_, stroke='cc', sw=6.4, sop=.78)
S.path(vd_, stroke='soft', sw=4.6)
S.path(vd_, stroke='cc', sw=1.1, sop=.5)

# --- więzadło mosznowe ---
# więzadło sięga do dna worka (do błony kurczliwej) – przedłużenie po wyznaczeniu warstw
lx = lig_line[-1][0]
yb = max(yy for xx, yy in hits_v(bounds[2], lx))
lig_full = [lig_top, (lig_top[0] - 1.0, (lig_top[1] + yb) / 2), (lx, yb + 2.0)]
lig_d = smooth(lig_full)
S.path(lig_d, stroke='cc', sw=5.6, sop=.7)
S.path(lig_d, stroke='bone', sw=3.8)
S.path(lig_d, stroke='cc', sw=.6, sop=.35, dash='2 2')

# --- linia cięcia u góry + orientacja ---
top_l = min(x for x, yy in outer.exterior.coords if abs(yy - CUT) < .6)
top_r = max(x for x, yy in outer.exterior.coords if abs(yy - CUT) < .6)
S.path('M%s %s L%s %s' % (f(top_l - 12), f(CUT), f(top_r + 12), f(CUT)), stroke='cc', sw=1, sop=.5, dash='3 2.5')
S.text(top_l - 16, CUT + 4, [('przód', 11.5, 500, .75)], anchor='end')
S.text(top_r + 16, CUT + 4, [('tył', 11.5, 500, .75)])

# ====================================================================
# OPISY
# ====================================================================


def hits(g, yy, x0=0, x1=380):
    ln = LineString([(x0, yy), (x1, yy)]).intersection(g)
    if ln.is_empty:
        return []
    return sorted((list(ln.geoms) if hasattr(ln, 'geoms') else [ln]), key=lambda s: s.bounds[0])


def x_left_at(g, yy):
    h = hits(g, yy)
    return h[0].bounds[0] if h else None


def x_right_at(g, yy):
    h = hits(g, yy)
    return h[-1].bounds[2] if h else None


def pt_on_path(pts, yy):
    return min(pts, key=lambda p: abs(p[1] - yy))


RXL = 266          # prawa kolumna – początek tekstu

# lewa strona: część przednia powrózka
y_sp, y_tj = CUT + 24, CUT + 50
tx_l = min(x_left_at(outer, y_sp), x_left_at(outer, y_tj)) - 10
p_v = pt_on_path(VEINS[0], y_sp - 4)
S.leader([(tx_l + 3, y_sp - 4), (p_v[0], y_sp - 4)])
S.label(tx_l, y_sp, 'splot wiciowaty', anchor='end')
p_a = pt_on_path(resample(cr_pts(ART, 10), 1), y_tj - 4)
S.leader([(tx_l + 3, y_tj - 4), (p_a[0], y_tj - 4)])
S.label(tx_l, y_tj, 'tętnica jądrowa', anchor='end', sub=['część przednia', 'powrózka'])

# prawa strona: część tylna powrózka
y_nas = CUT + 24
p_n = pt_on_path(resample(cr_pts(vas_pts, 10), 1), y_nas - 4)
S.leader([(RXL - 4, y_nas - 4), (p_n[0], y_nas - 4)])
S.label(RXL, y_nas, 'nasieniowód', sub=['część tylna', 'powrózka'])

# najądrze
p_na = ep_ax[30]
S.leader([(RXL - 4, p_na[1] - 4), p_na])
S.label(RXL, p_na[1], 'najądrze')

# blaszki i jama surowicza (dół) – kropki na jednym promieniu, w kolejności napisów
TS = 84
ray = LineString([ell(TS, -2), ell(TS, 30)])


def first_mid(g):
    h = ray.intersection(g)
    segs = sorted((list(h.geoms) if hasattr(h, 'geoms') else [h]), key=lambda q: Point(ell(TS, -2)).distance(q))
    a = segs[0]
    return a.interpolate(.5, normalized=True).coords[0]


p_tr = first_mid(V.difference(T))
p_ja = first_mid(cavity)
p_sc = first_mid(PAR.difference(cavity).difference(V.buffer(.3)))
print('serous', p_tr, p_ja, p_sc)
yl = [p_tr[1] - 14, p_tr[1] + 12, p_tr[1] + 50]
S.leader([(RXL - 4, yl[0] - 4), p_tr])
S.label(RXL, yl[0], 'blaszka trzewna')
S.leader([(RXL - 4, yl[1] - 4), p_ja])
S.label(RXL, yl[1], ['jama surowicza', 'moszny'])
S.leader([(RXL - 4, yl[2] - 4), p_sc])
S.label(RXL, yl[2], 'blaszka ścienna')
lig_mid = (lig_full[1][0] + .2, lig_full[1][1] + 6)
y_lig = yl[2] + 30
S.leader([(RXL - 4, y_lig - 4), lig_mid])
S.label(RXL, y_lig, ['więzadło', 'mosznowe'])

# jądro – napis w środku
S.text(TC[0] - 4, TC[1] + 10, [('jądro', 13, 700)], anchor='middle', halo=False)

# numery warstw 1–7 z lewej (poziome odnośniki)
NSTEP = 16
nys = [TC[1] - 50 + i * NSTEP for i in range(7)]
dots = []
for i, yy in enumerate(nys):
    ring = bounds[i].difference(bounds[i + 1]) if i < 6 else PAR.difference(cavity)
    h = hits(ring, yy, 0, TC[0])
    assert h, ('brak warstwy', i, yy)
    seg = h[0]
    dots.append(((seg.bounds[0] + seg.bounds[2]) / 2, yy))
NX = min(x_left_at(outer, yy) for yy in nys) - 20
for i, (dx, dy) in enumerate(dots):
    S.leader([(NX + 8, dy), (dx, dy)], r=1.7)
    S.num(NX, dy, str(i + 1), r=8, fill='bg', size=11.5)
S.text(NX, nys[0] - 15, [('osłonki', 11.5, 650, .85)], anchor='middle')
print('NX', NX, 'tx_l', tx_l, 'outer', outer.bounds)

H = max(y_lig + 26, outer.bounds[3] + 12)
S.h = round(H)
S.save(os.path.join(HERE, '../../data/notatka/fig/%s.svg' % FID))
print('ok', TABLE_END, Y0, 'H', S.h)
