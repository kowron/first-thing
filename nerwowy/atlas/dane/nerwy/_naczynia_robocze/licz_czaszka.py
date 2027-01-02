#!/usr/bin/env python3
"""Czaszka otwarta czystym cięciem → bryly/czaszka_cieta.npz. Kości mózgoczaszki zlane w jedną bryłę (siatka 0,9 mm), wygładzone i przecięte z zamkniętą powierzchnią cięcia.
otwarta – bez lewej połowy sklepienia (sierp i namiot z boku); podstawa – sam dół, widziany z góry. Barwa: w = 1 wyściółka z opony od środka, 0 kość."""
import sys; from pathlib import Path; D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D), str(D.parents[1]/'narzedzia')]
import numpy as np, trimesh, scipy.ndimage as nd; from skimage import measure; from scipy.spatial import cKDTree
import cialo as C, mozgowie as M, mozgowie_podstawa as MP; from nerwy import wczytaj_bryly, zapisz_bryly
H = .9; O0 = np.array([-84., -186, 1466]); N = (np.array([168, 212, 178])/H).astype(int); G = np.zeros(N, bool)
for i in ('kosc-czolowa', 'kosc-ciemieniowa', 'kosc-potyliczna', 'kosc-skroniowa', 'kosc-klinowa', 'kosc-sitowa'):
    for s in ('L', 'P') if i in ('kosc-ciemieniowa', 'kosc-skroniowa') else ('L',):
        v, t = C.siatka(i, s); q = trimesh.Trimesh(v, t).voxelized(H).fill(); p = np.round((q.points-O0)/H).astype(int); p = p[((p >= 0) & (p < N)).all(1)]; G[tuple(p.T)] = True
G = nd.binary_closing(G, iterations=2); f = nd.gaussian_filter(G.astype('f4'), 1.5)-.42; x, y, z = (O0[k]+H*np.arange(N[k]).reshape([-1 if j == k else 1 for j in range(3)]) for k in range(3)); x = x+.65
P_ = wczytaj_bryly('mozgowie_podstawa', pelne=True); MV = np.concatenate([np.asarray(b['v'], float) for i, b in P_.items() if i.startswith('k-') and i != 'k-przekroj' or i in ('mozdzek', 'most', 'rdzen-przedluzony', 'srodmozgowie')]); MV = np.concatenate([MV, MV*[-1, 1, 1]-[1.3, 0, 0]]); T = cKDTree(MV); W = {}
def tnij(nz, r, ile):
    """r > 0 – wycięte (mm)"""
    g = np.minimum(f, np.clip(-np.broadcast_to(r, N)*.2, -.5, .5)); v, t, *_ = measure.marching_cubes(np.pad(g, 1, constant_values=-.5), 0.); v = (v-1)*H+O0; m = trimesh.Trimesh(v, t, process=False); L = m.split(only_watertight=False); m = trimesh.util.concatenate([q for q in L if len(q.faces) > .02*max(len(k.faces) for k in L)]); v, t = np.asarray(m.vertices), np.asarray(m.faces); t = t if m.volume > 0 else t[:, ::-1]; v = M.wygladz(v, t, 8, .4); n = M.normalne(v, t)
    ii = ((v-O0)/H).T; ciete = nd.map_coordinates(np.broadcast_to(r, N).astype('f4'), ii, order=1) > -.7; d, j = T.query(v); w_ = ((MV[j]-v)*n).sum(1)/np.maximum(d, 1e-6); w = np.where(ciete, 0, np.where((w_ > .1) & (d < 17), 1., 0.)); e = np.unique(np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), 1), axis=0); c = np.bincount(e.ravel(), minlength=len(v)).clip(1)
    for _ in range(3): s = np.bincount(e[:, 0], w[e[:, 1]], len(v))+np.bincount(e[:, 1], w[e[:, 0]], len(v)); w = np.where(ciete, 0, .5*w+.5*s/c)
    a, b, c_ = M.uprosc(v, t, ile, n)[:3]; w2 = w[cKDTree(v).query(a)[1]]; ao = MP.zaciemnienie({'x': dict(v=a, t=b, n=c_)}, sila=.8)['x']; W[nz] = (a, b, c_, ao, w2); print(nz, len(b), round(float(w2.mean()), 2), a.min(0).round(), a.max(0).round())
zp = 1531+np.clip((-108-y)/14, 0, 1)*9; tnij('czaszka-otwarta', np.minimum(x-1., z-zp+np.clip((y+82)/26, 0, 1)*10.5), 26000); tnij('czaszka-podstawa', z-zp, 20000)
np.savez_compressed(D/'bryly/czaszka_cieta.npz', **{f'{k}|{q}': np.asarray(a, 'f4' if q != 't' else 'u4') for k, L in W.items() for q, a in zip('vtnaw', L)})
