"""Wspólne dla zlecenia O5 (opłucna, granice opłucnej, śródpiersie): przestrzenny model klatki piersiowej w cm.
x + ku lewej stronie ciała, y + ku przodowi, h = wysokość (układ T1: H_TH(1) = 147 … H_TH(12) = 120).
Powierzchnia żebrowa S(poziom, kąt): poziom 4 = żebro 4, 4.5 = 4. przestrzeń międzyżebrowa; kąt 0 = kręgosłup, 90 = linia pachowa, 180 = mostek.
Wszystkie widoki (przód, tył, bok) liczone są z tego samego modelu, więc granice zgadzają się między ujęciami."""
from _T1_wspolne import *
from _O4_wspolne import tkanka, siatka, szczelina, PLUCO, PLUCO2, PLUCO3, OSK, WEZEL, T_PL, Z_PL, rura_przekroj, oskrzele_przekroj, wezel, tnij, czesc_z, dziel, przedluz
from atlaslib import _smo, _hex
from shapely import transform as _tr

# stałe barwy trzech tablic
C_SC, C_PL, C_JA, C_PO = '#2c8f86', '#a8508c', '#1d2a44', '#d9a441'      # opłucna ścienna, płucna, jama, powięź wewnątrzpiersiowa
SCIENNA = ('#1f6a66', '#58aea4', '#c9ece4', '#174c4a')
PLUCNA  = ('#7a3667', '#bd74a6', '#f0cde4', '#5a2349')
WOREK   = ('#6fa39d', '#bfe0d8', '#f1fbf7', '#3f7570')
PRZEPONA = ('#8a4540', '#cf9184', '#f3cbbb', '#642f2c')
OSIERDZIE = ('#b9905a', '#ecd2a2', '#fdf2d8', '#7d5c31')
SERCE   = ('#8a3f3b', '#cf8379', '#f3c4b4', '#5e2624')
TK = ('#b98f7c', '#ecd5c5', '#fdf3ea', '#8b6452')

RAD = math.pi/180
# przód: głębokość (y) końca kostnego żebra; tył: y najdalej wysuniętej części
Y_F = {1: 6.6, 2: 8.5, 3: 9.9, 4: 10.9, 5: 11.6, 6: 12.0, 7: 12.0, 8: 11.4, 9: 10.4, 10: 9.0, 11: 8.2, 12: 7.4}
Y_KR = {1: 1.9, 2: 1.2, 3: .6, 4: .1, 5: -.2, 6: -.35, 7: -.35, 8: -.2, 9: .1, 10: .5, 11: 1.0, 12: 1.6}     # środek trzonu
CH = {1: [(4.4, 141.0), (3.4, 141.3), (2.4, 141.3)], 2: [(6.0, 136.6), (4.2, 137.6), (1.7, 138.3)], 3: [(7.0, 132.6), (4.8, 133.7), (1.75, 135.3)], 4: [(7.9, 128.9), (5.4, 130.4), (1.85, 132.6)],
      5: [(8.8, 125.3), (6.4, 126.5), (3.8, 128.9), (1.95, 130.5)], 6: [(9.7, 121.9), (7.6, 122.0), (4.7, 125.0), (1.9, 128.8)], 7: [(10.7, 118.6), (9.0, 118.0), (6.4, 120.0), (3.6, 124.0), (1.4, 127.7)],
      8: [(11.6, 115.8), (10.2, 115.3), (8.6, 116.1), (6.9, 118.8)], 9: [(12.0, 113.4), (11.1, 112.6), (10.0, 113.2), (9.1, 115.0)], 10: [(11.9, 111.3), (11.5, 110.8), (11.0, 111.3), (10.5, 112.6)]}
def y_most(h):                       # przednia ściana (mostek) w linii pośrodkowej
    return float(np.interp(h, [124.4, 127.6, 133, 138.3, 142.6], [12.2, 12.4, 11.6, 10.2, 7.7]))
def _rz(i):
    """(a, m, b, H, hf, s1) żebra i."""
    a = {11: 11.7, 12: 11.2}.get(i) or ZEBRA[i][0]; xf = {11: 11.0, 12: 10.2}.get(i) or ZEBRA[i][1]; hf = {11: 109.6, 12: 107.4}.get(i) or ZEBRA[i][2]
    f1 = math.pi-math.asin(min(1, xf/a)); yp = Y_KR[i]-2.1; b = (Y_F[i]-yp)/(1-math.cos(f1))
    return a, yp+b, b, H_TH(i)+.6, hf, 1-math.cos(f1)
_RZ = {i: _rz(i) for i in range(1, 13)}
def _naz(i, f):
    a, m, b, H, hf, s1 = _RZ[i]; s = (1-math.cos(f))/s1
    return (a*math.sin(f), m-b*math.cos(f), H+(hf-H)*max(0, s)**.85+.55*math.sin(math.pi*min(1, f/(math.pi/2)))*max(0, 1-f/(math.pi/2))**.5)
def S3(L, kat, wgl=.45, s=1):
    """Punkt wewnętrznej powierzchni klatki: poziom L, kąt w stopniach; wgl – odsunięcie do środka (cm); s = −1 strona prawa."""
    f = kat*RAD; i = int(max(1, min(11, math.floor(L)))); t = L-i
    p, q = _naz(i, f), _naz(i+1, f); x, y, h = (p[j]*(1-t)+q[j]*t for j in range(3)); m = _RZ[i][1]*(1-t)+_RZ[i+1][1]*t
    x -= wgl*math.sin(f); y += wgl*math.cos(f); return (s*x, y, h)
def przod_y(x, h):
    """y przedniej ściany nad punktem (x, h): od mostka łagodnie w bok do końców kostnych."""
    x = abs(x); L = min(10., max(1., float(np.interp(-h, [-ZEBRA[i][2] for i in range(1, 11)], range(1, 11)))))
    i = int(min(9, math.floor(L))); t = L-i; xf, yf = ZEBRA[i][1]*(1-t)+ZEBRA[i+1][1]*t, Y_F[i]*(1-t)+Y_F[i+1]*t; ym = y_most(h)
    if x <= xf: u = max(0, x-1.5)/(xf-1.5) if xf > 1.5 else 1; return ym*(1-u*u)+yf*u*u
    a = _RZ[i][0]*(1-t)+_RZ[i+1][0]*t; u = min(1, (x-xf)/(a-xf)); m = _RZ[i][1]*(1-t)+_RZ[i+1][1]*t; return yf-(yf-m)*u*u
def P3(x, h, wgl=.3): return (x, przod_y(x, h)-wgl, h)
def hx(L, x):
    """Wysokość żebra / przestrzeni L z przodu w odległości x od linii pośrodkowej (kość + chrząstka)."""
    def h1(i):
        q = [(a, b) for a, b in CH.get(i, [])]; a = _RZ[i][0]
        kosc = [(_naz(i, f*RAD)[0], _naz(i, f*RAD)[2]) for f in range(90, int(180-math.degrees(math.asin(min(1, (CH[i][0][0] if i in CH else 11)/a))))+1, 3)]
        c = krzywa(kosc[:-1]+q, .1) if q else kosc
        return min(c, key=lambda p: abs(p[0]-x))[1]
    i = int(math.floor(L)); t = L-i; return h1(i)*(1-t)+(h1(min(12, i+1))*t if t else 0)
def tyl_kat(L, x):
    """Kąt, pod którym powierzchnia poziomu L leży z tyłu w odległości x od linii pośrodkowej."""
    i = int(max(1, min(11, math.floor(L)))); t = L-i; a = _RZ[i][0]*(1-t)+_RZ[i+1][0]*t; return math.degrees(math.asin(min(1, x/a)))
def H_KOL(i): return H_TH(i)-float(np.interp(i, [1, 2, 3, 5, 8, 10, 12], [1.2, 1.5, 1.9, 2.7, 2.8, 2.0, 1.1]))      # wierzchołek wyrostka kolczystego

def zebro3(i, od=6, do=None, n=26):
    """Oś kostnej części żebra w 3D (strona lewa)."""
    f1 = {11: 88, 12: 50}.get(i) or 180-math.degrees(math.asin(min(1, ZEBRA[i][1]/ZEBRA[i][0]))); do = min(do or f1, f1)
    fs = np.linspace(od, do, n); w = [_naz(i, f*RAD) for f in fs]
    if od < 12: w = [(1.6, Y_KR[i]-.4, H_TH(i)+.75)]+[p for p in w if p[0] > 2.4]
    return w
def chrz3(i): return [(x, przod_y(x, h)+.1, h) for x, h in krzywa(CH[i], .4)]
MOSTEK = {'rekojesc': [(-3.0, 142.4), (-1.6, 143.0), (0, 142.6), (1.6, 143.0), (3.0, 142.4), (2.7, 140.7), (1.7, 138.4), (-1.7, 138.4), (-2.7, 140.7)],
          'trzon': [(-1.55, 138.15), (1.55, 138.15), (1.75, 134), (2.05, 130.4), (1.25, 127.6), (-1.25, 127.6), (-2.05, 130.4), (-1.75, 134)], 'mieczyk': [(-.85, 127.5), (.85, 127.5), (.6, 125.6), (.15, 124.2), (-.35, 125.4)]}

# ---------------------------------------------------------------- granice (Bochenek t. IV s. 148–155), 3D; s = −1 prawa, +1 lewa
def gl3(q, krok=.35):
    """Gładka krzywa przez punkty 3D."""
    a = np.array(q, float); d = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(a, axis=0), axis=1)**.5)]); n = len(a)
    m = np.zeros_like(a); m[1:-1] = (a[2:]-a[:-2])/(d[2:]-d[:-2])[:, None]; m[0] = (a[1]-a[0])/(d[1]-d[0]); m[-1] = (a[-1]-a[-2])/(d[-1]-d[-2])
    w = []
    for i in range(n-1):
        H_ = d[i+1]-d[i]; k = max(2, int(np.linalg.norm(a[i+1]-a[i])/krok))
        for t in np.arange(k)/k:
            w.append((2*t**3-3*t*t+1)*a[i]+(t**3-2*t*t+t)*H_*m[i]+(3*t*t-2*t**3)*a[i+1]+(t**3-t*t)*H_*m[i+1])
    return [tuple(p) for p in w]+[tuple(a[-1])]
X_SUT, X_PRZ, X_LOP = 9.3, 5.4, 8.9          # linia sutkowa, przymostkowa, łopatkowa (cm od linii pośrodkowej)
def granica_przednia(s):
    if s < 0: q = [(-2.4, 141.9), (-1.5, 140.6), (-.35, 139.2), (.3, 138.0), (.38, 135.5), (.32, 132.8), (.05, 130.9), (-.45, 129.4), (-1.15, 128.0)]
    else:     q = [(2.4, 141.9), (1.75, 140.6), (1.0, 139.2), (.62, 138.0), (.58, 135.5), (.62, 132.8), (1.5, 131.2), (2.75, 129.6), (3.5, 128.2), (4.0, 126.6)]
    return gl3([P3(x, h) for x, h in q])
def granica_dolna(s, d=0.):
    """Od końca linii przedniej do kręgosłupa; po lewej nieco niżej."""
    z = .45 if s > 0 else 0
    q = [P3(-1.15, 128.0), P3(-2.7, 125.6), P3(-5.4, 121.0)] if s < 0 else [P3(4.0, 126.6), P3(5.0, 123.8), P3(6.8, 119.9)]
    q += [P3(s*X_SUT, hx(7.5, X_SUT)-z)]
    q += [(x, y, h-z*v) for (x, y, h), v in ((S3(8.2, 116, s=s), 1), (S3(9.45, 90, s=s), 1), (S3(10.6, 66, s=s), 1), (S3(11, tyl_kat(11, X_LOP), s=s), .4))]
    q += [(s*5.2, Y_KR[11]-1.6, H_TH(12)+.35-z), (s*1.75, Y_KR[12]-.5, H_TH(12)-z)]
    return gl3(q)
def pluco_przednia(s):
    if s < 0: q = [(-3.3, 141.7), (-2.6, 140.4), (-1.75, 138.6), (-1.35, 136.6), (-1.35, 133), (-1.45, 131.0), (-1.9, 129.4), (-2.9, 128.0)]
    else:     q = [(3.3, 141.7), (2.7, 140.4), (1.95, 138.6), (1.55, 136.6), (1.6, 133.6), (2.3, 132.0), (4.2, 131.0), (5.6, 129.3), (5.9, 127.3), (5.2, 125.6), (4.75, 124.6)]
    return gl3([P3(x, h, .55) for x, h in q])
def pluco_dolna(s, wdech=False):
    z = .4 if s > 0 else 0; f = 1.5
    if not wdech:
        q = [P3(-2.9, 128.0, .55), P3(-4.7, 126.0, .55), P3(-7.0, 123.4, .55)] if s < 0 else [P3(4.75, 124.6, .55), P3(6.8, 122.6, .55)]
        q += [P3(s*X_SUT, hx(6, X_SUT)-.15-z, .55)]
        w = ((S3(6.75, 116, .7, s), 1), (S3(8, 90, .7, s), 1), (S3(8.95, 66, .7, s), 1), (S3(9.75, tyl_kat(9.75, X_LOP), .7, s), .7)); k = H_KOL(10)
    else:
        q = [P3(-1.7, 128.2, .5), P3(-3.6, 125.8, .5), P3(-6.2, 122.4, .5)] if s < 0 else [P3(4.4, 125.6, .5), P3(6.8, 121.4, .5)]
        q += [P3(s*X_SUT, hx(7, X_SUT)+.55-z, .5)]
        w = ((S3(7.3, 116, .6, s), 1), (S3(8.5, 90, .6, s), 1), (S3(9.6, 66, .6, s), 1), (S3(10.5, tyl_kat(10.5, X_LOP), .6, s), .7)); k = H_KOL(11)
    q += [(x, y, h-z*v) for (x, y, h), v in w]+[(s*4.6, Y_KR[10]-1.7, k+.35-z*.6), (s*1.9, Y_KR[10]-.6, k-z*.6)]
    return gl3(q)
def skosna(s):
    """Wyrostek kolczysty Th3 → wzdłuż 4. żebra → linia pachowa: 4. przestrzeń → sutkowa: 5. przestrzeń → przymostkowa: 6. chrząstka."""
    q = [(s*2.0, Y_KR[3]-.8, H_KOL(3)), S3(4.0, tyl_kat(4, 5.2), .7, s), S3(4.05, tyl_kat(4, 8.9), .7, s), S3(4.2, 68, .7, s), S3(4.5, 95, .7, s), S3(4.85, 112, .7, s), P3(s*X_SUT, hx(5.5, X_SUT), .55), P3(s*7.2, hx(5.85, 7.2), .55), P3(s*X_PRZ, hx(6, X_PRZ), .55)]
    return gl3(q)
def pozioma():
    return gl3([S3(4.5, 95, .7, -1), S3(4.3, 112, .7, -1), P3(-8.6, hx(4.12, 8.6), .55), P3(-5.4, hx(4, 5.4), .55), P3(-1.4, hx(4, 1.9)+.1, .55)])

# ---------------------------------------------------------------- widoki
class Widok:
    """rodzaj: 'przod' (prawa strona ciała po lewej), 'tyl', 'prawy' (z prawej strony; przód po prawej), 'lewy' (przód po lewej)."""
    def __init__(self, rodzaj, x0, y0, s, h0=149.): self.r, self.x0, self.y0, self.s, self.h0 = rodzaj, x0, y0, s, h0
    def __call__(self, p):
        u = {'przod': p[0], 'tyl': -p[0], 'prawy': p[1], 'lewy': -p[1]}[self.r]
        return (self.x0+u*self.s, self.y0+(self.h0-p[2])*self.s)
    def L(self, q): return [self(p) for p in q]
    def xh(self, x, h): return self((x, 0, h))
    def yh(self, y, h): return self((0, y, h))
def odb3(q): return [(-x, y, h) for x, y, h in q]
