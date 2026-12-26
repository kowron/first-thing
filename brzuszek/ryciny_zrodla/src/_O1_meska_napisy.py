# napisy ryciny cewka-meska (wykonywane przez exec w cewka-meska.py)
XK, XN = 276, 288           # numery i nazwy w prawej kolumnie


def klin(y, r):
    """dwa czerwone kliny wskazujące zwężenie; r = połowa szerokości z ścianą"""
    for z in (-1, 1):
        a = X + z * (r + .8)
        d = 'M%s %sL%s %sQ%s %s %s %sZ' % (f(a), f(y), f(a + z * 12.5), f(y - 6.8), f(a + z * 10.5), f(y), f(a + z * 12.5), f(y + 6.8))
        S.path(d, fill='bg', stroke='bg', sw=4.4)
        S.path(d, fill='art', stroke='art', sw=.8)


def strz(y, od, do):
    """żółta strzałka w obie strony (od = odstęp od osi)"""
    T, G = '', ''
    for z in (-1, 1):
        T += 'M%s %sL%s %s' % (f(X + z * od), f(y), f(X + z * (do - 5)), f(y))
        G += 'M%s %sL%s %sL%s %sZ' % (f(X + z * do), f(y), f(X + z * (do - 7)), f(y - 4.6), f(X + z * (do - 7)), f(y + 4.6))
    S.path(T + G, stroke='bg', sw=5, sop=.9)
    S.path(T, stroke='yel', sw=2.6)
    S.path(G, fill='yel')


klin(80, w(80) + 3.4)
klin(207, w(207) + 3.4)
klin(562, w(562) + 3.4)
strz(110, 4.5, w(110) + 1)
strz(298, 0, w(298) + 1)
strz(530, 0, w(530) + 1)


def poz(y, znak, nazwa, sub, cel, zolty=False):
    n = len(nazwa)
    S.leader([(XK - 8, y - 4.4), cel], dot=False)
    S.num(XK, y - 4.4, znak, r=8, fill='hi' if zolty else 'art', tcol='cc' if zolty else 'bg', stroke='cc')
    S.label(XN, y, nazwa, sub)


def zwykly(y, nazwa, cel, x=274, sub=None):
    S.label(x, y, nazwa, sub)
    S.leader([(x - 4, y - 4.4), cel])


poz(54, '1', ['ujście', 'wewnętrzne'], ['gładki zwieracz', 'wewnętrzny'], (X + 23, 79))
poz(118, 'a', ['część', 'sterczowa'], None, (X + 19, 110), True)
zwykly(154, ['wzgórek', 'nasienny'], (X + .5, 145))
poz(192, '2', ['cieśń cewki'], ['najwęższa;', 'prążkowany', 'zwieracz', 'zewnętrzny'], (X + 21, 206.4))
zwykly(269, ['przepona', 'moczowo-płciowa'], (X + 50, 220))
poz(308, 'b', ['dół opuszki'], ['w opuszce,', 'ok. 13 mm'], (X + 22, 298), True)
zwykly(358, ['ujścia gruczołów', 'opuszkowo-', '-cewkowych'], (X + 6.6, 314))
zwykly(412, ['opuszka prącia'], (X + 25.5, 331))
zwykly(446, ['zatoki cewki'], (X + 6.4, 433))
zwykly(478, ['żołądź'], (X + 41, 508))
poz(502, 'c', ['dół łódkowaty'], ['w żołędzi'], (X + 19, 529), True)
poz(541, '3', ['ujście', 'zewnętrzne'], ['5 mm; pierścień', 'włóknisto-', '-sprężysty'], (X + 23, 561))

S.text(8, 13.5, 'cewka rozcięta od przodu – widać jej ścianę tylną', 11.5, 500, op=.8)
S.label(8, 40, ['pęcherz', 'moczowy'])
S.leader([(56, 36), (X - 81, 38)])

# ------------------------------------------------------------------ klamry części
KX = 77
for a, b, k in ((Y0 - 1, Y1 - 2, 'mix'), (Y1 + 2, Y2 - 2, 'teal')):
    S.path(bracket_v(KX, a, b, 'right', 8), stroke=k, sw=2.4)
S.path('M%s 259q4 0 4 4v72q0 4 5 4q-5 0 -5 4V562q0 4 -4 4' % f(KX - 4), stroke='oth', sw=2.4)
S.path('M%s %sl12 -5v5l-12 5z' % (f(KX - 6), f(YB + 1)), fill='bg', stroke='bg', sw=1)
for dy in (0, 6):
    S.path('M%s %sl11 -4.6' % (f(KX - 5.5), f(YB - .4 + dy)), stroke='oth', sw=2)
S.label(8, 90, ['część', 'sterczowa'], ['3–4 cm'])
S.label(8, 203, ['część', 'błoniasta'], ['2–3 cm,', 'najkrótsza'])
S.label(8, 318, ['część', 'gąbczasta'], ['10–15 cm,', 'najdłuższa'])

# ------------------------------------------------------------------ przekroje światła
def kolko(y, tkanka, brzeg_, d, podpis):
    x = 24
    S.circle(x, y, 14, fill='bg')
    S.circle(x, y, 14, fill=tkanka, stroke='cc', sw=1.4)
    S.path(d, stroke=brzeg_, sw=5.6, sop=.5, attrs='transform="translate(%s %s)"' % (f(x), f(y)))
    S.path(d, fill='cc', stroke='cc', sw=1.6, attrs='transform="translate(%s %s)"' % (f(x), f(y)))
    S.text(8, y + 27, podpis, 11.5, 500, op=.8)


kolko(145, 'soft4', 'musc', 'M-8 3.4C-6.5 -6 6.5 -6 8 3.4C5 -1.6 -5 -1.6 -8 3.4Z', 'półksiężyc')
kolko(384, 'soft4', 'musc', 'M-7.5 0Q0 -1.6 7.5 0Q0 1.6 -7.5 0Z', 'poprzeczna')
kolko(528, 'soft4', 'musc', 'M0 -7.5Q1.6 0 0 7.5Q-1.6 0 0 -7.5Z', 'strzałkowa')
S.text(8, 446, ['w kółkach:', 'szczelina', 'światła,', 'przód u góry'], 11.5, 500, op=.8)

# ------------------------------------------------------------------ kolejność od pęcherza
gm = S.marker('gm', 'yel', .95)
S.path('M14 606L366 606', stroke='cc', sw=1, sop=.3)
xs = [33 + i * 62.8 for i in range(6)]
for i, (z, s) in enumerate((('1', 'wąsko'), ('a', 'szeroko'), ('2', 'najwęziej'), ('b', 'szeroko'), ('c', 'szeroko'), ('3', 'wąsko'))):
    if i:
        S.path('M%s 624L%s 624' % (f(xs[i - 1] + 13), f(xs[i] - 14)), stroke='yel', sw=2.2, attrs='marker-end="%s"' % gm)
    zo = z in 'abc'
    S.num(xs[i], 624, z, r=8.4, fill='hi' if zo else 'art', tcol='cc' if zo else 'bg')
    S.text(xs[i], 647, s, 11.5, 600, 'middle', halo=False)
