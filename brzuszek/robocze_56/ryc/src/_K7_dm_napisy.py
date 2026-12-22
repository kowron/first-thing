# napisy ryciny drogi-moczowe-schemat (wykonywane w jej przestrzeni nazw)
def szerL(nm, sub=(), size=12.5):
    return max([szer(q, size, 650) for q in nm] + [szer(q, 11.5, 500) for q in sub])


def nap(x, y, nm, sub=None, kotwica='start', cel=None, ex=None, wel=0, od=None):
    """podpis z odnośnikiem; cel – kropka; od – (dx, dy) początku odnośnika względem końca pierwszego wiersza"""
    nm = [nm] if isinstance(nm, str) else nm
    sub = [] if sub is None else [sub] if isinstance(sub, str) else sub
    w = szerL(nm, sub)
    if wel:
        x0 = x if kotwica == 'start' else x - w if kotwica == 'end' else x - w / 2
        welon(S, x0, y - 9, x0 + w, y + 15 * (len(nm) - 1) + 13.8 * len(sub) + 2, wel)
    if cel:
        w1 = szer(nm[0], 12.5, 650)
        lx = x + w1 + 4 if kotwica == 'start' else x - w1 - 4
        ly = y - 4.2
        if od:
            lx, ly = od
        S.leader([(lx, ly)] + ([ex] if ex else []) + [cel])
    S.label(x, y, nm, sub or None, anchor=kotwica)


na = lambda O_, y0, od=0: O_[gdzie(y0, O_, od)]
# klamry części
def klamra(pts, name, zab, s=1):
    d = otw(pts)
    S.path(d, stroke='bg', sw=4.4, sop=.8)
    S.path(d, stroke='cc', sw=1.4)
    S.path('M%sL%s' % (P(zab[0]), P(zab[1])), stroke='cc', sw=1.4)


i0, i1, i2 = gdzie(140, Po), gdzie(Y_KRESA - 5, Po), gdzie(Y_KRESA + 5, Po)
A = offset_poly(Po, -11) if offset_poly(Po, 11)[100][0] < Po[100][0] else offset_poly(Po, 11)
k1 = A[i0:i1:6] + [A[i1]]
k1 = [(k1[0][0] - 3.4, k1[0][1] - 1)] + k1 + [(k1[-1][0] - 3.4, k1[-1][1] + .6)]
S.path(polyline(P1._dec(k1, .1)), stroke='cc', sw=1.3)
i3 = next(i for i, q in enumerate(Po) if q[1] > 390)
k2 = A[i2:i3:6] + [A[i3]]
k2 = [(k2[0][0] - 3.2, k2[0][1] - 1.4)] + k2 + [(k2[-1][0] - 2.6, k2[-1][1] + 3)]
S.path(polyline(P1._dec(k2, .1)), stroke='cc', sw=1.3)
z1, z2 = A[gdzie(224, A)], A[gdzie(331, A)]
S.path('M%sl6 0M%sl6 0' % (P(z1), P(z2)), stroke='cc', sw=1.3)
welon(S, CX - 24, 211, CX + 24, 232, .8, 5)
S.text(CX, 221, ['część', 'brzuszna'], anchor='middle')
S.text(CX - 9, 328, ['część', 'miedniczna'], anchor='middle')

nap(10, 40, 'nerka prawa')
nap(370, 24, 'nerka lewa', 'otwarta', 'end')
nap(10, 194, 'odcinek przynerkowy', 'do dolnego bieguna nerki', cel=na(Po, 165), od=(121, 184))
nap(10, 247, ['odcinek', 'podnerkowy'], cel=na(Po, 243), wel=.85)
nap(10, 300, 'kresa graniczna', cel=(CX - 67, 319), wel=.85)
nap(10, 341, ['odcinek ścienny'], cel=na(Po, 352), wel=.85)
nap(10, 390, 'kolec kulszowy', cel=(CX - 57, 393.5), wel=.85)
nap(10, 424, 'odcinek trzewny', cel=Po[gr[2] + 13], wel=.85)
nap(10, 462, ['część', 'śródścienna'], cel=(CX - 38, 410.6), wel=.7)

nap(370, 176, 'zgięcie nerkowe', None, 'end', cel=na(Lo, 122))
nap(370, 194, 'cieśń górna', 'niestała', 'end', cel=na(Lo, Y_BIEG_L))
nap(370, 256, ['staw krzyżowo-', '-biodrowy'], None, 'end', cel=(CX + 52.5, 284), wel=.85)
nap(370, 300, 'zgięcie brzeżne', None, 'end', cel=na(Lo, 298.5), wel=.85)
nap(370, 317, 'cieśń środkowa', 'niestała', 'end', cel=na(Lo, 305.5), wel=.85)
nap(370, 372, 'zgięcie trzecie', ['krzywizna', 'miedniczna'], 'end', cel=(CX + 73.5, 370), wel=.85)
nap(370, 448, 'cieśń dolna', ['stała, najwęższa,', '2–3 mm'], 'end', cel=(CX + 36.5, 410.8), wel=.8)


def nr_(n, x, y, cel=None):
    if cel:
        S.leader([(x, y), cel])
    S.num(x, y, n, fill='hi')


nr_(1, 350, 78, TL([(12, 9.4)])[0])
nr_(2, 350, 104, TL([(0, 14)])[0])
nr_(3, 222, 84, TL([(-13, 4)])[0])
nr_(4, 254, 212, na(Lo, 218))
nr_(5, CX, 368)
nr_(6, 214, 466, (CX + 1, 462))
# pasek: droga moczu
y0 = 535
S.path('M14 515L366 515', stroke='cc', sw=1, sop=.3)
kol = [('kielichy', 'mniejsze', '8–10'), ('kielichy', 'większe', '2–3'), ('miedniczka', 'nerkowa', None), ('moczowód', None, '27–30 cm'), ('pęcherz', 'moczowy', None), ('cewka', 'moczowa', None)]
W_ = [max(szer(q, 12.5 if j < 2 else 11.5, 650 if j < 2 else 500) for j, q in enumerate(k) if q) for k in kol]
gap = (360 - sum(W_)) / 5
x = 10
C_ = []
for (a, b, c), w in zip(kol, W_):
    C_.append(x + w / 2)
    x += w + gap
for a, b in zip(C_, C_[1:]):
    S.path('M%s %sL%s %s' % (f(a + 12), y0, f(b - 14), y0), stroke='yel', sw=2.4, attrs='marker-end="%s"' % mk)
for i, ((a, b, c), x) in enumerate(zip(kol, C_)):
    S.num(x, y0, i + 1, fill='hi')
    S.label(x, y0 + 22, [a] + ([b] if b else []), c, anchor='middle')
