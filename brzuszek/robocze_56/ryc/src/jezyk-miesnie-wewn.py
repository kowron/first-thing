from _K5_wspolne import *
BRYLA = '--bryla' in sys.argv
if BRYLA: sys.argv.remove('--bryla')
S = Svg('jezyk-miesnie-wewn', 590, 'Przekrój czołowy trzonu języka: cztery mięśnie wewnętrzne, rozcięgno i przegroda języka')
OX, SY = 190, 1.1
STR = (-1, 1)
yy = lambda y: 80 + (y - 80) * SY


def T(pts, s=1):
    return [(OX + s * x, y if y < 80 else 80 + (y - 80) * SY) for x, y in pts]


def G(pts, s=1, n=8):
    return Polygon(cr_pts(T(pts, s), n, True)).buffer(0)


def LR(pts):
    """od linii pośrodkowej na prawo -> cały łuk od lewej do prawej"""
    return [(-x, y) for x, y in pts[::-1] if x > .01] + pts


# ------------------------------------------------------------------ obrys trzonu i dna
GRZB = [(0, 87.2), (5, 85), (13, 82), (28, 80.4), (52, 81), (82, 86.6), (110, 98.5), (131, 117), (143, 140), (146.5, 163)]
SPOD = [(146.5, 163), (144.5, 184), (136, 203), (122, 216), (107, 225), (97, 235), (94.5, 246), (101, 255), (114, 259), (130, 257.5)]
gr = cr_pts(T(LR(GRZB)), 10)
sp = {s: cr_pts(T(SPOD, s), 10) for s in STR}
Y1 = 80 + 224 * SY
trzon = Polygon(gr + sp[1] + T([(128, 304), (-128, 304)]) + sp[-1][::-1]).buffer(0)
okno_j = Polygon(gr + cr_pts(T(SPOD[:7], 1), 10) + T([(94, 248), (-94, 248)]) + cr_pts(T(SPOD[:7], -1), 10)[::-1]).buffer(0)     # sam język, bez dna
# brzeg grzbietu z brodawkami
q = resample(gr, 1.25)
N = normals(q)
rnd = random.Random(4)
br, i = [], 0
while i < len(q) - 4:
    t = abs(q[i][0] - OX) / 146
    h = rnd.uniform(2.3, 3.6) * (1 if t < .82 else max(.05, (1 - t) / .18))
    for k, a in ((0, -.3), (1, .82), (2, 1), (3, .8)):
        p, n = q[i + k], N[i + k]
        br.append((p[0] + n[0] * a * h * -1, p[1] + n[1] * a * h * -1))
    i += 4
br = [gr[0]] + br + [gr[-1]]
d_br = smooth(br)
obrys_pol = Polygon(br + sp[1] + T([(128, 304), (-128, 304)]) + sp[-1][::-1]).buffer(0)
# warstwy pod grzbietem
def odsun(d):
    return offset_poly(resample(gr, 2), d)


sl_w = trzon.buffer(-8.5)                         # pod błoną śluzową grzbietu
apo_z, apo_w = okno_j.buffer(-8.5), okno_j.buffer(-12)
KON = 158                                          # rozcięgno i podłużny górny sięgają do brzegów języka
gora = Polygon(T([(-160, 60), (160, 60), (160, KON), (-160, KON)]))
apo = apo_z.difference(apo_w).intersection(gora)
wn = Polygon(cr_pts(T(LR([(x, y) for x, y in GRZB])), 10) + cr_pts(T(SPOD[:7], 1), 10) + T([(90, 248), (-90, 248)]) + cr_pts(T(SPOD[:7], -1), 10)[::-1]).buffer(0)
wn = wn.buffer(-5).difference(okno_j.difference(apo_w).intersection(Polygon(T([(-160, 60), (160, 60), (160, 180), (136, 214), (-136, 214), (-160, 180)]))))
dolna = okno_j.difference(okno_j.buffer(-5))
# podłużny górny: ciągła warstwa od brzegu do brzegu, pośrodku grubsza
def pas_gorny():
    c = resample(offset_poly(resample(gr, 2), 0), 2)
    ax = [p for p in cr_pts(T(LR([(0, 112), (30, 104.5), (56, 105.5), (84, 111.5), (106, 122), (121, 137), (128.5, 154), (128, 170), (123, 178)])), 10)]
    return vtube(ax, lambda s, t: 21 * min(1, (math.sin(math.pi * min(max(t, .001), .999)) * 2.6) ** .7) + 1.5, 2)[0]


PG = pas_gorny().union(apo_w.difference(apo_w.buffer(-10)).intersection(Polygon(T([(-160, 60), (160, 60), (160, 146), (-160, 146)])))).intersection(wn).buffer(1.5).buffer(-1.5)

# ================================================================== rysunek
d_ob = smooth(br) + 'L' + smooth(sp[1])[1:] + 'L%s %sL%s %sL' % (f1(OX + 128), Y1, f1(OX - 128), Y1) + smooth(sp[-1][::-1])[1:] + 'Z'
u = uzyj(S, 'ob', d_ob)
wyg = S.lingrad('wx', OX - 130, 0, OX + 130, 0, [(.06, 'soft', 0), (.16, 'soft', 1), (.84, 'soft', 1), (.94, 'soft', 0)], 'userSpaceOnUse')
# cień pod językiem
S.add('<g transform="translate(2.4 4)">'); S.path(D(okno_j.buffer(1.5), .3), fill='cc', fop=.07); S.path(D(okno_j.buffer(-.5), .3), fill='cc', fop=.1); S.eg()
S.path(D(okno_j, .15), fill='bg')
u(fill=wyg)
# błona śluzowa
u(fill=S.lingrad('wm', OX - 130, 0, OX + 130, 0, [(.06, 'musc', 0), (.16, 'musc', .4), (.84, 'musc', .4), (.94, 'musc', 0)], 'userSpaceOnUse'))
S.path(D(okno_j, .15), fill='musc', fop=.14)
# dno: tkanka pod błoną śluzową
dno = trzon.difference(okno_j).buffer(-5)
g_dno = [(0, 'soft3', 0), (.12, 'soft3', 0), (.24, 'soft3', .85), (.76, 'soft3', .85), (.88, 'soft3', 0), (1, 'soft3', 0)]
pod = Polygon(T([(-90, 226), (90, 226), (91, 250), (100, 260), (114, 264), (130, 262.5), (130, 304), (-130, 304), (-130, 262.5), (-114, 264), (-100, 260), (-91, 250)]))
S.path(D(pod), fill=S.lingrad('wb', OX - 130, 0, OX + 130, 0, [(.03, 'bg', 0), (.13, 'bg', 1), (.87, 'bg', 1), (.97, 'bg', 0)], 'userSpaceOnUse'))
S.path(D(pod), fill=S.lingrad('wd', OX - 130, 0, OX + 130, 0, g_dno, 'userSpaceOnUse'))
# wnętrze: luźna tkanka łączna i mięśnie
uw = uzyj(S, 'wn', D(wn, .15))
uw(fill='bg'); uw(fill='soft', fop=.9); uw(fill='musc', fop=.12)
S.add('<g %s>' % uw.clip)
miekka_linia(S, d_br, 'musc', 26, 6, .3, '0 6')
yy = lambda y: 80 + (y - 80) * SY
S.rect(80, yy(214), 220, 60, fill=S.lingrad('prz', 0, yy(214), 0, yy(240), [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse'))
S.rect(80, yy(214), 220, 60, fill=S.lingrad('pr2', 0, yy(214), 0, yy(240), [(0, 'soft3', 0), (1, 'soft3', .85)], 'userSpaceOnUse'))
S.eg()
S.add('<g>')
# ---------------------------------------------------------------- bródkowo-językowy (zewnętrzny): dwa blade wachlarze
for i, s in enumerate(STR):
    gg = G([(4, 300), (3, 250), (3, 200), (3.4, 160), (4, 138), (14, 126), (30, 123), (46, 125), (54, 131), (46, 158), (36, 190), (30, 220), (32, 250), (42, 280), (50, 304), (26, 304)], s)
    S.path(D(gg, .2), fill=S.lingrad('gb%d' % i, 0, yy(124), 0, yy(160), [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse')); S.path(D(gg, .2), fill=S.lingrad('gg%d' % i, 0, yy(124), 0, yy(165), [(0, 'soft4', 0), (1, 'soft4', .8)], 'userSpaceOnUse')); S.path(D(gg, .2), fill='musc', fop=.1)
    dd = ''
    for j in range(8):
        t = (j + .5) / 8
        dd += smooth(T([(4 + 44 * t, 303), (3.5 + 33 * t, 262), (3.5 + 26 * t, 222), (4 + 31 * t, 185), (4.5 + 40 * t, 152), (5 + 49 * t, 134 - 6 * t)], s))
    S.path(dd, stroke='musc', sw=2.6, sop=.4)
    S.path(dd, stroke='cc', sw=.8, sop=.22)
# ---------------------------------------------------------------- podłużny górny – podkład
S.path(D(PG, .2), fill='bg'); S.path(D(PG, .2), fill='art', fop=.26)


# ---------------------------------------------------------------- poprzeczny i pionowy: pęczki przeplatane
def pecz(pts, w, seed):
    """pęczek: oś z punktów kontrolnych, szerokość lekko zmienna, końce zwężone"""
    r_ = random.Random(seed)
    k, fz = r_.uniform(.1, .22), r_.uniform(0, 6)
    c = cr_pts(pts, 9)
    pol, l, r, _, _ = vtube(c, lambda s, t: w * min(1, (t + .12) * 4, (1.03 - t) * 4.5) * (1 + k * math.sin(fz + t * 9)), 3)
    return pol, LineString(c), l, r


POP, PIO = [], []
YS = [139, 147.5, 156, 164.5, 173, 181.5, 190, 198.5, 207, 215.5, 224]
CEL = [(42, 105), (70, 103), (96, 109), (118, 121), (132, 139), (138, 157), (139, 176), (132, 196), (119, 210), (106, 221), (95, 233)]
for s in STR:
    for j, (y0, (xe, ye)) in enumerate(zip(YS, CEL)):
        m1 = (xe * .3, y0 + (ye - y0) * .06)
        m2 = (xe * .66, y0 + (ye - y0) * .42)
        POP.append((s, j) + pecz(T([(2.2, y0), m1, m2, (xe, ye)], s), 5.4 if j not in (0, 10) else 4.2, 30 + j + (50 if s > 0 else 0)))
    XT = [(44, 46, 45, 206), (59, 61, 58, 206), (73, 77, 75, 208), (86, 91, 89, 226), (97.5, 103, 101, 234), (107.5, 113.5, 111, 228), (116, 120.6, 117.6, 223), (123.4, 127.4, 124.4, 218), (129.6, 132.4, 130.4, 206)]
    for i, (a, b, c, ye) in enumerate(XT):
        PIO.append((s, i) + pecz(T([(a, 84), (b, 126), (b + (1 if i > 3 else (-1.4 if i % 2 else 1)), 166), (c, ye)], s), 3.4 + (.7 if i > 3 else 0), 90 + i + (50 if s > 0 else 0)))


def linie(L_, pol):
    d = ''
    for l in L_:
        g = LineString(l).intersection(pol)
        for e in (g.geoms if hasattr(g, 'geoms') else [g]):
            if e.geom_type == 'LineString' and e.length > 1:
                c = list(e.coords)
                d += polyline(c[::2] + ([c[-1]] if len(c) % 2 == 0 else [])).replace(' L', 'L')
    return d


def rysuj(Z, kol, op, zakres, ciemn=.0):
    F_ = ''.join(D(q[2].intersection(zakres), .15) for q in Z)
    E_ = ''.join(linie((q[4], q[5]), zakres) for q in Z)
    H_ = ''.join(linie((offset_poly(list(q[3].coords), .5),), zakres) for q in Z)
    if op < 1:
        S.path(F_, fill='bg')
    S.path(F_, fill=kol, fop=op if op < 1 else None)
    S.path(H_, stroke='bg', sw=1.1, sop=.4)
    S.path(E_, stroke='cc', sw=.75, sop=.62)


zak = wn.difference(PG)
zak_pop = wn
rysuj(POP, 'musc', 1, zak_pop)
rysuj(PIO, 'mix', .8, wn)
# przeplot: co drugie skrzyżowanie poprzeczny wraca na wierzch
F_, E_, H_ = '', '', ''
for q in POP:
    for z in PIO:
        if q[0] == z[0] and (q[1] + z[1]) % 2 == 0:
            lat = q[2].intersection(z[2].buffer(1.3)).intersection(zak)
            if lat.is_empty or lat.area < 4:
                continue
            F_ += D(lat, .15)
            E_ += linie((q[4], q[5]), z[2].buffer(1.3).intersection(zak))
            H_ += linie((offset_poly(list(q[3].coords), .5),), z[2].buffer(1.3).intersection(zak))
S.path(F_, fill='musc'); S.path(H_, stroke='bg', sw=1.1, sop=.4); S.path(E_, stroke='cc', sw=.75, sop=.62)
# podłużny górny: przekroje włókien między pęczkami pionowego
wol = PG.buffer(-1.6).difference(unary_union([z[2].buffer(1.5) for z in PIO]))
kropki(S, wol.intersection(Polygon(T([(-108, 60), (108, 60), (108, 190), (-108, 190)]))), 290, 1.55, 'art', .95, 8, odst=4.3)
for s in STR:          # przy brzegach warstwa jest cienka – drobniejsze przekroje, żeby było widać, że tam dochodzi
    kropki(S, PG.buffer(-1).intersection(Polygon(T([(108, 90), (150, 90), (150, 190), (108, 190)], s))).difference(unary_union([z[2].buffer(.9) for z in PIO] + [Point(a_, b_).buffer(4) for a_, b_ in []])), 34, 1.2, 'art', .95, 60 + s, odst=3.9)
S.path(D(PG, .2), stroke='art', sw=.9, sop=.45)
# ---------------------------------------------------------------- przegroda
pg = Polygon(T([(-.9, 134)] + [(-1.9, 146), (-2.1, 190), (-1.7, 225), (-.5, 246), (.5, 246), (1.7, 225), (2.1, 190), (1.9, 146), (.9, 134)])).buffer(.4)
S.path(D(pg), fill='bg', stroke='cc', sw=2.4, sop=.12)
S.path(D(pg), fill='bone', stroke='cc', sw=1, sop=.85)
# ---------------------------------------------------------------- podłużny dolny, tętnica głęboka, rylcowo-językowy
for i, s in enumerate(STR):
    g = G([(40, 219), (45, 211.5), (57, 207.5), (72, 207), (86, 209.5), (91, 215), (86, 221.5), (73, 225.5), (58, 227.5), (45, 226)], s)
    ug = uzyj(S, 'pd%d' % i, D(g, .15))
    ug('transform="translate(1.2 2)"', fill='cc', fop=.16)
    ug(fill='bg'); ug(fill='art', fop=.24)
    kropki(S, g.buffer(-2), 60, 1.55, 'art', .95, 18 + i, odst=4.4)
    ug(stroke='cc', sw=1.2, sop=.85)
    # tętnica głęboka języka – w rowku między podłużnym dolnym a bródkowo-językowym
    przekroj_naczynia(S, *T([(36, 231)], s)[0], 4.9)
    # rylcowo-językowy – blady przekrój przy samym brzegu
    g = G([(132.5, 169), (137, 173), (138, 182), (134.6, 193), (128, 200), (123.6, 197.5), (124.4, 187), (128, 176)], s)
    ur = uzyj(S, 'rj%d' % i, D(g, .15))
    ur(fill='bg'); ur(fill='soft4', fop=.7); ur(fill='musc', fop=.14)
    kropki(S, g.buffer(-1.6), 26, 1.35, 'musc', .75, 28 + i, odst=4)
    ur(stroke='cc', sw=1.2, sop=.8)
S.eg()
# ---------------------------------------------------------------- rozcięgno: jasna, zbita blaszka
S.path(D(apo, .12), fill='bg'); S.path(D(apo, .12), fill='bone', stroke='cc', sw=.9, sop=.85)
# granica błony śluzowej na spodzie języka
S.add('<g %s>' % u.clip)
miekka_linia(S, d_br, 'musc', 5, 2, .5)
S.eg()
S.path(linie((list(okno_j.buffer(-5).exterior.coords),), okno_j.intersection(unary_union([Polygon(T([(60, 160), (150, 160), (150, 243), (84, 243), (84, 232), (60, 232)], q_)) for q_ in STR]))), stroke='cc', sw=.8, sop=.4)
# kontur: grzbiet z brodawkami i spód; dno gaśnie
S.path(d_br, stroke='cc', sw=1.3)
S.path(smooth(cr_pts(T(SPOD[:7], 1), 6)[::3]), stroke='cc', sw=1.8)
S.path(smooth(cr_pts(T(SPOD[:7], -1), 6)[::3]), stroke='cc', sw=1.8)
for s in STR:
    gk = S.lingrad('gk%d' % s, OX + s * 90, 0, OX + s * 120, 0, [(0, 'cc', 1), (1, 'cc', 0)], 'userSpaceOnUse')
    S.path(smooth(cr_pts(T(SPOD[6:], s), 6)[::3]), stroke=gk, sw=1.6)
P3.wygas(S, 'wdol', OX - 134, yy(266), 268, 50, 0, yy(268), 0, yy(303), 0, 1, 0, 1)


def na_gr(x, d):
    """punkt pod grzbietem: na szerokości x (od osi), d jednostek w głąb od powierzchni"""
    g = resample(gr, 1)
    i = min(range(len(g)), key=lambda k: abs(g[k][0] - OX - x))
    n = normals(g)[i]
    s_ = 1 if n[1] > 0 else -1
    return (g[i][0] + n[0] * d * s_, g[i][1] + n[1] * d * s_)


if not BRYLA:
    p = lambda x, y: T([(x, y)])[0]
    S.text(190, 15, 'przekrój czołowy trzonu języka, widok od przodu', 11.5, 500, 'middle', .85)
    S.text(10, 33, '← prawa', 11.5, 500, op=.8)
    S.text(370, 33, 'lewa →', 11.5, 500, 'end', .8)
    S.label(8, 55, 'błona śluzowa'); S.leader([(62, 59.5), na_gr(-104, 3.8)])
    S.label(190, 55, 'bruzda pośrodkowa', anchor='middle'); S.leader([(190, 59.5), p(0, 86.4)])
    S.label(372, 55, 'rozcięgno języka', anchor='end'); S.leader([(316, 59.5), na_gr(96, 10.2)])
    S.label(8, 266, 'brzeg boczny'); S.leader([(34, 255), p(-146.2, 170)])
    S.label(372, 250, ['mięsień', 'rylcowo-', 'językowy'], 'zewnętrzny', anchor='end'); S.leader([(340, 239), p(131, 186)])
    S.label(8, 344, ['tętnica głęboka', 'języka']); S.leader([(64, 333), p(-36, 231)])
    S.label(184, 344, ['przegroda', 'języka'], anchor='middle'); S.leader([(188, 333), p(0, 239)])
    S.label(372, 344, ['mięsień bródkowo-', 'językowy'], 'zewnętrzny', anchor='end'); S.leader([(286, 333), p(31, 268)])
    for x, y, n in ((-24, 107, 1), (-66, 217.4, 2), (-27, 172, 3), (-102, 150, 4)):
        X, Y = p(x, y)
        S.num(X, Y, n, r=8, fill='hi')
    # ------------------------------------------------------------ legenda
    S.path('M14 386h352', stroke='cc', sw=1, sop=.25)
    S.text(14, 406, 'Mięśnie wewnętrzne', 14, 700)
    S.text(141, 406, '– zmieniają kształt języka', 11.5, 500, op=.85)

    def probka(x, y, rodz):
        S.rect(x, y, 27, 16, 4, fill='bg'); S.rect(x, y, 27, 16, 4, fill='art' if rodz in (1, 2) else 'soft', fop=.24 if rodz in (1, 2) else .9)
        if rodz in (1, 2):
            S.path(''.join('M%s %sh0' % (f1(x + 4.2 + i * 4.7 + (2.2 if j % 2 else 0)), f1(y + 3.9 + j * 4.1)) for j in range(3) for i in range(5 if j % 2 == 0 else 4)), stroke='art', sw=2.7)
        else:
            for i in range(3):
                d = 'M%s %sh21' % (f1(x + 3), f1(y + 3.7 + i * 4.3)) if rodz == 3 else 'M%s %sv10' % (f1(x + 7.5 + i * 6), f1(y + 3))
                S.path(d, stroke='cc', sw=3.4, sop=.6); S.path(d, stroke='bg', sw=2.3); S.path(d, stroke='musc' if rodz == 3 else 'mix', sw=2.3)
        S.rect(x, y, 27, 16, 4, stroke='cc', sw=1, sop=.6)

    for (n, x, y, nm, a_, b_) in ((1, 14, 428, 'podłużny górny', 'nieparzysty', ['skraca język']), (2, 200, 428, 'podłużny dolny', 'jedyny parzysty', ['skraca język']),
                                  (3, 14, 480, 'poprzeczny', 'główna masa', ['zaostrza wierzchołek,', 'pogrubia i zwęża język']), (4, 200, 480, 'pionowy', 'najsilniejszy na brzegach', ['spłaszcza, poszerza', 'i nieco wydłuża język'])):
        S.num(x + 8, y - 4.4, n, r=8, fill='hi')
        probka(x + 21, y - 12.5, n)
        S.text(x + 54, y, [(nm, 12.5, 650)], 12.5, 650)
        S.text(x + 54, y + 14, a_, 11.5, 500, op=.8)
        S.text(x + 54, y + 28, b_, 11.5, 650, fill='art', lh=13.8)
    # ------------------------------------------------------------ współdziałanie: język z boku
    S.path('M14 534h352', stroke='cc', sw=1, sop=.25)

    def bok(x, y, dl, gr_, wierzch=0):
        """sylwetka języka z boku, wierzchołek po lewej; nasada (x, y) stała"""
        return [(x - dl, y + 1 - wierzch), (x - dl * .92, y - gr_ * .34), (x - dl * .7, y - gr_ * .72), (x - dl * .4, y - gr_), (x - dl * .12, y - gr_ * .82), (x, y - gr_ * .2), (x - 1, y + 7), (x - dl * .22, y + 9), (x - dl * .6, y + 6.4), (x - dl * .9, y + 4.4)]
    ma = S.marker('gr', 'art', .95)
    for i, (x, dl, g_, t1, t2) in enumerate(((100, 50, 24, '1 + 2', 'skracają język'), (277, 86, 11.5, '3 + 4', 'wydłużają język'))):
        spocz = smooth(bok(x, 570, 68, 17), True)
        d = smooth(bok(x, 570, dl, g_), True)
        S.path(d, fill='cc', fop=.1, attrs='transform="translate(1.4 2.2)"')
        S.path(d, fill='bg'); S.path(d, fill='soft'); S.path(d, fill=S.lingrad('bk%d' % i, 0, 0, .3, 1, [(0, 'musc', .25), (1, 'musc', .8)]))
        S.path(d, stroke='cc', sw=1.5)
        S.path(spocz, stroke='cc', sw=1.1, sop=.6, dash='3 3')
        S.path('M%s 583h%s' % ((x - 84, 24) if i == 0 else (x - 56, -24)), stroke='art', sw=2.4, attrs='marker-end="%s"' % ma)
        S.text(x + 10, 566, [(t1, 12.5, 700), (t2, 11.5, 500)], 12.5, 700, lh=14)
zapisz2(S, sys.argv[1] if len(sys.argv) > 1 else None)
