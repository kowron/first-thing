# napisy ryciny torba-sieciowa (exec)
S.body.insert(0, '<g transform="translate(0 -13)">')
S.text(192, 48, 'przód', 11.5, 600, 'middle', op=.8)
S.text(182, 336, 'tył', 11.5, 600, 'middle', op=.8)
S.text(8, 62, ['strona', 'prawa'], 11.5, 600, op=.8)
S.text(372, 62, ['strona', 'lewa'], 11.5, 600, 'end', op=.8)


def nr(x, y, t, fill='hi', r=8, cel=None):
    if cel:
        S.path('M%s %sL%s %s' % (f(x), f(y), f(cel[0]), f(cel[1])), stroke='bg', sw=3, sop=.6)
        S.leader([(x, y), cel], r=1.9)
    S.circle(x, y, r + 1.1, fill='bg', op=.9)
    S.num(x, y, t, r=r, fill=fill, size=12.5)


# granica otworu i strzałka wejścia
S.path('M154.6 198.5L158 210.5', stroke='cc', sw=1.5, dash='2.4 2.6')
STR = [(82, 233.5), (103, 226), (122, 216), (140, 207), (157, 203.8), (171, 200.5), (181, 193.5)]
g_ = S.marker('gr', 'cc', 1.15)
d = smooth(STR)
S.path(d, stroke='bg', sw=6.4, sop=.8)
S.path(d, stroke='cc', sw=3, attrs='marker-end="%s"' % g_)
nr(126, 195, '1', r=7.6)
nr(199, 181, '2')
nr(252, 188, '3')
nr(302, 190, '4')
nr(180, 139, '5', 'bg', cel=(190, 164))
nr(154, 140.5, '6', 'bg', cel=(154, 159))
nr(327, 135, '7', 'bg', cel=(313.5, 157))
nr(313, 264, '8', 'bg', cel=(309.2, 212.6))
podpis(S, 166, 48, 'więzadło sierpowate', (184.4, 74), strona='p', skad=(158, 52))
S.text(79, 158, 'wątroba', 14, 700, 'middle')
S.text(262, 145, 'żołądek', 13.5, 700, 'middle')
S.text(238, 217.5, 'trzustka', 12.5, 650, 'middle')
podpis(S, 372, 292, 'śledziona', (331, 232), strona='p', skad=(346, 281))
podpis(S, 372, 336, ['nerka lewa'], (292, 262), strona='p')
podpis(S, 42, 336, 'żyła główna dolna', (158, 233), skad=(126, 325))
podpis(S, 216, 336, 'aorta', (205.5, 239), skad=(230, 325))
S.eg()
S.text(190, 15, 'przekrój poprzeczny na wysokości otworu sieciowego, widok od dołu', 11.5, 500, 'middle', op=.85)
S.path('M14 333H366', stroke='cc', sw=1, sop=.25)
# klucz barw
y = 350
for x, k, o, t in ((9, 'hi', .88, 'torba sieciowa'), (188, 'teal', .17, 'właściwa jama otrzewnej')):
    S.rect(x, y - 6.5, 16, 13, 3.5, fill='bg')
    S.rect(x, y - 6.5, 16, 13, 3.5, fill=k, fop=o, stroke='teal', sw=1.8)
    S.text(x + 22, y + 4.4, t, 12.5, 650)
y0 = y + 24


def poz(x, y, n, nm, sub=None, fill='bg'):
    nr(x + 8, y, n, fill)
    S.label(x + 22, y + 4.4, nm, sub)
    return y + 15 * len(nm) + 13.8 * len(sub or []) + 4.6


y = y0
for n, nm, sub in (('1', ['otwór sieciowy'], ['jedyne wejście (strzałka)']), ('2', ['przedsionek'], ['za siecią mniejszą']), ('3', ['część główna'], ['za żołądkiem, przed trzustką']),
                   ('4', ['zachyłek śledzionowy'], ['między więzadłami 7 i 8'])):
    y = poz(9, y, n, nm, sub, 'hi')
y = poz(188, y0, '5', ['sieć mniejsza'])
yk = y + 15 * 2 + 4.4
y = poz(188, y, '6', ['więzadło wątrobno-', 'dwunastnicze'], None) + 13.8 * 3
for i, (k, t) in enumerate((('grn', 'przewód żółciowy wspólny'), ('art', 'tętnica wątrobowa właściwa'), ('mix', 'żyła wrotna – z tyłu'))):
    S.circle(214, yk - .4 + 13.8 * i - 3.6, 3.7, fill=k, stroke='cc', sw=.9)
    S.text(222, yk + 13.8 * i, t, 11.5, 500, op=.8)
y = poz(188, y, '7', ['więzadło żołądkowo-', 'śledzionowe'])
y = poz(188, y, '8', ['więzadło przeponowo-', 'śledzionowe'], ['z ogonem trzustki'])
# ramka: ograniczenia otworu
yb = y - 3
S.rect(8, yb, 364, 83, 11, fill='hi', fop=.2)
S.rect(8, yb, 364, 83, 11, stroke='cc', sw=1.1, sop=.4)
S.text(18, yb + 17, 'co ogranicza otwór sieciowy', 12.5, 700)
for i, (a, b) in enumerate((('z przodu', 'więzadło wątrobno-dwunastnicze z żyłą wrotną'), ('z tyłu', 'żyła główna dolna'), ('z góry', 'wyrostek ogoniasty wątroby'), ('z dołu', 'część górna dwunastnicy'))):
    S.text(18, yb + 32.5 + 14.4 * i, a, 11.5, 650, halo=False)
    S.text(66, yb + 32.5 + 14.4 * i, b, 11.5, 500, op=.85, halo=False)
S.path(bracket_v(222, yb + 53, yb + 79, 'right', 7), stroke='cc', sw=1.3)
S.text(234, yb + 70, 'poza tym przekrojem', 11.5, 500, op=.85, halo=False)
print('koniec', yb + 83)
