"""Siatka obliczeniowa pnia mózgu: jedna gęsta kostka (co 0,3 mm, lewa połowa z odbiciem), w której z siatek BodyParts3D 4.0 (CC BY 4.0) powstaje cały pień naraz. Używa jej licz_pien.py."""
import functools, sys
from pathlib import Path
import numpy as np, trimesh
from scipy import ndimage as nd
from scipy.spatial import cKDTree
TU = Path(__file__).resolve().parent; sys.path[:0] = [str(TU.parents[2]/'narzedzia'), str(TU.parent)]
import mozgowie as M, _miedzymozgowie as W
from nerwy import krzywa, gladz
K = .3; X0 = -.65; NX = 78; OX = X0+(np.arange(NX)+.5)*K; OY, OZ = np.arange(-102, -47, K), np.arange(1461, 1550.5, K); G = np.stack(np.meshgrid(OX, OY, OZ, indexing='ij'), -1).astype('f4'); x, y, z = G[..., 0]-X0, G[..., 1], G[..., 2]
_Z = np.load(TU/'bodyparts3d_40.npz')
def fj(f): return _Z[f'{f}|v'].astype(float), _Z[f'{f}|t'].astype(int)
lus = lambda a: np.concatenate([a[::-1], a])
gs = lambda a, s: nd.gaussian_filter(lus(a.astype('f4')), s/K)[NX:]
def sdf(m, wyg=.4, mx=6): q = lus(m); d = np.where(q, nd.distance_transform_edt(q)-.5, .5-nd.distance_transform_edt(~q)).astype('f4')*K; return nd.gaussian_filter(np.clip(d, -mx, mx), wyg/K)[NX:]
def wypelnij(*f):
    """maska wnętrza siatek; strona prawa jest odbijana na lewą"""
    w = np.zeros(G.shape[:3], bool); Y, Z = np.meshgrid(OY, OZ, indexing='ij')
    for n in f:
        v, t = fj(n)
        if v[:, 0].mean() < X0-1: v = v*[-1, 1, 1]+[2*X0, 0, 0]; t = t[:, ::-1]
        m = trimesh.Trimesh(v, t, process=True); o = np.stack([np.full(Y.size, v[:, 0].min()-5), Y.ravel()+1e-4, Z.ravel()+1e-4], 1); p, r, _ = m.ray.intersects_location(o, np.tile([1., 0, 0], (len(o), 1)), multiple_hits=True); a = np.zeros(G.shape[:3], 'i2'); i = np.clip(np.ceil((p[:, 0]-OX[0])/K).astype(int), 0, NX); ok = i < NX; iy, iz = np.unravel_index(r, Y.shape); np.add.at(a, (i[ok], iy[ok], iz[ok]), 1); w |= np.cumsum(a, 0) % 2 == 1
    return w
def rura(P, r, mx=7):
    """pole rurki: > 0 w środku, w mm"""
    P = krzywa(np.array(P, float), .4); d, i = cKDTree(P).query(G.reshape(-1, 3), distance_upper_bound=mx); i = np.minimum(i, len(P)-1); return (np.interp(i/(len(P)-1), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r))-np.minimum(d, mx)).reshape(G.shape[:3]).astype('f4')
def lacz(a, b, k=1.): h = np.clip(.5+.5*(a-b)/k, 0, 1); return b*(1-h)+a*h+k*h*(1-h)
def utnij(a, b, k=1.): return -lacz(-a, b, k)                                # a bez b, z zaokrągloną krawędzią
def siatka(f, polowa=True, ruch=14, okruchy=.03):
    """powierzchnia f = 0 bez upraszczania: lewa połowa zamknięta pośrodku albo cała"""
    from skimage import measure
    a = np.pad(f, 1, constant_values=-1.) if polowa else np.pad(lus(f), 1, constant_values=-1.); v, t, *_ = measure.marching_cubes(a.astype('f4'), 0.); t = t[:, ::-1]; L = trimesh.Trimesh(v, t, process=False).split(only_watertight=False); mx = max(len(q.faces) for q in L); L = [q for q in L if len(q.faces) > okruchy*mx]; o = np.cumsum([0]+[len(q.vertices) for q in L]); v = np.concatenate([q.vertices for q in L])-1; t = np.concatenate([q.faces+k for q, k in zip(L, o)])
    v = np.stack([X0+(v[:, 0]+.5-(0 if polowa else NX))*K, OY[0]+v[:, 1]*K, OZ[0]+v[:, 2]*K], 1); t = t[:, ::-1] if np.einsum('ij,ij->i', v[t[:, 0]], np.cross(v[t[:, 1]], v[t[:, 2]])).sum() < 0 else t; return M.wygladz(v, t, ruch, .25), t
def prosto(v, t, ile): n = M.normalne(v, t); return M.uprosc(v, t, ile, n, waga=.5) if len(t) > ile else (v, t, n)
def pole(f, P): i = np.stack([(np.abs(P[:, 0]-X0))/K-.5, (P[:, 1]-OY[0])/K, (P[:, 2]-OZ[0])/K]); return nd.map_coordinates(f, i, order=1, mode='nearest')
