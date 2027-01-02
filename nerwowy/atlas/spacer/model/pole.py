"""Pole odległości na kratce: z brył źródłowych (siatki) i z prostych kształtów. Ujemne = wewnątrz."""
import numpy as np, trimesh
from scipy import ndimage as nd
from skimage import measure
class Kratka:
    def __init__(s, lo, hi, h): s.lo = np.array(lo, float); s.h = h; s.n = np.ceil((np.array(hi) - s.lo) / h).astype(int) + 1; s.os = [s.lo[i] + h * np.arange(s.n[i]) for i in range(3)]; s.X, s.Y, s.Z = (a.astype(np.float32) for a in np.meshgrid(*s.os, indexing='ij'))
    def bryla(s, v, t):
        """pole odległości zamkniętej siatki: promienie wzdłuż Z, wypełnienie według parzystości, potem odległość"""
        m = trimesh.Trimesh(v, t, process=False); gx, gy = np.meshgrid(s.os[0], s.os[1], indexing='ij'); o = np.c_[gx.ravel() + 1.3e-4, gy.ravel() + 1.7e-4, np.full(gx.size, s.lo[2] - 50.)]; p, ir, _ = m.ray.intersects_location(o, np.tile([0, 0, 1.], (len(o), 1)), multiple_hits=True)
        w = np.zeros((gx.size, s.n[2]), np.int16); k = np.clip(np.ceil((p[:, 2] - s.lo[2]) / s.h).astype(int), 0, s.n[2]); j = k < s.n[2]; np.add.at(w, (ir[j], k[j]), 1); w = (np.cumsum(w, 1) & 1).astype(bool).reshape(s.n); return s.odl(w)
    def odl(s, w): return ((nd.distance_transform_edt(~w) - nd.distance_transform_edt(w)) * s.h).astype(np.float32)
    def gladko(s, f, r): return nd.gaussian_filter(f, r / s.h)
    # — proste kształty
    def kula(s, c, r): return np.sqrt((s.X - c[0]) ** 2 + (s.Y - c[1]) ** 2 + (s.Z - c[2]) ** 2) - r
    def wydraz(s, J, c, r, k):
        """J ∪ kula, liczone tylko w okolicy kuli"""
        i = [slice(max(0, int((c[a] - r - 4 * k - .5 - s.lo[a]) / s.h)), int((c[a] + r + 4 * k + .5 - s.lo[a]) / s.h) + 2) for a in range(3)]; i = tuple(i); d = np.sqrt((s.X[i] - c[0]) ** 2 + (s.Y[i] - c[1]) ** 2 + (s.Z[i] - c[2]) ** 2) - r; J[i] = smin(J[i], d, k); return J
    def elipsoida(s, c, r, os=None):
        P = [s.X - c[0], s.Y - c[1], s.Z - c[2]]
        if os is not None: P = [sum(P[j] * float(os[i][j]) for j in range(3)) for i in range(3)]
        q = np.sqrt(sum((P[i] / r[i]) ** 2 for i in range(3))); g = np.sqrt(sum((P[i] / r[i] ** 2) ** 2 for i in range(3))); return (q * (q - 1) / np.maximum(g, 1e-4)).astype(np.float32)
    def rura(s, P, r, splaszcz=None):
        """odległość od łamanej P (punkty), promień r (liczba albo lista)"""
        P = np.array(P, float); r = np.broadcast_to(np.asarray(r, float), (len(P),)); o = np.full(s.n, 1e3, np.float32)
        for a, b, ra, rb in zip(P[:-1], P[1:], r[:-1], r[1:]):
            d = b - a; t = np.clip(((s.X - a[0]) * d[0] + (s.Y - a[1]) * d[1] + (s.Z - a[2]) * d[2]) / (d @ d), 0, 1); o = np.minimum(o, np.sqrt((s.X - a[0] - t * d[0]) ** 2 + (s.Y - a[1] - t * d[1]) ** 2 + (s.Z - a[2] - t * d[2]) ** 2) - (ra + (rb - ra) * t))
        return o.astype(np.float32)
    def plaszcz(s, c, n): n = np.array(n, float) / np.linalg.norm(n); return ((s.X - c[0]) * n[0] + (s.Y - c[1]) * n[1] + (s.Z - c[2]) * n[2]).astype(np.float32)      # dodatnie po stronie n
    def szum(s, skala, ziarno):
        g = np.random.default_rng(ziarno).normal(size=[int(k * s.h / skala) + 5 for k in s.n]).astype(np.float32); return nd.gaussian_filter(nd.zoom(nd.map_coordinates(g, np.meshgrid(*[np.arange(0, k, 2) * s.h / skala + 1.5 for k in s.n], indexing='ij'), order=3, mode='nearest'), 2, order=1)[:s.n[0], :s.n[1], :s.n[2]], .8).astype(np.float32)
    def probka(s, f, p): p = np.atleast_2d(p); return nd.map_coordinates(f, ((p - s.lo) / s.h).T, order=1, mode='nearest')
    def siatka(s, f):
        """powierzchnia f = 0; trójkąty zwrócone normalną ku dodatnim f (na zewnątrz)"""
        v, t, _, _ = measure.marching_cubes(f, 0.); v = v * s.h + s.lo; m = trimesh.Trimesh(v, t, process=False); return (v, t[:, ::-1]) if m.volume < 0 else (v, t)
def smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
