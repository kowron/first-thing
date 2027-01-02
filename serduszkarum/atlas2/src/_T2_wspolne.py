"""Zlecenie T2: wspólna geometria głowy i szyi z LEWEJ strony (nos po lewej stronie rysunku).
Jednostka własna = 1 mm; (0,0) = okolica otworu słuchowego zewnętrznego, x rośnie ku tyłowi, y w dół.
Głowa opisana w płaszczyźnie frankfurckiej, potem lekko odchylona do tyłu (HD) – szyja się odsłania.
Uklad(s, x0, y0) przelicza mm -> jednostki tablicy: X = (x-x0)*s, Y = (y-y0)*s."""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/lib')
from atlaslib import *
from shapely import transform

KAT = math.radians(7); OSX, OSY = 3., 30.
def HD(p):
    x, y = p[0]-OSX, p[1]-OSY; c, s = math.cos(KAT), math.sin(KAT)
    return (OSX+x*c-y*s, OSY+x*s+y*c)
def hd(*p): return [HD(q) for q in p]

class Uklad:
    def __init__(self, s, x0, y0): self.s, self.x0, self.y0 = s, x0, y0; self.f = s/4.1      # f = skala względem tablicy „szyja”
    def __call__(self, p): return ((p[0]-self.x0)*self.s, (p[1]-self.y0)*self.s)
    def l(self, pts): return [self(p) for p in pts]
    def g(self, g): return transform(g, lambda q: np.array([[(a-self.x0)*self.s, (b-self.y0)*self.s] for a, b in q]))

# ------------------------------------------------------------- kształty głowy (płaszczyzna frankfurcka, mm)
PUSZKA = [(-93, -26), (-97.5, -37), (-97, -55), (-89, -78), (-72, -98), (-46, -113), (-15, -119), (16, -117), (46, -105), (69, -84),
          (82, -58), (86, -32), (83, -9), (75, 9), (62, 22), (46, 32), (30, 36), (8, 34), (-12, 28), (-30, 18), (-46, 8), (-66, -6), (-84, -20)]
SUTEK = [(1, 6), (3, 17), (7, 27), (12, 31.5), (17, 28), (22, 17), (28, 6), (26, -4), (12, -6)]
SZCZEKA = [(-90, -24), (-96, -20), (-102.5, -8), (-99, -4), (-94, 6), (-92, 16), (-97.5, 23), (-93, 27), (-93.5, 38), (-84, 41.5), (-66, 42), (-51, 40),
           (-46, 32), (-44, 18), (-48, 4), (-62, -8), (-78, -16)]
JARZMO = [(-79, -22), (-73, -22), (-69, -10), (-62, -2.5), (-48, .5), (-34, -.5), (-18, -3), (-7, -4), (-6, 1.5), (-20, 4), (-36, 6.5), (-50, 9), (-57, 13),
          (-66, 21), (-74, 19), (-81, 9), (-85, 3), (-79, 1.5), (-75, -6), (-76.5, -14)]
OCZODOL = [(-89, -28), (-80, -27), (-75.5, -17), (-74.5, -7), (-79, 1), (-87, 1), (-91, -8), (-92, -19)]
ZUCHWA = [(-14, -4.5), (-8.5, -4), (-6.5, 1), (-9, 9), (-8.5, 24), (-10, 44), (-13, 57), (-19, 64.5), (-28, 68), (-42, 73.5), (-58, 82), (-70, 90), (-79, 95), (-86, 91),
          (-88, 83), (-85, 73), (-88.5, 63), (-91.5, 56.5), (-80, 55), (-62, 55), (-49, 52), (-43.5, 44), (-42, 28), (-42.5, 12), (-38.5, 3), (-34, 6), (-27, 13), (-20, 9), (-17.5, 1)]
CIEMIE = [(-80, -30), (-76, -52), (-58, -76), (-28, -88), (4, -86), (28, -70), (40, -44), (36, -20), (24, -7)]       # kresa skroniowa
# profil skóry głowy: od karku przez szczyt, czoło, nos, usta, brodę
PROFIL = [(83, 24), (91, 0), (93, -30), (88, -62), (74, -91), (49, -112), (16, -125), (-16, -127), (-50, -120), (-77, -105), (-95, -83), (-103, -58), (-104.5, -42),
          (-101, -31), (-101, -24), (-106.5, -11), (-113, 3), (-119, 11), (-119, 17), (-114, 21), (-107.5, 24), (-106.5, 30), (-111, 37.5), (-110.5, 41.5), (-106, 44),
          (-109.5, 47.5), (-109, 53), (-102.5, 59), (-101.5, 65), (-104, 74), (-102.5, 86), (-95.5, 97), (-85, 102)]
SZYJA_P = [(-68, 104), (-63, 108), (-66, 114), (-62, 128), (-56, 146), (-51, 172), (-47, 197), (-52, 212), (-62, 236), (-68, 262)]         # przód szyi (już po odchyleniu)
SZYJA_T = [(128, 262), (128, 172), (108, 163), (90, 150), (77, 128), (71, 100), (72, 68), (78, 44)]                                          # bark i kark

def skora_glowy():
    return ksztalt(hd(*PROFIL)+SZYJA_P+SZYJA_T, 1.2)

# ------------------------------------------------------------- kręgosłup (szyja, mm)
KR = {1: (2, 43, -4), 2: (0.5, 62, 4), 3: (-2, 80.5, 5), 4: (-3, 98.5, 2), 5: (-2, 116.5, -4), 6: (2, 134.5, -10), 7: (8, 153, -16), 8: (16.5, 172.5, -21), 9: (26.5, 194, -24), 10: (37, 216, -25), 11: (47.5, 238, -25)}
def kr(i, x, y):
    cx, cy, a = KR[i]; a = math.radians(a); return (cx+x*math.cos(a)+y*math.sin(a), cy-x*math.sin(a)+y*math.cos(a))
OTW = {i: kr(i, 4.6, -.3) for i in range(1, 8)}          # otwory wyrostków poprzecznych
OTW[1] = (6.5, 44.5); OTW[2] = (5.2, 62.5)

def kosc(P, U, g, r, **kw):
    f = U.f; a = dict(faktura=.34, ziarno=8*f, plamy=1.2, kontur=1.2+.25*f, cien=(3*f, 5*f, 5*f, .32)); a.update(kw)
    P.bryla(U.g(g) if a.pop('mm', True) else g, a.pop('paleta', 'kosc'), r=r*U.s, **a)

def krag(P, U, i, tylko=None):
    """Jeden kręg z boku: trzon, słup stawowy, łuk, wyrostek kolczysty; wyrostek poprzeczny osobno (krag_poprz)."""
    q = lambda *pts: ksztalt([kr(i, *p) for p in pts], .8); h = 7.6 if i < 8 else 8.8; w = 8.2 if i < 8 else 9.6
    if i == 1:
        kosc(P, U, ksztalt([(9, 38), (18, 38.5), (30, 38), (36, 41), (35, 46), (28, 47), (16, 46), (8, 48)], .8), 3.4)
        kosc(P, U, ksztalt([(-8.5, 38.5), (-5, 38), (-4, 43), (-5, 47), (-8.5, 46)], .8), 2)
        kosc(P, U, ksztalt([(-4, 35.5), (4, 34), (10, 36), (11, 43), (9, 50), (0, 51), (-5, 47)], .8), 5); return
    kol = {2: (41, 5), 3: (32, 6), 4: (32, 7), 5: (34, 8), 6: (39, 9), 7: (47, 10)}.get(i, (44, 20)); d, z = kol
    kosc(P, U, q((13, -4), (22, -4+z*.2), (d-6, z-3.6), (d, z-3.2), (d+1.5, z+1.4), (d-3, z+3.4), (22, z*.55+4), (13, 5)), 3.2)
    if i == 2:                                                                                          # trzon obrotnika z zębem
        kosc(P, U, q((-7.5, 8), (-7, -2), (-4.5, -9), (-3.6, -22), (0, -26), (3.2, -22), (4, -9), (8, -3), (9, 7), (0, 7.6)), 5)
    else:
        kosc(P, U, q((-w, -h+1.4), (-w+1.2, -h+.2), (w-1, -h-.6), (w, -h+1), (w-.7, 0), (w, h-1), (w-1, h), (-w+.2, h+1), (-w-.8, h), (-w+.9, 0)), 5)
    kosc(P, U, q((8, -7), (12, -11.5), (18, -8.5), (20, -1), (19.5, 7), (15.5, 11), (9.5, 8), (8, 0)), 4.2)     # wyrostki stawowe
    if i < 8: P.kreska(U.l([kr(i, 9.5, -7.6), kr(i, 14, -10.5), kr(i, 19, -7)]), '#7a5c38', 1.3*U.f, .5)

def krazek(P, U, i):
    """Krążek między kręgiem i oraz i+1."""
    a, b = i, i+1; h = 7.9 if a < 8 else 9
    g = ksztalt([kr(a, -7.6, h if a > 2 else 8.2), kr(a, 7.6, h-.6), kr(b, 7.8, -h+.2), kr(b, -7.6, -h+.6)], .8)
    P.bryla(U.g(g.buffer(.9)), 'chrzastka', r=3*U.s, kontur=.9, plamy=.6)

def poprz(i):
    """Wyrostek poprzeczny (dwa guzki i rynienka z otworem) – nim zakryta jest t. kręgowa."""
    if i == 1: return ksztalt([(1, 40.5), (7, 39.5), (12.5, 42), (13, 47), (8, 50), (2, 48.5)], .8)
    q = lambda *pts: ksztalt([kr(i, *p) for p in pts], .8)
    if i == 2: return q((0, -2.6), (5, -4), (10, -1), (9.6, 3), (5, 4.4), (.4, 3))
    k = {6: 1.18, 7: 1.12}.get(i, 1)
    if i > 7: return q((9, -5), (16, -8), (24, -8), (27, -4), (22, 0), (12, 2))
    return q((-3.2*k, -3.6*k), (.6, -4.4*k), (3, -2.8), (6.6, -3.4), (11, -2.6*k), (12, 1.6*k), (8.4, 4.6*k), (4, 4.2*k), (0, 3.8*k), (-3.2*k, 1*k))

def kregoslup(P, U, od=1, do=10, K=None):
    for i in range(do, od-1, -1): krag(P, U, i)
    for i in range(max(2, od), do): krazek(P, U, i)
    for i in range(od, do+1):
        g = poprz(i); kosc(P, U, g, 2.6, cien=(2*U.f, 3*U.f, 3.5*U.f, .45))
        if i < 8:
            o = OTW[i]; P.dolek(U.g(affinity.scale(Point(o).buffer(1, 16), 2.4, 1.7)), .42, 3*U.f)
        if K is not None: K['pop%d' % i] = U.g(g)

# ------------------------------------------------------------- czaszka, żuchwa
def zeby(P, U, gorne=True, dolne=True):
    sz = [5.2, 4.6, 5.4, 5.6, 5.6, 8.2, 8.2, 7]          # szerokości widziane z boku
    for gora in ([True] if gorne else [])+([False] if dolne else []):
        x = -95.5 if gora else -93.5; y = 40 if gora else 57
        for j, w in enumerate(sz):
            w2 = w*(.55 if j == 0 else .8 if j == 1 else 1); h = (9.6, 8.6, 10, 8, 7.6, 7, 6.6, 6)[j]
            s = 1 if gora else -1; c = x+w2/2; yy = y+(0 if j < 3 else .6)
            g = ksztalt(hd((c-w2*.36, yy-3*s), (c-w2*.5, yy+h*.45*s), (c-w2*.42, yy+h*.9*s), (c, yy+h*(1.02 if j != 2 else 1.12)*s), (c+w2*.42, yy+h*.9*s), (c+w2*.5, yy+h*.45*s), (c+w2*.36, yy-3*s)), .5)
            P.bryla(U.g(g), ('#b9ae94', '#f3ecdc', '#fffef9', '#75674a'), r=2.2*U.s, kontur=1.1, cien=(1.5, 2, 2, .2)); x += w2

def czaszka(P, U, K=None):
    kosc(P, U, ksztalt(hd(*PUSZKA), 1.5), 16, faktura=.25, ziarno=14*U.f, wyp=.8)
    f = U.f; kr_ = lambda pts, w=1.5, o=.5: P.kreska(U.l(hd(*pts)), '#7a5c38', w*f, o)
    # skrzydło większe kości klinowej, dół skroniowy
    P.plama(U.g(ksztalt(hd((-76, -22), (-66, -44), (-46, -58), (-20, -56), (4, -40), (14, -16), (-4, -8), (-30, -6), (-56, -4)), 1.5)), '#8a6a44', .16, 9*f)
    kr_(CIEMIE, 2.2, .45)
    kr_([(-34, -117), (-38, -104), (-43, -90), (-42, -72), (-48, -56), (-50, -42)], 1.5); kr_([(-50, -42), (-34, -52), (-12, -56), (10, -46), (24, -26), (27, -10)], 1.5)
    kr_([(62, -91), (58, -74), (48, -56), (44, -36), (34, -18), (28, -6)], 1.6); kr_([(-50, -42), (-62, -34), (-74, -26)], 1.3)
    kr_([(28, 4), (44, 16), (60, 17), (76, 6)], 2.2, .4)
    kosc(P, U, ksztalt(hd((-46, 6), (-41, 8), (-38, 22), (-38, 36), (-41, 38), (-45, 30), (-48, 18)), 1), 3, wyp=.8)     # wyrostek skrzydłowaty
    kosc(P, U, ksztalt(hd(*SZCZEKA), 1), 10)
    P.dolek(U.g(ksztalt(hd(*OCZODOL), 1)), .75, 6*f); P.plama(U.g(ksztalt(hd(*OCZODOL), 1).buffer(-2)), '#6b4a31', .35, 5*f)
    P.dolek(U.g(ksztalt(hd((-79, 15), (-76, 14), (-75, 17), (-78, 18)), .6)), .6, 2*f)
    kosc(P, U, ksztalt(hd(*SUTEK), 1), 7, faktura=.4, cien=None, wtop=(U.g(ksztalt(hd((-10, -16), (34, -16), (34, 9), (20, 11), (2, 9), (-10, 6)), 1)), 3.2*U.s))
    kosc(P, U, ksztalt(hd(*JARZMO), .8), 3.4)
    P.dolek(U.g(ksztalt(hd((-3.6, -1), (0, -5), (3.6, -1), (3, 4.5), (-2, 5)), .6)), .85, 3*f)          # otwór słuchowy zewnętrzny

def rylec(P, U):
    g = szereg(hd((-1, 12), (-5, 24), (-11, 36), (-16, 46)), [2.6, 2.1, 1.6, .9], 1.); kosc(P, U, g, 2); return g

def zuchwa(P, U, g=None):
    z = g or ksztalt(hd(*ZUCHWA), .8); kosc(P, U, z, 6.5, cien=(4*U.f, 6*U.f, 7*U.f, .36))
    P.kreska(U.l(hd((-43, 44), (-50, 60), (-62, 70), (-74, 78))), '#7a5c38', 2.*U.f, .28)
    P.dolek(U.g(affinity.scale(Point(HD((-68, 74))).buffer(1, 14), 1.8, 1.4)), .75, 2.5*U.f)
    P.plama(U.g(ksztalt(hd((-30, 38), (-16, 36), (-16, 54), (-30, 60)), 1)), '#8a6a44', .14, 7*U.f)
    return z

# ------------------------------------------------------------- krtań, kość gnykowa, tarczyca
GNYK_T = [(-55, 90), (-50, 87), (-44, 88.5), (-42.5, 93), (-45, 97.5), (-51, 98.5), (-55.5, 95)]
GNYK_R = ([(-45, 93), (-36, 92), (-26, 89.5), (-15.5, 86)], [3.1, 2.1, 1.7, 2.2])
TARCZ = [(-56, 107), (-48, 102.5), (-34, 101), (-22, 102), (-17.5, 105), (-17, 118), (-19, 131), (-27, 134.5), (-36, 135), (-44, 137), (-52, 135), (-56, 126), (-61.5, 115), (-60.5, 110)]
PIERSC = [(-50, 141), (-44, 140), (-36, 137.5), (-28, 134), (-21, 131), (-17.5, 134), (-18, 150), (-26, 152), (-38, 150), (-49, 149)]
TCH = [(-34, 148), (-31, 168), (-24, 192), (-13, 218), (0, 248)]
PLAT = [(-34, 121), (-29, 118.5), (-24, 124), (-21, 138), (-20, 154), (-23, 168), (-29, 171), (-36, 165), (-41, 156), (-44, 150), (-42, 143), (-38.5, 134)]
GRUCZ = ('#7f3f33', '#b96f59', '#e6af97', '#53261d')

def gnyk(P, U, K=None):
    r = szereg(*GNYK_R, 1.); kosc(P, U, r, 2); 
    kosc(P, U, ksztalt(GNYK_T, .6), 4)
    kosc(P, U, szereg([(-45, 90), (-42.5, 86), (-41, 82.5)], [1.8, 1.4, .9], .8), 1.4)
    if K is not None: K['gnyk_r'] = U.g(r); K['gnyk'] = U.g(ksztalt(GNYK_T, .6))

def krtan(P, U, K, dol=248, zwieracz=True):
    f = U.f
    # przełyk i tchawica
    ce = [(-18, 146), (-14, 168), (-6, 192), (6, 218), (20, 248)]
    P.bryla(U.g(szereg(ce, [7, 7, 7.2, 7.4, 7.6], 2)), 'miesien', r=6*U.s, wlokna=[U.l([(x+d, y) for x, y in ce]) for d in (-5, -3.4, -1.6, 0, 1.4, 3, 5)]*4, w_moc=.7, cien=(4*f, 6*f, 6*f, .25))
    P.bryla(U.g(szereg(TCH, [9.6, 9.6, 9.6, 9.8, 10], 2)), 'blona', r=8*U.s, cien=(4*f, 6*f, 6*f, .3))
    c = krzywa(TCH, 1.); s = dlugosci(c); d = 6.
    while d < s[-1]-2:
        j = min(range(len(c)), key=lambda i: abs(s[i]-d)); a, b = c[j], c[min(len(c)-1, j+2)]; l = math.dist(a, b) or 1; t = ((b[0]-a[0])/l, (b[1]-a[1])/l); n = (t[1], -t[0])
        q = [(a[0]-n[0]*w+t[0]*e, a[1]-n[1]*w+t[1]*e) for w, e in ((-9.9, .4), (-5, 0), (0, -.2), (5, 0), (8, .6))]
        q = [(2*a[0]-x, 2*a[1]-y) for x, y in q]
        P.bryla(U.g(szereg(q, [1.7, 1.9, 1.9, 1.8, 1.2], .8)), 'chrzastka', r=1.8*U.s, kontur=.9, cien=(1.5*f, 2.5*f, 2*f, .25)); d += 6.2
    # błona tarczowo-gnykowa
    P.bryla(U.g(ksztalt([(-52, 96), (-40, 94), (-18, 88), (-17, 104), (-34, 104), (-52, 107)], 1)), 'blona', r=4*U.s, wyp=.4, wlokna=[U.l([(x, 92), (x+1, 106)]) for x in range(-50, -16, 2)], w_moc=.5, kontur=1)
    kosc(P, U, ksztalt(PIERSC, .8), 5, paleta='chrzastka', faktura=.12)
    K['pt'] = P.miesien(U.l([(-37, 148.5), (-44, 143.5), (-47, 137.5)]), U.l([(-22, 145), (-26, 139), (-31, 133.5)]), n=16, sciegna=(.03, .05), w_moc=.9, r=2.4*U.s, cien=(2*f, 3*f, 3*f, .25))    # m. pierścienno-tarczowy
    kosc(P, U, szereg([(-18, 106), (-16, 98), (-15.5, 92.5)], [1.9, 1.5, 1.2], .8), 1.4, paleta='chrzastka', faktura=.1)
    kosc(P, U, szereg([(-18.5, 129), (-18.5, 137), (-20, 142)], [1.9, 1.5, 1.4], .8), 1.4, paleta='chrzastka', faktura=.1)
    kosc(P, U, ksztalt(TARCZ, .8), 8, paleta='chrzastka', faktura=.12)
    P.kreska(U.l([(-20, 105), (-27, 113), (-31, 122), (-36, 132)]), '#4c6266', 2*f, .5)
    gnyk(P, U, K)

def tarczyca(P, U, K):
    f = U.f; g = ksztalt(PLAT, .8)
    P.bryla(U.g(szereg([(-40, 153), (-47, 154.5), (-51, 154)], [4.4, 4, 3.4], .8)), GRUCZ, r=3.5*U.s, faktura=1.1, ziarno=4*f)
    P.bryla(U.g(g), GRUCZ, r=7*U.s, faktura=.75, ziarno=7*f, plamy=1.6, cien=(4*f, 6*f, 6*f, .35)); K['tarczyca'] = U.g(g)
    P.kreska(U.l([(-36, 130), (-31, 142), (-29, 158)]), '#6d3528', 1.4*f, .3); P.kreska(U.l([(-28, 126), (-26, 140), (-33, 152)]), '#6d3528', 1.2*f, .25)

MI = ('#7a302c', '#c67a6c', '#f0bfae', '#5a2422')        # mięsień (odrobinę żywszy)
CIE = ('#7a2f2b', '#b2564c', '#dd9a8a', '#55201e')       # świeży przekrój mięśnia
def miesien(P, U, L, R, sc=(0, 0), n=26, r=None, ciecie='', **kw):
    """Mięsień między krawędziami L i R (mm). ciecie: 'p' i/lub 'k' = przekrój mięśnia na początku / końcu (kikut)."""
    f = U.f; a = dict(w_moc=.9, cien=(4*f, 6*f, 6*f, .28)); a.update(kw)
    w = min(math.dist(L[len(L)//2], R[len(R)//2]), 40)
    g = P.miesien(U.l(L), U.l(R), a.pop('paleta', MI), n=n, sciegna=sc, r=(r or w*.42)*U.s, **a)
    for z in ciecie:
        i = 0 if z == 'p' else -1; j = 1 if z == 'p' else -2; p, q = L[i], R[i]; m = ((p[0]+q[0])/2, (p[1]+q[1])/2); m2 = ((L[j][0]+R[j][0])/2, (L[j][1]+R[j][1])/2)
        l = math.dist(m, m2) or 1; dx, dy = (m[0]-m2[0])/l, (m[1]-m2[1])/l; h = min(3.2, .2*math.dist(p, q)+.6)
        lens = ksztalt([p, ((p[0]*3+q[0])/4+dx*h, (p[1]*3+q[1])/4+dy*h), (m[0]+dx*h*1.25, m[1]+dy*h*1.25), ((p[0]+q[0]*3)/4+dx*h, (p[1]+q[1]*3)/4+dy*h), q, (m[0]-dx*h*.8, m[1]-dy*h*.8)], .5)
        P.bryla(U.g(lens), CIE, r=1.3*U.s, wyp=.6, faktura=1.4*f, ziarno=3.2*f, kontur=1.2)
    return g
def przekroj_kosci(P, U, x, y, a, b, kat):
    g = U.g(affinity.rotate(affinity.scale(Point(x, y).buffer(1, 20), a, b), kat)); P.bryla(g, 'kosc', r=.8*U.s, kontur=1.2)
    P.bryla(g.buffer(-.7*U.s), ('#b98f63', '#e7cfa0', '#f6e6c4', '#94703f'), r=4, wyp=.4, faktura=2.6, ziarno=3, kontur=.8)

class Tab(Tablica):
    """Tablica z gładkim ujściem gałęzi leżącej BLIŻEJ patrzącego niż pień (z gałęzi > z pnia): wycina z gałęzi światło pnia przy odejściu,
    więc nie widać okrągłej „czapki” na pniu, a obrys pnia otwiera się w ujściu."""
    def naczynie(self, id_, *a, scal=(), **k):
        cz = super().naczynie(id_, *a, **k)          # scal = [(część, s0, s1)]: dodatkowe odcinki, z którymi gałąź ma się zlać (np. drugi człon rozwidlenia)
        if 'od' in cz and cz['od'][0]['z'] < cz['z']:
            rod, s = cz['od']; w = float(cz['r'][0])*2+18
            cz['czyst'] = Tablica._obrys(self, rod, max(0, s-w), min(rod['s'][-1], s+w), .80, .17)
            cz['czyst'] = unary_union([cz['czyst']]+[Tablica._obrys(self, c, a_, b_, .80, .17) for c, a_, b_ in scal])
            if cz['od'][0].get('czyst') is not None: cz['czyst'] = cz['czyst'].difference(cz['od'][0]['czyst'])
        return cz
    def _obrys(self, cz, *a, **k):
        g = super()._obrys(cz, *a, **k)
        return g.difference(cz['czyst']) if cz.get('czyst') is not None and not g.is_empty else g

SKW = ('#cf9f84', '#f0cfb8', '#fdeadb', '#94664c')       # skóra pełniejsza (ucho, nos, powieki)
WARGI = ('#b87268', '#dfa698', '#f6d4c8', '#8c4b45')
def ucho(P, U, K=None):
    f = U.f; q = lambda *p: U.g(ksztalt(hd(*p), .5))
    g = q((-6, -9), (-3.5, -21), (5, -30), (16, -31), (25, -24), (27.5, -11), (24, 3), (17.5, 13), (13, 23), (6, 28.5), (0, 26), (-3, 17), (-6.5, 9), (-9.5, 3), (-8.5, -4))
    P.bryla(g, SKW, r=4.2*U.s, kontur=1.6, cien=(5*f, 8*f, 8*f, .4), wyp=.9)
    P.dolek(q((1, -21), (10, -26), (19, -22), (22.5, -10), (19.5, 1), (14.5, 8), (17, -3), (16.5, -13), (10, -19)), .34, 4*f)      # rowek obrąbka
    P.dolek(q((4, -17), (10, -18.5), (12.5, -13), (6, -13)), .25, 3*f)
    P.dolek(q((-2, -9), (6, -11), (13, -6), (13.5, 2), (9, 9), (2, 11), (-2.5, 6), (-1, 1)), .55, 6*f)                             # muszla
    P.bryla(q((-9, -4), (-4.5, -4), (-2.2, 0), (-4, 5), (-8.5, 5)), SKW, r=2*U.s, kontur=1.1)                                       # skrawek
    P.plama(q((-2.4, -3), (1, -3.4), (2.4, 1), (0, 5), (-3, 4)), '#5a3424', .62, 2*f)
    P.kreska(U.l(hd((-4, -13), (3, -11.5), (9, -12))), '#8d5f47', 2.4*f, .5); P.kreska(U.l(hd((2, 12), (8, 12), (14, 7))), '#8d5f47', 2*f, .4)
    if K is not None: K['ucho'] = g
    return g
