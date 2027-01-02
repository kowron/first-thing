"""Pętle jelita krezkowego: oś z 53 odcinków bazy (cache/pz_os.npz, z cache/pz_os.py) → łagodne „ułożenie” cewy o stałej grubości (rozpychanie, gładkość, przeszkody) → cache/pok_zol_petle.npz (P, r co 2 mm)"""
import sys, os
for z in ('OMP_NUM_THREADS', 'OPENBLAS_NUM_THREADS', 'NUMBA_NUM_THREADS'): os.environ[z] = '1'
T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, T3+'/lib'); sys.path.insert(0, T3+'/cialo')
from siatki import *; from baza import rowno
from scipy.ndimage import gaussian_filter as gf, gaussian_filter1d as g1, map_coordinates as mc, distance_transform_edt as edt
def przeszkody():
    S = Siatka3((-150, -215, 770), (150, -30, 1070), 2.5); B = np.zeros(S.k, bool)
    for f in ['re:lumbar vertebra$', 're:^Intervertebral dis', 'FJ3393', 'FJ3288', 'FJ3152', 'FJ1422', 'FJ1422M', 'FJ1431', 'FJ1431M', 'FJ3149', 'FJ2571', 'Ascending colon', 'Descending colon', 'Transverse colon', 'Duodenum', 'Stomach', 'FJ1932', 'FJ3659', 'FJ2629', 'FJ3145', 'FJ3147']:
        for q in pliki(f): B |= S.bryla(*wczytaj(q))
    # przód: nie dalej niż pętle bazy (+2 mm) – tam jest ściana brzucha
    U = np.zeros(S.k, bool)
    for q in pliki('re:part of (jejunum|ileum)$')+['FJ2599']: U |= S.bryla(*wczytaj(q))
    y = S.osie()[1]; ma = U.any(1); yy = np.where(ma, y[np.argmax(U, 1)], np.nan); P = np.argwhere(ma); from scipy.spatial import cKDTree; j = cKDTree(P).query(np.argwhere(np.ones_like(ma)))[1]; yy = yy[tuple(P[j].T)].reshape(ma.shape); yy = gf(yy, 5.)-1.5; B |= y[None, :, None] < yy[:, None, :]
    return S, gf(S.odl(B).astype('f4'), .6), U
def odpychaj(P, r, s0, F, R):
    from scipy.spatial import cKDTree
    D = 2*r+.6; q = cKDTree(P).query_pairs(D, output_type='ndarray'); q = q[np.abs(q[:, 0]-q[:, 1])*s0 > 2.6*D]
    if not len(q): return
    d = P[q[:, 0]]-P[q[:, 1]]; l = np.linalg.norm(d, axis=1)+1e-9; f = d*(R*(D-l)/l*.5)[:, None]; c = np.bincount(q.ravel(), minlength=len(P)); w = 1/np.maximum(1, c/3)[:, None]; G = np.zeros_like(F); np.add.at(G, q[:, 0], f); np.add.at(G, q[:, 1], -f); F += G*w
RG = 15.5
SZT = ((1, .22), (2, .14), (4, .06))
def uloz(L1=2350., r=11.3, it=3200, spr=.003, seed=3):
    S, O, U = przeszkody(); z = np.load(T3+'/cache/pz_os.npz'); P = rowno(z['P'], 2.); n = len(P); P0 = P.copy(); L0 = 2.*(n-1); rng = np.random.default_rng(seed); g = np.stack(np.gradient(O, S.h), -1)
    pr = lambda A, X: mc(A, ((X-S.x0)/S.h).T, order=1, mode='nearest'); K0, K1 = P[:9].copy(), P[-14:].copy(); szum = g1(rng.normal(0, 1, (n, 3)), 6, axis=0)*6
    for k in range(it):
        u = min(1, k/(it*.6)); L = L0+(L1-L0)*u; s0 = L/(n-1); F = np.zeros_like(P); 
        if n < L/2.4: P = rowno(P, L/(n-1)) if False else P
        d = np.diff(P, axis=0); l = np.linalg.norm(d, axis=1)[:, None]; q = d*(1-s0/l)*.22; F[:-1] += q; F[1:] -= q
        c = .5*(P[:-2]+P[2:])-P[1:-1]; nap = np.clip(s0/l.mean()-1, 0, .35); W3 = .5*(P[:-10]+P[10:])-P[5:-5]; F[5:-5] -= W3*nap*.55      # ściskana cewa wygina się w fale
       
        # sztywność: dwie skale
        for m, w in SZT: c = .5*(P[:-2*m]+P[2*m:])-P[m:-m]; F[2*m:-2*m] -= (.5*(c[:-2*m]+c[2*m:])-c[m:-m])*w
        for o in (3, 5, 7, 9, 11, 14):      # zgięcia nie ostrzejsze niż promień RG
            ar = o*s0; ch = 2*RG*np.sin(min(ar/(2*RG), np.pi/2))*.985; e = P[o:]-P[:-o]; le = np.linalg.norm(e, axis=1)[:, None]+1e-6; f = e/le*np.clip(ch-le, 0, 6)*.16; F[o:] += f; F[:-o] -= f
        odpychaj(P, r, s0, F, .85); D = pr(O, P); m = D < r*.93
        if m.any(): G = np.stack([pr(g[..., a], P[m]) for a in range(3)], 1); G /= np.linalg.norm(G, axis=1)[:, None]+1e-6; F[m] += G*np.minimum(r*.93-D[m], 4)[:, None]*.6
        F += (P0-P)*spr
        if k < it*.5: F += szum*.02*(1-2*k/it)
        P = P+np.clip(F, -1., 1.); P[:9] = K0; w_ = np.linspace(0, 1, 14)[:, None]; P[-14:] = P[-14:]*(1-w_)+K1*w_
    P = g1(P, 2., axis=0, mode='nearest'); P[0] = K0[0]; P[-1] = K1[-1]; P = rowno(P, 2.); return P, S, O, U
if __name__ == '__main__':
    import time; t = time.time(); L1 = float(sys.argv[1]) if len(sys.argv) > 1 else 2350.; P, S, O, U = uloz(L1); s = np.arange(len(P))*2.; from scipy.spatial import cKDTree; T = cKDTree(P); D = []
    for i, p in enumerate(P): j = np.array(T.query_ball_point(p, 30)); j = j[np.abs(j-i)*2 > 45]; D.append(np.min(np.linalg.norm(P[j]-p, axis=1)) if len(j) else 30)
    K = np.linalg.norm(np.cross(np.gradient(P, axis=0), np.gradient(np.gradient(P, axis=0), axis=0)), axis=1)/8.; print('dł', round(2.*len(P)), 'odstęp', np.round(np.percentile(D, [1, 5, 25, 50]), 1), 'promień skrętu min', np.round(1/np.percentile(K, [99, 95, 50]), 1), 'przeszkody', np.round(np.percentile(mc(O, ((P-S.x0)/S.h).T, order=1), [1, 5, 25]), 1), 'z', P.min(0).round(), P.max(0).round(), round(time.time()-t), 's'); np.savez(T3+'/cache/pok_zol_petle.npz', P=P)
