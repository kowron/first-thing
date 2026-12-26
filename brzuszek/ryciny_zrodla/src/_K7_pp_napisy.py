tr = lambda g: affinity.affine_transform(g, (MA[0], 0, MA[1], 1, CX - MA[0] * CX, -MA[1] * CX))
lewy = lambda g, y: min(LineString([(0, y), (CX, y)]).intersection(tr(g).exterior).bounds[0::2])
XL, XR = 20, 354


def numer(n, x, y, cel, zal=None):
    odn(S, [(x, y)] + ([zal] if zal else []) + [cel])
    S.num(x, y, n, fill='hi')


ys = [84, 102.5, 121, 139.5, 158, 176.5]
warst = [(1, O0.buffer(-3.3)), (2, O0.buffer(-9.3)), (3, None), (5, GL.buffer(-2.4)), (9, OBA.buffer(-4.9))]
for (n, g), y in zip(warst, ys):
    x = (lewy(M1, y) + lewy(GL, y)) / 2 if g is None else lewy(g, y)
    numer(n, XL, y, (x, y))
numer(10, XL, ys[5], (CX - 50, ys[5]))
numer(8, 117, 22, (T_(CX - 34.4, 0)[0], T_(CX - 34, CY - 67.6)[1]))
numer(7, 142, 22, (T_(CX - 20.6, 0)[0], T_(CX - 20, CY - 67)[1]))
numer(6, 176, 22, (CX, CY - 61.5))
numer(4, 205, 22, T_(CX + 17, CY - 88.6))
y = CY - 24.5
numer(11, XR, y, (CX, y))
x, y = T_(CX + 39, CY - 10)
numer(12, XR, y, (x, y))
x, y = T_(CX + 9, GY - 4.4)
numer(14, XR, y, (x, y))
x, y = T_(CX + 14, GY + 13)
numer(13, XR, y, (x, y))
x, y = T_(CX - 19.5, GY + 3)
numer(15, XL, y, (x, y))
numer(16, CX, CY + 132, (CX, CY + 111))
S.label(10, 24, [], ['przekrój', 'poprzeczny']) if False else S.text(10, 22, ['przekrój', 'poprzeczny'], size=11.5, weight=500, op=.8)
S.text(370, 26, 'grzbiet prącia', size=11.5, weight=500, op=.8, anchor='end')
S.text(CX + 14, CY + 136, 'powierzchnia cewkowa', size=11.5, weight=500, op=.8)
S.path('M14 304L366 304', stroke='cc', sw=1, sop=.3)
yk = legenda(S, 321, [(1, 'skóra', 'cienka, bez tłuszczu', 'hi'), (2, 'osłonka mięśniowa', 'mięśniówka gładka', 'hi'), (3, 'powięź powierzchowna', 'wiotka, sprężysta', 'hi'),
                 (4, 'żyły grzbietowe powierzchowne', None, 'hi'), (5, 'powięź głęboka', 'spina ciała w całość', 'hi'), (6, 'żyła grzbietowa prącia', 'nieparzysta, pośrodku', 'hi'),
                 (7, 'tętnica grzbietowa prącia', None, 'hi'), (8, 'nerw grzbietowy prącia', None, 'hi'),
                 (9, 'błona biaława', 'gruba, ok. 2 mm', 'hi'), (10, 'ciało jamiste', 'jamki większe w środku', 'hi'), (11, 'przegroda prącia', 'ma szczeliny', 'hi'),
                 (12, 'tętnica głęboka prącia', 'w środku ciała jamistego', 'hi'), (13, 'ciało gąbczaste', 'cienka błona biaława', 'hi'), (14, 'cewka moczowa', 'bliżej strony górnej', 'hi'),
                 (15, 'tętnice cewki moczowej', 'po bokach, nieco poniżej', 'hi'), (16, 'szew prącia', 'ciemniejsze pasmo skóry', 'hi')], cols=2, x0=12, wcol=180, lh=15.5)
S.h = round(yk - 2)
