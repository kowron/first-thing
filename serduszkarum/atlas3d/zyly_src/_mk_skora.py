"""zewnętrzna ściana skóry (siatka bazy jest dwuścienna) dla lewej połowy ciała z<1030 → cache/mk_skora_zewn.npz (sposób z kg_nar_z.py)"""
import sys; sys.path.insert(0, sys.path[0]+'/../lib'); from baza import *; import trimesh, time
t0 = time.time(); v, t = siatka('Skin'); v = v.astype(float); m = trimesh.Trimesh(v, t, process=False); c = v[t].mean(1); K = np.where((c[:, 0] > -14) & (c[:, 2] < 1030) & ((c[:, 0] < 190) | (c[:, 2] > 900)) & (c[:, 0] < 175+30*(c[:, 2] > 900)))[0]; n = m.face_normals[K]; g = np.zeros(len(K)); print(len(K), 'trójkątów', type(m.ray).__name__, type(m.ray).__module__, flush=True)
for d in (n, n*.5+[.3, -.6, .1], n*.5+[.6, .2, -.2], n*.4+[.1, .7, .3], n*.6+[.2, -.3, .6]):
    d = d/np.linalg.norm(d, axis=1)[:, None]; _, ir, _ = m.ray.intersects_location(c[K]+n*.05, d); k = np.bincount(ir, minlength=len(K)) % 4; g += np.where((d*n).sum(1) > .15, np.where(k == 0, 1, np.where(k == 2, -1, 0)), 0); print(round(time.time()-t0), flush=True)
u, inv = np.unique(t[K[g > 0]], return_inverse=True); np.savez(T3+'/cache/mk_skora_zewn.npz', v=v[u], t=inv.reshape(-1, 3)); print('gotowe', (g > 0).sum(), round(time.time()-t0))
