# Przedsionek jamy ustnej od przodu: szczęki zwarte, wargi odwinięte, prawy kąt ust odciągnięty
from _T15_wspolne import *
from _T15_wspolne import _dec, _al
NAP = 'bez' not in sys.argv
H_ = 512
S = Svg('przedsionek-przod', H_, 'Przedsionek jamy ustnej od przodu przy odchylonych wargach: sklepienie górne i dolne, wędzidełka warg, dziąsła, zęby, policzek z brodawką ślinową')
XM, Y0 = 214, 268          # linia pośrodkowa, krawędź sieczna górnych siekaczy


def occ(x):
    return Y0 - .00050 * (x - XM) ** 2


# ---- zęby: (typ, szerokość na rysunku, szerokość mm, skala)
GP = [('gI1', 28.4, 8.6, 3.3), ('gI2', 22.0, 6.5, 3.2), ('gC', 23, 7.7, 3.25), ('gPb', 19.5, 7, 3.1), ('gPb', 17.5, 7, 3.0), ('gM1', 23, 10.3, 2.95), ('gM1', 17, 10.3, 2.75)]
GL = [('gI1', 28.4, 8.6, 3.3), ('gI2', 21.8, 6.5, 3.2), ('gC', 21.5, 7.7, 3.25), ('gPb', 16, 7, 3.1), ('gPb', 12, 7, 3.0)]
DP = [('dI1', 17.8, 5.36, 3.3), ('dI2', 19.6, 6.0, 3.3), ('dC', 21.4, 6.7, 3.2), ('dPb', 19, 7, 3.05), ('dPb', 18.6, 7, 2.95), ('dM1', 25.5, 11.25, 2.9), ('gM1', 20, 10.3, 2.75)]
DL = [('dI1', 17.8, 5.36, 3.3), ('dI2', 19.6, 6.0, 3.3), ('dC', 20.4, 6.7, 3.2), ('dPb', 16, 7, 3.05), ('dPb', 13, 7, 2.95), ('dM1', 10, 11.25, 2.9)]
KOR_G = {'gI1': 10.3, 'gI2': 9.0, 'gC': 10.0, 'gPb': 8.2, 'gM1': 7.2}
KOR_D = {'dI1': 8.8, 'dI2': 9.0, 'dC': 10.2, 'dPb': 8.2, 'dM1': 7.0, 'gM1': 7.0}


def rzad(lista, lu, dol):
    out, s = [], 0
    for i, (t, w, mm, sk) in enumerate(lista):
        x = XM + lu * (s + w / 2)
        y = occ(x)
        if dol:
            y -= {0: 6.4, 1: 6.6, 2: 8.6, 3: 7.2, 4: 6.4, 5: 5.4}.get(i, 5)
        elif t == 'gI2':
            y -= 1.8
        k = (KOR_D if dol else KOR_G)[t] * sk
        out.append(dict(t=t, x=x, y=y, w=w, sk=sk, fx=w / (mm * sk), lu=lu, k=k, xb=XM + lu * (s + w), dol=dol))
        s += w
    return out


GORNE = rzad(GP, -1, 0)[::-1] + rzad(GL, 1, 0)      # od lewej strony rysunku
DOLNE = rzad(DP, -1, 1)[::-1] + rzad(DL, 1, 1)


def girlanda(Z_, zn):
    """brzeg dziąsła: łuk przy każdej szyjce, brodawki międzyzębowe między zębami; zn = −1 góra, +1 dół. Zwraca punkty krzywej (gęste) i wierzchołki brodawek."""
    P_, B_ = [], []
    U, V = (.19, .235) if zn > 0 else (.20, .20)
    n = len(Z_)
    for i, z in enumerate(Z_):
        xl, xr = z['x'] - z['w'] / 2, z['x'] + z['w'] / 2
        ys = z['y'] + zn * z['k']                       # szczyt łuku przy szyjce
        def pap(a, b):
            return (a['y'] + b['y']) / 2 + zn * min(a['k'], b['k']) * .50
        yl = pap(Z_[i - 1], z) if i else ys - zn * 6
        yr = pap(z, Z_[i + 1]) if i < n - 1 else ys - zn * 6
        w = z['w']
        a = bez_pts((xl, yl), (xl + w * V, yl + (ys - yl) * .42), (xl + w * U, ys), (z['x'], ys), 9)
        b = bez_pts((z['x'], ys), (xr - w * U, ys), (xr - w * V, yr + (ys - yr) * .42), (xr, yr), 9)
        P_ += a[:-1] + b[:-1]
        if i < n - 1:
            B_.append((xr, yr))
        else:
            P_.append((xr, yr))
    return P_, B_


GD, GB = girlanda(GORNE, -1)
DD, DB = girlanda(DOLNE, 1)
xL, xR = GORNE[0]['x'] - GORNE[0]['w'] / 2, GORNE[-1]['x'] + GORNE[-1]['w'] / 2
# ---- linie sklepień
FG = cr_pts([(xL - 7, 232), (xL + 1, 217), (92, 201), (122, 191), (160, 186), (XM, 185), (262, 189), (296, 200), (xR + 2, 217), (xR + 9, 233)], 10)
FD = cr_pts([(xL - 7, 288), (xL + 1, 302), (92, 316), (122, 325), (160, 330), (XM, 331), (262, 328), (296, 318), (xR + 2, 301), (xR + 9, 287)], 10)
# ---- brzeg odwiniętych warg (kontur zewnętrzny)
WG = [(7, 262), (9, 240), (20, 208), (38, 170), (68, 137), (108, 118), (158, 110), (197, 112.5), (XM, 116), (231, 112.5), (268, 113), (308, 126), (338, 157), (355, 203), (365, 243), (367, 268)]
WD = [(363.5, 290), (354, 316), (337, 346), (308, 373), (264, 391), (XM, 396), (160, 393), (108, 384), (66, 365), (36, 334), (18, 304), (9.5, 282)]
OB = cr_pts(WG + WD, 9, True)[:-1]
warga = Polygon(OB).buffer(0)
czerw = warga.difference(warga.buffer(-9.5))
# ---- pole zębów i dziąseł
dz_g = Polygon(FG + GD[::-1]).buffer(0)
dz_d = Polygon(FD + DD[::-1]).buffer(0)
srodek = Polygon(FG + FD[::-1]).buffer(0)       # wszystko do wewnątrz od sklepień
srodek = max(srodek.geoms, key=lambda q: q.area) if hasattr(srodek, 'geoms') else srodek
sluz = warga.difference(srodek)

# ================= mapa wysokości błony śluzowej =================
T = Teren(-2, 102, 378, 404, 1.7)
X_, Y_ = T.X, T.Y
dG, dD = T.odl(FG), T.odl(FD)
dZ = odl(X_, Y_, warga.exterior)
dS = odl(X_, Y_, srodek)                        # odległość od pola środkowego (0 wewnątrz)
wS = T.w(srodek)
# warga i policzek: od rynienki w górę, zaokrąglony brzeg
lip = 17 * (1 - np.exp(-dS / 17)) + 3.5 * np.sin(np.clip(dS / 60, 0, 1) * np.pi)
roll = np.sqrt(np.clip(1 - (1 - np.clip(dZ / 17, 0, 1)) ** 2, 0, 1))
lip = lip * (.25 + .75 * roll)
# dziąsło: od rynienki ku szyjkom, wzniesienia nad korzeniami, zgrubiały brzeg
dF = np.minimum(dG, dD)
dM = np.minimum(odl(X_, Y_, LineString(GD)), odl(X_, Y_, LineString(DD)))
gum = 10 * (1 - np.exp(-dF / 11))
for z in GORNE + DOLNE:
    s = z['w'] * .27
    amp = (2.8 if z['t'] in ('gC', 'dC') else 1.9) * min(1, z['w'] / 18)
    zn = 1 if z['dol'] else -1
    ys = z['y'] + zn * z['k']
    gl = 1 - np.exp(-(dF / 11) ** 2)
    kx = z['x'] + (X_ * 0)
    pas_ = (Y_ > (Y0 - 10)) if z['dol'] else (Y_ < (Y0 - 10))
    gum = gum + np.where(pas_, amp * np.exp(-.5 * ((X_ - kx) / s) ** 2) * gl, 0)
brzeg = np.sqrt(np.clip(1 - (1 - np.clip(dM / 5.5, 0, 1)) ** 2, 0, 1))
gum = gum * (.62 + .38 * brzeg)
T.Z = np.where(wS, gum, lip)


# wędzidełka: trójkątny fałd od wargi przez rynienkę na dziąsło
def wedz(y_w, y_f, y_d, amp, w0, w1):
    """y_w – początek na wardze, y_f – sklepienie, y_d – koniec na dziąśle"""
    global T
    t = np.clip((Y_ - y_w) / (y_d - y_w), 0, 1)
    tf = (y_f - y_w) / (y_d - y_w)
    a = np.where(t < tf, np.sin(np.pi / 2 * np.clip(t / tf, 0, 1)) ** 1.3, np.cos(np.pi / 2 * np.clip((t - tf) / (1 - tf), 0, 1)) ** .8)
    a = np.where((t <= 0) | (t >= 1), 0, a)
    w = w0 + (w1 - w0) * t
    T.Z = T.Z + amp * a * np.exp(-((X_ - XM) / w) ** 2)


wedz(133, 186, 214, 12, 5.6, 2.3)
wedz(371, 330, 309, 8.5, 4.6, 2.0)
# brodawka ślinowa górna: mały guzek na policzku przy koronie 2. górnego trzonowca
BX, BY = 45, 240
T.Z = T.Z + 7.5 * np.exp(-(((X_ - BX) / 5.0) ** 2 + ((Y_ - BY) / 4.6) ** 2) ** 1.3)
L = T.swiatlo(wygl=1.7)

SLUZ = [(.86, 'musc', .10), (.77, 'musc', .12), (.66, 'musc', .14), (.52, 'musc', .16), (.36, 'cc', .09), (.16, 'cc', .11), (-.05, 'cc', .12)]
# ---------------- rysunek ----------------
zl = cr_pts([GD[0], (xL - 3, 237.5), (xL - 7, 234), (xL - 9.6, 246), (xL - 10.2, 260), (xL - 9.4, 274), (xL - 7, 286), (xL - 2, 283), DD[0]], 5)
zr = cr_pts([GD[-1], (xR + 3, 238), (xR + 7.5, 236), (xR + 9.6, 247), (xR + 10, 260), (xR + 9.4, 273), (xR + 7.5, 285), (xR + 2, 282), DD[-1]], 5)
otw = Polygon(GD + zr[1:] + DD[::-1] + zl[::-1][1:]).buffer(0)          # to, co widać między brzegami dziąseł, z ciemną szczeliną po bokach
otw = max(otw.geoms, key=lambda q: q.area) if hasattr(otw, 'geoms') else otw


def ccw(ring, znak):
    r = list(ring)
    return r if (Polygon(r).exterior.is_ccw) == (znak > 0) else r[::-1]


zew = smooth(ccw(rzadko(OB, 14, 16, 1.2), 1), True)
dziura = polyline(ccw(_dec(list(otw.exterior.coords), .22)[:-1], -1)) + 'Z'
uZ = uzyj(S, 'zew', zew)
# skóra wokół odwiniętych warg, gasnąca
for r_, a in ((12, .2), (8, .3), (4, .4)):
    S.path(smooth(rzadko(list(warga.buffer(r_).exterior.coords)[:-1], 26, 44, 1.5), True), fill='soft', fop=a)
cien_rzucony(S, uZ, 1.5, 2.5, 2.2, .16)


def ciemn(z):
    '''zęby boczne głębiej w cieniu policzka'''
    a = max(0, abs(z['x'] - XM) - (78 if z['lu'] < 0 else 62)) / 60
    return .3 * min(1, a) ** 1.3


# wnętrze: ciemna szczelina, zęby dolne, potem górne
S.path(dziura, fill='musc')
S.path(dziura, fill='cc', fop=.6)
for i, z in enumerate(sorted(DOLNE, key=lambda z: -abs(z['x'] - XM))):
    q = ZabBok(z['t'], z['x'], z['y'], z['sk'], 1, lustro=z['lu'], fx=z['fx'], ciecie=z['k'] / z['sk'] + 1.6, h=.18)
    rysuj_korone(S, q, 'd%d' % i, mrok=ciemn(z), cien=smooth([(x, occ(x) + 1.5) for x in range(60, 330, 20)]))
for i, z in enumerate(sorted(GORNE, key=lambda z: -abs(z['x'] - XM))):
    q = ZabBok(z['t'], z['x'], z['y'], z['sk'], -1, lustro=z['lu'], fx=z['fx'], ciecie=z['k'] / z['sk'] + 1.6, h=.18)
    rysuj_korone(S, q, 'g%d' % i, mrok=ciemn(z))
# cień brzegu dziąsła na zębach
S.path(polyline(_dec(GD, .22)), stroke='cc', sw=3.4, sop=.13)
S.path(polyline(_dec(DD, .22)), stroke='cc', sw=2.4, sop=.08)
# błona śluzowa z otworem na zęby
uW = uzyj(S, 'warga', zew + dziura)
uW(fill='bg')
uW(fill='soft')
uW(fill='musc', fop=.3)
S.add('<g %s>' % uW.clip)
uZ(stroke='art', sw=17, sop=.45)
uZ(stroke='art', sw=20, sop=.16)
srd = smooth(rzadko(list(srodek.exterior.coords)[:-1], 16, 14, 1.0), True)
uS = uzyj(S, 'srodek', srd)
uS(fill='musc', fop=.40)
uS(fill='art', fop=.13)
ram = warga.buffer(4).simplify(1.2)
for lev, k, o in SLUZ:
    T.pas(S, L, lev, k, o, tol=.85, minp=60, ram=ram)
ram2 = warga.buffer(-9).difference(srodek.buffer(1)).buffer(0)
for lev, o in ((.955, .28), (.985, .45)):
    T.pas(S, T.sp, lev, 'bg', o, True, tol=.7, minp=30, ram=ram2)
# sklepienia: żółta smuga w rynience
for q in (FG, FD):
    c = q[4:-4]
    for w_, a in ((15, .2), (10.5, .32), (6, .5)):
        n = len(c)
        S.path(tasma(c, [w_ / 2 * min(1, .25 + 3.2 * min(i, n - 1 - i) / n) for i in range(n)]), fill='hi', fop=a)
    S.path(smooth(c[::6] + [c[-1]]), stroke='yel', sw=1, sop=.55)


def faldz(pk, zn, nm):
    """wędzidełko: cienki trójkątny fałd – szeroka, wtapiająca się podstawa na wardze, zwężony koniec na dziąśle. pk: [(y, półszerokość)]"""
    lew = cr_pts([(XM - w, y) for y, w in pk], 6)
    pra = [(2 * XM - x, y) for x, y in lew]
    y0, y1, ye = pk[0][0], pk[1][0] + zn * 8, pk[-1][0]
    gr = [(XM + .5 * math.sin(i / 3), y) for i, (_, y) in enumerate(lew)]
    g = S.lingrad(nm, 0, y0, 0, y1, [(0, 'soft', 0), (.35, 'soft', .25), (1, 'soft', .85)], 'userSpaceOnUse')
    g2 = S.lingrad(nm + 'm', 0, y0, 0, y1, [(0, 'musc', 0), (.35, 'musc', .15), (1, 'musc', .6)], 'userSpaceOnUse')
    g3 = S.lingrad(nm + 'c', 0, y0, 0, y1, [(0, 'cc', 0), (.4, 'cc', .06), (1, 'cc', .6)], 'userSpaceOnUse')
    g4 = S.lingrad(nm + 'b', 0, y0, 0, ye, [(0, 'bg', 0), (.4, 'bg', .8), (.8, 'bg', .75), (1, 'bg', 0)], 'userSpaceOnUse')
    g5 = S.lingrad(nm + 's', 0, y0, 0, y1, [(0, 'cc', 0), (1, 'cc', .15)], 'userSpaceOnUse')
    S.path(polyline(_dec([(x + 3.2, y) for x, y in pra] + gr[::-1], .2)) + 'Z', fill=g5)
    S.path(polyline(_dec(lew + pra[::-1], .15)) + 'Z', fill=g)
    S.path(polyline(_dec(gr + pra[::-1], .15)) + 'Z', fill=g2)
    S.path(polyline(_dec([(x - .9, y) for x, y in gr[:-3]], .15)), stroke=g4, sw=1.7)
    S.path(polyline(_dec(lew, .15)), stroke=g3, sw=.8, sop=.6)
    S.path(polyline(_dec(pra, .15)), stroke=g3, sw=1.1)


faldz([(124, 15), (140, 8.4), (160, 5.4), (184, 4.0), (201, 2.4), (214, .3)], 1, 'wg')
faldz([(384, 12), (370, 6.8), (352, 4.3), (333, 3.2), (320, 1.9), (310, .3)], -1, 'wd')
# światło na czerwieni
S.path(smooth(cr_pts([(30, 196), (44, 165), (70, 140), (108, 123.5), (158, 116), (196, 118)], 3)), stroke='bg', sw=2.6, sop=.28)
S.path(smooth(cr_pts([(240, 118), (270, 118.5), (306, 131), (330, 153)], 3)), stroke='bg', sw=2.2, sop=.22)
S.eg()
# brodawka ślinowa górna z ujściem przewodu
S.ellipse(BX + 1.6, BY + 2, 6.6, 6, fill='cc', fop=.1)
gb = S.radgrad('brod', .36, .3, .78, [(0, 'bg', .9), (.4, 'soft', .85), (1, 'musc', .8)])
S.circle(BX, BY, 5.4, fill='soft')
S.circle(BX, BY, 5.4, fill=gb)
S.path('M%sA5.4 5.4 0 0 1 %s' % (P((BX + 3.6, BY - 4)), P((BX - 4, BY + 3.6))), stroke='cc', sw=1, sop=.55)
S.ellipse(BX + .9, BY + .6, 1.1, 1.9, fill='cc', fop=.85, rot=24)
# fałdki w kątach ust
for q, o in (([(13, 262), (21, 259), (30, 261)], .4), ([(14, 268), (21, 269), (27, 273)], .28), ([(361, 270), (353, 267), (344, 268)], .4), ([(360, 276), (353, 277), (347, 281)], .28)):
    S.path(smooth(q), stroke='cc', sw=1, sop=o)
S.path(polyline(_dec(GD, .22)), stroke='cc', sw=1.15, sop=.62)
S.path(polyline(_dec(DD, .22)), stroke='cc', sw=1.15, sop=.62)
uZ(stroke='cc', sw=2)
def FG_Y(x):
    return float(np.interp(x, [q[0] for q in FG], [q[1] for q in FG]))


def FD_Y(x):
    return float(np.interp(x, [q[0] for q in FD], [q[1] for q in FD]))


if NAP:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T15_przod_napisy.py'), encoding='utf-8').read())
zapis3(S, 'final' in sys.argv)
