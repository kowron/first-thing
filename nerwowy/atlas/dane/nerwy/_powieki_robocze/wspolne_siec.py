"""wnętrze zamkniętej siatki na sieci punktów: parzystość przecięć wzdłuż trzech osi, głosowanie"""
import numpy as np
def wypelnij(S, m):
    g = np.zeros(S.ks, np.int8); h = S.k
    for o in range(3):
        i, j = [k for k in range(3) if k != o]; A, B = np.meshgrid(S.o[i]+h*.013, S.o[j]+h*.017, indexing='ij'); P = np.zeros((A.size, 3)); P[:, i] = A.ravel(); P[:, j] = B.ravel(); P[:, o] = min(m.bounds[0][o], S.o[o][0])-5; D = np.zeros_like(P); D[:, o] = 1
        loc, ir, _ = m.ray.intersects_location(P, D, multiple_hits=True); z = loc[:, o]; L = np.zeros((A.size, S.ks[o]+1), np.int32); idx = np.clip(np.ceil((z-S.o[o][0])/h).astype(int), 0, S.ks[o]); np.add.at(L, (ir, idx), 1); par = (np.cumsum(L[:, :-1], 1) % 2).reshape(A.shape+(S.ks[o],)); g += np.moveaxis(par, 2, o).astype(np.int8)
    return g >= 2
