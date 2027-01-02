"""Siatka mózgu ze wzoru, bez cudzych modeli. Wynik: siatka.npz

Półkula i móżdżek to pola odległości (elipsoidy zlane w jedną bryłę).
Zakręty rosną na powierzchni półkuli z równania Swifta-Hohenberga,
a najważniejsze bruzdy (boczna, środkowa, czołowe, ciemieniowa, skroniowe)
są zadane krzywymi, żeby układ płatów był prawdziwy.
Osie: x do przodu, y w bok (y > 0 to strona widoczna), z w górę.
"""
import numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sl
from scipy.interpolate import CubicSpline
from scipy.ndimage import gaussian_filter
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
from skimage import measure

rng = np.random.default_rng(11)

# ---- bryły -------------------------------------------------------------
def elipsoida(P, srodek, r, obrot=0):
    q = P - np.array(srodek)
    if obrot:
        a = np.radians(obrot)
        q = np.stack([q[..., 0]*np.cos(a) + q[..., 2]*np.sin(a), q[..., 1],
                      -q[..., 0]*np.sin(a) + q[..., 2]*np.cos(a)], -1)
    r = np.array(r)
    k0 = np.linalg.norm(q/r, axis=-1); k1 = np.linalg.norm(q/r**2, axis=-1) + 1e-9
    return k0*(k0 - 1)/k1

def suma(a, b, k):
    h = np.clip(.5 + .5*(b - a)/k, 0, 1)
    return b*(1 - h) + a*h - k*h*(1 - h)

def czesc_wspolna(a, b, k): return -suma(-a, -b, k)

def krata(lo, hi, s):
    osie = [np.arange(l, h, s) for l, h in zip(lo, hi)]
    return np.stack(np.meshgrid(*osie, indexing='ij'), -1)

# ---- działania na siatce -------------------------------------------------
def powierzchnia(f, lo, s):
    v, t, _, _ = measure.marching_cubes(f, 0, spacing=(s,)*3); v = v + np.array(lo)
    obj = np.einsum('ij,ij->i', v[t[:, 0]], np.cross(v[t[:, 1]], v[t[:, 2]])).sum()
    return v, (t if obj > 0 else t[:, ::-1])

def laplasjan(v, t):
    n = len(v); I, J, W = [], [], []; A = np.zeros(n)
    for a, b, c in ((0, 1, 2), (1, 2, 0), (2, 0, 1)):
        i, j, k = t[:, a], t[:, b], t[:, c]; u, w = v[i] - v[k], v[j] - v[k]
        cr = np.linalg.norm(np.cross(u, w), axis=1) + 1e-12
        cot = np.clip((u*w).sum(1)/cr, -.5, 5)*.5
        I += [i, j]; J += [j, i]; W += [cot, cot]; np.add.at(A, i, cr/6)
    W = sp.coo_matrix((np.concatenate(W), (np.concatenate(I), np.concatenate(J))), (n, n)).tocsr()
    return sp.diags(np.asarray(W.sum(1)).ravel()) - W, A

def normalne(v, t):
    fn = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); N = np.zeros_like(v)
    for i in range(3): np.add.at(N, t[:, i], fn)
    return N/(np.linalg.norm(N, axis=1, keepdims=True) + 1e-12)

def wygladz(v, t, h):
    L, A = laplasjan(v, t); lu = sl.splu((sp.diags(A) + h*L).tocsc())
    return np.stack([lu.solve(A*v[:, i]) for i in range(3)], 1)

# ---- półkula ---------------------------------------------------------------
s = .0115; lo = (-1.05, -.12, -.6); P = krata(lo, (1.05, .85, .95), s)
f = elipsoida(P, (-.01, 0, .2), (.86, .66, .62))
f = suma(f, elipsoida(P, (.42, .2, .12), (.45, .36, .40)), .08)      # płat czołowy
f = suma(f, elipsoida(P, (-.58, .18, .10), (.38, .32, .34)), .08)    # płat potyliczny
f = czesc_wspolna(f, -(P[..., 2] + .17), .10)                        # płaska podstawa
skron = suma(elipsoida(P, (.04, .38, -.15), (.52, .21, .185), -10),
             elipsoida(P, (.36, .36, -.225), (.21, .18, .15), -14), .10)
f = suma(f, skron, .045)                                             # płat skroniowy
f = czesc_wspolna(f, .0 - P[..., 1], .06)                            # gładka strona przyśrodkowa
v, t = powierzchnia(gaussian_filter(f, 1), lo, s); v = wygladz(v, t, 4e-4)
print('półkula', v.shape, flush=True)

BRUZDY = {  # x, z na widoku z boku
 'boczna':      [(.50, -.10), (.30, -.045), (.05, .0), (-.18, .07), (-.33, .17)],
 'srodkowa':    [(-.12, .80), (-.05, .62), (.03, .44), (.06, .28), (.11, .12)],
 'przedsrodk':  [(.14, .72), (.19, .52), (.22, .36), (.29, .16)],
 'zasrodk':     [(-.31, .72), (-.23, .52), (-.16, .34), (-.10, .18)],
 'czolowa_g':   [(.24, .60), (.42, .56), (.58, .45), (.72, .30)],
 'czolowa_d':   [(.24, .33), (.44, .30), (.62, .19), (.74, .05)],
 'srodciem':    [(-.21, .45), (-.38, .44), (-.56, .36), (-.74, .22)],
 'skron_g':     [(.42, -.20), (.26, -.175), (.02, -.12), (-.22, -.05), (-.42, .08), (-.52, .24)],
 'skron_d':     [(.10, -.265), (-.12, -.215), (-.36, -.13), (-.58, -.02)],
}
def krzywa(c, n=80):
    c = np.array(c, float); q = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]
    qq = np.linspace(0, q[-1], n); o = CubicSpline(q, c)(qq)
    g = np.gradient(o, axis=0); g /= np.linalg.norm(g, axis=1, keepdims=True); ph = c.sum()*17
    w = .016*np.sin(qq*22 + ph) + .008*np.sin(qq*43 + ph*2)
    return o + np.c_[-g[:, 1], g[:, 0]]*w[:, None]

def odleglosc(c):
    d, _ = cKDTree(krzywa(c)).query(v[:, [0, 2]]); d[v[:, 1] < .10] = 9; return d

N = normalne(v, t); D = {k: odleglosc(c) for k, c in BRUZDY.items()}
zadane = np.max([np.exp(-(d/.022)**2) for d in D.values()], 0)

L, A = laplasjan(v, t); K = sp.diags(1/A) @ L
FALA, r, dt = .158, .5, .6                       # FALA: szerokość zakrętu z bruzdą
B = sp.identity(len(v)) - K/(2*np.pi/FALA)**2
lu = sl.splu((sp.identity(len(v))*(1 - dt*r) + dt*(B @ B)).tocsc())
u = rng.normal(0, .4, len(v))
E = sp.coo_matrix((np.ones(3*len(t)), (np.r_[t[:, 0], t[:, 1], t[:, 2]], np.r_[t[:, 1], t[:, 2], t[:, 0]])), (len(v),)*2).tocsr()
for i in range(700):
    u = lu.solve(u - dt*u**3 - dt*.09*(u**2 - .2) - dt*zadane*(u + 1)*1.2)
    if i in (150, 260, 370, 480, 560):           # usuń dołki: małe wyspy bruzd
        dol = u < -.02; ids = np.where(dol)[0]
        n, lab = connected_components(E[ids][:, ids], directed=False)
        pole = np.bincount(lab, A[ids], n); male = pole[lab] < .011
        u[ids[male]] = .5
q = np.clip(u/np.percentile(np.abs(u), 90), -1, 1)
h = (q + 1)/2; h = np.sqrt(h); h = h*h*(3 - 2*h)*.5 + h*.5     # szeroki grzbiet, wąska bruzda
glebokosc = .066*(.12 + .88*np.clip((v[:, 1] - .05)/.10, 0, 1))  # strona przyśrodkowa prawie gładka
glebokosc = glebokosc*(1 - .86*np.clip((-N[:, 2] - .25)/.45, 0, 1))     # spód płatów prawie gładki: jego załamania widać z boku jako niespokojny, ciemny brzeg
prz = -(1 - h)*glebokosc - .07*np.exp(-(D['boczna']/.022)**2) - .018*np.exp(-(D['srodkowa']/.018)**2)
v2 = wygladz(v + N*prz[:, None], t, 1.4e-4)
wynik = dict(pv=v2, pt=t, ph=h, pg=v)

# ---- móżdżek ---------------------------------------------------------------
s = .0085; lo = (-1.0, -.35, -.75); P = krata(lo, (-.05, .60, .05), s)
f = elipsoida(P, (-.50, .14, -.36), (.32, .36, .195), 8)
v, t = powierzchnia(gaussian_filter(f, 1), lo, s); v = wygladz(v, t, 2e-4); N = normalne(v, t)
kat = np.arctan2(v[:, 2] + .33 + .05*np.abs(v[:, 1]), v[:, 0] - .02)   # listki zbiegają się ku przodowi
faza = kat*50 + .7*np.sin(v[:, 1]*9) + .4*np.sin(v[:, 0]*17)
w = np.sqrt(np.abs(np.sin(faza/2)))
szcz = np.exp(-((np.abs(((kat + np.pi) % (2*np.pi)) - np.pi) - (np.pi - .02))/.026)**2)  # szczelina pozioma
v2 = wygladz(v - N*((1 - w)*.024 + .034*szcz)[:, None], t, 8e-6)
np.savez_compressed('siatka.npz', mv=v2, mt=t, **wynik); print('móżdżek', v.shape)
