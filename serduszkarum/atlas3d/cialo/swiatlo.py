"""Światło w geometrii: okluzja otoczenia (ao), światło z góry z uwzględnieniem zasłonięcia (go) i wypukłość (kr) na wierzchołkach; 0–1."""
import numpy as np, scipy.sparse as sp
from siatki import scena
def _kier(n):
    i = np.arange(n)+.5; f = np.pi*(3-5**.5)*i; r = np.sqrt(i/n); return np.stack([r*np.cos(f), r*np.sin(f), np.sqrt(1-r*r)], 1)   # rozkład cosinusowy
def _sasiedzi(t, n):
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]]); A = sp.csr_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(n, n)); A.data[:] = 1; d = np.asarray(A.sum(1)).ravel(); return A, np.maximum(d, 1)
def okluzja(P, N, s, ile=96, zasieg=40., odsun=.25, moc=1.):
    """s = scena embree; zasieg = odległość, na której zasłonięcie traci połowę znaczenia"""
    D = _kier(ile); rng = np.random.default_rng(7); ao = np.zeros(len(P)); go = np.zeros(len(P)); sg = np.where(N[:, 2] >= 0, 1., -1.); a = -1/(sg+N[:, 2]); b = N[:, 0]*N[:, 1]*a
    T1 = np.stack([1+sg*N[:, 0]**2*a, sg*b, -sg*N[:, 0]], 1); T2 = np.stack([b, sg+N[:, 1]**2*a, -N[:, 1]], 1); f = rng.random(len(P))*2*np.pi; c, q = np.cos(f), np.sin(f)
    O = (P+N*odsun).astype('f4')
    for d in D:
        x = d[0]*c-d[1]*q; y = d[0]*q+d[1]*c; k = x[:, None]*T1+y[:, None]*T2+d[2]*N; h = s.run(O, k.astype('f4'), query='DISTANCE'); w = np.where(h > 1e4, 0, 1/(1+(np.minimum(h, 1e4)/zasieg)**2)); ao += 1-w; go += (1-w)*np.clip(k[:, 2]*.55+.45, 0, 1)**1.4
    return np.clip(ao/ile, 0, 1)**moc, go/ile
def rozmyj(x, t, ile=1, w=.5):
    A, d = _sasiedzi(t, len(x))
    for _ in range(ile): x = (1-w)*x+w*(A@x)/d
    return x
def wypuklosc(v, n, t, skala):
    """średnia krzywizna (+ wypukłe) × skala mm, ściśnięta do −1…1"""
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]]); d = v[e[:, 1]]-v[e[:, 0]]; L = np.maximum((d**2).sum(1), .01); k = np.einsum('ij,ij->i', n[e[:, 1]]-n[e[:, 0]], d)/L
    H = np.bincount(e[:, 0], k, len(v))/np.maximum(np.bincount(e[:, 0], minlength=len(v)), 1); return np.tanh(rozmyj(H, t, 1, .4)*skala)
