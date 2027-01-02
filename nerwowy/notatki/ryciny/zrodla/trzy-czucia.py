# Trzy drogi czucia obok siebie na tych samych piętrach
from _przekroje import *
FID, H = 'trzy-czucia', 476
S = Rys(FID, H, 'Trzy drogi czucia na tych samych piętrach: rdzeniowo-wzgórzowe, rdzeniowo-opuszkowe i rdzeniowo-móżdżkowe; kolejne neurony i miejsce skrzyżowania')
N1, N2, N3 = 'ven', 'yel', 'grn'                     # neuron I, II, III
CX = (80, 199, 318); YM, YC, YO, YR = 36, 154, 217, 292
PB = ('soft', 'musc', .05)


def rdzen():
    R = Odcinek(S, 0, YR, .265, .66, 9, True, 'r'); R.rysuj([(0, 175, 'soft', 'musc', .25)]); S.uz('rw', stroke='cc', sw=1.5); R.wierzch([([(0, 130), (0, -130), (200, -130), (200, 130)], *PB)], kontur=1.5)


wzor(S, 'mozg', lambda: mozg_czolowy(S, 'm', 0, YM)); wzor(S, 'rdz', rdzen); wzor(S, 'opu', lambda: opuszka(S, 'o', 0, YO))


def skrz(x, y, rx=10, ry=8):
    """wyróżnienie skrzyżowania"""
    S.ellipse(x, y, rx, ry, fill='bg', fop=.7); S.ellipse(x, y, rx, ry, fill='hi', fop=.85); S.ellipse(x, y, rx, ry, stroke='cc', sw=1.3, dash='2.6 2')


def obwodowa(cx):
    """wypustka od receptora, zwój, korzeń grzbietowy aż do wejścia do rdzenia"""
    c = cr_pts([(cx - 30, YR + 27), (cx - 42, YR + 34), (cx - 56, YR + 38)], 8); naczynie_(S, c, 5.4, 'soft3', 'yel', .2)
    naczynie_(S, cr_pts([(cx - 20, YR + 17.5), (cx - 27, YR + 24), (cx - 38, YR + 31)], 8), 4.8, 'soft3', 'yel', .2)
    zwoj_(S, int(cx), cx - 38.5, YR + 30.5, 10.4, 7.6, 148)


rz = lambda x, y, t: S.nr(x, y, t, r=6.4, size=10.5)
# ---------------------------------------------------------------- piętra (od dołu) i to, co biegnie między nimi
for i, cx in enumerate(CX):
    uzyj(S, 'mozg', cx, op=.3 if i == 2 else None); uzyj(S, 'rdz', cx); obwodowa(cx)
# 1 rdzeniowo-wzgórzowe
c = CX[0]; skrz(c + .5, YR - 4.5)
p1 = [(c - 54, YR + 38), (c - 46, YR + 35.5), (c - 38.5, YR + 31.5), (c - 28, YR + 24.5), (c - 20.5, YR + 17.5)]
droga(S, p1 + [(c - 19, YR + 11.5)], N1, koniec='synapsa'); komorka(S, c - 38.5, YR + 31.5, N1, zwoj=True)
droga(S, [(c - 15.5, YR + 5.5), (c - 8, YR - 1), (c + 1, YR - 5), (c + 14, YR - 9.5), (c + 29, YR - 9), (c + 36, YR - 20), (c + 37, YO + 10)], N2); komorka(S, c - 15.5, YR + 5.5, N2)
uzyj(S, 'opu', c); wylot(S, c + 37, YO + 1, N2)
droga(S, [(c + 37, YO), (c + 37, YO - 26), (c + 30, YO - 52), (c + 13, YM + 90), (c + 8.5, YM + 62), (c + 8.8, YM + 53.5)], N2, koniec='synapsa')
# 2 rdzeniowo-opuszkowe
c = CX[1]; p1 = [(x + c - CX[0], y) for x, y in p1]
droga(S, p1 + [(c - 14, YR + 13.5), (c - 8.5, YR + 9), (c - 9.5, YR - 8), (c - 10, YO + 20)], N1); komorka(S, c - 38.5, YR + 31.5, N1, zwoj=True)
uzyj(S, 'opu', c); skrz(c + 1, YO - 4.5, 8.5, 6.5); wylot(S, c - 10.5, YO + 20.5, N1)
droga(S, [(c - 10.5, YO + 20.5), (c - 9.5, YO + 17.5)], N1, koniec='synapsa')
droga(S, [(c - 7.5, YO + 11.5), (c - 5, YO + 3), (c + 1, YO - 4.5), (c + 7, YO - 11), (c + 9, YO - 30), (c + 7, YO - 60), (c + 7, YM + 74), (c + 8.8, YM + 53.5)], N2, koniec='synapsa'); komorka(S, c - 7.5, YO + 11.5, N2, 3.5)
# neuron III w obu
for c in CX[:2]:
    droga(S, [(c + 9, YM + 47), (c + 15, YM + 40), (c + 20.5, YM + 30), (c + 24, YM + 16), (c + 24.5, YM + 7.5)], N3, koniec='synapsa'); komorka(S, c + 9, YM + 47, N3)
# 3 rdzeniowo-móżdżkowe
c = CX[2]; p1 = [(x + CX[2] - CX[1], y) for x, y in p1]
skrz(c + .5, YR - 4.5)
droga(S, p1 + [(c - 16.5, YR + 12)], N1, koniec='synapsa'); komorka(S, c - 38.5, YR + 31.5, N1, zwoj=True)
droga(S, [(c - 14.5, YR + 1), (c - 7, YR - 3), (c + 1, YR - 5), (c + 14, YR - 9.5), (c + 27, YR - 9.5)], N2, dash='3.4 2.2')
droga(S, [(c + 28, YR - 9.5), (c + 35, YR - 13), (c + 37.5, YR - 24), (c + 38, YO + 10)], N2); komorka(S, c - 15, YR + 1, N2, 3.3)
droga(S, [(c - 10.5, YR + 7.5), (c - 20, YR + 8), (c - 33, YR + 4), (c - 39, YR - 8), (c - 40, YO + 10)], N2); komorka(S, c - 10.5, YR + 7.5, N2, 3.6)
uzyj(S, 'opu', c); wylot(S, c - 40, YO + 2, N2); wylot(S, c + 38, YO + 1, N2)
droga(S, [(c - 40, YO + 1), (c - 39, YO - 16), (c - 34, YO - 30), (c - 30, YC + 4)], N2); droga(S, [(c + 38, YO), (c + 40, YO - 24), (c + 36, YC - 2), (c + 26, YC - 24)], N2)
mozdzek(S, 'mz', c, YC)
wylot(S, c - 21, YC - 10, N2); droga(S, [(c - 21, YC - 11), (c - 17, YC - 14), (c - 10, YC - 6), (c - 4, YC + 3.5)], N2, koniec='synapsa')
droga(S, [(c + 29, YC - 16), (c + 24, YC - 25), (c + 15, YC - 25), (c + 8, YC - 11), (c + 4.5, YC + 3.5)], N2, koniec='synapsa')
if not BEZ:
    for i, (c, t) in enumerate(zip(CX, ('wzgórzowe', 'opuszkowe', 'móżdżkowe'))):
        S.text(c + 4, 13, ['rdzeniowo-', '-' + t], size=12.5, weight=700, anchor='middle', lh=14, halo=False); S.nr(c - 46, 16, i + 1, r=8, size=12)
    m = lambda x, y, t, **k: S.text(x, y, t, size=11.5, weight=500, op=.8, **k)
    for t, y in ((['wzgórze', 'i kora'], YM + 46), (['rdzeń', 'przedłużony'], YO + 4), (['rdzeń', 'kręgowy'], YR + 2)):
        for j, u in enumerate(t):
            S.text(11.5 + 12.6 * j, y, u, size=11.5, weight=500, op=.8, anchor='middle', rot=-90, halo=False)
    m(CX[0] - 45, 153, ['wstęga', 'rdzeniowa']); m(CX[1] - 72 + 4, 153, ['wstęga', 'przyśrodkowa']); m(CX[2] - 56, 148, 'móżdżek', anchor='end')
    m(CX[1] - 3.5, 258, ['pęczek smukły', 'i klinowaty']); m(CX[2] - 34, 258, 'tylna'); m(CX[2] + 31, 271, 'przednia', anchor='end'); m(CX[2], 82, ['nie docierają', 'do kory mózgu'], anchor='middle')
    m(CX[0] - 12, 341, 'widok od tyłu', halo=False)
    Z_ = lambda x, y, t: znaczek(S, x, y, t, {'I': N1, 'II': N2, 'III': N3}[t])
    Z_(CX[0] + 37, 258, 'II'); Z_(CX[1] + 8.5, 183, 'II'); Z_(CX[2] - 38, 193, 'II'); Z_(CX[2] + 39.5, 191, 'II')
    for c in CX[:2]:
        Z_(c + 32, YM + 40, 'III')
    for c in (CX[0], CX[2], CX[1]):
        Z_(c - 24, YR + 43, 'I')
    # co gdzie leży: pod każdą drogą kolejne neurony, koniec i skrzyżowanie
    S.path('M12 346H368', stroke='cc', sw=.8, sop=.25)
    for c, L in zip(CX, ([('I', ['zwój rdzeniowy']), ('II', ['róg tylny']), ('III', ['wzgórze']), ('→', ['kora mózgu']), ('x', ['w rdzeniu', 'kręgowym'])],
                         [('I', ['zwój rdzeniowy']), ('II', ['jądro smukłe', 'i klinowate']), ('III', ['wzgórze']), ('→', ['kora mózgu']), ('x', ['w rdzeniu', 'przedłużonym'])],
                         [('I', ['zwój rdzeniowy']), ('II', ['istota szara', 'rdzenia']), ('→', ['móżdżek']), ('x', ['przednia – raczej', 'tak, tylna – nie'])])):
        y = 359; x = c - 50
        for t, u in L:
            if t == 'x':
                y = 439; skrz(x, y - .5, 8.5, 6.2)
            elif t == '→':
                S.path('M%s %sh9m-3.4 -3.4l3.6 3.4l-3.6 3.4' % (f1(x - 5), f1(y)), stroke='cc', sw=1.5)
            else:
                Z_(x, y, t)
            S.text(x + 12, y + 4.1, u if t != 'x' else [('skrzyżowanie', 11.5, 650, None)] + [(q, 11.5, 500, .8) for q in u], size=11.5, weight=650, lh=13.2, halo=False); y += 15.6 + 13.2 * (len(u) - 1)
zapisz(S)
