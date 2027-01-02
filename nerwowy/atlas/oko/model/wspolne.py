"""Wspólne dla modelu oczodołu: wczytanie siatek BodyParts3D 4.0 (lewa strona), przeliczenie na układ ekranu oka i zamiana na objętość.

Układ ekranu oka: środek gałki = 0, +Z przód, +Y góra, +X strona nosowa, −X skroniowa; oko prawe (lewa strona modelu odbita). Skala: gałka modelu ma promień 13,13 mm, nasza (z wymiarów Bochenka) 12 mm."""
import os, re
from pathlib import Path
import numpy as np, trimesh
S = Path(os.environ.get('ATLAS_SCRATCH', '/tmp/claude-0/s/560123589124/scratchpad')); OBJ = S/'t3d/baza/isa_BP3D_4.0_obj_99'; ROB = S/'nerw/atlas/oko/model'; ROB.mkdir(parents=True, exist_ok=True); DANE = Path(__file__).resolve().parent.parent/'dane'
C = np.array([29.15, -151.95, 1518.07]); K = 12/13.13
def uklad(P): P = np.asarray(P, float); return np.stack([C[0]-P[..., 0], P[..., 2]-C[2], C[1]-P[..., 1]], -1)*K
def siatka(*nr):
    """siatka (albo kilka) w układzie ekranu oka; odbicie odwraca trójkąty"""
    W = []
    for n in nr:
        V, F = [], []
        for w in open(OBJ/f'{n}.obj'):
            if w.startswith('v '): V.append([float(x) for x in w.split()[1:4]])
            elif w.startswith('f '): f = [int(x.split('/')[0])-1 for x in w.split()[1:]]; F += [[f[0], f[i+1], f[i]] for i in range(1, len(f)-1)]
        W.append(trimesh.Trimesh(uklad(V), F, process=True))
    return trimesh.util.concatenate(W) if len(W) > 1 else W[0]
class Siec:
    """regularna siatka punktów: początek, krok, liczba oczek"""
    def __init__(s, a, b, h): s.a = np.array(a, float); s.h = h; s.n = np.ceil((np.array(b)-s.a)/h).astype(int)+1; s.os = [s.a[i]+h*np.arange(s.n[i]) for i in range(3)]
    def punkty(s): return np.stack(np.meshgrid(*s.os, indexing='ij'), -1)
    def wypelnij(s, m):
        """wnętrze zamkniętej siatki: parzystość przecięć wzdłuż trzech osi, głosowanie"""
        g = np.zeros(s.n, np.int8)
        for o in range(3):
            i, j = [k for k in range(3) if k != o]; A, B = np.meshgrid(s.os[i]+s.h*.013, s.os[j]+s.h*.017, indexing='ij'); P = np.zeros((A.size, 3)); P[:, i] = A.ravel(); P[:, j] = B.ravel(); P[:, o] = min(m.bounds[0][o], s.os[o][0])-5; D = np.zeros_like(P); D[:, o] = 1
            loc, ir, _ = m.ray.intersects_location(P, D, multiple_hits=True); z = loc[:, o]; kol = np.lexsort((z, ir)); ir, z = ir[kol], z[kol]; L = np.zeros((A.size, s.n[o]+1), np.int32); idx = np.clip(np.ceil((z-s.os[o][0])/s.h).astype(int), 0, s.n[o]); np.add.at(L, (ir, idx), 1); par = (np.cumsum(L[:, :-1], 1) % 2).reshape(A.shape+(s.n[o],)); g += np.moveaxis(par, 2, o).astype(np.int8)
        return g >= 2
    def powierzchnia(s, pole, poziom=0.):
        """izopowierzchnia pola (dodatnie = wewnątrz), normalne na zewnątrz"""
        from skimage.measure import marching_cubes; v, f, _, _ = marching_cubes(np.pad(pole, 1, constant_values=pole.min()), poziom); m = trimesh.Trimesh((v-1)*s.h+s.a, f, process=True)
        if m.volume < 0: m.invert()
        return m
def odleglosc(maska, h):
    """pole odległości ze znakiem: dodatnie wewnątrz maski"""
    from scipy.ndimage import distance_transform_edt as d; return (d(maska)-d(~maska))*h
def upros(m, ile):
    if ile >= len(m.faces): return m
    import fast_simplification as fs; v, f = fs.simplify(m.vertices.astype('f4'), m.faces.astype('i4'), target_count=ile, agg=4); return trimesh.Trimesh(v, f, process=True)
