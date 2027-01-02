"""Skóra całej postaci do map unerwienia: jedna szczelna powierzchnia lewej połowy ciała, głowa jak u manekina (bez rysów). Wynik: plik roboczy postac.npz (poza repozytorium), z niego korzysta licz_skora.py.
Kształt: skóra postaci (BodyParts3D 4.0, FJ2810). Ok. 1 min."""
import sys, os; from pathlib import Path
sys.path[:0] = [str(Path(__file__).resolve().parents[1]), str(Path(__file__).resolve().parents[3]/'narzedzia')]
import numpy as np, scipy.ndimage as nd, trimesh
from trimesh.ray.ray_pyembree import RayMeshIntersector
from skimage.measure import marching_cubes
import fast_simplification as fs
from _bryly_wspolne import obj, zwrot
ROB = Path(os.environ.get('OBW_CACHE', '/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/obwodowe')); ROB.mkdir(parents=True, exist_ok=True); K = 2.; SR = -.65
if __name__ == '__main__':
    v, t = obj('FJ2810'); m = trimesh.Trimesh(v, t, process=False); R = RayMeshIntersector(m); c, n = m.triangles_center, m.face_normals; rng = np.random.default_rng(1); W = np.zeros(len(t))
    for _ in range(20): q = rng.normal(size=(len(t), 3)); q /= np.linalg.norm(q, axis=1)[:, None]; q = q*.9+n; q /= np.linalg.norm(q, axis=1)[:, None]; W += ~R.intersects_any(c+n*.3, q)
    t = t[W > 2]; m = trimesh.Trimesh(v, t, process=False); R = RayMeshIntersector(m); print('powierzchnia zewnętrzna', len(t))        # skóra w zbiorze ma dwie ściany (grubość 2 mm): zostaje tylko zewnętrzna
    p0 = np.array([-31., -262., -92.]); ks = (186, 162, 876); os_ = [p0[i]+K*np.arange(ks[i]) for i in range(3)]; F = np.zeros(ks, 'f4')
    for ax in range(3):                                                         # pokrycie każdego oczka z trzech kierunków: promienie wzdłuż osi, wnętrze między parami przebić
        a, b = [i for i in range(3) if i != ax]; A, B = np.meshgrid(os_[a], os_[b], indexing='ij'); P = np.zeros((A.size, 3)); P[:, a], P[:, b], P[:, ax] = A.ravel()+.013, B.ravel()+.017, -500.; D = np.zeros_like(P); D[:, ax] = 1
        loc, ir, _ = R.intersects_location(P, D, multiple_hits=True); z = loc[:, ax]; o = np.lexsort((z, ir)); ir, z = ir[o], z[o]; C = np.zeros((A.size, ks[ax]+1), 'f4'); poz = (z-(p0[ax]-K/2))/K; st = np.r_[0, np.nonzero(np.diff(ir))[0]+1, len(ir)]; e = np.arange(ks[ax]+1)
        for i, j in zip(st[:-1], st[1:]):
            q = poz[i:j]; q = q[np.r_[True, np.diff(q) > 1e-4]]
            for k in range(0, len(q)-1, 2): C[ir[i]] += np.clip(e-q[k], 0, q[k+1]-q[k])
        W = np.diff(C, axis=1).reshape(A.shape[0], A.shape[1], ks[ax]); F += np.moveaxis(W, 2, ax)/3
    X, Y, Z = np.meshgrid(*os_, indexing='ij', sparse=True); gl = Z > 1392
    g = lambda a, b, x: np.clip((x-a)/(b-a), 0, 1)**2*(3-2*np.clip((x-a)/(b-a), 0, 1))
    # głowa: jamy nosa, ust i oczodołu zamknięte, a twarz mocno wygładzona – zostaje sam kształt manekina
    kz = np.nonzero(os_[2] > 1380)[0][0]; H = F[:, :, kz:]; r = 8; q = np.stack(np.meshgrid(*[np.arange(-r, r+1)]*3, indexing='ij')); kula = (q**2).sum(0) <= r*r; Hb = nd.binary_fill_holes(nd.binary_closing(np.pad(H > .5, r+1), kula))[r+1:-r-1, r+1:-r-1, r+1:-r-1]; Zg = os_[2][kz:][None, None]
    twarz = g(-104, -128, Y)*g(1418, 1446, Zg)*g(1600, 1566, Zg)*g(74, 60, np.abs(X+.65)); H1 = nd.gaussian_filter(np.maximum(H, Hb), 1.1/1); H2 = nd.gaussian_filter(np.maximum(H, Hb).astype('f4'), (4.2, 3.6, 5.0)); H2 = nd.gaussian_filter((H2 > .47).astype('f4'), 2.6); G = nd.gaussian_filter(F, .95); wH = twarz; wg = g(1384, 1396, Zg); G[:, :, kz:] = G[:, :, kz:]*(1-wg)+(H1*(1-wH)+H2*wH)*wg
    szp = nd.gaussian_filter(np.broadcast_to((np.abs(X-SR) < 6.5)*(Z < 744)*(Y > -114), G.shape).astype('f4'), (.6, 3, 4)); xr = np.interp(Z, [1000, 1100, 1150, 1200], [157, 156, 157, 154]); szp = np.maximum(szp, nd.gaussian_filter(np.broadcast_to((np.abs(X-xr) < 5.5)*(Z > 1060)*(Z < 1178)*(np.abs(Y+60) < 62), G.shape).astype('f4'), (.6, 3, 5))); G = nd.gaussian_filter(G*(1-szp), .5); G[:, :, [0, -1]] = 0;                 # uda stykają się w linii pośrodkowej, a ramię z klatką: wąskie szpary, żeby kończyny miały własną powierzchnię przyśrodkową
    v, t, _, _ = marching_cubes(G, .5); t = t[:, ::-1]; N = np.stack([nd.map_coordinates(x, v.T, order=1) for x in np.gradient(-nd.gaussian_filter(G, .7))], 1); v = v*K+p0; print('siatka pełna', len(t))
    L = trimesh.Trimesh(v, t, process=False).split(only_watertight=False); L.sort(key=lambda m: -len(m.faces)); v, t = np.asarray(L[0].vertices), np.asarray(L[0].faces); print('największa część', len(t), 'z', len(L))
    np.savez_compressed(ROB/'postac_pelna.npz', v=v.astype('f4'), t=t.astype('u4'), G=G.astype('f2'), p0=p0, K=K); print(v.min(0), v.max(0))
