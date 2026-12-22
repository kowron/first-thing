# napisy ryciny cewka-krzywizny (exec w cewka-krzywizny.py)
def pod(x, y, nm, pts, sub=None, anchor='start'):
    S.label(x, y, nm, sub, anchor)
    S.leader(pts)


# ---------------- A
S.text(12, 19, 'Prącie zwisa: cewka ma kształt litery S', 14, 700)
S.text(12, 37, '← przód', 11.5, 500, op=.8)
S.text(368, 19, 'przekrój pośrodkowy', 11.5, 500, 'end', .8)
S.text(368, 37, 'tył →', 11.5, 500, 'end', .8)
# granica części ustalonej i ruchomej – na szczycie krzywizny przedłonowej
g0, g1 = U(-2.93, 3.2), U(-2.98, -.42)
for sw_, k_ in ((6, 'bg'), (2.8, 'cc')):
    S.path(polyline([g0, g1]), stroke=k_, sw=sw_)
S.num(*U(1.15, 5.5), '1', r=9, fill='hi', size=12.5)
S.num(*U(-4.28, 1.62), '2', r=9, fill='hi', size=12.5)
pod(8, 74, ['spojenie', 'łonowe'], [(61, 70), U(-.85, -1.0)])
pod(294, 66, ['pęcherz', 'moczowy'], [(290, 62), U(5.02, -1.45)])
pod(294, 106, ['ujście', 'wewnętrzne'], [(290, 102), U(3.3, .14)])
pod(294, 146, ['gruczoł', 'krokowy'], [(290, 142), U(4.55, 1.7)])
pod(294, 183, ['przepona', 'moczowo-', '-płciowa'], [(290, 179), U(4.35, 4.1)])
pod(294, 238, ['opuszka', 'prącia'], [(290, 234), U(4.0, 5.3)])
pod(104, 285, 'część ustalona', [(114, 273), U(-1.15, 3.12)])
pod(104, 304, 'część ruchoma', [(100, 300), U(-4.09, 5.9)])
S.label(8, 322, ['ujście', 'zewnętrzne'])
S.leader([(40, 311), U(-3.96, 7.68)])
for y, n, a, b in ((285, '1', 'krzywizna podłonowa', ['stała']), (318, '2', 'krzywizna przedłonowa', ['znika po uniesieniu prącia', 'i we wzwodzie'])):
    S.num(214, y - 4.4, n, r=8.4, fill='hi', size=12)
    S.label(227, y, a, b)

# ---------------- B
S.text(33, YR + 19, 'Cewnikowanie, krok I', 14, 700)
S.text(33, YR + 35, ['prącie uniesione ku ścianie', 'brzucha – krzywizna 2 znikła'], 11.5, 500, op=.8)
gv = S.marker('gv', 'ven', 1.05)


def ruch(pts):
    d = smooth(pts, False)
    S.path(d, stroke='bg', sw=6, sop=.8)
    S.path(d, stroke='ven', sw=2.7, attrs='marker-end="%s"' % gv)


ruch(V([(-7.75, -3.2), (-7.5, -2.0), (-7.1, -.8)]))
pod(84, YR + 78, 'cewnik', [(80, YR + 74), V(*cwB[118])])
S.num(23, YR + 246, '!', r=8.4, fill='hi', size=13)
S.label(36, YR + 250.5, 'odcinek podprzeponowy', 'tu cewnik zmienia kierunek')
S.leader([(120, YR + 238), V(2.35, 4.2)])

# ---------------- C
S.text(202, YR + 19, 'Cewnikowanie, krok II', 14, 700)
S.text(202, YR + 35, ['prącie powoli opuszczane', 'razem z cewnikiem'], 11.5, 500, op=.8)
W_ = lambda p: (p[0] + 186, p[1])
ruch([W_(q) for q in V([(-7.2, .6), (-7.75, 2.6), (-7.5, 4.8), (-6.95, 6.2)])])
gy = S.marker('gy', 'yel', 1.0)
e = W_(V(*cwC[-1]))
S.path('M%s %sq-4 2 -4.4 14' % (f(e[0] - 1), f(e[1] + 2)), stroke='yel', sw=2.7, attrs='marker-end="%s"' % gy)
S.label(e[0] + 5, YR + 267, 'mocz')
q = W_(V(*cwC[-9]))
pod(266, YR + 250, 'cewnik', [(262, YR + 246), q])
