#!/usr/bin/env python3
"""Lekka szklana skorupa mózgowia: gładkie, wielokrotnie odchudzone półkule, móżdżek i pień – tylko do roli tła. Zapisuje bryly/szklo.npz (kilka sekund)."""
import sys; from pathlib import Path; D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D.parents[1]/'narzedzia'), str(D)]
import numpy as np, scipy.ndimage as nd, trimesh; from skimage import measure; from nerwy import wczytaj_bryly, zapisz_bryly; import mozgowie as M
B = wczytaj_bryly('mozgowie_podstawa', pelne=True); X0 = -.65
def skorupa(nazwy, h, gladko, ile, odsun, polowa=False):
    P = [trimesh.sample.sample_surface(trimesh.Trimesh(B[k]['v'], B[k]['t'], process=False), int(9*trimesh.Trimesh(B[k]['v'], B[k]['t'], process=False).area/h**2)+50, seed=1)[0] for k in nazwy]; P = np.concatenate(P); o = P.min(0)-8*h; k = np.round((P-o)/h).astype(int); G = np.zeros(k.max(0)+9, bool); G[tuple(k.T)] = True
    G = np.pad(G, 8); G = nd.binary_fill_holes(nd.binary_closing(G, nd.generate_binary_structure(3, 3), iterations=5)); o = o-8*h; print(nazwy[0], 'objętość', int(G.sum()*h**3)); f = nd.gaussian_filter(G.astype('f4'), gladko/h)-.5
    if polowa: f = np.minimum(f, ((np.arange(G.shape[0])*h+o[0]-X0)/h*.5)[:, None, None]-.05)
    v, t, *_ = measure.marching_cubes(f, 0.); t = t[:, ::-1]; v = v*h+o; m = max(trimesh.Trimesh(v, t, process=True).split(only_watertight=False), key=lambda q: len(q.faces)); m = m if m.volume > 0 else trimesh.Trimesh(m.vertices, m.faces[:, ::-1], process=False)
    v, t = np.asarray(m.vertices), np.asarray(m.faces); v = M.wygladz(v, t, 12, .6); n = M.normalne(v, t); v = v-n*odsun; a, b, c = M.uprosc(v, t, ile, n)[:3]; print(nazwy[0], len(t), '→', len(b), a.min(0).round(1), a.max(0).round(1)); return a, b, c
K = [k for k in B if k.startswith('k-') ]; zapisz_bryly('szklo', {'szklo-kora': skorupa(K, 1., 1.9, 5200, .5, True), 'szklo-mozdzek': skorupa(['mozdzek'], 1., 1.5, 2600, .4), 'szklo-pien': skorupa(['srodmozgowie', 'most', 'rdzen-przedluzony'], .5, .9, 2600, .15)})
