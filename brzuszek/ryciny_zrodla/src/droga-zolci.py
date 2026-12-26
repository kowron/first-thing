# Droga żółci: dwa jednakowe widoki (między posiłkami / podczas trawienia), drogi żółciowe otwarte, żółć widoczna w świetle
from _K6_wspolne import *
from _K6_wspolne import _dec, _al
import random
FINAL, NAP = 'final' in sys.argv, 'bez' not in sys.argv
PH, GAP = 270, 8
S = Svg('droga-zolci', 2 * PH + GAP + 50, 'Odpływ żółci: między posiłkami zwieracz Oddiego jest zamknięty i żółć wątrobowa cofa się do pęcherzyka; podczas trawienia zwieracz jest otwarty i obie żółcie płyną do dwunastnicy')


def G_(pts, n=8, closed=True):
    return Polygon(cr_pts(pts, n, closed)).buffer(0)


def D_(g, tol=.12):
    gs = list(g.geoms) if hasattr(g, 'geoms') else [g]
    return ''.join(polyline(_dec(list(r.coords), tol)[:-1]) + 'Z' for q in gs if q.geom_type == 'Polygon' for r in [q.exterior] + list(q.interiors))


def rura(pts, w0, w1=None, koniec=True, n=10):
    c = cr_pts(pts, n)
    w1 = w0 if w1 is None else w1
    g = vtube(c, lambda s, t: w0 + (w1 - w0) * t, 1.0)[0]
    return g.union(Point(c[-1]).buffer(w1 / 2)) if koniec else g


# ================= KSZTAŁTY (współrzędne wspólne dla obu widoków) =================
WAT = [(-14, 60), (-14, 128), (14, 141), (40, 138), (66, 125), (92, 110), (118, 98), (146, 89), (172, 85), (200, 88), (222, 84), (241, 72), (256, 52), (264, 28), (200, 10), (60, 10)]
ZP = [(197, 90), (198, 112), (199.5, 140)]                                                 # przewód wątrobowy
ZW = [(199.5, 138), (201.2, 154), (200.8, 169), (195.5, 183), (185, 194), (172, 203), (160, 210.5)]   # przewód żółciowy wspólny
GP = [(197, 91), (186, 80), (171, 69), (155, 58)]                                          # gałąź prawa (krótsza)
GL = [(197, 91), (210, 78), (229, 63), (249, 47)]                                           # gałąź lewa (dłuższa)
PP = [(121, 111), (129, 104), (139, 98.5), (151, 96.5), (163, 100), (174, 110), (184, 124), (192, 138), (198, 150)]  # przewód pęcherzykowy
PEC1 = [(130, 101), (121, 101.5), (111, 105), (98, 108.5), (80, 116), (60, 128), (42, 143), (30, 160), (27, 177), (35, 189), (50, 191.5), (66, 185), (82, 173), (97, 157), (109, 142), (116, 129), (122, 120), (129, 113), (134, 107)]
PEC2 = [(130, 101), (121, 101.5), (111, 105), (98, 108.5), (81, 116), (64, 126), (50, 137), (42, 148), (42, 157), (50, 161), (62, 157.5), (78, 148), (94, 137), (107, 127.5), (116, 120.5), (123, 116), (129, 112), (134, 107)]
DX0, DX1 = 97, 165             # dwunastnica: brzegi zewnętrzne
UJ = (133.5, 227.5)               # ujście na brodawce
OSZ = cr_pts([(180, 197.5), (168, 205.5), (155, 213.8), (143.5, 221.5), UJ], 10)
LO = arclen(OSZ)[-1]


def zolc_j(S, d):
    S.path(d, fill='bg')
    S.path(d, fill='hi', fop=.38)
    S.path(d, fill='grn', fop=.34)


def zolc_c(S, d):
    S.path(d, fill='bg')
    S.path(d, fill='grn')
    S.path(d, fill='cc', fop=.2)


def strz(pts, jasna=True, w=3.2, grot=8.5, krotko=None):
    """strzałka płynącej żółci: biała obwódka, rdzeń w kolorze żółci"""
    c = cr_pts(pts, 12)
    A = arclen(c)
    ci = [q for q, a in zip(c, A) if a <= A[-1] - grot * .7]
    a, b = c[-1], ci[-1]
    L_ = math.hypot(a[0] - b[0], a[1] - b[1])
    ux, uy = (a[0] - b[0]) / L_, (a[1] - b[1]) / L_
    nx, ny = -uy, ux
    g = grot * .52
    gr = [(b[0] + nx * g - ux * 1.5, b[1] + ny * g - uy * 1.5), a, (b[0] - nx * g - ux * 1.5, b[1] - ny * g - uy * 1.5), (b[0] + ux * .8, b[1] + uy * .8)]
    ln, gd = polyline(_dec(ci, .1)), polyline(gr) + 'Z'
    if jasna:
        S.path(ln, stroke='grn', sw=w + 2.6)
        S.path(ln, stroke='cc', sw=w + 2.6, sop=.3)
        S.path(gd, fill='grn', stroke='grn', sw=2.6)
        S.path(gd, fill='cc', stroke='cc', sw=2.6, fop=.3, sop=.3)
        S.path(ln, stroke='bg', sw=w)
        S.path(gd, fill='bg')
        S.path(ln, stroke='hi', sw=w, sop=.45)
        S.path(gd, fill='hi', fop=.45)
    else:
        S.path(ln, stroke='bg', sw=w + 2.6)
        S.path(gd, fill='bg', stroke='bg', sw=2.6)
        S.path(ln, stroke='grn', sw=w)
        S.path(gd, fill='grn')
        S.path(ln, stroke='cc', sw=w, sop=.42)
        S.path(gd, fill='cc', fop=.42)


def faldziki(os_, w, n, s0, s1):
    """fałdziki zastawki wężownicowatej: sierpowate, na przemian z przeciwległych ścian, nieco skośne"""
    A = arclen(os_)
    N_ = normals(os_)
    out = []
    for i in range(n):
        s = s0 + (s1 - s0) * i / (n - 1)
        j = min(range(len(A)), key=lambda q: abs(A[q] - s))
        (x, y), (nx, ny) = os_[j], N_[j]
        z = 1 if i % 2 else -1
        ux, uy = ny, -nx
        p = [(x + z * nx * k + ux * q, y + z * ny * k + uy * q) for k, q in ((w / 2 + .8, -1.6), (w * .2, .1), (-w * .12, -.9))]
        out.append(smooth(p))
    return out


def P_(x, y, nazwa, cel, sub=None, anchor='start', k=None, od=None):
    S.label(x, y, nazwa, sub, anchor=anchor)
    if od is None:
        w = szer(nazwa[k or 0], 12.5, 650) * .89
        od = (x + w + 4 if anchor == 'start' else x - w - 4, y + (k or 0) * 15 - 4.2)
    S.leader([od, cel])


def podpisy(otw, tytul, nr):
    S.num(21, 19, nr, 9, 'hi', 12.5)
    S.text(36, 23.8, tytul, 14, 700)
    if not otw:
        S.text(200, 58, 'wątroba', 11.5, 500, 'middle', .85)
        P_(16, 48, ['przewód pęcherzykowy'], (144, 93.4), ['żółć cofa się'], od=(86, 59))
        P_(366, 112, ['przewód wątrobowy'], (203.4, 113), anchor='end')
        P_(366, 152, ['przewód żółciowy', 'wspólny'], (204.4, 163), anchor='end')
        P_(366, 202, ['zwieracz Oddiego'], (161, 217), ['zamknięty'], 'end')
        P_(366, 249, ['dwunastnica'], (164.5, 247), anchor='end')
        P_(14, 208, ['pęcherzyk', 'żółciowy'], (60, 176), ['magazynuje', 'i zagęszcza', '2–4 ×'], od=(58, 197))
    else:
        P_(16, 48, ['żółć pęcherzykowa'], (144, 93.4), ['wypycha ją', 'skurcz pęcherzyka'], od=(108, 72.5))
        P_(366, 100, ['żółć wątrobowa'], (203.4, 113), ['pod ciśnieniem', 'wydzielniczym wątroby'], 'end')
        P_(366, 157, ['przewód żółciowy', 'wspólny'], (204.4, 163), ['niesie obie'], 'end')
        P_(366, 212, ['zwieracz Oddiego'], (167.5, 214.5), ['otwarty'], 'end')
        P_(366, 249, ['brodawka dwunastnicy', 'większa'], (147.5, 235.6), None, 'end')
        P_(14, 208, ['pęcherzyk'], (56, 153), ['spłaszcza się,', 'traci najwyżej', '35–50%', 'zawartości'], od=(46, 197))


def widok(nr, Y0, tytul):
    otw = nr == 2
    S.g('transform="translate(0 %s)"' % f(Y0))
    n_ = lambda s: '%s%d' % (s, nr)
    # ---------- wątroba (zanika u góry i po bokach) ----------
    S.add('<g %s>' % S.clip(n_('ram'), 'M7 1H373V%dH7Z' % (PH - 1)))
    bryla(S, D_(G_(WAT)), n_('wa'), (('musc', .55),), cien='musc', moc=.6, sk=.8, kontur=1.9, rzut=.16, ciemno=.24)
    # galązki w miąższu
    for q in ([(155, 58), (148, 57), (142, 60)], [(155, 58), (150, 49), (149, 41)], [(168, 67), (166, 57), (169, 48)], [(249, 47), (250, 39), (247, 31)], [(232, 60.5), (233, 51), (229, 42)]):
        rurka(S, q, 3.4, 1.8, 'grn', obrys=1.2, swiatlo=.4, op=.62)
    S.rect(6, 0, 300, 62, fill=S.lingrad(n_('wg'), 0, 28, 0, 62, [(0, 'bg', 1), (.25, 'bg', .92), (1, 'bg', 0)], 'userSpaceOnUse'))
    S.rect(4, 28, 43, 134, fill=S.lingrad(n_('wl'), 8, 0, 46, 0, [(0, 'bg', 1), (.4, 'bg', .97), (1, 'bg', 0)], 'userSpaceOnUse'))
    S.eg()
    # ---------- dwunastnica w przekroju czołowym (część zstępująca) ----------
    FY = [181 + 12.4 * i for i in range(7)]
    ks = lambda y: 1.6 * math.sin((y - 160) / 32)
    zew = Polygon([(96 + ks(y) + .9 * math.sin(y / 3.9), y) for y in range(162, 268, 2)] + [(167 + ks(y) + .7 * math.sin(y / 3.9 + 1), y) for y in range(266, 160, -2)])
    wci = lambda y, a: a * max(math.exp(-((y - v) / 2.3) ** 2) for v in FY)
    swi = Polygon([(103.5 + ks(y) + wci(y + 1.5, 4.2), y) for y in np.arange(162, 268, 1)] + [(159.5 + ks(y) - wci(y, 3.6), y) for y in np.arange(267, 161, -1)])
    S.add('<g %s>' % S.clip(n_('dwc'), 'M80 160H186V%dH80Z' % (PH - 4)))
    bryla(S, D_(zew), n_('dw'), (('soft', 1), ('musc', .3)), cien='musc', moc=.45, sk=.4, kontur=1.8, rzut=.16, ciemno=.2)
    uo = uzyj(S, n_('ok'), D_(swi, .1))
    uo(fill='bg')
    uo(fill='musc', fop=.44)
    S.add('<g %s>' % uo.clip)
    for i, y in enumerate(FY):
        k = ks(y)
        q = [(98 + k, y - 1.4), (114 + k, y + 1.8), (131 + k, y + 2.8), (148 + k, y + 1.4), (166 + k, y - 1.6)]
        S.path(smooth([(x, v + 3) for x, v in q]), stroke='cc', sw=3, sop=.16)
        S.path(smooth(q), stroke='musc', sw=5.2, sop=.5)
        S.path(smooth([(x, v - 1.5) for x, v in q]), stroke='bg', sw=1.7, sop=.6)
        S.path(smooth([(x, v + 2.4) for x, v in q]), stroke='cc', sw=.9, sop=.42)
    miekka_linia(S, uo.h, 'cc', 8, 3.2, .3, '1.6 0')
    S.eg()
    uo(stroke='cc', sw=1.2)
    S.eg()
    S.rect(84, 158, 96, 22, fill=S.lingrad(n_('dg'), 0, 163, 0, 178, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
    S.rect(84, 246, 96, 21, fill=S.lingrad(n_('dd'), 0, 265, 0, 250, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
    # ---------- światło dróg żółciowych ----------
    pec = G_(PEC2 if otw else PEC1)
    cyst = rura(PP, 7.6, 7.6, False)
    zw_ = rura(ZW, 11, 10.5)
    glow = unary_union([rura(ZP, 10, 10.8), rura(GP, 9.4, 6.4), rura(GL, 9.4, 6.0)])
    if otw:
        amp = vtube(OSZ, lambda s, t: 10.8 + 1.8 * math.sin(math.pi * min(1, t * 1.15)) - 2.2 * t, .8)[0]
    else:
        amp = vtube(OSZ, lambda s, t: max(.05, 10.6 * (1 - min(1, t / .34)) ** .7), .5)[0]
    sw_ = unary_union([pec, cyst, zw_, glow, amp]).buffer(1.2).buffer(-2.4).buffer(1.2)
    if otw:
        sw_ = sw_.union(amp)
    if otw:
        S.add('<g %s>' % uo.clip)
        miekki(S, G_([(134, 226), (122, 231), (112, 239), (107, 249), (110, 256), (121, 258), (131, 256), (135, 246), (139, 234)]), 'grn', .62, 2.6)
        S.eg()
    # ---------- brodawka większa ----------
    B0 = [(161, 186), (153, 190), (144.5, 198), (137, 209), (131.5, 219.5), (130, 227), (133, 232.5), (141, 235), (151, 238.5), (161, 246)]
    brod = G_(B0 + [(164, 230), (164, 204)], 6)
    bryla(S, D_(brod), n_('br'), (('soft', 1), ('musc', .3)), cien='musc', moc=.4, sk=.4, kontur=0, rzut=.3, ciemno=.18)
    # ścianka przewodów
    sc = sw_.difference(pec.buffer(3)).buffer(2.3)
    sc = sc.difference(LineString([p for p, s in zip(OSZ, arclen(OSZ)) if s > 17] + [(118, 238)]).buffer(11, cap_style=2))
    pw = pec.buffer(2.9)
    for g, nm in ((sc, 'sc'), (pw, 'pw')):
        u = uzyj(S, n_(nm), D_(g))
        cien_rzucony(S, u, 1.8, 2.8, 1.9, .2)
    U_ = unary_union([sc, pw]).buffer(.8).buffer(-.8)
    dU = D_(U_)
    S.path(dU, stroke='cc', sw=3.2)
    S.path(dU, fill='bg')
    S.path(dU, fill='soft')
    S.path(dU, fill='grn', fop=.12)
    # ---------- żółć ----------
    us = uzyj(S, n_('sw'), D_(sw_, .1))
    us(fill='bg')
    us(fill='hi', fop=.38)
    us(fill='grn', fop=.34)
    S.add('<g %s>' % us.clip)
    if not otw:
        g = S.lingrad(n_('gp'), 126, 106, 62, 160, [(0, 'grn', 0), (.25, 'grn', .12), (.7, 'grn', .85), (1, 'grn', 1)], 'userSpaceOnUse')
        g2 = S.lingrad(n_('gq'), 126, 106, 40, 175, [(0, 'cc', 0), (.4, 'cc', .02), (1, 'cc', .24)], 'userSpaceOnUse')
        for k in (g, g2):
            S.path(D_(pec.buffer(1)), fill=k)
    else:
        # ciemna żółć pęcherzykowa: pęcherzyk, przewód pęcherzykowy i lewy strumień w przewodzie wspólnym
        gran = cr_pts([(193.4, 118), (193.9, 130), (196.2, 140), (199.6, 150), (201.2, 161), (199.6, 172), (194.6, 183.6), (185, 194), (172, 203), (160, 210.5), (155, 213.8), (143.5, 221.5), (132, 228.5)], 8)
        lewa = Polygon(gran + [(118, 236), (60, 236), (0, 236), (0, 60), (193.4, 60)]).buffer(0)
        ciem = unary_union([pec, cyst, zw_, amp, sw_.intersection(box(0, 95, 193.4, 240))]).buffer(.8).intersection(lewa)
        ciem = ciem.difference(rura([(197, 80), (198, 112), (198.6, 128)], 9.4, 9.4, False))
        ciem = max(ciem.geoms, key=lambda q: q.area) if hasattr(ciem, 'geoms') else ciem
        dc = D_(ciem.buffer(.6).buffer(-.6))
        S.path(dc, fill='grn')
        S.path(dc, fill='cc', fop=.2)
    # bryła: ciemniejszy brzeg po prawej-dole, światło po lewej-górze
    miekka_linia(S, us.h, 'cc', 5, 2.4, .3, '-1.2 -1.6')
    miekka_linia(S, us.h, 'bg', 4, 2, .5, '1.6 2')
    S.eg()
    if not otw:
        pasmo(S, [(38, 166), (46, 151), (62, 137), (82, 124)], 5, 'bg', .5, 1.6)
    else:
        pasmo(S, [(50, 147), (62, 136), (80, 124)], 3.6, 'bg', .45, 1.2)
    # zastawka wężownicowata i fałd szyjki
    for d in faldziki(resample(cr_pts(PP, 10), .5), 7.6, 8, 9, 72):
        S.path(d, stroke='cc', sw=2.7, sop=.85)
        S.path(d, stroke='bg', sw=1.3)
        S.path(d, stroke='soft', sw=1.3)
    us(stroke='cc', sw=.9, sop=.65)
    # ---------- zwieracz Oddiego: pierścień w przekroju ----------
    N_ = normals(OSZ)
    A_ = arclen(OSZ)
    T0, T1 = 14.5, LO - 4.2
    for z in (-1, 1):
        a, b = [], []
        for (x, y), (nx, ny), s in zip(resample(OSZ, 1), normals(resample(OSZ, 1)), arclen(resample(OSZ, 1))):
            if s < T0 or s > T1:
                continue
            t = (s - T0) / (T1 - T0)
            h = (1 - abs(2 * t - 1) ** 5) ** .5 * (.72 + .28 * t)
            if otw:
                w0 = (10.8 + 1.8 * math.sin(math.pi * min(1, s / LO * 1.15)) - 2.2 * s / LO) / 2 + .9
                w1 = w0 + 6.6 * h
            else:
                w0 = max(.55, 10.6 * max(0, 1 - s / LO / .34) ** .7 / 2 + .55)
                w1 = max(w0 + 1, w0 * .35 + 10 * h)
            a.append((x + z * nx * w0, y + z * ny * w0))
            b.append((x + z * nx * w1, y + z * ny * w1))
        g = Polygon(a + b[::-1]).buffer(0).buffer(-1.1).buffer(1.1)
        nm = n_('zo' + ('a' if z < 0 else 'b'))
        bryla(S, D_(g, .08), nm, (('musc', 1),), cien='art', moc=.6, sk=.3, kontur=1.3, rzut=0, ciemno=.2, swiatlo=.5)
        # pęczki okrężne przecięte w poprzek: kropki
        rnd = random.Random(4 + z)
        K_ = []
        for _ in range(1500):
            x, y = rnd.uniform(g.bounds[0], g.bounds[2]), rnd.uniform(g.bounds[1], g.bounds[3])
            if g.buffer(-1.5).contains(Point(x, y)) and all(math.hypot(x - u, y - v) > 2.7 for u, v in K_):
                K_.append((x, y))
        S.path(''.join('M%s %sh0' % (f(x), f(y)) for x, y in K_), stroke='cc', sw=1.25, sop=.6)
    OR = resample(OSZ, 1)
    if otw:          # tylna połowa pierścienia prześwituje za światłem
        for s in (20, 26, 32, 38, 44):
            (x, y), (nx, ny) = OR[int(s)], normals(OR)[int(s)]
            w0 = 5.6
            S.path('M%s %sQ%s %s %s %s' % (f(x + nx * w0), f(y + ny * w0), f(x + 3), f(y - 2), f(x - nx * w0), f(y - ny * w0)), stroke='musc', sw=1.5, sop=.8)
    else:            # zaciśnięte światło
        S.path(polyline(_dec(OR[17:] + [(132, 228.4)], .08)), stroke='cc', sw=1.6)
    kb = LineString(cr_pts(B0, 8))
    if otw:
        kb = kb.difference(amp.buffer(.2)).difference(LineString([(140, 222), (128, 231)]).buffer(4.6))
    for q in (kb.geoms if hasattr(kb, 'geoms') else [kb]):
        if q.length > 5:
            S.path(polyline(_dec(list(q.coords), .1)), stroke='cc', sw=1.5)
    # ---------- strzałki ----------
    if not otw:
        strz([(198.2, 96), (199.4, 118), (200.2, 140), (198.6, 149.5), (194.4, 147), (189.5, 135.5), (181.5, 122), (172.5, 109.5), (162, 101), (150.5, 97.4), (139, 99.6), (124, 107.5), (108, 118)], True, 3, 9.5)
    else:
        strz([(198.4, 97), (199.6, 118), (200.6, 141)], True, 3, 9)
        strz([(62, 146), (84, 134), (108, 118), (124, 108), (138, 99.6), (150.5, 97.2), (162.5, 101), (173, 110.5), (182, 123.5), (190.5, 139)], False, 3, 9)
        strz([(170, 201.3), (157, 209.6), (143, 219), (128.5, 227.5), (117, 238), (112, 251)], False, 2, 7.5)
        strz([(174, 205), (161, 213.3), (147, 222.5), (135.5, 231), (129, 240.5), (127.5, 252)], True, 1.7, 7)
        # poprzedni zarys pęcherzyka i skurcz
        st = G_(PEC1).buffer(2.9).exterior.difference(G_(PEC2).buffer(7))
        st = max(st.geoms, key=lambda q: q.length) if hasattr(st, 'geoms') else st
        S.path(polyline(_dec(list(st.coords), .15)), stroke='cc', sw=1.3, sop=.6, dash='4 3.6')
        for (x, y), (nx, ny) in (((57, 161), (.2, .98)), ((78, 150.5), (.5, .87)), ((97, 137), (.62, .78))):
            a, b = (x + nx * 17, y + ny * 17), (x + nx * 7.2, y + ny * 7.2)
            S.path('M%s %sL%s %s' % (f(a[0]), f(a[1]), f(b[0]), f(b[1])), stroke='cc', sw=2)
            S.path(polyline([(b[0] - ny * 3.6, b[1] + nx * 3.6), (x + nx * 2.6, y + ny * 2.6), (b[0] + ny * 3.6, b[1] - nx * 3.6)]) + 'Z', fill='cc')
    if NAP:
        podpisy(otw, tytul, nr)
    return S.eg


for nr, Y0, tt in ((1, 4, 'Między posiłkami'), (2, 4 + PH + GAP, 'Podczas trawienia')):
    widok(nr, Y0, tt)()
    S.rect(6, Y0, 368, PH, 13, stroke='cc', sw=1.3, sop=.28)
if NAP:
    yl = 2 * PH + GAP + 26
    for x, ja, a, b in ((14, True, 'żółć wątrobowa', 'rzadka, jasna'), (194, False, 'żółć pęcherzykowa', 'zagęszczona, ciemna')):
        d = 'M%s %sh26a8 8 0 0 1 0 16h-26a8 8 0 0 1 0 -16Z' % (x + 9, yl - 8)
        (zolc_j if ja else zolc_c)(S, d)
        S.path(d, stroke='cc', sw=1.5)
        strz([(x + 7, yl), (x + 20, yl), (x + 35, yl)], ja, 2.6, 8)
        S.label(x + 53, yl - 1.5, a, b)
zapis(S, FINAL)
