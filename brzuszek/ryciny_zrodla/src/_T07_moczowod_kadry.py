# dwa kadry: skrzyżowanie z nasieniowodem i z tętnicą maciczną (wykonywane z moczowod-przebieg.py)
KY, KH = 486, 192
KM, KZ = 8, 194                                             # lewe krawędzie kadrów
KW = 178


def rama(x):
    return 'M%s %sL%s %sL%s %sL%s %sZ' % (x, KY, x + KW, KY, x + KW, KY + KH, x, KY + KH)


def sciana(S, x, nm):
    """boczna ściana miednicy: mięsień i kość na skraju kadru"""
    g = W([(x - 20, KY - 10), (x + 26, KY - 10), (x + 19, KY + 30), (x + 14, KY + 70), (x + 15, KY + 110), (x + 24, KY + 150), (x + 38, KY + 190), (x - 20, KY + 190)])
    bryla(S, nm, gd(g), baza='soft', ton='musc', t0=.25, t1=.6, glebia=7, kontur=0, rzut=(1.4, 1.6), blask=.4)
    peczki4(S, g.buffer(-3).intersection(box(x, KY, x + 60, KY + KH)), lambda a, b: 1.75 - (b - KY) * .003, n=40, L=9, w=1.3, op=.2, seed=4, odst=6)
    S.uz(nm, stroke='cc', sw=1.3, sop=.6)


# ------------------------------------------------ mężczyzna
S.add('<g %s>' % S.clip('km', rama(KM)))
S.rect(KM, KY, KW, KH, fill=lin(S, 'kmt', 0, KY, 0, KY + KH, [(0, 'soft3', .18), (1, 'soft3', .5)]))
sciana(S, KM, 's1')
xm, ym = KM, KY
Q = lambda *p: [(xm + x, ym + y) for x, y in p]
# gruczoł krokowy, pęcherzyk nasienny, bańka nasieniowodu
gk = W(Q((140, 166), (156, 156), (172, 154), (190, 156), (190, 200), (140, 200), (134, 182)))
bryla(S, 'gk', gd(gk), baza='soft4', ton='mix', t0=.1, t1=.45, glebia=6, kontur=1.6, rzut=(1.2, 2))
mu = Q((56, -10), (50, 24), (50, 52), (58, 78), (76, 100), (96, 116), (112, 125))
cm_ = moczowod(S, mu, 9.5)
rn = random.Random(3)
kr_ = cr_pts(Q((112, 124), (126, 132), (138, 144), (147, 156), (152, 163)), 10)
pz = []
for i, t in enumerate((0, .17, .34, .5, .66, .82, .95)):
    x, y = kr_[int(t * (len(kr_) - 1))]
    r = (8.5, 10.5, 11, 10.5, 9.5, 8, 5.5)[i]
    pz.append(Point(x + (3.4 if i % 2 else -3), y + (-2.6 if i % 2 else 2.8)).buffer(r))
g_pn = gladz(unary_union(pz), 1.2)
bryla(S, 'pn', gd(g_pn, .15), baza='soft2', ton='oth', t0=.12, t1=.6, glebia=6, kontur=0, rzut=(1.2, 2), blask=.45)
D = ''
for i, p in enumerate(pz[:-1]):
    a = p.exterior.intersection(pz[i + 1])
    if a.geom_type == 'LineString' and a.length > 4:
        q = list(a.coords)
        D += lam7(q[len(q) // 6: len(q) * 5 // 6 + 1])
S.path(D, stroke='cc', sw=1, sop=.4)
S.uz('pn', stroke='cc', sw=1.6)
# koniec moczowodu styka się z górnym końcem pęcherzyka
e = cm_[-1]
S.ellipse(e[0], e[1], 3.4, 5, fill='bg', stroke='cc', sw=1.5, rot=28)
S.ellipse(e[0], e[1], 1.6, 2.6, fill='cc', fop=.75, rot=28)
va = Q((-8, 100), (16, 92), (44, 84), (70, 74), (94, 68), (116, 78), (134, 100), (148, 126), (159, 148), (168, 166))
cv_ = cr_pts(va, 12)
cien(S, cv_[::5], 9, 4)
g = vtube(cv_, lambda s, u: 8.4 if u < .6 else 8.4 + 5.4 * math.sin((u - .6) / .4 * math.pi) ** .8 - 1.5 * max(0, u - .9) * 10)[0]
S.path(gd(g, .15), fill='bg', stroke='cc', sw=3.2, extra='paint-order:stroke')
S.path(gd(g, .15), fill='oth', fop=.55)
S.path(lam7(offset_poly(cv_, 1.8)[3:-6]), stroke='bg', sw=1.7, sop=.65)
S.eg()
S.path(rama(KM), stroke='cc', sw=1.4, sop=.55)

# ------------------------------------------------ kobieta
S.add('<g %s>' % S.clip('kk', rama(KZ)))
S.rect(KZ, KY, KW, KH, fill=lin(S, 'kkt', 0, KY, 0, KY + KH, [(0, 'soft3', .18), (1, 'soft3', .5)]))
sciana(S, KZ, 's2')
xm = KZ
# macica (połowa prawa) i pochwa
gp = W(Q((140, 126), (132, 142), (129, 164), (131, 186), (136, 206), (220, 206), (220, 122), (160, 116)))
bryla(S, 'po', gd(gp), baza='soft4', ton='mix', t0=.1, t1=.42, glebia=8, kontur=1.7, rzut=(1.4, 2.2))
gm_ = W(Q((112, -20), (118, 10), (130, 40), (139, 66), (141, 90), (139, 112), (143, 126), (156, 132), (220, 134), (220, -20)))
bryla(S, 'ma', gd(gm_), baza='soft', ton='musc', t0=.3, t1=.75, glebia=12, kontur=1.8, rzut=(2, 3))
mu = Q((74, -10), (65, 24), (61, 54), (66, 82), (82, 106), (104, 125), (128, 142), (146, 153), (158, 159))
ck_ = moczowod(S, mu, 9.5)
e = ck_[-1]
S.ellipse(e[0], e[1], 3.4, 5, fill='bg', stroke='cc', sw=1.5, rot=30)
S.ellipse(e[0], e[1], 1.6, 2.6, fill='cc', fop=.75, rot=30)
# odległość skrzyżowania od szyjki: 2 cm
S.path('M%s %sL%s %s' % (f(xm + 88), f(ym + 86), f(xm + 140), f(ym + 86)), stroke='cc', sw=1.2)
S.path('M%s %sL%s %sM%s %sL%s %s' % (f(xm + 88), f(ym + 81), f(xm + 88), f(ym + 97), f(xm + 140), f(ym + 81), f(xm + 140), f(ym + 91)), stroke='cc', sw=1.2)
tm = Q((-8, 74), (16, 82), (38, 96), (60, 105), (84, 107), (106, 102), (122, 104), (133, 96), (128, 82), (134, 68), (124, 52), (125, 36), (113, 20), (111, 2), (102, -14))
ct_ = cr_pts(tm, 12)
cien(S, ct_[::5], 7, 4)
rysuj_rurki(S, [(tm, 7.4, 5.4)], 'art', obrys=1.7)
S.eg()
S.path(rama(KZ), stroke='cc', sw=1.4, sop=.55)
