# napisy ryciny krocze-miesnie (wczytywane przez exec)
A = lambda d, y: (CX + d, y + 14)
BB = lambda d, y: (97 + d * SK, YB + y * SK)
CC = lambda d, y: (283 + d * SK, YB + y * SK)
N = []


def nr(n, xy, cel=None, r=8):
    if cel:
        S.leader([xy, cel])
    N.append((n, xy, r))


# ---- A
znak(S, 16, 17, 'A')
S.text(31, 21.6, 'U mężczyzny', 14, 700)
dop(S, 6, 42, 'widok od dołu')
dop(S, 374, 21.6, '↑ przód', 'end')
pod(S, 0, 72, ['trzon', 'prącia'], A(-20, 48))
pod(S, 0, 118, ['gałąź dolna', 'kości łonowej'], A(-66, 101))
pod(S, 0, 168, ['gałąź', 'kości', 'kulszowej'], A(-108, 172))
pod(S, 1, 56, ['przepona', 'moczowo-', '-płciowa'], A(40, 178), ['pod powięzią'], wiersz=2)
pod(S, 1, 286, ['dźwigacz', 'odbytu'], A(62, 252))
pod(S, 0, 268, ['guz', 'kulszowy'], A(-118, 232))
pod(S, 0, 310, ['więzadło', 'krzyżowo-guzowe'], A(-72, 292))
pod(S, 1, 324, ['kość guziczna'], A(8, 347))
nr(1, A(0, 158)); nr(2, A(-61, 160)); nr(3, A(-52, 236), A(-52, 212)); nr(4, A(34, 232), A(4, 211)); nr(5, A(0, 296))
# ---- B
znak(S, 16, 349, 'B')
S.text(31, 353.6, 'U kobiety', 14, 700)
pod(S, 0, 376, 'łechtaczka', BB(-2, 90))
pod(S, 0, 396, 'pochwa', BB(-5, 168))
S.text(190, 401, ['cewka', 'moczowa'], 12.5, 650, 'middle')
w = szer('moczowa') / 2 + 3
S.leader([(190 - w, 412), BB(4.4, 129)]); S.leader([(190 + w, 412), CC(-6.5, 147)])
nr(2, BB(-102, 152), BB(-78, 156), 7.4); nr(1, BB(-60, 176), BB(-27, 164), 7.4); nr(3, BB(-56, 240), BB(-52, 212), 7.4)
nr(4, BB(38, 236), BB(4, 211), 7.4); nr(5, BB(50, 268), BB(20, 264), 7.4)
# ---- C
S.text(374, 353.6, 'Przepona', 14, 700, 'end')
znak(S, 302, 349, 'C')
nr(9, CC(66, 92), CC(20, 103), 7.4); nr(7, CC(-46, 176), CC(-15, 159), 7.4); nr(6, CC(62, 188), None, 7.4); nr(8, CC(36, 236), CC(16, 187), 7.4)
nr(4, CC(-38, 236), CC(-4, 211), 7.4); nr(5, CC(-50, 268), CC(-20, 264), 7.4)
for n, (x, y), r in N:
    S.num(x, y, n, r=r, fill='hi')
dop(S, 97, 558, 'mięśnie powierzchowne', 'middle')
dop(S, 283, 558, 'u mężczyzny, po odjęciu prącia', 'middle')
# ---- legenda
YL = 567
S.path('M14 %sH366' % f(YL), stroke='cc', sw=1, sop=.28)


def lista(x, y, tyt, poz):
    S.text(x, y, tyt, 12.5, 700)
    y += 19
    for n, nl, sub in poz:
        S.num(x + 8, y - 4.4, n, fill='hi')
        S.label(x + 21, y, nl, sub)
        y += 15 * len(nl) + 19.4
    return y


y1 = lista(6, YL + 18, 'Mięśnie powierzchowne', [
    (1, ['opuszkowo-gąbczasty'], 'u kobiety z dwóch połów'),
    (2, ['kulszowo-jamisty'], 'od guza kulszowego na odnogę'),
    (3, ['poprzeczny', 'powierzchowny krocza'], 'od guza kulszowego do węzła 4'),
    (5, ['zwieracz zewnętrzny odbytu'], 'od kości guzicznej do węzła 4')])
y2 = lista(196, YL + 18, 'Przepona moczowo-płciowa', [
    (6, ['mięsień poprzeczny', 'głęboki krocza'], 'między gałęziami kości'),
    (7, ['zwieracz cewki moczowej'], 'pierścień i włókna od kości'),
    (8, ['gruczoł opuszkowo-cewkowy'], 'w mięśniu 6, za cewką'),
    (9, ['więzadło poprzeczne krocza'], 'przed nim żyła grzbietowa')])
print('legenda', y1, y2)
yy = max(y1, y2) - 11
S.rect(5, yy, 370, 24, 9, fill='hi', fop=.24, stroke='cc', sw=1, sop=.3)
S.num(17, yy + 12, 4, fill='hi')
S.text(29, yy + 16.3, 'środek ścięgnisty krocza', 12.5, 650, halo=False)
S.text(368, yy + 16.2, 'węzeł mięśni 1, 3, 5, 6 i dźwigacza', 11.5, 500, 'end', .8, halo=False)
S.h = round(yy + 31)
