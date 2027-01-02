# Rycina cewka-krzywizny: krzywizny cewki męskiej (A) i cewnikowanie w dwóch krokach (B, C). Przekrój pośrodkowy, przód po lewej.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _O1_wspolne import *

H = 640
S = Svg('cewka-krzywizny', H, 'Krzywizny cewki moczowej męskiej w przekroju pośrodkowym i dwa kroki cewnikowania')
BEZ = '--bez' in sys.argv

# ================================================================== KADR A: prącie zwisa
U = Uklad(156, 106, 24)
OS_A = GORA + [(2.6, 3.95), (1.75, 4.62), (.7, 4.62), (-.4, 3.95), (-1.35, 2.95), (-2.15, 2.25), (-2.95, 2.0), (-3.65, 2.4), (-4.02, 3.4), (-4.12, 4.7), (-4.08, 6.2), (-3.95, 7.75)]
A = Pracie(OS_A, 5.2, x_cj=-.35, odnoga=(1.4, 2.95))
cialo(S, U, A, [(-3.3, 1.6), (-2.4, 3.8), (-1.6, 4.9), (-.4, 5.8), (1.2, 6.45), (3.2, 6.65), (5.4, 6.35), (8, 6.0)], 'a')
fat = Polygon([(-4.1, -4), (-3.85, -2.8), (-3.55, -1.2), (-3.4, -.3), (-2.5, .1), (-1.55, -.4), (-1.9, -1.6), (-2.6, -2.9), (-3.0, -4)]).difference(A.skora.buffer(.1))
tluszcz(S, wU(fat, U).buffer(-1.5), r=5.6, seed=4)
wygas(S, 'at', 226, 0, 154, 290, 244, 0, 286, 0)
kb, _ = tasma(U([(-3.05, -5), (-2.65, -3.6), (-1.5, -1.9)]), 6)
S.path(kb, fill='bone', stroke='cc', sw=1, sop=.6)
zalonowa(S, U)
prac(S, U, A, 'a')
przepona(S, U, 'a')
pecherz(S, U, 'a', PZ, PW)
gruczol(S, U, 'a')
# pasy krzywizn
i = lambda s: next(k for k, a in enumerate(A.s) if a >= s)
for k, (p, q) in enumerate(((3.3, 8.0), (8.9, 13.4))):
    d = smooth(U(A.c[i(p):i(q):6]), False)
    S.path(d, stroke='bg', sw=20, sop=.5)
    S.path(d, stroke='hi', sw=17, sop=.78)
cewka(S, U, A.c[:-2])
spojenie(S, U)
wygas(S, 'ag', 0, 0, 380, 50, 0, 22, 0, 50, a0=1, a1=0)

# ================================================================== KADRY B i C
SK, YR, HR = 13.2, 354, 280
R_, KAT = 4.8, 78
FZ_B = [(3.2, .72), (2.4, .35), (1.65, -.6), (1.0, -1.8), (.62, -3.1), (.95, -4.3), (2.2, -4.95), (3.8, -4.7), (5.0, -3.6), (5.4, -2.1), (5.1, -.7), (4.3, .35)]
FW_B = [(3.2, .2), (2.72, -.12), (2.15, -.9), (1.5, -2.0), (1.15, -3.1), (1.4, -3.95), (2.3, -4.42), (3.65, -4.2), (4.62, -3.3), (4.92, -2.05), (4.65, -.85), (3.75, -.08)]
FZ_C = [(3.2, .72), (2.4, .35), (1.65, -.5), (1.05, -1.45), (.75, -2.4), (1.2, -3.2), (2.5, -3.45), (4.0, -3.25), (5.05, -2.6), (5.4, -1.6), (5.1, -.55), (4.3, .35)]
FW_C = [(3.2, .2), (2.72, -.12), (2.15, -.8), (1.6, -1.6), (1.35, -2.3), (1.65, -2.75), (2.6, -2.92), (3.85, -2.75), (4.65, -2.25), (4.9, -1.55), (4.6, -.65), (3.75, -.08)]


V = Uklad(6 + 109, YR + 128, SK)      # kadr C jest rysowany w tych samych współrzędnych i przesunięty o 186


def kadr(nm, Q, FZ, FW, dol, wolne=None):
    S.rect(6, YR, 182, HR, 10, fill='bg')
    S.add('<g %s>' % S.clip(nm + 'r', 'M7 %sh180v%sh-180Z' % (YR + 1, HR - 2)))
    cialo(S, V, Q, dol, nm, k=.55, wolne=wolne)
    fat = Polygon([(-4.1, -8), (-3.8, -2.8), (-3.5, -1.2), (-3.2, -.3), (-2.4, .1), (-1.55, -.4), (-1.9, -1.6), (-2.6, -2.9), (-3.0, -4), (-3.1, -8)])
    tluszcz(S, wU(fat, V).buffer(-1), r=3.8, seed=4, gest=.9)
    kb, _ = tasma(V([(-3.05, -9), (-3.0, -5), (-2.65, -3.6), (-1.5, -1.9)]), 3.4)
    S.path(kb, fill='bone', stroke='cc', sw=.8, sop=.6)
    zalonowa(S, V, .5)
    wygas(S, 'zt', 6, YR, 182, 68, 0, YR + 53, 0, YR + 67, a0=1, a1=0)
    prac(S, V, Q, nm, .5)
    przepona(S, V, 'x', .5)
    pecherz(S, V, nm, FZ, FW, .5)
    gruczol(S, V, 'x', .5)
    cewka(S, V, Q.c, .5, 6.4)


def cewnik(V, pts):
    d = smooth(V(pts[::5] + [pts[-1]]), False)
    S.path(d, stroke='bg', sw=7, sop=.6)
    S.path(d, stroke='cc', sw=5.2)
    S.path(d, stroke='bg', sw=3.2)
    S.path(d, stroke='ven', sw=3.2, sop=.55)
    S.path(smooth(V(offset_poly(pts, .045)[::5]), False), stroke='bg', sw=.9, sop=.8)


# B: prącie uniesione – cewnik doszedł do dołu opuszki
cwB, hB = cewnik_pts((.25, 4.88), -6, R_, KAT, 11.5)
sB = 10.0
osB = GORA + [(2.6, 3.95), (1.8, 4.62), (1.1, 4.86)] + cwB[0:int(sB / .1):14] + [cwB[int(sB / .1)]]
B = Pracie(osB, 5.2, x_cj=-.9, odnoga=(1.4, 2.95))
kadr('b', B, FZ_B, FW_B, [(-3.3, .5), (-2.75, 1.3), (-2.3, 2.6), (-1.8, 3.9), (-1.0, 5.2), (.4, 6.1), (2.2, 6.5), (4.4, 6.4), (8, 6.0)], wolne=11.2)
cewnik(V, cwB)
spojenie(S, V, 'spx')
S.eg()
S.path('M18 %sL176 %s' % (YR, YR), stroke='bg', sw=4)
S.rect(6, YR, 182, HR, 10, stroke='cc', sw=1, sop=.35)

# C: prącie opuszczone razem z cewnikiem – koniec w pęcherzu
cx, cy = 3.34 - R_, .6
fi = math.radians(-18)
cwC, hC = cewnik_pts((cx + R_ * math.cos(fi), cy + R_ * math.sin(fi)), -108, R_, KAT, 9.2)
n0 = next(k for k, p in enumerate(cwC) if p[1] > .12)
nk = n0 + int(13.0 / .1)
osC = cwC[n0:nk:14] + [cwC[nk]]
Cc = Pracie(osC, 4.6, x_cj=-.2, odnoga=(1.3, 2.9))
S.g('transform="translate(186 0)"')
kadr('c', Cc, FZ_C, FW_C, [(-3.3, .8), (-2.6, 2.4), (-1.6, 4.6), (-.4, 6.0), (1.2, 6.6), (3.0, 6.75), (5.0, 6.45), (8, 6.0)])
# poprzednie ułożenie: przerywany zarys
sl = unary_union([B.skora, B.zol]).buffer(.15).buffer(-.15)
sl = najw(sl.difference(Polygon(SKORA + [(-3.3, .8), (-2.6, 2.4), (-1.6, 4.6), (8, 6), (8, -12)]).buffer(.12)).difference(Cc.skora.buffer(.12)))
S.path(dU(sl.buffer(-.12).buffer(.12), V, .5), fill='soft4', fop=.35, stroke='cc', sw=1.2, sop=.5, dash='3 3.6')
cewnik(V, cwC)
spojenie(S, V, 'spx')
S.eg()
S.path('M18 %sL176 %s' % (YR, YR), stroke='bg', sw=4)
S.rect(6, YR, 182, HR, 10, stroke='cc', sw=1, sop=.35)
S.eg()

if BEZ:
    zapisz2(S, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'robocze', S.fid + '.svg'))
    sys.exit()
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_O1_krzywizny_napisy.py'), encoding='utf-8').read())
S.defs = list(dict.fromkeys(S.defs))      # wspólne definicje kadrów B i C
S.body = [q for q in S.body if q]
zapisz2(S, None if '--final' in sys.argv else os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'robocze', S.fid + '.svg'))
