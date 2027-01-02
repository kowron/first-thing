# Rycina: drogi-zolciowe – drogi żółciowe zewnątrzwątrobowe + ujście na brodawce
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K7_wspolne import *
import _K7_wspolne as K

BRZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
PY = 506
H = PY + 222
s = Svg('drogi-zolciowe', H, 'Drogi żółciowe zewnątrzwątrobowe: przewód wątrobowy, pęcherzyk żółciowy, przewód żółciowy wspólny i ujście na brodawce dwunastnicy większej')

OUTL, CORE = [], []


def vessel(pts, w, c, ow=1.2, raw=False):
    d = (smooth(pts) if len(pts) > 2 else polyline(pts)) if not raw else polyline(pts)
    OUTL.append((d, w + 2 * ow))
    CORE.append((d, w, c))


def flush(shine=True):
    for d, w in OUTL:
        s.path(d, stroke='cc', sw=f(w))
    for d, w, c in CORE:
        s.path(d, stroke=c, sw=f(w))
        if shine and w >= 6:
            s.path(d, stroke='bg', sw=f(w * 0.22), sop=0.32)
    OUTL.clear(); CORE.clear()


def arrow_on(pts, frac, size, c='bg', op=0.95, rev=False, dense=False):
    dp = pts if dense else (cr_pts(pts, 14) if len(pts) > 2 else pts)
    if rev:
        dp = dp[::-1]
        frac = 1 - frac
    S = arclen(dp)
    p = point_at(dp, S[-1] * frac)
    q = point_at(dp, min(S[-1], S[-1] * frac + 1.5))
    ang = math.atan2(q[1] - p[1], q[0] - p[0])
    ca, sa = math.cos(ang), math.sin(ang)

    def tr(x, y):
        return (p[0] + x * ca - y * sa, p[1] + x * sa + y * ca)
    a, b, c2, d = tr(size, 0), tr(-size * 0.7, size * 0.72), tr(-size * 0.25, 0), tr(-size * 0.7, -size * 0.72)
    s.path('M%s L%s L%s L%s Z' % (P(a), P(b), P(c2), P(d)), fill=c, fop=op)


def sub_axis(dp, s0, s1):
    S = arclen(dp)
    out = [point_at(dp, s0)] + [p for p, sv in zip(dp, S) if s0 < sv < s1] + [point_at(dp, s1)]
    return out


# ================= gradienty =================
s.lingrad('lfade', 0, 8, 0, 62, [(0, 'bg', 1), (1, 'bg', 0)], units='userSpaceOnUse')
s.radgrad('lg', 0.4, 0.2, 0.9, [(0, 'musc', 0.34), (0.6, 'musc', 0.52), (1, 'musc', 0.7)])
s.lingrad('gb', 0, 0, 1, 1, [(0, 'grn', 0.5), (0.45, 'grn', 0.34), (1, 'grn', 0.78)])

# ================= wątroba =================
LEDGE = [(374, 50), (362, 74), (334, 94), (296, 105), (258, 103), (228, 108), (196, 105), (160, 112), (126, 130),
         (88, 152), (50, 163), (20, 158), (6, 148)]
LIV = [(6, 6), (374, 6)] + LEDGE
edge_d = smooth(LEDGE)
liv_d = 'M6 6L374 6L374 50' + edge_d[edge_d.index('C'):] + 'Z'
liver = Polygon([(6, 6), (374, 6)] + cr_pts(LEDGE, 10)).buffer(0)
s.path(geom_d(affinity.translate(liver, 0, 5).intersection(box(6, 60, 374, 300)), 0.2), fill='cc', fop=0.10)
s.path(liv_d, fill='soft')
s.path(liv_d, fill='#' + s.id('lg'))
s.path(geom_d(liver.difference(affinity.translate(liver, 0, -8)), 0.2), fill='cc', fop=0.11)
s.path(liv_d, fill='#' + s.id('lfade'))
s.path(edge_d, stroke='cc', sw=2.1)

# ================= trzustka (głowa) =================
PAN = [(160, 300), (200, 296), (250, 300), (300, 306), (342, 318), (364, 342), (367, 386), (360, 426), (334, 452),
       (290, 463), (240, 460), (200, 466), (170, 470), (158, 450), (156, 400), (156, 340)]
pan = Polygon(cr_pts(PAN, 8, closed=True)).buffer(0)
pan_d = smooth(PAN, closed=True)
s.path(geom_d(affinity.translate(pan, 2.5, 4), 0.2), fill='cc', fop=0.09)
s.path(pan_d, fill='soft3')
s.path(geom_d(pan.difference(affinity.translate(pan, -3, -6)), 0.2), fill='yel', fop=0.16)
pcl = s.clip('pc', pan_d)
s.g(pcl)
J_ = jamki(pan, lambda x, y: 9.4, 9, scal=.12, szpara=.45, zaokr=2.2, gubi=0)
s.path(oble(J_, 4.6), fill='soft3', stroke='yel', sw=.9, sop=.3)
u_ = uzyj(s, 'pan', pan_d)
miekka_linia(s, u_.h, 'yel', 16, 6, .4, '-3 -4', n=6)
miekka_linia(s, u_.h, 'bg', 10, 4, .6, '4 4', n=5)
s.eg()
s.path(pan_d, stroke='cc', sw=1.8, sop=0.8)

# ================= przewody =================
CONF = (228, 107)
RBR = [(160, 60), (190, 80), CONF]
LBR = [(310, 54), (268, 78), CONF]
HEP = [CONF, (228, 146), (229, 188)]
CBD = [(229, 188), (230.4, 216), (229, 244), (222.5, 272), (210, 299), (192, 320), (177.5, 342), (170.5, 368), (169, 392), (164, 412),
       (151, 431)]
CYS = [(163, 128.5), (173, 123.5), (186, 127), (199, 141), (209.5, 160), (218, 178), (225, 193), (228.6, 206)]
PD = [(363, 386), (320, 394), (275, 404), (232, 416), (196, 423), (170, 425.5), (155, 431)]
cbd_d = cr_pts(CBD, 16)
cys_d = cr_pts(CYS, 14)
# drobne dopływy w wątrobie (wyblakłe)
for tw in ([(160, 60), (144, 54), (130, 56)], [(160, 60), (152, 44), (150, 32)], [(176, 70), (176, 52), (184, 40)],
           [(310, 54), (326, 44), (342, 44)], [(310, 54), (314, 38), (308, 26)]):
    s.path(smooth(tw), stroke='cc', sw=5, sop=0.55)
    s.path(smooth(tw), stroke='grn', sw=3)
# przewód trzustkowy
vessel(PD, 5.6, 'bg', 1.1)
flush(False)
# pęcherzykowy z zastawką
vessel(RBR, 8.5, 'grn')
vessel(LBR, 8.5, 'grn')
vessel(HEP, 10, 'grn')
flush()
# przewód żółciowy wspólny – zwęża się ku końcowi
cbd_poly, cL, cR, cP, cS = vtube(cbd_d, lambda sv, t: 10 + 1.5 * min(1, sv / 34) - 3.2 * t, 1.0)
sG = s_at_y(cP, 284)
gor = sub_axis(cP, 0, sG)
rur = lambda seg, w0, w1: Polygon(tube(seg, w0, w1)[1] + tube(seg, w0, w1)[2][::-1]).buffer(0)
wS = lambda sv: 10 + 1.5 * min(1, sv / 34) - 3.2 * sv / cS[-1]
gp = vtube(gor, lambda sv, t: wS(sv), 1.0)[0]
s.path(geom_d(gp.buffer(1.2), .08), fill='cc')
s.path(geom_d(gp, .08), fill='grn')
s.path(polyline(gor), stroke='bg', sw=2.2, sop=0.32)
# część trzustkowa
sT0, sT1 = s_at_y(cP, 300), s_at_y(cP, 409)
tr = sub_axis(cP, sT0, sT1)
tp = rur(tr, wS(sT0), wS(sT1))
s.path(geom_d(tp.buffer(4), .15), fill='cc', fop=.07)
s.path(geom_d(tp, .08), fill='grn', fop=.45)
s.path(polyline(tr), stroke='bg', sw=2, sop=.3)
for q_ in (tube(tr, wS(sT0) + 1, wS(sT1) + 1)[1:]):
    s.path(polyline(q_), stroke='cc', sw=1.3, dash='4 3', sop=.85)
# ================= pęcherzyk żółciowy =================
GBAX = [(35, 303), (41, 279), (52, 250), (69, 220), (90, 191), (108, 169), (118.5, 154), (125, 142.5), (134, 137), (144, 140.5), (153.5, 138.5), (163, 128.5)]
gb_pts = resample(cr_pts(GBAX + CYS[1:], 14), 1.0)
gA = arclen(gb_pts)
sSZ = min(zip(gA, gb_pts), key=lambda q: math.hypot(q[1][0] - 108, q[1][1] - 169))[0]        # trzon -> szyjka
sPC = min(zip(gA, gb_pts), key=lambda q: math.hypot(q[1][0] - 163, q[1][1] - 128.5))[0]     # szyjka -> przewód
SC_ = [(0, 0), (29, 55), (48, 58), (80, 55), (110, 47), (138, 35), (sSZ, 22), (sSZ + 18, 15.5), (sPC - 14, 13.5), (sPC, 12.6), (gA[-1] - 20, 12.2), (gA[-1], 6)]


def gbw(sv, t=0):
    for (a, x), (b, y) in zip(SC_, SC_[1:]):
        if sv <= b:
            u = (sv - a) / (b - a)
            return y * math.sqrt(1 - (1 - u) ** 2) if a == 0 else x + (y - x) * u
    return SC_[-1][1]


gsz = [gbw(sv) for sv in gA]
for _ in range(3):         # wygładzenie przejść szerokości
    gsz = [gsz[i] if i < 22 else sum(gsz[max(0, i - 6):i + 7]) / len(gsz[max(0, i - 6):i + 7]) for i in range(len(gsz))]
Ng = normals(gb_pts)
gL = [(q[0] + n[0] * w / 2, q[1] + n[1] * w / 2) for q, n, w in zip(gb_pts, Ng, gsz)]
gR = [(q[0] - n[0] * w / 2, q[1] - n[1] * w / 2) for q, n, w in zip(gb_pts, Ng, gsz)]
gb_poly = Polygon(gL + gR[::-1]).buffer(0)
gb_poly = gb_poly.buffer(2).buffer(-3.4).buffer(1.4)
gb_poly = max(gb_poly.geoms, key=lambda g: g.area) if hasattr(gb_poly, 'geoms') else gb_poly
gbd = geom_d(gb_poly, 0.08)
ug = uzyj(s, 'gbp', gbd)
s.add('<g transform="translate(3 4.5)">')
ug(fill='cc', fop=.16)
s.eg()
ug(fill='bg')
ug(fill='soft3')
ug(fill='#' + s.id('gb'))
s.add('<g %s>' % ug.clip)
ug(fill=s.lingrad('gcy', 128, 0, 176, 0, [(0, 'grn', 0), (1, 'grn', 1)], 'userSpaceOnUse'))
miekka_linia(s, polyline(P1._dec(gR if gR[60][1] > gL[60][1] else gL, .2)), 'grn', 24, 8, .55, n=7)
wew = gL if gR[60][1] > gL[60][1] else gR
miekka_linia(s, smooth([(q[0] + (r_[0] - q[0]) * .24, q[1] + (r_[1] - q[1]) * .24) for q, r_ in list(zip(wew, gb_pts))[24:int(sSZ) + 14:14]]), 'bg', 9, 3, .75, n=6)
s.eg()
ug(stroke='cc', sw=2)
# połączenie z przewodem wątrobowym bez kreski
s.path(polyline(gb_pts[-17:]), stroke='grn', sw=8.6, cap='butt')
osW = [(228.6, 156), (228.9, 172)] + sub_axis(cP, 0, 30)
s.path(polyline(osW), stroke='grn', sw=9.7, cap='butt')
s.path(polyline(osW), stroke='bg', sw=2.2, sop=.32, cap='butt')
# granice części (delikatne)
for sv in (56, sSZ - 4):
    i = min(range(len(gA)), key=lambda k: abs(gA[k] - sv))
    s.path('M%s L%s' % (P(gL[i]), P(gR[i])), stroke='cc', sw=1.1, sop=0.4, dash='2.5 3')
# przewód pęcherzykowy otwarty podłużnie: półksiężycowate fałdziki z przeciwległych ścian
okn = sub_axis(gb_pts, sPC + 1, gA[-1] - 29)
oL, oR = offset_poly(okn, 4.1), offset_poly(okn, -4.1)
OKN = Polygon(oL + oR[::-1]).buffer(0).buffer(1.2).buffer(-.6)
uo = uzyj(s, 'okn', geom_d(OKN, .08))
uo(fill='bg')
uo(fill='soft2')
s.add('<g %s>' % uo.clip)
miekka_linia(s, uo.h, 'grn', 4, 1.4, .6, '.8 1.2', n=4)
nO = len(okn)
FALD = []
for k in range(8):
    i = int(4 + k * (nO - 9) / 7)
    if k == 7:
        break
    a_, b_ = okn[max(0, i - 2)], okn[min(nO - 1, i + 2)]
    an = math.atan2(b_[1] - a_[1], b_[0] - a_[0])
    tx, ty = math.cos(an), math.sin(an)
    sg = 1 if k % 2 else -1
    nx, ny = -ty * sg, tx * sg
    x0, y0 = okn[i][0] + nx * 5, okn[i][1] + ny * 5
    dl = (6.6, 5.4, 7.2, 5.6, 6.8, 5.2, 6.4)[k]          # 1/3–2/3 szerokości światła
    pk = lambda u_, v_: (x0 + tx * u_ - nx * v_, y0 + ty * u_ - ny * v_)
    F_ = [pk(-3.4, 0), pk(-1.2, dl * .62), pk(1.4, dl), pk(2.9, dl * .9), pk(3.2, dl * .45), pk(4.0, 0)]
    dF = smooth(F_) + 'Z'
    s.path(dF, fill='cc', fop=.22, attrs='transform="translate(.7 .9)"')
    s.path(dF, fill='bg')
    s.path(dF, fill='grn', fop=.5, stroke='cc', sw=.9)
    FALD.append(pk(1.0, dl * .7))
s.eg()
uo(stroke='cc', sw=1.1)

# ================= dwunastnica =================
DAX = [(352, 283), (300, 283), (220, 282), (168, 284), (146, 298), (138, 324), (138, 400), (138, 476)]
dax = cr_pts(DAX, 16)
duo = LineString(dax).buffer(23, cap_style=2, join_style=1)
duo_d = geom_d(duo, 0.06)
duo = duo.buffer(-.01)
dcl = s.clip('dc', duo_d)
bryla(s, duo_d, 'duo', baza=(('soft', 1), ('musc', .3)), cien='musc', moc=.66, sk=.72, kontur=2, rzut=.18, swiatlo=.75, ciemno=.28)
# końce cięte
s.ellipse(352, 283, 5.4, 23, fill='bg')
s.ellipse(352, 283, 5.4, 23, fill='musc', fop=.45, stroke='cc', sw=1.6)
s.ellipse(352.5, 283, 3, 17.5, fill='musc', stroke='cc', sw=.8, sop=.5)
s.ellipse(352.8, 283.6, 2.2, 14, fill='cc', fop=0.45)
s.ellipse(138, 476, 23, 5.4, fill='bg')
s.ellipse(138, 476, 23, 5.4, fill='musc', fop=.45, stroke='cc', sw=1.6)
s.ellipse(138, 476.4, 17.5, 3, fill='musc', stroke='cc', sw=.8, sop=.5)
s.ellipse(138.4, 476.9, 14, 2.2, fill='cc', fop=0.45)
# przewód za częścią górną dwunastnicy – zarys przerywany
s0 = s_at_y(cP, 260.5); s1 = s_at_y(cP, 305.5)
ret = sub_axis(cP, s0, s1)
rl = offset_poly(ret, 5.6); rr = offset_poly(ret, -5.6)
s.path(polyline(ret), stroke='grn', sw=10, sop=0.45, cap='butt')
s.path(polyline(rl), stroke='cc', sw=1.3, dash='4 3', sop=0.8)
s.path(polyline(rr), stroke='cc', sw=1.3, dash='4 3', sop=0.8)
# okno w części zstępującej
WIN = box(121, 348, 150.5, 458).buffer(7).buffer(-1)
WIN = Polygon(cr_pts([(124, 350), (146, 346), (152, 362), (151.5, 400), (151.5, 440), (148, 458), (126, 461), (119, 444),
                      (119, 400), (119, 364)], 8, closed=True)).buffer(0)
win_d = geom_d(WIN, 0.08)
s.path(win_d, fill='soft')
s.path(win_d, fill='musc', fop=0.42)
s.path(geom_d(WIN.buffer(2.2).difference(WIN), .1), fill='musc', fop=.5)
s.path(geom_d(WIN.buffer(2.2), .1), stroke='cc', sw=1, sop=.6)
wcl = s.clip('wc', win_d)
s.g(wcl)
for yy in range(358, 462, 13):
    s.path('M116 %sQ135 %s 154 %s' % (yy, yy + 6, yy), stroke='cc', sw=1.2, sop=0.42)
    s.path('M116 %sQ135 %s 154 %s' % (yy + 2.2, yy + 8.2, yy + 2.2), stroke='bg', sw=1.4, sop=0.45)
s.path(geom_d(WIN.difference(affinity.translate(WIN, 3, 4)), 0.2), fill='cc', fop=0.22)
s.eg()
s.path(win_d, stroke='cc', sw=1.5)
# część śródścienna (w ścianie) – zarys przerywany
s2 = s_at_y(cP, 406.5)
iw = sub_axis(cP, s_at_y(cP, 405), cS[-1] - 2)
s.g(dcl)
s.path(polyline(iw), stroke='grn', sw=7.5, sop=0.30, cap='butt')
s.path(polyline(offset_poly(iw, 4.4)), stroke='cc', sw=1.2, dash='3.2 2.4', sop=0.85)
s.path(polyline(offset_poly(iw, -4.4)), stroke='cc', sw=1.2, dash='3.2 2.4', sop=0.85)
s.eg()
# brodawka
PAP = (148.5, 432.5)
s.path('M151.6 424.5Q139 427 139.6 433Q140 439 151.6 441Z', fill='soft', stroke='cc', sw=1.5)
s.path('M151.6 424.5Q139 427 139.6 433Q140 439 151.6 441Z', fill='musc', fop=0.35)
s.circle(142.6, 433, 1.7, fill='cc')
mg = s.marker('ag', 'grn', 0.95)
s.add('<path d="M139.5 435.5Q131 439 127.5 449" marker-end="%s" style="fill:none;stroke:%s;stroke-width:2.6;stroke-linecap:round"/>' % (mg, col('grn')))

# granice części przewodu żółciowego wspólnego (znaczniki)
for sv in (s0, s1):
    p = point_at(cP, sv)

# ================= strzałki drogi żółci =================
arrow_on(RBR, 0.55, 3.6)
arrow_on(LBR, 0.5, 3.6)
arrow_on(LBR, 0.2, 3.2)
arrow_on(HEP, 0.5, 4.2)
arrow_on(cP, 0.13, 4.4, dense=True)
arrow_on(cP, 0.62, 3.8, dense=True)
arrow_on(cP, 0.8, 3.4, dense=True)
arrow_on(PD, 0.25, 2.3, c='cc', op=.8); arrow_on(PD, 0.62, 2.3, c='cc', op=.8)

# powiększenie – kółko wokół brodawki
s.circle(150, 430, 19, stroke='cc', sw=1.3, dash='3.5 3', sop=0.9)
s.path('M150 449 L150 %s' % (PY + 1), stroke='cc', sw=1.2, dash='3.5 3', sop=0.8)

# ================= podpisy – część główna =================
s.text(16, 44, 'wątroba', size=13.5, weight=700, op=.92)
s.text(150, 88, 'gałąź prawa', size=12.5, weight=650, anchor='middle')
s.text(318, 82, 'gałąź lewa', size=12.5, weight=650, anchor='middle')
s.label(270, 143, ['przewód', 'wątrobowy'], 'droga główna')
s.leader([(266, 147), (232, 147)])
s.label(266, 212, ['przewód żółciowy', 'wspólny'])
s.leader([(262, 208), (235, 208)])
# części przewodu żółciowego wspólnego
PST = dict(size=11.5, weight=700, fill='grn')
s.text(258, 248, 'część naddwunastnicza', anchor='start', **PST) if False else None
s.text(240, 248, 'naddwunastnicza', **PST)
s.text(236, 287, 'zadwunastnicza', **PST)
s.text(186, 352, [('trzustkowa', 11.5, 700, None)], size=11.5, weight=700, fill='grn')
s.text(186, 366, 'za głową, w bruździe', size=11.5, weight=500, op=.85)
s.text(182, 449, 'śródścienna', **PST)
s.leader([(188, 438.5), (165.6, 408.6)], r=1.8)
s.text(266, 228 + 0, '', size=11.5) if False else None
# pęcherzyk
s.text(46, 280, 'dno', size=12.5, weight=650, anchor='middle')
s.text(74, 224, 'trzon', size=12.5, weight=650, anchor='middle')
s.label(78, 118, 'szyjka')
s.leader([(112, 120), (127.5, 139)])
s.label(8, 330, ['pęcherzyk', 'żółciowy'], 'droga dodatkowa')
s.leader([(28, 318), (34, 297)])
s.text(134, 184, ['zastawka', 'wężownicowata'], size=11.5, weight=500, op=.85, lh=13.8)
s.leader([(178, 176), FALD[2]], r=1.6)
s.label(134, 220, ['przewód', 'pęcherzykowy'])
s.leader([(212, 227), (217.6, 184)])
# dwunastnica, trzustka
s.text(172, 280, [('część górna', 12, 650, None), ('dwunastnicy', 12, 650, None)], size=12, anchor='middle', lh=14)
s.label(8, 390, ['część', 'zstępująca', 'dwunastnicy'])
s.leader([(42, 386), (117, 380)])
s.label(8, 446, ['brodawka', 'dwunastnicy', 'większa'])
s.leader([(64, 442), (142.6, 433)])
s.text(296, 440, 'głowa trzustki', size=12.5, weight=650, anchor='middle')
s.label(372, 490, 'przewód trzustkowy', anchor='end')
s.leader([(350, 479), (350, 388.6)])

# ================= powiększenie: ujście =================
py = PY
s.rect(6, py, 368, H - py - 6, rx=12, fill='cc', fop=0.035, stroke='cc', sw=1, sop=0.22)
s.text(190, py + 21, 'Ujście na brodawce dwunastnicy większej', size=13.5, weight=700, anchor='middle', halo=False)
Y0, Y1 = py + 32, py + 208
X_MU, X_MS, X_OUT = 136, 150, 186
# śluzówka z brodawką
mu_edge = [(X_MU, Y0), (X_MU - 3, Y0 + 14), (X_MU, Y0 + 28), (X_MU - 3, Y0 + 40), (X_MU - 1, py + 76), (124, py + 86),
           (106, py + 98), (96, py + 113), (106, py + 128), (124, py + 140), (X_MU - 1, py + 150), (X_MU - 3, py + 156),
           (X_MU, py + 170), (X_MU - 3, py + 184), (X_MU, py + 196), (X_MU - 2, Y1)]
mu_dense = cr_pts(mu_edge, 8)
mucosa = Polygon(mu_dense + [(X_MS, Y1), (X_MS, Y0)]).buffer(0)
muscle = box(X_MS, Y0, X_OUT, Y1)
wall = unary_union([mucosa, muscle])
outside = box(X_OUT, Y0, 256, Y1)
# osie przewodów
CB2 = [(254, py + 40), (220, py + 57), (190, py + 76), (166, py + 95), (146, py + 108), (126, py + 113), (96, py + 113)]
PD2 = [(254, py + 176), (222, py + 158), (192, py + 141), (168, py + 127), (150, py + 118), (136, py + 114)]
cb2 = cr_pts(CB2, 16); pd2 = cr_pts(PD2, 16)
cbS = arclen(cb2)[-1]


def w_cb(sv, t):
    d = cbS - sv
    w = 11.5
    w += 8 * bump(d, 28, 24, 1.0)
    if d < 9:
        w = min(w, 5.5 + (w - 5.5) * d / 9)
    return w


cb_poly, _, _, cb_p, _ = vtube(cb2, w_cb, 1.0)
pd_poly, _, _, pd_p, _ = vtube(pd2, lambda sv, t: 7, 1.0)
ducts = unary_union([cb_poly, pd_poly]).buffer(0.6).buffer(-0.6)
# mięśnie zwieraczy
inner = wall.buffer(-2.2)
oddi = LineString(sub_axis(cb2, cbS - 46, cbS - 4)).buffer(21, cap_style=2).intersection(
    unary_union([mucosa.buffer(-2.6), box(X_MS - 3, py + 84, X_MS + 6, py + 142)])).difference(ducts.buffer(1.6))
ring = LineString(sub_axis(cb2, cbS - 104, cbS - 50)).buffer(10.2, cap_style=2).difference(ducts.buffer(1.4)).difference(oddi.buffer(1))
pdS = arclen(pd2)[-1]
pring = LineString(sub_axis(pd2, pdS - 62, pdS - 26)).buffer(7.6, cap_style=2).difference(ducts.buffer(1.3)).difference(oddi.buffer(1))

# tło: światło, ściana, otoczenie
s.path(geom_d(outside, 0.1), fill='soft3', fop=0.55)
s.path(geom_d(muscle, 0.1), fill='soft')
s.path(geom_d(muscle, 0.1), fill='musc', fop=0.30)
mcl = s.clip('mc', geom_d(muscle, 0.1))
s.g(mcl)
for yy in range(int(Y0) - 10, int(Y1) + 10, 9):
    s.path('M%s %sL%s %s' % (X_MS, yy + 5, X_OUT, yy), stroke='musc', sw=1.3, sop=0.5)
s.eg()
s.path(geom_d(mucosa, 0.08), fill='soft')
s.path(geom_d(mucosa, 0.08), fill='musc', fop=0.10)
s.path(geom_d(mucosa.difference(affinity.translate(mucosa, 2.5, 0)), 0.1), fill='bg', fop=0.5)
s.path(polyline(mu_dense), stroke='cc', sw=1.9)
s.path('M%s %sL%s %s' % (X_MS, Y0, X_MS, py + 80), stroke='cc', sw=1, sop=0.45)
s.path('M%s %sL%s %s' % (X_MS, py + 146, X_MS, Y1), stroke='cc', sw=1, sop=0.45)
s.path('M%s %sL%s %s' % (X_OUT, Y0, X_OUT, Y1), stroke='cc', sw=1.5, sop=0.8)
# mięśniówka zwieraczy
for g, fo in ((ring, 0.8), (pring, 0.8), (oddi, 1)):
    s.path(geom_d(g, 0.08), fill='musc', fop=fo, stroke='cc', sw=1.2)
ocl = s.clip('oc', geom_d(oddi, 0.08))
s.g(ocl)
for k in range(-6, 14):
    s.path('M%s %sL%s %s' % (100 + k * 5, py + 80, 96 + k * 5, py + 146), stroke='cc', sw=0.8, sop=0.35)
s.eg()
# przewody
s.path(geom_d(pd_poly.buffer(1.2), 0.08), fill='cc')
s.path(geom_d(cb_poly.buffer(1.2), 0.08), fill='cc')
s.path(geom_d(pd_poly, 0.08), fill='bg')
s.path(geom_d(cb_poly, 0.08), fill='grn')
s.path(polyline(sub_axis(cb2, 4, cbS - 40)), stroke='bg', sw=2.2, sop=0.3)
# końce cięte
s.ellipse(254, py + 40, 3, 6.6, fill='grn', stroke='cc', sw=1.2, rot=-27)
s.ellipse(254, py + 176, 2.2, 4.4, fill='bg', stroke='cc', sw=1.2, rot=29)
s.ellipse(254, py + 176, 1.1, 2.9, fill='cc', fop=.35, rot=29)
arrow_on(cb2, 0.2, 4.2, dense=True); arrow_on(cb2, 0.52, 4.2, dense=True); arrow_on(cb2, 0.8, 4.6, dense=True)
arrow_on(pd2, 0.25, 2.8, c='cc', op=.8, dense=True); arrow_on(pd2, 0.62, 2.8, c='cc', op=.8, dense=True)
s.add('<path d="M92 %s L72 %s" marker-end="%s" style="fill:none;stroke:%s;stroke-width:3;stroke-linecap:round"/>' % (
    py + 113, py + 113, mg, col('grn')))

# podpisy powiększenia
s.text(16, py + 46, 'światło dwunastnicy', size=11.5, weight=500, op=.8, halo=False)
s.label(16, py + 74, 'zwieracz Oddiego')
s.leader([(108, py + 80), (122, py + 96)])
s.label(16, py + 156, 'uchyłek Vatera')
s.leader([(78, py + 144), (122, py + 114.6)], r=2.2)
s.text(160, py + 205 - 0, 'ściana dwunastnicy', size=11.5, weight=500, op=.85, anchor='start') if False else None
s.text(16, py + 186, ['ściana', 'dwunastnicy'], size=11.5, weight=500, op=.85, lh=13.8)
s.leader([(54, py + 182), (164, py + 182)])
s.label(262, py + 44, ['przewód żółciowy', 'wspólny'], 'część śródścienna')
s.label(266, py + 100, ['pierścień', 'mięśniowy'], ['0,5–1 cm', 'przed ujściem'])
s.leader([(262, py + 97), (192, py + 87)])
s.label(262, py + 166, ['przewód', 'trzustkowy'], ['własny pierścień,', 'nieco krótszy'])
s.leader([(262, py + 192), (240, py + 192), (184, py + 144)])
zapis(s)
print('ok')
