"""Wspólne narzędzia brył: odległości ze znakiem, szum, siatkowanie, zapis.
Układ (cm, lewa strona głowy): x – bocznie, y – ku tyłowi, z – ku górze. y=0 to tylny brzeg gałęzi żuchwy, z=0 kąt żuchwy."""
import numpy as np
from scipy.interpolate import CubicSpline, PchipInterpolator, RBFInterpolator
from scipy.ndimage import map_coordinates
from scipy.spatial import cKDTree
from skimage.measure import marching_cubes
import trimesh

F = np.float32
def smin(a, b, k): h = np.clip(.5 + .5*(b - a)/k, 0, 1); return b*(1 - h) + a*h - k*h*(1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
def krok(x, a, b): t = np.clip((x - a)/(b - a), 0, 1); return t*t*(3 - 2*t)

def krzywa(p, n=400, zamk=False):
    p = np.asarray(p, float)
    if zamk: p = np.vstack([p, p[:1]])
    q = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1)**.5)]
    P = CubicSpline(q, p, bc_type='periodic' if zamk else 'natural')(np.linspace(0, q[-1], 4*n + 1))
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
    g = np.linspace(0, d[-1], n + (1 if zamk else 0)); R = np.stack([np.interp(g, d, P[:, i]) for i in range(P.shape[1])], 1)
    return R[:-1] if zamk else R

def kapsula(P, a, b, ra, rb):
    a, b = np.array(a, F), np.array(b, F); ab = b - a; t = np.clip(((P - a) @ ab)/(ab @ ab), 0, 1)
    return np.linalg.norm(P - a - t[..., None]*ab, axis=-1) - (ra + (rb - ra)*t)
def lancuch(P, pkt, r, k=.05, n=14):
    pkt = krzywa(pkt, n); r = np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(r)), r); d = None
    for i in range(n - 1): e = kapsula(P, pkt[i], pkt[i + 1], r[i], r[i + 1]); d = e if d is None else smin(d, e, k)
    return d
def elipsoida(P, c, r, R=None):
    q = P - np.array(c, F)
    if R is not None: q = q @ np.array(R, F)            # kolumny R = osie elipsoidy
    r = np.array(r, F); k0 = np.linalg.norm(q/r, axis=-1); k1 = np.linalg.norm(q/r**2, axis=-1) + 1e-9
    return k0*(k0 - 1)/k1
def osie(a, b):
    """macierz osi: pierwsza wzdłuż a, druga możliwie wzdłuż b"""
    a = np.array(a, float); a /= np.linalg.norm(a); b = np.array(b, float); b -= a*(a @ b); b /= np.linalg.norm(b); return np.stack([a, b, np.cross(a, b)], 1)

_S = np.random.default_rng(7).random((32, 32, 32)).astype(F)
def szum(P, okres, ok=1):
    """gładki szum 0..1 o danym okresie w cm (liczba albo trzy)"""
    P = np.asarray(P, F); w = 0; s = 0
    for i in range(ok):
        a = .5**i; w = w + a*map_coordinates(_S, (P/np.array(okres, F)*2**i + 11.3*i).reshape(-1, 3).T, order=1 if len(P) > 4e6 else 3, mode='grid-wrap', prefilter=False).reshape(P.shape[:-1]); s += a
    return w/s
def komorki(Q, ziarno=0, rozrzut=.85):
    """szum komórkowy: Q już w jednostkach komórki; zwraca F1, F2, numer komórki"""
    lo = np.floor(Q.min(0)).astype(int) - 2; hi = np.ceil(Q.max(0)).astype(int) + 2; g = np.stack(np.meshgrid(*[np.arange(a, b) for a, b in zip(lo, hi)], indexing='ij'), -1).reshape(-1, 3)
    r = np.random.default_rng(ziarno); S = g + .5 + (r.random(g.shape) - .5)*rozrzut; d, i = cKDTree(S).query(Q, k=2, workers=-1); return d[:, 0], d[:, 1], i[:, 0]

class Obrys:
    """odległość ze znakiem od zamkniętego obrysu w płaszczyźnie, z tablicy"""
    def __init__(s, pkt, h=.02, mar=2.5):
        from skimage.measure import points_in_poly
        s.p = krzywa(pkt, 3000, True); s.h = h; s.lo = s.p.min(0) - mar; hi = s.p.max(0) + mar; n = np.ceil((hi - s.lo)/h).astype(int)
        g = np.stack(np.meshgrid(*[s.lo[i] + h*np.arange(n[i]) for i in (0, 1)], indexing='ij'), -1); q = g.reshape(-1, 2)
        d = cKDTree(s.p).query(q, workers=-1)[0]; s.t = np.where(points_in_poly(q, s.p), -d, d).reshape(n).astype(F)
    def __call__(s, a, b):
        return map_coordinates(s.t, [((a - s.lo[0])/s.h).ravel(), ((b - s.lo[1])/s.h).ravel()], order=1, mode='nearest').reshape(np.shape(a))
class Pole:
    """gładka funkcja dwóch zmiennych z kilku punktów"""
    def __init__(s, pkt, lo, hi, h=.1):
        pkt = np.array(pkt, float); f = RBFInterpolator(pkt[:, :2], pkt[:, 2], kernel='thin_plate_spline', smoothing=1e-3); s.lo = np.array(lo, float); s.h = h; n = np.ceil((np.array(hi) - s.lo)/h).astype(int)
        g = np.stack(np.meshgrid(*[s.lo[i] + h*np.arange(n[i]) for i in (0, 1)], indexing='ij'), -1); s.t = f(g.reshape(-1, 2)).reshape(n).astype(F)
    __call__ = Obrys.__call__

class Miesien:
    """mięsień z przekrojów ułożonych wzdłuż t (0 góra … 1 dół); t liczone z wysokości między linią górną zt(y) a dolną zd(y).
    przekrój: t, środek x, środek y, kąt szerokości (stopnie od osi y ku x), półszerokość, półgrubość"""
    def __init__(s, zt, zd, prz, e=2.6, dl=6.0):
        f = lambda v: v if callable(v) else (lambda y, v=v: v)
        s.zt, s.zd, s.e = f(zt), f(zd), e; p = np.array(prz, float); s.f = PchipInterpolator(p[:, 0], p[:, 1:]); s.dl = dl; s.t0, s.t1 = p[0, 0], p[-1, 0]
        s.gl = CubicSpline(p[:, 0], p[:, 1:4])
    def wsp(s, P):
        zt, zd = s.zt(P[..., 1]), s.zd(P[..., 1]); t = (zt - P[..., 2])/(zt - zd); tc = np.clip(t, s.t0, s.t1); w = s.f(tc); g = s.gl(tc)
        cx, cy, k = g[..., 0], g[..., 1], np.radians(g[..., 2]); a, b = w[..., 3], w[..., 4]; dx, dy = P[..., 0] - cx, P[..., 1] - cy
        return t, dx*np.sin(k) + dy*np.cos(k), dx*np.cos(k) - dy*np.sin(k), a, b
    def __call__(s, P):
        t, u, v, a, b = s.wsp(P); r = (np.abs(u/a)**s.e + np.abs(v/b)**s.e)**(1/s.e); d = (r - 1)*np.minimum(a, b)*.93
        return smax(d, np.maximum(s.t0 - t, t - s.t1)*s.dl, .12).astype(F)
    def wlokna(s, P, sz=.24, ziarno=1):
        """bruzdy między pęczkami i barwa pęczka"""
        t, u, v, a, b = s.wsp(P); am = float(np.mean(a)); un = u/a*am; q = np.stack([un + .10*np.sin(t*5 + u*2), v*1.0, t*s.dl/14], -1)
        q = q/np.array([sz, sz*1.6, sz]); f1, f2, i = komorki(q, ziarno); r = np.random.default_rng(3).random(i.max() + 1)[i]; q2 = q*np.array([2.7, 2.0, 1.6]); g1, g2, j = komorki(q2, ziarno + 9)
        return np.clip((f2 - f1)/.45, 0, 1), r, np.clip((g2 - g1)/.45, 0, 1), t

def siatkuj(f, lo, hi, h=.04, blok=48):
    """izopowierzchnia f=0; liczona warstwami, żeby zmieścić się w pamięci"""
    lo, hi = np.array(lo, float), np.array(hi, float); n = np.ceil((hi - lo)/h).astype(int) + 1; ax = [(lo[i] + h*np.arange(n[i])).astype(F) for i in range(3)]; D = np.empty(n, F)
    for i in range(0, n[0], blok):
        P = np.stack(np.meshgrid(ax[0][i:i + blok], ax[1], ax[2], indexing='ij'), -1); D[i:i + blok] = f(P)
    D[0], D[-1], D[:, 0], D[:, -1], D[:, :, 0], D[:, :, -1] = (np.maximum(D[0], h), np.maximum(D[-1], h), np.maximum(D[:, 0], h), np.maximum(D[:, -1], h), np.maximum(D[:, :, 0], h), np.maximum(D[:, :, -1], h))
    v, t, _, _ = marching_cubes(D, 0, spacing=(h,)*3); m = trimesh.Trimesh(v + lo, t[:, ::-1], process=False)
    if m.volume < 0: m.invert()
    cz = m.split(only_watertight=False) if False else None
    k = trimesh.graph.connected_component_labels(m.face_adjacency, node_count=len(m.faces)); il = np.bincount(k); m.update_faces((il > max(200, .01*il.max()))[k]); m.remove_unreferenced_vertices()
    trimesh.smoothing.filter_taubin(m, lamb=.5, nu=.53, iterations=6); return m
def normalne(m): return np.asarray(trimesh.Trimesh(m.vertices, m.faces, process=False).vertex_normals)
def zapisz(plik, m, **atr): np.savez_compressed(plik, v=np.asarray(m.vertices, F), t=np.asarray(m.faces, np.int32), **{k: np.asarray(a, F) for k, a in atr.items()}); print(plik.split('/')[-1], len(m.vertices), 'wierzch.', flush=True)
