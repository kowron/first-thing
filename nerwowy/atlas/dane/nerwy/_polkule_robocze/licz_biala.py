#!/usr/bin/env python3
"""Istota biała półkuli z odciętym wieczkiem czołowo-ciemieniowym albo płatem skroniowym (widoki „słuch” i „smak”) → bryly/kora_biala.npz. Ok. minuty."""
from licz_kora import *
from nerwy import zapisz_bryly
cale, kora = ~M.maska(*pien) & (E > 0), M.maska('kora'); m = cale & ~kora & ~M.maska('hipokamp') & (nd.gaussian_filter((cale & ~kora).astype('f4'), 1.) > .42); L, n = nd.label(m); m = L == 1+np.argmax(np.bincount(L.ravel())[1:])
co = 6; g = [np.arange(0, s_+co, co) for s_ in E.shape]; G = np.stack(np.meshgrid(*g, indexing='ij'), -1).reshape(-1, 3)*M.OCZKO+M.POCZ; C = M._wol_do_ciala(G).reshape(*[len(q) for q in g], 3); I = np.stack(np.meshgrid(*[np.arange(s_)/co for s_ in E.shape], indexing='ij')); x, y, z = (nd.map_coordinates(C[..., i].astype('f4'), I, order=1) for i in range(3)); x = x-X0; zp = lambda t, *P: np.interp(t, [q[0] for q in P], [q[1] for q in P]).astype('f4'); mow('układ')
WIE = np.minimum.reduce([x-zp(y, (-125, 30), (-110, 34), (-80, 34), (-60, 30)), z-zp(y, (-130, 1550), (-92, 1555), (-62, 1564), (-40, 1577)), y+132, -38-y, 1598-z]); SKR = np.minimum(x-zp(y, (-120, 14), (-70, 14), (-50, 6)), zp(y, (-130, 1553), (-92, 1552), (-62, 1557), (-40, 1566), (-20, 1578))-z)
B = {}
for nz, ob in (('biala-bez-wieczka', WIE), ('biala-bez-skroni', SKR)):
    f = np.minimum(nd.gaussian_filter(m.astype('f4'), 1.2)-.5, np.clip(-ob*.25, -.5, .5)); f = np.concatenate([np.full((1, *f.shape[1:]), -.5, 'f4'), f]); v, t, *_ = measure.marching_cubes(np.pad(f, 1, constant_values=-.5), 0.); q = max(trimesh.Trimesh(v-1-[1, 0, 0], t, process=False).split(only_watertight=False), key=lambda q: len(q.faces)); p = np.asarray(q.vertices)*M.OCZKO+M.POCZ; t = np.asarray(q.faces); sr = p[:, 0] < .3; p = M.wygladz(p, t, 14, .4); p[sr, 0] = 0; P = M._wol_do_ciala(p)
    if np.einsum('ij,ij->i', P[t[:, 0]]-P.mean(0), np.cross(P[t[:, 1]]-P.mean(0), P[t[:, 2]]-P.mean(0))).sum() < 0: t = t[:, ::-1]
    a, b, c = M.uprosc(P, t, 20000, M.normalne(P, t)); B[nz] = (a, b, c, mp.zaciemnienie({'x': dict(v=a, t=b, n=c)}, sila=1.1)['x']); mow(nz, len(b))
zapisz_bryly('kora_biala', B)
