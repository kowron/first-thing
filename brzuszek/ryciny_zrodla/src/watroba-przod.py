from _T04_wspolne import *
S = Rys('watroba-przod', 378, 'Wątroba widziana od przodu i od góry: płat prawy i lewy, więzadła, brzeg przedni z dwoma wcięciami')

# ================= KSZTAŁTY =================
# kontur: górny zarys od lewej (strona prawa ciała) do końca płata lewego, potem brzeg przedni z powrotem
GORA = [(41, 212), (42, 184), (49, 155), (64, 127), (86, 106), (113, 94.5), (142, 91), (172, 94), (198, 101), (221, 109), (245, 115), (270, 116), (296, 118), (319, 125), (336, 137)]
DOL = [(342, 149), (336, 165), (321, 184), (302, 203), (283, 221), (266, 236), (254, 243), (245.5, 241.5), (240, 232), (235.5, 221), (230, 216.5), (225.5, 222), (222.5, 235), (217.5, 250), (209, 262), (200, 269),
       (191.5, 269.5), (181, 265.5), (171, 268), (163.5, 277.5), (147, 290), (124, 302.5), (100, 309), (77, 306), (59, 292), (48, 267), (42.5, 240)]
WAT = Polygon(cr_pts(GORA + DOL, 10, True)).buffer(0)
NP = (230.5, 219)       # szczyt wcięcia pępkowego
SZ = (223, 112)       # szczyt przyczepu więzadła sierpowatego
PRZY = [SZ, (224, 136), (226.5, 164), (229, 192), NP]          # przyczep na wątrobie, z góry na dół
g_ = resample(cr_pts(GORA, 12), 1.5)


def gl(u):
    u = min(1, max(0, u))
    return u * u * (3 - 2 * u)


def rabek(x0, x1, h):
    """rąbek na górnym zarysie: przyczep nieco wewnątrz konturu, brzeg uniesiony o h(t)"""
    q = [p for p in g_ if x0 <= p[0] <= x1]
    k = max(1, len(q) // 9)
    q = q[::k][:-1] + [q[-1]]
    A, B = [], []
    n = len(q)
    for i, p in enumerate(q):
        a, b = q[max(0, i - 1)], q[min(n - 1, i + 1)]
        l = math.dist(a, b)
        nx, ny = (b[1] - a[1]) / l, -(b[0] - a[0]) / l
        t = i / (n - 1)
        A.append((p[0] - nx * 4, p[1] - ny * 4))
        B.append((p[0] + nx * h(t), p[1] + ny * h(t)))
    return A, B


# ================= ZA WĄTROBĄ =================
# żyła główna dolna: krótki kikut za rąbkiem
ZG = pas([(199, 128), (200, 108), (201.5, 84)], 25, 24)
bryla4(S, 'zg', ZG, baza='ven', ton='cc', t0=0, t1=.1, glebia=14, kontur=1.6, rzut=None, blask=.6, cien=.4, n=6)
S.path(gd(elipsa(201.6, 84, 12.2, 5, 2)), fill='ven', stroke='cc', sw=1.6)
wkleslosc(S, 'zgo', elipsa(201.6, 84, 9.4, 3.3, 2), dno='ven', op=.5, glebia=3.5, kontur=.9)
# dno pęcherzyka
PE = vtube(cr_pts([(184, 250), (181.5, 270), (179, 296)], 14), lambda s, t: 2 * (13.4 * math.cos(max(0, (t - .55) / .45) * math.pi / 2) ** .5 if t > .55 else 13.4 - 3 * (.55 - t)))[0]
bryla4(S, 'pe', PE, baza='bg', ton='grn', t0=.35, t1=.8, glebia=14, kontur=1.8, rzut=(2, 3), rzut_op=.16, blask=.6, cien=.3)
# więzadło obłe: z dołu, od pępka, do wcięcia pępkowego i pod wątrobę
OB = [(230.5, 210), (231.5, 226), (236, 246), (244.5, 270), (255, 293)]

# ================= WIĘZADŁO WIEŃCOWE =================
A1, B1 = rabek(58, 203, lambda t: 8.5 + 12 * gl(1 - t / .34))
A2, B2 = rabek(238, 337, lambda t: 7.5 + 14 * gl((t - .5) / .5))
B2[-1] = (B2[-1][0] + 4, B2[-1][1] - 1)
A1 += [(212, 110), (222, 120)]
B1 += [(213, 97.5), (220, 103.5), (227, 113)]
A2 = [(230, 122), (236, 118)] + A2
B2 = [(236, 117), (234.5, 111), (239, 107)] + B2[1:]
blaszka(S, 'wl', A1, B1, n=17, zwis=0, op=.3, brzegB=False)
blaszka(S, 'wp', A2, B2, n=13, zwis=0, op=.3, brzegB=False, seed=6)

# ================= WĄTROBA =================
bryla4(S, 'wat', WAT, ton='musc', t0=.6, t1=1, glebia=40, kontur=0, rzut=(3, 5), rzut_op=.14, blask=.46, cien=.36, n=10, zostaw=True)
plama(S, 'b1', 120, 170, 84, 74, op=.4, rot=-18)
plama(S, 'b2', 104, 140, 36, 20, op=.6, rot=-28)
plama(S, 'b3', 300, 140, 34, 17, op=.36, rot=14)
plama(S, 'c1', 200, 258, 66, 30, 'cc', .13, rot=-22)
plama(S, 'c2', 296, 212, 56, 22, 'cc', .13, rot=-42)
kropki(S, WAT.buffer(-10), 190, .75, 'cc', .12, seed=12)
# wycisk sercowy: płytkie spłaszczenie po obu stronach przyczepu
plama(S, 's1', 222, 137, 70, 25, 'cc', .26, rot=5, sr=.7)
plama(S, 's2', 226, 147, 58, 15, 'bg', .3, rot=5)
# dolny brzeg wycisku i krawędź brzegu przedniego
S.ellipse(229, 136, 65, 21, stroke='cc', sw=.9, sop=.5, dash='2.6 2.8', rot=4)
S.path(linia(DOL), stroke='bg', sw=7, sop=.2)
S.path(linia(DOL), stroke='bg', sw=4, sop=.3)
S.eg()
S.uz('wat', stroke='cc', sw=2)

# ================= WIĘZADŁO SIERPOWATE =================
BR = [(231, 114), (241, 132), (252, 158), (260, 190), (264.5, 226), (266, 262), (261, 291)]
blaszka(S, 'si', PRZY + [(234, 240), (243, 267), (253, 290)], BR, n=16, op=.3, podklad=.68, zwis=.02, seed=9, rzut=(3.4, 2.6), brzegB=False)
S.path(linia(PRZY), stroke='teal', sw=1.4, sop=.85)
# odcięte brzegi: dwie blaszki więzadła sierpowatego rozchodzą się u szczytu w więzadło wieńcowe
br = cr_pts(BR, 12)
L1 = cr_pts(B1 + [p for p in offset_poly(br, 1.15) if p[1] > 121][::-12][::-1], 8)
L2 = cr_pts(B2[::-1] + [p for p in offset_poly(br, -1.15) if p[1] > 124][::-12][::-1], 8)
K_ = [gd(LineString(q), .12) for q in (L1, L2)]
K_ += [gd(LineString([A1[0], B1[0]])), gd(LineString([A2[-1], B2[-1]]))]
S.path(''.join(K_), stroke='cc', sw=2.5, sop=.9)
S.path(''.join(K_), stroke='teal', sw=1.5)
LP = cr_pts(B2[::-1], 8)
S.path(gd(LineString(LP), .12) + K_[3], stroke='cc', sw=3.6)
S.path(gd(LineString(LP), .12) + K_[3], stroke='teal', sw=2.6)
S.path(gd(LineString(LP), .12) + gd(LineString([p for p in br if p[1] > 124]), .12) + K_[3], stroke='bg', sw=.85)
# więzadło obłe: gruby sznur w wolnym dolnym brzegu, wchodzi we wcięcie pępkowe i znika pod wątrobą
LO = pas(OB, 7.2, 9.6).difference(WAT.buffer(.8))
LO = max(LO.geoms, key=lambda q: q.area) if hasattr(LO, 'geoms') else LO
bryla4(S, 'lo', LO, baza='bone', ton='yel', t0=.02, t1=.25, glebia=6, kontur=1.5, rzut=(1.4, 2), blask=.7, cien=.3, n=4)
S.path(''.join(gd(LineString([p for p in offset_poly(cr_pts(OB, 8), q) if p[1] > 222]), .15) for q in (-1.5, 1.2)), stroke='yel', sw=.7, sop=.5)
S.path(gd(elipsa(255.2, 293.4, 4.8, 2.4, -24)), fill='bone', stroke='cc', sw=1.3)
if NAP:
    S.text(190, 14, 'widok od przodu i od góry: strona prawa po lewej', 11.5, 500, 'middle', .8)
    S.text(112, 204, 'płat prawy', 15, 700, 'middle')
    S.text(299, 168, 'płat lewy', 15, 700, 'middle')
    S.text(192, 133, ['wycisk', 'sercowy'], 11.5, 500, 'middle', .9, lh=13)
    podpis(S, 6, 40, ['więzadło', 'trójkątne prawe'], (52, 124), skad=(36, 60))
    podpis(S, 134, 40, ['więzadło', 'wieńcowe'], (134, 87.2), strona='c', skad=(134, 60))
    podpis(S, 206, 40, ['żyła główna', 'dolna'], (203.5, 89.5), strona='c', skad=(205, 60))
    podpis(S, 374, 40, ['więzadło', 'trójkątne lewe'], (340, 123), strona='p', skad=(343, 60))
    podpis(S, 374, 240, ['więzadło', 'sierpowate'], (257, 252), strona='p', w=0, skad=(312, 243))
    podpis(S, 6, 338, ['brzeg', 'przedni'], (69, 300.5), skad=(28, 326))
    podpis(S, 103, 338, ['wcięcie', 'pęcherzyka', 'żółciowego'], (166.3, 273), strona='c', skad=(127, 326))
    podpis(S, 176, 338, ['dno', 'pęcherzyka', 'żółciowego'], (179, 288), strona='c', skad=(178, 326))
    podpis(S, 236, 338, ['wcięcie', 'pępkowe'], (229.6, 219), strona='c', skad=(229, 326))
    podpis(S, 374, 338, 'więzadło obłe', (254, 288), strona='p', skad=(303, 326))
zap4(S)
