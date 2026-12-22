# Wzór uzębienia: oba łuki od powierzchni żucia, relief zębów liczony z mapy wysokości
from _K6_zeby import *
from _K6_zeby import _dec
FINAL, NAP = 'final' in sys.argv, 'bez' not in sys.argv
S = Svg('wzor-uzebienia', 596, 'Uzębienie stałe od strony powierzchni żucia: 2 siekacze, 1 kieł, 2 zęby przedtrzonowe i 3 trzonowe w każdej ćwiartce; pod spodem ćwiartki uzębienia mlecznego')
SK, CX = 3.3, 201
TON = {'I': 'ven', 'C': 'art', 'P': 'grn', 'M': 'yel'}


def os_elipsa(a, b, n=2.15, kon=120):
    """oś łuku górnego (mm): połowa elipsy (lekko poszerzony przód), za najszerszym miejscem lekko zbieżna"""
    P_ = []
    for i in range(0, kon + 1):
        q = math.pi / 2 * i / 100
        P_.append((a * abs(math.sin(q)) ** (2 / n), b - b * math.copysign(abs(math.cos(q)) ** (2 / n), math.cos(q))))
    return P_


GORA = resample(os_elipsa(25.6, 47.0), .25)
DOL = resample(cr_pts([(0, 0), (5.3, .4), (10.5, 2.0), (15.0, 5.7), (18.3, 11.2), (20.9, 18.4), (23.2, 27.4), (25.5, 37.4), (27.7, 47.5), (29.6, 57)], 12), .25)


def rozstaw(os_, typy, wsp=1.0):
    """[(typ, x, y, tx, ty, s)] – zęby styczne kolejno wzdłuż osi (połowa łuku)"""
    s, out = 0, []
    for t in typy:
        w = Z_[t]['md'] * (wsp[t] if isinstance(wsp, dict) else wsp)
        a, b, c = (point_at(os_, max(.001, s + w * q)) for q in (.12, .5, .88))
        L_ = math.hypot(c[0] - a[0], c[1] - a[1])
        out.append((t, b[0], b[1], (c[0] - a[0]) / L_, (c[1] - a[1]) / L_, s + w / 2))
        s += w
    return out, s


def pas_dz(pel, zew, wew, znak):
    """wyrostek zębodołowy: pas wokół osi z osobną szerokością na zewnątrz i do wewnątrz; końce zaokrąglone. znak – po której stronie normalnej jest zewnątrz"""
    N = normals(pel)
    A = [(p[0] + q[0] * znak * zew(i / (len(pel) - 1)), p[1] + q[1] * znak * zew(i / (len(pel) - 1))) for i, (p, q) in enumerate(zip(pel, N))]
    B = [(p[0] - q[0] * znak * wew(i / (len(pel) - 1)), p[1] - q[1] * znak * wew(i / (len(pel) - 1))) for i, (p, q) in enumerate(zip(pel, N))]
    g = Polygon(A + B[::-1]).buffer(0)
    g = max(g.geoms, key=lambda q: q.area) if hasattr(g, 'geoms') else g
    return g.buffer(-11).buffer(11).buffer(6).buffer(-6), A


GT = ['gI1', 'gI2', 'gC', 'gP1', 'gP2', 'gM1', 'gM2', 'gM3']
DT = ['dI1', 'dI2', 'dC', 'dP1', 'dP2', 'dM1', 'dM2', 'dM3']
YG, YD = 60, 447        # y osi siekaczy przyśrodkowych


def luk(nm, os_, typy, y0, zn, zap=4.2):
    Zs, L_ = rozstaw(os_, typy)
    c = [p for p, s in zip(os_, arclen(os_)) if s <= L_ + zap]
    pel = [(CX - x * SK, y0 + zn * y * SK) for x, y in c[::-1]] + [(CX + x * SK, y0 + zn * y * SK) for x, y in c[1:]]
    kr = lambda t: min(1, abs(t - .5) * 2)
    SL = arclen(pel)[-1]
    kon = lambda t: math.sqrt(max(0, 1 - max(0, 1 - min(t, 1 - t) * SL / 26) ** 2)) * .62 + .38    # zaokrąglony tylny koniec
    g, A = pas_dz(pel, lambda t: SK * (8.0 + 2.0 * kr(t) ** .8) * kon(t), lambda t: SK * (6.6 + 1.5 * kr(t)) * kon(t), -zn)
    return Zs, L_, pel, g, A


# ================= SZCZĘKA: podniebienie, dziąsło =================
gZ, gL, gP, gG, gA = luk('g', GORA, GT, YG, 1)
dZ, dL, dP, dG, dA = luk('d', DOL, DT, YD, -1)
pod = Polygon([p for p in gP]).buffer(-3)
gp = S.lingrad('pod', 0, 90, 0, 232, [(0, 'musc', .3), (.35, 'musc', .17), (1, 'musc', 0)], 'userSpaceOnUse')
S.path(polyline(_dec(list(pod.exterior.coords), .3)) + 'Z', fill=gp)
# szew i fałdy podniebienne
S.path(smooth([(CX, 98), (CX + .6, 112), (CX - .4, 128), (CX, 140)]), stroke='musc', sw=1.5, sop=.35)
for nm, g in (('g', gG), ('d', dG)):
    q = resample(list(g.exterior.coords), 7)
    bryla(S, smooth(q[:-1], True), 'dz' + nm, baza=(('soft', 1), ('musc', .24)), moc=.42, sk=.55, kontur=1.6, rzut=.13)

# ================= ZĘBY =================
for nm, Zs, y0, zn in (('g', gZ, YG, 1), ('d', dZ, YD, -1)):
    R_ = Zeby()
    for strona in (-1, 1):
        for i, (t, x, y, tx, ty, s) in enumerate(Zs):
            R_.zab(t, CX + strona * x * SK, y0 + zn * y * SK, strona * tx, zn * ty, SK, strona=-strona * zn)
    R_.rysuj(S)

if not NAP:
    zapis(S)
    sys.exit()
# numery na wale dziąsłowym, tuż przy zębach
S.g('style="font-size:11.5px;font-weight:700;fill:currentColor;text-anchor:middle"')
for nm, Zs, y0, zn in (('g', gZ, YG, 1), ('d', dZ, YD, -1)):
    for strona in (-1, 1):
        for i, (t, x, y, tx, ty, s) in enumerate(Zs):
            nx, ny = strona * ty, -zn * tx                 # na zewnątrz łuku
            B = max(q[1] for q in cr_pts(Z_[t]['obr'], 4, True)) + 1.95
            S.add('<text x="%.1f" y="%.1f">%d</text>' % (CX + strona * x * SK + nx * B * SK, y0 + zn * y * SK + ny * B * SK + 4.1, i + 1))
S.eg()

# grupy: kolorowe łuki przy prawej ćwiartce szczęki (lewa strona rysunku)
S.text(8, 19, 'Uzębienie stałe: 32 zęby', 14, 700)
S.text(372, 19, ['widok od strony', 'powierzchni żucia'], 11.5, 500, 'end', .8)
zewn = gG.buffer(6)
ob = list(zewn.exterior.coords)
A_ = arclen(gP)
SL = A_[-1]
NN = normals(gP)


def zewn_pkt(s):
    """punkt na łuku grup dla długości s (mm od linii pośrodkowej) po lewej stronie rysunku"""
    i = min(range(len(gP)), key=lambda j: abs(SL / 2 - A_[j] - s * SK))
    p, n = gP[i], NN[i]
    r = LineString([p, (p[0] - n[0] * 60, p[1] - n[1] * 60)]).intersection(zewn.exterior)
    q = r if r.geom_type == 'Point' else list(r.geoms)[0]
    return (q.x, q.y)


s0, GR = 0, []
for r, nazwa, kod, n in (('I', 'siekacze', 'I2', 2), ('C', 'kieł', 'C1', 1), ('P', 'przedtrzonowe', 'P2', 2), ('M', 'trzonowe', 'M3', 3)):
    typy = [t for t in GT if Z_[t]['r'] == r]
    L_ = sum(Z_[t]['md'] for t in typy)
    q = [zewn_pkt(s0 + .55 + (L_ - 1.1) * i / 10) for i in range(11)]
    S.path(smooth(q), stroke='cc', sw=4.6, sop=.85)
    S.path(smooth(q), stroke=TON[r], sw=3)
    GR.append((r, nazwa, kod, q))
    s0 += L_
for (r, nazwa, kod, q), (x, y) in zip(GR, ((8, 46), (8, 67), (8, 88), (8, 158))):
    S.text(x, y, '%s <tspan style="font-weight:750;fill:%s">%s</tspan>' % (nazwa, C[TON[r]], kod), 12.5, 650)
    w = szer(nazwa + ' ' + kod, 12.5, 650) * .885
    q = min(cr_pts(q, 8), key=lambda p: abs(p[1] - y + 4.2))
    if r != 'P':
        S.leader([(x + w + 4, y - 4.2), (q[0] - 2.2, q[1])], dot=False)
S.text(CX, 160, 'szczęka', 13, 700, 'middle')
S.text(CX, 175, 'łuk: połowa elipsy', 11.5, 500, 'middle', .8)
S.text(CX, 356, 'żuchwa', 13, 700, 'middle')
S.text(CX, 371, 'łuk: parabola', 11.5, 500, 'middle', .8)
S.text(8, 262, ['strona', 'prawa'], 11.5, 500, op=.8)
S.text(372, 262, ['strona', 'lewa'], 11.5, 500, 'end', .8)

# wzór na skrzyżowaniu osi
KX, KY, D_ = CX, 270, 14.4
S.path('M%s %sH%s' % (KX - 4 * D_ - 4, KY, KX + 4 * D_ + 4), stroke='cc', sw=1.6)
S.path('M%s %sV%s' % (KX, KY - 36, KY + 20), stroke='cc', sw=1.6)
for z in (-1, 1):
    for i, (r, n) in enumerate((('I', 2), ('C', 1), ('P', 2), ('M', 3))):
        x = KX + z * (8.6 + D_ * i)
        S.text(x, KY - 22, r, 12.5, 750, 'middle', fill=TON[r])
        S.text(x, KY - 6, str(n), 12.5, 700, 'middle')
        S.text(x, KY + 15.5, str(n), 12.5, 700, 'middle')
S.text(KX, KY + 35, '8 × 4 = 32', 13, 700, 'middle')
# ząb mądrości i zasada numerowania
q = gZ[-1]
S.text(373, 206, ['ząb', 'mądrości'], 12, 650, 'end')
S.leader([(345, 202), (CX + q[1] * SK + 3, YG + q[2] * SK - 8)])
S.text(8, 428, ['numery 1–8:', 'od siekacza', 'przyśrodkowego'], 11.5, 500, op=.8)

# ================= UZĘBIENIE MLECZNE: po jednej ćwiartce =================
S.path('M8 487H372', stroke='cc', sw=1, sop=.3)
S.text(196, 507, 'Uzębienie mleczne: 20 zębów', 14, 700)
EL = resample(os_elipsa(19.0, 25.5, 2.2, 125), .25)
SM = 2.75
GM, DM = ['gI1', 'gI2', 'gC', 'gm1', 'gm2'], ['dI1', 'dI2', 'dC', 'dm1', 'dm2']
WM = {'gI1': .78, 'gI2': .8, 'gC': .86, 'gm1': 1.0, 'gm2': .84, 'dI1': .8, 'dI2': .78, 'dC': .84, 'dm1': 1.0, 'dm2': .87}
for nm, typy, x0, y0, zn in (('mg', GM, 14, 514, 1), ('md', DM, 108, 576, -1)):
    Zs, L_ = rozstaw(EL, typy, WM)
    c = [p for p, s in zip(EL, arclen(EL)) if s <= L_ + 2.6]
    pel = [(x0 - x * SM, y0 + zn * y * SM) for x, y in c[:30][::-1]] + [(x0 + x * SM, y0 + zn * y * SM) for x, y in c[1:]]
    SL = arclen(pel)[-1]
    kon = lambda t: math.sqrt(max(0, 1 - max(0, 1 - (1 - t) * SL / 16) ** 2)) * .62 + .38
    g, _ = pas_dz(pel, lambda t: SM * (5.6 + .9 * t) * kon(t), lambda t: SM * (5.6 + .9 * t) * kon(t), -zn)
    g = g.intersection(box(x0, 0, 400, 900))
    q = _dec(list(g.exterior.coords), .1)
    bryla(S, polyline(q) + 'Z', 'dz' + nm, baza=(('soft', 1), ('musc', .24)), moc=.36, sk=.4, kontur=1.3, rzut=.13)
    R_ = Zeby(tol=.42, hp=.6)
    for t, x, y, tx, ty, s in Zs:
        R_.zab(t, x0 + x * SM, y0 + zn * y * SM, tx, zn * ty, SM, strona=-zn, wsp=WM[t])
    R_.rysuj(S, kontur=1.1)
S.path('M14 496V590M108 496V590', stroke='cc', sw=1, sop=.55, dash='3 3')
S.text(63, 502.5, 'szczęka', 11.5, 500, op=.8)
S.text(112, 502.5, 'żuchwa', 11.5, 500, op=.8)
S.text(196, 526, ' '.join('<tspan style="fill:%s">%s</tspan>' % (C[TON[r]], tt) for r, tt in (('I', 'id2'), ('C', 'cd1'), ('M', 'md2'))) + '<tspan dx="9">5 × 4 = 20</tspan>', 13, 750)
S.text(196, 545, ['bez przedtrzonowców: na ich', 'miejscu trzonowe mleczne'], 11.5, 500, op=.8)
S.text(196, 578, 'pokazano po jednej ćwiartce', 11.5, 500, op=.8)
zapis(S, FINAL)
