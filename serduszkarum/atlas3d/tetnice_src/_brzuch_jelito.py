"""Oś jelita cienkiego (łańcuch 55 kawałków bazy) i okrężnicy oraz brzeg krezkowy -> cache/brzuch_jelito.npz"""
import sys, json; sys.path.insert(0, __file__.rsplit('/',2)[0]+'/lib')
from tetnice import *
def os_tuby(f, krok=6., start=None):
    g = os_z_siatki(f, krok=krok, start=start)[0]; return g['os'], g['r']
F = pliki(r're:part of (jejunum|ileum)$'); O = {f: os_tuby(f) for f in F}
D = os_z_siatki('Duodenum', krok=6., start=(-20, -135, 1072))[0]; print('dwunastnica', D['os'].round().astype(int).tolist()[::3], 'r', D['r'].mean().round(1))
G = [pliki('re:^'+n+'$') for n in ('Proximal part of jejunum', 'Middle part of jejunum', 'Distal part of jejunum', 'Proximal part of ileum', 'Middle part of ileum', 'Distal part of ileum')]
# kolejność kawałków: w każdej z sześciu grup najkrótsze przejście przez wszystkie (Held–Karp po końcach osi i odległości siatek), grupy sklejone po kolei
import itertools; from scipy.spatial import cKDTree
def probki(f): v, t = siatka(f); return np.vstack([v, v[t].mean(1), v[t[:, :2]].mean(1), v[t[:, 1:]].mean(1)])
Q = {f: cKDTree(probki(f)) for f in F}; DS = {}
def ods(a, b):
    k = (min(a, b), max(a, b))
    if k not in DS: DS[k] = float(np.sort(Q[a].query(Q[b].data)[0])[:6].mean())
    return DS[k]
def koszt(a, ea, b, eb):                                        # z końca ea kawałka a do końca eb kawałka b
    p, q = O[a][0][ea], O[b][0][eb]; return np.linalg.norm(p-q)+3*max(0, ods(a, b)-2.5)
stan = {None: (0, [])}; kon0 = np.array([31., -139, 1026])
for g in G:
    nowy = {}; n = len(g); H = {}
    for i, f in enumerate(g):
        for e in (0, -1):                                          # wejście końcem e, wyjście drugim
            w = min(((c+(np.linalg.norm(O[f][0][e]-kon0) if s is None else koszt(s[0], s[1], f, e)), dr) for s, (c, dr) in stan.items()), key=lambda x: x[0]); H[(1 << i, i, -1-e)] = (w[0], w[1]+[(f, e)])
    for m in range(1, 1 << n):
        for i in range(n):
            for wy in (0, -1):
                h = H.get((m, i, wy))
                if h is None: continue
                for j in range(n):
                    if m >> j & 1: continue
                    for e in (0, -1):
                        k = (m | 1 << j, j, -1-e); c = h[0]+koszt(g[i], wy, g[j], e)
                        if k not in H or c < H[k][0]: H[k] = (c, h[1]+[(g[j], e)])
    P = (1 << n)-1; stan = {(g[i], wy): H[(P, i, wy)] for i in range(n) for wy in (0, -1)}
c, dr = min(stan.values(), key=lambda x: x[0]+np.linalg.norm(O[x[1][-1][0]][0][-1-x[1][-1][1]]-np.array([-72, -128, 888]))); L, R = [], []
for (f, e) in dr: P, r = O[f]; L.append(P if e == 0 else P[::-1]); R.append(r if e == 0 else r[::-1])
print('koszt', round(c), [(f[2:], round(float(np.linalg.norm(L[i][0]-L[i-1][-1])), 0) if i else 0, round(ods(f, dr[i-1][0]), 1) if i else 0) for i, (f, e) in enumerate(dr)])
C = np.vstack(L); r = np.concatenate(R); np.save(T3+'/cache/brzuch_jgr.npy', np.concatenate([[i]*len(x) for i, x in enumerate(L)])); print('jelito cienkie', len(C), np.linalg.norm(np.diff(C, axis=0), axis=1).sum().round(), 'mm; koniec', C[-1].round(), 'r', r.min().round(1), r.mean().round(1), r.max().round(1))
W = dict(jc=C, jr=r)
for n, f, st in (('wst', 'Ascending colon', (-95, -120, 868)), ('pop', 'Transverse colon', (-85, -130, 1040)), ('zst', 'Descending colon', (95, -100, 1055)), ('odb', 'Rectum', (5, -30, 870))):
    P, q = os_tuby(f, 9., st); W[n], W[n+'r'] = P, q; print(n, P.round().astype(int).tolist(), 'r', q.mean().round(1))
np.savez(T3+'/cache/brzuch_jelito.npz', **W)
for z in ('Eleventh thoracic', 'Twelfth thoracic', 'First lumbar', 'Second lumbar', 'Third lumbar', 'Fourth lumbar', 'Fifth lumbar'):
    v, _ = siatka(z+' vertebra'); m = (np.abs(v[:, 0]) < 12)&(v[:, 1] < np.quantile(v[:, 1], .02)+9); print(z, 'przód trzonu z', v[m][:, 2].min().round(), v[m][:, 2].max().round(), 'y', v[m][:, 1].min().round())
