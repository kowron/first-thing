#!/usr/bin/env python3
"""Zbiorniki podpajęczynówkowe i pajęczynówka → bryly/zbiorniki.npz: miejsce wokół mózgowia (siatka 0,8 mm), przycięte do okolicy każdego zbiornika. Brzegi miękkie, bez dotykania mózgowia."""
import sys; from pathlib import Path; D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D), str(D.parents[1]/'narzedzia')]
import numpy as np, trimesh, scipy.ndimage as nd; from skimage import measure; from scipy.spatial import cKDTree
import mozgowie as M; from nerwy import wczytaj_bryly, krzywa
H, X0 = .8, -.65; O0 = np.array([-80., -172, 1466]); N = (np.array([160, 192, 172])/H).astype(int); B = wczytaj_bryly('mozgowie_podstawa', pelne=True); K = wczytaj_bryly('kora', pelne=True)
def pelna(v, t, lustro=False):
    v = np.asarray(v, float); v = v*[-1, 1, 1]+[2*X0, 0, 0] if lustro else v; q = trimesh.Trimesh(v, t, process=True).voxelized(H).fill(); p = np.round((q.points-O0)/H).astype(int); p = p[((p >= 0) & (p < N)).all(1)]; g = np.zeros(N, bool); g[tuple(p.T)] = True; return g
V_, T_, o = [], [], 0
for i, b in B.items():
    if i.startswith('k-'): V_.append(np.asarray(b['v'], float)); T_.append(np.asarray(b['t'])+o); o += len(b['v'])
kv, kt = np.concatenate(V_), np.concatenate(T_); L = pelna(kv, kt); G = L | pelna(kv, kt, True)
for i in ('mozdzek', 'srodmozgowie', 'most', 'rdzen-przedluzony', 'odnogi-mozgu', 'wzgorze', 'cialo-modzelowate', 'skrzyzowanie-wzrokowe', 'pasmo-wzrokowe'):
    b = B[i]; G |= pelna(b['v'], b['t']) | (pelna(b['v'], b['t'], True) if np.asarray(b['v'])[:, 0].min() > -5 else False)
G = nd.binary_closing(G, iterations=1); dz = nd.distance_transform_edt(~G)*H; x, y, z = np.meshgrid(*[O0[k]+H*np.arange(N[k]) for k in range(3)], indexing='ij'); W = {}
def zapis(nz, f, ile, gladko=10):
    f = nd.gaussian_filter(f.astype('f4'), .9); v, t, *_ = measure.marching_cubes(np.pad(np.clip(f, -4, 4), 1, constant_values=-4), 0.); v = (v-1)*H+O0; m = trimesh.Trimesh(v, t, process=False); L = m.split(only_watertight=False); m = trimesh.util.concatenate([q for q in L if len(q.faces) > .12*max(len(k.faces) for k in L)]); v, t = np.asarray(m.vertices), np.asarray(m.faces); t = t if m.volume > 0 else t[:, ::-1]; v = M.wygladz(v, t, gladko, .45); n = M.normalne(v, t); a, b, c = M.uprosc(v, t, ile, n)[:3] if len(t) > ile*1.15 else (v, t, n); W[nz] = (a, b, c); print(nz, len(b), a.min(0).round(), a.max(0).round(), flush=True)
el = lambda c, r: (1-np.sqrt(((x-X0-c[0])/r[0])**2+((y-c[1])/r[1])**2+((z-c[2])/r[2])**2))*min(r)
def rura(P, r, sk=(1, 1, 1)):
    P = krzywa(np.array(P, float)+[X0, 0, 0], 1.); T = cKDTree(P*sk); lo, hi = P.min(0)-9, P.max(0)+9; m = ((x > lo[0]) & (x < hi[0]) & (y > lo[1]) & (y < hi[1]) & (z > lo[2]) & (z < hi[2])); f = np.full(x.shape, -4., 'f4'); d, j = T.query(np.c_[x[m], y[m], z[m]]*sk); f[m] = np.interp(j/len(P), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r))-d; return f
poza = dz-.9
zapis('zbiornik-mozdzkowo-rdzeniowy', np.minimum(poza, el((0, -36, 1488), (19, 17, 13))), 2600)
zapis('zbiornik-mostu', np.minimum(poza, el((0, -98, 1512), (17, 10, 19))), 2200); zapis('zbiornik-miedzykonarowy', np.minimum(poza, el((0, -96, 1534), (11, 9, 7))), 1400); zapis('zbiornik-skrzyzowania', np.minimum(poza, el((0, -114, 1538), (13, 9, 6.5))), 1400); zapis('zbiornik-blaszki-krancowej', np.minimum(poza+.5, el((0, -116, 1549), (5, 6.5, 8))), 900)
CC = [(0, -114, 1551), (0, -126, 1553), (0, -135, 1562), (0, -136, 1573), (0, -128, 1583), (0, -112, 1588.5), (0, -92, 1590), (0, -72, 1586), (0, -56, 1579), (0, -46, 1568)]
zapis('zbiornik-ciala-modzelowatego', np.minimum(poza+1., rura(CC, [2.5, 4, 4.4, 4.2, 3.6, 2.5])), 1800); zapis('zbiornik-zyly-wielkiej-mozgu', np.minimum(poza, el((0, -52, 1545), (12, 10, 9))), 1200)
zapis('zbiornik-dolu-bocznego-mozgu', np.minimum(poza+.8, rura([(14, -110, 1539), (24, -110, 1541), (34, -109, 1545), (42, -103, 1551), (47, -92, 1559), (52, -80, 1565), (58, -68, 1569)], [5, 5.5, 5.5, 5, 4.4, 3.6])), 1700); zapis('zbiornik-okalajacy', np.minimum(poza+.6, rura([(12, -93, 1533), (17, -84, 1533), (19, -74, 1536), (16, -64, 1540), (9, -57, 1543)], [4, 4.6, 5, 5, 4.4])), 1300)
g8 = nd.distance_transform_edt(nd.distance_transform_edt(~G)*H < 9)*H; zapis('pajeczynowka', g8-7.6, 9000, 16)
np.savez_compressed(D/'bryly/zbiorniki.npz', **{f'{k}|{q}': np.asarray(a, 'f4' if q != 't' else 'u4') for k, L in W.items() for q, a in zip('vtn', L)})
