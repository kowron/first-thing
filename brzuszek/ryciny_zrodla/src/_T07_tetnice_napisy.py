# podpisy nerka-tetnice (wykonywane z nerka-tetnice.py)
S.g('transform="translate(-%d 0)"' % OX)


def grot(x, y, kat, r=4.4, kol='bg'):
    """grot przepływu na naczyniu"""
    a = math.radians(kat)
    P_ = [(x + r * math.cos(a + q) * k, y + r * math.sin(a + q) * k) for q, k in ((0, 1), (2.45, 1), (math.pi, .35), (-2.45, 1))]
    S.path(polyline(P_) + 'Z', fill=kol, stroke='cc', sw=1)


def grot_na(c, i, r=4.4, kol='bg'):
    a, b = c[i - 2], c[i + 2]
    grot(c[i][0], c[i][1], math.degrees(math.atan2(b[1] - a[1], b[0] - a[0])), r, kol)


for i in (20, 88):
    grot_na(cm, i)
grot_na(cr_pts(MZ[1][0], 12), 30, 4)
grot_na(cr_pts(MZ[1][0], 12), 14, 4)
grot_na(cr_pts(DOP, 12), 22, 4)

nm = lambda x, y, n, P_, fill='bg': ([S.leader([(x, y), q], r=1.9) for q in P_], S.num(x, y, n, fill=fill))


def nrB(x, y):
    S.circle(x, y, 7.6, fill='bg', stroke='cc', sw=1.3)
    S.circle(x, y, 7, fill='grn', fop=.45)
    S.text(x, y + 4.1, 'B', 11.5, 750, 'middle', halo=False)


nm(127, 402, 2, [(150, 398)])
nm(122, 268, 3, [(146, 289)])
nm(163, 134, 4, [(X2, 134)])
nm(195, 205, 5, [(188.5, 184)])
nm(214, 207, 6, [(217, 186)])
nm(211, 142, 7, [(227, 152)])
nm(209, 104, 'A', [(209, 88.6), (209, 119.6)], 'hi')
S.leader([(190, 336), M(-.72, .21)], r=1.9)
nrB(190, 336)
nm(339, 246, 'C', [(320, 250)])

XL = 14
pod(S, 162, 46, 'gałęzie torebkowe', [(208, 50), (208, 63.5)])
pod(S, 376, 46, 'torebka włóknista', [(346, 50), (346, 72)], anchor='end')
pod(S, XL, 212, ['promień', 'rdzeniowy'], [(74, 212), (161, 190)])
pod(S, XL, 258, 'kora', [(42, 254), (120, 246)])
pod(S, XL, 322, ['słup', 'nerkowy'], [(65, 330), (119, 344)])
pod(S, 372, 96, ['sieć', 'włosowata', 'kory'], [(310, 106), (267, 134)], anchor='end')
pod(S, 372, 178, 'żyła łukowata', [(360, 210), (346, 305)], ['łączy sąsiednie', '– arkada'], anchor='end', fill='ven')
pod(S, 377, 484, 'żyłki proste', [(340, 472), ZP[2] and M(.62, .34)], anchor='end', fill='ven')
pod(S, 118, 484, 'piramida', [(172, 480), (238, 476)])
S.eg()
S.text(12, 19, 'Tętnice nerki', 14, 700)
S.text(12, 37, 'nerka lewa od przodu', 11.5, 500, op=.8)
S.text(368, 19, 'wycinek: kora i piramida', 11.5, 500, 'end', .8)
S.num(15, ya - 13, 1)

YL = 516
y = YL
for n, a, b in ((1, 'tętnica nerkowa', None), (2, 'tętnica międzypłatowa', None), (3, 'tętnica łukowata', ['końcowa – nie łączy się', 'z sąsiednimi']), (4, 'tętnica międzyzrazikowa', None), (5, 'naczynie doprowadzające', None), (6, 'kłębek', None), (7, 'naczynie odprowadzające', None)):
    S.num(18, y, n)
    S.label(31, y + 4.3, a, b)
    y += 18 + (13.8 * len(b) if b else 0)
y = YL
for n, a, b, k in (('A', 'tętniczki Ludwiga', ['omijają kłębek'], 'hi'), ('B', 'tętniczki proste właściwe', ['nieliczne; krew', 'nie była w kłębku'], 'grn'), ('C', 'tętniczki proste rzekome', ['liczne; krew przeszła', 'już przez kłębek'], 'bg')):
    S.num(206, y, n, fill=k) if n != 'B' else nrB(206, y)
    S.label(219, y + 4.3, a, b)
    y += 22 + 13.8 * len(b)
