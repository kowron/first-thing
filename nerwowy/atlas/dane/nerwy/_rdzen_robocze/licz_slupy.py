#!/usr/bin/env python3
"""Wnętrze rdzenia jako bryły → ../bryly/rdzen_slupy.npz: słupy istoty szarej i jądra (w całości i w trzech dłuższych odcinkach), klocek szyjny z warstwami na różnej wysokości, pęczki włókien dróg, plastry czterech poziomów, kanał i komora końcowa."""
import sys; from pathlib import Path; sys.path[:0] = [str(Path(__file__).resolve().parents[1]), str(Path(__file__).resolve().parent)]
from _rdzen_siatki import *; from licz_przekroje import ROZ, ZC, SROD
from skimage.draw import polygon2mask; from _bryly_wspolne import przytnij
W = {}; IL = 6; d_ = lambda *q: dict(zip('vtn', q))
def G_(z): a, b = ab(z); return szara(z)*[a, b]
def ob(z, i=IL): return obrys_szary(z, i)
def _m1(z): g = G_(z); u = g[1, 0]*1.25; t = np.clip((u-g[1, 0])/max(g[7, 0]-g[1, 0], 1e-6), 0, 1); return g[1]*(1-t)+g[7]*t
def rog_przedni(z): q = ob(z); return np.r_[q[IL:7*IL+1], [q[7*IL]*(1-t)+q[IL]*t for t in (.25, .5, .75)]]
def rog_tylny(z): q = ob(z); return np.r_[q[9*IL:14*IL+1], [q[14*IL]*(1-t)+q[9*IL]*t for t in (.33, .66)]]
def posr_boczna(z): q = ob(z); return np.r_[q[7*IL:9*IL+1], q[14*IL:15*IL+1], [_m1(z)]]
def rog_boczny(z):
    """samo uwypuklenie istoty pośredniej bocznej do sznura bocznego: czapka na jej bocznym końcu"""
    q = ob(z); t = q[int(7.45*IL):int(8.75*IL)+1]; c = (t[0]+t[-1])/2; r = t-c; r = r/np.maximum(np.linalg.norm(r, axis=1), 1e-6)[:, None]; return np.r_[t+r*.022, [t[-1]*.6+t[0]*.4-[.03, 0]]]
def posr_srodkowa(z): q = ob(z); p = np.r_[q[0:IL+1], [_m1(z)], q[15*IL:16*IL+1]]; return np.r_[p, (p*[-1, 1])[::-1][1:-1]]
def kanal(z, w=14):
    t = np.linspace(0, 2*np.pi, w, endpoint=False); g = G_(z); r = np.interp(z, [1040, 1060, 1110, 1200, 1300, 1400, 1480], [.24, .20, .16, .11, .11, .15, .16]); el = np.interp(z, [1100, 1250, 1400], [.75, 1, 1.35]); return np.c_[r*el**.5*np.cos(t), (g[0, 1]+g[16, 1])/2+r/el**.5*np.sin(t)]
def komora(z, w=18):
    """komora końcowa: trójkątne poszerzenie kanału w stożku, ok. 1 cm długości i 1 mm szerokości"""
    s = np.clip((1050.5-z)/11.5, 0, 1); r = .12+.40*np.sin(np.pi*s)**.8; t = np.linspace(0, 2*np.pi, w, endpoint=False); g = G_(z); tr = 1+.26*np.cos(3*(t+np.pi/2)); return np.c_[r*1.15*tr*np.cos(t), (g[0, 1]+g[16, 1])/2+.15*s+r*tr*np.sin(t)]
def jadro(nz):
    f, _r, _z, _k = JADRA[nz]; w = np.linspace(0, 2*np.pi, 10, endpoint=False); fz = hash(nz) % 7 if False else sum(map(ord, nz)) % 7
    def q(z, zg, zd): a, b = ab(z); c = f(z)*[a, b]; r = grub_jadra(nz, z); per = np.interp(z, [1060, 1120, 1250, 1400], [3.6, 4.2, 7, 5]); m = .78+.24*np.cos(2*np.pi*(z/per)+fz); k = np.clip(min(zg-z, z-zd)/1.6, .05, 1)**.5; return np.c_[c[0]+r[0]*m*k*np.cos(w), c[1]+r[1]*m*k*np.sin(w)]
    return q
SZA = {'przedni': rog_przedni, 'tylny': rog_tylny, 'posr-boczna': posr_boczna, 'boczny': rog_boczny, 'posr-srodkowa': posr_srodkowa}; TH = (ZAK['Th1'][0], ZAK['L1'][1])
def zz(g, d, k): return np.linspace(g, d, max(3, int(round((g-d)/k))+1))
def cieniowane(b, sila=.42):
    """zacienienie wklęsłości: szyjka rogu i kąty między rogami"""
    v = b[0]; return dict(v=v, t=b[1], n=b[2])
def istota(pre, g, d, k):
    for n, f in SZA.items():
        a, b = (min(g, TH[0]), max(d, TH[1])) if n == 'boczny' else (g, d)
        if a-b > 3: W[f'{pre}-{n}'] = cieniowane(slup(zz(a, b, k), f))
    W[f'{pre}-kanal'] = d_(*slup(zz(g+.6, max(d, 1049), k*1.5), kanal))
def jadra_(pre, g, d, k):
    for nz in JADRA:
        L = []
        for a, b in zasieg(JADRA[nz][2]):
            a, b = min(a, g), max(b, d)
            if a-b < 2.: continue
            L.append(slup(zz(a, b, k), lambda z, q=jadro(nz), a=a, b=b: q(z, a, b)))
        if L: W[f'{pre}-j-'+slug_(nz)] = d_(*zloz(*L))
from nerwy import slug as slug_
# ——— w całości, na swoim miejscu ———
istota('gs', 1477, 1040, 4.2); jadra_('gs', 1477, 1050, 1.5); W['gs-komora'] = d_(*slup(zz(1050.5, 1039, .8), komora))
X, N, a, UV = powierzchnia(zz(1477.5, 1035.5, 5.), 15, 3); v, t = plat_pol(X); n = N.reshape(-1, 3); W['gs-zarys'] = dict(v=v, t=zwrot(v, t, n), n=n, a=a.ravel())
# ——— trzy odcinki tej samej długości: szyjny, piersiowy, lędźwiowo-krzyżowy ———
ODCINKI = {'c': (1446, 1364), 't': (1300, 1218), 's': (1121, 1039.6)}
for o, (g, d) in ODCINKI.items():
    istota('od-'+o, g, d, 2.); jadra_('od-'+o, g, d, 1.1); X, N, a, UV = powierzchnia(zz(g, d, 3.4), 18, 4); v, t = plat_pol(X); n = N.reshape(-1, 3); W[f'od-{o}-zarys'] = dict(v=v, t=zwrot(v, t, n), n=n, a=a.ravel())
W['od-s-komora'] = d_(*slup(zz(1050.5, 1039, .6), komora))
# ——— klocek szyjny: pod spodem cały rdzeń, wyżej same słupy, najwyżej jądra ———
KG, KS, KJ, KD = 1404., 1414.5, 1419.5, 1377.
for n, f in SZA.items(): 
    if n != 'boczny': W['kl-'+n] = d_(*slup(zz(KS, KG-.6, 1.05), f, (True, False)))
W['kl-kanal'] = d_(*slup(zz(KS+.25, KS-2, .6), lambda z: (kanal(z)-kanal(z).mean(0))*1.15+kanal(z).mean(0)))
for nz in JADRA:
    f = JADRA[nz][0]
    if jest(nz, KG) or jest(nz, KS): W['kl-j-'+slug_(nz)] = d_(*slup(zz(KJ+(.8*np.sin(sum(map(ord, nz)))), KS-.8, .4), lambda z, q=jadro(nz), zk=KJ+(.8*np.sin(sum(map(ord, nz)))): q(z, zk, KS-30)))
def powloka(z, i0, i1, gr=.46, n=26):
    """pasmo grubości gr wzdłuż brzegu istoty szarej między punktami i0–i1 obrysu"""
    q = ob(z, 12); s = np.interp(np.linspace(i0, i1, n), np.arange(len(q))/12, np.arange(len(q))); f = lambda k: np.array([np.interp(k, np.arange(len(q)), q[:, j]) for j in (0, 1)]).T; A = f(s); T = f(np.minimum(s+1.5, len(q)-1))-f(np.maximum(s-1.5, 0)); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; N_ = np.c_[T[:, 1], -T[:, 0]]; N_ = nd.gaussian_filter1d(N_, 1.2, axis=0, mode='nearest'); N_ /= np.linalg.norm(N_, axis=1)[:, None]; B = A+N_*gr; B[:, 0] = np.maximum(B[:, 0], .06); return np.r_[A, B[::-1]]
# ——— pęczki włókien: pola dróg wypełnione cienkimi pasemkami, każde pole ucięte na swojej wysokości ———
def wlokna(maska_, lo, px, z0, h, r=.145, odst=.28, rng=1, falo=.05, dol=.5):
    """pasemka wychodzące z powierzchni cięcia z0 na wysokość h (mm) tam, gdzie maska; zwraca (v, t, n)"""
    los = np.random.default_rng(rng); L = []; d = nd.distance_transform_edt(maska_)*px; i, j = np.arange(0, maska_.shape[0]*px, odst), np.arange(0, maska_.shape[1]*px, odst*.87)
    for k, y in enumerate(j):
        for x in i+(k % 2)*odst/2:
            x_, y_ = x+los.normal(0, odst*.10), y+los.normal(0, odst*.10); a, b = int(x_/px), int(y_/px)
            if not (0 <= a < maska_.shape[0] and 0 <= b < maska_.shape[1]) or d[a, b] < r*.75: continue
            u, w = lo[0]+x_, lo[1]+y_; H = h+los.normal(0, .16); Z = np.array([z0-dol, z0+H*.5, z0+H]); f = los.normal(0, falo, (3, 2)); f[0] = 0; L.append((P(Z, u+f[:, 0], w+f[:, 1]), (r, r, r*.62)))
    return tubki(L, 5, .001) if L else None
from licz_przekroje import przekroj
im, M_, lo, rd_ = przekroj(KG, .03, drogi=True); im, MW, lo2, _ = przekroj(KG, .03)
WYS = {'droga rdzeniowo-móżdżkowa tylna': 3.2, 'droga rdzeniowo-móżdżkowa przednia': 3.2, 'droga rdzeniowo-wzgórzowa boczna': 5.6, 'droga rdzeniowo-wzgórzowa przednia': 4.2, 'droga korowo-rdzeniowa boczna': 5.6, 'droga czerwienno-rdzeniowa': 6.8, 'droga siatkowo-rdzeniowa boczna': 5.6, 'droga oliwkowo-rdzeniowa': 3.2, 'droga siatkowo-rdzeniowa przyśrodkowa': 6.2, 'droga przedsionkowo-rdzeniowa': 4.2, 'droga korowo-rdzeniowa przednia': 5.0, 'droga pokrywowo-rdzeniowa': 6.2, 'pęczek smukły': 4.4, 'pęczek klinowaty': 6.}
for i, (nz, h) in enumerate(WYS.items()):
    q = wlokna(nd.binary_erosion(M_[nz], iterations=1), lo, .03, KG, h, rng=i)
    if q: W['dr-'+slug_(nz)] = d_(*q)
for i, nz in enumerate(('pęczek własny sznura przedniego', 'pęczek własny sznura bocznego', 'pęczek własny sznura tylnego', 'pęczek międzypęczkowy', 'droga grzbietowo-boczna')):
    h = (8., 8., 8., 6.6, 6.)[i]; m = nd.binary_dilation(MW[nz], iterations=3 if i < 3 else 1) & rd_; q = wlokna(m, lo, .03, KG, h, r=.12, odst=.245, rng=30+i); W['dr-'+slug_(nz)] = d_(*q)
# ——— ściany klocka i plastrów ———
def sciana(zg, zd, ile=56, n=8, k=.7, spod=True):
    """pełny obwód rdzenia między wysokościami zg i zd z dolnym denkiem"""
    Z_ = zz(zg, zd, k); X, N, a, UV = powierzchnia(Z_, ile, n); v, t = plat_pol(X); n_ = N.reshape(-1, 3); w = np.clip(.32+.13*np.sin(np.arctan2(UV[..., 0], -UV[..., 1])*23+.7*np.sin(X[..., 2]*.4))+.1*np.sin(np.arctan2(UV[..., 0], -UV[..., 1])*41+1), 0, 1); return dict(v=v, t=zwrot(v, t, n_), n=n_, a=a.ravel(), w=w.ravel())
W['kl-sciana'] = sciana(KG, KD); 
import shapely as sh
def denko(z, kier=-1):
    q = np.r_[obrys(z, 40, 8), (obrys(z, 40, 8)*[-1, 1])[::-1]]; g = sh.Polygon(q).buffer(0); g = max(g.geoms, key=lambda s: s.area) if g.geom_type != 'Polygon' else g; T = np.array([np.asarray(x.exterior.coords)[:3] for x in sh.constrained_delaunay_triangles(g).geoms]).reshape(-1, 2); v = P(z, *T.T); n = np.tile(rama(z)[0][0]*kier, (len(v), 1)); t = np.arange(len(v)).reshape(-1, 3); return dict(v=v, t=zwrot(v, t, n), n=n)
W['kl-dno'] = denko(KD)
for p, z in ZC.items():                                                      # plaster grubości 2,6 mm pod zdjęciem każdego poziomu
    o = SROD+[ROZ[p][0], ROZ[p][1], 0]; q = obrys(z, 48, 9); q = np.r_[q, (q*[-1, 1])[::-1]]; m = len(q); d = np.roll(q, -1, 0)-np.roll(q, 1, 0); N = np.c_[d[:, 1], -d[:, 0]]; N /= np.maximum(np.linalg.norm(N, axis=1), 1e-9)[:, None]; N *= np.sign((N*q).sum()); H_ = np.array([0, -1.3, -2.6]); F = np.stack([np.c_[o[0]+q[:, 0], o[1]+q[:, 1], np.full(m, o[2]+h)] for h in H_]); v, t = plat_pol(F, True); n = np.tile(np.c_[N, np.zeros(m)], (3, 1)); w = np.tile(np.clip(.32+.2*np.sin(np.arange(m)*.9), 0, 1), 3); u = np.abs(q[:, 0]); ao = np.where((u < .5) & (q[:, 1] < -.5), np.clip((-q[:, 1]-(float(ab(z)[1])-float(GLEB_P(z))))/2.4, .15, 1), 1.); W['pl-'+p.lower()] = dict(v=v, t=zwrot(v, t, n), n=n, w=w, a=np.tile(ao, 3)); dno = denko(z-2.6); T = np.asarray(dno['v']); W['pl-d-'+p.lower()] = dict(v=np.c_[o[0]+(T[:, 0]-x0(z-2.6)), o[1]+(T[:, 1]-ys(z-2.6))/rama(z-2.6)[1][0][1], np.full(len(T), o[2]-2.6)], t=dno['t'], n=np.tile([0, 0, -1.], (len(T), 1)))
zapisz_tk('rdzen_slupy', W, krok=.003); G = {}
for k, b in W.items(): G[k.split('-')[0]] = G.get(k.split('-')[0], 0)+len(b['t'])
print(G)
