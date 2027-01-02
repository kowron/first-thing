# Uzębienie mleczne (ryc15): 20 zębów, kolejność i czas wyrzynania, wymiana na stałe. python3 zeby-mleczne.py [bez]
# zęby, dziąsło i kolory jak w „wzor-uzebienia” (_K6_zeby.py), żeby obie ryciny dało się porównać
from _K6_zeby import *
from _K6_zeby import _dec

NAP = 'bez' not in sys.argv
S = Svg('zeby-mleczne', 686, 'Uzębienie mleczne od strony powierzchni żucia: 20 zębów, kolejność i czas wyrzynania oraz zęby stałe, które je zastępują')
SM, CX = 4.75, 190
TON = {'I': 'ven', 'C': 'art', 'P': 'grn', 'M': 'yel'}
GM, DM = ['gI1', 'gI2', 'gC', 'gm1', 'gm2'], ['dI1', 'dI2', 'dC', 'dm1', 'dm2']
WM = {'gI1': .78, 'gI2': .8, 'gC': .86, 'gm1': 1.0, 'gm2': .84, 'dI1': .8, 'dI2': .78, 'dC': .84, 'dm1': 1.0, 'dm2': .87}
ROK = {'I1': 1, 'I2': 2, 'm1': 3, 'C': 4, 'm2': 5}   # kolejność wyrzynania według notatki
YG, YD = 76, 496


def os_elipsa(a, b, n=2.2, kon=150):
    P_ = []
    for i in range(0, kon + 1):
        q = math.pi / 2 * i / 100
        x = a * abs(math.sin(q)) ** (2 / n)
        y = b - b * math.copysign(abs(math.cos(q)) ** (2 / n), math.cos(q))
        P_.append((x, y))
    return P_


GORA = resample(os_elipsa(20.3, 27.0), .25)
DOL = resample(cr_pts([(0, 0), (5.0, .5), (9.8, 2.6), (13.8, 6.6), (16.6, 12.4), (18.6, 19.6), (20.2, 28), (21.6, 37), (22.6, 45)], 12), .25)


def rozstaw(os_, typy):
    s, out = 0, []
    for t in typy:
        w = Z_[t]['md'] * WM[t]
        a, b, c = (point_at(os_, max(.001, s + w * q)) for q in (.12, .5, .88))
        L_ = math.hypot(c[0] - a[0], c[1] - a[1])
        out.append((t, b[0], b[1], (c[0] - a[0]) / L_, (c[1] - a[1]) / L_, s + w / 2))
        s += w
    return out, s


def pas_dz(pel, zew, wew, znak):
    N = normals(pel)
    A = [(p[0] + q[0] * znak * zew(i / (len(pel) - 1)), p[1] + q[1] * znak * zew(i / (len(pel) - 1))) for i, (p, q) in enumerate(zip(pel, N))]
    B = [(p[0] - q[0] * znak * wew(i / (len(pel) - 1)), p[1] - q[1] * znak * wew(i / (len(pel) - 1))) for i, (p, q) in enumerate(zip(pel, N))]
    g = Polygon(A + B[::-1]).buffer(0)
    g = max(g.geoms, key=lambda q: q.area) if hasattr(g, 'geoms') else g
    return g.buffer(-9).buffer(9).buffer(5).buffer(-5)


def luk(os_, typy, y0, zn, nm):
    Zs, L_ = rozstaw(os_, typy)
    m1 = 'gM1' if zn == 1 else 'dM1'
    w6 = Z_[m1]['md'] * .9
    c = [p for p, s in zip(os_, arclen(os_)) if s <= L_ + w6 + 2.0]
    pel = [(CX - x * SM, y0 + zn * y * SM) for x, y in c[::-1]] + [(CX + x * SM, y0 + zn * y * SM) for x, y in c[1:]]
    SL = arclen(pel)[-1]
    kr = lambda t: min(1, abs(t - .5) * 2)
    kon = lambda t: math.sqrt(max(0, 1 - max(0, 1 - min(t, 1 - t) * SL / 28) ** 2)) * .55 + .45
    g = pas_dz(pel, lambda t: SM * (5.8 + 1.0 * kr(t)) * kon(t), lambda t: SM * (5.2 + .9 * kr(t)) * kon(t), -zn)
    a, b, c_ = (point_at(os_, L_ + w6 * q + .5) for q in (.12, .5, .88))
    ln = math.hypot(c_[0] - a[0], c_[1] - a[1])
    return Zs, g, (m1, b[0], b[1], (c_[0] - a[0]) / ln, (c_[1] - a[1]) / ln)


gZ, gG, g6 = luk(GORA, GM, YG, 1, 'g')
dZ, dG, d6 = luk(DOL, DM, YD, -1, 'd')

# podniebienie
pod = Polygon([(CX - x * SM, YG + y * SM) for x, y in GORA[::-1] if y <= 37] + [(CX + x * SM, YG + y * SM) for x, y in GORA if y <= 37]).buffer(-14)
gp = S.lingrad('pod', 0, YG + 16, 0, YG + 160, [(0, 'musc', .3), (.4, 'musc', .15), (1, 'musc', 0)], 'userSpaceOnUse')
S.path(polyline(_dec(list(pod.exterior.coords), .3)) + 'Z', fill=gp)
S.path(smooth([(CX, YG + 36), (CX + .6, YG + 52), (CX - .4, YG + 68), (CX, YG + 82)]), stroke='musc', sw=1.5, sop=.3)
for nm, g in (('g', gG), ('d', dG)):
    q = resample(list(g.exterior.coords), 7)
    bryla(S, smooth(q[:-1], True), 'dz' + nm, baza=(('soft', 1), ('musc', .24)), moc=.42, sk=.55, kontur=1.6, rzut=.13)

# pierwszy trzonowiec stały: wyrośnie za mlecznymi (tylko obrys przerywany)
for (typ, x, y, tx, ty), y0, zn in ((g6, YG, 1), (d6, YD, -1)):
    for strona in (-1, 1):
        cx, cy = CX + strona * x * SM, y0 + zn * y * SM
        ux, uy = strona * tx, zn * ty
        nx, ny = -uy * (-strona * zn), ux * (-strona * zn)
        k = SM * .9
        P_ = [(cx + (p[0] * ux + p[1] * nx) * k, cy + (p[0] * uy + p[1] * ny) * k) for p in cr_pts(Z_[typ]['obr'], 5, True)]
        d = polyline(_dec(P_, .2)) + 'Z'
        S.path(d, fill='bg', fop=.55)
        S.path(d, fill='yel', fop=.1, stroke='yel', sw=1.5, dash='4 3', cap='butt')

# zęby mleczne
for nm, Zs, y0, zn in (('g', gZ, YG, 1), ('d', dZ, YD, -1)):
    R_ = Zeby(tol=.42, hp=.62)
    for strona in (-1, 1):
        for t, x, y, tx, ty, s in Zs:
            R_.zab(t, CX + strona * x * SM, y0 + zn * y * SM, strona * tx, zn * ty, SM, strona=-strona * zn, wsp=WM[t])
    R_.rysuj(S)


if NAP:
    S.text(8, 18, 'Uzębienie mleczne: 20 zębów', 14, 700)
    S.text(372, 18, ['widok od strony', 'powierzchni żucia'], 11.5, 500, 'end', .8)

    def inward(t, x, y, tx, ty, y0, zn, strona=1):
        cx, cy = CX + strona * x * SM, y0 + zn * y * SM
        ux, uy = strona * tx, zn * ty
        nx, ny = strona * ty, -zn * tx              # na zewnątrz łuku
        return cx, cy, nx, ny

    # ---- prawa połowa rysunku: numer na zębie = kolejność wyrzynania ----
    for Zs, y0, zn in ((gZ, YG, 1), (dZ, YD, -1)):
        for (t, x, y, tx, ty, s), kol in zip(Zs, (1, 2, 4, 3, 5)):
            cx, cy, nx, ny = inward(t, x, y, tx, ty, y0, zn)
            S.num(cx, cy, kol, r=8.8, fill='hi', size=12.5)

    # ---- szczęka, lewa połowa rysunku: co go zastąpi i kiedy (rok życia) ----
    POS = [(128, 45), (99, 62), (76, 87), (60, 117), (49, 154), (45, 199)]
    ZAST = [('I', '7–8'), ('I', '8–9'), ('C', '11–13'), ('P', '9–11'), ('P', '11–13'), ('M', '6–7')]
    teeth = gZ + [(g6[0],) + tuple(g6[1:]) + (0,)]
    for (t, x, y, tx, ty, s), (lx, ly), (lit, lata) in zip(teeth, POS, ZAST):
        cx, cy, nx, ny = inward(t, x, y, tx, ty, YG, 1, -1)
        S.text(lx, ly + 4.2, '<tspan style="font-weight:800;fill:%s">%s</tspan> %s' % (C[TON[lit]], lit, lata), 12.5, 600, 'end')
        hw = 24 if t != 'gM1' else 27
        S.leader([(lx + 3.5, ly), (cx + nx * hw * .42, cy + ny * hw * .42)], dot=True, r=1.7)
    S.text(8, 40, ['stały następca', '(rok życia)'], 11.5, 500, op=.8)

    # ---- żuchwa, lewa połowa: rodzaje (łuki w kolorach rodzaju, jak przy zębach stałych) ----
    zewn = dG.buffer(5)
    osd = [(CX - x * SM, YD - y * SM) for x, y in DOL]
    SLD = arclen(osd)
    NNd = normals(osd)

    def zewn_pkt(s):
        i = min(range(len(osd)), key=lambda j: abs(SLD[j] - s * SM))
        p, n = osd[i], NNd[i]
        for z in (1, -1):
            r = LineString([p, (p[0] + z * n[0] * 70, p[1] + z * n[1] * 70)]).intersection(zewn.exterior)
            if r.is_empty:
                continue
            q = r if r.geom_type == 'Point' else list(r.geoms)[0]
            if q.x < p[0] + .5 and q.y > p[1] - 6:
                return (q.x, q.y)
        return (q.x, q.y)

    def szerz(t):
        return Z_[t]['md'] * WM[t]
    s0 = 0
    GR = []
    for r, typy in (('I', DM[:2]), ('C', DM[2:3]), ('M', DM[3:])):
        L_ = sum(szerz(t) for t in typy)
        q = [zewn_pkt(s0 + .7 + (L_ - 1.4) * i / 10) for i in range(11)]
        S.path(smooth(q), stroke='cc', sw=4.6, sop=.85)
        S.path(smooth(q), stroke=TON[r], sw=3)
        GR.append(q)
        s0 += L_
    for q, (nm, kod, x, y), r in zip(GR, ((['siekacze'], 'id2', 8, 515), (['kieł'], 'cd1', 8, 490), (['trzonowe', 'mleczne'], 'md2', 8, 370)), 'ICM'):
        S.text(x, y, nm[:-1] + ['%s <tspan style="font-weight:800;fill:%s">%s</tspan>' % (nm[-1], C[TON[r]], kod)], 12.5, 650)
    c_i, c_c, c_m = (cr_pts(q, 8) for q in GR)

    def przy(c, y):
        return min(c, key=lambda p: abs(p[1] - y))
    w = szer('siekacze id2', 12.5, 700)
    p = przy(c_i, 512)
    p = c_i[int(len(c_i) * .75)]
    S.leader([(8 + w + 4, 511), (p[0], p[1] + .5)], dot=False)
    p = c_c[int(len(c_c) * .5)]
    S.leader([(8 + szer('kieł cd1', 12.5, 700) + 4, 486), (p[0] - 2.2, p[1])], dot=False)
    p = przy(c_m, 418)
    S.leader([(40, 390), (p[0] - 2.2, p[1])], dot=False)

    # ---- napisy w łukach ----
    S.text(CX, 141, 'szczęka', 13, 700, 'middle')
    S.text(CX, 176, ['przerywany', 'obrys: 1. stały', 'trzonowiec,', 'bez mlecznego', 'poprzednika'], 11.5, 500, 'middle', .85)
    S.text(CX, 401, 'żuchwa', 13, 700, 'middle')
    S.text(CX, 419, ['te same zęby', 'wyrzynają się', 'tu wcześniej', 'niż w szczęce'], 11.5, 500, 'middle', .85)

    # ---- wzór ----
    KX, KY, D_ = CX, 299, 17
    S.path('M%s %sH%s' % (KX - 3 * D_ - 6, KY, KX + 3 * D_ + 6), stroke='cc', sw=1.6)
    S.path('M%s %sV%s' % (KX, KY - 35, KY + 20), stroke='cc', sw=1.6)
    for z in (-1, 1):
        for i, (r, lit, n) in enumerate((('I', 'id', 2), ('C', 'cd', 1), ('M', 'md', 2))):
            x = KX + z * (11 + D_ * i)
            S.text(x, KY - 22, lit, 12.5, 800, 'middle', fill=TON[r])
            S.text(x, KY - 6, str(n), 12.5, 700, 'middle')
            S.text(x, KY + 15.5, str(n), 12.5, 700, 'middle')
    S.text(KX, KY + 35.5, '5 × 4 = 20', 13, 700, 'middle')
    S.text(8, 282, ['strona', 'prawa'], 11.5, 500, op=.8)
    S.text(372, 282, ['strona', 'lewa'], 11.5, 500, 'end', .8)

    # ---- oś czasu ----
    S.path('M8 530H372', stroke='cc', sw=1, sop=.3)
    S.text(8, 549, 'Kolejność i czas wyrzynania (miesiąc życia)', 13.5, 700)
    X = lambda m: 18 + m * 11.55
    AY = 660
    for i, (nazwa, a, b, r, strona) in enumerate((('siekacze przyśrodkowe', 6, 9, 'I', 1), ('siekacze boczne', 8, 11, 'I', 1),
                                                  ('trzonowe pierwsze', 12, 16, 'M', 1), ('kły', 16, 20, 'C', 1), ('trzonowe drugie', 20, 30, 'M', -1))):
        y = 567 + 18.4 * i
        S.rect(X(a), y - 7.8, X(b) - X(a), 15.6, 4, fill='bg')
        S.rect(X(a), y - 7.8, X(b) - X(a), 15.6, 4, fill=TON[r], fop=.28, stroke=TON[r], sw=1.5)
        S.text((X(a) + X(b)) / 2, y + 4.1, '%d–%d' % (a, b), 11.5, 700, 'middle', halo=False)
        S.num(X(a) - 11.5, y, i + 1, r=7.8, fill='hi', size=11.5)
        if strona > 0:
            S.text(X(b) + 6, y + 4.3, nazwa, 12.5, 650)
        else:
            S.text(X(a) - 24, y + 4.3, nazwa, 12.5, 650, 'end')
    S.path('M%s %sH%s' % (f(X(0)), AY, f(X(30))), stroke='cc', sw=1.3, sop=.6)
    S.path(''.join('M%s %sv%s' % (f(X(m)), AY - (4 if m % 6 == 0 else 2), (8 if m % 6 == 0 else 4)) for m in range(0, 31, 2)), stroke='cc', sw=1, sop=.55)
    S.text(X(0), AY + 17, 'urodzenie', 11.5, 500, op=.8)
    for m, txt, anch in ((12, '1 rok: 8 zębów', 'middle'), (18, '1½ roku: 16', 'middle'), (30, '2½ roku: 20', 'end')):
        S.circle(X(m), AY, 3.6, fill='cc')
        S.text(X(m) + (6 if anch == 'end' else 0), AY + 17, txt, 11.5, 700, anch)
zapis(S, True)
