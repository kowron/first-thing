#!/usr/bin/env python3
"""Powierzchnia półkuli dla okolic kresomózgowia: jedna gęsta siatka z wolumenu, głębsze bruzdy, podział na zakręty z miękką granicą → siatka.npz (robocza, poza repozytorium). Ok. 3 minut."""
import sys, time; from pathlib import Path
import numpy as np, trimesh; from scipy import ndimage as nd; from skimage import measure
TU = Path(__file__).resolve().parent; sys.path[:0] = [str(TU.parents[2]/'narzedzia'), str(TU.parent)]
import importlib.util, mozgowie as M, _miedzymozgowie as W
from cialo import SCRATCH
s = importlib.util.spec_from_file_location('mp', TU.parents[2]/'narzedzia/mozgowie_podstawa.py'); mp = importlib.util.module_from_spec(s); s.loader.exec_module(mp)
ROB = SCRATCH/'nerw/atlas/polkule'; ROB.mkdir(parents=True, exist_ok=True); t0 = time.time(); mow = lambda *a: print(f'{time.time()-t0:4.0f} s ', *a, flush=True); X0 = -.65
E = M._w()['E']; WSZ = [v['en'] for v in M.etykiety().values()]
pien = [M.etykiety()[k]['en'] for z in ('śródmózgowie', 'most', 'rdzeń przedłużony', 'móżdżek') for k in M.numery(z)]+['fourth ventricle', 'white matter of hindbrain', 'medial geniculate nuclei', 'dorsal lateral geniculate nucleus', 'olfactory bulb', 'olfactory tract', 'optic tract', 'pineal body']
def pole():
    kora, cale = M.maska('kora'), ~M.maska(*pien) & (E > 0); d = nd.distance_transform_edt(~(cale & ~kora)).astype('f4')*.5; g = np.gradient(nd.gaussian_filter(d, .8), .5); grz = kora & (np.sqrt(sum(x*x for x in g)) < .62) & (d > 1.2); L, n = nd.label(grz, np.ones((3, 3, 3))); grz = (np.bincount(L.ravel()) > 60)[L] & grz
    p = nd.gaussian_filter(M.maska(*pien).astype('f4'), 5.); w = np.clip(p*9-.15, 0, 1); a = nd.gaussian_filter(cale.astype('f4'), .85)-.95*nd.gaussian_filter(grz.astype('f4'), .75); return a*(1-w)+nd.gaussian_filter(cale.astype('f4'), 1.9)*w-.5      # przy odciętym pniu gładko
if __name__ == '__main__':
    f = pole(); mow('pole', f.shape); f = np.concatenate([np.full((1, *f.shape[1:]), -.5, 'f4'), f]); v, t, *_ = measure.marching_cubes(np.pad(f, 1, constant_values=-.5), 0.); v = v-1-[1, 0, 0]; T = trimesh.Trimesh(v, t, process=False).split(only_watertight=False); q = max(T, key=lambda q: len(q.faces)); v, t = np.asarray(q.vertices), np.asarray(q.faces); mow('siatka', len(t))
    p = v*M.OCZKO+M.POCZ; p[:, 0] = np.maximum(p[:, 0], 0) if M.POCZ[0] >= -1 else p[:, 0]; n0 = np.einsum('ij,ij->i', p[t[:, 0]], np.cross(p[t[:, 1]], p[t[:, 2]])).sum(); t = t[:, ::-1] if n0 < 0 else t; sr = p[:, 0] < .3; p = M.wygladz(p, t, 10, .35); p[sr, 0] = 0; P = M._wol_do_ciala(p); t = t[:, ::-1] if np.linalg.det(M.M) < 0 else t; n = M.normalne(P, t); mow('w układzie postaci', P.min(0), P.max(0))
    P, t, n = M.uprosc(P, t, 46000, n, waga=.35); mow('uproszczona', len(t))
    # ——— przynależność do zakrętów: dla każdego wierzchołka miękkie wagi wszystkich etykiet tuż pod powierzchnią ———
    N1 = {**mp.ZAKRETY}; N1['przekroj'] = [q for q in WSZ if not any(q in w for w in N1.values()) and q not in pien]
    q = (M._cialo_do_wol(P-n*.8)-M.POCZ)/M.OCZKO; p = {}
    for k, L in N1.items(): p[k] = nd.map_coordinates(nd.gaussian_filter(M.maska(*L).astype('f4'), 1.7), q.T, order=1, mode='nearest')
    for k in ('lateral orbital gyrus', 'medial orbital gyrus', 'anterior intermediate orbital gyrus', 'posterior intermediate orbital gyrus', 'temporal pole', 'planum temporale', 'planum polare', 'ambiens gyrus', 'piriform cortex', 'lateral olfactory gyrus', 'limen insula', 'paracentral lobule, caudal part', 'paracentral lobule, rostral part', 'cingulate gyrus, rostral (anterior) part', 'short insular gyri', 'long insular gyri', 'corpus callosum', 'rostral gyrus', 'paracingulate gyrus'): p['.'+k] = nd.map_coordinates(nd.gaussian_filter(M.maska(k).astype('f4'), 1.7), q.T, order=1, mode='nearest')
    V, T_ = P, t; mow('wagi', len(p)); a = mp.zaciemnienie({'x': dict(v=P, t=t, n=n)})['x']; mow('cień')
    # jak głęboko pod gładką otoczką półkuli leży wierzchołek: 0 na szczycie zakrętu, kilka–kilkanaście mm na dnie bruzdy
    m = np.pad(pole() > 0, 20); dl = nd.distance_transform_edt(~m) <= 14; m = nd.distance_transform_edt(dl) > 14; gl = nd.gaussian_filter(nd.distance_transform_edt(m).astype('f4'), 1.)*M.OCZKO; q2 = (M._cialo_do_wol(P)-M.POCZ)/M.OCZKO+[20, 20, 20]; gl = nd.map_coordinates(gl, q2.T, order=1); mow('głębokość', gl.max()); np.savez(ROB/'siatka.npz', v=P, t=t, n=n, a=a, gl=gl, k=np.array(list(p)), p=np.stack(list(p.values())).astype('f4'))
