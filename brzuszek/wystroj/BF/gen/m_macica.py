from wyc import *

def fibres(p, n, L, W, a0=0, a1=None, bend=0, kind=almond):
    """włókna: migdałowe szczeliny ułożone wzdłuż linii"""
    return rowof(p, n, lambda i, t: AF.translate(kind(L, W), -L / 2, 0), 0, 0, a0, a1, inc=False)

def sector(x, y, a, b, R=400):
    P = [(x, y)] + [(x + R * math.cos((a + (b - a) * i / 8) * D), y + R * math.sin((a + (b - a) * i / 8) * D)) for i in range(9)]
    return Polygon(P)

def macica(id='macica'):
    """macica z jajowodami i jajnikami, przekrój czołowy; szyjka z fałdami pierzastymi (arbor vitae), pochwa z marszczkami"""
    P = Piece(id, symm=True, tol=.2)
    ut = sym('0,-74 28,-73 52,-65 67,-50 65,-27 55,-3 43,19 32,37 27,49 28,61 34,75 37,91 32,105 19,113 7,113.5 0,111')
    tc = curve('58,-50 82,-57 110,-74 140,-87 170,-83 190,-62 194,-38'); tw = lambda t: 9.5 if t < .28 else 9.5 + 13 * ((t - .28) / .72) ** 1.25
    tube = ribbon(tc, tw, cap=False)
    ov = AF.rotate(shape('-31,2 -20,-14 2,-18 22,-13 32,1 22,14 0,18 -21,14'), -10, origin=(0, 0)); ov = AF.translate(ov, 138, -22)
    wing = shape('30,54! 46,-6 58,-46! 84,-56 112,-74 140,-86 170,-82 189,-62 194,-40! 184,-14 160,12 124,32 84,44 52,48').buffer(0)
    lig = ribbon(curve('56,-22 84,-20 112,-15'), lambda t: 7.5 - 1.5 * math.sin(PI * t))
    # strzępki
    fx, fy, fa = 193.5, -40, 108; fim, fsl = [], []
    for i, (da, L) in enumerate(((-86, 20), (-62, 25), (-40, 28), (-19, 30), (2, 31), (23, 32), (46, 35), (70, 31))):
        a = fa + da; q = T(leaf(L, 9.4, .62), fx - 2 * math.cos(fa * D), fy - 2 * math.sin(fa * D), a); fim.append(q)
        fsl.append(T(drop(L * .5, 2.3, 1), fx + L * .30 * math.cos(a * D), fy + L * .30 * math.sin(a * D), a))
    fim = U(fim, circ(fx, fy - 2, 11.5))
    vo = shape('30,86! 43,84 50,98 48,126 43,152 45,176! 20,179 0,180 -20,179 -45,176! -43,152 -48,126 -50,98 -43,84 -30,86! -34,100 -20,112 0,113 20,112 34,100')
    vag = sym('0,113 19,112.5 32,104 37,88! 45,84 51,98 49,126 44,152 46,176! 24,179.5 0,181')
    sil = U(ut, both(tube, wing, fim, ov), vag)
    P.add(1, slace(soft(sil, 1.2).buffer(4), 10.8, 6.1, 1.4, 1.5))
    # skrzydło: więzadło szerokie macicy jak koronka – wachlarz kropel rozchodzących się od cieśni
    W = U(wing).difference(ut.buffer(-3)); core = W.buffer(-4.2).difference(U(ut.buffer(5.2), tube.buffer(3.2), ov.buffer(4.8), lig.buffer(3.2)))
    cells = []; F = (14, 82)
    A = [-71, -61, -51.5, -43, -35.5, -28.5, -22, -16]
    up = core.intersection(shape('40,-60 60,-24 112,-18 120,-40 170,-44 200,-60 200,-120 40,-120', 2)); lo = core.difference(shape('20,-200! 40,-22! 112,-14! 124,4! 160,-4! 196,-40! 240,-200!'))
    for i, (a, b) in enumerate(zip(A, A[1:])):
        m_ = (a + b) / 2; w = (b - a) * D; r1 = ray(lo.buffer(-1), *F, m_, 260)
        if r1 < 40: continue
        # ile wolnego miejsca w tym promieniu (od jajnika/więzadła do brzegu)
        l = LineString([F, (F[0] + 260 * math.cos(m_ * D), F[1] + 260 * math.sin(m_ * D))]).intersection(lo)
        l = max(l.geoms, key=lambda q: q.length) if hasattr(l, 'geoms') else l
        if l.is_empty: continue
        r0 = min(math.hypot(x - F[0], y - F[1]) for x, y in l.coords) + 1.5; r1 = max(math.hypot(x - F[0], y - F[1]) for x, y in l.coords) - 1.5
        if r1 - r0 < 9: continue
        cells.append(T(drop(r1 - r0, min(w * r1 - 4.2, 13.5), 1.0), F[0] + r0 * math.cos(m_ * D), F[1] + r0 * math.sin(m_ * D), m_).intersection(core))
    # górne pole: krople między jajowodem a jajnikiem
    tpp = Path(tc)
    for u, L, w in ((.275, 9, 5.2), (.36, 15.5, 6), (.45, 21.5, 6.4), (.545, 24, 6.6), (.64, 22.5, 6.6), (.735, 17, 6.2), (.825, 10, 5.4)):
        x, y, a = tpp.at(tpp.L * u); k = tw(u) / 2 + 4.8; b = a + 90 + (u - .56) * 6
        q = T(drop0(L, w, .95), x + k * math.cos(b * D), y + k * math.sin(b * D), b).intersection(core.buffer(-.2)); cells.append(q)
    P.add(4, both(cut(W, *[soft(c, .5) for c in cells])), soft=.2)
    P.add(3, both(cut(lig, *[circ(x, y, 1.3) for x, y in ((73, -21.2), (83, -20.2), (93, -18.6))])), soft=.2)
    # jajowód (pod macicą: część śródścienna chowa się w ścianie)
    tp = Path(tc); wav = []
    for i in range(12):
        t = .16 + .78 * i / 11; x, y, a = tp.at(tp.L * t); w = tw(t); wav.append(T(AF.translate(almond(8.6, 1.6 + w * .13), -4.3, 0), x, y, a + (24 if i % 2 else -24)))
    P.add(3, both(cut(tube, *wav)), soft=.15)
    # pochwa: jasne wnętrze z marszczkami w jodełkę, ściana i ząbkowany brzeg cięcia
    vin = sym('0,96 24,98 37,92 43,108 40,130 37,152 38,177.5! 19,180 0,181')
    z = vag.intersection(box(-90, 60, 90, 176)); zz = [T(tri(5.2, 8.2), x, 175.6, 90) for x in np.arange(4, 48, 8)]
    P.add(3, U(z, both(*zz)).intersection(box(-46, 60, 46, 190)), soft=.3)
    rug = []
    for i in range(6):
        y = 126.5 + i * 8.8; L = 27.5 - i * .5
        rug.append(T(drop(L, 4.1, .9), 3.6, y + 5.2, -11)); 
    P.add(4, cut(vin.intersection(box(-60, 80, 60, 176.5)), both(*rug), *[circ(0, 128 + i * 8.8, 1.3) for i in range(6)]), soft=.2)
    # mięsień macicy
    s1, s2, s3 = [ring(ut.buffer(-d)) for d in (6.4, 13.2, 20)]
    def part(p, y1, n, L, w, k=0):
        """włókna tylko powyżej y1, symetrycznie od osi"""
        u = 0; 
        while p.xy(u)[1] < y1 and u < p.L / 2: u += 1
        return [g for i in range(n) for g in [T(AF.translate(almond(L, w), -L / 2, 0), *p.at(u * (i + .5 * k) / (n - .5 + .5 * k)))]]
    M = part(s1, 34, 9, 13.5, 3.0) + part(s2, 22, 7, 13.5, 3.2, 1) + part(s3, 4, 4, 13, 3.0)
    en = sym('0,-41 20,-44 43,-48.5! 33,-24 19,4 10,28 8,46 0,50'); en = spinked(en, 5.6, 4.2)
    body = cut(ut, both(*M), en.buffer(1.6))
    P.add(2, body, soft=.2)
    # szyjka: jaśniejszy papier
    cx = ut.intersection(box(-60, 49, 60, 120)); cx = cut(cx.buffer(-3.2), sym('0,40 5,50 12,66 12,88 5,104 0,112!').buffer(.6))
    P.add(3, cut(cx, both(*[T(almond(11, 2.8), x, y, a) for x, y, a in ((19.6, 58, 74), (24.2, 72.5, 82), (25.4, 87, 97))])), soft=.2)
    # błona śluzowa: różowy papier z ząbkami gruczołów, jama w kształcie trójkąta
    cav = sym('0,-28 14,-31.5 30,-40! 21,-19 9.5,6 3.6,30 2.6,46 0,49')
    gl = [T(nick(4.6, 2.0), *(lambda q: (q[0], q[1], q[2] - 90))(ring(cav).at(ring(cav).L * (i + .5) / 34))) for i in range(34)]
    P.add(5, cut(en, cav, *[g for g in gl if abs(g.centroid.x) > 5 or g.centroid.y < 0]), soft=.15)
    can = sym('0,46 4,51 10.4,67 10.4,87 4.2,103 0,110!')
    tree = [T(drop0(9.4 - abs(i - 2) * 1.1, 3.3, 1.2), 1.5, 97 - i * 9.4, -42) for i in range(5)]
    P.add(5, cut(can, both(*tree), ribbon([(0, 103), (0, 56)], lambda t: 1.9 - .9 * t)), soft=.12)
    P.add(5, both(cut(fim, *fsl, circ(fx, fy - 1.6, 4.4))), soft=.15)
    P.add(1, both(circ(fx, fy - 1.6, 4.2)), soft=0, f='n')
    # jajnik: biały papier, pęcherzyki na obwodzie, pęcherzyk dojrzały, ciałko żółte
    ox = lambda x, y: (138 + x * math.cos(-10 * D) - y * math.sin(-10 * D), -22 + x * math.sin(-10 * D) + y * math.cos(-10 * D))
    op = ring(ov.buffer(-4.4), (138, -36)); fo = []
    for i in range(19):
        x, y, a = op.at(op.L * (i + .5) / 19); r = (1.25, 1.7, 1.35, 1.9)[i % 4]
        if math.hypot(x - ox(15, 2)[0], y - ox(15, 2)[1]) < 11.5: continue
        fo.append(circ(x, y, r))
    P.add(6, both(cut(ov, *fo)), soft=.1)
    lut = U(*around(9, lambda i: ell(5.2, 0, 3.4, 2.4), 0, -90, *ox(-13.5, 0)), circ(*ox(-13.5, 0), 4.6))
    P.add(5, both(cut(circ(*ox(15, 2), 9.2, 14), circ(ox(15, 2)[0] - .6, ox(15, 2)[1] + 1, 5.6)), cut(lut, circ(*ox(-13.5, 0), 1.9)), circ(*ox(1.4, -1), 3.4), circ(*ox(0.5, 8.2), 2.2)), soft=.1)
    P.add(2, both(circ(ox(15, 2)[0] - .4, ox(15, 2)[1] - 2.3, 2.5), circ(*ox(1.4, -1), 1.3)), soft=0)
    return P


def pieces():
    return [macica()]
