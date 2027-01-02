znak(S, 16, 17, 'A')
S.text(31, 21.6, 'Przekrój pośrodkowy', 14, 700)
dop(S, 374, 21.6, '← przód, tył →', 'end')
S.text(178, 62, ['pęcherz', 'moczowy'], 12.5, 650, 'middle')
S.text(42, 134, ['spojenie', 'łonowe'], 12.5, 650, 'middle')
S.text(322, 206, 'odbytnica', 12.5, 650, 'middle')
S.text(168, 344, 'opuszka prącia', 12.5, 650, 'middle')
pod(S, 0, 50, ['splot żylny'], U(-1.05, .28))
pod(S, 0, 222, ['więzadło', 'łonowo-sterczowe'], U(-.75, 1.4))
pod(S, 1, 56, ['pęcherzyk', 'nasienny'], U(3.05, -1.25))
pod(S, 1, 100, ['bańka', 'nasieniowodu'], U(2.1, -.64))
pod(S, 1, 256, ['przepona', 'moczowo-', '-płciowa'], U(1.7, 3.42))
pod(S, 1, 312, ['gruczoł', 'opuszkowo-', '-cewkowy'], U(1.3, 3.55))
# linia przekroju B
S.path('M%s %sL%s %s' % (*map(f, U(-.32, 1.0)), *map(f, U(2.74, 1.0))), stroke='bg', sw=3.4, sop=.8)
S.path('M%s %sL%s %s' % (*map(f, U(-.32, 1.0)), *map(f, U(2.74, 1.0))), stroke='cc', sw=1.5, dash='5 3.6')
znak(S, *U(-.45, 1.0), 'B', 7.6)
N = []


def nr(n, xy, cel=None):
    if cel:
        S.leader([xy, cel])
    N.append((n, xy))


nr(1, U(-.34, -.02), U(.16, .34)); nr(2, U(1.78, 2.72), U(1.2, 2.9)); nr(3, U(-.25, 2.28), U(.36, 2.0)); nr(4, U(2.95, 1.6), U(2.33, 1.62))
nr(5, U(.55, .62), U(.93, .68)); nr(6, U(2.05, .62), U(1.6, .66)); nr(7, U(1.27, .4)); nr(8, U(.5, 1.6), U(1.04, 1.64))
# ---- B
znak(S, 16, 377, 'B')
S.text(31, 381.6, 'Przekrój poprzeczny', 14, 700)
dop(S, 374, 381.6, 'przód u góry, widok od dołu', 'end')
dop(S, 31, 397, 'ok. 4 × 2,5 cm')
S.text(QX - 57, QY + 8, ['płat', 'prawy'], 12.5, 650, 'middle')
S.text(QX + 57, QY + 8, ['płat', 'lewy'], 12.5, 650, 'middle')
S.text(QX, QY + 100, 'odbytnica', 12.5, 650, 'middle')
qv = lambda x, y: V([(x, y)])[0]
pod(S, 0, 424, ['splot', 'żylny'], qv(-1.95, -.75))
pod(S, 0, 500, ['dźwigacz', 'odbytu'], qv(-2.4, .6))
pod(S, 1, 424, ['powięź', 'sterczu'], qv(1.62, -.72))
pod(S, 1, 500, ['rowek', 'pośrodkowy'], qv(.02, 1.08))
nr(5, qv(.62, -.78), qv(.2, -.36)); nr(7, qv(.55, .62), qv(.3, .2)); nr(6, qv(-.5, .7), qv(-.15, .2))
for n, (x, y) in N:
    S.num(x, y, n, r=7.8, fill='hi')
YL = 572
S.path('M14 %sH366' % f(YL), stroke='cc', sw=1, sop=.28)


def lista(x, y, poz):
    for n, nl, sub in poz:
        S.num(x + 8, y - 4.4, n, fill='hi')
        S.label(x + 21, y, nl, sub)
        y += 15 + 19.4
    return y


y1 = lista(6, YL + 21, [(1, 'podstawa', 'pod szyjką pęcherza'), (2, 'wierzchołek', 'oparty na przeponie'),
                        (3, 'powierzchnia przednia', '1,5 cm za spojeniem'), (4, 'powierzchnia tylna', 'przy odbytnicy, wyczuwalna')])
lista(196, YL + 21, [(5, 'cewka moczowa', 'łuk wypukły ku tyłowi'), (6, 'przewody wytryskowe', 'od tyłu i góry na wzgórek'),
                     (7, 'płat środkowy (cieśń)', 'klin między 5 a 6'), (8, 'wzgórek nasienny', 'tu uchodzą przewody 6')])
S.h = round(y1 - 10)
